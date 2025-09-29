"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  type User,
  type Auth,
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';

type AuthContextType = {
  user: User | null;
  loading: boolean;
  logIn: (p: any) => Promise<any>;
  signUp: (p: any) => Promise<any>;
  logOut: () => Promise<any>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
      if (user) {
        document.cookie = 'auth=true; path=/; max-age=86400'; // 1 day
      } else {
        document.cookie = 'auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
      }
    });
    return () => unsubscribe();
  }, []);

  const signUp = (credentials: any) => {
    return createUserWithEmailAndPassword(auth as Auth, credentials.email, credentials.password);
  };

  const logIn = (credentials: any) => {
    return signInWithEmailAndPassword(auth as Auth, credentials.email, credentials.password);
  };

  const logOut = async () => {
    await signOut(auth as Auth);
    router.push('/');
  };

  const value = { user, loading, logIn, signUp, logOut };

  return <AuthContext.Provider value={value}>{!loading && children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
