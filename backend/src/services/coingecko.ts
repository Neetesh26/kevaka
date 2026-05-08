import axios from 'axios';
// import { logger } from '../utils/logger';
import { withRetry } from '../utils/retry';
import { getCache, setCache } from '../utils/redis';

const API_URL = process.env.COINGECKO_API_URL || 'https://api.coingecko.com/api/v3';
const COIN_IDS = ['bitcoin', 'ethereum', 'binancecoin', 'solana', 'cardano', 'ripple', 'dogecoin', 'polkadot', 'chainlink', 'litecoin'];

export interface CoinMarketData {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  price_change_percentage_24h: number;
  market_cap: number;
  sparkline_in_7d?: { price: number[] };
}

export async function fetchLiveCoinData(): Promise<CoinMarketData[]> {
  const cacheKey = 'coingecko:market:latest';
  const cached = await getCache(cacheKey);
  if (cached) {
    return JSON.parse(cached) as CoinMarketData[];
  }

  const url = `${API_URL}/coins/markets`;
  const params = {
    vs_currency: 'usd',
    ids: COIN_IDS.join(','),
    order: 'market_cap_desc',
    sparkline: true,
    price_change_percentage: '24h'
  };

  const response = await withRetry(async () => {
    const res = await axios.get<CoinMarketData[]>(url, { params, timeout: 10000 });
    return res.data;
  });

  await setCache(cacheKey, JSON.stringify(response), 12);
  return response;
}

export function getTrackedCoinIds() {
  return COIN_IDS;
}
