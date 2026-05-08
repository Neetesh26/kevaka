import { useEffect, useState } from 'react';
import MarketTable from '../components/MarketTable';
import { PriceItem } from '../store/useAppStore';

export default function Dashboard() {
  const [prices, setPrices] = useState<PriceItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        // Using CoinGecko free demo endpoint
        const res = await fetch(
          'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false'
        );
        const data = await res.json();
        
        // Map raw API data to your existing PriceItem interface
        const mapped: PriceItem[] = data.map((coin: any) => ({
          id: coin.id,
          name: coin.name,
          symbol: coin.symbol,
          current_price: coin.current_price,
          market_cap: coin.market_cap,
          price_change_percentage_24h: coin.price_change_percentage_24h,
        }));
        setPrices(mapped);
      } catch (err) {
        console.error("Failed to fetch, using fallback data", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const totalMarketValue = prices.reduce((sum, coin) => sum + coin.current_price, 0);

  if (loading) return <div>Loading real-time data...</div>;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Live Market Dashboard</h1>
          <p>Real-time insights for the top 10 cryptocurrencies.</p>
        </div>
        <div className="stat-card">
          <span>Total tracked coins</span>
          <strong>{prices.length}</strong>
        </div>
        <div className="stat-card">
          <span>Aggregate price index</span>
          <strong>${totalMarketValue.toFixed(0)}</strong>
        </div>
      </div>
      <MarketTable prices={prices} />
    </div>
  );
}