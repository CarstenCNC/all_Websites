# Testbericht

Prüfstand 6. Dezember 2026 unter Windows. Geprüft wurden der lokale Vorschaubuild und ein temporäres Paket mit synthetischen Testfreigaben.

| Prüfung | Ergebnis |
| --- | --- |
| `npm test` | 70 Sprach-URLs. Eindeutige Titel und Beschreibungen, je eine H1, gültige lokale Ziele, korrespondierende Sprachlinks, Build-Synchronität und isolierte Release-Prüfungen bestanden. |
| Routen-Erreichbarkeit | Von der Startseite sind alle 70 Sprachrouten über interne Links erreichbar. |
| `npm run test:browser` | Chrome 158.0.8127.108 mit Playwright 1.63.0. Alle 70 Routen antworteten mit HTTP 200. Der Browser prüfte Desktop, mobile Navigation, Sprachwechsel, Sprunglink, Beispielansicht und bedienbare Navigation bei deaktiviertem JavaScript. |
| `npm run test:configured-browser` | Dieselben Browserprüfungen im isolierten Freigabedatensatz. Pflichtfelder, E-Mail-Validierung, lokaler E-Mail-Entwurf und übersetzte Rechtstexte bestanden. Der Test fing den Entwurf vor dem Aufruf eines E-Mail-Programms ab. |
| Rechner | DE/EN-Rechnung mit Standardwerten und Dezimalwerten, 0 Kosten, Validierung von 0 oder fehlenden Stunden, Ablehnung negativer Kosten, Rücksetzen veralteter Ergebnisse und lokalisierte Ausgabe geprüft. |
| Layout | Startseite bei 1440 × 950 und 390 × 844 visuell geprüft. Den Überlauf der Prozessübersicht bei 320 Pixeln mit einspaltigem Raster behoben. Anschließende Browserprüfung bei 320, 390, 768, 1024 und 1440 Pixeln bestanden. |
| Auslieferung | Freigegebener Testbuild prüfte Canonicals, hreflang, Sitemap, Crawlerdirektiven, JSON-LD-CSP-Hashes und Dateiauswahl. Loopback-Server prüfte Header, private Pfade, Dateitypen und Altpfad-Redirects. |
| `npm run validate:production` | Mit den aktuellen Daten erwartungsgemäß blockiert. Der vollständige synthetische Datensatz bestand die Validierung. [Offene Punkte](OPEN_ITEMS.md) |
| `npm run package:staging` | Alle 70 Sprachseiten im separaten Webroot geprüft. Kontakt deaktiviert, leere Sitemap und Schutzheader erzeugt. Der Test mit freigegebener Konfiguration bestätigte unveränderte Produktionsausgaben. |
| Netlify-Staging | Neutraler Test-Draft und Website-Draft lieferten für anonyme Aufrufe HTTP 401. Im Website-Draft wurden zusätzlich deutsche und englische Startseite mit Team-Login geöffnet. Die veröffentlichte Netlify-Startseite war weiterhin per HTTP 200 erreichbar und hatte denselben SHA-256-Wert. |
| TLS am bestehenden Host | `step2calc.de` und `www.step2calc.de` lieferten per HTTPS HTTP 200. Das Let's-Encrypt-Zertifikat enthält beide Namen und ist bis 6. März 2027 gültig. |
| Netlify-Build vor der Produktivschaltung | Die CLI baute offline einen isolierten Produktionsstand mit synthetischen Freigaben, führte `npm test` aus und verwendete ausschließlich `dist`. Der Produktionskontext blockierte fehlende Freigaben. Der Preview-Kontext erzeugte den separaten Webroot mit `noindex`. |

## Lighthouse

Lighthouse 13.5.0, Laborlauf auf der deutschen Vorschau-Startseite.

| Profil | Performance | Barrierefreiheit | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: |
| Mobil | 99 | 100 | 2,0 s | 0 | 0 ms |
| Desktop | 100 | 100 | 0,45 s | 0 | 0 ms |

Der SEO-Lauf ergab 66 mit absichtlicher Indexierungssperre in der Vorschau und 100 für beide Startseiten des synthetisch freigegebenen Pakets. Details stehen im [SEO-Audit](SEO_AUDIT.md).

Laborlauf und Browserprüfung liefern keine INP-Felddaten. Eine vollständige manuelle WCAG-2.2-AA-Abnahme über mehrere Browser und Assistenztechniken sowie die Prüfung des realen HTTPS-Hosts stehen aus. Die Automatik prüft den statischen Auftritt. Die dokumentierte fachliche Anwendungsabnahme stammt aus dem separaten Produktcheckout. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Produktumfang](PRODUCT_CAPABILITIES.md)
