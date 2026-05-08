import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './db';
import { fetchLiveCoinData } from './services/coingecko';
import { calculateVolatility, buildCorrelationMatrix } from './services/analytics';
import { logger } from './utils/logger';
import { redis } from './utils/redis';
import { Alert } from './models/Alert';
import { PriceSnapshot } from './models/PriceSnapshot';
import { PriceHistory } from './models/PriceHistory';

const POLL_INTERVAL = 10000;

async function evaluateAlerts(snapshot: { id: string; current_price: number }[]) {
  const activeAlerts = await Alert.find({ isActive: true });
  for (const alert of activeAlerts) {
    const current = snapshot.find((item) => item.id === alert.coinId);
    if (!current) continue;
    const triggered = alert.condition === 'above' ? current.current_price >= alert.targetPrice : current.current_price <= alert.targetPrice;
    if (triggered) {
      await Alert.updateOne({ _id: alert._id }, { isActive: false, triggeredAt: new Date() });
      await redis.publish(
        'alert:events',
        JSON.stringify({ alertId: alert._id, coinId: alert.coinId, targetPrice: alert.targetPrice, currentPrice: current.current_price, condition: alert.condition })
      );
    }
  }
}

async function persistPriceData(data: any[]) {
  const ids = data.map((coin) => coin.id);
  console.log(">..ids", ids)
  const correlation = buildCorrelationMatrix(data);

  for (const coin of data) {
    const volatility = calculateVolatility(coin.sparkline_in_7d?.price || []);
    
    // Update or create snapshot
    await PriceSnapshot.findOneAndUpdate(
      { coinId: coin.id },
      {
        coinId: coin.id,
        symbol: coin.symbol,
        name: coin.name,
        price: coin.current_price,
        change24h: coin.price_change_percentage_24h || 0,
        marketCap: coin.market_cap || 0,
        volatility,
        correlation,
        fetchedAt: new Date()
      },
      { upsert: true, new: true }
    );
    
    // Create price history
    await PriceHistory.create({ coinId: coin.id, price: coin.current_price });
  }

  await redis.set('latest:snapshot', JSON.stringify(data), 'EX', 12);
}

async function runCycle() {
  try {
    const market = await fetchLiveCoinData();
    await persistPriceData(market);
    await evaluateAlerts(market);
    await redis.publish('price:events', JSON.stringify(market));
    logger.info({ coins: market.length }, 'Price update complete');
  } catch (error) {
    logger.error({ error }, 'Worker cycle failed');
  }
}

async function startWorker() {
  logger.info('Worker starting');
  await connectDB();
  await redis.ping();
  await runCycle();
  setInterval(runCycle, POLL_INTERVAL);
}

startWorker().catch((error) => {
  logger.error({ error }, 'Worker failed to start');
  process.exit(1);
});
