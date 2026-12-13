# SEO-Audit

Stand 13. Dezember 2026. Geprüft wurden Vorschau, isolierte Testfälle für Freigaben und der tatsächliche lokale Netlify-Produktionsbuild mit der kanonischen Hauptadresse `https://step2industries.de`. [Prüfergebnisse](TEST_REPORT.md)

| Prüfpunkt | Ergebnis |
| --- | --- |
| Maschinell lesbare Seiten | 32 DE- und 32 EN-Routen werden als statisches HTML gerendert. Jede geprüfte Route hat ein `html[lang]`, eine H1 und einen serverseitig verfügbaren Hauptinhalt. |
| B2B-AGB | `/agb/` und `/en/terms-and-conditions/` bleiben mit `noindex, follow` außerhalb der produktiven Sitemap. Die PDFs unter `/legal/terms/` erhalten `X-Robots-Tag: noindex`. |
| Titel und Beschreibung | Titel und Meta-Descriptions sind innerhalb beider Sprachfassungen pro Route individuell. Bei Firmenprofilen identifiziert die Markenschreibweise die jeweilige Seite. |
| Sprachversionen | Gegenseitige `hreflang`-Links für `de` und `en` im Test-Render geprüft. `x-default` verweist auf das jeweilige deutsche Gegenstück. Die sichtbare Sprachwahl führt auch in der lokalen Vorschau zur korrespondierenden Seite. |
| Canonical und Open Graph | Selbstreferenzierende absolute Canonicals im Produktionsrender. Open Graph umfasst Titel, Beschreibung, Websitebezeichnung und Locale. Mit bestätigtem Origin kommen absolute Seiten- und Bild-URLs hinzu. |
| Navigation und Breadcrumbs | Layout und Unterseiten liefern direkte HTML-Links und sichtbare Breadcrumbs. Dieselben Routen bilden die BreadcrumbList im Produktionsgraphen. |
| Strukturierte Daten | JSON-LD mit `WebSite`, `WebPage`, `AboutPage`, `CollectionPage`, `ContactPage` und `BreadcrumbList`. Die bestätigte Betreiberin erscheint als `Organization`. Die Startseite und die Übersicht führen die sieben Profile in einer `ItemList`. Die Detailseiten verwenden die passenden Entitätstypen. [GEO-Audit](GEO_AUDIT.md) |
| Sitemap und robots.txt | Der Produktionsbuild generiert aus demselben Routenkatalog die XML-Sitemap mit Sprachalternativen und den Sitemap-Verweis in `robots.txt`. Die Produktionsregeln erlauben allgemein das Crawling und erlauben `OAI-SearchBot` explizit. |
| Indexierung der Vorschau | Die lokale Ausgabe enthält `noindex, nofollow` als Meta-Angabe und in den vorgesehenen Antwort-Headern. `robots.txt` sperrt die lokale Vorschau. Die Vorschau-Sitemap hat keine URLs. |
| Externe Links | Die sieben Website-Ziele je Sprache sind gegen die [Registry](../STEP2_GROUP_REGISTRY.json) geprüft. HTTP- und Domainprüfungen stehen im [Integrationsbericht](../STEP2_GROUP_INTEGRATION_REPORT.md). |

Die lokale Vorschau trägt aus Absicht keine produktiven Canonicals. Bei einem im Internet erreichbaren Staging ist Zugriffsschutz am Host erforderlich, damit auch die Vorschau selbst geschützt bleibt. Eine Sperre in `robots.txt` hindert Suchmaschinen daran, eine auf der Seite gesetzte `noindex`-Anweisung zu sehen. [Google Search Essentials](https://developers.google.com/search/docs/essentials) · [Google zu Noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing) · [Lokalisierte Seiten](https://developers.google.com/search/docs/specialty/international/localized-versions) · [Schema.org](https://schema.org/)

## Prüfung am Produktionshost

1. Nach Freigabe den Produktionsbuild erzeugen und HTTPS, kanonischen Host, HTTP-Statuscodes der Richtungswechsel, 301-Weiterleitungen der bisherigen Rechts-URLs und echte 404-Antworten prüfen.
2. Robots-Header, `robots.txt`, Sitemap, Canonicals und Hreflang auf dem tatsächlichen Host abgleichen. Je Sprache Startseite, Unternehmensprofil, Rechtsseite und Kontakt in Google Search Console und Bing Webmaster Tools prüfen. Die Sitemap bei beiden Diensten einreichen.
3. Produktive Beispielseiten mit dem Schema.org-Validator und Google-Rich-Results-Test kontrollieren. Strukturierte Aussagen mit dem sichtbaren Inhalt und den Freigaben abgleichen.
4. Lighthouse für mobile und Desktop-Ansichten am Produktionshost wiederholen. Die Ziele für LCP, INP und CLS sind Feldmetriken. Nach ausreichendem Traffic und verfügbaren Daten den 75. Perzentilwert auswerten. Lokale Ergebnisse stehen im Testbericht. [Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Testbericht](TEST_REPORT.md)

[Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a) · [Bing zu Sitemaps und Erreichbarkeit](https://blogs.bing.com/webmaster/2025/7/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search/)
