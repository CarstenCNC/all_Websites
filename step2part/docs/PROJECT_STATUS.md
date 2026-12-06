# Projektstatus

Stand 6. Dezember 2026. Version 0.2.1 ist als geschütztes DE/EN-Staging-Paket vorbereitet. Die veröffentlichte Website läuft weiterhin auf WordPress.

| Abschnitt des Masterprompts | Stand und Prüfumfang |
|---|---|
| 01 Projektauftrag | CNC-Fertigung, digitale Bauteilanfrage und technische Inhalte als Plattformstruktur umgesetzt. Suchsichtbarkeit und Geschäftswirkung erfordern Produktionserhebung. |
| 02 Bestandsaufnahme | Repository, GitHub-Stand, Live-Website und fünf Wettbewerber geprüft. Git-Bundle verifiziert. Produktionsinterne Zugänge und Daten waren nicht verfügbar. |
| 03 Positionierung | Startseite und Technologien verbinden CNC-Lohnfertigung aus Varel mit CAD/CAM, Robotik und step2calc. Gesellschaftsstatus weiterer Marken bleibt zu klären. |
| 04 Gestaltung | Heller, responsive Einstieg im Markenfarbsystem mit unverändertem Logo und gekennzeichneter technischer Illustration. Desktop, Tablet, Smartphone und Tastaturnavigation geprüft. Originalfertigungsbilder benötigen Rechtefreigabe. |
| 05 Informationsarchitektur | Fünf neue zweisprachige Übersichten, 60 kanonische Sitemap-URLs und 52 Routenregeln im lokalen Test. Eng verwandte Suchthemen nutzen etablierte Bestandspfade. |
| 06 Startseiten | H1, Leistungsübersicht, sechs Anfrageschritte, Maschinenpark, Branchen, Qualität und Fachwissen implementiert. Projektfotos und freigegebene Referenzen stehen aus. |
| 07 Leistungsseiten | Bestand überarbeitet und um technische Fragen für Fräsen, Drehen, Folgeprozesse und Kleinserien ergänzt. Belastbare numerische Leistungsdaten und technische Freigaben fehlen teilweise. |
| 08 Maschinenpark | 15 bestätigte Einträge und Verfahrensfilter in beiden Sprachen geprüft. Achs- und Größenfilter mit Testdaten geprüft. Veröffentlichte Werte erfordern bestätigte Ist-Konfigurationen. |
| 09 step2calc / Anfrage | Eigene Produktseite, E-Mail-Entwurf sowie optionaler Dienst für mehrere Bauteile mit STEP/PDF umgesetzt und lokal geprüft. Schnittstelle und produktive Dateiannahme bleiben offen. |
| 10 SEO | Titel, Beschreibungen, Hauptüberschriften, Canonicals, Sprachverweise, Social-Metadaten und Suchintentionen lokal geprüft. Ein vertiefter fachlicher Check der Bestandsseiten und Wirkungsmessung bleiben offen. |
| 11 GEO/AEO | HTML-Zugriff ohne JavaScript, klare Kernfakten, technische Fragen, FAQ und Quellenprüfung. Zitationen in Suchsystemen und GEO-Messung benötigen eine veröffentlichte Version. |
| 12 Crawler und Indexierung | Robots, Sitemap, 301 und echte 404 lokal geprüft. Suchcrawler-UA-Proben für die Live-Basis im Audit. Echtes Crawlerverhalten, Indexierung und CDN-Regeln bleiben offen. |
| 13 Schema.org | Einheitlicher Organisationsgraph mit WebSite, WebPage, CollectionPage, Service und sichtbaren Breadcrumbs. JSON-LD lokal geparst. Die bestätigte Adresse und zwei verifizierte Profile sind eingetragen. Die Hauptnummer wartet auf Freigabe. |
| 14 Internationalisierung | Parallele DE/EN-Ausgabe und Sprachwechsel lokal geprüft. Separate Live-English-Abnahme erfordert Hosting. |
| 15 Fachwissen | Zwölf zweisprachige Artikelentwürfe als interne Vorschau. Redaktionelle Fachfreigabe vor Veröffentlichung erforderlich. |
| 16 Daten und Pflege | Unternehmensdaten, Maschinen, Inhaltsübersichten und Artikel liegen in strukturierten Quellen. Lokaler Artikeleditor verfügbar. Rollenbasierte Verwaltung aller Datenarten und Medien bleibt offen. |
| 17 Performance, Sicherheit, Recht | Browser, Lighthouse, CSP-Paketprüfung und Uploaddienst lokal geprüft. Juristische Freigabe, Produktionsbetrieb, vollständige manuelle WCAG-Abnahme und Feldmessung stehen aus. |
| 18 Analytics | Internes HTML-Dashboard und Datenvertrag mit getrennten Web-, Such-, GEO- und Vertriebsdaten geprüft. Erhebung und Anschlüsse wurden nicht aktiviert. |
| 19 GitHub und Deployment | GitHub-Validierungsworkflow, lokale Releasepakete, Vorab-Sicherung und Rückfallplan vorhanden. GitHub-Lauf, Staging und Produktivwechsel bleiben offen. |
| 20 Abschlussprüfung | Automatisierte Repository-, HTTP-, Browser-, Sicherheits- und Dashboardprüfungen berichtet. Die Gesamtfreigabe setzt die offenen betrieblichen Schritte voraus. |
| 21 Arbeitsweise | Bestehende Architektur übernommen, Repositoriesicherung verifiziert, Umsetzung iterativ geprüft. Offene Nachweise und Freigaben sind dokumentiert. |

## Änderungen nach Dateibereich

- `tools/generate-home.js`, `tools/generate-platform.js`, `tools/generate-pages.js` sowie generierte HTML-Dateien im Projektstamm und unter `en/` für Startseite, Themenübersichten und Leistungsseiten.
- `data/machines.json`, `tools/generate-machine-content.js`, `js/machine-park.js` und `css/machine-park.css` für Bestand und Filter.
- `services/inquiry/`, `tools/quote-page.js`, `js/contact.js` sowie die Kontaktseiten und Prüfskripte für Anfrage und Upload.
- `tools/finalize-pages.js`, `data/redirects.json`, `tools/routes.js`, `robots.txt`, `sitemap.xml`, beide 404-Seiten und die nginx-Vorlage für Veröffentlichung und Crawl.
- `data/knowledge.json`, `tools/knowledge-editor.*` und `tools/build-growth-dashboard.js` für Redaktion und internes Reporting.
- `package.json`, `site.config.json`, `.github/workflows/validate.yml`, `tools/release.js` und die Testskripte für Betriebs- und Qualitätsprüfungen.

[Masterplan](MASTERPLAN.md) · [Testbericht](TEST_REPORT.md) · [Offene Punkte](OPEN_ITEMS.md) · [Deployment](DEPLOYMENT.md)
