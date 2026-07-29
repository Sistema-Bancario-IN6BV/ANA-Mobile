import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'ana-auth';

export const useAuthStore = create((set, get) => ({
  token: null,
  user: null,
  hydrated: false,

  hydrate: async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        const { token, user } = JSON.parse(raw);
        set({ token, user });
      }
    } finally {
      set({ hydrated: true });
    }
  },

  setSession: async (token, user) => {
    set({ token, user });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ token, user }));
  },

  updateUser: async (patch) => {
    const user = { ...get().user, ...patch };
    set({ user });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ token: get().token, user }));
  },

  logout: async () => {
    set({ token: null, user: null });
    await AsyncStorage.removeItem(STORAGE_KEY);
  },
}));
