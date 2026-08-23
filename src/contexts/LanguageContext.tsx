'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { LanguageCode, DICTIONARY, SUPPORTED_LANGUAGES, LanguageOption } from '@/lib/translations';

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string) => string;
  languages: LanguageOption[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLangState] = useState<LanguageCode>('en');

  useEffect(() => {
    const saved = localStorage.getItem('concord_lang') as LanguageCode;
    if (saved && DICTIONARY[saved]) {
      setLangState(saved);
    }
  }, []);

  const setLanguage = (lang: LanguageCode) => {
    setLangState(lang);
    localStorage.setItem('concord_lang', lang);
  };

  const t = (key: string): string => {
    const langDict = DICTIONARY[language];
    if (langDict && langDict[key]) {
      return langDict[key];
    }
    // Fallback to English
    return DICTIONARY.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, languages: SUPPORTED_LANGUAGES }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
