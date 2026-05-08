import { useEffect, useState } from 'react';
import { alertApi } from '../api';

interface AlertItem { id: string; coinId: string; condition: string; targetPrice: number; isActive: boolean; triggeredAt?: string }

export default function Alerts() {
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const [coinId, setCoinId] = useState('bitcoin');
  const [condition, setCondition] = useState<'above' | 'below'>('above');
  const [price, setPrice] = useState(45000);

  useEffect(() => {
    alertApi.list().then((res) => setAlerts(res.data));
  }, []);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    await alertApi.create({ coinId, condition, targetPrice: price });
    const res = await alertApi.list();
    setAlerts(res.data);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Price Alerts</h1>
          <p>Create and manage alert rules that notify you in real time.</p>
        </div>
      </div>
      <div className="grid-two">
        <div className="card alert-form">
          <h2>New Alert</h2>
          <form onSubmit={handleSubmit}>
            <label>Coin</label>
            <input value={coinId} onChange={(e) => setCoinId(e.target.value)} />
            <label>Condition</label>
            <select value={condition} onChange={(e) => setCondition(e.target.value as 'above' | 'below')}>
              <option value="above">Above</option>
              <option value="below">Below</option>
            </select>
            <label>Target Price</label>
            <input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} />
            <button className="primary">Create Alert</button>
          </form>
        </div>
        <div className="card">
          <h2>Active Alerts</h2>
          <div className="alert-list">
            {alerts.map((alert) => (
              <div key={alert.id} className={`alert-item ${alert.isActive ? '' : 'disabled'}`}>
                <strong>{alert.coinId}</strong>
                <span>{alert.condition} ${alert.targetPrice}</span>
                <small>{alert.isActive ? 'Active' : `Triggered ${alert.triggeredAt}`}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
