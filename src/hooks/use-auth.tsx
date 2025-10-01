"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

type AuthContextType = {
  user: { email: string; name?: string } | null;
  loading: boolean;
  logIn: (p: any) => Promise<void>;
  signUp: (p: any) => Promise<void>;
  logOut: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Helper function to get a cookie
const getCookie = (name: string): string | null => {
  if (typeof document === 'undefined') return null;
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(';').shift() || null;
  return null;
}

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<{ email: string; name?: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check for auth cookie on initial load
    const authCookie = getCookie('auth');
    if (authCookie) {
      try {
        const userData = JSON.parse(decodeURIComponent(authCookie));
        setUser(userData);
      } catch (e) {
        setUser(null);
      }
    }
    setLoading(false);
  }, []);

  const setAuthCookie = (userData: object) => {
    const cookieValue = encodeURIComponent(JSON.stringify(userData));
    document.cookie = `auth=${cookieValue}; path=/; max-age=86400`; // 1 day
  }

  const removeAuthCookie = () => {
     document.cookie = 'auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
  }

  const signUp = async (credentials: any) => {
    const newUser = { email: credentials.email, name: credentials.name };
    setUser(newUser);
    setAuthCookie(newUser);
  };

  const logIn = async (credentials: any) => {
     const loggedInUser = { email: credentials.email };
     setUser(loggedInUser);
     setAuthCookie(loggedInUser);
  };

  const logOut = () => {
    setUser(null);
    removeAuthCookie();
    router.push('/');
  };

  const value = { user, loading, logIn, signUp, logOut };

  // Do not render children until authentication status is determined
  // This prevents flashing of content or rendering blank pages on protected routes
  if (loading) {
    return null;
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
