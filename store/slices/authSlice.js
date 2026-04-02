import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export const useAuthStore = create(
    persist(
        (set, get) => ({
            // Auth state
            isAuthenticated: false,
            user: null,
            token: null,
            refreshToken: null,
            isLoading: false,
            error: null,

            // Actions
            login: async (email, password) => {
                set({ isLoading: true, error: null });
                try {
                    // TODO: Implement actual API call
                    // const response = await authAPI.login(email, password);

                    // Mock response for now
                    const mockUser = {
                        id: '1',
                        email,
                        name: 'John Doe',
                        role: 'vendor',
                        isEmailVerified: true,
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString(),
                    };

                    set({
                        isAuthenticated: true,
                        user: mockUser,
                        token: 'mock-token',
                        refreshToken: 'mock-refresh-token',
                        isLoading: false,
                        error: null,
                    });
                } catch (error) {
                    set({
                        isLoading: false,
                        error: error instanceof Error ? error.message : 'Login failed',
                    });
                }
            },

            register: async (userData) => {
                set({ isLoading: true, error: null });
                try {
                    // TODO: Implement actual API call
                    // const response = await authAPI.register(userData);

                    // Mock response for now
                    const mockUser = {
                        id: '1',
                        ...userData,
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString(),
                    };

                    set({
                        isAuthenticated: true,
                        user: mockUser,
                        token: 'mock-token',
                        refreshToken: 'mock-refresh-token',
                        isLoading: false,
                        error: null,
                    });
                } catch (error) {
                    set({
                        isLoading: false,
                        error: error instanceof Error ? error.message : 'Registration failed',
                    });
                }
            },

            logout: () => {
                set({
                    isAuthenticated: false,
                    user: null,
                    token: null,
                    refreshToken: null,
                    isLoading: false,
                    error: null,
                });
            },

            refreshAuthToken: async () => {
                const { refreshToken } = get();
                if (!refreshToken) return;

                try {
                    // TODO: Implement actual API call
                    // const response = await authAPI.refreshToken(refreshToken);
                    set({ token: 'new-mock-token' });
                } catch (error) {
                    set({ error: 'Token refresh failed' });
                }
            },

            updateUser: (userData) => {
                const { user } = get();
                if (user) {
                    set({
                        user: { ...user, ...userData, updatedAt: new Date().toISOString() },
                    });
                }
            },

            clearError: () => set({ error: null }),

            setLoading: (loading) => set({ isLoading: loading }),
        }),
        {
            name: 'auth-storage',
            storage: createJSONStorage(() => AsyncStorage),
            partialize: (state) => ({
                isAuthenticated: state.isAuthenticated,
                user: state.user,
                token: state.token,
                refreshToken: state.refreshToken,
            }),
        }
    )
);
