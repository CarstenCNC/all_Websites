# Produktanbindung

## Architekturgrenze

Die zweisprachige Website baut statisches HTML und hat einen eigenen Releasezyklus. Die Anwendung besitzt eine Nx-/Angular-Oberfläche und eine Node-/Express-API. Im aktuellen SaaS-Track hält die Anwendung Sitzungen und Berechtigungen serverseitig, speichert Fachdatensätze mandantenbezogen in MongoDB und legt CAD-Dateien in privatem S3-kompatiblem Speicher ab. Das Modell verarbeitet ein separater .NET-/OCCT-Dienst. Der gepflegte Windows-/SQL-Track hat einen eigenen Einstieg und eine eigene Paketierung. Die Website nutzt diese Implementierungen als fachliche Quellen für Produkttexte und Originalansichten.

| Bereich | Bestand in der Anwendung | Anbindung der Website |
| --- | --- | --- |
| Anmeldung und Registrierung | SaaS-Routen für Sitzung, Registrierung und Einladungen, rollen- und lizenzabhängige Autorisierung. | Ein zukünftiger Kundenlink führt zur bestätigten Anwendungsadresse. Registrierung und Sessionverwaltung liegen beim Produkt. |
| Viewer und Kalkulation | Geschützte Produkt-API, bestehende Modellansicht, Geometrie- und Kalkulationsverarbeitung im Produkt. | Der Demonstrationsbereich verwendet statische Beispielinhalte und geprüfte Aufnahmen. Browserbesucher übergeben der Website keine STEP-Dateien oder Kalkulationsdaten. |
| Lizenzen und Downloads | SaaS-Lizenzstatus und getrennte Windows-Installationslizenz; lokale Paketierungs- und Abnahmewege. | Kommerzielle Preise, Pakete, Testkonten und Downloads werden aus bestätigten Angeboten übernommen. Die Website verwaltet keine Lizenz- oder Installationsschlüssel. |
| Integration in CAD und ERP | TopSolid-Konnektor und Provider-Schicht sind im Produktcode vorhanden. | Kompatibilität, Versionen, Datenaustausch und nutzbare Mandanten separat bestätigen. Keine pauschale Integrationsfreigabe. |
| Kontakt | Das Website-Repository unterstützt einen bestätigten E-Mail-Einstieg. `step2part` besitzt zusätzlich einen separat betreibbaren Anfragedienst, dessen Datenfluss und Betreiberfreigabe an seinen Einsatzzweck gebunden sind. | Kontaktdaten werden durch die Website-Release-Konfiguration aktiviert. Eine Übernahme von Dateiannahme oder Auftragsverarbeitung erfordert eine eigene fachliche und datenschutzrechtliche Abnahme. |

## Integrationsvertrag für einen späteren Anschluss

Vor einem Produktlink Betreiber, Ziel-URL, TLS, zulässige Login- und Rücksprungpfade und den konkreten Bereitstellungsstatus bestätigen. Vor einer API-Anbindung Einsatzumfang, Version, Authentifizierung, Rechte, Quoten, Fehlerfälle sowie Verantwortlichkeit für Daten, Löschung und Support mit dem Produktbetreiber festhalten. Fachliche Aktionen mit Schreibwirkung oder kostenpflichtigen Anbieteraufrufen benötigen einen expliziten fachlichen Ablauf und geeignete Tests in einer isolierten Umgebung. Funktionsnachweise verwenden synthetische Mandanten, Modelle und Kalkulationswerte.

Interne Wurzeldokumente im Anwendungscheckout `G:/step2calc` sind `AGENTS.md`, `docs/architecture/SaaS_Architecture.md`, `docs/architecture/Multi_Tenant.md` und `STEP2CALC_LICENSING_FINAL_REPORT.md`. `PRODUCT_CAPABILITIES.md` ordnet Codebelege dem Bereitstellungsstatus zu.
