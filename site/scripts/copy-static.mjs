#!/usr/bin/env node
import { copyFileSync, cpSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const siteRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const repoRoot = join(siteRoot, '..');
const dist = join(siteRoot, 'dist');

mkdirSync(join(dist, 'data'), { recursive: true });
cpSync(join(repoRoot, 'data'), join(dist, 'data'), { recursive: true });
for (const f of ['benchmark-public.json', 'METHODOLOGY.md', 'LICENSE', 'robots.txt']) {
  const src = join(repoRoot, f);
  if (existsSync(src)) copyFileSync(src, join(dist, f));
}