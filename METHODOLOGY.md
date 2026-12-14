# Methodology

This document explains how the Audit Tools Benchmark is built.

Live pages (benchmark section):

- Français: https://accessibility-observatory.github.io/fr/benchmark/
- English: https://accessibility-observatory.github.io/en/benchmark/
- Português (Brasil): https://accessibility-observatory.github.io/pt/benchmark/
- Project home: https://accessibility-observatory.github.io/en/ (and `/fr/`, `/pt/`)

Data (JSON), one file per language:

- https://accessibility-observatory.github.io/data/benchmark.fr.json
- https://accessibility-observatory.github.io/data/benchmark.en.json
- https://accessibility-observatory.github.io/data/benchmark.pt.json
- https://accessibility-observatory.github.io/benchmark-public.json (French, same as `benchmark.fr.json`, kept for old links)

Timeline structured data: `data/timeline.{en,fr,pt}.json` on the same host.

Last update of the data: 8 December 2026.

## 1. Scope

- The benchmark covers tools used to audit digital accessibility: detection, inspection, tests with assistive technologies, documents, reporting and follow-up.
- It also includes the standards and guidelines that these tools rely on (for example WCAG 2.2, RGAA, EN 301 549).
- Overlays (widgets that promise to fix accessibility automatically) are out of scope.

## 2. Categories (10)

Tools are grouped in 10 categories. The number in brackets is the number of published entries in each category on 8 December 2026.

1. Engines, checkers and automated platforms (49)
2. Manual and guided inspection (13)
3. Bookmarklets (5)
4. DevTools and audit browsers (4)
5. Contrast, colour and visual safety (12)
6. Assistive technologies (11)
7. PDF, documents and media (11)
8. Audit management and compliance reports (14)
9. Emerging tools: IDE, MCP, AI and extensions (19)
10. Standards and guidelines (9)

Each entry also has a type:

- **Established** (établi): a recognised vendor, organisation or project.
- **Emerging** (émergent): a recent or structured offer whose adoption is not documented.
- **Individual project** (side-project): a personal or individual project.

## 3. The 10 audit steps

Each tool is mapped to the steps of an audit that it helps with. The coverage matrix compares the categories with these steps.

| Code | Audit step |
|---|---|
| `cad` | Scoping and sampling |
| `auto` | Automated detection |
| `man` | Manual checks |
| `at` | Tests with assistive technologies |
| `ctr` | Contrast and visual rendering |
| `doc` | Documents, PDF and media |
| `mob` | Mobile |
| `rap` | Reporting and checklists (grids) |
| `suiv` | Follow-up and retest |
| `collab` | Collaboration |

In the matrix, a cell is **covers** (the step is central to the category), **partial** (some tools of the category cover it, or only under conditions) or **no** (no tool of the category covers it in the checked entries).

## 4. Inclusion and publication criteria

- An entry is published only if it is checked (`status = ok`), is in scope (not an overlay) and has no unconfirmed claim in its public fields.
- Entries that are not confirmed are kept in the private source data but are **not published**.
- On 8 December 2026: 179 entries in the database, 147 published. The other 32 are 31 entries that are not confirmed and 1 overlay entry that is out of scope.

## 5. Sources

- Official vendor pages, GitHub and npm repositories, extension store pages.
- WebAIM surveys: practitioner survey #3 (2021) and screen reader survey #11.
- The Includdy dataset (dataset removed from data.gouv.fr, accessed 22 Nov 2026; data of 22 November 2026, French Open Licence 2.0).

Rules:

- Every entry has a source URL and a date of last check.
- Facts and analysis are separate. The "analysis" column and the analysis blocks are interpretations written from the sourced facts.
- Information from Includdy is declared by vendors and is labelled that way. The matching tools were checked against their official site.
- Prices that we could not find on a source are shown as "Not recorded".
- No quality rating or ranking is made: tools are described, not scored.

## 6. Update rhythm

The data is updated daily by an automated watch. Versions and dates are checked again at the source.

## 7. Languages

- The pages and data files are available in French, English and Brazilian Portuguese. They are generated from the same data, and the three languages have the same content.
- Tool names, prices, currencies, dates, versions and links are the same in all three languages.
- If a text is not yet available in one language, the page shows that text in another available language and marks its language (`lang` attribute), so that screen readers read it correctly.
- In the English and Portuguese JSON files, the Includdy offer fields `prix_note` and `limites` are quoted as published in the Includdy dataset.

## 8. What we do not measure

This benchmark does **not** score or measure detection engines.

For a comparison of detection accuracy, the reference we cite is the reproducible benchmark by Accessibility.build (November 2026; page published 3 September 2026 and modified 16 November 2026): https://accessibility.build/research/accessibility-testing-tools-benchmark

- The test page has 30 WCAG defects added on purpose.
- IBM Equal Access found 19, axe-core 16, Lighthouse 15 and HTML_CodeSniffer 12.
- Five defects were found by none of the four tools.
- The test page and the raw results are published, so the test can be repeated.

We do not test the tools in a lab. Entries describe public offers.

## 9. Other published comparisons

Other comparisons of accessibility tools are published online, often by vendors. They are listed here for information, without any evaluation from us.

| Comparison | What it contains |
|---|---|
| [A11yFlow — Accessibility Testing Tools Compared (2026)](https://www.a11yflow.dev/blog/accessibility-testing-tools-compared) | Comparison guide of six approaches (axe-core, Lighthouse, WAVE, Pa11y, Accessibility Insights, Playwright + axe-core), dated 24 February 2026 (modified 15 October 2026). A11yFlow also presents its own product and says so. |
| [A11y Pulse — Best Automated Accessibility Testing Tools for 2026, Compared](https://www.a11ypulse.com/blog/top-accessibility-tools-in-2026/) | List of eight automated tools with prices, dated 4 July 2026 ("updated October 2026"). The vendor A11y Pulse ranks its own product 4th. |
| [Accessibility.build — Accessibility Testing Tools Benchmark 2026](https://accessibility.build/research/accessibility-testing-tools-benchmark) | Reproducible benchmark of four engines (axe-core, Lighthouse, HTML_CodeSniffer, IBM Equal Access) on a page with 30 known defects, updated November 2026: 19, 16, 15 and 12 defects found, 5 found by none. |
| [BarrierBreak — A Comparative Study of BarrierBreak A11yInspect and Other Accessibility Testing Tools](https://www.barrierbreak.com/comparitive-study-a11yinspect-other-accessibility-testing-tools/) | Study by the vendor BarrierBreak (published 20 February 2026, updated 7 December 2026) comparing A11yInspect with seven tools on three pages, with anonymised competitors (Tool 1 to Tool 7). |

## 10. Disclosure

Disclosure: the author, Ubirajara Lucena, is developing InspectA11y, an accessibility audit tool. It is not included in this benchmark.

## 11. Accessibility of the live pages

The pages are checked with automatic tools: the W3C Nu HTML checker (vnu), html-validate, axe-core and Pa11y (axe and HTML_CodeSniffer), and with checks of structure, keyboard use and reflow at 320 px. No test with a real screen reader has been done.

On wide screens, the tables are normal HTML tables with a header row that stays visible while you scroll. On small screens, each table row is shown as a card, with the column name above each value. The table markup is kept, so screen readers can still announce the column headers. This relies on current browsers (Chromium, Firefox, and Safari 17 or later), which keep table semantics when the display of table elements changes. This has not been checked with a real screen reader. Automatic tools cover only part of the accessibility criteria.
