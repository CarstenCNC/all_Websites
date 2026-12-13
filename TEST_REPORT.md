# Prüfberichte der STEP2-Websites

Der [Integrationsbericht vom 13. Dezember 2026](STEP2_GROUP_INTEGRATION_REPORT.md) enthält den aktuellen Stand aller acht Websites mit 430 geprüften Live-Inhaltsseiten, Staging, Lighthouse und Rückkehrpunkten. Die folgenden Abschnitte halten die vorherigen Prüfläufe fest.

## Lokaler Testbericht vom 6. Dezember 2026

Durchgeführt am 6. Dezember 2026 unter Windows mit Node.js 24.22.1, npm 11.19.1 und Git. Sämtliche nachfolgenden Deploy- und Produktionsprüfungen sind **lokale Simulationen**. Die öffentliche DNS- und HTTPS-Bestandsaufnahme steht separat unter [ALL-INKL](DNS_SETUP_ALL_INKL.md).

## Builds und Website-Tests

Nachtrag vom 7. Dezember 2026 für step2part. Mit den bestätigten Unternehmensdaten, den neuen DE/EN-Rechtstexten und der betrieblichen Freigabe bestanden `npm run build:step2part`, `npm --prefix step2part test` und `npm --prefix step2part run validate:production`. Die Tabelle unten dokumentiert den vorherigen Testlauf vom 6. Dezember.

`npm run check` endete mit Exit-Code 0. Alle sieben Vorschau-Builds und die Website-Tests liefen durch. Die Playwright-Suite von WERK-AI Player bestand 14 Tests mit der Netlify-Vorschau. Der bestehende Testmodus für das Produktionsartefakt bestand ebenfalls 14 Tests mit Testdaten. Die Studio-Suite prüfte zusätzlich den weiterhin separat betriebenen Node-Kontakt-Endpunkt.

`npm run build` versuchte in einer isolierten Kopie jeden konfigurierten Produktionsbuild einzeln und endete erwartungsgemäß mit Exit-Code 1. In der Spalte **Testartefakt** steht die separate Prüfung mit lokalen Testdaten, die die jeweiligen Release-Bedingungen erfüllen.

| Website | Vorschau / Tests | Produktion mit aktuellem Stand | Testartefakt |
| --- | --- | --- | --- |
| step2part | 66 HTML-Dateien im Netlify-Paket. Bestehende Maschinenpark-, Release-, HTTP- und Dashboard-Tests grün. | Freigaben für Unternehmensdaten, Recht, Datenschutz und Hosting fehlen. DE/EN Datenschutz und AGB im Entwurfsstatus. | 70 HTML-Dateien, 60 Sitemap-URLs auf `step2part.de`, Canonicals, hreflang, Organisationsdaten und wiederholter Paketaustausch geprüft. |
| step2automation | Vorschau-Build grün. 78 Seitenvarianten, 2.508 Link-/Asset-Vorkommen, 7 Redirects, 6 Node-Tests. | Logo, Rechtstexte für DE/EN und Marken-, Rechts- und Datenschutzfreigaben fehlen. | 68 Sitemap-URLs mit Fixture-Domain. Erzwungene Netlify-Redirects und getrennte Intake-API geprüft. |
| STEP2 Calc | 70 Sprachseiten, Metadaten, lokale Links, Vorschau- und Paketprüfung grün. | Origin, Kontakt, Betreiber, Vertretung, Rechtstexte und die erforderlichen Freigaben fehlen. | 70 Seiten mit Fixture-Domain, Sitemap, Canonicals, hreflang, JSON-LD und CSP geprüft. |
| STEP2 Industries | 58 Vorschauseiten und 3 Node-Tests grün. | Origin, Kontakt, Betreiber, Vertretung, Rechtstexte und die erforderlichen Freigaben fehlen. | Den isolierten Produktionsbuild einschließlich aller erzeugten Seiten und Metadaten geprüft. |
| WERK-CORE | 84 gerenderte Seiten und Release-/Routen-Suite grün. | Freigegebene Rechtstexte fehlen. | 84 Sitemap-URLs auf `www.werk-core.de` mit isolierten Rechtstext-Testdaten. |
| WERK-AI Player | 30 vorgerenderte Routen und 14 Playwright-Tests gegen die Netlify-Vorschau grün. | Produktionsvariable `SITE_URL` fehlt. | 28 indexierbare URLs auf synthetischer Origin. Canonicals, hreflang und lokale Browsertests geprüft. |
| WERK-AI Studio | 30 Sprachseiten, 2 Fehlerseiten und 4 Node-Tests grün. | Produktionsvariable `SITE_ORIGIN` fehlt. | 30 Sitemap-URLs auf synthetischer Origin. Lokalisierte SEO-Daten und statischer Kontaktstatus geprüft. |

Der offizielle Netlify-Resolver `@netlify/config@25.8.1` löste offline sieben Package Directories in den Kontexten `production`, `deploy-preview` und `branch-deploy` auf. In allen 21 Fällen entsprachen Konfigurationsdatei, Build-Verzeichnis, Build- und Ignore-Befehle, Node-Version und Publish-Pfad der Matrix. Die sieben Vorschau-Webroots wurden zusätzlich auf Markenidentität, `noindex` in HTML und `_headers` sowie Ausschluss von Paketmanifest, Website-Freigabedatei, Tools und API-Quellen geprüft. step2part behält im Vorschauartefakt die eigene bestätigte Domain in der Sitemap und bewirbt die Sitemap nicht in `robots.txt`.

## Git-Änderungserkennung

`node --test scripts/netlify-ignore.test.mjs` verwendet temporäre Git-Commits und prüft die Netlify-Exit-Codes für jede Website.

| Szenario | Lokal verifiziert |
| --- | --- |
| A/B · Änderung nur in step2part bzw. STEP2 Calc | Jeweils nur die zugehörige Website baut. |
| C · Mehrere Website-Verzeichnisse zwischen zwei Commits geändert | Die zwei betroffenen Websites bauen. |
| D · Änderung einer gemeinsamen Komponente | In der Git-Fixture bauen genau die zwei eingetragenen Verbraucher. |
| E · Zentrales Build-Skript, Root-Lockfile, lokales Player-Lockfile | Die ersten beiden betreffen alle. Das lokale Lockfile betrifft den Player. |
| F · Reine Dokumentation bzw. nicht ausgelieferte QA-Dateien | Alle überspringen. |
| G · Erstdeploy-Simulation, cacheloser Retry, fehlende/ungültige Referenzen, umgeschriebener Verlauf | Alle bauen vorsorglich. |
| Umbenennung zwischen Website-Verzeichnissen | Quell- und Zielprojekt bauen. |
| Produktionsbuild stoppt mit fehlender Freigabe | Root-Befehl meldet Exit-Code 1 und prüft trotzdem die weiteren Websites. |

## Öffentliche Abnahme von step2part am 7. Dezember 2026

Netlify meldete den Produktionsdeploy von `main`, Commit `8f96512a09bf`, am 7. Dezember 2026 um 13:57:57 UTC als veröffentlicht. Die GitHub-App ist mit `CarstenCNC/all_Websites` verbunden. Die folgenden Prüfungen liefen anonym gegen die öffentliche Projektadresse. [Deploy-Protokoll](https://app.netlify.com/projects/step2part-web/deploys/6b16bb48fe08c45c85b8e423)

- Alle 60 Sitemap-URLs lieferten HTTP 200 mit passendem Canonical auf `https://step2part.de`.
- Beide Sprachfassungen von Startseite, Impressum, Datenschutz, Vertragsinformationen, Kontakt und Maschinenpark lieferten HTTP 200 mit CSP und MIME-Schutz. Der Legacy-Pfad `/cnc-zerspanung/` antwortete mit HTTP 301.
- Anfragen nach Paketmanifest, Website-Konfiguration, Release-Skript, Git-Konfiguration, Intake-API und unbekannter englischer Seite lieferten HTTP 404.
- Je sechs Routen bestanden den öffentlichen Desktop- und Mobiltest in Chrome. Die Rechtslinks waren im Footer erreichbar. Der Browser verzeichnete dabei keine JavaScript-Fehler oder externen Ressourcenabrufe.

Die Umschaltung und TLS-Abnahme der Unternehmensdomain sind für einen separaten Termin vorgesehen. [Deployment-Schritte](DEPLOYMENT.md)

## Öffentliche Abnahme von step2automation am 7. Dezember 2026

Netlify veröffentlichte den Stand `58da3037ea5a` aus `main` um 16:44:37 UTC. Die GitHub-App verwendete das Package Directory `step2automation` und den Publish-Pfad `step2automation/dist`. Als Betreiberin ist die step2part GmbH angegeben. Für Projektanfragen ist Carsten Glaesener unter `carsten@step2part.de` genannt. Die Datenschutzerklärung nennt `office@step2part.de` für Datenschutzanliegen. [Website](https://step2automation.netlify.app/) · [Produktionsdeploy](https://app.netlify.com/projects/step2automation/deploys/6b16e25b6569a0c4d6be61b2)

- Der lesende Deployment-Test bestand für 95 Routen. Er prüfte alle 78 deutsch- und englischsprachigen Inhaltsseiten, sieben permanente Weiterleitungen, robots.txt, Sitemap, Fehlerseiten, Asset-Auslieferung, Sicherheitsheader und den geschlossenen Upload-Pfad. DE/EN-Impressum und Datenschutz lieferten direkt HTTP 200. Die beiden historischen deutschen HTML-Adressen lieferten HTTP 301 auf die vollständigen Rechtsseiten.
- Je zwölf Routen bestanden den öffentlichen Chrome-Test bei 1440 und 390 Pixeln. Geprüft wurden Textwortmarke, Sprachwechsel, Rechtslinks, benannter Projektkontakt und der Wirtschaftlichkeitsrechner. Der Rechenfall ergab 5.000 Euro pro Jahr und zwei Jahre Amortisation ohne zusätzliche Netzwerkanfrage. Bei diesen Aufrufen wurden keine Drittanbieterabrufe, Cookies, JavaScript-Fehler oder horizontalen Überläufe beobachtet. Die Kontaktprüfung umfasste die E-Mail-Links.
- Die Projektadresse liefert `noindex`, eine leere Sitemap und keine Canonical-URLs auf die noch ausstehende Unternehmensdomain. Die spätere Ausgabe für die Unternehmensdomain wurde lokal mit synthetischen Freigabedaten und 68 Sitemap-Einträgen geprüft. Paketmanifest, Website-Konfiguration, Buildquellen, Vorschau-Icon und Apache-Konfiguration lieferten auf Netlify HTTP 404.
- Die erste öffentliche Prüfung hatte eine Weiterleitungsschleife durch statische HTML-Aliasdateien gezeigt. Die korrigierten Netlify-Pakete geben diese Pfade als HTTP-Redirects aus. Die Korrektur bestand die Abnahme zuerst im Deploy Preview und anschließend auf der öffentlichen Projektadresse. Das Netlify-Konto zeigte weiterhin den bisherigen veröffentlichten Stand für step2part und das historische Projekt step2robot. [Freigabe-PR](https://github.com/CarstenCNC/all_Websites/pull/3) · [Routing-Korrektur](https://github.com/CarstenCNC/all_Websites/pull/4)

## Öffentliche Abnahme aller sieben Websites am 7. Dezember 2026

Netlify meldete für alle sieben eigenständigen Projekte einen veröffentlichten Produktionsdeploy mit GitHub als Quelle und `main` als Branch. Base Directory, Package Directory, Publish-Pfad, fehlender Passwortschutz und fehlende Custom Domains wurden zusätzlich über die Netlify-API geprüft. Die konkreten Projektadressen und Buildbefehle stehen in der [Projektübersicht](NETLIFY_PROJECTS.md).

| Website | Inhaltsrouten auf öffentlichem HTTPS-Host | Geprüfter Produktionsdeploy |
| --- | ---: | --- |
| step2part | 66 | [279da8ef6762](https://app.netlify.com/projects/step2part-web/deploys/6b16e60169aab18534831d9b) |
| step2automation | 78 | [58da3037ea5a](https://app.netlify.com/projects/step2automation/deploys/6b16e25b6569a0c4d6be61b2) |
| STEP2 Calc | 70 | [279da8ef6762](https://app.netlify.com/projects/step2calc-web/deploys/6b16e60b5fe71acd7bc6e749) |
| STEP2 Industries | 58 | [e5fba72b4c32](https://app.netlify.com/projects/step2industries/deploys/6b16e7fa1e6e2bb60828477e) |
| WERK-CORE | 84 | [279da8ef6762](https://app.netlify.com/projects/werk-core-web/deploys/6b16e60ddcf2a5993a6adc7a) |
| WERK-AI Player | 28 | [e5fba72b4c32](https://app.netlify.com/projects/werk-ai-player/deploys/6b16e7fa25f687380362bd59) |
| WERK-AI Studio | 30 | [279da8ef6762](https://app.netlify.com/projects/werk-ai-studio/deploys/6b16e60f67d4ab73410a8525) |

- Alle 414 geprüften Inhaltsrouten antworteten mit HTTP 200. Seitentitel und Sprachkennzeichnung wurden mit dem jeweiligen Produktionspaket verglichen. Jede Seite lieferte Content-Security-Policy und MIME-Schutz. Je Projekt antworteten sieben nicht öffentliche oder unbekannte Pfade mit HTTP 404. Für die sechs vorläufigen Auftritte wurden die Indexierungssperre und das Fehlen indexierbarer Sitemap-Ziele geprüft.
- In Chrome wurden pro Website die Start-, Impressums-, Datenschutz- und Kontaktseiten beider Sprachen bei 1440 und 390 Pixeln aufgerufen. Die Prüfungen deckten sichtbare Betreiberangaben, Rechtslinks, Sprache und Darstellung ab. Bei diesen Aufrufen wurden keine Drittanbieter-Ressourcenabrufe, Cookies oder JavaScript-Fehler beobachtet. Mailto-Empfänger und der lokale Player-Entwurf wurden ohne Versand geprüft.
- Der automatische axe-core-Test für WCAG A/AA bis 2.2 meldete auf den vier ausgewählten mobilen Seiten jedes Projekts nach Laden von Schriften und Animationen keine Verstöße. STEP2 Industries wurde für beide Sprachfassungen zusätzlich bei 320, 375, 390 und 1440 Pixeln auf Überlauf geprüft. Beim Player wurde die Sprachkennzeichnung sowohl im ausgelieferten HTML als auch beim Übergang zur interaktiven Navigation geprüft.
- Lokal bestanden der gemeinsame Befehl `npm run check` und der Gesamtproduktionsbuild `npm run build`. Zusätzlich liefen die Netlify-spezifischen Pakete für Calc und Industries. Die separate Browser-Suite des Players bestand nach der Sprachkorrektur 16 Tests. Fehlende Software- und Modellfreigaben halten die zugehörigen Download-Dateien aus den Marketingpaketen heraus.
- Beim korrigierenden Merge baute Netlify nur STEP2 Industries und WERK-AI Player. Die fünf übrigen Projekte übersprangen den Build wegen unveränderter Eingaben. [Veröffentlichungs-PR](https://github.com/CarstenCNC/all_Websites/pull/6) · [Korrekturen aus der öffentlichen Abnahme](https://github.com/CarstenCNC/all_Websites/pull/7)

## Lokale Prüfung von step2elox am 7. Dezember 2026

- `npm run check` und `npm run build` waren mit acht eingetragenen Websites erfolgreich. Der offizielle Netlify-Konfigurationsresolver ermittelte für step2elox in Produktion, Deploy Preview und Branch Deploy das Package Directory `step2elox`, Root als Build-Verzeichnis und den jeweils vorgesehenen Publish-Pfad.
- Lokale Git-Simulationen bestätigten die Isolation einer step2elox-Änderung, den gemeinsamen Build mit einer zweiten geänderten Website, die Erkennung zentraler Eingaben und das Überspringen reiner Dokumentationsänderungen.
- Die Website-Tests prüften sechs Inhaltsseiten, zwei lokalisierte Fehlerseiten, Links, Kontakte, Pflichtangaben, Indexierung und Ausgabepfade. Ein simulierter Fehler durch fehlende Datenschutzhinweise oder ein fehlendes Bild ließ die vorhandenen Pakete bytegleich bestehen.
- Chrome prüfte die acht Seiten auf einem lokalen Webserver bei 320, 390 und 1440 Pixeln Breite. axe meldete in diesen Tests keine Verstöße. Die Seiten blieben innerhalb der Fensterbreite. Sprachwechsel und Bilder funktionierten. Beim Aufruf beobachtete der Browser ausschließlich lokale Ressourcen, keine Cookies und keine Einträge im Web Storage.

## Öffentliche Abnahme von step2elox am 7. Dezember 2026

Netlify veröffentlichte den GitHub-Commit `308327a04e14` von `main`. Die API meldete den Produktionsdeploy `6b16f318a58e6ffe9a16166b` als veröffentlicht. Das Projekt verwendet `step2elox` als Package Directory, `step2elox/dist` als Publish Directory und ein leeres Base Directory. Formularerkennung ist deaktiviert. Es sind keine Custom Domains hinterlegt. [Produktionswebsite](https://step2elox-web.netlify.app/) · [Netlify-Deploy](https://app.netlify.com/projects/step2elox-web/deploys/6b16f318a58e6ffe9a16166b) · [Implementierungs-PR](https://github.com/CarstenCNC/all_Websites/pull/9)

- 17 öffentliche HTTP-Prüfungen waren erfolgreich. Beide Startseiten und alle vier Rechtsseiten antworteten mit HTTP 200. Der alte Datenschutzpfad lieferte HTTP 301 mit dem richtigen Ziel. Sechs Fehler- und interne Quellpfade lieferten HTTP 404. Stylesheet, Logo, Titelbild und robots.txt entsprachen byteweise dem lokalen Produktionspaket. Sicherheitsheader, Ausgabesprache und Indexierungssperre wurden am öffentlichen Host geprüft.
- Chrome prüfte die sechs öffentlichen Inhaltsseiten bei 320, 390 und 1440 Pixeln Breite. axe meldete in diesen 18 Prüfungen keine Verstöße. Die Sprachwechsel funktionierten. Es gab weder horizontale Überläufe noch Fremdanfragen, Cookies oder Einträge im Web Storage.
- Die Aufnahme änderte die Root-Befehle und die zentrale Website-Zuordnung. Netlify baute deshalb bei diesem Merge auch die sieben bestehenden Websites gemäß ihrer Erkennungsregeln neu. Sie veröffentlichten denselben Commit. Künftige Änderungen nur im Verzeichnis `step2elox/` betreffen ausschließlich das step2elox-Projekt.
- Die bestehende Domain lieferte weiterhin den WordPress-Auftritt. Eine erneute öffentliche DNS-Abfrage bestätigte die bisherigen ALL-INKL-Nameserver, den A-Record und den MX-Eintrag. [DNS-Bestandsaufnahme](DNS_SETUP_ALL_INKL.md)

## Startseiten und Produktbilder am 7. Dezember 2026

Ein Abruf vor der Korrektur erreichte alle 420 Inhaltsseiten der acht Netlify-Projekte mit HTTP 200. Chrome prüfte die deutschen und englischen Startseiten bei 390 und 1440 Pixeln. Die eingebundenen Bilder luden. Auf beiden step2calc-Startseiten fehlte die erwartete Produktaufnahme bereits im HTML und beim direkten Abruf. Bei step2automation brach die deutsche Überschrift bei 1440 Pixeln vor dem letzten Buchstaben um.

- Der korrigierte step2calc-Build zeigt das Originalbild mit zwei orange markierten Bohrungen in DE und EN. Die Produktions- und Vorschautests vergleichen die gepackten PNG-Bytes mit dem Original und prüfen die Bildauswahl für beide Sprachen. Chrome bestätigte bei fünf Fensterbreiten von 320 bis 1440 Pixeln die richtige Ausrichtung und das Seitenverhältnis.
- Der Produktionsbuild von step2automation wurde für DE und EN bei acht Fensterbreiten von 320 bis 1920 Pixeln geprüft. Das Wort „Sondermaschinenbau“ blieb jeweils zusammen. Es gab keinen horizontalen Überlauf.
