# Testbericht

## B2B-AGB vom 13. Dezember 2026

Alle vier Node-Tests, lokale Vorschau, Dateivorschau, Produktionsprüfung sowie beide Netlify-Builds bestanden. Die 64 Seiten und zwei Fehlerseiten verlinken im Footer die jeweilige Sprache. Die 62 Sitemap-URLs bleiben erhalten. Die zwei AGB-Seiten haben im Produktionspaket `noindex, follow`. Die zwei PDF-Kopien stimmen bytegenau mit den [Quelldateien](../legal/terms/output/pdf/) überein. Das Paket enthält für sie eine eigene `X-Robots-Tag`-Regel.

Playwright mit Chrome 159.0.8154.59 prüfte beide AGB-Seiten in der HTTP-Vorschau und im lokal ausgelieferten Netlify-Produktionspaket mit und ohne JavaScript bei 320, 375, 390, 430, 768, 1024, 1440 und 1920 px. Jeweils 32 Ansichten blieben ohne horizontalen Überlauf. Geprüft wurden auch die Tastaturbedienung der 404-Footer und des Inhaltsverzeichnisses, der Sprachwechsel, der PDF-Download mit `application/pdf` und die relativen Pfade der Dateivorschau. axe-core meldete in jeweils vier Stichproben bei 320 und 1440 px keine Verstöße. Die folgenden Lighthouse-Werte gelten für die vorherige Prüfung der Startseiten.

## Gruppenintegration vor der AGB-Erweiterung

Stand 13. Dezember 2026. Node.js 24.22.1, Chrome 159.0.8154.59 und Lighthouse 13.7.0. Der Browser prüfte das mit `npm.cmd run package:netlify` erzeugte Produktionspaket lokal unter `http://127.0.0.1:8474` mit den vorgesehenen Sicherheitsheadern und Gzip für Textdateien. Der jeweilige öffentliche Stand ist im [Integrationsbericht](../STEP2_GROUP_INTEGRATION_REPORT.md) dokumentiert.

## Build und Funktion

| Prüfung | Ergebnis |
| --- | --- |
| `npm.cmd run build` | Vorschau und Dateivorschau mit 31 deutsch-englischen Routenpaaren und zwei lokalisierten Fehlerseiten erzeugt. |
| `npm.cmd run validate:production` und `npm.cmd run package:netlify` | Produktionskonfiguration bestätigt und Paket mit 62 indexierbaren Seiten erstellt. Vorschauen bleiben gesperrt. |
| `npm.cmd test` | Alle vier Tests bestanden. Geprüft wurden Routen, Profile, CTAs, Sprachalternativen, Canonicals, strukturierte Daten, Sitemap, interne Links, Assets, Kontaktdaten und Freigabeschalter. |
| Layout | 560 von 560 Seitenaufrufen ohne Fehler. Alle 62 Sitemap-Routen ohne JavaScript und mit reduzierter Bewegung sowie acht ausgewählte Routen mit JavaScript und regulärer Bewegung bei jeweils 320, 375, 390, 430, 768, 1024, 1440 und 1920 px. |
| Bedienung | Jeweils acht Kernrouten pro Fensterbreite und Modus mit Tastatur- und Fokusprüfung. Gruppenmenü, mobile Navigation, Sprachwahl, Gruppenlinks, Kartenziele und Profile erfolgreich geprüft. Die Dateivorschau führt von der deutschen Startseite zur deutschen und weiter zur englischen Unternehmensübersicht. |
| Kontakt | Der Kontaktlink adressiert `carsten@step2part.de`. Es wurde keine E-Mail versandt. Das optionale Formular bleibt deaktiviert. Sein Markup wird isoliert im Node-Test geprüft. |
| Barrierefreiheit | axe-core fand auf fünf Stichprobenseiten der beiden Sprachen keine Verstöße gegen die geprüften WCAG-Regeln. Die automatische Prüfung deckt einen Teil der WCAG 2.2 AA ab. |

[Browserprotokoll](../STEP2_WEBSITE_QA/holding-integration-browser.json) · [Startseite mit 390 px](../STEP2_WEBSITE_QA/holding-integration-390.png) · [Startseite mit 1440 px](../STEP2_WEBSITE_QA/holding-integration-1440.png)

Die ergänzende gruppenweite Prüfung bestand für diese Startseiten in allen 32 Fällen. Sie lässt sich nach der Paketierung aus dem Monorepo mit `node STEP2_WEBSITE_QA/group-browser.mjs step2industries` wiederholen. Sie prüft beide Sprachfassungen mit und ohne JavaScript in den acht Breiten. Das Prüfsystem nutzt die Playwright-Installation von WERK-AI Player.

## Lighthouse auf beiden Startseiten

| Sprache und Gerät | Performance | Barrierefreiheit | Best Practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| DE mobil | 97 | 100 | 100 | 100 | 2337 ms | 0,0004 | 141 ms |
| DE Desktop | 100 | 100 | 100 | 100 | 351 ms | 0,0047 | 0 ms |
| EN mobil | 98 | 100 | 100 | 100 | 2333 ms | 0,0179 | 5 ms |
| EN Desktop | 100 | 100 | 100 | 100 | 348 ms | 0,0038 | 0 ms |

Alle vier lokalen Messungen erfüllen die Zielwerte 90/95/95/95. Die [Lighthouse-Daten](../STEP2_WEBSITE_QA/holding-integration-lighthouse.json) dokumentieren die Labormessungen. Aussagen zur tatsächlichen Ladezeit der Besucher und zur Interaktionslatenz INP benötigen Felddaten.
