import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { ProductItem } from '../types';

export type Lang = 'ar' | 'en';
export type Theme = 'dark' | 'light';

interface PreferencesContextValue {
  lang: Lang;
  theme: Theme;
  isEn: boolean;
  isLight: boolean;
  logoSrc: string;
  toggleLang: () => void;
  toggleTheme: () => void;
  t: (ar: string, en: string) => string;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

const LANG_KEY = 'elredeny_site_lang_v2';
const THEME_KEY = 'elredeny_site_theme_v2';

export function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/201020076343?text=${encodeURIComponent(text)}`;
}

export function buildProductWhatsAppUrl(product: ProductItem, lang: Lang): string {
  const msg =
    lang === 'en'
      ? `Hello El Redeny Company, I would like a price quote for: ${product.englishName} (${product.sku})`
      : `السلام عليكم شركة الرديني، أرغب في معرفة سعر وتوفر الصنف: ${product.name} (${product.sku})`;
  return buildWhatsAppUrl(msg);
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = window.localStorage.getItem(LANG_KEY);
      if (saved === 'en' || saved === 'ar') return saved;
    } catch {
      // ignore storage errors
    }
    return 'ar';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore storage errors
    }
    return 'dark';
  });

  useEffect(() => {
    const isEn = lang === 'en';
    document.documentElement.lang = lang;
    document.documentElement.dir = isEn ? 'ltr' : 'rtl';
    document.title = isEn
      ? 'El Redeny Company | CNC Machines, Mold Supplies & Precision Tooling'
      : 'شركة الرديني | ماكينات CNC ومستلزمات الاسطمبات وعدد القطع والتصنيع الدقيق';
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
      root.classList.remove('light');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#F5F4F0' : '#090A0C');
    }
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const value: PreferencesContextValue = {
    lang,
    theme,
    isEn: lang === 'en',
    isLight: theme === 'light',
    logoSrc:
      theme === 'light'
        ? '/assets/images/logo-dark.png'
        : '/assets/images/logo-gold.png',
    toggleLang: () => setLang((prev) => (prev === 'ar' ? 'en' : 'ar')),
    toggleTheme: () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark')),
    t: (ar: string, en: string) => (lang === 'en' ? en : ar),
  };

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error('usePreferences must be used within PreferencesProvider');
  }
  return ctx;
}
