'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '@/core/domain/entities';

interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => Promise<User>;
    logout: () => void;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const savedUser = localStorage.getItem('ecoeats-user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
        setIsLoading(false);
    }, []);

    const login = async (email: string, password: string): Promise<User> => {
        const res = await fetch('http://localhost:3001/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        
        if (!res.ok) {
            const data = await res.json();
            throw new Error(data.error || 'Authentication failed');
        }

        const data = await res.json();
        const loggedInUser: User = data.user;
        
        setUser(loggedInUser);
        localStorage.setItem('ecoeats-user', JSON.stringify(loggedInUser));
        localStorage.setItem('ecoeats-token', data.token);
        
        return loggedInUser;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('ecoeats-user');
        localStorage.removeItem('ecoeats-token');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
