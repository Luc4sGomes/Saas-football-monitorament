'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { api, User } from '@/app/services/api';

interface AuthContextType {
    user: User | null;
    email: string | null;
    login: (email: string, password: string) => Promise<void>;
    register: (email: string, password: string, name: string, position: string) => Promise<void>;
    logout: () => void;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [email, setEmail] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Load user from localStorage on mount
    useEffect(() => {
        const storedEmail = localStorage.getItem('userEmail');
        const storedUser = localStorage.getItem('userData');

        if (storedEmail && storedUser) {
            setEmail(storedEmail);
            setUser(JSON.parse(storedUser));
        }
        setIsLoading(false);
    }, []);

    const login = async (email: string, password: string) => {
        setIsLoading(true);
        try {
            const userData = await api.login(email, password);

            setUser(userData);
            setEmail(email);
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userData', JSON.stringify(userData));
        } catch (error) {
            console.error('Login error:', error);
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    const register = async (email: string, password: string, name: string, position: string) => {
        setIsLoading(true);
        try {
            const userData = await api.register(email, password, name, position);

            setUser(userData);
            setEmail(email);
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userData', JSON.stringify(userData));
        } catch (error) {
            console.error('Registration error:', error);
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    const logout = () => {
        setUser(null);
        setEmail(null);
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userData');
    };

    return (
        <AuthContext.Provider value={{ user, email, login, register, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
