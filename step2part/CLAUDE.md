# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Read AGENTS.md first

`AGENTS.md` at the repo root is the authoritative contributor guide: formatting, bilingual rules, content/inventory safety, and the validation-and-handoff checklist. Everything there applies. This file adds the architecture that is not obvious from any single file and the commands you will actually run.

## Commands

No install step; the tooling is dependency-free Node (CommonJS). Run from the repo root.

```powershell
npm test                  # tools/test-machine-park.js – the only test suite
npm run build             # = build:machines – regenerate machine-derived content
npm run build:all-pages   # regenerate the whole page catalog, then machine content (broad diff!)
npm run serve             # static server on http://127.0.0.1:4173
node tools/serve.js 8080  # alternate port (positional arg)
node --check js/layout.js # fast syntax check for a single JS file
```

There is no lint step and no per-test filtering: `npm test` is one script of sequential `assert` calls that stops at the first failure, so read the failing assertion message rather than looking for a test name.

## Architecture: two generators, layered ownership

The site is plain HTML + one CSS file + vanilla JS, but a large share of the HTML is **committed generator output**. Before editing any HTML, determine who owns it:

1. **`tools/generate-pages.js`** (broad, legacy catalog generator)
   - `pages[]` is the bilingual catalog (24 service/company entries plus the 3 `legalPages` appended to it, each with `de`/`en` data blocks). `renderPage()` assembles hero → process → cards → (contact form on `kontakt.html`) → features → specs → prose → CTA.
   - Writes **every** English catalog page under `en/`, but only the German files listed in `ROOT_GENERATED`. German pages *not* in that set (`index.html`, `zerspanung.html`, `automatisierung.html`, `luftfahrt.html`, `digitalisierung.html`, `kalkulation.html`, `impressum.html`, `datenschutz.html`, `agb.html`) are hand-authored, while their `en/` counterparts are still generated.
   - `en/index.html` is read back and written unchanged (`renderHomeEn()`), so it is effectively hand-authored too.
   - Its last line calls `require("./generate-machine-content.js").run()`, so `build:all-pages` always includes the machine generator.

2. **`tools/generate-machine-content.js`** (narrow, source-of-truth generator)
   - Input: `data/machines.json`. `validate()` hard-codes the inventory shape: 15 machines, 10 `manufacturing` / 5 `robotics`, exactly 2× Hermle C800U, 2× C800V, 5× KUKA KR210 Ultra, every `verifiedTechnicalData` fact `confirmed` with a known source, and no `image.src` unless `rightsStatus` is `cleared`.
   - Outputs: fully rewrites `maschinenpark/index.html` and `en/maschinenpark/index.html`; rewrites the legacy redirect stubs `maschinenpark.html` / `en/maschinenpark.html`; replaces only the regions between `<!-- MACHINE_PREVIEW:START/END -->` (both homepages) and `<!-- MACHINE_OPTIONS:START/END -->` (both contact pages); and `sanitizeRelatedPages()` rewrites specific sections on related service pages to strip unverified claims.
   - `tools/test-machine-park.js` imports `validate()` and re-asserts the same counts, plus regex bans on legacy values (e.g. `KR 150`, `210 kg`, `24/7`) across **all** HTML in the repo. Changing the inventory therefore means editing the JSON, the generator's `validate()`, and the test together.

Rule of thumb: if a change touches machine cards, homepage previews, or contact-form machine options, edit `data/machines.json` or the machine generator and run `npm run build`. If it touches a catalog page's copy, check whether that file is in `ROOT_GENERATED` (German) or under `en/` (always generated) and edit `generate-pages.js` instead. Only hand-edit HTML that neither generator owns.

## Architecture: page skeleton and shared chrome

Every page body is the same shell:

```html
<header id="site-header"></header>
<main>…</main>
<footer id="site-footer"></footer>
<script src="js/layout.js"></script>
<script src="js/effects.js"></script>
```

- **`js/layout.js`** fills both placeholders at runtime. Its `NAV` array is the single sitemap: mega-menu groups, labels, descriptions, and the footer columns all derive from it. Language is inferred from `/en/` in `location.pathname`; the active nav item is matched by filename. It exposes `window.S2P = { lang, base, file }` for other scripts.
- **Pretty machine route:** `maschinenpark/index.html` (and the `en/` twin) sits one directory deeper and uses `<base href="../">` so all relative hrefs resolve from the locale root. `layout.js` detects this route and treats it as `maschinenpark.html` for active-state purposes. The test suite's link checker honours `<base>`; keep it when touching that page.
- **`js/effects.js`** adds the `js` class to `<html>`; CSS uses `.js .reveal` so content stays visible without JavaScript. Hero canvas particles, scroll reveals, and counters all bail out under `prefers-reduced-motion`.
- **`js/machine-park.js`** and **`js/contact.js`** are progressive enhancements: filters over the static cards, and pre-selecting the machine/topic from `?maschine=<id>&thema=automation` on the contact page. Machine `id`s in `machines.json` are therefore public URL contract (anchors, inquiry links, `<option value>`).

## Design tokens and brand

`css/style.css` is the whole design system (~900 lines, compact rule style). Token names and the reasoning behind them (logo-derived greens, contrast measurements, "do not use logo green for body text") are documented in `docs/brand-guidelines.md`; consult it before adding colours. `docs/maschinenpark-datenpruefung.md` lists which machine facts are confirmed vs. deliberately unpublished.

## Repo housekeeping

- Working-tree files are LF; this machine has `core.autocrlf=true`. Don't convert line endings.
- `.idea/` is tracked in git (project files only, `workspace.xml` is ignored via `.idea/.gitignore`).
- No `.gitignore` at the root; there is nothing to ignore because there is no build cache or `node_modules`.

## Sibling repositories in this workspace

The parent folder `G:\00_Website_REPO´s` holds four independent git repos (all under `github.com/step2part`), one per STEP2 group brand. They share the naming of the STEP2 design tokens (`--brand-primary`, `--brand-accent`, `--industrial-dark`, …) and the same `tools/serve.js` / `tools/check-site.js` pattern, but there is **no shared package**: each CSS and tool file is copied, not imported.

| Repo | Site | Build | Test | Serve port |
| --- | --- | --- | --- | --- |
| `step2part_Website` | step2part GmbH (this repo, bilingual, multi-page) | `npm run build` | `npm test` | 4173 |
| `step2industrie_Website` | STEP2 Industries holding (one-page) | — | `npm test` | 4174 |
| `step2calc_Website` | STEP2 Calc SaaS (one-page) | — | `npm test` | 4175 |
| `step2robot_Website` | STEP2 Automation (one-page) | `npm run build` | `npm test` | 4176 |

- `step2robot_Website` renders `index.html`, `robots.txt`, and `sitemap.xml` from `templates/index.html` + `site.config.json` via `tools/build-site.js`; its test runs `build-site.js --check` first and fails if committed output is out of sync with the template. Edit the template, never `index.html`.
- All three one-page sites keep `{{CALC_DOMAIN}}`, `{{INDUSTRIES_DOMAIN}}`, `{{AUTOMATION_DOMAIN}}`, and the `AUTOMATION_COMPANY_NAME` placeholders deliberately; their `check-site.js` asserts the placeholders are still present. Their READMEs list the production data that must not be guessed or hard-coded.
