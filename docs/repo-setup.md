# Repository setup (Observatory org site)

**Public site:** [accessibility-observatory/accessibility-observatory.github.io](https://github.com/accessibility-observatory/accessibility-observatory.github.io)  
**Live URL:** https://accessibility-observatory.github.io/  
**Legacy project repo:** [audit-tools](https://github.com/accessibility-observatory/audit-tools) — redirects only; no longer publishes the app or JSON.

## Local SSO layout (private workspace)

```
accessibility-observatory/          # not a git repo
  benchmark/                        # private pipeline (never push)
  accessibility-observatory.github.io/   # git clone — app + Pages output
  audit-tools/                      # git clone — legacy redirects only
```

## Remotes

- Org site: `git@github.com:accessibility-observatory/accessibility-observatory.github.io.git`
- Legacy: `git@github.com:accessibility-observatory/audit-tools.git`

## Dev

```bash
cd accessibility-observatory.github.io/site && npm install && npm run dev
# → http://localhost:5173/en/
```

## Publish (GitHub Pages)

From `accessibility-observatory.github.io/`:

```bash
npm run build:pages
git add … && git commit && git push origin main
```

`build:pages` runs Vite prerender, copies `site/dist/` to the repo root, and regenerates `sitemap.xml`.

## Data updates

From private `benchmark/`:

```bash
python3 export_site.py --out ../accessibility-observatory.github.io --org-out ../accessibility-observatory.github.io
cd ../accessibility-observatory.github.io && npm run build:pages
```

JSON lands in `data/` and `benchmark-public.json` at the org site root.