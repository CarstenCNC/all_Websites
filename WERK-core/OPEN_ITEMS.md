# Offene Punkte

## Vor der ersten produktiven Veröffentlichung

| Zuständigkeit | Entscheidung oder Nachweis |
| --- | --- |
| Recht und Datenschutz | Betreiberangaben, tatsächliche Verarbeitung durch Hosting und Mail, Protokollfristen, Empfänger und gegebenenfalls Auftragsverarbeitung bestätigen. Freigegebene deutsche und englische Rechtstexte nach `release/legal.json` übernehmen. [Deployment](DEPLOYMENT.md) |
| Vertrieb und Produkt | Vor der öffentlichen Verlinkung die ausgewählten Postfächer und Zuständigkeiten sowie die Veröffentlichung der synthetischen Originalaufnahmen bestätigen. Gültigen Ablauf für die Bearbeitung einer Demo-Anfrage festlegen. [Produktumfang](PRODUCT_CAPABILITIES.md) |
| Hosting | Separaten Webroot oder statischen Dienst bestimmen, Staging absichern und produktive Website-Zuordnung dem eigenständigen Releaseprozess übergeben. Im Staging den nächsten App-Release und den Website-Rollback prüfen. [Deployment](DEPLOYMENT.md) |
| Veröffentlichung | Nach schriftlicher Betreiberfreigabe das Release bauen und im Staging prüfen. Sicherung, Zielversion und Prüfsumme festhalten. HTTPS, App-Weiterleitung, Fehlerseiten, alte Rechts-URLs, Header, vollständige Sprachpfade und Indexierbarkeit am Ziel kontrollieren. [Testbericht](TEST_REPORT.md) |

## Nach Inbetriebnahme oder späterer Produktfreigabe

- Feldmesswerte für LCP, INP und CLS sind erst mit realen Besuchen am endgültigen Host auswertbar. Suchmaschinenabdeckung und Indexierung nach der Veröffentlichung kontrollieren. [SEO-Audit](SEO_AUDIT.md)
- Die Rücknavigation „Zur Produktseite“ in der Kunden-App zeigt im aktuellen Stand auf den eigenen App-Host. Zieladresse `https://www.werk-core.de/` im nächsten freigegebenen App-Release übernehmen. [Deployment](DEPLOYMENT.md)
- Öffentliche Preis- und Lizenzinformationen, Kunden- oder Demo-Self-Service sowie Zahlungen bleiben von eigener Produkt-, Vertrags- und Betriebsfreigabe abhängig. Der aktuelle Einstieg führt zu einer Anfrage und zur vorhandenen Firmenanmeldung. [Produktumfang](PRODUCT_CAPABILITIES.md)
- Weitere eigenständige Kunden-, Branchen- und Technologiepfade nach belastbarer Produktabnahme oder bei ausreichendem redaktionellen Inhalt ergänzen. Für MCP, step2calc und weitere Zielsysteme konkrete Kunden-Gegenstellen abnehmen, bevor die Website deren produktive Verfügbarkeit nennt. [Integrationsmatrix](INTEGRATION_MATRIX.md)
