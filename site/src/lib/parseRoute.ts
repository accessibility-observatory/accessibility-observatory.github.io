import { indexForSlug } from './categorySlugs';
import { isLocale, type Locale } from './locale';

export function parseRoute(route: string): { locale: Locale; pathname: string } | null {
  const clean = route.replace(/^\//, '').replace(/\/$/, '');
  const parts = clean ? clean.split('/') : [];
  if (!parts.length || !isLocale(parts[0])) return null;
  const locale = parts[0];
  const rest = parts.slice(1);
  if (!rest.length) return { locale, pathname: `/${locale}/` };
  if (rest[0] === 'categories' && rest[1] && indexForSlug(rest[1]) >= 0) {
    return { locale, pathname: `/${locale}/categories/${rest[1]}/` };
  }
  const allowed = new Set(['benchmark', 'method']);
  if (allowed.has(rest[0])) return { locale, pathname: `/${locale}/${rest[0]}/` };
  return null;
}