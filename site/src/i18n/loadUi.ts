import type { Locale } from '@/lib/locale';
import en from './ui.en.json';
import fr from './ui.fr.json';
import pt from './ui.pt.json';

export type UiStrings = Record<string, string>;

const map: Record<Locale, UiStrings> = { en, fr, pt };

export function getUi(locale: Locale): UiStrings {
  return map[locale];
}

export function uiFormat(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
}