// =============================================================================
// FILE: lib/i18n/config.ts
// MetaCognixion Internationalization Configuration
// Supports: English, Spanish, French, German, Portuguese, Chinese, Japanese, Arabic
// =============================================================================

export const defaultLocale = 'en';

export const locales = [
  'en',    // English (default)
  'es',    // Spanish
  'fr',    // French
  'de',    // German
  'pt',    // Portuguese
  'zh',    // Chinese (Simplified)
  'ja',    // Japanese
  'ar',    // Arabic (RTL)
] as const;

export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  en: 'English',
  es: 'Español',
  fr: 'Français',
  de: 'Deutsch',
  pt: 'Português',
  zh: '中文',
  ja: '日本語',
  ar: 'العربية',
};

export const localeFlags: Record<Locale, string> = {
  en: '🇺🇸',
  es: '🇪🇸',
  fr: '🇫🇷',
  de: '🇩🇪',
  pt: '🇧🇷',
  zh: '🇨🇳',
  ja: '🇯🇵',
  ar: '🇸🇦',
};

// RTL languages
export const rtlLocales: Locale[] = ['ar'];

export function isRTL(locale: Locale): boolean {
  return rtlLocales.includes(locale);
}

// Date/time formatting
export const dateFormats: Record<Locale, Intl.DateTimeFormatOptions> = {
  en: { month: 'short', day: 'numeric', year: 'numeric' },
  es: { day: 'numeric', month: 'short', year: 'numeric' },
  fr: { day: 'numeric', month: 'short', year: 'numeric' },
  de: { day: 'numeric', month: 'short', year: 'numeric' },
  pt: { day: 'numeric', month: 'short', year: 'numeric' },
  zh: { year: 'numeric', month: 'short', day: 'numeric' },
  ja: { year: 'numeric', month: 'short', day: 'numeric' },
  ar: { day: 'numeric', month: 'short', year: 'numeric' },
};

// Number formatting
export const numberFormats: Record<Locale, string> = {
  en: 'en-US',
  es: 'es-ES',
  fr: 'fr-FR',
  de: 'de-DE',
  pt: 'pt-BR',
  zh: 'zh-CN',
  ja: 'ja-JP',
  ar: 'ar-SA',
};
