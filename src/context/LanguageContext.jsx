import React, { createContext, useState, useContext, useCallback } from 'react';
import { en } from '../locales/en';
import { vi } from '../locales/vi';

const translations = { en, vi };
const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [locale, setLocale] = useState('en');

  const t = useCallback((key) => {
    return translations[locale][key] || key;
  }, [locale]);

  const toggleLanguage = () => {
    setLocale(prev => prev === 'en' ? 'vi' : 'en');
  };

  return (
    <LanguageContext.Provider value={{ locale, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
