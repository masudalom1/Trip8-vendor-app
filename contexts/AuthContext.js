import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    // Load auth state from AsyncStorage on app start
    useEffect(() => {
        loadAuthState();
    }, []);

    const loadAuthState = async () => {
        try {
            const authData = await AsyncStorage.getItem('authData');
            if (authData) {
                const parsedData = JSON.parse(authData);
                setIsLoggedIn(parsedData.isLoggedIn);
                setUser(parsedData.user);
            }
        } catch (error) {
            console.error('Error loading auth state:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const saveAuthState = async (authData) => {
        try {
            await AsyncStorage.setItem('authData', JSON.stringify(authData));
        } catch (error) {
            console.error('Error saving auth state:', error);
        }
    };

    const login = async (email) => {
        try {
            // Simulate API call - in real app, this would be an actual API call
            const userData = {
                email,
                id: Date.now().toString(),
                name: email.split('@')[0], // Simple name extraction
            };

            const authData = {
                isLoggedIn: true,
                user: userData,
            };

            await saveAuthState(authData);
            setIsLoggedIn(true);
            setUser(userData);
            return { success: true };
        } catch (error) {
            console.error('Login error:', error);
            return { success: false, error: 'Login failed' };
        }
    };

    const signup = async (email, userDetails) => {
        try {
            // Simulate API call
            const userData = {
                email,
                id: Date.now().toString(),
                name: userDetails.name || email.split('@')[0],
                phone: userDetails.phone || '',
            };

            const authData = {
                isLoggedIn: true,
                user: userData,
            };

            await saveAuthState(authData);
            setIsLoggedIn(true);
            setUser(userData);
            return { success: true };
        } catch (error) {
            console.error('Signup error:', error);
            return { success: false, error: 'Signup failed' };
        }
    };

    const logout = async () => {
        try {
            await AsyncStorage.removeItem('authData');
            setIsLoggedIn(false);
            setUser(null);
            // Force immediate state update
            return { success: true };
        } catch (error) {
            console.error('Logout error:', error);
            return { success: false, error: 'Logout failed' };
        }
    };

    const verifyOTP = async (email, otp) => {
        try {
            // Fixed OTP for development
            const validOTP = '1234';
            if (otp === validOTP) {
                return { success: true };
            } else {
                return { success: false, error: 'Invalid OTP' };
            }
        } catch (error) {
            console.error('OTP verification error:', error);
            return { success: false, error: 'OTP verification failed' };
        }
    };

    const sendOTP = async (email) => {
        try {
            // Simulate sending OTP - in real app, this would call your backend
            console.log(`Sending OTP to ${email}`);
            return { success: true, message: 'OTP sent successfully' };
        } catch (error) {
            console.error('Send OTP error:', error);
            return { success: false, error: 'Failed to send OTP' };
        }
    };

    const value = {
        isLoggedIn,
        user,
        isLoading,
        login,
        signup,
        logout,
        verifyOTP,
        sendOTP,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
