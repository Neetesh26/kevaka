import { Link } from 'react-router-dom';
import { PriceItem } from '../store/useAppStore';

interface Props { prices: PriceItem[] }

export default function MarketTable({ prices }: Props) {
  if (!prices || prices.length === 0) {
    return <div className="card">No market data available.</div>;
  }

  return (
    <div className="card market-table">
      <div className="table-head">
        <span>Coin</span>
        <span>Price</span>
        <span>24h</span>
        <span>Market Cap</span>
      </div>
      {prices.map((item) => (
        <Link key={item.id} to={`/coin/${item.id}`} className="table-row">
          <span>{item.name}</span>
          <span>${item.current_price.toLocaleString()}</span>
          <span className={item.price_change_percentage_24h >= 0 ? 'positive' : 'negative'}>
            {item.price_change_percentage_24h.toFixed(2)}%
          </span>
          <span>${item.market_cap.toLocaleString()}</span>
        </Link>
      ))}
    </div>
  );
}