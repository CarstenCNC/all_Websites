# Masterplan

## Auftrag und Reihenfolge

1. Industries und die weiteren Projekte im Monorepo prüfen. Betreiber, Marken, Leistungsstatus, Logoquellen und Freigaben dokumentieren.
2. Zweisprachige Navigation und Seitenstruktur entlang der industriellen Wertschöpfung umsetzen. Deutsch liegt an der Wurzel, Englisch unter `/en/`.
3. Das bestätigte Material in einem zentralen Portfolio pflegen. Die sieben Profile zeigen, wo sich Disziplinen ergänzen können. Gesellschaftsverhältnisse erfordern gesonderte Belege.
4. HTML, SEO-Ausgaben und das freigabegesteuerte Deployment aus derselben Routen- und Inhaltsquelle erzeugen.
5. Linkziele, Markendarstellung, mobile Navigation, Zugänglichkeit, Performance und Release-Sperren prüfen.
6. Nach dokumentierter Freigabe den Betreiber, die finalen Texte und Medien übernehmen und den bestätigten Zielhost testen. Siehe [Offene Punkte](OPEN_ITEMS.md).

## Web Foundation

Das Projekt nutzt die vorhandenen Industries-Farben, die Wortmarke, lokale Inter-Schriften und das statische Build- und Freigabeprinzip. Die [Registry](../STEP2_GROUP_REGISTRY.json) und der [Renderer](../scripts/group-ui.cjs) liefern die gemeinsamen Angaben beim Build.

Die wiederverwendbaren Schnittstellen liegen in `src/site.mjs` für Routing, Konfiguration und Header, `src/render.mjs` für Navigation, Layout und Metadaten sowie `public/assets/site.css` für Tokens und Komponenten. `src/pages.mjs` enthält den sprachlich gepaarten Inhalt, `src/companies.mjs` die gepflegten Portfolioeinträge.

Das Projekt hält Betreiberkonfiguration, Rechtstexte, Kontaktkanäle und Deployments eigenständig.
