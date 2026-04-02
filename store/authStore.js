import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useAuthStore = create(set => ({
  user: null,
  token: null,
  isLoading: false,

  setUser: (userData) => set({ user: userData }),

  register: async (name, email, phone, password) => {
    set({ isLoading: true });
    try {
      const response = await fetch('https://trip-8-backend.vercel.app/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },

        body: JSON.stringify({
          name,
          email,
          phone,
          password,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Something went wrong');

      await AsyncStorage.setItem('user', JSON.stringify(data.user));
      await AsyncStorage.setItem('token', data.token);

      set({ token: data.token, user: data.user, isLoading: false });

      return { success: true };
    } catch (error) {
      set({ isLoading: false });
      return { success: false, error: error.message };
    }
  },

  checkAuth: async () => {
     set({ isLoading: true });
    try {
      const token = await AsyncStorage.getItem('token');
      const userJson = await AsyncStorage.getItem('user');
      const user = userJson ? JSON.parse(userJson) : null;

      set({ token, user, isLoading: false});
    } catch (error) {
      console.log('Auth check failed', error);
      set({
        token: null,
        user: null,
        isLoading: false,
      });
    }
  },

  logout:async ()=>{
    await AsyncStorage.removeItem("user");
    await AsyncStorage.removeItem("token");
    set({token:null,user:null});
  },

   login: async (email, password) => {
    set({ isLoading: true });

    try {
      const response = await fetch(
        'https://trip-8-backend.vercel.app/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Invalid credentials');

      await AsyncStorage.setItem('user', JSON.stringify(data.user));
      await AsyncStorage.setItem('token', data.token);

      set({ token: data.token, user: data.user, isLoading: false });

      return { success: true };
    } catch (error) {
      set({ isLoading: false });
      return { success: false, error: error.message };
    }
  },

}));
