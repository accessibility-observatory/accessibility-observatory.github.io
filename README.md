# Accessibility Observatory (org site)

Public site for [accessibility-observatory.github.io](https://accessibility-observatory.github.io/): project landing, tools benchmark, standards timeline, JSON data.

## Local development

From this repository root:

```bash
cd site && npm install
npm run dev
```

Open [http://localhost:5173/en/](http://localhost:5173/en/) (Vite serves from the site root; no `/audit-tools/` prefix).

Convenience scripts from the repo root (after `site` dependencies are installed):

```bash
npm run dev
npm run build
```

## Production build (GitHub Pages)

```bash
cd site && npm install && npm run build
node ../scripts/sync-pages-root.mjs
```

That copies `site/dist/` onto the repo root (`/en/`, `/data/`, …) for publishing on `main`.

## Layout

| Path | Role |
|------|------|
| `site/` | React/Vite source, prerender, `npm run dev` |
| `data/` | `benchmark.*.json`, `timeline.*.json` (veille + timeline export) |
| `docs/` | Observatory template / setup notes |
| `assets/` | Shared static assets (e.g. OG images) |

Private benchmark pipeline (local only): `../benchmark/` in the SSO workspace — `export_site.py` targets this repo (`--out` / `--org-out`).

## Licence

Content CC BY 4.0 — see [LICENSE](LICENSE).