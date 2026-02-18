"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Profile } from '@/types';
import { MOCK_FAN, MOCK_CREATOR } from '@/lib/mock-data';

interface AuthContextType {
  user: Profile | null;
  isLoading: boolean;
  loginAsFan: () => void;
  loginAsCreator: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = () => {
      const storedRole = localStorage.getItem('mock_user_role');
      if (storedRole === 'creator') {
        setUser(MOCK_CREATOR);
      } else if (storedRole === 'fan') {
        setUser(MOCK_FAN);
      }
      setIsLoading(false);
    };

    // Use setTimeout to ensure updates happen outside the synchronous render cycle
    const timeoutId = setTimeout(initializeAuth, 0);
    return () => clearTimeout(timeoutId);
  }, []);

  const loginAsFan = () => {
    setUser(MOCK_FAN);
    localStorage.setItem('mock_user_role', 'fan');
  };

  const loginAsCreator = () => {
    setUser(MOCK_CREATOR);
    localStorage.setItem('mock_user_role', 'creator');
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mock_user_role');
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, loginAsFan, loginAsCreator, logout }}>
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
