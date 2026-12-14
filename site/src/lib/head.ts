import { getUi } from '@/i18n/loadUi';
import { HTML_LANG, LOCALES, type Locale } from './locale';

const BASE = 'https://accessibility-observatory.github.io';

export function renderHead(locale: Locale, pathname: string): string {
  const ui = getUi(locale);
  const lang = HTML_LANG[locale];
  const canonical = `${BASE}${pathname}`;
  const links = LOCALES.map((l) => {
    const p = pathname.replace(/^\/(en|fr|pt)/, `/${l}`);
    const hreflang = l === 'en' ? 'en' : l === 'fr' ? 'fr' : 'pt-BR';
    return `<link rel="alternate" hreflang="${hreflang}" href="${BASE}${p}">`;
  }).join('\n');
  return `<title>${ui.siteTitle} | ${ui.siteBrand}</title>
<meta name="description" content="${ui.homeLead.replace(/"/g, '&quot;').slice(0, 160)}">
<link rel="canonical" href="${canonical}">
${links}
<link rel="alternate" hreflang="x-default" href="${BASE}/en/">`;
}