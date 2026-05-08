import { create } from 'zustand';

export interface PriceItem {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  price_change_percentage_24h: number;
  market_cap: number;
  sparkline_in_7d?: { price: number[] };
}

interface AppState {
  user: { email: string; role: string } | null;
  prices: PriceItem[];
  alerts: Array<any>;
  notifications: Array<{ id: string; message: string }>;
  setUser: (user: { email: string; role: string } | null) => void;
  setPrices: (prices: PriceItem[]) => void;
  addNotification: (message: string) => void;
  clearNotifications: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  prices: [],
  alerts: [],
  notifications: [],
  setUser: (user) => set({ user }),
  setPrices: (prices) => set({ prices }),
  addNotification: (message) =>
    set((state) => ({ notifications: [...state.notifications, { id: `${Date.now()}`, message }] })),
  clearNotifications: () => set({ notifications: [] })
}));
