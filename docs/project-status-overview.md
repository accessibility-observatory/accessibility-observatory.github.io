# Accessibility Observatory — project history, state, next steps

**Audience:** `accessibility-observatory` (org + Project) · **As of:** 2026-12-09, Europe/Paris  
**Project agent:** Accessibility Audit Tools Benchmark (`bc-973b2b35-a021-489f-9c6d-309008578b7e`)  
**Note:** This Cursor Project chat still boots against the svg2gslides cloud machine; Observatory code lives on GitHub/Mac (see below).

---

## 1. What this Project is

Private research + public **Audit Tools Benchmark** for the Accessibility Observatory: a WAS-like research-report site (calm findings, equal `en` / `fr` / `pt-BR`), not a marketing funnel. Stack locked for the rebuild: **React + Vite prerender from JSON**, broad **Radix** chrome, static **GitHub Pages**, Field Report tokens, CSS-first motion.

Owner: Ubirajara Lucena. Preference: **user keeps code control** — no silent UI coding; implement only after explicit go.

---

## 2. History (chronological)

### Phase A — Local benchmark / audit-tools polish

1. Ran the existing Python generator / SSO tree on macOS; empty regen diffs as a baseline.
2. Local a11y tooling (`.tools/a11ycheck`, W/JAVA/CHROME) and layout polish via `export_site.py`.
3. Local commit on `audit-tools` (layout) — checks green; screenshots in Project `media/`; **not pushed** at the time (AATB-1).
4. Cloud agents could not attach org repos until Cursor GitHub App was installed; local Mac `gh` as `ubirajaralucena` could push.

### Phase B — Research + product decisions

1. Research against svg2gslides / InspectA11y patterns and GOV.UK / WAS / Deque poles → `docs/a11y-template-research.md`.
2. Twenty product decisions (Radix breadth, theme, IA, density, filters, i18n, a11y bar, motion vetoes, etc.) locked into Project `preferences.md`.
3. Q20 chose **token + wireframe spec before code**.

### Phase C — Spec + plan (approved)

1. Drafted `docs/token-wireframe-spec.md` + `docs/plans/observatory-template.plan.md` (no UI code).
2. Open questions resolved (2026-12-09):
   - Category slugs: English-derived kebab
   - Type: IBM Plex Sans only
   - Root `/`: last-visit locale (cookie/`localStorage`) in v1; first visit = Accept-Language FR→`/fr/`, PT→`/pt/`, else `/en/`
   - Compare: query-param share URLs in v1
   - Breadcrumbs: **always** on applicable nested pages
3. Ubirajara: **Plan approved** 2026-12-09 → AATB-4 done.

### Phase D — Repo setup (local, done; push pending)

1. Explicit go on repo setup (not React scaffold).
2. Decision: implementation home = public **`accessibility-observatory/audit-tools`** (existing GH Pages project site). Org root redirect stays **`accessibility-observatory.github.io`**. No new public site repo.
3. Local SSO tree: `/Users/lucena/Developer/_Websites/accessibility-observatory/` (`audit-tools/`, `accessibility-observatory.github.io/`, private non-git `benchmark/`).
4. Minimal non-app notes committed locally (not pushed). Cursor GitHub App on org (install `190606586`, selected repos). Detail: `docs/repo-setup.md`.

---

## 3. Current state

| Area | State |
|---|---|
| Spec / plan | **Approved** — implement gated on explicit go |
| Implementation repo | [accessibility-observatory/audit-tools](https://github.com/accessibility-observatory/audit-tools) |
| Live site today | https://accessibility-observatory.github.io/audit-tools/ (Python-exported static) |
| Local Mac paths | SSO parent + `audit-tools` / github.io / `benchmark` (see `docs/repo-setup.md`) |
| Unpushed local commits | `audit-tools` ahead of `origin/main` by 2 (layout + setup); github.io ahead by 1 |
| This Project’s open Cursor folder | **Not** Observatory — still svg2gslides cloud workspace; open Mac folder or attach repo to see it in the IDE |
| Cloud vs `audit-tools` | Repo visible/approved for Cloud workers; confirm App “selected repos” includes both org repos |
| React/Vite scaffold | **Not started** |
| Tracker (open) | AATB-1 layout (unpushed) · AATB-2 GitHub org / Cloud attach verify · AATB-5 repo setup (local done, push / IDE attach pending) |

### Key Library docs

- [Token + wireframe spec](token-wireframe-spec.md)
- [Implementation plan](plans/observatory-template.plan.md)
- [Repo setup handoff](repo-setup.md)
- [A11y template research](a11y-template-research.md)
- Project `preferences.md` (Cursor Project store; not copied into this repo)

---

## 4. Next steps (recommended order)

1. **Push** (when Ubirajara says so): `audit-tools` then github.io — fast-forward only, **no force-push**.
2. **See the repo in Cursor:** File → Open Folder on  
   `/Users/lucena/Developer/_Websites/accessibility-observatory/audit-tools/`  
   (or attach that GitHub repo as this Project’s workspace / Cloud environment).
3. **Verify Cloud:** both org repos in Cursor App selected list; smoke a Cloud worker on `audit-tools` if desired; close AATB-2 when attach works.
4. **Explicit implement go** → scaffold Vite + React prerender in `audit-tools` per approved plan (tokens → chrome → routes → filters/compare → i18n publish gate → a11y_check rewrite → motion; SR pass later).
5. Keep private **`benchmark/`** local/SSO (not a public git remote) unless the owner decides otherwise.

### Do not

- Start React UI without an explicit “go” after push/attach clarity.
- Force-push `main` on org repos.
- Treat incomplete TM as shippable (block publish until en/fr/pt-BR complete).

---

## 5. One-line summary

Research phase and template **spec are done and approved**; **repos exist** (implement in `audit-tools`); **local setup commits await push**; **Cursor Project UI still isn’t pointed at that folder**; **React rebuild waits for an explicit go**.
