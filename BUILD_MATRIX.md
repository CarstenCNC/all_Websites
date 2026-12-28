# Build- und Prüfmatrix

Aufrufe vom Repository-Root mit Node.js **24.22.1** und npm. `npm run build` versucht alle acht Produktionsbuilds und meldet jede fehlgeschlagene Website. `npm run check` prüft die Git-Änderungserkennung und führt pro Website den Vorschau-Build und die bestehende npm-Testsuite aus. WERK-AI Player installiert seine Abhängigkeiten über sein eigenes Lockfile. Für seinen Browsertest ist Playwright Chromium erforderlich. Auf Windows erkennt die Suite vorhandenes Chrome.

| Website-ID | Produktion vom Root | Vorschau vom Root | Publish-Pfad der Vorschau |
| --- | --- | --- | --- |
| `step2part` | `npm run build:step2part` | `npm run preview:step2part` | `step2part/release/netlify-git-preview/public` |
| `step2automation` | `npm run build:step2automation` | `npm run preview:step2automation` | `step2automation/dist-staging` |
| `step2calc` | `npm run build:step2calc` | `npm run preview:step2calc` | `step2calc/staging-dist/webroot` |
| `step2industrie` | `npm run build:step2industrie` | `npm run preview:step2industrie` | `step2industrie/.preview` |
| `step2elox` | `npm run build:step2elox` | `npm run preview:step2elox` | `step2elox/dist-preview` |
| `werk-core` | `npm run build:werk-core` | `npm run preview:werk-core` | `WERK-core/dist` |
| `werk-ai-player` | `npm run build:werk-ai-player` | `npm run preview:werk-ai-player` | `WERK-AI Player/dist/werk-ai-player/browser` |
| `werk-ai-studio` | `npm run build:werk-ai-studio` | `npm run preview:werk-ai-studio` | `WERK-AI Studio/dist` |

Die drei WERK-Projekte schreiben je Website beide Kontexte in denselben lokalen Pfad. Diese Kontexte in einem Worktree nacheinander bauen. Auf Netlify entstehen daraus getrennte Deploys. Für Produktionspfade und Variablen gilt die [Projektübersicht](NETLIFY_PROJECTS.md).

STEP2 Calc und STEP2 Industries bieten zusätzlich ein Netlify-Paket an. Netlify ruft bei Calc `npm --prefix step2calc run package:netlify && npm --prefix step2calc test` auf. Industries verwendet `npm --prefix step2industrie run package:netlify` in Produktion und `npm --prefix step2industrie run package:netlify:preview` in der Vorschau. Die Netlify-Pakete stellen die jeweiligen Altpfade über HTTP-Weiterleitungen bereit.

Der step2part-Generator aktualisiert eingecheckte HTML-Dateien, wenn sich seine Quellen geändert haben. Für eine Prüfung unveröffentlichter Generatoränderungen einen separaten Worktree verwenden und den resultierenden Diff kontrollieren.

Die Projektbefehle in den Unterverzeichnissen bleiben gültig. Für eine einzelne Testsuite beispielsweise `npm --prefix step2calc test` verwenden. Bei step2automation zuerst die Vorschau bauen, deren Dateien die Suite prüft. Für Chromium auf einem frischen Rechner nach dem ersten Player-Build aus `WERK-AI Player` einmal `npx playwright install chromium` ausführen.

## Zusätzliche Abnahme vom 28. Dezember 2026

[Anleitung für Smoke-Test, Inventar, Bildschirmvergleich, axe und Lighthouse](STEP2_WEBSITE_QA/audit/README.md). Der Gruppenbrowser prüft zusätzlich 1366 px und verwendet optional AXE_PATH und PAGE_SCREENSHOTS. Die Zusatzpakete für die statische Auswertung bleiben im eigenen QA-Verzeichnis.

## Das Netzwerk vollständig prüfen

Im separaten Git-Export die folgenden Aufrufe nacheinander ausführen. Die Sammelbefehle isolieren `SITE_URL` und `SITE_ORIGIN` je Projekt und gleichen die Produktionsadressen von Studio und Player mit ihrer Netlify-Konfiguration ab. Der einzelne Netlify-Build verwendet weiterhin die eigene Projektumgebung.

```sh
npm run check
npm run build
npm --prefix step2industrie run package:netlify
npm --prefix step2calc run package:netlify
npm --prefix step2calc test
npm --prefix "WERK-AI Player" test
npm run check:network
npm run check:terms
```

`npm run check` prüft auch den Freigabestatus der Verweise und die Zuordnung der gemeinsamen Dateien. `npm run check:network` wertet die HTML-Pakete inklusive Sprachverweisen, Ankern und strukturierten Daten aus und öffnet die Startseiten in Playwright. Die Antworten kommen aus den lokalen Produktionsordnern. Berichte stehen in [group-pages.json](STEP2_WEBSITE_QA/group-pages.json) und [group-browser.json](STEP2_WEBSITE_QA/group-browser.json). Für eine einzelne Website lässt sich beispielsweise `node STEP2_WEBSITE_QA/group-browser.mjs step2industries` ausführen. Für Live- und Staging-Prüfungen gilt der [Freigabeablauf](STEP2_WEBSITE_RELEASE_GATES.md).

`npm run check:terms` ruft die beiden AGB-Seiten jeder Website über die Fußzeile auf, gleicht alle Klauseln mit der gemeinsamen Quelle ab und prüft die heruntergeladenen Dateien per SHA-256. Der Browser verwendet lokale HTTP-Server. Mit `AXE_PATH` auf eine vorhandene `axe-core/axe.min.js` werden zusätzlich WCAG-Regeln auf den AGB-Seiten ausgewertet. [Lokaler Prüfbericht](STEP2_WEBSITE_QA/terms-browser.json)

Der Standardbrowser ist Chromium mit lokalem Chrome, sofern vorhanden. Für zusätzliche Läufe `TERMS_BROWSER` auf `firefox` oder `webkit` setzen und die jeweilige Playwright-Version des Browsers installieren. Die Ergebnisse pro Browser getrennt speichern. Beispiel für Firefox in PowerShell

```powershell
$env:TERMS_BROWSER = 'firefox'
node STEP2_WEBSITE_QA/terms-browser.mjs local STEP2_WEBSITE_QA/terms-firefox.json
Remove-Item Env:TERMS_BROWSER
```

## Öffentliche Websites nach dem Release prüfen

Alle Aufrufe außer dem vierten laden öffentliche Seiten. Der vierte verwendet die lokalen Pakete und die Liste der geprüften Live-Pfade. Die Tests versenden keine Formulardaten. Vorher den zu prüfenden Produktionsstand und die Netlify-Pakete wie oben herstellen. Playwright verwendet die Installation des Players. Für Lighthouse wird ein separater Installationspfad zur CLI benötigt.

```sh
node STEP2_WEBSITE_QA/group-live-pages.mjs
node STEP2_WEBSITE_QA/group-journeys.mjs
node STEP2_WEBSITE_QA/group-lighthouse-live.mjs /pfad/zu/node_modules/lighthouse/cli/index.js
node STEP2_WEBSITE_QA/group-labels.mjs STEP2_WEBSITE_QA/group-live-pages.json /pfad/zu/node_modules/axe-core/axe.min.js
node STEP2_WEBSITE_QA/terms-browser.mjs live STEP2_WEBSITE_QA/terms-live.json
node STEP2_WEBSITE_QA/group-lighthouse-live.mjs /pfad/zu/node_modules/lighthouse/cli/index.js STEP2_WEBSITE_QA/terms-lighthouse-live.json --terms
```

Der erste Lauf prüft die statischen Inhaltsseiten mit System-DNS und HTTPS. Der zweite öffnet ausgewählte Websitewechsel in Chrome. Der dritte misst nacheinander jede deutsche und englische Startseite mobil und am Desktop. Die vierte Prüfung untersucht WCAG 2.5.3 mit der axe-Regel `label-content-name-mismatch`. Der fünfte Lauf prüft die veröffentlichten AGB und die Downloads. Der sechste misst die AGB in beiden Sprachen und Geräteprofilen. Er benötigt den vollständigen lokalen Bericht `terms-browser.json` mit beiden Routen je Website.

Die Prüfungen schreiben JSON-Berichte unter `STEP2_WEBSITE_QA`. Alternative Ausgabepfade stehen bei den Lighthouse-Aufrufen direkt hinter dem Pfad zur CLI, beim AGB-Browsertest hinter `live` und bei den übrigen Aufrufen am Ende. Die [Abnahme](STEP2_GROUP_INTEGRATION_REPORT.md) weist die tatsächlich verwendeten Versionen aus.

Fehlt Lighthouse der Navigationsbeginn (`NO_NAVSTART`), wiederholt das Skript die betroffene Aufzeichnung höchstens zweimal mit einem neuen Browserprofil. Der Prüfbericht vermerkt diese Wiederholungen unter `traceFailures`. Ein vorhandenes Ergebnis bleibt auch bei Unterschreitung der Zielwerte bestehen. Andere Prozessfehler brechen den Lauf ab.
