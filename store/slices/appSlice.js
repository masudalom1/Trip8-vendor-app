import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export const useAppStore = create(
    persist(
        (set, get) => ({
            // App state
            isLoading: false,
            isOnline: true,
            theme: 'system',
            language: 'en',
            notifications: true,

            // Actions
            setLoading: (loading) => set({ isLoading: loading }),

            setOnline: (online) => set({ isOnline: online }),

            setTheme: (theme) => set({ theme }),

            setLanguage: (language) => set({ language }),

            setNotifications: (enabled) => set({ notifications: enabled }),

            resetApp: () => set({
                isLoading: false,
                isOnline: true,
                theme: 'system',
                language: 'en',
                notifications: true,
            }),
        }),
        {
            name: 'app-storage',
            storage: createJSONStorage(() => AsyncStorage),
            partialize: (state) => ({
                theme: state.theme,
                language: state.language,
                notifications: state.notifications,
            }),
        }
    )
);
