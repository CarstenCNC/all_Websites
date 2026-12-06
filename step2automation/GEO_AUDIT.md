# GEO- und AEO-Audit

Offizielle Dokumentation geprüft am 6. Dezember 2026. Der Audit bewertet technische Auffindbarkeit und redaktionelle Nachvollziehbarkeit. Live-Sichtbarkeit und Quellenzitate sind nach öffentlicher Freigabe zu beobachten.

## Geprüfte Crawler- und Inhaltskonfiguration

- Das Staging-Paket enthält 78 zweisprachig verknüpfte Inhaltsseiten mit ausgeliefertem HTML und parsebarem JSON-LD. `robots.txt` sperrt alle Crawler. Das Paket enthält zusätzlich `noindex, nofollow` und eine leere Sitemap. [SEO-Audit](SEO_AUDIT.md)
- Im simulierten Produktionsbuild gilt für `Googlebot`, `Bingbot`, `OAI-SearchBot` und `PerplexityBot` nur die Crawl-Sperre für `/api/`. Die Sitemap verweist auf 68 kanonische Indexziele. Die Regeln des freigegebenen Hosts und seiner Schutzschicht müssen bei der Produktionsabnahme anhand von HTTP-Antworten bestätigt werden. [Build-Logik](tools/build-site.js)
- Eine separate Robots-Gruppe sperrt im simulierten Produktionsbuild `GPTBot`, `Google-Extended` und `ClaudeBot`. Bei `Google-Extended` betrifft die Regel auch bestimmte Grounding-Funktionen außerhalb der Google-Suche. [Build-Logik](tools/build-site.js), [Google-Extended](https://developers.google.com/crawling/docs/google-extended), [OpenAI-Crawler-Dokumentation](https://developers.openai.com/api/docs/bots)
- Die ausgelieferten Artikel und Technikseiten verlinken auf externe Fachquellen als direkte HTML-Links. Die Website nennt Hersteller im fachlichen Kontext. Die Technologiepartner- und Referenzseiten sind im Produktionsprofil `noindex`, solange dafür keine eigenen freigegebenen Nachweise vorliegen. [SEO-Audit](SEO_AUDIT.md), [Redaktionsplan](CONTENT_PLAN.md)

## Offizielle Richtlinien und Konsequenzen

| System | Richtlinie | Konsequenz für step2automation |
| --- | --- | --- |
| Google Search, AI Overviews und AI Mode | Hilfreiche, eigenständige Inhalte und solide Indexierung bilden die Grundlage. Spezielle KI-Dateien und besondere Schema-Typen sind für diese Suchfunktionen nicht erforderlich. | Maschinenanforderungen, Projektabläufe, Schnittstellen und Wirtschaftlichkeit anhand konkreter Fragen erklären. Aussagen über eigene Erfahrung mit freigegebenen Projektdaten belegen. [Google-Leitfaden](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) |
| ChatGPT Search | OAI-SearchBot dient der Suche. GPTBot dient der Erfassung von Inhalten, die für Modelltraining verwendet werden können. Ein nutzerinitiierter Abruf durch ChatGPT-User ist hiervon zu unterscheiden. | Auf dem freigegebenen Host OAI-SearchBot zulassen und beim Hosting oder WAF die Erreichbarkeit aus veröffentlichten Adressbereichen prüfen. GPTBot über eine eigene Regel behandeln. [OpenAI-Crawler-Dokumentation](https://developers.openai.com/api/docs/bots) |
| Bing und Microsoft Copilot | Crawlbare Links, eindeutige URLs und verlässliche Inhalte unterstützen Auffindbarkeit und Quellenbezug. Robots-Regeln, `noindex` und Snippet-Anweisungen haben unterschiedliche Wirkungen. | Zugängliche, kanonische DE- und EN-Inhalte und eine korrekte Sitemap ausliefern. Status und Indexierung nach Freigabe in Bing Webmaster Tools prüfen. [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a?trk=public_post_comment-text) |
| Gemini und Google-Produktnutzung | Googlebot steuert normale Suche. Die Produktkennung `Google-Extended` steuert bestimmte Nutzungen für Gemini-Modelle und Grounding außerhalb der Google-Suche. Für generative Funktionen innerhalb der Google-Suche dokumentiert Google eine separate Einstellung in Search Console. | Sichtbarkeit und Inhaltsnutzung getrennt prüfen. Eine Sperre von `Google-Extended` kann neben Training auch die Verwendung für bestimmte Gemini-Grounding-Funktionen betreffen. [Google-Extended](https://developers.google.com/crawling/docs/google-extended) |
| Perplexity | Perplexity beschreibt einen automatischen Suchcrawler und einen Agenten für nutzerveranlasste Abrufe. | Die öffentliche Suchoberfläche für `PerplexityBot` erreichbar halten und Zugriff aus den veröffentlichten Adressbereichen am Hosting kontrollieren. [Perplexity Crawler](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) |

## Redaktionelle Prüfpunkte

- Jede Seite beantwortet die eigene Hauptfrage früh. Fachbegriffe wie Maschinenbeschickung, Nutzlast, Greifer, Maschinen-Handshake und Bildverarbeitung werden anhand des Anwendungsfalls erklärt.
- Planungsbeispiele werden erkennbar als Beispiele beschrieben. Für Referenzen sind je Funktion der belegte Projektstand, eine verantwortliche Freigabe und die Nutzungsrechte an Medien zu erfassen.
- Unternehmensdaten, Einsatzgebiete, Leistungszusagen, Partnerschaften und Zertifizierungen erhalten belastbare Nachweise. Strukturierte Daten übernehmen dieselben sichtbaren Angaben.
- Fachdokumente verlinken auf relevante Anwendungen und auf die inhaltlich passende Sprachversion. Aussagekräftige Überschriften, Tabellen und Listen erleichtern die Nutzung im Browser und die Auswertung als HTML.
- Veröffentlichte URLs werden auf Synonyme und Duplikate geprüft. Das Ziel ist jeweils eine eigene Nutzerfrage mit entsprechendem Informationswert.

## Messung nach Freigabe

1. Produktionsantworten einschließlich robots.txt, Canonical, hreflang, Sitemap, Seitentext, WAF und Snippet-Direktiven prüfen.
2. Crawl- und Indexberichte für die verifizierte Domain in Google Search Console und Bing Webmaster Tools beobachten. Crawler im Hosting anhand der jeweiligen offiziellen Verfahren verifizieren.
3. Fachlich repräsentative deutsche und englische Fragen mit Zeitstempel erfassen. Quellenlinks, verlinkte Zielseiten und technische Richtigkeit der Wiedergabe prüfen. Such- und Antwortsysteme können Ergebnisse je nach Zeitpunkt, Standort und Produkt variieren.
4. Inhaltsbelege und technische Auslieferung korrigieren, wenn Antworten veraltete Fakten oder falsche Zielseiten zitieren. Erste Messwerte mit der Ausgangslage dokumentieren.
