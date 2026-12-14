#!/usr/bin/env node
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'i18n');
const files = readdirSync(root).filter((f) => /^ui\.[a-z]+\.json$/.test(f));
const data = Object.fromEntries(
  files.map((f) => {
    const lang = f.match(/^ui\.([a-z]+)\.json$/)[1];
    return [lang, JSON.parse(readFileSync(join(root, f), 'utf8'))];
  }),
);
const langs = Object.keys(data).sort();
if (langs.length < 3) {
  console.error('validate:tm — need ui.en, ui.fr, ui.pt');
  process.exit(1);
}
const keys = new Set();
for (const lang of langs) {
  for (const k of Object.keys(data[lang])) keys.add(k);
}
let fail = false;
for (const key of [...keys].sort()) {
  const missing = langs.filter((l) => data[l][key] === undefined || data[l][key] === '');
  if (missing.length) {
    console.error(`validate:tm — missing "${key}" in: ${missing.join(', ')}`);
    fail = true;
  }
}
if (fail) process.exit(1);
console.log(`validate:tm — OK (${keys.size} keys, ${langs.join('/')})`);