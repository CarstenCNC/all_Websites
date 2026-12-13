# WERK-AI Player

Die [B2B-AGB](../STEP2_AGB.md) unter `/de/agb/` und `/en/terms-and-conditions/` sind eine eigene vorgerenderte Route. Produktlizenzen und die bisherigen Website- und Angebotsinformationen bleiben separat. Der Vorbuild erzeugt die Angular-Vorlage und kopiert die geprüften PDF-Dateien aus der gemeinsamen Quelle.

**Your AI. Your Workplace.**

Deine KI. Einfach nutzen.

Die deutsch- und englischsprachige Produktwebsite stellt den WERK-AI Player für Windows vor. Sie erklärt die geplante Nutzung spezialisierter KI-Modelle, Fachwissen und Betriebsvarianten. Die Website enthält eine interaktive Produktvorschau mit vorbereiteten Antworten und Beispielquellen.

## Lokal starten

Voraussetzungen sind Node.js 24 ab Version 24.15.0 oder Node.js 22 ab Version 22.22.3 sowie das mitgelieferte npm. Alle Befehle laufen im Verzeichnis `WERK-AI Player`.

Die `index.html` im Projektordner öffnet den letzten lokalen Vorschau-Build per Doppelklick. Mit `npm run preview:file` aktualisierst du ihn. Für die interaktive Demo und das Anfrageformular verwende die Entwicklungsansicht.

**Windows mit PowerShell**

```powershell
.\scripts\dev.ps1
```

Mit `-Port 4300` lässt sich ein anderer Port wählen. Bei restriktiver Skriptausführung sind `npm.cmd ci` und `npm.cmd start` die direkten Befehle.

**Linux oder macOS**

```sh
sh scripts/dev.sh
```

Mit `PLAYER_DEV_PORT=4300 sh scripts/dev.sh` lässt sich ein anderer Port wählen. Die Entwickleransicht startet standardmäßig unter `http://127.0.0.1:4200/de/`.

## Produktionsbuild prüfen

```sh
npm ci
npm run build
npm run preview
```

Der Build enthält vorgerenderte HTML-Seiten und die dazugehörigen Browserdateien unter `dist/werk-ai-player/browser/`. Die lokale Produktionsvorschau läuft standardmäßig unter `http://127.0.0.1:4174/de/`. Unter Windows kann `npm.cmd` anstelle von `npm` verwendet werden.

Die Lizenzhinweise des gebündelten Codes und der selbst gehosteten Schrift sind unter `/3rdpartylicenses.txt` und `/manrope-license.txt` verfügbar.

Für die Browsertests einmal Chromium für Playwright installieren. Mit `PLAYWRIGHT_CHANNEL=chrome` kann alternativ vorhandenes Google Chrome verwendet werden.

```sh
npx playwright install chromium
npm test
```

Die Tests starten bei Bedarf die lokale Produktionsvorschau. Mit `PLAYWRIGHT_BASE_URL` können sie auf eine laufende Containerinstanz zeigen.

## Inhalte pflegen

| Bereich | Datei oder Verzeichnis |
| --- | --- |
| Zweisprachige Unterseiten, Schritte und FAQ | `src/app/content.ts` |
| Lokalisierte URL-Pfade für Navigation, Vorab-Rendering und Sitemap | `src/app/routes.json` |
| Öffentliche Domain, optionales Studio-Ziel, Kontakt, Downloads und spätere Lizenzen | `src/app/site-config.json`, [Registry](../STEP2_GROUP_REGISTRY.json) und `netlify.toml` |
| Statische Dateien und später freizugebende Artefakte | `public/` |
| Container und Webserver-Einstellungen | `Dockerfile`, `compose.yaml`, `deploy/` |

Die Website verwendet Angular 22, TypeScript und SCSS. Deutsch liegt unter `/de/`, Englisch unter `/en/`. Die Produktinformationen sind nach Funktionen, KI-Modellen, Modellpaketen, Anwendungsbereichen, Datenkontrolle, Einstieg, Download und Hilfe gegliedert.

Der Downloadbereich zeigt den Produktstatus, solange `release` leer ist. Die Demo arbeitet mit fest hinterlegten Beispielen im Browser. Anfragen werden lokal für das E-Mail-Programm vorbereitet. Die Vergleichssektion verlinkt auf die deutsche bzw. englische Studio-Website aus der [Registry](../STEP2_GROUP_REGISTRY.json). `studioUrl` kann ein gesondert bestätigtes Ziel vorgeben. Die nötigen Vorlagen werden vor `npm start` und `npm run build` aus dem Monorepo erzeugt.

Die Anleitung für den Containerbetrieb, Netcup und spätere Freigaben steht in [DEPLOYMENT.md](DEPLOYMENT.md). Änderungen an der Website stehen in [CHANGELOG.md](CHANGELOG.md).
