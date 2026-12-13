# Projektstatus

Stand 13. Dezember 2026. Das lokale WERK-CORE-Paket umfasst 86 Sprach-URLs. Zum bisherigen Umfang von 84 Seiten mit 14 Fachartikelpaaren, Produkt- und Lösungsseiten, Prozessdemo und Rechtsseiten kommen die deutsch- und englischsprachigen B2B-AGB hinzu. Beide Fassungen sind im Footer verlinkt und bieten einen eigenen PDF-Download.

## Lieferstand

| Bereich | Stand |
| --- | --- |
| Website | Version 1.0.0, statisch auslesbares Deutsch und Englisch, responsive Komponenten und eigene Fehlerseiten. |
| Produktdarstellung | Synthetische Originalaufnahmen aus Kunden-App und Workflow-Manager, interne Produktionsnachweise, konkrete Einordnung lokaler Funktionen. |
| Demo und Vertrieb | Interaktive Beispiele ohne Ausführung betrieblicher Aktionen. Demo und Kontakt öffnen einen vorbereiteten E-Mail-Entwurf. Bestehende Nutzer wechseln über den bestätigten App-Link zur Firmenanmeldung. |
| Suche | Individuelle Such- und Social-Metadaten, strukturierte Daten, Sprachwechsel, Breadcrumbs und produktive Sitemap im Release-Build. Vorschau mit `noindex`. |
| Betrieb | Getrennter Build, statische Zielkonfiguration, dokumentierte Staging-, Abnahme- und Rollbackschritte. Die lokale AGB-Abnahme ist im [Testbericht](TEST_REPORT.md) dokumentiert. |

## Produktstatus hinter der Website

Der separate App-Einstieg meldete am 6. Dezember 2026 Version 0.4.10, Installation 26. [App-Version](https://www.app.werk-core.de/app-version.json)

Die Firmeninstallation belegt ausgewählte Aufgaben- und Freigabeprozesse, Agentenarbeit im Einkauf, konfigurierte E-Mail-Wege, native Automatisierung und einzelne abgenommene Fachsitzungen. Weitergehende Abteilungen und externe Integrationen befinden sich je nach Funktion im lokalen Entwicklungs- oder Prüfstand. Die Firmenadministration richtet bestehende App-Konten ein. Preise, öffentlicher Kauf, Self-Service und allgemeine Kundenfreigabe sind offen. [Produktumfang](PRODUCT_CAPABILITIES.md) · [Integrationen](INTEGRATION_MATRIX.md)

## Nachvollziehen

```powershell
npm run build
npm run preview
```

Die Vorschau liegt unter `http://127.0.0.1:4184/`. `npm test` prüft die statische Ausgabe und die Release-Bedingungen in einem isolierten Verzeichnis. Ein produktiver Build verlangt genehmigte deutsche und englische Anbieter- und Datenschutzangaben. Diese liegen in `content/legal.json` oder einer freigegebenen Überschreibung. Die B2B-AGB stammen aus der [gemeinsamen Quelle](../legal/terms/). [Testbericht](TEST_REPORT.md) · [Deployment](DEPLOYMENT.md) · [Offene Punkte](OPEN_ITEMS.md)
