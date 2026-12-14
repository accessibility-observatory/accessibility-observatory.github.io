import { createContext, useContext, type ReactNode } from 'react';
import { getBenchmark } from '@/lib/data';
import type { BenchmarkData } from '@/lib/types';
import type { Locale } from '@/lib/locale';
import { getUi, type UiStrings } from '@/i18n/loadUi';

type SiteContextValue = {
  locale: Locale;
  ui: UiStrings;
  data: BenchmarkData;
};

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const value: SiteContextValue = {
    locale,
    ui: getUi(locale),
    data: getBenchmark(locale),
  };
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite outside provider');
  return ctx;
}