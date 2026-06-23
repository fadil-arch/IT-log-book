import { create } from 'zustand';
// @ts-ignore: persist types may be missing in this environment (suppress "Cannot find module 'zustand/middleware'")
import { persist } from 'zustand/middleware';

interface User {
  id: number;
  name: string;
  email: string;
  role: { name: string; display_name: string };
  avatar_url?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  setAuth: (user: User, token: string) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      setAuth: (user, token) => set({ user, token, isAuthenticated: true }),
      clearAuth: () => {
        if (typeof window !== 'undefined') {
          localStorage.removeItem('siwes_auth_token');
        }
        set({ user: null, token: null, isAuthenticated: false });
      },
    }),
    {
      name: 'siwes-auth-storage',
    }
  )
);