# Offene Punkte für den Betrieb

Für den Erststart sind die **step2part GmbH** als Betreiberin, `www.step2automation.de` als Domain und `carsten@step2part.de` als Anfrageadresse bestätigt. Die Website ist für E-Mail-Anfragen konfiguriert.

## Unternehmensdomain und Betreiberangaben

| Entscheidung oder Freigabe | Benötigt |
| --- | --- |
| Domain | Die kanonische Adresse ist `https://www.step2automation.de/`. Beide Sprachfassungen waren am 13. Dezember 2026 erreichbar. [DNS-Plan](../DNS_SETUP_ALL_INKL.md) |
| Suchmaschinen | `domainReady` ist aktiviert. Vor jedem Release die Canonicals, Sprachverweise und Sitemap im Produktionspaket prüfen. Die Vorschau bleibt mit `noindex` gesperrt. |
| Betreiberangaben | Gegebenenfalls zugeteilte W-IdNr., benannte Datenschutzbeauftragte, anwendbare redaktionelle Pflichtangaben und abweichende Mail- oder Hostingverträge beim Betreiber prüfen und ergänzen. [Rechtstexte](site.config.json) |

## Für spätere Ergänzungen

- Medienprüfung im Branch am 28.12.2026. Eigene Hero-Fotos oder Videos mit bestätigten Veröffentlichungsrechten fehlen weiterhin. Die gekennzeichneten KI-Visualisierungen stellen Anlagenkonzepte dar. Für konkrete Referenzen Gesamtansicht, Werkstückübergabe und Kameraprüfung mit neutralem Musterteil sowie dokumentierter Projekt- und Bildfreigabe vorlegen.
- RoboMan-Fallstudie mit freigegebenem Text, Beleg für den Stand je Funktion und geklärten Medienrechten. Technologiepartnerschaften und Zertifikate nur mit veröffentlichbarem Nachweis.
- Bei einem Domainwechsel die bestätigten öffentlichen Adressen und die Verfügbarkeit fremdsprachiger Zielseiten in der [Gruppenregistrierung](../STEP2_GROUP_REGISTRY.json) aktualisieren.
- Optionaler Analytics-Betrieb nach Festlegung von Messzweck, tatsächlicher Verarbeitung und Freigabe.
- Optionales Upload-Formular nach separater Freigabe und Betriebsabnahme von Node-Dienst, Scanner, Proxy, Ablage und Warteschlange.

## Bei einer späteren Umschaltung

1. Vor dem öffentlich sichtbaren Wechsel Zugriffsschutz für Staging, HTTPS, Weiterleitungen, HTTP 404, Header und statische Routen am gewählten Host prüfen.
2. Den E-Mail-Kontakt auf beiden Sprachfassungen und den betreuten Eingang prüfen.
3. Nach Freigabe und Umschaltung den lesenden Deployment-Check ausführen. Anschließend Sitemap-Einreichung, Indexierung und Core Web Vitals auf den freigegebenen Konten kontrollieren.

[Unternehmensdaten](COMPANY_DATA.md) · [Deployment](DEPLOYMENT.md) · [Testbericht](TEST_REPORT.md)
