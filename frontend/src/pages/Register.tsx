import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../api';

export default function Register() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      await authApi.register({ email, password });
      setMessage('Registered successfully. Redirecting...');
      setTimeout(() => navigate('/login'), 1200);
    } catch {
      setMessage('Registration failed. Try again.');
    }
  };

  return (
    <div className="auth-card">
      <h1>Create account</h1>
      <p>Register to access live crypto insights.</p>
      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />
        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="primary">Register</button>
        {message && <p className="info-text">{message}</p>}
      </form>
    </div>
  );
}
