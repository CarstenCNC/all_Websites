# step2industries Corporate Website

Statische Corporate Website mit 29 deutsch-englischen Routenpaaren. Zum lokalen Betrieb genügt Node.js ab Version 22.

```powershell
npm.cmd run build
npm.cmd run serve
```

Die Vorschau liegt unter [127.0.0.1:4174](http://127.0.0.1:4174/). Nach Änderungen den Build erneut ausführen. `PORT` kann für einen anderen lokalen Port gesetzt werden. `npm.cmd test` prüft die Routen, Linkziele und Freigaberegeln mit isolierten Daten.

Die `index.html` in diesem Ordner öffnet die Dateivorschau ohne Server. Nach Änderungen `npm.cmd run build` ausführen und die Browserseite neu laden.

| Datei oder Verzeichnis | Inhalt |
| --- | --- |
| `src/pages.mjs` | Paarweise gepflegte deutsche und englische Seiten |
| `src/companies.mjs` | Belegtes Portfolio mit lokalisierten Statusangaben |
| `src/render.mjs` | Wiederverwendbare Seitenelemente und strukturierte Daten |
| `public/assets/` | Gestaltung, Markenmaterial und Medien |
| `site.config.json` | Betreiber-, Kontakt- und Freigabedaten |
| `tools/build.mjs` | Generiert `.preview/` oder ein freigegebenes `dist/` |

Für Veröffentlichungen gelten [DEPLOYMENT.md](DEPLOYMENT.md) und [OPEN_ITEMS.md](OPEN_ITEMS.md). `npm.cmd run validate:production` prüft Produktionsvoraussetzungen und Routing, `npm.cmd run package:production` erzeugt das Paket nach bestandener Prüfung.
