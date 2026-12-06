# SEO-Audit

## Öffentlicher Ausgangsstand am 6. Dezember 2026

- Die öffentliche Startseite antwortete mit HTTP 200 und einem Canonical auf `https://www.werk-core.de`. Ihr HTML enthielt keine `hreflang`-Verweise. [Öffentliche Startseite](https://www.werk-core.de/)
- Die öffentliche `robots.txt` erlaubte den Zugriff und verwies auf die Sitemap. Deren einziger Eintrag war die Startseite. [Robots-Datei](https://www.werk-core.de/robots.txt), [Sitemap](https://www.werk-core.de/sitemap.xml)
- Der separate Anwendungshost lieferte unter `/robots.txt` die SPA-Startdatei mit HTTP 200 und `Content-Type: text/html`. Die Antwort von `/app` enthielt beim Abruf weder ein `robots`-Meta-Tag noch `X-Robots-Tag`. Dieser Befund betrifft die Crawl-Steuerung des App-Hosts. Die Zugriffskontrolle auf Anwendungsdaten ist hiervon unabhängig. [Robots-Pfad der App](https://www.app.werk-core.de/robots.txt), [Anwendung](https://www.app.werk-core.de/app)

## Prüfmatrix für die eigenständige Website

| Prüfpunkt | Erwartetes Ergebnis für den Release |
| --- | --- |
| HTML und Navigation | Eindeutige sichtbare H1, semantische Bereiche und funktionierende interne Links im HTML; Wissensartikel ohne JavaScript vollständig lesbar |
| Metadaten | Eigene Titel und Beschreibungen pro Sprache und Seite, selbstreferenzierende Canonicals, lokale Open-Graph-Daten |
| Lokalisierung | `html[lang]`, gegenseitig passende `hreflang`-Paare für Deutsch und Englisch, `x-default` auf der deutschen Seite; Sprachumschalter auf dasselbe Thema |
| XML-Sitemap und robots.txt | Kanonische, indexierbare öffentliche URLs im Produktionspaket und offene öffentliche Pfade für Googlebot, Bingbot und OAI-SearchBot |
| Strukturierte Daten | Organisation und Website aus gemeinsamen Daten, geeignete Seiten- und Artikeltypen, Breadcrumbs aus tatsächlichen Pfaden. Angaben und Produktaussagen stimmen mit dem sichtbaren Inhalt überein |
| Übergang zur Anwendung | Expliziter Link auf den eigenen App-Host; die Marketing-Sitemap enthält ausschließlich URLs des Website-Hosts |
| Fehler und Altlinks | Echte HTTP-404-Antwort für unbekannte Seiten, bewusst konfigurierte permanente Weiterleitungen für belegte alte Pfade |
| Darstellung | Sinnvolle Bildbeschreibungen, Inhaltsreihenfolge und sichtbarer Tastaturfokus. Laborwerte und Prüfgrenzen stehen im `TEST_REPORT.md` |

Die statisch ausgelieferten Pfade richten sich nach der [Keyword-Matrix](KEYWORD_MAPPING.md). Quellen und Supporttexte können pro Sprache aktualisiert werden. Produktstatus unterliegt der fachlichen Prüfung gemäß [Produktumfang](PRODUCT_CAPABILITIES.md).

Eine separate Prüfung des HTML-Renderers hat über 84 Sprachrouten eindeutige Canonicals, genau eine H1 pro Seite, passende `hreflang`-Ziele, gültiges JSON-LD und auflösbare interne Links bestätigt. Bei den Fachartikeln mit Quellen wurde auch ihre Ausgabe im HTML geprüft. Die Abnahme des Hostings und der Indexierbarkeit auf der Produktionsdomain steht weiterhin aus.

## Prüfung nach dem Umzug

1. Produktionsartefakt und Statuscodes auf Zielhost und Hauptvarianten des Hostnamens kontrollieren. Zugriffsregeln für Staging getrennt setzen und prüfen. Wenn eine Testinstanz zugänglich sein muss, `noindex` tatsächlich ausliefern und gegebenenfalls Zugriff auf einen Abnahmekreis beschränken.
2. Sitemaps in Google Search Console und Bing Webmaster Tools verifizieren. Öffentliche Pfade und Fehlerseite einschließlich Weiterleitungen über die jeweiligen URL-Prüfungen kontrollieren.
3. Für die App Zugangskontrolle und Crawling gemeinsam mit dem Betreiber prüfen. Wenn eine bereits gelistete App-URL entfernt werden soll, muss ein für Crawler lesbares `noindex` vor einer eventuellen Sperrung des Crawls auslieferbar sein. Vertrauliche Inhalte bleiben hinter Authentifizierung. [Google zu `noindex`](https://developers.google.com/search/docs/crawling-indexing/block-indexing)
4. Die ausgelieferte Seite mit repräsentativen Such- und Artikelpfaden auf HTML, Canonicals, strukturierte Daten und Weiterleitungen prüfen. Leistungs- und Nutzungswerte anschließend für die echte Produktionsdomain erfassen, sofern Felddaten vorliegen.

## Geprüfte Richtlinien

- Google betont nutzerorientierte Inhalte, beschreibende Überschriften und crawlbare Links. Lokalisierte Dateien sollten ihre eigenen Sprachvarianten gegenseitig ausweisen. [Search Essentials](https://developers.google.com/search/docs/essentials), [Sprachvarianten](https://developers.google.com/search/docs/specialty/international/localized-versions)
- Microsoft empfiehlt crawlbare interne Links, kanonische Sitemap-Einträge, beschreibendes HTML und inhaltlich passende strukturierte Daten. Die Richtlinien gelten für Auffindbarkeit in der klassischen und generativen Suche. [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/bing-webmaster-guidelines-30fba23a), [Bing zu Sitemaps](https://blogs.bing.com/webmaster/2025/7/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search/)
- Schema.org liefert Vokabular und Prüfmöglichkeiten. Für die Website sind unter anderem WebSite, Organization, Article und BreadcrumbList relevant. Welche Darstellung ein Suchdienst auswählt, hängt von seinen eigenen Voraussetzungen ab. [Schema.org](https://schema.org/), [Validator](https://validator.schema.org/)
- Die W3C-Empfehlung WCAG 2.2 enthält Anforderungen an Titel, Überschriften, Linkzweck, sichtbaren Fokus sowie Mindestgröße von Zielen. Die Website-Prüfung deckt ihre eigenen Pfade bis zum App-Link ab. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
