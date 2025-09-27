'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home, 
  Syringe, 
  Search, 
  AlertTriangle, 
  User,
  Globe,
  Sun,
  Moon,
  Settings,
  Wifi,
  WifiOff,
  ChevronUp,
  ChevronDown
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

interface NavigationProps {
  className?: string;
}

interface ApiStatus {
  gemini: 'connected' | 'disconnected' | 'quota_exceeded';
  apiKey: 'configured' | 'not_configured';
}

export default function Navigation({ className = '' }: NavigationProps) {
  const pathname = usePathname();
  const { t, currentLanguage, setLanguage, availableLanguages, languageNames, languageFlags } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const [showSettings, setShowSettings] = useState(false);
  const [apiStatus, setApiStatus] = useState<ApiStatus>({
    gemini: 'disconnected',
    apiKey: 'not_configured'
  });
  const [apiKey, setApiKey] = useState('');
  const [showApiKeyInput, setShowApiKeyInput] = useState(false);

  // Function to refresh API status
  const checkApiStatus = async () => {
    try {
      const response = await fetch('/api/intelligent-diagnosis', {
        method: 'GET',
      });
      const data = await response.json();
      
      setApiStatus({
        gemini: data.geminiEnabled ? 'connected' : 'disconnected',
        apiKey: data.apiKeyConfigured ? 'configured' : 'not_configured'
      });
    } catch (error) {
      console.error('Failed to check API status:', error);
      setApiStatus({
        gemini: 'disconnected',
        apiKey: 'not_configured'
      });
    }
  };

  // Check API status on component mount
  useEffect(() => {
    checkApiStatus();
  }, []);

  // Save API key
  const handleSaveApiKey = async () => {
    if (!apiKey.trim()) return;
    
    try {
      const response = await fetch('/api/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'update_api_key',
          apiKey: apiKey.trim()
        }),
      });

      const data = await response.json();
      
      if (response.ok) {
        alert(data.message || t.labels.apiKeyUpdated);
      } else {
        alert(data.error || 'Failed to update API key');
      }
      
      setShowApiKeyInput(false);
      setApiKey('');
      
      // Refresh API status
      setTimeout(() => {
        checkApiStatus();
      }, 1000);
    } catch (error) {
      console.error('Failed to save API key:', error);
      alert('Failed to save API key. Please try again.');
    }
  };

  const navItems = [
    { href: '/', icon: Home, label: t.navigation.home },
    { href: '/vaccines', icon: Syringe, label: t.navigation.vaccines },
    { href: '/symptoms', icon: Search, label: t.navigation.symptoms },
    { href: '/alerts', icon: AlertTriangle, label: t.navigation.alerts },
    { href: '/profile', icon: User, label: t.navigation.profile },
  ];

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  return (
    <div className={`fixed bottom-0 left-0 right-0 z-50 ${className}`}>
      {/* Settings Panel */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="card-modern mx-4 mb-2 p-4"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                {t.labels.settings}
              </h3>
              <button
                onClick={() => setShowSettings(false)}
                className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
            
            {/* API Status */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {t.labels.geminiApiStatus}
                </span>
                <div className="flex items-center space-x-2">
                  {apiStatus.gemini === 'connected' ? (
                    <Wifi className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <WifiOff className="h-4 w-4 text-red-500" />
                  )}
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    apiStatus.gemini === 'connected' 
                      ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300'
                      : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'
                  }`}>
                    {apiStatus.gemini === 'connected' ? t.labels.connected : t.labels.disconnected}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {t.labels.apiKey}
                </span>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  apiStatus.apiKey === 'configured'
                    ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300'
                    : 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300'
                }`}>
                  {apiStatus.apiKey === 'configured' ? t.labels.configured : t.labels.notConfigured}
                </span>
              </div>
              
              {apiStatus.gemini !== 'connected' && (
                <div className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 p-2 rounded-lg">
                  {t.labels.fallbackMode}
                </div>
              )}
              
              {/* API Key Input Section */}
              {showApiKeyInput ? (
                <div className="space-y-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {t.labels.enterApiKey}
                    </label>
                    <input
                      type="password"
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      placeholder={t.labels.apiKeyPlaceholder}
                      className="w-full px-3 py-2 text-sm bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={handleSaveApiKey}
                      className="flex-1 px-3 py-2 text-xs font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors"
                    >
                      {t.labels.saveApiKey}
                    </button>
                    <button
                      onClick={() => {setShowApiKeyInput(false); setApiKey('');}}
                      className="px-3 py-2 text-xs font-medium text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                  <button
                    onClick={() => setShowApiKeyInput(true)}
                    className="w-full px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
                  >
                    {apiStatus.apiKey === 'configured' ? 'Update API Key' : t.labels.enterApiKey}
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Language and Theme Selector - Above Navigation */}
      <div className="card-modern border-0 border-t border-gray-200 dark:border-gray-700 px-4 py-2 rounded-none">
        <div className="flex items-center justify-between max-w-md mx-auto">
          {/* Language Selector */}
          <div className="flex items-center space-x-2">
            <Globe className="h-4 w-4 text-gray-600 dark:text-gray-400" />
            <select
              value={currentLanguage}
              onChange={(e) => setLanguage(e.target.value)}
              className="text-xs bg-transparent border-none outline-none text-gray-700 dark:text-gray-300 focus-ring"
            >
              {availableLanguages.map((lang) => (
                <option key={lang} value={lang} className="bg-white dark:bg-gray-800">
                  {languageFlags[lang as keyof typeof languageFlags]} {languageNames[lang as keyof typeof languageNames]}
                </option>
              ))}
            </select>
          </div>

          {/* Settings and Theme Toggle */}
          <div className="flex items-center space-x-1">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200 hover:scale-105"
              aria-label={t.labels.settings}
            >
              {showSettings ? (
                <ChevronDown className="h-4 w-4 text-gray-600 dark:text-gray-400" />
              ) : (
                <Settings className="h-4 w-4 text-gray-600 dark:text-gray-400" />
              )}
            </button>
            
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200 hover:scale-105"
              aria-label={t.buttons.toggleTheme}
            >
              {isDark ? (
                <Sun className="h-4 w-4 text-amber-500" />
              ) : (
                <Moon className="h-4 w-4 text-blue-600" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="card-modern border-0 border-t border-gray-200 dark:border-gray-700 px-4 py-3 rounded-none">
        <div className="flex items-center justify-around max-w-md mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col items-center justify-center p-2 min-w-[60px] transition-all duration-200"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-2 rounded-xl transition-all duration-200 ${
                    active
                      ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 shadow-sm'
                      : 'text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-700/50'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </motion.div>
                <span className={`text-xs mt-1 transition-all duration-200 ${
                  active
                    ? 'text-blue-600 dark:text-blue-400 font-semibold'
                    : 'text-gray-600 dark:text-gray-400'
                }`}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
