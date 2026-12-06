# Sicherheitsbericht

Stand 6. Dezember 2026. Geprüft wurden statische Auslieferung, Staging, Projektanfragen und Uploads im lokalen Projekt. Die Zielumgebung mit TLS, Reverse-Proxy, ClamAV und interner Bearbeitung steht zur Betriebsabnahme aus.

## Website und Release

Die Website nutzt statisch erzeugtes HTML und lokale Styles, Schriften, Bilder und Skripte. Das Produktivpaket wird getrennt von Quellkonfiguration, Tests und Anfragedienst gebaut. Bestehende Freigaben für bestätigte Betreiber-, Kontakt- und Rechtsdaten werden im Produktionsbuild geprüft. Staging dient der internen Abnahme und wird von der Produktion getrennt paketiert.

Der Build erzeugt Response-Header für Apache und Hosts mit `_headers`. Zu prüfen sind insbesondere die tatsächlich ausgelieferte Content Security Policy, Referrer- und Berechtigungsrichtlinien, `nosniff`, Frame-Schutz und die HTTPS-Konfiguration am späteren Host. Der lokale Testbericht dokumentiert die Prüfungen am erzeugten Paket. [Testbericht](TEST_REPORT.md)

## Projektformular und Anhänge

| Kontrolle | Umsetzung |
| --- | --- |
| Pfad und Zugriff | Der Dienst bindet an Loopback. Die registrierte API verarbeitet nur `/api/project-request` sowie `GET` zur Statusabfrage und `POST` zur Erfassung. `POST` verlangt die konfigurierte Origin. Der öffentliche Reverse-Proxy übernimmt Limits für Anfragelast. |
| Eingabe | Verlangt `multipart/form-data` mit höchstens 11 MiB Gesamtgröße. Erlaubte Felder, Pflichtfelder, Wertebereiche, Mailformat, UUID und Datenschutzhinweis werden serverseitig geprüft. Unbekannte oder doppelte Einzelfelder werden abgelehnt. |
| Dateien | Bis zu drei Anhänge mit je 5 MiB und zusammen höchstens 10 MiB. PDF, JPEG, PNG und WebP werden anhand der Dateiendung und Formatmerkmale geprüft. Der Produktionsbetrieb verwendet zusätzlich einen lokalen Scanner und übernimmt bei Scanfehlern keine Dateien. |
| Speicher | Der Dienst akzeptiert produktiv nur private, dem unprivilegierten Dienstkonto gehörende Verzeichnisse außerhalb von Code und Webroot. Beim Eingang liegen Anhänge in einem privaten temporären Vorgangsordner. Nach Freigabe durch den Scanner erhält der Vorgang einen atomar übernommenen Ordner mit neutralen Dateinamen und SHA-256-Prüfsummen. Eine öffentliche Downloadroute existiert nicht. |
| Konsistenz | Die Referenz kann für einen identischen Wiederholungsversuch wiederverwendet werden. Abweichende Inhalte zur gleichen Referenz ergeben einen Konflikt. Speicherkapazität und Verarbeitung sind pro Instanz begrenzt. |
| Datenschutz | Die API-Antwort enthält eine Referenz oder einen Fehlercode. Der Anfragedienst protokolliert keine eingegebenen Anfrageinhalte und sendet keine Daten an externe Empfänger. Gespeicherte Datensätze haben eine Ablaufzeit. Der Dienst verarbeitet die Löschung beim Start und während des Betriebs. |
| Staging | Die lokale Vorschau nutzt temporären Speicher, synthetische Daten und einen simulierten Scanner. Der Produktionsstart verlangt explizite Aktivierung, HTTPS-Origin, privaten Speicher, Löschfrist, Kapazitätsgrenze und einen einsatzbereiten Scanner. |

Ein Formatabgleich erkennt keine beliebigen eingebetteten Funktionen in PDF- und Bilddateien. Scanner und vertraulicher Operatorzugriff müssen im tatsächlichen Betrieb geprüft werden. Der Dienst liefert Anhänge niemals als Webinhalt aus.

## Nachweis und Betriebsabnahme

`node --test services/inquiry/server.test.js` lief lokal mit 6 bestandenen Tests. Geprüft wurden gültige Speicherung, Referenzwiederholung und Ablauf, abgelehnte fremde Origins und ungültige Felder, Dateityp- und Größenlimits, Bereinigung bei Scannerfehler, die Kennzeichnung lokaler Testanfragen sowie der deaktivierte Produktionsstart ohne Freigabe. Der Testsatz verwendet einen simulierten Scanner und keine realen Kontaktdaten.

Für die Betriebsfreigabe fehlen der HTTPS-Zielhost, der Test des dort eingerichteten ClamAV-Prozesses, die geprüften Proxy-Limits und die operative Bestätigung von Warteschlangenübernahme, Datenschutztexten, Aufbewahrung und Zugriff. Betreiberanleitung und Wiederherstellung stehen in [Deployment](DEPLOYMENT.md). Rechtliche und redaktionelle Freigaben stehen in [Unternehmensdaten](COMPANY_DATA.md) und [Offene Punkte](OPEN_ITEMS.md).
