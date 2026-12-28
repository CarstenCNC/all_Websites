# Offene Punkte

## Nachprüfung am 28. Dezember 2026

Die Hosting-Einträge unten beschreiben den früheren Planungsstand. Die Produktionskonfiguration in `content/legal.json` enthält `approved: true`, `domainReady: true` und `screenshotsApproved: false`. Die öffentliche Login-Seite [Anmeldung](https://www.werk-core.de/login/) und ihr verlinktes Ziel [Firmenzugang](https://www.app.werk-core.de/) antworteten jeweils auf HTTPS HEAD mit 200. Der Zielpfad aus dem HTML stimmt mit `defaultApp` in `scripts/build.mjs` überein. Kein Login oder Funktionstest der Anwendung. Die Originalansichten bleiben gesperrt. Die Startseite kennzeichnet das symbolische Fabrikmotiv und trennt das Einkaufsbeispiel von kaufmännischen Freigaben.

## Vor der ersten produktiven Veröffentlichung

| Zuständigkeit | Entscheidung oder Nachweis |
| --- | --- |
| Recht und Datenschutz | Die deutsche und englische Fassung für die statische Netlify-Website steht in `content/legal.json`. Änderungen am Einsatz von Hostingdiensten, Kontaktwegen und Empfängern in der Fassung nachführen. [Deployment](DEPLOYMENT.md) |
| Vertrieb und Produkt | Demo-Anfragen gehen an `carsten@step2part.de`. Die eigenständige Freigabe der synthetischen Originalaufnahmen steht aus. [Produktumfang](PRODUCT_CAPABILITIES.md) |
| Hosting | Das separate Netlify-Ziel anbinden und abnehmen. Die öffentliche Domain und Indexierung erst nach bestätigter Umschaltung aktivieren. Anwendung und ihre Zuständigkeiten laufen separat weiter. [Deployment](DEPLOYMENT.md) |
| Veröffentlichung | HTTPS, App-Verlinkung, Fehlerseiten, alte Rechts-URLs, Header und Sprachpfade am Ziel kontrollieren. Nach der Domainumschaltung Sitemap und Indexierung prüfen. [Testbericht](TEST_REPORT.md) |

## Nach Inbetriebnahme oder späterer Produktfreigabe

- Feldmesswerte für LCP, INP und CLS sind erst mit realen Besuchen am endgültigen Host auswertbar. Suchmaschinenabdeckung und Indexierung nach der Veröffentlichung kontrollieren. [SEO-Audit](SEO_AUDIT.md)
- Die Rücknavigation „Zur Produktseite“ in der Kunden-App zeigt im aktuellen Stand auf den eigenen App-Host. Zieladresse `https://www.werk-core.de/` im nächsten freigegebenen App-Release übernehmen. [Deployment](DEPLOYMENT.md)
- Öffentliche Preis- und Lizenzinformationen, Kunden- oder Demo-Self-Service sowie Zahlungen bleiben von eigener Produkt-, Vertrags- und Betriebsfreigabe abhängig. Der aktuelle Einstieg führt zu einer Anfrage und zur vorhandenen Firmenanmeldung. [Produktumfang](PRODUCT_CAPABILITIES.md)
- Weitere eigenständige Kunden-, Branchen- und Technologiepfade nach belastbarer Produktabnahme oder bei ausreichendem redaktionellen Inhalt ergänzen. Für MCP, step2calc und weitere Zielsysteme konkrete Kunden-Gegenstellen abnehmen, bevor die Website deren produktive Verfügbarkeit nennt. [Integrationsmatrix](INTEGRATION_MATRIX.md)
