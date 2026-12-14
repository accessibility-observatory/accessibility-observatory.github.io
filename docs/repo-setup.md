---
cursor:
  subagentId: "bc-367d19c4-d4f9-5cd0-9171-ef0e3cb0fbd5"
---

# Observatory repo setup (2026-12-09, Europe/Paris)

## Decision

**Public Observatory site (single repo):**  
[`accessibility-observatory/accessibility-observatory.github.io`](https://github.com/accessibility-observatory/accessibility-observatory.github.io) (public).

| Role | Location | Live URL |
|---|---|---|
| React/Vite source + Pages publish | this repo (`site/`, root after `sync-pages-root`) | https://accessibility-observatory.github.io/en/ |
| Private veille / `benchmark.json` | local `../benchmark/` (SSO workspace, not git) | n/a |

## Clone URLs

- HTTPS: `https://github.com/accessibility-observatory/audit-tools.git`
- SSH: `git@github.com:accessibility-observatory/audit-tools.git`
- Root site HTTPS: `https://github.com/accessibility-observatory/accessibility-observatory.github.io.git`
- Root site SSH: `git@github.com:accessibility-observatory/accessibility-observatory.github.io.git`

## Local paths (MacBook Air)

SSO workspace (parent folder is **not** a git repo):

`/Users/lucena/Developer/_Websites/accessibility-observatory/`

| Path | Remote / notes |
|---|---|
| `…/accessibility-observatory.github.io/` | `origin` → `accessibility-observatory/accessibility-observatory.github.io` |
| `…/benchmark/` | Private generator/data; **not** a git repository |
| `…/.tools/` | Local a11y npm tooling |

## What was done

1. Confirmed org ownership: user `ubirajaralucena` has **ADMIN** on both org repos; org login `accessibility-observatory`.
2. Chose **`audit-tools`** as the React/Vite implementation home (existing Pages project site). Did **not** invent another public app repo.
3. Verified remotes + push auth with local `gh` as `ubirajaralucena` (`GH_CONFIG_DIR=/Users/lucena/.config/gh`; worker’s default `gh` is unauthenticated). `git push --dry-run origin main` succeeds for `audit-tools`.
4. Minimal non-app scaffold on **`audit-tools`** (no React/Vite app):
   - `.gitignore` (Node/Vite placeholders)
   - `docs/implementation-gate.md` (explicit go required)
   - README section pointing at Cursor Project + gate doc
   - LICENSE already present (CC BY 4.0)
5. Light README link on **`accessibility-observatory.github.io`** → audit-tools + Project.
6. **Local commits only** (not pushed), matching prior Project practice for layout work:
   - `audit-tools`: commit after setup notes (local `main` now **ahead of `origin/main` by 2** — prior unpushed layout `490366b` + this setup commit).
   - `github.io`: one local commit; was previously in sync with `origin/main`, now ahead by 1.

## Commits (local)

Recorded at setup time — re-check with `git log -1` on each clone:

- `audit-tools`: setup commit message *Add repo-setup gate notes for Observatory React template* (on top of existing local *Improve page layout*).
- `accessibility-observatory.github.io`: *Link root site README to audit-tools and Cursor Project*.

## Cursor GitHub App / Cloud

- Org installation **exists**: Cursor app (`app_slug: cursor`, installation `190606586`), created **2026-12-08 21:05 Europe/Paris**.
- Settings: https://github.com/organizations/accessibility-observatory/settings/installations/190606586  
- `repository_selection`: **selected** (could not list selected repos via user `gh` token — API 404/403).
- `cursor-github` MCP (this run) **can read** both public org repos.
- Tracker **AATB-2** still open/for-review (“Cloud RequestAccess still fails until Cursor GitHub App is on the org”). App is now installed; if Cloud attach still fails, check that **both org repos are in the selected list** and re-test Cloud RequestAccess. Local self-hosted workers already manage git via user `gh`/HTTPS.

## Still blocked / gated

- **No React/Vite scaffold yet** — waits for a separate explicit user go after this setup.
- **Do not push** the local `audit-tools` commits until Ubirajara wants remote updated (diverged earlier; remote `main` was force-updated to `656bfd4`; local has layout + setup on top). Prefer a normal fast-forward push when ready — **no force-push**.
- **AATB-2**: confirm Cloud agent attach/push against selected-repo install (local path is fine).
- Private `benchmark/` remains local-only (intentional).

## Next

After user says go on implementation: scaffold Vite + React in `audit-tools` per [`docs/plans/observatory-template.plan.md`](plans/observatory-template.plan.md) and [`docs/token-wireframe-spec.md`](token-wireframe-spec.md).
