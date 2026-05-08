import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../api';
import { useAppStore } from '../store/useAppStore';

export default function Login() {
  const navigate = useNavigate();
  const setUser = useAppStore((state) => state.setUser);
  const [email, setEmail] = useState('demo@kuvaka.io');
  const [password, setPassword] = useState('demo123');
  const [error, setError] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      const res = await authApi.login({ email, password });
      localStorage.setItem('token', res.data.token);
      setUser(res.data.user);
      navigate('/');
    } catch {
      setError('Login failed. Check credentials');
    }
  };

  return (
    <div className="auth-card">
      <h1>Login</h1>
      <p>Access the real-time crypto dashboard with your credentials.</p>
      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />
        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="primary">Login</button>
        {error && <p className="error-text">{error}</p>}
        <button type="button" className="link" onClick={() => navigate('/register')}>
          Create account
        </button>
      </form>
    </div>
  );
}
