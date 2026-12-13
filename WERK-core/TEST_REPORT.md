# Testbericht WERK-CORE-Website

## B2B-AGB vom 13. Dezember 2026

`npm test`, lokale Vorschau, Dateivorschau und beide Netlify-Builds bestanden. Die 86 Seiten und zwei Fehlerseiten verlinken im Footer die AGB in der jeweiligen Sprache. Die 84 Sitemap-URLs bleiben erhalten. Die zwei AGB-Seiten haben im Produktionspaket `noindex, follow`. Die PDF-Dateien stimmen bytegenau mit den [Quelldateien](../legal/terms/output/pdf/) überein und erhalten im Paket eine eigene `X-Robots-Tag`-Regel.

Playwright mit Chrome 159.0.8154.59 prüfte beide AGB-Seiten in der HTTP-Vorschau und im lokal ausgelieferten Netlify-Produktionspaket mit und ohne JavaScript bei 320, 375, 390, 430, 768, 1024, 1440 und 1920 px. Jeweils 32 Ansichten blieben ohne horizontalen Überlauf. Geprüft wurden auch der Footer bei 404, die Tastaturbedienung des Inhaltsverzeichnisses und der mobilen Sprachwahl, der PDF-Download mit `application/pdf` sowie die relativen Pfade der Dateivorschau. axe-core meldete in jeweils vier Stichproben bei 320 und 1440 px keine Verstöße.

## Frühere Projektabnahme

Stand 6. Dezember 2026. Geprüft wurde der eigenständige Website-Build mit 84 Seiten in Deutsch und Englisch. Die Release- und Lighthouse-Prüfungen liefen auf einer isolierten Projektkopie mit synthetischen Testtexten im lokalen Dateisystem. Die Vorschau im Arbeitsverzeichnis behält ihre Indexierungssperre.

## Automatisierte und funktionale Prüfung

| Prüfung | Beobachtung |
| --- | --- |
| `npm test` | Bestanden. Geprüft werden beide Build-Modi, interne Links und Assets, Metadaten, strukturierte Daten, Sprachwechsel, Rechtsdaten-Freigabe und Trennung der Website-Adresse vom App-Ziel. |
| HTTP-Prüfung aller 84 Vorschauseiten | Alle lieferten 200, den erwarteten HTML-Inhalt und `X-Robots-Tag: noindex, nofollow`. |
| Routen und Methoden | 404 für unbekannte Seiten, `/api/` und die Vorschau-Sitemap. 301 für `/impressum.html` und `/datenschutz.html`. 308 für `/plattform` zur kanonischen Verzeichnisroute. 405 für POST auf `/demo/`. |
| Vorschau-Crawler | `robots.txt` enthält `Disallow: /`. Die Vorschauseiten enthalten `noindex`. Der HTTP-Server setzt ebenfalls `noindex, nofollow`. |
| Release-Freigabe | `npm run release` stoppte ohne freigegebene Rechtsdatei. Synthetische Inhalte in der isolierten Testkopie erzeugten sichtbare Inhalte in beiden Sprachfassungen. Der Release-Build liefert eine offene `robots.txt` mit Sitemap-Verweis sowie 84 Sitemap-URLs und 252 Sprachverweise. |
| Softwarezugang | Chrome erreichte beim originalen öffentlichen Link `https://www.app.werk-core.de/` die produktive Firmenanmeldung unter `/app`. Die Anmeldung zeigte Version 0.4.10. Das Formular wurde ohne Zugangsdaten betrachtet. Die Session-Abfrage lieferte auf dem App-Host ohne Anmeldung 401 und am Website-Host 404. |
| Demo und Kontakt | In Chrome per Klick, Leertaste und Tab geprüft. Die geöffneten Demoabschnitte wechselten wie erwartet. Die Netzwerkliste blieb unverändert. Der Demo-Kontakt enthält die vorgesehene `mailto:`-Adresse und einen sprachspezifischen Betreff. Die Prüfung beschränkte sich auf den Link. |
| nginx | `nginx -t` mit nginx 1.30.8 gegen die Vorlage mit lokalen Windows-Pfaden und Testport erfolgreich. Der lokale Start des nginx-Testdienstes wurde mit `blocked by policy` abgewiesen. Die HTTP-Prüfungen liefen über den projektinternen Vorschau-Server. |

## Visuell und barrierearm bedienbar

- Chrome bei 1440 × 1100 und 390 × 844. Die Startseite zeigte die primären Aktionen und eine lesbare Anordnung der Oberfläche. Auf Mobilbreite wurde das Menü geöffnet und der Sprachwechsel zur englischen Startseite ausgeführt. Die Demoseite zeigte Beispiele und einzelne Schritte in der vorgesehenen Reihenfolge.
- Die beiden Anwendungsbilder wurden auf sichtbare Nutzer-, Kunden- und Zugangsdaten kontrolliert. Sie zeigen gekennzeichnete Testarbeitsbereiche und Testvorgänge.
- Axe-core 4.14.1 mit WCAG-2.0-, 2.1- und 2.2-A/AA-Regeln. Bei 390 × 844 und 1440 × 1000 zeigten Startseite, `/demo/` und `/en/insights/rag-in-business/` in jeweils beiden Ansichten 0 automatisch erkannte Verstöße. Für die Textfarben über dem Verlauf meldete axe eine manuelle Prüfung. Das berechnete Kontrastverhältnis am dunkelsten Farbwert des Verlaufs beträgt 8,96:1 für den Status, 13,66:1 für die Hauptüberschrift und 6,59:1 für den Einleitungstext.
- Die Prüfungen decken repräsentative Ansichten und Bedienelemente ab. Eine vollständige manuelle WCAG-2.2-AA-Prüfung aller Seiten mit mehreren Browsern und assistiven Technologien steht aus.

## Lighthouse 13.5.0

Messung der deutschen Startseite in lokalem Headless Chrome. Die temporäre Testkopie lieferte einen Release-Build mit synthetischen Rechtstexten und indexierbarer Release-Konfiguration ausschließlich über die Loopback-Adresse aus. Mobile und Desktop hatten je einen Messlauf mit dem jeweiligen Lighthouse-Profil.

| Messwert | Mobil | Desktop |
| --- | ---: | ---: |
| Performance | 99 | 100 |
| SEO | 100 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| LCP | 2,181 s | 0,465 s |
| CLS | 0,032 | 0,0013 |
| TBT | 0 ms | 0 ms |

INP erfordert Interaktionsdaten unter realen Nutzungsbedingungen oder ein gesondertes Messszenario. Für die neue Website liegen diese Daten noch nicht vor. Live-Header, TLS, Hosting-Latenz und Web Vitals sind nach einer freigegebenen Veröffentlichung separat zu messen.
