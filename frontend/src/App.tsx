import { useEffect, useState } from 'react';
import { Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { io } from 'socket.io-client';
import { priceApi } from './api';
import { useAppStore } from './store/useAppStore';
import Dashboard from './pages/Dashboard';
import CoinDetail from './pages/CoinDetail';
import Alerts from './pages/Alerts';
import Portfolio from './pages/Portfolio';
import Analytics from './pages/Analytics';
import Login from './pages/Login';
import Register from './pages/Register';
import ToastManager from './components/ToastManager';

const socket = io(import.meta.env.VITE_API_URL || 'http://localhost:4000', {
  autoConnect: false,
  transports: ['websocket'],
  reconnectionAttempts: 5
});

function App() {
  const navigate = useNavigate();
  const user = useAppStore((state) => state.user);
  const setUser = useAppStore((state) => state.setUser);
  const prices = useAppStore((state) => state.prices);
  const setPrices = useAppStore((state) => state.setPrices);
  const addNotification = useAppStore((state) => state.addNotification);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem('token');
  const authenticated = Boolean(token);

  useEffect(() => {
    if (!authenticated) return;
    if (!user) {
      setUser({ email: 'demo@kuvaka.io', role: 'user' });
    }
    socket.auth = { token };
    socket.connect();

    return () => {
      socket.disconnect();
    };
  }, [authenticated, token, user, setUser]);

  useEffect(() => {
    socket.on('price:update', (data) => setPrices(data));
    socket.on('alert:triggered', (payload) => addNotification(`Alert triggered: ${payload.coinId} ${payload.condition} ${payload.targetPrice}`));
    return () => {
      socket.off('price:update');
      socket.off('alert:triggered');
    };
  }, [setPrices, addNotification]);

  useEffect(() => {
    if (!authenticated) {
      setLoading(false);
      return;
    }
    priceApi
      .live()
      .then((res) => {setPrices(res.data)
        console.log("data", res.data);
        
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [authenticated]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    navigate('/login');
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">Kuvaka Crypto</div>
        <nav>
          <Link to="/" className="nav-link">Live Dashboard</Link>
          <Link to="/alerts" className="nav-link">Price Alerts</Link>
          <Link to="/portfolio" className="nav-link">Portfolio</Link>
          <Link to="/analytics" className="nav-link">Analytics</Link>
        </nav>
        <button className="logout" onClick={handleLogout}>Logout</button>
      </aside>
      <main className="app-main">
        <header className="topbar">
          <div>Live prices updated every 10s</div>
          <div>{user ? user.email : 'Not logged in'}</div>
        </header>
        <section className="content">
          {loading ? (
            <div className="loader">Loading...</div>
          ) : (
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/" element={authenticated ? <Dashboard prices={prices} /> : <Navigate to="/login" />} />
              <Route path="/coin/:coinId" element={authenticated ? <CoinDetail /> : <Navigate to="/login" />} />
              <Route path="/alerts" element={authenticated ? <Alerts /> : <Navigate to="/login" />} />
              <Route path="/portfolio" element={authenticated ? <Portfolio /> : <Navigate to="/login" />} />
              <Route path="/analytics" element={authenticated ? <Analytics /> : <Navigate to="/login" />} />
            </Routes>
          )}
        </section>
      </main>
      <ToastManager />
    </div>
  );
}

export default App;
