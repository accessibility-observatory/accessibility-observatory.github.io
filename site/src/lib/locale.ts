export const LOCALES = ['en', 'fr', 'pt'] as const;
export type Locale = (typeof LOCALES)[number];

export const HTML_LANG: Record<Locale, string> = {
  en: 'en',
  fr: 'fr',
  pt: 'pt-BR',
};

export function isLocale(s: string): s is Locale {
  return (LOCALES as readonly string[]).includes(s);
}

export function persistLocale(locale: Locale) {
  try {
    localStorage.setItem('obs-locale', locale);
  } catch {
    /* noop */
  }
}