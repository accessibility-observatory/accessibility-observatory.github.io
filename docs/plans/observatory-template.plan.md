---
name: Observatory template implementation
overview: "Approved 2026-12-09 (Europe/Paris): token/wireframe plan + rest of docs/token-wireframe-spec.md. Next gated step — attach/confirm Observatory repo, then implement React/Vite prerender (Field Report tokens, Radix chrome, en/fr/pt-BR routes, filters/compare, theme, a11y gates). User keeps code control; no silent coding until explicit go + repo setup."
todos:
  - id: resolve-open-questions
    content: "§7 locks done (2026-12-09): English kebab category slugs; IBM Plex Sans-only (no serif); `/` → last-visit locale (cookie/localStorage) on return, else Accept-Language/navigator FR→/fr/ PT→/pt/ else /en/; compare share via ?tools=id1,id2; breadcrumbs always on applicable pages."
    status: completed
  - id: overall-spec-approval
    content: "Overall approval of token/wireframe plan + rest of spec — approved by Ubirajara 2026-12-09 (Europe/Paris)."
    status: completed
  - id: attach-confirm-repo
    content: "Gated next: attach/confirm Observatory repo, then start implementation only after explicit user go (user keeps code control; no silent coding)."
    status: pending
  - id: scaffold-vite-react
    content: "Scaffold Vite + React prerender consuming benchmark-public JSON; equal locale route shells; root `/` last-visit locale memory then language detect (FR→/fr/, PT→/pt/, else /en/); GH Pages static export; no marketing hero."
    status: pending
  - id: tokens-theme
    content: "Implement Field Report design tokens (colour roles, elevation 1–4, focus recipe, motion, IBM Plex Sans-only type scale + Mono for codes) + light/dark/system theme boot without flash."
    status: pending
  - id: chrome-radix
    content: "Build chrome with Radix: skip, lang menu, theme control, primary nav, always-on breadcrumbs (applicable pages), TOC drawer, dialogs; AAA 44×44 targets; CSS enter/exit; reduced-motion."
    status: pending
  - id: routes-content
    content: "Ship routes — home, coverage, gaps, per-category pages (English-derived kebab slugs), survey, comparisons, method/sources (author disclosure only there); always breadcrumbs on nested IA pages; cards/lists primary."
    status: pending
  - id: filters-compare
    content: "v1 rich filters + compare mode (dialogs, live status, shareable ?tools=id1,id2 query); always breadcrumbs on compare route; tables only where comparison needs them; sticky thead model."
    status: pending
  - id: i18n-publish-gate
    content: "Equal en/fr/pt-BR; hreflang; root `/` uses last-visit locale when stored, else language detect with English fallback; persist chosen/resolved locale; block publish/CI when TM incomplete (no FR fallback)."
    status: pending
  - id: a11y-gates-adapt
    content: "Keep a11y engines; rewrite sticky/reflow/structure checks for multi-route IA + dialogs + both themes; honesty footer; no auto-conformance badge."
    status: pending
  - id: motion-polish
    content: "CSS-first drawer/accordion/dialog motion only; ban scroll-driven reveals; restrained sticky polish with sticky-focus QA."
    status: pending
  - id: sr-followup
    content: "After automated-gate ship — schedule real VoiceOver/NVDA pass as follow-up (not a v1 blocker)."
    status: pending
---

# Observatory template — implementation plan

**Approved** 2026-12-09 (Europe/Paris): token/wireframe plan + rest of

[`docs/token-wireframe-spec.md`](../token-wireframe-spec.md)

**Next gated step:** attach/confirm Observatory repo, then implement — only after explicit user go. User keeps control of code; no silent coding / no UI work until that say-so and repo setup.
