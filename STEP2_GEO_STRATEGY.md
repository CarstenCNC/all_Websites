# Identitäten für Suche und KI-Antworten

Die Website nennt zunächst den Namen, die fachliche Zuständigkeit und den geeigneten Kontakt. Ein Anbieter, eine Marke, ein Softwareprodukt und die Seite, die darüber informiert, können unterschiedliche Einträge in den strukturierten Daten sein.

## Bestätigte Identitäten

| Eintrag | Modellierung und Begründung |
| --- | --- |
| step2part GmbH | `Organization` mit stabiler ID `https://www.step2part.de/#organization`. Betreiberin der acht Websites laut [Projektübersicht](NETLIFY_PROJECTS.md) und lokalen Anbieterangaben. Adresse Gewerbestraße 9, 26316 Varel. |
| step2industries | `Brand` für die Dachmarke. Die Übersichten verwenden unter anderem `CollectionPage` und `ItemList`. Eine Liste von Kompetenzen beschreibt keine Beteiligungsverhältnisse. |
| step2part | Fertigungsangebot der genannten GmbH. `Service` für passende Leistungen, `CollectionPage` und `ItemList` für Übersichten. |
| step2calc | `SoftwareApplication` für die CNC-Kalkulation. Die redaktionellen Inhalte erläutern die Merkmalsanalyse und den Einsatz im Angebot. |
| step2elox | Skriptfreie Microdata mit `WebPage`, `Organization`, `Brand`, `PostalAddress` und auf geeigneten Seiten `Service`. Die Suchfreigabe bleibt separat. |
| step2automation | `Brand` und `Service` für Automatisierung, `Article` für Fachbeiträge. |
| WERK-CORE, WERK-AI Player und Studio | `SoftwareApplication` je Produkt. `WebSite` und `WebPage` verbinden Produkt, Sprache und Herausgeber. Für Player und Studio liefert ein [gemeinsamer Generator](scripts/product-schema.cjs) die produktbezogenen Graphen. |

## Redaktion und Prüfung

Die [B2B-AGB](STEP2_AGB.md) nennen die step2part GmbH als Anbieterin der dort geregelten Leistungen. Die Firmierung, die Anschrift und die allgemeine E-Mail-Adresse werden mit dem Betreiber-Eintrag der Registry verglichen. Welche Partei tatsächlich den Vertrag schließt, ergibt sich aus dem jeweiligen Angebot. Aus der gemeinsamen Fassung folgt keine zusätzliche gesellschaftsrechtliche Zuordnung.

- Der Projektkontakt für die Dachmarke, Software und Automatisierung ist Carsten Glaesener, `carsten@step2part.de`. Für die Fertigungs- und Oberflächenanfragen gilt `office@step2part.de`. Maßgeblich bleiben die Kontakt- und Rechtstexte der jeweiligen Website. Varel bezeichnet den Sitz der Betreiberin. Separate Niederlassungen sind nicht belegt.
- `publisher` verknüpft die Website mit der Betreiberin. `about`, `mainEntity` und `BreadcrumbList` erläutern den Gegenstand und den Seitenpfad. DE und EN teilen sich die stabile Organisations-ID. `parentOrganization` bleibt in der Registry leer. Die Ausgaben enthalten weder `parentOrganization` noch `subOrganization`.
- Die Texte trennen bereits verfügbare Leistungen, geplante Funktionen und reine Demonstrationen. Kein erfundener Preis, keine fingierte Bewertung, Downloadfreigabe, Zertifizierung oder Partnerschaft. Empfehlungen für passende Fachseiten bleiben redaktionelle Verweise.
- [Paketprüfung](STEP2_WEBSITE_QA/group-pages.mjs) und [Registry-Tests](scripts/group-ui.test.mjs) prüfen die maschinenlesbaren Daten gegen die freigegebenen Ziele. Das ist eine lokale Struktur- und Inhaltsprüfung. Eine bevorzugte Darstellung in Suchmaschinen oder KI-Antworten lässt sich daraus nicht ableiten.
- Bots folgen der jeweiligen `robots.txt` und den bestehenden Vorschau- und Indexierungssperren. Es gibt keine gesonderten Inhalte für KI-Crawler. Änderungen an Rechtsträgern, Namensrechten und Standorten erfordern einen Nachweis in der betroffenen Projektquelle und anschließend ein Update der [Registry](STEP2_GROUP_REGISTRY.json).

[Technische SEO](STEP2_SEO_STRATEGY.md) · [Daten- und Mediennachweise](step2industrie/COMPANY_DATA.md) · [Abnahme](STEP2_GROUP_INTEGRATION_REPORT.md)
