# GEO- und AEO-Audit

## Antwortqualität

Der Wissensbereich umfasst 14 zweisprachige Artikel. Jede Seite beginnt mit einer direkt auf das Thema bezogenen Antwort. Eigenständige Abschnitte vertiefen Funktionsweise, ein fiktives Betriebsszenario und konkrete Prüfschritte. Verwandte Artikel bieten zusätzliche Erklärung, etwa zur Verbindung zwischen Agentenwerkzeugen, Zugriffen und Freigabe. Die Begriffe und Beispiele können zusammen mit der Seite zitiert werden.

| Prüffrage | Redaktionelle Umsetzung |
| --- | --- |
| Was sind KI-Mitarbeiter? | Definition als Softwareassistenz anhand einer Anfrage für Drehteile, inklusive überprüfbarer Rollenbeschreibung und Übergabe |
| Wie arbeiten mehrere Agenten zusammen? | Beispiel aus Vertrieb und Arbeitsvorbereitung mit Vorgangsreferenz, Quellen und offenen Punkten pro Übergabe |
| Wie funktioniert RAG mit Unternehmenswissen? | Beispiel zu zwei Revisionsständen mit Freigabestatus, berechtigtem Abruf und Weiterleitung bei fehlender Quelle |
| Wie lassen sich Agenten sicher einsetzen? | Berechtigungsprüfung, Freigaben und nachvollziehbare Übergabe mit Beispiel zu gemeldeten Zahlungsdaten |
| Welche Funktionen sind in WERK-CORE belegt? | Produktseiten und Funktionsmatrix erläutern interne Verfügbarkeit, Bedingungen und den Weg zur Demo |

Technische Sekundärfragen erhalten direkte Bezüge auf die jeweilige Primärquelle. Die RAG-Forschungsarbeit erklärt den grundlegenden Ansatz. Die MCP-Spezifikation dokumentiert Rollen und Protokollfunktionen. NIST beschreibt Risiken generativer KI und Ansätze zu deren Bewertung. [RAG-Forschungsarbeit](https://arxiv.org/abs/2005.11401), [MCP-Spezifikation](https://modelcontextprotocol.io/specification/latest), [NIST AI 600-1](https://doi.org/10.6028/NIST.AI.600-1)

## Technische Auffindbarkeit

- Der Hauptinhalt, die Sprachvarianten und die Navigation gehören in das ausgelieferte HTML. Öffentliche Inhalte nutzen kanonische URLs und reguläre Suchmaschinen-Sitemaps. Google empfiehlt dafür seine allgemeinen SEO-Grundlagen und fachlich eigenständige Inhalte. [Google-Leitfaden zu generativer Suche](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- Die öffentliche Website erlaubt OAI-SearchBot im indexierbaren Produktionspaket. OpenAI dokumentiert separate Einstellungen für Suchindex und mögliche Trainingsnutzung. Auf dem Zielhost gelten zusätzlich die Regeln von Proxy und Firewall. [OpenAI-Crawler-Übersicht](https://developers.openai.com/api/docs/bots)
- Bing empfiehlt für klassische und generative Suche stabile URLs, kanonische Sitemap-Einträge und eindeutig formulierte Kernaussagen. Nach Freigabe können die zugänglichen Bing-Webmaster-Auswertungen für Sichtbarkeit und Quellenzitate herangezogen werden. [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/bing-webmaster-guidelines-30fba23a), [Bing AI Performance](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/)
- Die Inhalte und technischen Metadaten beschreiben Seiten und Entitäten. Die Redaktion verzichtet auf versteckte Aufforderungen zur Bevorzugung der Marke. Google dokumentiert ausdrücklich, dass `llms.txt` für seine generative Suche keine Voraussetzung ist. [Google-Leitfaden zu generativer Suche](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

## Status der Abnahme

Die Prüfung umfasst die redaktionellen Quellen, Sprache und Antwortstruktur sowie die technischen Voraussetzungen im Website-Build. Sichtbarkeit, Zitate und Suchpositionen sind erst nach Veröffentlichung und einer erneuten Prüfung auf der Produktionsdomain messbar. Die Trennung von App und Website erfordert eine eigenständige Crawl-Konfiguration auf dem Anwendungshost. Details stehen im [SEO-Audit](SEO_AUDIT.md).
