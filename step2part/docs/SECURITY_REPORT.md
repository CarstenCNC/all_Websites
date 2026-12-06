# Sicherheitsbericht

Stand 6. Dezember 2026. Geprüft wurden der Anfragepfad des Repositorys, die
optionale Annahme von Bauteildateien sowie öffentliche HTTPS-Header der Startseite.
Die veröffentlichte Website liefert derzeit WordPress-Inhalte über nginx.
Öffentliche GET- und HEAD-Abfragen blieben lesend. Die Upload-Prüfung verwendete
synthetische Daten und ausschließlich lokale Testdienste.

## Ist-Stand und Umsetzung

| Bereich | Befund und Maßnahmen | Status |
| --- | --- | --- |
| Live HTTPS | `https://step2part.de/` liefert 200. `https://www.step2part.de/` leitet per 301 zur Apex-Domain. Bei der HEAD-Antwort der Startseite fehlten CSP, HSTS, Referrer-Policy, Permissions-Policy und X-Content-Type-Options. | Öffentlich beobachtet |
| Statischer Release | Die nginx-Vorlage definiert CSP mit selbst gehosteten Skripten, HTTPS-HSTS, Referrer-Policy, Permissions-Policy und nosniff. Quell- und Arbeitsdateien gehören außerhalb des veröffentlichten Pakets. | Host-Übernahme offen |
| Anfrage per E-Mail | Das Formular validiert Pflichtangaben und erzeugt einen E-Mail-Entwurf. Vertrauliche Bauteildaten sollen nach abgestimmtem Transferweg übermittelt werden. | Chrome-Test in beiden Sprachen bestanden, mit und ohne JavaScript |
| Online-Anfrage | Zweisprachiges Formular für bis zu fünf Positionen mit Material, Menge, Oberflächenwunsch, Toleranzen, Projektbeschreibung, Liefertermin und Firmenkontakt. Optional je Position STEP-Modell und PDF-Zeichnung. | Lokaler Browsertest mit simulierter Schnittstelle bestanden. Standardmäßig deaktiviert |
| Datei- und Eingabeprüfung | Serverseitige Prüfung von Multipart-Struktur, Feldern, Dateiendung und Formatmerkmalen aus dem Dateiinhalt. Maximal 8 MiB je Datei, 10 MiB addierte Dateien und 12 MiB je Request. | Lokal mit Testdateien geprüft |
| Schadsoftwareprüfung | Anhänge werden zunächst privat zwischengespeichert, lokal an ClamAV übergeben und nach erfolgreichem Scan atomar in die Warteschlange übernommen. Bei Scannerfehler oder Ablehnung nimmt der Dienst die Anfrage nicht an und räumt die Zwischenablage auf. | Scannerverhalten simuliert. Echter Scanner und Signaturversorgung auf Zielhost ausstehend |
| Zugriff | Dienst bindet an Loopback, akzeptiert POST von der konfigurierten Origin und bietet keine Abrufroute für Anfragen oder Dateien. Speicherung außerhalb von Webroot und Repository in einem privaten POSIX-Verzeichnis des Dienst-Accounts. | Routing lokal geprüft. In der Standardvorschau liefern Endpunkt und Dienstquellpfad HTTP 404. Hostrechte und private Arbeitsabläufe offen |
| Aufbewahrung | Konfigurierte Frist, gespeichertes Ablaufdatum und automatischer Löschlauf. Schutz gegen doppelte Ablage bei Wiederholung derselben Anfrage. | Lokal geprüft. Fachliche Frist, Backupaufbewahrung und Löschung freizugeben |
| Kalkulation | Statische step2calc-Produktwebsite im Workspace. Keine freigegebene, technisch belegte Schnittstelle zu step2calc oder step2offer im untersuchten Website-Stand. | Internen Übergabepunkt vorbereitet |
| Analyse | Der Anfragepfad lädt keine Drittanbieter-Analysebibliothek und erstellt keine Tracking-IDs. Keine Übergabe von CAD-Daten an KI-Dienste. | Im lokalen Anfragecode geprüft |

Signatur- und Dateitypprüfung reduzieren die Risiken bei der Annahme. Der
Prüfbereich umfasst die zulässigen STEP- und PDF-Formatmerkmale sowie die
Anbindung des Malwarescanners. Die Anwendung öffnet, rendert und verarbeitet
keine CAD-Geometrie. Berechtigte Mitarbeitende benötigen für das spätere Öffnen
der Dateien einen freigegebenen Arbeitsplatz und aktuelle Viewer.

## Freigabepunkte für Hosting und Datenschutz

- HSTS, HTTPS, CSP, Rate-Limits, CDN-Regeln, Proxy-Zugriffsprotokolle, Rollback und
  private Speicherrechte in Staging und nach autorisiertem Rollout prüfen.
- Verantwortlichkeit, Kundenzugriff, Rechtsgrundlage, Informationspflichten,
  Datenträger- und Backupsicherung sowie Löschkonzept mit Fakten des
  Zielbetriebs vervollständigen. Die Datenschutzseiten aus dem Bestand benötigen
  Freigabe und Anpassung an die tatsächlich gewählte Annahme.
  [DSGVO, insbesondere Art. 5, 6, 13 und 32](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX%3A32016R0679)
- Einsatz und Rechtsgrundlage optionaler Analyse abgleichen, bevor neue
  Informationen in Endgeräten gespeichert oder ausgelesen werden.
  [TDDDG § 25](https://www.gesetze-im-internet.de/ttdsg/__25.html)
- Impressumsangaben und Pflichtinformationen prüfen.
  [DDG § 5](https://www.gesetze-im-internet.de/ddg/__5.html)

Details zu Dienst, Aktivierung und Grenzen stehen in
[`services/inquiry/README.md`](../services/inquiry/README.md).
