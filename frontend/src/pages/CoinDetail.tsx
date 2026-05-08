import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer
} from 'recharts';
import { priceApi } from '../api';

interface PricePoint {
  price: number;
  createdAt: string;
}

export default function CoinDetail() {
  const { coinId } = useParams();
  const [history, setHistory] = useState<PricePoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [coin, setCoin] = useState<{ id: string; name: string } | null>(null);

  useEffect(() => {
    if (!coinId) return;

    setLoading(true);
    priceApi.history(coinId)
      .then((res) => {
        console.log('history response:', res.data);
        setHistory(Array.isArray(res.data) ? res.data : res.data.data ?? []);
      })
      .catch((err) => {
        console.error('history fetch failed:', err);
        setHistory([]);
      })
      .finally(() => setLoading(false));
  }, [coinId]);

  useEffect(() => {
    if (!coinId) return;
    setCoin({ id: coinId, name: coinId.toUpperCase() });
  }, [coinId]);

  const chartData = history.map((point) => ({
    value: point.price,
    date: new Date(point.createdAt).toLocaleTimeString(),
  }));

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>{coin?.name ?? 'Loading...'}</h1>
          <p>7-day price movement and alert controls.</p>
        </div>
      </div>

      <div className="grid-two">
        <div className="card" style={{ height: 360 }}>
          <h2>7-day price chart</h2>
          {loading ? (
            <p>Loading chart data...</p>
          ) : chartData.length === 0 ? (
            <p>No history data found.</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" hide />
                <YAxis domain={['dataMin', 'dataMax']} />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#5C6AC4" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}