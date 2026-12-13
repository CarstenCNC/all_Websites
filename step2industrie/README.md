# step2industries Corporate Website

Statische Corporate Website mit 32 deutsch-englischen Routenpaaren. Der Build im Monorepo verwendet Node.js 24.22.1. Die folgenden Befehle laufen im Projektordner `step2industrie`.

```powershell
npm.cmd run build
npm.cmd run serve
```

Die Vorschau liegt unter [127.0.0.1:4174](http://127.0.0.1:4174/). Nach Änderungen den Build erneut ausführen. `PORT` kann für einen anderen lokalen Port gesetzt werden. `npm.cmd test` prüft die Routen, Linkziele und Freigaberegeln mit isolierten Daten.

Die `index.html` in diesem Ordner öffnet die Dateivorschau ohne Server. Nach Änderungen `npm.cmd run build` ausführen und die Browserseite neu laden.

| Datei oder Verzeichnis | Inhalt |
| --- | --- |
| `src/pages.mjs` | Paarweise gepflegte deutsche und englische Seiten |
| [Registry](../STEP2_GROUP_REGISTRY.json) und [Gruppennavigation](../scripts/group-ui.cjs) | Marken, Kontakt, Webziele, Beschreibungen, Wortmarken, Switcher und Gruppenfooter |
| [AGB-Modul](../scripts/terms.cjs) und [gemeinsame Inhalte](../legal/terms/) | B2B-AGB mit Sprachwechsel und PDF-Download unter `/agb/` und `/en/terms-and-conditions/` |
| `src/companies.mjs` | Fachliche Schwerpunkte und lokale Visuals der sieben Profile |
| `src/render.mjs` | Wiederverwendbare Seitenelemente und strukturierte Daten |
| `public/assets/` | Gestaltung, Markenmaterial und Medien |
| `site.config.json` | Betreiber-, Kontakt- und Freigabedaten |
| `tools/build.mjs` | Generiert `.preview/` oder ein freigegebenes `dist/` |

Für Veröffentlichungen gelten [DEPLOYMENT.md](DEPLOYMENT.md) und [OPEN_ITEMS.md](OPEN_ITEMS.md). `npm.cmd run validate:production` prüft Produktionsvoraussetzungen und Routing. `npm.cmd run package:netlify` erzeugt das Netlify-Paket für [step2industries.de](https://step2industries.de/).
