# AGENTS.md

## Scope

These instructions apply to the entire repository. Preserve unrelated work in the working tree, and keep changes focused on the requested task.

## Project overview

- This is the bilingual, static website for step2part GmbH. German pages live at the repository root; matching English pages live under `en/`.
- There is no framework, bundler, package dependency, or server-side application. Pages are plain HTML with shared CSS and browser JavaScript.
- `css/style.css` contains the design system and responsive styles.
- `js/layout.js` injects the shared header, navigation, language switcher, and footer. Change shared navigation or footer copy there instead of duplicating it across pages.
- `js/effects.js` owns progressive visual effects and must continue to respect `prefers-reduced-motion`.
- `tools/serve.js` is only a local static-file server. The contact form currently uses a `mailto:` action; do not assume a backend exists.

## Generated content and sources of truth

Treat generation commands as write operations: they update committed HTML files.

- `data/machines.json` is the source of truth for the machine inventory, its bilingual descriptions, evidence references, and image-rights status.
- `tools/generate-machine-content.js` generates both `maschinenpark/index.html` pages, both legacy `maschinenpark.html` redirects, homepage machine previews, contact-form machine options, and verified claim corrections on related pages.
- Do not hand-edit generated machine cards or content between `MACHINE_PREVIEW` / `MACHINE_OPTIONS` markers. Update the JSON or generator, then run `npm run build:machines`.
- `tools/generate-pages.js` contains the general bilingual page catalog and templates. It rewrites every English catalog page, `en/index.html`, and the German files listed in `ROOT_GENERATED`; it then invokes the machine-content generator.
- Before editing a catalog page directly, check `tools/generate-pages.js`. If the page is generated, make the durable change in the generator and run `npm run build:all-pages`.
- `npm run build:all-pages` has a broad output surface. Use it only when changing the page catalog/templates, and inspect the resulting diff for unrelated rewrites.

## Development commands

Run commands from the repository root. No install step is currently required.

```powershell
npm run build             # regenerate machine-derived content
npm run build:all-pages   # regenerate the broad page catalog, then machine content
npm test                  # inventory, links, DOM IDs, claims, routes, and JS syntax checks
npm run serve             # serve at http://127.0.0.1:4173
```

For a standalone JavaScript edit, `node --check <file>` is a useful fast check, but it does not replace `npm test`.

## Implementation conventions

- Preserve UTF-8 text and the existing line-ending convention. Do not introduce mojibake into German or English copy.
- Follow the existing dependency-free CommonJS style in `tools/` and vanilla browser JavaScript style in `js/`. Avoid adding a framework or runtime dependency for a small change.
- Match the existing formatting: two-space indentation in HTML and JavaScript, semicolons in JavaScript, and the compact rule style used in the CSS file.
- Keep user-facing changes bilingual. When a German page or shared label changes, update and verify the corresponding English content unless the task is explicitly language-specific.
- Pay attention to relative paths: English pages are one directory deeper, while the pretty machine-park routes are nested another level. Verify CSS, scripts, navigation, language switches, anchors, and local assets from the actual route.
- Reuse existing CSS variables and components before adding new selectors. Keep layouts responsive at the repository's existing breakpoints.
- Keep HTML semantic and accessible: preserve heading order, form labels, keyboard focus, unique IDs, useful image alt text, and reduced-motion behavior.
- Do not add inline behavior when it belongs in a shared script. Keep shared header/footer markup owned by `js/layout.js`.

## Content and inventory safety

- Publish machine specifications, performance claims, quantities, availability, and capabilities only when supported by a confirmed source in the repository. A model-family reference is not proof of a particular installed machine's configuration.
- Keep machine IDs stable because anchors, inquiry links, and tests depend on them. If the inventory count or category split intentionally changes, update the generator assumptions and tests together.
- Only render a machine photo when its rights are cleared and the data records that status. Provide meaningful bilingual alt text and any required credit.
- Do not invent legal text, company details, certifications, customer names, or contact details. Flag missing authoritative information instead.

## Validation and handoff

- After changing machine data or its generator, run `npm run build` followed by `npm test`.
- After changing the broad page generator, run `npm run build:all-pages` followed by `npm test`.
- After a narrow hand-authored HTML, CSS, or JavaScript change, run at least `npm test` and the relevant syntax check.
- Review `git diff` after generation. Generated output should reflect only the intended source changes; never discard unrelated user edits to make the diff cleaner.
- For visual or navigation changes, serve the site and check representative German and English pages at desktop and mobile widths. Include the home page, the affected page, `/maschinenpark/`, `/en/maschinenpark/`, and the contact flow when relevant.
- Report which checks were actually run and any checks that remain manual or blocked.
