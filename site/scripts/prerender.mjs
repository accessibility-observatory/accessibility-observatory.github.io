#!/usr/bin/env node
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const siteRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(siteRoot, 'dist');
const serverEntry = join(dist, 'server', 'entry-server.js');

const { render, prerenderRoutes } = await import(serverEntry);
const templatePath = join(dist, 'index.html');
let template = readFileSync(templatePath, 'utf8');

const routes = prerenderRoutes();
for (const route of routes) {
  const { html, lang, head } = render(route);
  let doc = template
    .replace('<html lang="en">', `<html lang="${lang}">`)
    .replace('<!--ssr-head-->', head || '')
  if (!doc.includes('<div id="root">')) {
    doc = doc.replace(
      '<div id="root"></div>',
      `<div id="root">${html}</div>`,
    );
  } else {
    doc = doc.replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root">${html}</div>`);
  }
  const rel = route === '/' ? 'index.html' : `${route.replace(/^\//, '')}/index.html`;
  const out = join(dist, rel);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, doc, 'utf8');
}
console.log(`prerender — ${routes.length} routes`);