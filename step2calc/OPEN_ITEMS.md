# Offene Punkte

**Nachprüfung am 28. Dezember 2026.** Der Eintrag „Marketingdomain und TLS“ unten beschreibt den früheren Übergang. HTTPS HEAD auf `https://step2calc.de/` ergab 301 zu `https://www.step2calc.de/`, dort 200. Das gilt für die öffentliche Website. Die Kundenfreigabe der Software bleibt offen. Der lokale Stand in `site.config.json` erlaubt mit `homeScreenshotApproved: true` die Startseitenansicht des Testteils. `showDevelopmentMedia: false` schließt weitere Entwicklungsbilder aus. Die Losgrößenrechnung ist eine Handrechnung mit Beispielwerten. [Produktnachweis](PRODUCT_CAPABILITIES.md)

| Punkt | Benötigter Nachweis |
| --- | --- |
| Marketingdomain und TLS | Gewünschten HTTPS-Origin bestätigen. Zertifikatsprüfung für Apex und www wiederholen. Umleitung und Hostingzuständigkeit festlegen. |
| Recht und Betrieb | Die step2part GmbH und die E-Mail-Adressen sind bestätigt. Die deutsch-englischen Rechtstexte beschreiben Netlify und E-Mail-Kontakt. Bei Änderungen des Hosting- oder Kontaktbetriebs erneut prüfen. |
| Vertrieb | Preise, Lizenzangebote, Demo, Test, Download und Portal erst bei bestätigtem Vertriebsweg veröffentlichen. |
| Produktmedien | Freigegeben sind die Textmarke und das auf den Startseiten dargestellte synthetische STEP-Testbauteil mit zwei Bohrungen. Für weitere Produktmedien die jeweilige Freigabe dokumentieren. |
| Anwendungsrelease | Produktiver Zugang, Kundenworkflow, Systemanforderungen, Funktionsabdeckung und Integrationen für den tatsächlich bereitgestellten Build abnehmen. |
| Produktdokumentation | Freigegebene Handbücher, Versionen, Roadmap und Supportabläufe mit dem Produktverantwortlichen abstimmen. |
| Datenschutz und Anwendungssicherheit | Aktive Uploadprüfung, Schadsoftwarebehandlung, komplexitätsbezogene Limits, Aufbewahrung und externe Datenflüsse im vorgesehenen Bereitstellungsprofil abnehmen. |
| Zielhosting und Qualitätsnachweis | Geschütztes Staging und HTTPS-Produktionspfad prüfen. Crawlerzugriff, Laborwerte, manuelle Barrierefreiheit und spätere Felddaten erheben. |
