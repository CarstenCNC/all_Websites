# Sicherheit und Datenschutz

Stand 6. Dezember 2026. Geprüft wurden der statische Build, der lokale Vorschau-Server und der derzeitige Konfigurationsstand. Ein öffentliches Produktionssystem ist noch nicht bestätigt.

## Technische Kontrollen

| Bereich | Umsetzung und Prüfumfang |
| --- | --- |
| Architektur | Node erzeugt statische HTML-Seiten und lokale Assets. Der öffentliche Betrieb benötigt keinen Node-Prozess, keine Datenbank und keine eingehenden Formularendpunkte. |
| Inhalte | Der Renderer maskiert HTML-Sonderzeichen in Texten und Attributen. Rechtstexte werden als Klartext eingelesen. In JSON-LD werden öffnende spitze Klammern escaped. Quellen für externe Markenlinks sind in der zentralen Unternehmensdatei gepflegt und unterliegen der Portfoliofreigabe. |
| Browser-Richtlinien | Die CSP sperrt standardmäßig Ressourcen. Skripte, Styles, Bilder und Schriften dürfen vom selben Ursprung geladen werden. Einbettungen durch andere Websites, Basis-URLs und native Formularübermittlungen sind gesperrt. `nosniff`, Referrer- und Berechtigungsrichtlinie ergänzen die CSP. |
| Transport | Die Produktionskonfiguration setzt HSTS und `upgrade-insecure-requests`. Zertifikat, Weiterleitung auf HTTPS und HSTS müssen am tatsächlichen Zielhost geprüft werden. |
| Vorschau | Der lokale Server lauscht auf `127.0.0.1`, liefert den Build aus `.preview` und akzeptiert GET und HEAD. Er zeigt eigene Fehlerseiten an und liefert keine versteckten Pfade. `X-Robots-Tag`, HTML-Robots-Metadaten und `robots.txt` steuern Suchmaschinen und Crawler. Zugriffsschutz für eine gegebenenfalls bereitgestellte externe Vorschau muss der Host durchsetzen. |
| Abhängigkeiten | Der Build nutzt Node-Standardmodule. Die Projektkonfiguration deklariert keine npm-Laufzeitpakete. CSS, Bilder und Schriften werden lokal ausgeliefert. |
| Freigaben | `npm run validate:production` bricht mit der aktuellen Konfiguration wegen fehlender Betreiber-, Kontakt- und Rechtstextdaten sowie ausstehender Freigaben ab. `node tools/build.mjs --check` validiert die 58 Vorschauseiten ohne Ausgabeänderungen. |

## Kontakt und Datenflüsse

- Ein zentraler Kontakt wird erst mit bestätigter Adresse angezeigt. `projectIntake` aktiviert optional ein Formular für Firma, Name, E-Mail und Anliegen. Es prüft Pflichtfelder und Längen im Browser, kodiert den Inhalt und öffnet einen Entwurf im E-Mail-Programm. Die Website empfängt oder speichert die Eingaben nicht. Die bestätigte E-Mail-Adresse ist zugleich direkt erreichbar.
- Die Website verwendet derzeit keine Tracking-Skripte, Cookies oder Analysefunktionen. Der ausgewählte Hosting-Dienst kann HTTP-Zugriffe protokollieren. Empfänger, Rechtsgrundlage, Speicherdauer und gegebenenfalls Auftragsverarbeitung sind anhand des tatsächlichen Betriebs und der bestätigten Kontaktwege zu klären. Die Vorschauseiten enthalten einen Freigabehinweis.
- Impressum und Datenschutzhinweise werden aus bestätigten deutschen und englischen Klartexten erzeugt. Die abschließende Prüfung richtet sich nach dem tatsächlichen Diensteanbieter, den eingesetzten Diensten und den konkreten Datenflüssen. [§ 5 DDG](https://www.gesetze-im-internet.de/ddg/__5.html), [§ 25 TDDDG](https://www.gesetze-im-internet.de/ttdsg/__25.html), [DSGVO auf EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj?locale=de)

## Prüfung am Zielhost

Vor Freigabe des Livebetriebs sind TLS, produktive HTTP-Header, Fehlerseiten und Weiterleitungen zu bestätigen. Header müssen für HTML und statische Ressourcen wirksam sein. Zu prüfen sind außerdem der sichere Betreiberzugriff, die Verarbeitung von Zugriffsprotokollen und der bestätigte E-Mail-Empfänger. Die technische Abnahme und etwaige ausstehende Browsertests stehen im [Testbericht](TEST_REPORT.md).
