# SEO-Audit

Prüfstand 6. Dezember 2026. Untersucht wurden das statische Website-Repository, die HTTP-Vorschau auf `127.0.0.1:4175` und ein isoliertes Releasepaket mit fiktiver Domain und synthetischen Freigabedaten.

## Technischer Befund

| Prüfpunkt | Ergebnis |
| --- | --- |
| Seitenumfang | 35 Seitenpaare mit insgesamt 70 Sprach-URLs. Produkt-, Themen- und Wissensseiten liefern ihre Inhalte als HTML. |
| Metadaten und Links | Alle 70 Sprachseiten im Speicherrendering geprüft. Titel und Beschreibungen sind eindeutig. Jede Seite hat eine H1. Interne Link- und Fragmentziele sowie die hreflang-Ziele sind auflösbar. |
| Sprachen und Canonicals | Das freigegebene Testpaket hat selbstreferenzierende Canonicals und wechselseitige Link-Alternativen für `de`, `en` und `x-default`. Die Sitemap führt dieselben kanonischen URLs und Sprachpaare. |
| Vorschau und Indexierung | Die lokale Vorschau sendet `X-Robots-Tag: noindex, nofollow`; der Vorschaubuild setzt zusätzlich die HTML-Direktive und `Disallow: /` in `robots.txt`. Die tatsächliche Domain, die Rechtstexte und weitere Freigaben sind Voraussetzung für den öffentlichen Build. |
| Freigegebenes Testpaket | Der Release-Test hat Sperren für fehlende Freigaben, alle Sitemap-Einträge und Canonicals, SEO-Metadaten, JSON-LD und CSP-Hashes geprüft. Die fiktive Domain wurde ausschließlich in der temporären Testkopie eingesetzt. |
| Open Graph | Individuelle Titel, Beschreibungen und Sprachmetadaten. Das freigegebene Testpaket ergänzt URL und absoluten Bildpfad mit Alternativtext. |
| Strukturierte Daten | `Organization`, `WebSite`, `SoftwareApplication`, `Article` und `BreadcrumbList` stehen entsprechend dem Seitentyp im JSON-LD. Für Preise, Bewertungen und autonome Angebote fehlen freigegebene Belege. |
| Suchintentionen | Produkt-, Prozess- und Wissensbegriffe sind konkreten Seiten zugeordnet. Lohnfertigung und Zerspanungsbetriebe teilen eine Lösungsseite. CAD- und ERP-Anbindung teilen die Schnittstellenseite. [Keyword-Mapping](KEYWORD_MAPPING.md) |

Die zweisprachigen URLs, Canonicals und Sitemap entsprechen der dokumentierten Struktur für lokalisierte Seiten. Die Schema.org-Auszeichnungen beschreiben Inhalt und Herausgeber. Eine gesonderte Rich-Result- oder Indexaufnahme hängt vom jeweiligen Suchdienst ab. [Google Search Essentials](https://developers.google.com/search/docs/essentials) · [Google zu lokalisierten Seiten](https://developers.google.com/search/docs/specialty/international/localized-versions) · [Schema.org](https://schema.org/)

## Lighthouse in der lokalen Vorschau

Lighthouse 13.5.0 mit Headless Chrome 158 unter Windows. Ein isolierter Browserlauf je Profil auf der deutschen Startseite `/`. Die Messwerte stammen aus der lokalen Laborumgebung.

| Profil | Performance | SEO | Barrierefreiheit | Best Practices | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobil | 99 | 66 | 100 | 100 | 2,0 s | 0 | 0 ms |
| Desktop | 100 | 66 | 100 | 100 | 0,4 s | 0 | 0 ms |

Der einzige fehlgeschlagene SEO-Prüfpunkt war `is-crawlable`. Er erfasste die beabsichtigte Sperre in HTML, HTTP und `robots.txt`. Die Performance-, LCP- und CLS-Ziele wurden im Vorschautest erreicht. INP erfordert Messdaten aus realen Interaktionen. Der automatisierte Barrierefreiheitswert ersetzt die Prüfung einzelner WCAG-Kriterien nicht. Lighthouse schätzte für ein responsiv skaliertes Hero-Bild auf Mobilgeräten rund 94 KiB weniger Transfer. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Lighthouse im synthetischen Releasepaket

Ein temporärer HTTP-Server auf `127.0.0.1` lieferte die HTML-Dateien, fiktiven HTTPS-Canonicals und die `robots.txt` aus dem Release-Testpaket aus. Das Paket stammt aus `tools/release-fixture.js` und `tools/build-site.js --production --package`. Der Lauf prüfte ausschließlich die Lighthouse-Kategorie SEO.

| Route | Profil | SEO |
| --- | --- | ---: |
| `/` | Mobil | 100 |
| `/en/` | Desktop | 100 |

Alle automatisiert bewerteten SEO-Prüfpunkte bestanden. `structured-data` bleibt in Lighthouse eine manuelle Prüfung. Der Release-Test hat die JSON-LD-Syntax, die Ausgabe der Organisation, den Eintrag `SoftwareApplication` und die zugehörigen CSP-Hashes geprüft. Reale Infrastruktur, HTTPS und Suchmaschinenzugriff sind erst am freigegebenen Host messbar.

## Nach Freigabe am Zielhost prüfen

- Status, Redirects, HTTPS, `robots.txt`, Sitemap, Canonicals, hreflang und strukturierte Daten am tatsächlichen Host abgleichen. Die Sitemap bei Google Search Console und Bing Webmaster Tools erst mit der bestätigten Domain einreichen. [Google zur Sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) · [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a)
- Lighthouse am Zielhost erneut messen und LCP, INP sowie CLS mit Felddaten ergänzen, sobald genügend reale Nutzung vorliegt.
