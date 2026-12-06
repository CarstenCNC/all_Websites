# Projektstatus

Stand 6. Dezember 2026. **Die eigenständige WERK-CORE-Website ist lokal gebaut.** Sie umfasst 84 Sprach-URLs. Darin enthalten sind 14 Fachartikelpaare, Produkt- und Lösungsseiten, die Prozessdemo und die Rechtsseiten für Vorschau bzw. Freigabe. Die bisherige Website ist produktiv weiterhin unter `www.werk-core.de` erreichbar. Der separate App-Einstieg meldete Version 0.4.10, Installation 26. [App-Version](https://www.app.werk-core.de/app-version.json)

## Lieferstand

| Bereich | Stand |
| --- | --- |
| Website | Version 1.0.0, statisch auslesbares Deutsch und Englisch, responsive Komponenten und eigene Fehlerseiten. |
| Produktdarstellung | Synthetische Originalaufnahmen aus Kunden-App und Workflow-Manager, interne Produktionsnachweise, konkrete Einordnung lokaler Funktionen. |
| Demo und Vertrieb | Interaktive Beispiele ohne Ausführung betrieblicher Aktionen. Demo und Kontakt öffnen einen vorbereiteten E-Mail-Entwurf. Bestehende Nutzer wechseln über den bestätigten App-Link zur Firmenanmeldung. |
| Suche | Individuelle Such- und Social-Metadaten, strukturierte Daten, Sprachwechsel, Breadcrumbs und produktive Sitemap im Release-Build. Vorschau mit `noindex`. |
| Betrieb | Getrennter Build, statische Zielkonfiguration, dokumentierte Staging-, Abnahme- und Rollbackschritte. Öffentliche Umschaltung offen. |

## Produktstatus hinter der Website

Die Firmeninstallation belegt ausgewählte Aufgaben- und Freigabeprozesse, Agentenarbeit im Einkauf, konfigurierte E-Mail-Wege, native Automatisierung und einzelne abgenommene Fachsitzungen. Weitergehende Abteilungen und externe Integrationen befinden sich je nach Funktion im lokalen Entwicklungs- oder Prüfstand. Die Firmenadministration richtet bestehende App-Konten ein. Preise, öffentlicher Kauf, Self-Service und allgemeine Kundenfreigabe sind offen. [Produktumfang](PRODUCT_CAPABILITIES.md) · [Integrationen](INTEGRATION_MATRIX.md)

## Nachvollziehen

```powershell
npm run build
npm run preview
```

Die Vorschau liegt unter `http://127.0.0.1:4184/`. `npm test` prüft die statische Ausgabe und die Release-Bedingungen in einem isolierten Verzeichnis. Ein produktiver Build verlangt genehmigte deutsche und englische Rechtstexte in `release/legal.json`. Die Datei ist vom Repository ausgenommen. Der Go-live erfordert danach die Betreiberfreigabe für das getrennte Hostingziel. [Testbericht](TEST_REPORT.md) · [Deployment](DEPLOYMENT.md) · [Offene Punkte](OPEN_ITEMS.md)
