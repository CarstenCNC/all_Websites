# Testbericht

## B2B-AGB vom 13. Dezember 2026

Die Produktions- und Vorschaupakete enthalten beide Sprachfassungen sowie die zwei geprüften PDF-Dateien. Die 68 Sitemap-Einträge blieben unverändert. Der isolierte Test mit einer manipulierten PDF-Datei stoppte den Build, das vorherige Paket blieb erhalten.

Der lokale HTTP-Test bestand 99 Prüfungen. Chrome 159 lud alle 80 Inhaltsseiten bei 1440 und 320 Pixeln. Sieben axe-Prüfungen einschließlich beider AGB-Seiten meldeten keine Verstöße. Die neue Route ist über die Fußzeile jeder Inhalts- und Fehlerseite erreichbar.

Die AGB wurden auf Deutsch und Englisch bei 320, 375, 390, 430, 768, 1024, 1440 und 1920 Pixeln in Chrome und WebKit ohne JavaScript geprüft. Sprachwechsel und Inhaltsverzeichnis funktionierten per Tastatur. Die Druckansicht behielt Überschrift und Klauseln bei. Downloads in Chrome mit und ohne JavaScript entsprachen in beiden Paketen bytegenau der jeweiligen PDF-Quelle.

## Gruppenintegration vom 13. Dezember 2026

Im lokalen Staging bestanden 95 HTTP-Prüfungen. Chrome 159 lud alle 78 Inhaltsseiten jeweils in Desktop- und Mobilansicht und folgte den sieben Weiterleitungen. Die fünf axe-Prüfungen meldeten keine Verstöße. Kontakt und Projektanfrage verwenden in beiden Sprachen den freigegebenen E-Mail-Kontakt. Der Upload bleibt deaktiviert. Der Test hat keine Nachricht versendet.

Die Produktionsdateien wurden lokal in Chrome in acht Breiten und in WebKit in zwölf Breiten geprüft. Die Gruppenlinks führen jeweils zur gewählten Sprachfassung. Das mobile Menü und der Unternehmenswechsel lassen sich auch mit deaktiviertem JavaScript bedienen.

| Startseite | Performance mobil | Performance Desktop | Barrierefreiheit | Best Practices | SEO |
| --- | ---: | ---: | ---: | ---: | ---: |
| Deutsch | 96 | 99 | 100 | 100 | 100 |
| Englisch | 97 | 100 | 100 | 100 | 100 |

[Messdaten von Lighthouse 13.7.0 und Browserprüfungen](../STEP2_WEBSITE_QA/network-surface-automation.json) · [Wiederholbarer Browsertest der Gruppenlinks](../STEP2_WEBSITE_QA/group-browser.mjs)

## Frühere Staging-Prüfung

Die folgenden Ergebnisse stammen vom 6. Dezember 2026 aus dem lokalen Staging unter http://127.0.0.1:4176/ und einem Produktionsbuild mit synthetischen Freigabedaten. Die Ergebnisse für die Netlify-Veröffentlichung werden im [zentralen Testbericht](../TEST_REPORT.md) geführt.

## Automatisierte Ergebnisse

| Prüfung | Ergebnis |
| --- | --- |
| Node-Build und `npm test` | 78 Inhaltsseiten, 2.510 lokale Link- und Asset-Vorkommen, sieben Alias-Ziele und sechs Tests für den Anfragedienst bestanden |
| Synthetischer Produktionsbuild | Freigabeschalter, Paketgrenzen, 68 Sitemap-Ziele, Canonicals, gegenseitige Sprachverweise, Open Graph, Breadcrumbs, JSON-LD und Crawler-Regeln geprüft |
| Externe Verweise | 12 HTTPS-Ziele bei normalem Abruf oder mit dem Browser-User-Agent mit HTTP 200 geprüft |
| Chrome 158.0.8127.108 | Alle 78 Seiten bei 1440 Pixeln geladen. Alle 78 Seiten zusätzlich bei 320 Pixeln ohne horizontalen Überlauf geladen. Sieben HTTP-Weiterleitungen geprüft |
| Tastatur und progressive Bedienung | Inhaltssprunglink, natives Menü, Sprachwechsel und Startseiten-Navigation mit deaktiviertem JavaScript geprüft |
| axe-core 4.14.1 | Keine Regelverstöße in fünf repräsentativen Zuständen mit WCAG-2.0-, 2.1- und 2.2-AA-Tags gemeldet. Geprüft wurden Startseite DE Desktop, CNC DE Desktop, Startseite EN mobil und beide Anfrageformulare mobil |
| Online-Anfrage DE und EN | Pflichtfelder, E-Mail-Format, Dateifilter, sichtbare Serverfehlermeldung samt Fokus, Upload einer synthetischen PDF-Datei, Referenz und Zurücksetzen des Formulars bestanden |
| Wirtschaftlichkeit DE und EN | 5.000 € jährlicher Nettoeffekt und 2 Jahre einfache Amortisation im Testfall. Bei Nettoeffekt null erscheint der Hinweis zur fehlenden Amortisation |

Das QA-Programm verwendet Puppeteer Core 25.19.0 und axe-core aus dem vorhandenen lokalen Lighthouse-Werkzeugsatz. Der Browser läuft mit einem temporären Testprofil. Die DevTools-CLI konnte die Seite öffnen. Bei Zeitüberschreitungen in der IDE-Verbindung wurde die Abnahme über das separate Testprofil fortgesetzt. Die Sicherheitstests verwenden einen simulierten Scanner. [Sicherheitsbericht](SECURITY_REPORT.md)

## Visuelle Prüfung

Startseite bei 1440 und 390 Pixeln, geöffnetes mobiles Menü, CNC-Detailseite und beide Formularsprachen bei 390 beziehungsweise 320 Pixeln visuell geprüft. Überlauf bei schmalen Viewports und Wortumbrüche im Hero korrigiert und erneut getestet. Bildausschnitte, Maße, Quellenbeschriftung, Schriftgrößen und Bedienabstände geprüft. Die Screenshots und Rohberichte liegen im Workspace-Ordner `STEP2_WEBSITE_QA` mit dem Dateipräfix `automation-`.

Die Schlussprüfung anhand der Web Interface Guidelines umfasste native Bedienelemente, Formularbeschriftung, Tastaturfokus, zugeordnete Serverfehler, Statusmeldungen, Inhaltsreflow, Bilddimensionen und lokale Schriften. [Web Interface Guidelines](https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md)

## Lighthouse 13.5.0

| Startseite | Performance | Barrierefreiheit | Best Practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobil | 98 | 100 | 100 | 66 | 2,34 s | 0 | 0 ms |
| Desktop | 100 | 100 | 100 | 66 | 0,39 s | 0 | 0 ms |

Die Staging-Indexierungssperre verursacht den SEO-Punktabzug. Der Lighthouse-Lauf ist eine Labormessung. INP-Felddaten, öffentliche Indexierung und manuelle Prüfungen mit Screenreadern gehören zur weiteren Abnahme. [SEO-Audit](SEO_AUDIT.md)

## Livegang-Probe

Der lesende Deployment-Check bestand 95 HTTP-Prüfungen im Staging und 96 in einer isolierten Produktionssimulation mit synthetischen Betriebsdaten, freier Indexierbarkeit im erzeugten HTML und E-Mail-Kontakt als Erststart. Die Produktionssimulation war nur über Loopback erreichbar. Lighthouse meldete für ihre Startseite SEO 100. Der vollständige Chrome-Lauf gegen das Staging bestand anschließend erneut. Der Rohbericht liegt unter `STEP2_WEBSITE_QA/automation-release-rehearsal-seo.json`.

Die Simulation prüfte die HTTP-Abfolge, veröffentlichten Header, Metadaten, sieben Redirects, echte HTTP-404-Antworten und den gesperrten Upload-Endpunkt im E-Mail-Modus. Separat geprüft wurde, dass der Rechtsentwurf im Staging HTTP 404 liefert. TLS, Webserver-Module, Proxy, ClamAV und die operative Kontaktübergabe bedürfen der Abnahme am ausgewählten Host. [Deployment](DEPLOYMENT.md)

Nach Umstellung auf den bestätigten E-Mail-Erststart bestanden erneut 95 HTTP-Prüfungen sowie die Chrome-Prüfung aller 78 Desktop- und Mobilseiten. Kontakt und Projektanfrage verlinken in beiden Sprachen an `carsten@step2part.de`. Der Browserlauf prüfte die Linkziele, den Rechner und den geschlossenen Upload-Pfad. Der Empfang im Postfach war kein Teil der lokalen Prüfung. Für den gewählten Start sind TLS, statische Auslieferung und der E-Mail-Kontakt am Zielhost abzunehmen. Proxy und ClamAV betreffen einen späteren Formularbetrieb.

## Wiederholen

In einer Konsole `npm run serve` starten. In einer zweiten Konsole `CHROME_PATH` auf die lokale Chrome-Anwendung und `QA_MODULES` auf einen geprüften lokalen Modulordner mit `puppeteer-core` und `axe-core` setzen. `npm run test:browser` starten. `QA_OUTPUT` kann ein separates Ausgabeverzeichnis angeben.

Für Lighthouse dieselbe Staging-Adresse nacheinander mit dem mobilen Standardprofil und dem Desktop-Preset messen. Chrome im Headless-Modus starten und die JSON-Ausgabe speichern. In der produktiven Zielumgebung mit den freigegebenen Metadaten und Proxy-Einstellungen erneut messen.
