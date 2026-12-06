# Masterplan

## Auftrag und Reihenfolge

1. Eigenständiges Industries-Repository und benachbarte Projekte prüfen. Betreiber, Marken, Leistungsstatus, Logoquellen und Freigaben dokumentieren.
2. Zweisprachige Navigation und Seitenstruktur entlang der industriellen Wertschöpfung umsetzen. Deutsch liegt an der Wurzel, Englisch unter `/en/`.
3. Das bestätigte Material in einem zentralen Portfolio pflegen. Die fünf Kompetenzprofile zeigen, wo sich Disziplinen ergänzen können. Gesellschaftsverhältnisse erfordern gesonderte Belege.
4. HTML, SEO-Ausgaben und das freigabegesteuerte Deployment aus derselben Routen- und Inhaltsquelle erzeugen.
5. Linkziele, Markendarstellung, mobile Navigation, Zugänglichkeit, Performance und Release-Sperren prüfen.
6. Nach dokumentierter Freigabe den Betreiber, die finalen Texte und Medien übernehmen und den bestätigten Zielhost testen. Siehe [Offene Punkte](OPEN_ITEMS.md).

## Web Foundation

Das bestehende Projekt nutzt die vorhandenen Industries-Farben, das Projektzeichen, lokale Inter-Schriften und das statische Build- und Freigabeprinzip. Die lokalen Projekte haben ähnliche Build- und Hosting-Konventionen. Ein gemeinsam gepflegtes installierbares Foundation-Paket oder ein gemeinsames CMS konnte im sichtbaren Workspace nicht bestätigt werden.

Die wiederverwendbaren Schnittstellen liegen in `src/site.mjs` für Routing, Konfiguration und Header, `src/render.mjs` für Navigation, Layout und Metadaten sowie `public/assets/site.css` für Tokens und Komponenten. `src/pages.mjs` enthält den sprachlich gepaarten Inhalt, `src/companies.mjs` die gepflegten Portfolioeinträge.

Ein späterer gemeinsamer Paketvertrag kann auf diesen Bausteinen aufbauen. Das Projekt hält Betreiberkonfiguration, Rechtstexte, Kontaktkanäle und Deployments eigenständig.
