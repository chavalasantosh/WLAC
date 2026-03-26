import { create } from 'zustand';

interface AuthState {
  token: string | null;
  user: { email: string; role: string } | null;
  isAuthenticated: boolean;
  setAuth: (token: string, user: { email: string; role: string }) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: localStorage.getItem('wlac_token'),
  user: null,
  isAuthenticated: !!localStorage.getItem('wlac_token'),
  setAuth: (token, user) => {
    localStorage.setItem('wlac_token', token);
    set({ token, user, isAuthenticated: true });
  },
  logout: () => {
    localStorage.removeItem('wlac_token');
    set({ token: null, user: null, isAuthenticated: false });
  },
}));
