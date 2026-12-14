import { CATEGORY_SLUGS } from './categorySlugs';
import { LOCALES } from './locale';

const STATIC = ['', 'benchmark', 'method'] as const;

export function prerenderRoutes(): string[] {
  const routes: string[] = [];
  for (const lang of LOCALES) {
    for (const seg of STATIC) {
      routes.push(seg ? `/${lang}/${seg}/` : `/${lang}/`);
    }
    for (const slug of CATEGORY_SLUGS) {
      routes.push(`/${lang}/categories/${slug}/`);
    }
  }
  return routes;
}

export function equivalentPath(pathname: string, targetLang: string): string {
  const m = pathname.match(/^\/(en|fr|pt)(\/.*)?$/);
  if (!m) return `/${targetLang}/`;
  const rest = m[2] || '/';
  return `/${targetLang}${rest === '/' ? '/' : rest}`;
}