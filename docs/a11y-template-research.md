---
cursor:
  subagentId: "bc-9d5afef0-d12c-5caf-9705-d16f8e815acc"
---

# Accessibility Observatory — site template research (no implementation)

Research brief for rebuilding the **Accessibility Audit Tools Benchmark** public template with **Radix**, **CSS-first microinteractions**, and **strict accessibility**. Questions for Ubirajara are the main decision output.

**Scope of this note:** practices to borrow / reject, stack options, motion inventory, decision questions. **No UI implementation.** Benchmark data, `deja-vus`, and public automation folders were not modified.

**Path note (2026-12):** The live app and JSON are published from `accessibility-observatory.github.io` at the site root (`/en/benchmark/`, `/data/…`). References below to `audit-tools/` describe the earlier layout.

**Sources consulted (2026-12-08, Europe/Paris):**

| Source | Paths / URLs |
|---|---|
| svg2gslides DS | Drive clone `…/svg2gslides`: `DESIGN.md`, `website/src/**`, `.cursor/rules/design-system.mdc`, `design-tokens.mdc`, `a11y-engine.mdc`, `i18n-parity.mdc`, `pro-diamond.mdc`, `.cursor/skills/svg2gslides-microinteractions/`, personal `transitions-dev` |
| InspectA11y | Drive clone `…/InspectA11y`: website + `.cursor/rules/design-system.mdc`, `a11y-rgaa.mdc`, Radix deps, landing/sandbox CSS |
| Observatory (current) | `/Users/lucena/Developer/_Websites/accessibility-observatory/benchmark/export_site.py`, `audit-tools/en/`, layout handoff `internal/audit-tools-layout-handoff.md` |
| Dialog / preference history | Committed rules (strong); Cursor agent transcripts under `~/.cursor/projects/…svg2gslides*` and `…InspectA11y*` (implementation-heavy; few explicit “reject purple slop” chat quotes — that preference is locked in user/frontend rules) |
| Reference sites | [webaccessibilitysurvey.com](https://webaccessibilitysurvey.com/), [gov.uk](https://www.gov.uk/), [GOV.UK focus states](https://design-system.service.gov.uk/get-started/focus-states/), [dequeuniversity.com](https://dequeuniversity.com/) |

---

## 1. Best practices to borrow

### 1.A svg2gslides (Website DS + foundation)

Concrete, not generic:

1. **Tokenised focus, elevation, motion** — one focus recipe (`3px` + `2px` offset via `--svg2g-focus-ring*`), elevation **by layer** (`--svg2g-elevation-1…4`: cards 2, menus 3, modals 4), motion only via `--svg2g-motion-duration-*` / `--svg2g-motion-ease-*`. Never raw `0.15s` / rgba shadow stacks in new UI.
2. **CSS-first microinteractions (Transitions.dev)** — no Framer/GSAP by default; enter/exit driven by state (`data-state`, `aria-expanded`); opacity/transform preferred; **never delay the focus ring** for motion; global `prefers-reduced-motion: reduce` gate.
3. **Interactive-state matrix** — every control gets default / hover / `:focus-visible` / active (+ open/selected where relevant). Rule: **focus chrome = hover chrome + ring**, not “rest + outline only”.
4. **Radix where semantics are hard** — Website uses `@radix-ui/react-accordion` (`FaqAccordion`), Dialog/AlertDialog, Slot. Accordion leaves id wiring to Radix (`aria-controls` / `aria-labelledby`). Good pattern for disclosures **if** JS is allowed.
5. **Landmarks + link tiers** — one banner / main / contentinfo; navs labelled; **three link tiers** (inline prose underline vs 44px nav-list chrome vs ghost CTA) so mid-sentence links do not inflate line boxes.
6. **i18n parity with no primary locale** — equal treatment of locales; delta-only edits; structural divergence OK; every public surface under `/{lang}/…` with reciprocal `hreflang` (+ `x-default`). Observatory already mirrors the spirit with `en` / `fr` / `pt-BR` and equal UI string blocks in `export_site.py`.
7. **Dark mode policy (product)** — OS `prefers-color-scheme` only; **no theme toggle**. Remap semantics, keep primitives fixed.
8. **Anti-slop brand discipline** — tokens over hex; no mid-sentence Pro diamond; no decorative emoji chrome in product UI; Storybook + `check:ui-drift` as anti-drift (Observatory can adopt a lighter equivalent gate).

### 1.B InspectA11y

1. **HTML-first, ARIA last** (`a11y-rgaa.mdc`) — native controls before roles; Name-in-Label (2.5.3); never strip outline without replacement.
2. **Skip link(s)** on every chrome shell (`LandingV2`, `LegalLayout`, sandbox) — pattern already on Observatory.
3. **Radix scoped to hard widgets in the product** — Dialog, Toast, Tooltip, ToggleGroup in the extension; **marketing FAQ is native `<details>`**, not Radix. Precedent: do not force Radix onto every disclosure.
4. **No layout-shift feedback** — toasts/announcements must not shove tables/lists (absolute/fixed + `aria-live` sr-only). Critical if filters/search land later.
5. **Fluid-compact spacing** — `clamp` / container queries instead of hard breakpoint jumps (“no 1px layout jumps”). Relevant for table→card reflow.
6. **Honest a11y claims** — never auto-declare “conforme AAA”; Observatory’s footer already states automated checks only and **no real SR test yet** — keep that honesty.
7. **i18n** — FR / EN / PT-BR as first-class (InspectA11y website also has ES on marketing); Observatory public site stays three languages with equal weight.

### 1.C Reference sites (patterns)

**GOV.UK / Design System**

- Content-first IA: short lead, scannable lists, predictable hierarchy — **service density**, not marketing hero theatre.
- **High-contrast focus** (yellow + black, thick bottom border) engineered for WCAG 1.4.11 on any background — Observatory’s amber `--focus: #b35900` + 3px outline is already in the same family of “unmissable focus”; GOV.UK is the gold standard for **link vs control** focus recipes.
- **Dual measure layout** ([Layout guidance](https://design-system.service.gov.uk/styles/layout/)): prose in ~two-thirds / ≤~75ch; page shell default max ~1020px but **wider when content requires it**. Observatory already does this split in practice — `main p,li { max-width:72ch }` while `.wrap` / tables go to `90rem`. Keep that split in any redesign (narrow reading column ≠ narrow data tables).
- Motion restraint; strong skip / landmarks culture (aligns with current Observatory).

**Deque University**

- Clear course/reference IA, dense but sectioned content, educational tone.
- Marketing **is** present (AI assistant, scholarships) — useful reminder of what **not** to paste onto a data benchmark: product CTAs compete with research reading.

**Web Accessibility Survey (WAS)**

- Research/data product: stats strip, key findings as list of articles, open-data mission.
- Simple colour field, large readable type, findings as **cards of titles** rather than a comparison matrix — good for “story of results”, weaker as a model for multi-column **tool tables**.
- Community / methodology framing sits above polish — matches Observatory’s facts-vs-analysis ethics.

### 1.D Table strategy fork (InspectA11y marketing vs Observatory)

Worth an explicit decision — sibling sites disagree:

| Approach | Where | Mechanism | Trade-off |
|---|---|---|---|
| **Sticky thead, no overflow wrapper** | Observatory `export_site.py` today | Fixed layout columns; sticky `th`; card reflow &lt;72rem | Sticky works; no nested scroll region; wide pages scroll the **window** |
| **Scroll region + `tabIndex={0}`** | InspectA11y `ComparisonTable` | `.site-v2-table-scroll { overflow-x:auto }` + `role="region"` + `aria-label` | Keyboard can enter the region; sticky thead inside overflow is harder / often abandoned |

**Borrow for Observatory:** keep sticky-thead / window-scroll for dense tool tables (current strength). If a future compact matrix needs horizontal scroll, copy InspectA11y’s **labelled scroll region** pattern — do not silently wrap tables in `overflow-x` and lose sticky + focus checks.

### 1.E Current Observatory strengths to preserve

From `export_site.py` + layout handoff (checks green locally; **not pushed**):

- **Zero JavaScript** public HTML today — works with JS disabled.
- Skip link; labelled language nav with `aria-current`; TOC nav; single `h1`; sectioned `main`; footer.
- Equal UI copy EN/FR/PT; `hreflang` + `x-default`; untranslated FR strings marked `lang="fr"`.
- **Table semantics kept** under card reflow (`display:block` on table parts, Adrian Roselli note; visible `.cl` labels `aria-hidden`).
- Sticky **thead** (not sticky site chrome) + `scroll-padding-top` so focus isn’t trapped under sticky cells.
- Dual-declare contrast colours for coverage cells; print stylesheet; `prefers-reduced-motion` gates smooth scroll.
- Author disclosure (InspectA11y) + Facts / Analysis labelling + open JSON export.

---

## 2. What NOT to copy

| Anti-pattern | Why it fails Observatory |
|---|---|
| **Marketing full-bleed hero** (svg2gslides / InspectA11y landing / Deque promo bands) | This is a long-form **data & analysis** document, not an install funnel. Hero theatre buries TOC, matrix, and tables. |
| **Extension / Side Panel density** (320px, 10–12px type, 30px options) | Wrong for multi-hour reading of tool fiches; Website density (≥16px body, ≥44px standalone controls) is closer — GOV.UK content measure even closer. |
| **Purple-on-white / indigo gradient “AI slop”**, cream+serif+terracotta cliché, glow/pill spam | Explicitly rejected in Ubirajara’s frontend design rules; Observatory already uses navy + amber focus (closer to GOV.UK seriousness). |
| **Mid-sentence brand ornaments** (Pro diamond injection, emoji particle motion) | Rejected in `pro-diamond.mdc` / transitions doctrine; irrelevant to Observatory brand but the **principle** stands. |
| **Card-everything** for desktop comparison data | Cards are for interaction or **narrow** reflow; wide comparison needs real tables (current site already gets this right). |
| **Forcing Radix on every control** | InspectA11y marketing FAQ stays on `<details>`; Observatory already uses native `<details>` for step justifications. Radix only where focus trap / keyboard model is non-trivial. |
| **JS animation libraries** (Framer, GSAP, Lottie) | Conflicts with CSS-first doctrine and with a site that must stay usable with reduced motion / no JS. |
| **Theme toggle + dark-by-default marketing** | svg2gslides: OS preference only. Don’t invent a third colour system without a token plan. |
| **Auto-declared conformance badges** | InspectA11y forbids “conforme AAA” chrome; Observatory must not claim WCAG/RGAA certification it hasn’t human-audited. |
| **Sticky marketing header covering focused cells** | Current sticky is **thead** only; a sticky top nav would need `scroll-margin` / padding tests (already in a11y_check) — easy to regress. |
| **Blind copy of InspectA11y `overflow-x` comparison tables** | Breaks Observatory’s sticky-thead + window-scroll model unless redesigned as an explicit labelled region. |
| **Copying svg2gslides violet brand tokens wholesale** | Different product; Observatory identity is currently navy/amber institutional — borrow **rules**, not the indigo palette. |
| **Forcing GOV.UK 1020px max on tool tables** | Prose should stay ~72ch / two-thirds; **data tables legitimately need the wider shell** (GOV.UK itself allows wider when content requires it). |

---

## 3. Proposed stack options (with a11y implications)

### Option A — Keep Python `export_site.py` + enhanced CSS (+ tiny progressive JS)

**Shape:** Generator remains source of HTML for `en/` `fr/` `pt/`; CSS tokens extracted; optional progressive enhancement (TOC highlight, sticky chrome polish, filter) behind feature detection.

| Pros | Cons / a11y risk |
|---|---|
| Preserves **no-JS** reading path; matches today’s green a11y_check | “Gorgeous” Radix widgets need JS → must degrade to native HTML |
| Lowest migration cost; data pipeline (`benchmark.json` → site) unchanged | Harder to share Storybook/component DS with siblings |
| CSS microinteractions still fully available | Lang switch stays full page loads (good for a11y; less “app-like”) |

**Radix fit:** hydrate **only** islands (e.g. future filters dialog, mobile TOC drawer) with SSR/static markup fallbacks (`<details>`, `<nav>` links).

### Option B — Hybrid: Python (or other) static HTML + Vite/React islands (Radix)

**Shape:** Keep structured content export; mount Radix Accordion/Dialog/NavigationMenu on known roots; prerender critical HTML.

| Pros | Cons / a11y risk |
|---|---|
| Real Radix keyboard models where needed | Dual toolchain; hydration flash / focus loss if careless |
| Can reuse patterns from svg2gslides `FaqAccordion` | Must guarantee content readable before/without hydration (RGAA scripts criteria) |
| Storybook possible for chrome atoms | CI must test **no-JS** and **JS** paths |

### Option C — Full React MPA like svg2gslides website (Vite + Radix + Tailwind) consuming JSON

**Shape:** Replace HTML string builder with React pages prerendered per locale from `benchmark-public.json` (or build-time fetch).

| Pros | Cons / a11y risk |
|---|---|
| Shared craft with sibling sites; Storybook; component reuse | Highest rewrite cost; risk of marketing-site habits leaking |
| Easier complex UI later (filters, compare mode) | Must still prerender equal locales; avoid client-only i18n |
| Token + motion systems port cleanly | Table→card + sticky thead are CSS-hard problems — React doesn’t solve them |

### Option D — Stay static, adopt Design System CSS only (no React/Radix)

**Shape:** Tokenised CSS (elevation, focus, motion), maybe GOV.UK-inspired focus recipes; keep native `<details>` / links.

| Pros | Cons / a11y risk |
|---|---|
| Safest a11y; still “prettier” | User asked for Radix — this only partially satisfies |
| Fast to ship polish | Limited “gorgeous” interactive chrome |

**Recommendation for discussion (not a decision):** **A → B ladder**. Keep the Python (or equivalent) **static equal-locale export** as the accessibility floor; introduce Radix only as progressive islands once the visual system (tokens, focus, motion, reduced-motion) is locked. Option C only if Ubirajara wants long-term parity with svg2gslides website ops and accepts the rewrite.

---

## 4. Microinteraction inventory (this content)

CSS-first; each moment skippable under `prefers-reduced-motion: reduce`. Never require motion to complete a task. Durations: instant ~100ms / short ~150ms / medium ~280ms (Transitions.dev + svg2gslides tokens).

| # | Moment | Trigger | Suggested motion | Reduced-motion | Notes |
|---|---|---|---|---|---|
| 1 | **Skip link appear** | Tab to `.skip` | None / instant position (already) | Keep visible without animation | Preserve high-contrast border |
| 2 | **Language switch** | Focus / hover / `aria-current` | Short border/bg; optional elev-2 on dropdown **if** menu replaces link list | Instant state change | Today: full navigation — good. If Radix menu: Escape + focus return |
| 3 | **TOC chips** | Hover / focus-visible | Short bg + underline thickness | Instant | Keep ≥36–44px hit target |
| 4 | **In-page TOC / hash scroll** | Activate TOC link | Smooth scroll **only** if `prefers-reduced-motion: no-preference` (already) | `scroll-behavior: auto` | Keep `scroll-padding-top` for sticky thead |
| 5 | **Sticky thead engagement** | Scroll desktop tables | Optional subtle shadow elev-1 when stuck (`stuck` via JS or `:stuck` when available) | No shadow animation | Must not cover focused cells (existing check) |
| 6 | **Table → card reflow** | Viewport cross ~72rem | Prefer fluid/clamp; avoid animated layout morph | Instant layout | Do **not** animate `display` changes |
| 7 | **Coverage cell meaning** | Focus cell / legend | No motion required; ensure text alternative already present (●/◐/○ + text) | — | Don’t rely on colour alone (already dual-coded) |
| 8 | **`<details>` justifications** | Open/close | Short height/opacity if enhanced; native is fine | Instant open | Radix Accordion only if multi-expand UX needs it |
| 9 | **External link affordance** | Focus new-tab links | Instant; icon already `aria-hidden` + vh text | — | Keep “(opens in a new tab)” inside the link |
| 10 | **Future filters / search** (if any) | Apply filter | Status via `role="status"`; list update without layout jump | Instant results | Toast must not push tables (InspectA11y rule) |
| 11 | **Future mobile TOC drawer** | Open/close | Overlay fade short + panel enter medium | Instant show/hide | Focus trap + restore; Escape |
| 12 | **Section enter (optional)** | Scroll into view | **Avoid** scroll-triggered fades on long data pages | Off | GOV.UK restraint > “wow” |

---

## 5. Dialog history — preferences found

### Strong (committed rules / DESIGN — treat as binding)

- **CSS-first motion**; no Framer/GSAP unless explicitly requested (`transitions-dev`, svg2gslides microinteractions skill).
- **Canonical focus ring**; dual colour+background declarations; sticky focus → `scroll-margin` (`a11y-engine`, `design-tokens`).
- **Equal locales / no primary language** (`i18n-parity`); Observatory already enforces three equal UI dictionaries.
- **Pro diamond = chrome only**, never mid-sentence (`pro-diamond.mdc`) — principle: no decorative injection into running copy.
- **OS dark mode only**, no toggle (`DESIGN.md`).
- InspectA11y: **HTML first**, no layout-shift toasts, no auto “conforme”, keyboard outline mandatory, trilingual i18n.

### Soft / transcript evidence

- svg2gslides website transcripts show heavy iteration on **lang switch**, **focus-visible**, **44px vs inline links**, underline policy — user repeatedly corrected agents toward prose-safe link patterns (later locked into `DESIGN.md` § Link patterns).
- InspectA11y worktrees include `feature-radix-ui-migration` and `feat-radix-tooltip-micro-animations` — Radix adopted for **product chrome**, not as a blanket website mandate (landing FAQ still `<details>`).
- **Explicit chat quotes rejecting “purple AI slop”** were thin in stored transcripts; the preference is clear in the **user frontend design rule** shipped with agents (avoid purple-on-white / cream-serif-terracotta / glow/pill clusters). Rely on that + navy/amber Observatory CSS already shipped.

### Gaps

- No durable `preferences.md` in this Project store yet for Observatory visual tone.
- No real screen-reader campaign recorded (Observatory footer + layout handoff both say so).

---

## 6. Questions for Ubirajara

*(Main user-facing output — please answer in any language; answers will drive the next template phase.)*

### Architecture & toolchain

1. **Floor requirement:** Must the public pages remain fully usable **with JavaScript disabled**, or is progressive enhancement (Radix islands) acceptable if the no-JS path stays complete?
2. **Generator:** Keep **Python `export_site.py`** as the HTML source of truth, move to a **React/Vite prerender** consuming JSON, or a **hybrid** (Python HTML + hydrated islands)?
3. **Where may Radix appear in v1?** (pick any) language menu · TOC drawer · accordion for justifications · future filters/dialog · nowhere yet (CSS-only polish first).
4. **Hosting constraint:** Stay on **GitHub Pages** static only (no Node SSR at request time)?

### Visual tone & brand

5. Between references, which pole should Observatory sit on: **GOV.UK institutional**, **WAS research-report**, **Deque education/marketing**, or a **blend** (say which %)?
6. Keep the current **navy `#0b2545` + amber focus `#b35900`**, evolve it into a small token system, or deliberately align with **InspectA11y** / **svg2gslides** palettes?
7. **Typography:** stay on `system-ui`, or introduce a distinctive but sober pairing (still avoiding AI-default serif+cream)?
8. **Dark mode:** follow svg2gslides (**OS only**), force **light-only** for data density/print, or add a **user toggle**?

### Information design

9. Keep **one long page** (TOC + sections) or split into **per-category routes** (still equal locales)?
10. Should desktop stay **wide comparison tables** with card reflow &lt; ~72rem, or do you want a different density model (e.g. summary cards + “open full table”)?
10b. Confirm table model: keep **sticky thead + window scroll** (today), or switch some matrices to **labelled horizontal scroll regions** (InspectA11y marketing pattern)?
11. Any appetite for **client-side filters** (category, step coverage, pricing) in the first redesign, or strictly presentational polish first?

### i18n & content policy

12. Confirm **no reference language** (EN/FR/PT-BR equal) remains absolute for the new template.
13. Keep **author disclosure** (InspectA11y) in the header for all locales as today?
14. Should missing translations continue as **French fallback + `lang="fr"`**, or block publish until TM is complete?

### Accessibility bar & QA

15. Target bar for the redesign: **WCAG 2.2 AA + RGAA 4.1** as today, or push selected **AAA** criteria (e.g. 44×44 targets everywhere)?
16. When do you want the first **real screen-reader** pass (VoiceOver / NVDA) relative to visual redesign — before shipping template, or as a follow-up gate?
17. Keep the existing **a11y_check** suite as merge gate (vnu, html-validate, axe, Pa11y, structure, reflow, sticky-focus)?

### Motion

18. How far should “gorgeous microinteractions” go on a data site: **subtle chrome only** (hover/focus/details), or also **drawer/accordion enter** animations?
19. Any hard vetoes (scroll-driven reveals, sticky header morph, animated table↔card)?

### Process

20. Preferred next deliverable after answers: **token + wireframe spec**, **static CSS prototype in the generator**, or **Storybook of chrome atoms** only?

---

## Paste-ready questions (chat)

```text
Observatory template — decisions needed (research done, no UI yet):

1) Must public pages stay fully usable with JS off, or are Radix islands OK if no-JS still complete?
2) Keep Python export_site.py, move to React/Vite prerender from JSON, or hybrid (static HTML + hydrate)?
3) Where may Radix land in v1? (lang menu / TOC drawer / accordion / filters / none yet)
4) GitHub Pages static-only forever?
5) Visual pole: GOV.UK institutional / WAS research / Deque edu-marketing / blend (which)?
6) Keep navy+amber, tokenise it, or align with InspectA11y / svg2gslides colours?
7) system-ui or a sober custom type pairing (no AI-slop fonts)?
8) Dark mode: OS-only / light-only / user toggle?
9) One long page vs per-category routes (equal en/fr/pt-BR)?
10) Keep wide tables + card reflow, or change density model?
10b) Sticky thead + window scroll (today) vs labelled overflow-x regions (InspectA11y marketing)?
11) Filters in v1 or presentational polish only?
12) Confirm no reference language (en/fr/pt-BR equal)?
13) Keep InspectA11y author disclosure in header?
14) Missing TM: FR fallback + lang=fr, or block publish?
15) Bar: WCAG 2.2 AA + RGAA as now, or selected AAA (e.g. 44px everywhere)?
16) Real SR testing before template ship or after?
17) Keep current a11y_check suite as gate?
18) Motion: subtle chrome only, or also drawer/accordion enters?
19) Hard vetoes on motion (scroll reveals, sticky morph, animated table↔card)?
20) Next artifact: tokens+wireframes / CSS in generator / Storybook chrome only?
```

---

## Appendix A — Local Mac git / GitHub access (verified, no push)

Checked 2026-12-08 ~21:04 Europe/Paris on this machine. **No push performed.**

| Check | Result |
|---|---|
| `gh` identity | Logged in as **`ubirajaralucena`** (keyring); HTTPS; token scopes include **`repo`**, `read:org`, `gist` |
| `audit-tools` remote | `https://github.com/accessibility-observatory/audit-tools.git` (fetch/push) |
| `accessibility-observatory.github.io` remote | `https://github.com/accessibility-observatory/accessibility-observatory.github.io.git` (fetch/push) |
| API `permissions` on `accessibility-observatory/audit-tools` | **admin, maintain, push, triage, pull** all `true` |
| API `permissions` on `accessibility-observatory/accessibility-observatory.github.io` | **admin, maintain, push, triage, pull** all `true` |
| Local `github.io` status note | `main` was **ahead 2** of `origin/main` at check time (unrelated local commits; not pushed by this agent) |

**Verdict:** This Mac, via `ubirajaralucena` credentials, **can push to both org repos** (`audit-tools` and `accessibility-observatory.github.io`). Push remains gated on explicit user/coordinator request.

Private SSO tree `…/accessibility-observatory/benchmark` is **not** a git repo (generator/data stay local until exported into the public clones).

## Appendix B — file anchors

- Observatory CSS/UI strings: `/Users/lucena/Developer/_Websites/accessibility-observatory/benchmark/export_site.py` (CSS ~L187–284; UI dicts ~L81+)
- Live EN sample: `/Users/lucena/Developer/_Websites/accessibility-observatory/audit-tools/en/index.html`
- Layout QA handoff: `/Users/lucena/Library/Application Support/Cursor/AgentStores/cursor_agent_stores/bc-973b2b35-a021-489f-9c6d-309008578b7e/files/internal/audit-tools-layout-handoff.md`
- svg2gslides DESIGN: Drive `…/svg2gslides/DESIGN.md`
- InspectA11y a11y rule: Drive `…/InspectA11y/.cursor/rules/a11y-rgaa.mdc`
- InspectA11y comparison table: Drive `…/InspectA11y/website/src/pages/landing-v2/ComparisonTable.tsx`
- GOV.UK layout: https://design-system.service.gov.uk/styles/layout/
