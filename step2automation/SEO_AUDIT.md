# SEO-Audit

Stand 13. Dezember 2026. Das Produktionspaket verwendet die bestätigte Hauptadresse [www.step2automation.de](https://www.step2automation.de/). Die [Projektkonfiguration](site.config.json) aktiviert Canonicals, Sprachalternativen und die Sitemap mit 68 indexierbaren Seiten. [Build- und Freigabelogik](tools/build-site.js)

## Netzwerk und Betreiberin

Das JSON-LD-Modell verwendet `Brand` für step2automation und `Organization` für die Betreiberin step2part GmbH. Die Website referenziert die Herausgeberin über `https://www.step2part.de/#organization`. Auf Leistungsseiten verweisen `Service`-Einträge auf Marke und Anbieterin. Die [Gruppenregistrierung](../STEP2_GROUP_REGISTRY.json) liefert die sprachspezifischen Verweise auf die übrigen Websites.

## Prüfergebnisse des Builds vom 6. Dezember 2026

| Prüfung | Ergebnis |
| --- | --- |
| Statische Seitenausgabe | 39 deutsche und 39 englische Inhaltsseiten sowie sieben Aliasdateien im lokalen `dist-staging`. Alle 78 Inhaltsseiten haben jeweils einen eigenen Titel, eine eigene Meta-Description und genau eine H1. |
| Links und Sprachwechsel | Interne `href`- und `src`-Ziele der 78 Inhaltsseiten sind im Paket vorhanden. Jede Inhaltsseite verweist auf die zugehörige Sprachfassung. Die zwölf externen URLs lieferten per HTTPS-GET HTTP 200. Beckhoff und EtherCAT lieferten mit Standard-curl zunächst HTTP 403 und mit Browser-User-Agent HTTP 200. Bei der DGUV gelang nach einem vorübergehenden TLS-Verbindungsabbruch der direkte GET erneut. |
| Staging | Alle Inhaltsseiten enthalten `noindex, nofollow`. Die mitgelieferten Hosting-Header ergänzen `X-Robots-Tag`. `robots.txt` sperrt Crawler und die XML-Sitemap enthält keine URLs. Canonical-Angaben mit Produktionsdomain bleiben im Paket aus. |
| Simulierte Freigabe | Ein isolierter Renderer-Aufruf mit synthetischer Freigabekonfiguration erzeugte für alle 78 Seiten absolute Canonicals, `hreflang` für `de`, `en` und `x-default` sowie URL-basierte Open-Graph-Daten. 68 Seiten erscheinen in der Sitemap. Referenzen, Technologiepartner, Karriere, Impressum und Datenschutz bleiben in beiden Sprachfassungen außerhalb der Sitemap. |
| JSON-LD | Für alle Staging- und simulierten Produktionsseiten erfolgreich geparst. Staging liefert `WebPage` beziehungsweise `Article`. Simulierte Produktionsdaten ergänzen `Organization`, bei ausgewiesenen Leistungen `Service` und auf Unterseiten `BreadcrumbList`. Externe Rich-Result-Validierung am veröffentlichten Host ist offen. |
| Alte Adressen und Fehlerseiten | Sieben permanente Weiterleitungen werden lokal als HTTP 308 geprüft. Der Build erzeugt 301-Regeln für Apache und Cloudflare Pages sowie HTML-Fallbacks. Ein nginx-Ausschnitt ist exportierbar. Fehlende Seiten liefern lokal HTTP 404. Die Prüfung am tatsächlichen Host steht aus. |

Quellenumfang der externen Prüfung. [step2part](https://step2part.de/), [step2elox](https://step2elox.de/), [WERK-CORE](https://www.werk-core.de/), [KUKA](https://www.kuka.com/en-us/applications/handling-automation/machine-tending-automation), [Beckhoff](https://www.beckhoff.com/en-en/products/automation/), [Keyence](https://www.keyence.de/products/vision/vision-sys/), [OPC Foundation](https://reference.opcfoundation.org/specs/OPC-10000-1/4/), [EtherCAT Technology Group](https://www.ethercat.org/en/technology.html), [DGUV](https://www.dguv.de/fb-holzundmetall/sg/sg_maf/robotik/faq/index.jsp), [EU-Maschinenverordnung](https://eur-lex.europa.eu/eli/reg/2023/1230), [Bildquelle](https://commons.wikimedia.org/wiki/File:EGU-Metall_CNC-Fr%C3%A4sen_mit_Roboterautomatisierung.jpg), [Bildlizenz](https://creativecommons.org/licenses/by-sa/3.0/).

## Kriterien für die technische Abnahme

| Bereich | Prüfkriterium |
| --- | --- |
| Status und Rendering | Jede vorgesehene öffentlich indexierbare URL liefert HTTP 200 und enthält Titel, Überschrift, Haupttext und wichtige Links im ausgelieferten HTML. Gelöschte oder ungültige URLs liefern HTTP 404. Alte Adressen mit dauerhaftem Ziel führen per Redirect zur kanonischen URL. |
| Metadaten | Jede indexierbare Seite erhält einen lokalisierten und individuellen Titel, eine Beschreibung, eine absolute selbstreferenzielle Canonical-URL und passende Open-Graph-Daten. |
| Sprachversionen | Gegenseitige `hreflang`-Angaben für Deutsch und Englisch verwenden absolute produktive URLs. Jede Version führt sich selbst auf und verlinkt auf die inhaltlich entsprechende Fassung. Sprachwechsel und Breadcrumbs bleiben per regulären Links crawlbar. |
| Sitemap | Die Sitemap enthält genau die öffentlichen kanonischen Indexziele. Weiterleitungen, mit `noindex` gekennzeichnete Seiten und interne Endpunkte bleiben außerhalb. `lastmod` setzt eine belastbare Änderungsquelle voraus. |
| Robots und Staging | Produktionsregeln erlauben Googlebot, Bingbot und OAI-SearchBot den Zugriff auf öffentlich vorgesehene Inhalte und erforderliche Ressourcen. Vertrauliches Staging erhält Zugriffsschutz. Crawler können `noindex` auf einer per `robots.txt` gesperrten URL nicht lesen. [Google-Dokumentation zu Robots-Metadaten](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag) |
| Strukturierte Daten | JSON-LD lässt sich vollständig parsen. Typen, Eigenschaften und Verknüpfungen spiegeln sichtbare Inhalte und bestätigte Fakten. `WebSite`, `WebPage`, `BreadcrumbList`, `Article` und gegebenenfalls `Organization` oder `Service` werden entsprechend der Seitenfunktion verwendet. |
| Informationsarchitektur | Synonyme mit gleicher Suchintention führen zu einem gemeinsamen Inhalt. Regionalbegriffe, Technologien und Leistungsbezeichnungen setzen einen belegbaren Bezug voraus. Technische Beiträge beantworten konkrete Planungsfragen und sind vom passenden Leistungsbereich erreichbar. |
| Messung | Labortests protokollieren Prüfdatum, URL, Version, Testprofil und Ergebnisse. Nach dem Start die tatsächliche Indexierung über Google Search Console und Bing Webmaster Tools sowie Core Web Vitals aus Felddaten prüfen, sobald diese verfügbar sind. |

## Richtlinienprüfung

- Google Search Essentials empfehlen hilfreiche Inhalte, nachvollziehbare Formulierungen in Titeln und Hauptüberschriften, crawlbare Links und passende Metadaten. Suchanfragen dienen als Orientierung für die Themenstruktur. [Google Search Essentials](https://developers.google.com/search/docs/essentials)
- Jede Sprachfassung verwendet eine separate URL. Google dokumentiert wechselseitige Sprachverweise, absolute URLs und konsistente Canonical-Signale. [Lokalisierte Fassungen](https://developers.google.com/search/docs/specialty/international/localized-versions), [Canonical-URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- Bing dokumentiert auffindbare Links, kanonische Sitemap-URLs, erreichbare Inhalte und konsistente Weiterleitungen als Grundlage für Search und Copilot. IndexNow kann mit dem finalen, verifizierten Hosting eingerichtet werden. [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a?trk=public_post_comment-text)
- Strukturierte Daten folgen dem Schema.org-Vokabular. Für Abnahme und Rollout stehen der Schema Markup Validator und für unterstützte Google-Funktionen der Rich Results Test zur Verfügung. [Schema.org](https://schema.org/), [Schema Markup Validator](https://validator.schema.org/), [Rich Results Test](https://search.google.com/test/rich-results)
- Wichtige Barrierefreiheitsprüfungen für den Katalog und den Anfrageprozess sind Tastaturbedienung, sichtbarer und unverdeckter Fokus, Landmarken, Labels, Fehlerzuordnung, Kontrast, Reflow und Mindestzielgröße. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

Die lokale technische Ausführung und Testergebnisse werden in [TEST_REPORT.md](TEST_REPORT.md) protokolliert. Öffentliche Crawler-Erreichbarkeit, tatsächliche Indexierung und Felddaten bleiben bis zur Freigabe offen.
