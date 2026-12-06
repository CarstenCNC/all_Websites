# Masterplan für die eigenständige WERK-CORE-Website

## Ziel und Architektur

Die Website positioniert WERK-CORE als digitale Zukunftsfabrik für mittelständische Unternehmen. Sie erklärt die belegten Fähigkeiten, zeigt die tatsächliche Kundenoberfläche mit synthetischen Beispielen und führt Interessenten zu einer geführten Produktvorstellung. Den Zugang für bestehende Firmenkonten übernimmt die vorhandene App.

Die frühere Seite war ein statischer Next.js-Export aus der Anwendungs-Repository und Teil des gemeinsamen Firmenreleaseprozesses. Der neue Node-Build erzeugt eigenständiges, direkt lesbares HTML für `www.werk-core.de`. Inhalte, Styling, Vorschau, Tests und Deployment-Konfiguration liegen in `G:\all_Websites\WERK-core`. Der Anmeldelink wechselt auf `www.app.werk-core.de`. Dort liegen die bestehende Authentifizierung, Lizenzen und Kundendaten. Auf der Marketingwebsite laufen keine Modelle oder Agenten. Die öffentliche Demo verwendet feste, synthetische Fälle. Start- und Plattforminhalte zeigen geprüfte Originalansichten der App. [Produktnachweise](PRODUCT_CAPABILITIES.md) · [Bereitstellung](DEPLOYMENT.md)

## Seiten und Wege zur Demo

| Bereich | Umsetzung |
| --- | --- |
| Plattform | Startseite, Funktionen, KI-Mitarbeiter, KI-Agenten, Multi-Agenten-Systeme, Workflow, Wissensmanagement, Chat und Aufgaben. |
| Arbeitsbereiche | Abteilungsübersicht und eigene Seiten für Sekretariat, Einkauf und Vertrieb. Weitere Fachabteilungen werden mit Umsetzungsstand im Hub geführt. |
| Lösungen | Ein gemeinsamer Einstieg für Mittelstand, Produktion, Maschinenbau, CNC-Fertigung, Dienstleistungen und Geschäftsführung mit fachlich unterschiedlichen Beispielen. |
| Technologie | Gemeinsame Übersichten für Modelltechnik, RAG, MCP und Schnittstellen. Integrationen und Datensicherheit haben eigene Seiten. Vertiefende Erklärungen stehen im Wissensbereich. |
| Zugang und Kontakt | Simulation, Demo-Anfrage, Kontakt und Zugang zur vorhandenen App. Für den Kauf, eine Self-Service-Registrierung und öffentliche Tarife liegt noch keine Freigabe vor. |
| Ressourcen | 14 Artikel in je zwei Sprachen, FAQ, Roadmap und Website-Changelog. Bestehende Nutzer beziehen anwendungsspezifische Hilfe über ihren Betreiber. |
| Rechtliches | Je eine DE- und EN-Route für Impressum und Datenschutz. Öffentliches Indexing und Release benötigen freigegebene Rechtstexte. |

Die Route folgt der Absicht des Besuchers und dem belegten Funktionsumfang. Zusammengehörige Themen führen zu einer zentralen Seite, wenn getrennte URLs kaum eigenen Inhalt hätten. Die Keyword- und Inhaltsmatrix dokumentieren die Zuordnung. [Keyword-Mapping](KEYWORD_MAPPING.md) · [Inhaltsplan](CONTENT_PLAN.md)

## Von der Analyse zur Veröffentlichung

1. **Quellenbasis hergestellt.** Den lokalen Anwendungsklon, den Livezugang, dokumentierte Firmenabnahmen, Rollen, Lizenzierung und Schnittstellen geprüft. Produktiv belegte Abläufe, lokale Implementierungen sowie geplante oder offene Funktionen erfasst.
2. **Website implementiert.** Zweisprachigen Inhalt, responsive Oberfläche, statischen Generator, synthetische Demo, Kontaktlinks, Suchmetadaten und eigenständige Auslieferungsstruktur umgesetzt.
3. **Vorschau geprüft.** Build, interne Links, Sprachen, Metadaten und Trennung der App lassen sich lokal prüfen. Testmethoden und gemessene Ergebnisse stehen im Testbericht. [Testbericht](TEST_REPORT.md)
4. **Veröffentlichung vorbereiten.** Betreiber bestätigt Rechtstexte, Kontaktwege, Bildfreigabe und Zielumgebung. Die Website erhält ein von den App-Releases getrenntes Hostingziel mit Vorschau, Sicherung und dokumentierter Rückschaltung. [Offene Punkte](OPEN_ITEMS.md) · [Deployment](DEPLOYMENT.md)
