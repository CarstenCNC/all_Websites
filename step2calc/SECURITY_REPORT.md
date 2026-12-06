# Sicherheit und Datenschutz

## Öffentliche Website

Die Website läuft als statische Auslieferung mit eigenen Ressourcen. Der Demonstrationsbereich enthält keine Übernahme persönlicher Daten oder CAD-Modelle. Ein bestätigter E-Mail-Kontakt öffnet bei Nutzung das Mailprogramm des Besuchers. Website-Analytics, Tracking, Kundenportal, Registrierung und Anbieteraufrufe gehören außerhalb dieser statischen Auslieferung.

| Kontrolle | Website-Konfiguration |
| --- | --- |
| Content Security Policy | Eigener Origin für Skripte, Styles, Bilder und Schriften, gehashte JSON-LD-Skripte, gesperrte Frames und Objekte. E-Mail-Link ist im vorgesehenen Kontaktweg zulässig. |
| Browserheader | `X-Content-Type-Options`, restriktive `Permissions-Policy`, `Referrer-Policy` und produktives HSTS werden hostabhängig über `_headers` beziehungsweise `.htaccess` bereitgestellt. |
| Releasegrenze | Der Build prüft HTTPS-Origin, bestätigte Kontaktdaten, freigegebene Rechtstexte und die Freigabe der vorgesehenen Produktaufnahmen. Das Auslieferungspaket übernimmt die erzeugten Seiten und die explizit in `tools/public-files.js` aufgeführten Assets. Quellkonfiguration, Testdaten, Tools und interne Berichte liegen außerhalb des Webroots. |
| Vorschau | Vorschauseiten tragen `noindex, nofollow`. Die Vorschau-Sitemap hat keine URL-Einträge. Der Loopback-Server liefert ausschließlich registrierte Seiten und öffentliche Assets mit erlaubten Dateitypen aus. Eine externe Vorschau braucht Zugriffsschutz auf Hostingebene. |
| Schutz sensibler Inhalte | Ausgewählte Originalaufnahmen beruhen auf synthetischen Testmodellen. Die Website liefert keine Anwendungsarchive, STEP-Quelldateien, Kundendokumente oder Schlüssel aus. |

## Abgrenzung zur Anwendung

Die lesende Quellenprüfung belegt Sitzungs-, Rollen-, Rechte- und Lizenzprüfungen, mandantenbezogene Datenhaltung, private Dateiablage mit zeitgebundenen Transfers und eine isolierte Geometrieverarbeitung. Der aktuelle SaaS-Dateipfad prüft serverseitig unter anderem erlaubte Typen, Größe und deklarierte Dateiinhalte. Die Geometriekomponente dokumentiert Laufzeit- und Ressourcengrenzen. Die öffentliche Verfügbarkeit und Wirksamkeit dieser Kontrollen je Host und Produktbuild benötigen eigene Nachweise.

Bei einer zukünftigen CAD-Anbindung sind autorisierte Dateiannahme, Virenscan oder Quarantäne vor Analyse, Größen- und Komplexitätsgrenzen, Abbruchverhalten, Quoten, Mandantentrennung, protokollierte Löschvorgänge und verbindliche Aufbewahrungsfristen für Modelle, Metadaten und Backups abzunehmen. Die Prüfung fand Quellcode für einen Aufbewahrungslauf der Anwendung. Konkrete produktive Fristen für Kundendateien und aktive Schadsoftwareprüfung gehören zu den offenen Betreiberpunkten. Für externe Berechnungs- oder KI-Dienste sind Datenfreigabe, vertragliche Bedingungen und Verarbeitungspfad gesondert zu klären. Der Website-Build aktiviert diese Dienste nicht.

## Produktivprüfung

- Betreiber, verarbeitete Hosting- und E-Mail-Daten, Verantwortlichkeiten, Rechtsgrundlage, Betroffenenrechte und veröffentlichte Aufbewahrungstexte mit den tatsächlichen Prozessen abgleichen. [DSGVO](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- Anbieterkennzeichnung, veröffentlichte DE/EN-Fassungen und etwaige Endgerätezugriffe auf Grundlage der eingesetzten Technik prüfen. [DDG](https://www.gesetze-im-internet.de/ddg/), [TDDDG](https://www.gesetze-im-internet.de/tdddg/)
- Auf dem Zielhost Zertifikatskette und Hostname, HTTP-Weiterleitung, Response-Header, echte 404, zulässige öffentliche Indexierung und Ausschluss interner Dateien prüfen. Die beobachteten TLS-Fehler der bisherigen Domainziele sind vor einer Freigabe aufzulösen. Siehe `DEPLOYMENT.md`.

Der Bericht dokumentiert die Website-Architektur und die lesend geprüften Anwendungsgrenzen. Ergebnisse der Website-Prüfläufe stehen in `TEST_REPORT.md`. Produktive Anwendungskontrollen, vollständige Datenschutztexte und die endgültige Hosting-Konfiguration sind Gegenstand separater Betreiberabnahmen.
