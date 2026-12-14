#!/usr/bin/env node
/**
 * Write sitemap.xml at repo root from prerender routes (after site build).
 */
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const serverEntry = join(root, 'site', 'dist', 'server', 'entry-server.js');

const { prerenderRoutes } = await import(serverEntry);
const base = 'https://accessibility-observatory.github.io';
const today = new Date().toISOString().slice(0, 10);

function hreflangLinks(pathname) {
  const m = pathname.match(/^\/(en|fr|pt)(\/.*)?$/);
  if (!m) return '';
  const rest = m[2] ?? '/';
  const langs = [
    ['en', 'en'],
    ['fr', 'fr'],
    ['pt', 'pt-BR'],
  ];
  const links = langs.map(([code, hreflang]) => {
    const href = `${base}/${code}${rest}`;
    return `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}"/>`;
  });
  links.push(
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${base}/en${rest}"/>`,
  );
  return links.join('\n');
}

const routes = prerenderRoutes();
const urls = routes
  .map((route) => {
    const loc = `${base}${route}`;
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
${hreflangLinks(route)}
  </url>`;
  })
  .join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;

writeFileSync(join(root, 'sitemap.xml'), xml, 'utf8');
console.log(`sitemap.xml — ${routes.length} URLs`);