import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000' });
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export interface AuthResponse { token: string; user: { id: string; email: string; role: string } }

export const authApi = {
  login: (payload: { email: string; password: string }) => api.post<AuthResponse>('/api/auth/login', payload),
  register: (payload: { email: string; password: string }) => api.post('/api/auth/register', payload)
};

export const priceApi = {
  live: () => api.get('/api/prices/live'),
  history: (coinId: string) => api.get(`/api/prices/history/${coinId}`)
};

export const alertApi = {
  list: () => api.get('/api/alerts'),
  create: (payload: { coinId: string; condition: 'above' | 'below'; targetPrice: number; note?: string }) => api.post('/api/alerts', payload)
};

export const portfolioApi = {
  fetch: () => api.get('/api/portfolio'),
  createPosition: (payload: { coinId: string; quantity: number; purchasePrice: number }) => api.post('/api/portfolio/positions', payload)
};
