# GEO- und AEO-Audit

Prüfstand 6. Dezember 2026. Die Prüfung umfasst die öffentlich vorgesehenen HTML-Seiten, das lokale Vorschaumanagement und einen isolierten Release-Test. Sichtbarkeit und Zitierungen in ausgerollten Suchsystemen bleiben bis zur tatsächlichen Veröffentlichung ungeprüft.

## Auffindbarkeit und Fachantworten

| Themenfeld | Umsetzung |
| --- | --- |
| Inhalte direkt auslesbar | Die Produktbeschreibung, Prozessschritte, Funktionsgrenzen, die FAQ, die Rechenbeispiele und die Dokumentation liegen als serverseitig bereitgestelltes HTML vor. Gleiche fachliche Aussagen stehen in Deutsch und Englisch auf gegenseitig verlinkten Seiten. |
| Eindeutige Produktbeschreibung | Produkt- und Funktionsseiten erklären konkret den STEP-Import, die Geometrieanalyse, unterstützte Merkmale sowie die menschliche Prüfung der Kalkulationsvorschläge. Die nachgewiesenen Fähigkeiten sind als geprüfter Release Candidate gekennzeichnet. [Produktnachweise](PRODUCT_CAPABILITIES.md) |
| Nachvollziehbare Beispiele | Fachartikel legen Zahlenannahmen, Einheiten und Rechenwege offen. Die Produktoberfläche ist in ausgewählten Aufnahmen mit synthetischen STEP-Modellen als Entwicklungsstand gekennzeichnet. [Content-Plan](CONTENT_PLAN.md) |
| Quellen und Kontext | Zu technischen Fachfragen gibt es direkte Referenzen, etwa zum STEP-Dateiformat und den NIST-Testfällen. Inhaltliche Querverweise führen von Produktfragen zu Fachartikeln und von der Dokumentation zu den Grundlagen. |
| Strukturierte Daten | `Organization`, `WebSite`, `SoftwareApplication`, `Article` und `BreadcrumbList` unterstützen die Zuordnung von Marke, Seite und Inhalt. Produktfälle und Datentypen folgen dem sichtbaren Text. [Schema.org](https://schema.org/) |
| Öffentliche und geschützte Inhalte | Das Releasepaket enthält die öffentliche Website und statische Assets. Produktanwendung, CAD-Dateiannahme, Projekt- und Lizenzdaten gehören zur separaten Anwendung. [API-Integration](API_INTEGRATION.md) |

Die offiziellen Hinweise von Google stellen hilfreiche, nachvollziehbare Inhalte und technisch zugängliche Seiten in den Mittelpunkt. Bing beschreibt Sitemaps und aktuelle Inhalte als Signale für die Entdeckung. Die Seite beantwortet Fachfragen im sichtbaren HTML und verwendet für die Auffindbarkeit die üblichen Such- und Crawling-Signale. [Google zu generativer Suche](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Bing zu Sitemaps und KI-Suche](https://blogs.bing.com/webmaster/2025/7/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search/)

## Crawler und Freigabezustand

- In der Vorschau sperrt `robots.txt` alle Crawler. Das freigegebene Testpaket erlaubt die öffentliche Website über die allgemeine Gruppe und ausdrücklich über `OAI-SearchBot`. Der automatisierte Release-Test prüft diese Ausgabe.
- `OAI-SearchBot` ist der Suchcrawler. OpenAI dokumentiert `GPTBot` als separat steuerbaren Crawler. Sobald die Domain freigegeben ist, die tatsächlichen HTTP-Antworten und gegebenenfalls CDN-Regeln gegen die offiziellen Crawlerangaben prüfen. [OpenAI-Crawler](https://developers.openai.com/api/docs/bots)
- Nach der Veröffentlichung lässt sich prüfen, welche URLs für konkrete Fachfragen erreichbar, indexiert oder zitiert sind. Bing weist Zitationsmetriken separat aus. Ein synthetischer Test des Releasepakets misst weder Auffindbarkeit noch Zitate am späteren Zielhost. [Bing AI Performance](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/)
