import { useEffect, useState } from 'react';
import { portfolioApi } from '../api';

interface Position { id: string; coinId: string; quantity: number; purchasePrice: number; currentPrice: number; totalValue: number; pnl: number }

export default function Portfolio() {
  const [positions, setPositions] = useState<Position[]>([]);
  const [coinId, setCoinId] = useState('bitcoin');
  const [quantity, setQuantity] = useState(1);
  const [purchasePrice, setPurchasePrice] = useState(45000);
  const [summary, setSummary] = useState({ totalValue: 0, totalCost: 0 });

  useEffect(() => {
    portfolioApi.fetch().then((res) => {
      setPositions(res.data.positions);
      setSummary({ totalValue: res.data.totalValue, totalCost: res.data.totalCost });
    });
  }, []);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    await portfolioApi.createPosition({ coinId, quantity, purchasePrice });
    const res = await portfolioApi.fetch();
    setPositions(res.data.positions);
    setSummary({ totalValue: res.data.totalValue, totalCost: res.data.totalCost });
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Portfolio Tracker</h1>
          <p>Track your positions and watch real-time P&L updates.</p>
        </div>
      </div>
      <div className="grid-two">
        <div className="card portfolio-summary">
          <h2>Portfolio Summary</h2>
          <div className="summary-row">
            <span>Total Value</span>
            <strong>${summary.totalValue.toFixed(2)}</strong>
          </div>
          <div className="summary-row">
            <span>Total Cost</span>
            <strong>${summary.totalCost.toFixed(2)}</strong>
          </div>
        </div>
        <div className="card alert-form">
          <h2>Add Position</h2>
          <form onSubmit={handleSubmit}>
            <label>Coin</label>
            <input value={coinId} onChange={(e) => setCoinId(e.target.value)} />
            <label>Quantity</label>
            <input type="number" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} />
            <label>Purchase Price</label>
            <input type="number" value={purchasePrice} onChange={(e) => setPurchasePrice(Number(e.target.value))} />
            <button className="primary">Add Position</button>
          </form>
        </div>
      </div>
      <div className="card">
        <h2>Positions</h2>
        <div className="table-head">
          <span>Coin</span>
          <span>Qty</span>
          <span>Avg Price</span>
          <span>Current</span>
          <span>P&L</span>
        </div>
        {positions.map((position) => (
          <div key={position.id} className="table-row">
            <span>{position.coinId}</span>
            <span>{position.quantity}</span>
            <span>${position.purchasePrice.toFixed(2)}</span>
            <span>${position.currentPrice.toFixed(2)}</span>
            <span className={position.pnl >= 0 ? 'positive' : 'negative'}>${position.pnl.toFixed(2)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
