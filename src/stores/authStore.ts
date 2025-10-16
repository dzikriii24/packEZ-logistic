import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthState, User } from '@/types';

const dummyUsers: User[] = [
  {
    id: 'admin',
    name: 'Administrator',
    role: 'admin',
    contact: 'admin@packez.com'
  },
  {
    id: 'kurir',
    name: 'Kurir PackEZ',
    role: 'kurir',
    contact: 'kurir@packez.com'
  }
];

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,

      login: async (username: string, password: string) => {
        // Simple client-side authentication
        const user = dummyUsers.find(u => u.id === username);
        
        if (user && password === `${username}packEZ`) {
          set({ user, isAuthenticated: true });
          return true;
        }
        
        return false;
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated })
    }
  )
);