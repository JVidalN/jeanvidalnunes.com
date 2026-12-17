import React, { createContext, useContext, useEffect, useState } from 'react';
import i18n from '../../data/i18n';

const WorkspacePrefsContext = createContext({
  locale: 'en',
  setLocale: () => {},
  theme: 'dark',
  setTheme: () => {},
  t: i18n.en,
});

export const WorkspacePrefsProvider = ({ children }) => {
  const [locale, setLocaleState] = useState('en');
  const [theme, setThemeState] = useState('dark');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const savedLocale = localStorage.getItem('ws-locale');
      const savedTheme = localStorage.getItem('ws-theme');
      if (savedLocale === 'en' || savedLocale === 'pt') setLocaleState(savedLocale);
      if (savedTheme === 'light' || savedTheme === 'dark') setThemeState(savedTheme);
    } catch (_) {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem('ws-locale', locale);
      localStorage.setItem('ws-theme', theme);
    } catch (_) {
      /* ignore */
    }
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en';
  }, [locale, theme, ready]);

  const setLocale = (next) => setLocaleState(next);
  const setTheme = (next) => setThemeState(next);
  const t = i18n[locale] || i18n.en;

  return (
    <WorkspacePrefsContext.Provider
      value={{ locale, setLocale, theme, setTheme, t }}
    >
      {children}
    </WorkspacePrefsContext.Provider>
  );
};

export const useWorkspacePrefs = () => useContext(WorkspacePrefsContext);
