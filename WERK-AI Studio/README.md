# WERK-AI Studio

Die [B2B-AGB](../STEP2_AGB.md) unter `/agb/` und `/en/terms-and-conditions/` sind über Footer und Lizenzseite erreichbar. Sie ersetzen keine Produktlizenz. Die Druckfassungen kommen beim Build aus der gemeinsamen Quelle und liegen im eigenen Webroot.

**Industrial Intelligence & LLM Development Platform**

Deine Daten. Dein Wissen. Deine KI.

Zweisprachige Produktwebsite für eine industrielle Entwicklungsplattform zur Verwaltung, Spezialisierung und Bereitstellung eigener Sprachmodelle. Die Website enthält eine illustrative Desktop-Vorschau, zwölf Vorschauen für die vorgesehenen Arbeitsbereiche, technische Dokumentation, eine interaktive Trainingskonfiguration und einen Hardware-Orientierungsrechner.

## Lokaler Start

Erforderlich ist **Node.js 24**. Das Projekt verwendet keine npm-Abhängigkeiten.

Die `index.html` im Projektordner öffnet den letzten lokalen Vorschau-Build per Doppelklick. Mit `npm run preview:file` aktualisierst du ihn. Die Kontaktfunktion setzt den lokalen Server voraus.

```sh
npm run dev
npm test
npm run build
npm start
```

`npm run dev` baut die Website und startet sie auf **http://127.0.0.1:4173/**. Die englische Version steht unter `/en/`. Nach einer Änderung Build und Start wiederholen. Unter PowerShell kann `npm.cmd` verwendet werden. Die Skripte `scripts/start.ps1` und `scripts/start.sh` laden beim Start zusätzlich eine vorhandene `.env`.

## Aufbau und Pflege

| Pfad | Inhalt |
| --- | --- |
| `src/content.mjs` | Deutsche und englische Seiteninhalte, Dokumentationskapitel, Produktstatus und weiterführende Links |
| `src/home.mjs`, `src/site.mjs` | Startseite, semantische Seitenschablone, Navigation und Metadaten |
| `src/widgets.mjs`, `public/assets/interactions.js` | Zweisprachige Eingabefelder und browserseitige Interaktionen |
| `src/releases.mjs` | Freigegebene Downloads und künftige Preise beziehungsweise Lizenzvarianten |
| `public/assets/` | Lokales CSS, SVG-Markenentwürfe und Open-Graph-Bild |
| `scripts/build.mjs`, `server.mjs` | Statischer Produktionsbuild und Node-Server mit Health-Check und optionalem Kontakt-Endpunkt |
| `test/site.test.mjs` | Reproduzierbare Tests für Routen, Navigation, Metadaten, Fehlerseiten und Kontakt-Endpunkt |

Die Website wird als HTML vorgerendert. Ein Sprachpfad teilt die englischen Seiten vom deutschen Standard. Neue Inhaltsseiten werden mit beiden Sprachen in `pages` aufgenommen und beim Build automatisch in die Sitemap geschrieben. Abschnitts-IDs bleiben über beide Sprachen stabil. Die drei Funktionen mit Eingabefeldern laden ein lokales ES-Modul. Layout, Navigation und Dokumentation sind ohne JavaScript lesbar. Die Wahl des kleinen Node-Stacks hält Build und Betrieb für den redaktionellen Webauftritt unabhängig von Framework-Laufzeiten.

Für freigegebene Downloads in `src/releases.mjs` einen Eintrag mit `type` (`installer`, `portable`, `sample` oder `docs`), `fileName`, `url`, `version`, `date`, `size`, `sha256` und zweisprachigen Feldern `requirements`, `license` und `changes` ergänzen. Lokal ausgelieferte Dateien gehören mit geprüfter Prüfsumme in `public/downloads/`. Der Build erzeugt `dist/` neu. Einen öffentlich freigegebenen Installer verwendet der Header als Downloadziel. Der aktuelle Stand enthält eine leere Release-Liste.

Die beiden SVG-Wortmarken und das Signet sind **Designvorschläge**. In der Produktvorschau stammen Fortschritt, GPU-Auslastung und Loss-Kurve aus einem illustrativen Beispieldatensatz. Der Trainingskonfigurator berechnet eine Beispielkonfiguration. Der Hardware-Rechner nennt Modellgewichte und grobe Speicheransätze mit Annahmen und Grenzen.

## Prüfung und Veröffentlichung

`npm test` erzeugt einen isolierten Build und prüft beide Sprachvarianten, lokale Links und Anker, SEO-Dateien, HTTP-Fehlerseiten, Sicherheitsheader und den Kontakt-Endpunkt. `npm run build` erzeugt die auslieferbaren Dateien in `dist/`.

Vor Veröffentlichung müssen die Produktverantwortlichen die Statusangaben, rechtlichen Pflichtdaten, Wortmarke und Domain prüfen. Die Kontaktfunktion wird über ein dediziertes serverseitiges Verzeichnis aktiviert. Eingaben werden gespeichert und vom Betreiber bearbeitet. Ein Versanddienst ist optional und derzeit nicht eingerichtet. Der Vorschau-Build sperrt Suchmaschinen per Meta-Angabe und `robots.txt`. Die Schritte für Netcup, HTTPS, öffentliche Indexierung, Kontaktbetrieb sowie Updates stehen in [DEPLOYMENT.md](DEPLOYMENT.md).
