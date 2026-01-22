// =============================================================================
// FILE: lib/i18n/index.ts
// MetaCognixion i18n System
// Multi-language support with React hooks and utilities
// =============================================================================

import { Locale, locales, defaultLocale, isRTL, localeNames, localeFlags } from './config';
import en, { Translations } from './locales/en';

// -----------------------------------------------------------------------------
// LAZY LOAD TRANSLATIONS
// -----------------------------------------------------------------------------

const translationLoaders: Record<Locale, () => Promise<{ default: Translations }>> = {
  en: () => Promise.resolve({ default: en }),
  es: () => import('./locales/es'),
  fr: () => import('./locales/fr'),
  de: () => import('./locales/de').catch(() => ({ default: en })), // Fallback
  pt: () => import('./locales/pt').catch(() => ({ default: en })), // Fallback
  zh: () => import('./locales/zh'),
  ja: () => import('./locales/ja').catch(() => ({ default: en })), // Fallback
  ar: () => import('./locales/ar'),
};

// Cache loaded translations
const translationCache: Partial<Record<Locale, Translations>> = { en };

export async function loadTranslations(locale: Locale): Promise<Translations> {
  if (translationCache[locale]) {
    return translationCache[locale]!;
  }
  
  try {
    const module = await translationLoaders[locale]();
    translationCache[locale] = module.default;
    return module.default;
  } catch (error) {
    console.error(`Failed to load translations for ${locale}, falling back to English`);
    return en;
  }
}

// Get translations synchronously (returns cached or English)
export function getTranslations(locale: Locale): Translations {
  return translationCache[locale] || en;
}

// -----------------------------------------------------------------------------
// TRANSLATION FUNCTION (t)
// -----------------------------------------------------------------------------

type PathKeys<T, Prefix extends string = ''> = T extends object
  ? {
      [K in keyof T]: K extends string
        ? T[K] extends object
          ? PathKeys<T[K], `${Prefix}${K}.`>
          : `${Prefix}${K}`
        : never;
    }[keyof T]
  : never;

type TranslationKey = PathKeys<Translations>;

function getNestedValue(obj: any, path: string): string {
  return path.split('.').reduce((acc, key) => acc?.[key], obj) || path;
}

export function createTranslator(locale: Locale) {
  const translations = getTranslations(locale);
  
  return function t(key: string, params?: Record<string, string | number>): string {
    let value = getNestedValue(translations, key);
    
    if (typeof value !== 'string') {
      console.warn(`Translation key not found: ${key}`);
      return key;
    }
    
    // Replace parameters like {{name}}
    if (params) {
      Object.entries(params).forEach(([paramKey, paramValue]) => {
        value = value.replace(new RegExp(`{{${paramKey}}}`, 'g'), String(paramValue));
      });
    }
    
    return value;
  };
}

// -----------------------------------------------------------------------------
// LOCALE DETECTION
// -----------------------------------------------------------------------------

export function detectLocale(): Locale {
  if (typeof window === 'undefined') {
    return defaultLocale;
  }
  
  // Check URL parameter
  const urlParams = new URLSearchParams(window.location.search);
  const urlLocale = urlParams.get('lang') as Locale;
  if (urlLocale && locales.includes(urlLocale)) {
    return urlLocale;
  }
  
  // Check localStorage
  const storedLocale = localStorage.getItem('mc_locale') as Locale;
  if (storedLocale && locales.includes(storedLocale)) {
    return storedLocale;
  }
  
  // Check browser language
  const browserLang = navigator.language.split('-')[0] as Locale;
  if (locales.includes(browserLang)) {
    return browserLang;
  }
  
  return defaultLocale;
}

export function setLocale(locale: Locale): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('mc_locale', locale);
    
    // Update HTML attributes
    document.documentElement.lang = locale;
    document.documentElement.dir = isRTL(locale) ? 'rtl' : 'ltr';
    
    // Reload to apply changes (or use React context to update)
    // window.location.reload();
  }
}

// -----------------------------------------------------------------------------
// REACT CONTEXT & HOOKS
// -----------------------------------------------------------------------------

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: ReturnType<typeof createTranslator>;
  isRTL: boolean;
  locales: typeof locales;
  localeNames: typeof localeNames;
  localeFlags: typeof localeFlags;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ 
  children, 
  initialLocale 
}: { 
  children: ReactNode; 
  initialLocale?: Locale;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale || defaultLocale);
  const [isLoaded, setIsLoaded] = useState(false);
  
  useEffect(() => {
    const detected = detectLocale();
    setLocaleState(detected);
    
    loadTranslations(detected).then(() => {
      setIsLoaded(true);
    });
  }, []);
  
  useEffect(() => {
    // Update HTML attributes when locale changes
    document.documentElement.lang = locale;
    document.documentElement.dir = isRTL(locale) ? 'rtl' : 'ltr';
  }, [locale]);
  
  const handleSetLocale = async (newLocale: Locale) => {
    await loadTranslations(newLocale);
    setLocaleState(newLocale);
    setLocale(newLocale);
  };
  
  const value: I18nContextValue = {
    locale,
    setLocale: handleSetLocale,
    t: createTranslator(locale),
    isRTL: isRTL(locale),
    locales,
    localeNames,
    localeFlags,
  };
  
  if (!isLoaded) {
    return null; // Or a loading spinner
  }
  
  return (
    <I18nContext.Provider value={value}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}

export function useTranslation() {
  const { t, locale, isRTL } = useI18n();
  return { t, locale, isRTL };
}

// -----------------------------------------------------------------------------
// LANGUAGE SELECTOR COMPONENT
// -----------------------------------------------------------------------------

export function LanguageSelector({ className = '' }: { className?: string }) {
  const { locale, setLocale, locales, localeNames, localeFlags } = useI18n();
  
  return (
    <select
      value={locale}
      onChange={(e) => setLocale(e.target.value as Locale)}
      className={`bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-cyan-500 ${className}`}
      aria-label="Select language"
    >
      {locales.map((loc) => (
        <option key={loc} value={loc}>
          {localeFlags[loc]} {localeNames[loc]}
        </option>
      ))}
    </select>
  );
}

// Compact version with just flags
export function LanguageSelectorCompact({ className = '' }: { className?: string }) {
  const { locale, setLocale, locales, localeFlags, localeNames } = useI18n();
  
  return (
    <div className={`relative inline-block ${className}`}>
      <select
        value={locale}
        onChange={(e) => setLocale(e.target.value as Locale)}
        className="appearance-none bg-transparent text-2xl cursor-pointer focus:outline-none"
        aria-label="Select language"
        title={localeNames[locale]}
      >
        {locales.map((loc) => (
          <option key={loc} value={loc}>
            {localeFlags[loc]}
          </option>
        ))}
      </select>
    </div>
  );
}

// -----------------------------------------------------------------------------
// UTILITIES
// -----------------------------------------------------------------------------

export function formatDate(date: Date | string, locale: Locale): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatNumber(num: number, locale: Locale): string {
  return new Intl.NumberFormat(locale).format(num);
}

export function formatCurrency(amount: number, locale: Locale, currency = 'USD'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount);
}

export function formatRelativeTime(date: Date | string, locale: Locale): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);
  
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
  
  if (diffDays > 0) return rtf.format(-diffDays, 'day');
  if (diffHours > 0) return rtf.format(-diffHours, 'hour');
  if (diffMins > 0) return rtf.format(-diffMins, 'minute');
  return rtf.format(-diffSecs, 'second');
}

// -----------------------------------------------------------------------------
// EXPORTS
// -----------------------------------------------------------------------------

export {
  Locale,
  locales,
  defaultLocale,
  isRTL,
  localeNames,
  localeFlags,
  Translations,
};
