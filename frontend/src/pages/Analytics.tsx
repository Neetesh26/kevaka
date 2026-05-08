import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';
import { priceApi } from '../api';

export default function Analytics() {
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    priceApi.live().then((res) => {
      setHistory(res.data.map((coin: any, index: number) => ({ name: coin.symbol.toUpperCase(), value: coin.price_change_percentage_24h, index })));
    });
  }, []);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Analytics Dashboard</h1>
          <p>Volatility and correlation insights for your tracked coins.</p>
        </div>
      </div>
      <div className="grid-two">
        <div className="card">
          <h2>24h momentum</h2>
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={history}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#4E9F3D" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h2>Correlation heatmap</h2>
          <div className="correlation-grid">
            <div className="heat-header">(demo correlation matrix)</div>
            <div className="heat-row">BTC • ETH • SOL • ADA • DOT</div>
            <div className="heat-row">0.94 • 0.78 • 0.64 • 0.50 • 0.48</div>
          </div>
        </div>
      </div>
    </div>
  );
}
