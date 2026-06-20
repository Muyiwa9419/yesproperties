import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authApi } from '../api/mockApi';

const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (credentials) => {
        set({ isLoading: true });
        try {
          const { data } = await authApi.login(credentials);
          set({ user: data.user, isAuthenticated: true, isLoading: false });
          return data.user;
        } catch (err) {
          set({ isLoading: false });
          throw err;
        }
      },

      register: async (payload) => {
        set({ isLoading: true });
        try {
          const { data } = await authApi.register(payload);
          set({ user: data.user, isAuthenticated: true, isLoading: false });
          return data.user;
        } catch (err) {
          set({ isLoading: false });
          throw err;
        }
      },

      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    { name: 'yp-auth-store' }
  )
);

export default useAuthStore;
