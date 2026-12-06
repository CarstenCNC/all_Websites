# Online-Bauteilanfragen

Der optionale Node-Dienst nimmt Bauteilanfragen entgegen. Eine Referenz bestätigt
den Eingang in der internen Warteschlange. Die Angebotsprüfung erfolgt durch das
Fertigungsteam. Die Website und das E-Mail-Formular brauchen den Dienst im
Standardbetrieb nicht.

## Konfiguration und Übernahme

Der Dienst ist für eine einzelne Node-22+-Instanz auf einem POSIX-System
vorgesehen. Der getrennte Dienst-Account betreibt den Prozess und besitzt das
private Speicherverzeichnis mit Modus `0700`. Der Dienst bindet sich an
`127.0.0.1`. Das statische Webpaket enthält den Dienstcode nicht. Der
veröffentlichte Webroot und seine Aliasse dürfen das Speicherverzeichnis
oder dessen Datenträgerpfad nicht erfassen.

| Variable | Wert |
| --- | --- |
| `STEP2PART_INTAKE_ENABLED` | `true` nach Betriebsfreigabe |
| `STEP2PART_INTAKE_ORIGIN` | Genaue öffentliche HTTPS-Origin ohne abschließenden Schrägstrich |
| `STEP2PART_INTAKE_STORAGE` | Vorhandener absoluter Pfad zum privaten Speicher außerhalb von Website und Repository |
| `STEP2PART_INTAKE_WEBROOT` | Absoluter Pfad zur veröffentlichten Website |
| `STEP2PART_INTAKE_CLAMSCAN` | Absoluter Pfad zur freigegebenen lokalen ClamAV-Installation |
| `STEP2PART_INTAKE_RETENTION_HOURS` | Bestätigte Löschfrist für eingegangene Anfragen in ganzen Stunden |
| `STEP2PART_INTAKE_MAX_QUEUED` | Kapazitätsgrenze anhand von Aufkommen und Datenträgerbudget festlegen |
| `STEP2PART_INTAKE_PORT` | Freier interner Port für die nginx-Weiterleitung |

Der Prozessstart lautet `node services/inquiry/server.js`. Beim Start prüft der
Dienst Konfiguration, Speicherrechte, Löschlauf und einen lokalen Scanprobezugriff.
Die ClamAV-Installation braucht die im Code verwendeten Optionen und einen
regelmäßigen Signaturabgleich über FreshClam. Signaturen, die älter als sieben Tage
sind, führen zu einem Scanfehler. Temporäre Scan-Dateien verbleiben im privaten
Vorgangsverzeichnis. Verschlüsselte Inhalte und überschrittene interne Scanlimits
werden über die ClamAV-Optionen abgelehnt. Datenverkehr für Signaturupdates vom
Upload-Prozess trennen. [ClamAV-Dokumentation](https://docs.clamav.net/manual/Usage/Scanning.html)

Der HTTPS-Reverse-Proxy reicht ausschließlich den exakten Pfad
`/api/anfragen` an den Loopback-Port weiter. Die Freigabe erfordert einen
Staging-Test der konkreten nginx-Konfiguration.

- Setze eine Request-Obergrenze von `12m`, ein Client-Body-Timeout und ein Proxy-Read-Timeout, das auch Scans bis 30 Sekunden abdeckt.
- Deaktiviere Request-Buffering für diesen Pfad und nutze HTTP/1.1 zum Backend, damit nginx Dateien bei der Weiterleitung nicht zusätzlich auf Platte puffert.
- Begrenze Anfragefrequenz und gleichzeitige Verbindungen am Proxy für echte Client-Adressen. Prüfe bei vorgeschaltetem CDN die Vertrauenskette der Proxy-Adressen.
- Schließe Request-Bodies und personenbezogene Anfrageinhalte aus Protokollen, Tracing und Fehlerberichten aus. Dokumentiere Host- und Proxy-Logaufbewahrung.
- Halte den Loopback-Port und alle Datenspeicher aus CDN-Cache, öffentlichen Routen und Web-Aliasen heraus.
- Setze `inquiryEnabled`, `privacyApproved` und `hostingApproved` in `site.config.json` erst nach Übernahmeprüfung und generiere beide Kontaktseiten neu. Das Formular erscheint nach bestätigter Bereitschaft durch `GET /api/anfragen`.

Die queue enthält pro UUID eine `request.json` und gegebenenfalls neutral
benannte Anhänge. Das Betriebsteam benötigt einen festgelegten privaten
Arbeitsablauf für Zugriff, Bearbeitung, dokumentierte Übergabe und Löschung.
Stelle vor Aktivierung sicher, dass neue Anfragen zuverlässig bemerkt werden.
Eine Betriebsbenachrichtigung kann über den vor Ort freigegebenen internen
Arbeitsablauf angeschlossen werden. Der Dienst übernimmt den Teil bis zur
Warteschlange. Vertrauliche Inhalte gehören weder in Benachrichtigungstexte noch
in gewöhnliche Logdaten. Prüfe die für den Host vorgesehenen Vorgaben für
Datenträgerverschlüsselung, Backup, Restore, Dateizugriff und Datenlöschung.
Der Dienst löscht abgelaufene Vorgänge beim Start und im laufenden Betrieb
alle 15 Minuten, sofern gerade keine Anfrage verarbeitet wird.

Für eine spätere freigegebene Schnittstelle definiert `request.json` den
Übergabepunkt. Die Daten enthalten strukturierte Positions-, Kontakt- und
Dateimetadaten. Eine Integration kann nach Festlegung von Authentifizierung,
Berechtigung, Datenstandort, Retention, Dateiaustausch und Verantwortlichkeit
auf dieser Warteschlange aufbauen. Das heutige Modul sendet keine Daten an
step2calc, step2offer oder externe Dienste.

## Prüfung

`node --test services/inquiry/server.test.js` arbeitet mit synthetischen
Anfragen, temporärem Speicher und einem simulierten Scanner. Prüfe den echten
ClamAV-Prozess, nginx-Limits, Rechte, Dateitransfer und die operative Bearbeitung
zusätzlich in Staging. Für einen Rollback deaktiviere die Formularfreigabe und
den Proxy-Pfad. Gespeicherte Geschäftsanfragen bleiben beim Betriebsteam und
werden nach dem bestätigten Aufbewahrungsprozess behandelt.
