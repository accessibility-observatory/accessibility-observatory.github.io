#!/usr/bin/env node
/**
 * Copy site/dist/ onto the repo root for GitHub Pages (static /en/, /data/, …).
 * Source of truth stays under site/ and data/; run after `npm run build` in site/.
 */
import { cpSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'site', 'dist');

if (!existsSync(dist)) {
  console.error('sync-pages-root — missing site/dist; run: cd site && npm run build');
  process.exit(1);
}

const SKIP = new Set(['.git', 'server']);

for (const name of readdirSync(dist)) {
  if (SKIP.has(name)) continue;
  const src = join(dist, name);
  const dest = join(root, name);
  cpSync(src, dest, { recursive: true, force: true });
}

console.log(`sync-pages-root — published ${dist} → ${root}`);