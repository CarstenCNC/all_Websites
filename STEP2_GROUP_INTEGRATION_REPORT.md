# STEP2-Netzwerk · Integrationsbericht

**Stand 13. Dezember 2026** · Acht statisch ausgelieferte Websites, je zwei Sprachfassungen. Der geprüfte lokale Stand enthält 430 Inhaltsseiten, 16 Fehlerdokumente und 402 Sitemap-Einträge. Die Auslieferung wird über den vorhandenen GitHub- und Netlify-Prozess abgenommen.

## Unternehmen und Zuständigkeit

[step2industries](https://step2industries.de/) ist die Dachmarke. Als Websitebetreiberin ist die step2part GmbH, Gewerbestraße 9, 26316 Varel, HRB 221163, bestätigt. Das Netzwerk umfasst vier STEP2-Fachbereiche und drei WERK-Produkte. Für weitergehende Beteiligungen oder eine rechtlich übergeordnete Gesellschaft gibt es keinen Nachweis. Die Bezeichnung `step2robot` stammt aus der Projekthistorie. Die bestätigte Robotikmarke heißt step2automation.

Die [zentrale Registry](STEP2_GROUP_REGISTRY.json) belegt jeden Eintrag über die lokalen Projektquellen. [Netlify-Projekte](NETLIFY_PROJECTS.md), [Betriebsstand](OPEN_ITEMS.md), [DNS-Protokoll](DNS_SETUP_ALL_INKL.md), [vorheriger Testbericht](TEST_REPORT.md) und die jeweiligen lokalen Prüfberichte bildeten die Ausgangsbasis. Die im Auftrag genannten älteren zentralen FINAL- und PRODUCTION_READINESS-Berichte lagen im Ausgangsstand nicht vor. [Architektur und Zuständigkeiten](STEP2_WEB_ECOSYSTEM.md)

## Umsetzung und Kundenwege

Die Holding zeigt eine Materialstudie, vier bebilderte Fachkarten, drei Produktkarten und den Zusammenhang von Engineering, Fertigung, Oberflächen, Automatisierung und Digitalisierung. Die einzelnen Schritte sind je nach Aufgabe kombinierbar. [Unternehmen](https://step2industries.de/unternehmen/) und [Companies](https://step2industries.de/en/companies/) verknüpfen die sieben Profile mit ihren Websites. [Unternehmensgruppe](https://step2industries.de/unternehmensgruppe/) und [Group](https://step2industries.de/en/group/) ordnen die Zusammenarbeit ein.

| Auftritt | DE + EN ohne Fehlerseiten | Sitemap | Wesentliche Verbindungen neben dem gemeinsamen Menü |
| --- | ---: | ---: | --- |
| [step2industries](https://step2industries.de/) | 31 + 31 | 62 | Sieben Profile mit eigenen Direktlinks. www führt zur Hauptadresse ohne www. |
| [step2part](https://www.step2part.de/) | 33 + 33 | 60 | Weitere Verfahren führen zu Elox, Kalkulation zu Calc, Technologien zur Automation. |
| [step2calc](https://www.step2calc.de/) | 35 + 35 | 70 | Von der CNC-Kalkulation zur Fertigung bei step2part. |
| [step2elox](https://www.step2elox.de/) | 6 + 6 | 0 | Von der Oberfläche zur vorbereitenden CNC-Fertigung. |
| [step2automation](https://www.step2automation.de/) | 39 + 39 | 68 | Bezug zur Maschinenbearbeitung bei step2part und zu Arbeitsabläufen in WERK-CORE. |
| [WERK-CORE](https://www.werk-core.de/) | 42 + 42 | 84 | Verweis auf step2calc für den Kalkulationsbereich. |
| [WERK-AI Player](https://www.werk-ai-player.de/de/) | 14 + 14 | 28 | Modellnutzung mit dem Studio für die Entwicklung verbinden. |
| [WERK-AI Studio](https://www.werk-ai-studio.de/) | 15 + 15 | 30 | Player als Ziel für den Einsatz am Arbeitsplatz. |

Alle 446 HTML-Dateien besitzen eine Netzwerk-Navigation und einen eigenen Footerbereich mit je sieben sprachlich passenden Zielen. Die aktuelle Marke ist gekennzeichnet. Die Fachseiten stellen auf ihrer Startseite vier weitere STEP2-Auftritte vor, die WERK-Seiten jeweils fünf. Auf jeder operativen Seite führt ein Link zur Dachmarke. Lokale Kontakte, Anbieterinformationen und Datenschutz bleiben beim jeweiligen Auftritt.

Die [Designregeln](STEP2_DESIGN_SYSTEM.md) verbinden Wortmarken, Fokus, Raster und Karten mit den vorhandenen Markenfarben. Die Holding verwendet vorhandene [Projektmotive](step2industrie/COMPANY_DATA.md) und die freigegebenen Wortmarken. Späne, CAD und der Maschinenpark von step2part bleiben erhalten. [Desktopansicht](STEP2_WEBSITE_QA/holding-integration-1440.png) · [Mobilansicht](STEP2_WEBSITE_QA/holding-integration-390.png)

Die [SEO-Strategie](STEP2_SEO_STRATEGY.md) trennt Suchabsichten und sichert Canonicals, Sprachpaare und Robots-Regeln. Die [GEO-Strategie](STEP2_GEO_STRATEGY.md) verwendet die gemeinsame Betreiber-ID und separate Marken, Leistungen und Softwareprodukte. Die 430 Inhaltsseiten enthalten die bestätigte Betreiber-ID. Es gibt keine unbelegten Eltern- oder Tochterrelationen. Elox nutzt Microdata, die übrigen Websites JSON-LD.

## Build- und Browsernachweise

- **Isolierter Export** mit Node 24.22.1. `npm run check`, `npm run build`, die beiden speziellen Netlify-Pakete, die Calc-Suite, 16 Produktionsprüfungen des Players und `npm run check:network` bestanden. Die Sammelbefehle trennen die Umgebungsvariablen der WERK-Auftritte. Nach dem Update der transitiven Abhängigkeit `css-what` auf 8.1.0 meldete `npm audit` für den Player null bekannte Schwachstellen. [Reproduktionsschritte](BUILD_MATRIX.md)
- **Gesamte Pakete** mit 15.721 lokalen und 6.568 websiteübergreifenden Verweisen einschließlich wiederholter Navigation, Metadaten und Ressourcen. Der Lauf prüft Sprachpaare, Zielseiten, Anker, Betreiber-ID und Sitemap-Zugehörigkeit. Der Sprung zum optionalen step2part-Formular erhält die Maschinenreferenz. Die Player-Fehlerseiten geben keine Suchalternativen mehr aus. [Programm](STEP2_WEBSITE_QA/group-pages.mjs) · [Ergebnis](STEP2_WEBSITE_QA/group-pages.json)
- **256 gemeinsame Browserfälle** mit Chrome 159.0.8154.59 und Playwright, acht Websites × DE/EN × JavaScript an/aus × 320, 375, 390, 430, 768, 1024, 1440 und 1920 px. Reduzierte Bewegung, Tastatureinstieg, sichtbarer Fokus, Header, aktuelle Marke, Karten, Menü, Footer und Breiten geprüft. Die HTTPS-Antworten stammen in dieser Serie aus den lokalen Produktionspaketen. [Programm](STEP2_WEBSITE_QA/group-browser.mjs) · [Ergebnis](STEP2_WEBSITE_QA/group-browser.json)
- **Zusätzliche Prüfungen** umfassen 560 [Holding-Fälle](STEP2_WEBSITE_QA/holding-integration-browser.json), [Part und Calc](STEP2_WEBSITE_QA/group-part-calc-browser.json), [strukturierte Daten](STEP2_WEBSITE_QA/group-part-calc-schema.json), [Maschinen und Layout](STEP2_WEBSITE_QA/group-part-regression.json), [Part-Header](STEP2_WEBSITE_QA/group-part-security.json), [WebKit und Chrome für Automation und Elox](STEP2_WEBSITE_QA/network-surface-automation.json) sowie [WERK mit axe](STEP2_WEBSITE_QA/group-werk.json). Automatisierte Tests können eine Prüfung mit realen Hilfsmitteln ergänzen.
- **Anfragen** wurden als lokale E-Mail-Entwürfe oder mit simuliertem Eingang geprüft. [DE/EN-Kontakt und Upload-Simulation](STEP2_WEBSITE_QA/group-part-contact.json). Keine Kundenanfrage versandt. Deaktivierte Uploads, Downloads und Formulare bleiben deaktiviert. Docker Compose validierte beide AI-Konfigurationen. Ein Containerlauf war ohne laufende Docker-Engine nicht möglich. Die veröffentlichungsrelevanten Netlify-Builds benötigen Docker nicht.

## Lighthouse 13.7.0

32 lokale Messungen der Startseiten mit Produktionskonfiguration. Die Leistungswerte stehen jeweils in der Reihenfolge Mobil / Desktop. Die übrigen Spalten nennen den niedrigsten Wert der vier Läufe. Es sind Labormessungen, keine Felddaten.

| Auftritt und Protokoll | Performance DE | Performance EN | Accessibility | Best Practices | SEO |
| --- | ---: | ---: | ---: | ---: | ---: |
| [Industries](STEP2_WEBSITE_QA/holding-integration-lighthouse.json) | 97 / 100 | 98 / 100 | 100 | 100 | 100 |
| [Part](STEP2_WEBSITE_QA/group-part-calc-lighthouse.json) | 99 / 100 | 99 / 100 | 100 | 100 | 100 |
| [Calc](STEP2_WEBSITE_QA/group-part-calc-lighthouse.json) | 99 / 100 | 99 / 100 | 100 | 100 | 100 |
| [Elox](STEP2_WEBSITE_QA/network-surface-automation.json) | 99 / 100 | 99 / 100 | 100 | 100 | 61¹ |
| [Automation](STEP2_WEBSITE_QA/network-surface-automation.json) | 96 / 99 | 97 / 100 | 100 | 100 | 100 |
| [CORE](STEP2_WEBSITE_QA/group-werk.json) | 99 / 100 | 99 / 100 | 100 | 100 | 100 |
| [Player](STEP2_WEBSITE_QA/group-werk.json) | 99 / 99 | 100 / 100 | 100 | 100 | 100 |
| [Studio](STEP2_WEBSITE_QA/group-werk.json) | 100 / 100 | 100 / 100 | 100 | 100 | 100 |

¹ Elox ist öffentlich erreichbar, die Indexierung ist gesperrt. Lighthouse meldet `is-crawlable` und den vom CSP blockierten Abruf von `robots.txt`. Der direkte HTTP-Abruf von `robots.txt` liefert 200. Die Sitemap fehlt absichtlich. Für diese Website gelten drei Lighthouse-Ziele, SEO ist bis zur Indexfreigabe N/A.

## Abnahmematrix

Die Kurzbezeichnungen entsprechen der Reihenfolge oben. Die Dachmarke ist auf ihrer eigenen Website der aktuelle Eintrag. Der Linktest umfasst alle internen und STEP2-Ziele. Fremde Fachquellen werden gesondert ausgewiesen.

| Anforderung | Industries | Part | Calc | Elox | Automation | CORE | Player | Studio |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Eigenständige Markenidentität | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Dachmarke sichtbar verlinkt | N/A | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Netzwerk erklärt | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Andere Unternehmen dargestellt | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Company Switcher | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Footer mit Gruppenlinks | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Interne und Netzwerklinks | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Mobile Navigation | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| SEO geprüft | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| GEO geprüft | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Schema.org geprüft | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Lighthouse-Ziele | PASS | PASS | PASS | PASS¹ | PASS | PASS | PASS | PASS |
| Browser-QA | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| Produktionsfreigabe | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED |

## Veröffentlichung und offene Punkte

Die technische Paketprüfung ist abgeschlossen. Die Produktionszeile bleibt bis zur Staging- und Liveabnahme gesperrt. Die [Wiederherstellungspunkte und Freigabegrenzen](STEP2_WEBSITE_RELEASE_GATES.md) sind geprüft. Die acht Websites werden als bestehendes Kompetenzportfolio mit den bisherigen Veröffentlichungsschaltern bereitgestellt.

Die Domainumstellungen von step2part und step2elox ergaben im Vorabtest teilweise zwischengespeicherte Altziele. Der technische Transfer der DNS-Zonen ist ein separater Vorgang. Eine Indexfreigabe für Elox, zusätzliche Bildzeichen, Beteiligungsverhältnisse und weitere Produkt- oder Formularfreigaben sind weiterhin offen.

Von 46 weiteren externen Links antworteten 43 bei einem direkten GET mit 200. [Beckhoff](https://www.beckhoff.com/en-en/products/automation/) war im Browser mit 200 erreichbar. Bei [ISO](https://www.iso.org/standard/63141.html) und [EtherCAT](https://www.ethercat.org/en/technology.html) waren die Fachquellen über die Websuche auffindbar, der direkte automatisierte Browserabruf wurde mit 403 abgewiesen. Beide bleiben als fachliche Quellen gekennzeichnet. Die Einschränkung betrifft keine Website des STEP2-Netzwerks.
