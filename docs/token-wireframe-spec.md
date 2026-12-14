---
cursor:
  subagentId: "bc-5d57da98-f95e-589c-ac82-9d7e2b0a32dd"
title: "Observatory token + wireframe spec"
status: approved
date: "2026-12-09"
tz: Europe/Paris
approved: "2026-12-09"
approved_tz: Europe/Paris
---

# Accessibility Observatory — token + wireframe spec

**Status:** **Approved** (2026-12-09, Europe/Paris) · §7 closed · token/wireframe plan + rest of spec approved by Ubirajara · **No UI code** · Reflects locked decisions in `preferences.md` (through 2026-12-09) and research in `docs/a11y-template-research.md`.

**Stack (locked):** React + Vite prerender from JSON · Radix broad in v1 · static GitHub Pages for now · CSS-first motion · equal `en` / `fr` / `pt-BR`.

**React visual source of truth (2026-12-10):** The shipped UI in `site/` follows the Hetzel adaptation in the repo-root [`DESIGN-target.md`](../../DESIGN-target.md) (navy, Plus Jakarta / Inter / JetBrains, sky focus). §3 “Field Report” teal/copper tokens below are **superseded for React**; IA, routes, and a11y rules in this document still apply.

---

## 1. Product framing

### What this product is

A **research-report data product** (WAS pole): calm, scannable findings, sourced facts vs labelled analysis, open data. Readers stay for hours with tool fiches, category analysis, and coverage matrices — not for an install funnel.

Tone: institutional field report. Stats and findings first. Chrome is quiet. Content carries authority.

### What we refuse

| Refuse | Why |
|---|---|
| Marketing full-bleed hero, promo bands, install CTAs | Buries TOC, matrix, findings |
| Purple-on-white / indigo gradient “AI slop” | Explicit frontend anti-pattern |
| Cream + expressive serif + terracotta cliché | Same; also fights data density |
| Glow effects, rounded-full pill spam, emoji chrome | Noise on a research surface |
| Card-everything on desktop comparison | Tables when comparison needs columns; cards/lists elsewhere |
| Auto “conforme WCAG/RGAA/AAA” badges | Automated gates only until human SR audit |
| Scroll-driven section reveals | Ban; motion is chrome enter/exit only |
| Sticky marketing header covering focused cells | Restrained sticky OK; must pass sticky-focus checks |
| Copying svg2gslides violet brand tokens | Borrow rules (focus/elevation/motion), not palette |
| Incomplete TM publish with FR fallback | Block publish until en/fr/pt-BR complete |
| Author disclosure in header chrome | Method/sources only |

**Exception (2026-12-10, React / Hetzel):** A **full-viewport-width institutional hero** on `/{lang}/` only is allowed and is defined in repo-root [`DESIGN-target.md`](../../DESIGN-target.md). It is not a marketing landing: same benchmark title, sourced lead, and key stats—no install CTAs or promo bands. Background is **opaque navy** edge-to-edge; copy stays in the centered `--shell-max` (90rem) column. Optional sky radial **background-image** on that opaque base is permitted if `npm run check:a11y` stays green; otherwise solid navy only. Scroll-driven motion and decorative glow on data tables remain refused.

### Brand test

Removing the site chrome must still leave “Accessibility Observatory / Audit Tools Benchmark” as the dominant first-viewport signal — title + one lead sentence + key stats — not a generic SaaS landing.

---

## 2. IA & routes

### Locales (equal; no reference language)

| UI / HTML | Path prefix | `hreflang` |
|---|---|---|
| English | `/en/` | `en` |
| Français | `/fr/` | `fr` |
| Português (Brasil) | `/pt/` | `pt-BR` |
| — | `/` → last-visit locale if stored, else language detect → `/fr/` · `/pt/` · else `/en/` (see Root redirect below) | `x-default` → `/en/` |

Every public surface has reciprocal `hreflang` + equal structure. No primary locale in copy or routing policy.

### Root redirect `/` (locked 2026-12-09; corrected same day)

**Return visits (v1 — required):** After the first visit, remember the last **chosen** (language control) or **resolved** (first-visit redirect) locale in a cookie and/or `localStorage`, and use that stored preference for `/` redirects on return visits.

**First visit / no stored preference:** Detect the browser language (`Accept-Language` and/or `navigator.language`). Map:

| Detected language | Redirect |
|---|---|
| French (`fr` / `fr-*`) | `/fr/` |
| Portuguese (`pt` / `pt-*`, including `pt-BR`) | `/pt/` |
| Anything else | `/en/` |

Last-visit memory **is** required in v1 (prior “do not use cookie/`localStorage`” wording was wrong and is reversed). `x-default` remains `/en/`.

### Proposed URL map

Stable **locale-neutral slugs** derived from current categories in `benchmark.json` / `export_site.py` (French source labels kept in data; UI shows TM). Do not rename categories in data for this template — only route IDs.

| Route | Purpose | Landmarks |
|---|---|---|
| `/{lang}/` | Home / overview: lead, stats, summary, gaps teaser, category index cards, links to matrix & survey | `banner` · `nav` (site) · `main` · `contentinfo` |
| `/{lang}/coverage/` | Coverage matrix of audit steps × categories | same + **always** breadcrumbs + page TOC |
| `/{lang}/gaps/` | What auditors are missing (findings list) | same + **always** breadcrumbs |
| `/{lang}/categories/{slug}/` | Per-category analysis + tool cards/list (+ rare compare table) | same + **always** breadcrumbs + local TOC / accordion |
| `/{lang}/survey/` | WebAIM tool-use figures | same + **always** breadcrumbs |
| `/{lang}/comparisons/` | Other published comparisons (informational list) | same + **always** breadcrumbs |
| `/{lang}/method/` | Method and sources **+ author disclosure** | same + **always** breadcrumbs |
| `/{lang}/compare/` | Compare mode (select tools/categories; filtered view) | same + **always** breadcrumbs + dialog/sheet landmarks |

Optional later (not required for v1 ship): `/{lang}/tools/{id}/` deep links if fiches grow past in-category anchors.

### Category slugs (v1 — locked 2026-12-09)

English-derived kebab slugs below are **accepted** as the stable route IDs. Do not switch to numeric `category-01`…`10` for v1.

| # | Slug | FR (data) | EN (TM) | PT (TM) |
|---|---|---|---|---|
| 1 | `engines-checkers-platforms` | Moteurs, vérificateurs et plateformes automatiques | Engines, checkers and automated platforms | Motores, verificadores e plataformas automáticas |
| 2 | `manual-guided-inspection` | Inspection manuelle et guidée | Manual and guided inspection | Inspeção manual e guiada |
| 3 | `bookmarklets` | Bookmarklets | Bookmarklets | Bookmarklets |
| 4 | `devtools-audit-browsers` | DevTools et navigateurs d'audit | DevTools and audit browsers | DevTools e navegadores de auditoria |
| 5 | `contrast-colour-visual-safety` | Contraste, couleur et sécurité visuelle | Contrast, colour and visual safety | Contraste, cor e segurança visual |
| 6 | `assistive-technologies` | Technologies d'assistance | Assistive technologies | Tecnologias assistivas |
| 7 | `pdf-documents-media` | PDF, documents et médias | PDF, documents and media | PDF, documentos e mídias |
| 8 | `audit-management-reports` | Gestion d'audit et rapports de conformité | Audit management and compliance reports | Gestão de auditoria e relatórios de conformidade |
| 9 | `emerging-ide-mcp-ai` | Émergents : IDE, MCP, IA et extensions | Emerging: IDE, MCP, AI and extensions | Emergentes: IDE, MCP, IA e extensões |
| 10 | `standards-guidelines` | Référentiels et normes | Standards and guidelines | Referenciais e normas |

Note: category 10 stays content (frameworks), excluded from coverage matrix as today.

### Navigation model

1. **Skip link** → `#main` (first focusable in shell).
2. **Site header (`banner`)** — wordmark/title link to `/{lang}/`; **language** control (Radix); **theme** control (light/dark/system); **Compare** entry; optional compact **Contents** button (opens TOC drawer on small viewports).
3. **Primary nav** — Overview · Coverage · Gaps · Categories (dropdown or drawer listing 10) · Survey · Comparisons · Method. `aria-current="page"` on active.
4. **Page TOC** — on long pages: horizontal chip list (≥44×44 chrome) or Radix drawer on narrow viewports; in-page `#` targets with `scroll-padding` for any restrained sticky chrome.
5. **Footer (`contentinfo`)** — licence, data JSON link, honesty line on automated a11y checks (no SR claim), no author blurb here.
6. **Breadcrumbs (always, locked 2026-12-09)** — Mandatory on every applicable non-home page where the IA defines a trail. Not optional. At minimum: category pages (`Home › Categories › {name}`) and compare (`Home › Compare`). Apply the same always-on pattern to other nested routes (coverage, gaps, survey, comparisons, method, category index if distinct): `Home › {Page}`. Use `<nav aria-label="Breadcrumb">` (or locale-equivalent accessible name) with the current page not as a link (or `aria-current="page"`).

---

## 3. Design tokens

New **Observatory “Field Report”** identity — cool institutional surfaces, deep teal-ink brand, copper focus (not svg2gslides violet; not locked navy `#0b2545` + amber `#b35900`). Primitives stay fixed; **semantic** tokens flip with theme.

### 3.1 Colour primitives (starter)

| Token | Hex | Approx OKLCH | Role |
|---|---|---|---|
| `--obs-ink-950` | `#0E1C1C` | `oklch(0.18 0.02 180)` | Darkest ink |
| `--obs-ink-800` | `#163A3A` | `oklch(0.28 0.04 185)` | Brand / header |
| `--obs-ink-600` | `#2A5555` | `oklch(0.40 0.04 185)` | Secondary brand |
| `--obs-teal-700` | `#0B5F75` | `oklch(0.45 0.07 220)` | Links (light) |
| `--obs-teal-400` | `#3BA3BC` | `oklch(0.68 0.08 220)` | Links (dark) |
| `--obs-copper-600` | `#C2410C` | `oklch(0.55 0.16 45)` | Focus / accent |
| `--obs-copper-400` | `#FB923C` | `oklch(0.75 0.14 55)` | Focus on dark surfaces |
| `--obs-focus-yg` | `#FFBF47` | `oklch(0.84 0.14 85)` | High-vis focus fill (GOV-like) |
| `--obs-stone-50` | `#F2F4F6` | `oklch(0.96 0.005 250)` | Page bg light |
| `--obs-stone-100` | `#E8EBEE` | `oklch(0.93 0.006 250)` | Soft / zebra |
| `--obs-white` | `#FFFFFF` | `oklch(1 0 0)` | Panels |
| `--obs-fg` | `#1A1F1F` | `oklch(0.22 0.01 180)` | Body text light |
| `--obs-muted` | `#4A5560` | `oklch(0.45 0.015 250)` | Secondary text |
| `--obs-line` | `#6B7280` | `oklch(0.55 0.015 260)` | Borders interactive |
| `--obs-rule` | `#C5CBD3` | `oklch(0.84 0.01 250)` | Hairline rules |
| `--obs-cover` | `#0B3D1E` / bg `#CDEEDB` | — | Coverage “covers” (dual-coded) |
| `--obs-partial` | `#4D3500` / bg `#FFE9A8` | — | Coverage “partial” |
| `--obs-none` | `#2B2B2B` / bg `#ECECEC` | — | Coverage “not covered” |

Coverage cells keep **symbol + text** (● / ◐ / ○ + label); colour is never sole carrier.

### 3.2 Semantic mapping (theme toggle)

| Semantic | Light | Dark |
|---|---|---|
| `--bg` | stone-50 | ink-950 |
| `--panel` | white | `#152626` |
| `--fg` | ink fg | `#E8EEF0` |
| `--muted` | muted | `#A8B4B8` |
| `--link` | teal-700 | teal-400 |
| `--brand` | ink-800 | teal-400 |
| `--header-bg` | ink-800 | ink-950 |
| `--header-fg` | white | `#E8EEF0` |
| `--rule` / `--line` | rule / line | `#3D4F4F` / `#7A8A8A` |
| `--focus-ring` | copper-600 | copper-400 |
| `--focus-ring-on-brand` | focus-yg | focus-yg |
| `--soft` | stone-100 | `#1C2E2E` |
| `--elev-shadow` | ink @ low alpha | black @ higher alpha |

**Theme control:** `light` | `dark` | `system`. Persist preference (`localStorage` key `obs-theme`); `system` follows `prefers-color-scheme`. Apply via `data-theme` on `<html>` (resolved value for light/dark; media query when system). Never flash wrong theme: inline boot script in prerender shell.

### 3.3 Elevation (1–4)

| Level | Use | Recipe (light) |
|---|---|---|
| 1 | Resting cards / stats | `0 1px 2px oklch(0.2 0.02 180 / 0.06)` |
| 2 | Raised card hover / TOC panel | `0 2px 8px oklch(0.2 0.02 180 / 0.10)` |
| 3 | Menus, popovers, filter panel | `0 8px 24px oklch(0.2 0.02 180 / 0.14)` |
| 4 | Dialogs / drawers | `0 16px 40px oklch(0.15 0.02 180 / 0.22)` |

Never invent ad-hoc rgba shadow stacks in components — only elevation tokens.

### 3.4 Focus recipe

Canonical (all interactive chrome):

```text
outline: 3px solid var(--focus-ring);
outline-offset: 2px;
```

On brand/header surfaces: use `--focus-ring-on-brand` (yellow) so 3:1 non-text contrast holds. **Focus chrome = hover chrome + ring** (never rest + outline only). Never delay the focus ring for motion. Skip link: same recipe + high-contrast border.

### 3.5 Motion

| Token | Value | Use |
|---|---|---|
| `--motion-duration-instant` | `100ms` | Skip, colour state |
| `--motion-duration-short` | `150ms` | Hover, chip, menu item |
| `--motion-duration-medium` | `280ms` | Drawer / accordion / dialog enter-exit |
| `--motion-ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Enter |
| `--motion-ease-in` | `cubic-bezier(0.4, 0, 1, 1)` | Exit |

Rules: opacity + transform only; CSS-first (`data-state` / `aria-expanded`); **ban scroll-driven reveals**; no Framer/GSAP/Lottie; `prefers-reduced-motion: reduce` → instant show/hide, `scroll-behavior: auto`. Restrained sticky thead polish (elev-1 when stuck) OK if sticky-focus checks pass.

### 3.6 Type scale + pairing

**Sans-only throughout (locked 2026-12-09):** IBM Plex Sans for all text roles (UI, body, display/`h1`–`h2`). Drop IBM Plex Serif / any display-serif option. Sober institutional voice without Inter/Roboto as brand voice and without cream+terracotta serif cliché.

| Role | Primary | Fallback |
|---|---|---|
| UI / body / display (all headings) | **IBM Plex Sans** | `system-ui, "Segoe UI", Roboto, Arial, sans-serif` |
| Mono (codes, JSON paths) | **IBM Plex Mono** | `ui-monospace, Menlo, Consolas, monospace` |

Load via `font-display: swap`. Cool stone surfaces; weight/size hierarchy carries display emphasis (not a second family).

| Step | Size | Line | Use |
|---|---|---|---|
| `display` | `clamp(1.75rem, 3.5vw, 2.25rem)` | 1.2 | Page `h1` |
| `h2` | `1.5rem` | 1.25 | Section |
| `h3` | `1.25rem` | 1.3 | Category / tool group |
| `h4` | `1.0625rem` | 1.35 | Subheads |
| `body` | `1rem` (16px floor) | 1.6 | Prose |
| `lead` | `1.125rem` | 1.5 | Intro |
| `small` | `0.875rem` | 1.45 | Meta, captions |
| `stat` | `2rem` | 1.1 | Stats strip numbers |

**Measure:** prose / lists `max-width: 72ch`; shell up to `~90rem` for data; tables may use full shell width (GOV.UK “wider when content requires”).

**Spacing scale (rem):** `0.25 · 0.5 · 0.75 · 1 · 1.25 · 1.5 · 2 · 2.5 · 3 · 4`.

**Radii:** `--radius-sm: 0.25rem` · `--radius: 0.4rem` · `--radius-md: 0.6rem` (no pill-full for chrome).

**Touch / chrome targets:** ≥ **44×44 px** for site chrome (lang, theme, nav, filter, compare, TOC, dialogs). Inline prose links: underline tier, not inflated hit boxes (three link tiers).

---

## 4. Component inventory

### Radix (v1 — broad)

| Widget | Radix | Notes |
|---|---|---|
| Language menu | DropdownMenu or NavigationMenu | Escape + focus return; `aria-current` on active locale link target |
| TOC drawer (narrow) | Dialog or Sheet pattern (Dialog) | Focus trap; restore; labelled |
| Category / step justifications | Accordion | Prefer multi-expand where several justifications open |
| Filters panel | Dialog + Checkbox/Radio/Select as needed | Live region for result count; no layout-shift toast |
| Compare mode | Dialog + ToggleGroup / Checkbox | Selection summary in `role="status"` |
| Theme control | ToggleGroup or DropdownMenu | Three values: light / dark / system |

### Native / HTML-first (prefer)

| Piece | Control |
|---|---|
| Skip link | `<a class="skip" href="#main">` |
| Primary nav (desktop) | `<nav aria-label>` + links |
| Facts / Analysis labels | `<span class="label">` or `<p>` with visible text |
| Tool entry structure | headings + lists; cards as **interactive or narrow-reflow containers** only |
| External links | same-tab vs new-tab policy as today; new-tab text inside link |
| Coverage / survey dense matrices | real `<table>` + sticky thead + window scroll; card reflow &lt; ~72rem |
| Simple single disclosure | native `<details>` OK when Radix accordion unnecessary |

### Chrome set

Skip · Language · Theme · Site nav · Breadcrumbs (always on applicable pages) · Page TOC (chips / drawer) · Filters · Compare entry · Dialogs/drawers · Footer honesty line.

### Content set

Stats strip · Finding cards · Category index cards · Tool cards/lists · Rare comparison tables · Facts vs Analysis callouts · Method prose + author disclosure · Open data link.

### Density rule

**Cards/lists primary.** Tables only when comparison truly needs aligned columns (coverage matrix, multi-tool compare, survey share tables). Sticky thead + window scroll remains default; labelled `overflow-x` region only if a future compact matrix requires it (do not silently wrap).

---

## 5. Wireframes

ASCII outlines. `#` = heading level. Landmarks noted.

### 5.1 Home / overview `/{lang}/`

```text
[a.skip → #main]

<header role="banner">
  ┌─────────────────────────────────────────────────────────────┐
  │ Accessibility Observatory          [Lang ▾] [Theme ▾] [Compare] │
  │ Audit Tools Benchmark                                         │
  │ nav: Overview* | Coverage | Gaps | Categories | Survey | …    │
  │ # h1  Accessibility Audit Tools Benchmark                     │
  │ lead (one sentence)                                           │
  │ meta: updated {date} · daily monitoring                       │
  └─────────────────────────────────────────────────────────────┘
</header>

<main id="main">
  [nav.toc — page contents chips]
  # h2 Summary
    [ul.stats — 4 fact tiles]
    [p overall + Facts/Analysis explainer]

  # h2 What auditors are missing (teaser)
    [list of 3 finding cards → link Gaps]

  # h2 Categories
    [ol of 10 category cards: name, count, one-line → /categories/{slug}/]

  # h2 Also in this report
    [links: Coverage matrix · Survey · Comparisons · Method]
</main>

<footer role="contentinfo"> … licence · JSON · a11y honesty … </footer>
```

### 5.2 Category page `/{lang}/categories/{slug}/`

```text
[banner: same chrome; Categories current]

<main id="main">
  [nav aria-label=Breadcrumb] Home / Categories / {Name}   ← always present
  # h1 {Category name}
  p published {n} entries

  [nav.toc or drawer trigger] Analysis · Coverage · Entries

  # h2 Analysis
    Strengths | Limits | Who | Trends | Missing  (cards or definition lists)
    [Radix Accordion: step-coverage justifications]

  # h2 Audit step coverage
    [table.cov or compact list — ●/◐/○ + text]

  # h2 Entries
    [FILTER bar → opens filters dialog]
    [ul tool cards — name, vendor/type, price, facts, analysis excerpts]
    Desktop compare: optional table.tools only if user enters Compare
</main>
```

### 5.3 Compare + filters panel

```text
Compare route `/{lang}/compare/`:

[banner: same chrome; Compare current]

<main id="main">
  [nav aria-label=Breadcrumb] Home / Compare
  # h1 Compare
  … selection summary / results …

Trigger: [Compare] or [Filters] in chrome / category toolbar (≥44×44)

Dialog (role="dialog", labelled by title):
  # h2 Compare tools   |   # h2 Filter entries
  ┌──────────────────────────────────────┐
  │ Search [____________]                │
  │ Categories  [☑]…                     │
  │ Audit steps [☑ cad] [☑ auto] …       │
  │ Type: Established / Emerging / Solo  │
  │ Pricing: …                           │
  │ ─────────────────────────────────    │
  │ status: {n} matches                  │
  │ [Clear]              [Apply / View]  │
  └──────────────────────────────────────┘
  Focus trap · Esc closes · restore focus to trigger
  Results update list/table without shifting page chrome
</main>
```

Compare route `/{lang}/compare/` **must** support query-param share URLs in v1 (locked 2026-12-09), e.g. `?tools=id1,id2`. Still prerender a usable empty state when params are absent or invalid. Breadcrumbs on this route are **always** present (not optional).

### 5.4 Theme / language chrome

```text
header actions (end of banner):
  [Language] Radix menu
      ○ English     → /en/...equivalent
      ○ Français    → /fr/...
      ● Português   aria-checked / aria-current on navigation target
  [Theme] Radix menu or toggle group
      ○ Light
      ○ Dark
      ● System (device)
```

Language switch = **full navigation** to equivalent path (good for a11y, equal locales) **and** updates the last-visit locale memory used by `/` on return. Theme switch = client preference only (no URL segment).

---

## 6. A11y & QA gates

### Bar

| Surface | Bar |
|---|---|
| Content | WCAG 2.2 **AA** + **RGAA** practices (HTML-first, Name-in-Label, landmarks, contrast) |
| Chrome controls | Selected **AAA** target size (**44×44**) |
| Claims | Automated checks only; footer honesty; **no** auto-conformance badge |
| SR | Ship with gates; **real VoiceOver/NVDA pass = follow-up** |

### Suite adaptation (`a11y_check`)

Keep core engines: vnu / html-validate / axe / Pa11y / structure / keyboard / 320px reflow / sticky-focus.

**Rewrite** brittle sticky/reflow assumptions for multi-route IA:

- Per-route fixtures (home, category, coverage, compare dialog open).
- Sticky thead still must not cover focused cells; any new sticky header needs `scroll-margin` / `scroll-padding` tests.
- Dialog/drawer: focus trap, Esc, restore; axe + manual keyboard script.
- Theme: contrast checks on **both** resolved light and dark.
- i18n: three locales in CI; structure parity (same landmarks/heading outline).

### Incomplete TM → publish block

Build/CI fails if any publishable string lacks `en` / `fr` / `pt-BR` translation memory entry. **No** French fallback with `lang="fr"` on other locales. Gate before GH Pages deploy.

### Motion / JS

Radix requires JS — acceptable per preferences. Prerender must still emit meaningful HTML (content readable in source). Reduced-motion must not block tasks.

---

## 7. Locked decisions (was open questions — closed 2026-12-09)

Ubirajara answered; overall approval of the rest of the spec is **done** (2026-12-09, Europe/Paris). Coding still waits on an attached/confirmed Observatory repo + explicit implement go (user keeps code control; no silent coding).

| # | Topic | Locked decision |
|---|---|---|
| 1 | **Category slugs** | Accept the English-derived kebab list in §2 (e.g. `engines-checkers-platforms`). Not numeric `category-01`…`10` for v1. |
| 2 | **Display type** | Sans-only throughout — **IBM Plex Sans** for all text; drop IBM Plex Serif / display-serif option. Mono remains IBM Plex Mono for codes. |
| 3 | **Root redirect `/`** | **Return visits:** remember last chosen/resolved locale (cookie and/or `localStorage`) and redirect `/` there. **First visit / no preference:** Accept-Language / `navigator.language` — FR → `/fr/`; PT (incl. `pt-BR`) → `/pt/`; otherwise → `/en/`. Last-visit memory is **in v1** (prior “no cookie” lock reversed). |
| 4 | **Compare deep links** | Query-param share URLs in v1 (e.g. `?tools=id1,id2`). |
| 5 | **Breadcrumbs** | **Always** on applicable pages (not optional). At least category + compare; same always-on trail on other nested IA routes. |

Non-blocking (can decide during implementation): exact Webfont self-host vs CDN; Storybook depth for chrome atoms.

---

## 8. Out of scope (this deliverable)

- No application / UI implementation
- No edits under `/Users/lucena/Developer/_Websites/accessibility-observatory/`
- No git commits or pushes
- No benchmark data / `deja-vus` / TM content changes
- No hosting migration beyond “GH Pages for now”
- No real screen-reader campaign (scheduled as follow-up after template ship)

Implementation phases after approval: see [`docs/plans/observatory-template.plan.md`](plans/observatory-template.plan.md). Next gated step: attach/confirm Observatory repo, then implement only on explicit go.

---

**Approved 2026-12-09 (Europe/Paris) · §7 closed · next: attach/confirm repo + explicit implement go**
