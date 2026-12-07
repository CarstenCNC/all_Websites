# Offene Punkte für den Betrieb

Für den Erststart sind die **step2part GmbH** als Betreiberin, `step2automation.de` als Domain und `carsten@step2part.de` als Anfrageadresse bestätigt. Die Website ist für E-Mail-Anfragen konfiguriert.

## Unternehmensdomain und Betreiberangaben

| Entscheidung oder Freigabe | Benötigt |
| --- | --- |
| Domain | Für die spätere Umschaltung Verfügbarkeit bzw. Inhaberschaft von `step2automation.de` bei ALL-INKL klären. Öffentliche DNS-Abfragen ergaben NXDOMAIN und DENIC-RDAP lieferte am 7. Dezember 2026 „No such domain“. [DNS-Plan](../DNS_SETUP_ALL_INKL.md) |
| Suchmaschinen | Nach gesondert beauftragter Domainanbindung und erfolgreichem HTTPS-Test `domainReady` in der Projektkonfiguration aktivieren und Sitemap, Canonicals und beide Sprachverweise auf der Unternehmensdomain prüfen. |
| Betreiberangaben | Gegebenenfalls zugeteilte W-IdNr., benannte Datenschutzbeauftragte, anwendbare redaktionelle Pflichtangaben und abweichende Mail- oder Hostingverträge beim Betreiber prüfen und ergänzen. [Rechtstexte](site.config.json) |

## Für spätere Ergänzungen

- Eigene Hero-Fotos oder Videos mit bestätigten Veröffentlichungsrechten. Das aktuelle CNC-Anwendungsfoto ist mit Namensnennung und Lizenzangabe verwendbar.
- RoboMan-Fallstudie mit freigegebenem Text, Beleg für den Stand je Funktion und geklärten Medienrechten. Technologiepartnerschaften und Zertifikate nur mit veröffentlichbarem Nachweis.
- Bestätigte, per HTTPS erreichbare öffentliche Adressen für step2calc und step2industries. step2part, step2elox und WERK-CORE sind bereits verlinkt.
- Optionaler Analytics-Betrieb nach Festlegung von Messzweck, tatsächlicher Verarbeitung und Freigabe.
- Optionales Upload-Formular nach separater Freigabe und Betriebsabnahme von Node-Dienst, Scanner, Proxy, Ablage und Warteschlange.

## Bei einer späteren Umschaltung

1. Vor dem öffentlich sichtbaren Wechsel Zugriffsschutz für Staging, HTTPS, Weiterleitungen, HTTP 404, Header und statische Routen am gewählten Host prüfen.
2. Den E-Mail-Kontakt auf beiden Sprachfassungen und den betreuten Eingang prüfen.
3. Nach Freigabe und Umschaltung den lesenden Deployment-Check ausführen. Anschließend Sitemap-Einreichung, Indexierung und Core Web Vitals auf den freigegebenen Konten kontrollieren.

[Unternehmensdaten](COMPANY_DATA.md) · [Deployment](DEPLOYMENT.md) · [Testbericht](TEST_REPORT.md)
