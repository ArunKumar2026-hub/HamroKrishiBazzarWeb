
"use client";

import type { ReactNode } from 'react';
import { createContext, useContext, useState, useEffect } from 'react';

interface AuthContextType {
  isFarmerLoggedIn: boolean;
  loginAsFarmer: () => void;
  logoutFarmer: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isFarmerLoggedIn, setIsFarmerLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true); // To prevent flash of unauthenticated content

  useEffect(() => {
    try {
      const storedLoginState = localStorage.getItem('isFarmerLoggedIn');
      if (storedLoginState === 'true') {
        setIsFarmerLoggedIn(true);
      }
    } catch (error) {
      console.error("Failed to access localStorage:", error);
      // Handle environments where localStorage is not available (e.g., server-side during pre-render)
    }
    setIsLoading(false);
  }, []);

  const loginAsFarmer = () => {
    setIsFarmerLoggedIn(true);
    try {
      localStorage.setItem('isFarmerLoggedIn', 'true');
    } catch (error) {
      console.error("Failed to access localStorage:", error);
    }
  };

  const logoutFarmer = () => {
    setIsFarmerLoggedIn(false);
    try {
      localStorage.removeItem('isFarmerLoggedIn');
    } catch (error) {
      console.error("Failed to access localStorage:", error);
    }
  };

  if (isLoading) {
    return null; // Or a global loading spinner if you prefer
  }

  return (
    <AuthContext.Provider value={{ isFarmerLoggedIn, loginAsFarmer, logoutFarmer }}>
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
