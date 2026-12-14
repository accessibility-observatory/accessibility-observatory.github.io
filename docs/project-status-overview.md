# Project status (Observatory site)

_Last updated: December 2026._

## Current architecture

| Piece | Location |
|--------|-----------|
| **Public site + benchmark UI** | Repo `accessibility-observatory.github.io`, served at site root (`/en/`, `/en/benchmark/`, …) |
| **Benchmark JSON** | Same repo: `/data/benchmark.{en,fr,pt}.json`, `/benchmark-public.json` |
| **Private veille / generator** | Local `benchmark/` (not in git) |
| **`audit-tools` repo** | Legacy redirects to the org site; Pages kept only so old `/audit-tools/*` links are not dead ends |

## Routes (EN examples)

| Page | URL |
|------|-----|
| Project home | `/en/` |
| Tools benchmark | `/en/benchmark/` |
| Method and sources | `/en/method/` |
| Standards timeline | `/en/categories/standards-guidelines/` |
| Tool categories | `/en/categories/<slug>/` |

## Stack

React + Vite + static prerender (`site/`), i18n UI JSON, standards timeline content in TypeScript modules, exported to `data/timeline.*.json` on build.

## Historical note

Earlier plans used a separate `audit-tools` project site under `/audit-tools/` and a root redirect. That was replaced by a single org-site repo and root URLs. Research docs under `docs/a11y-template-research.md` may still mention old paths.