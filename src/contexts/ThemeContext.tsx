'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
  theme: 'light' | 'dark';
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [isDark, setIsDark] = useState<boolean>(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Load saved theme from localStorage
    const savedTheme = localStorage.getItem('nidaan-theme');
    if (savedTheme) {
      setIsDark(savedTheme === 'dark');
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setIsDark(prefersDark);
    }
  }, []);

  useEffect(() => {
    if (isClient) {
      console.log('Theme effect running, isDark:', isDark, 'isClient:', isClient);
      // Update document class for theme
      if (isDark) {
        document.documentElement.classList.add('dark');
        console.log('Added dark class to document');
      } else {
        document.documentElement.classList.remove('dark');
        console.log('Removed dark class from document');
      }
      localStorage.setItem('nidaan-theme', isDark ? 'dark' : 'light');
      console.log('Saved theme to localStorage:', isDark ? 'dark' : 'light');
    }
  }, [isDark, isClient]);

  const toggleTheme = () => {
    console.log('Theme toggle clicked, current isDark:', isDark);
    setIsDark(!isDark);
  };

  const theme = isDark ? 'dark' : 'light';

  // Don't render until client-side to avoid hydration mismatch
  if (!isClient) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
    </div>;
  }

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, theme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
