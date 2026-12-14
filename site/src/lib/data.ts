import type { BenchmarkData } from './types';
import type { Locale } from './locale';
import fr from '@data/benchmark.fr.json';
import en from '@data/benchmark.en.json';
import pt from '@data/benchmark.pt.json';

const byLocale: Record<Locale, BenchmarkData> = {
  fr: fr as BenchmarkData,
  en: en as BenchmarkData,
  pt: pt as BenchmarkData,
};

export function getBenchmark(locale: Locale): BenchmarkData {
  return byLocale[locale];
}