import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export const useUserStore = create(
    persist(
        (set, get) => ({
            // User state
            profile: null,
            isLoading: false,
            error: null,

            // Actions
            fetchProfile: async (userId) => {
                set({ isLoading: true, error: null });
                try {
                    // TODO: Implement actual API call
                    // const response = await userAPI.getProfile(userId);

                    // Mock response for now
                    const mockProfile = {
                        id: userId,
                        firstName: 'John',
                        lastName: 'Doe',
                        email: 'john.doe@example.com',
                        phone: '+1234567890',
                        bio: 'Vendor at Trip8',
                        location: {
                            address: '123 Main St',
                            city: 'New York',
                            country: 'USA',
                            coordinates: {
                                latitude: 40.7128,
                                longitude: -74.0060,
                            },
                        },
                        preferences: {
                            notifications: {
                                email: true,
                                push: true,
                                sms: false,
                            },
                            privacy: {
                                profileVisibility: 'public',
                                showLocation: true,
                                showEmail: false,
                            },
                        },
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString(),
                    };

                    set({
                        profile: mockProfile,
                        isLoading: false,
                        error: null,
                    });
                } catch (error) {
                    set({
                        isLoading: false,
                        error: error instanceof Error ? error.message : 'Failed to fetch profile',
                    });
                }
            },

            updateProfile: async (profileData) => {
                set({ isLoading: true, error: null });
                try {
                    // TODO: Implement actual API call
                    // const response = await userAPI.updateProfile(profileData);

                    const { profile } = get();
                    if (profile) {
                        set({
                            profile: {
                                ...profile,
                                ...profileData,
                                updatedAt: new Date().toISOString(),
                            },
                            isLoading: false,
                            error: null,
                        });
                    }
                } catch (error) {
                    set({
                        isLoading: false,
                        error: error instanceof Error ? error.message : 'Failed to update profile',
                    });
                }
            },

            updatePreferences: async (preferences) => {
                set({ isLoading: true, error: null });
                try {
                    // TODO: Implement actual API call
                    // const response = await userAPI.updatePreferences(preferences);

                    const { profile } = get();
                    if (profile) {
                        set({
                            profile: {
                                ...profile,
                                preferences: {
                                    ...profile.preferences,
                                    ...preferences,
                                },
                                updatedAt: new Date().toISOString(),
                            },
                            isLoading: false,
                            error: null,
                        });
                    }
                } catch (error) {
                    set({
                        isLoading: false,
                        error: error instanceof Error ? error.message : 'Failed to update preferences',
                    });
                }
            },

            uploadAvatar: async (imageUri) => {
                set({ isLoading: true, error: null });
                try {
                    // TODO: Implement actual API call
                    // const response = await userAPI.uploadAvatar(imageUri);

                    const { profile } = get();
                    if (profile) {
                        set({
                            profile: {
                                ...profile,
                                avatar: imageUri,
                                updatedAt: new Date().toISOString(),
                            },
                            isLoading: false,
                            error: null,
                        });
                    }
                } catch (error) {
                    set({
                        isLoading: false,
                        error: error instanceof Error ? error.message : 'Failed to upload avatar',
                    });
                }
            },

            clearError: () => set({ error: null }),

            setLoading: (loading) => set({ isLoading: loading }),
        }),
        {
            name: 'user-storage',
            storage: createJSONStorage(() => AsyncStorage),
            partialize: (state) => ({
                profile: state.profile,
            }),
        }
    )
);
