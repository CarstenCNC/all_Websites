# Sicherheit und Datenschutz

Stand 13. Dezember 2026. Geprüft wurden der statische Build und die Headerkonfiguration für die Vorschau sowie für die Hauptdomain des Netlify-Projekts `step2industries`. [Projektübersicht](../NETLIFY_PROJECTS.md)

## Technische Kontrollen

| Bereich | Umsetzung und Prüfumfang |
| --- | --- |
| Architektur | Node erzeugt statische HTML-Seiten und lokale Assets. Der öffentliche Betrieb benötigt keinen Node-Prozess, keine Datenbank und keine eingehenden Formularendpunkte. |
| Inhalte | Der Renderer maskiert HTML-Sonderzeichen in Texten und Attributen. Impressum und Datenschutz werden als Klartext eingelesen. Das [AGB-Modul](../scripts/terms.cjs) erzeugt HTML und prüft beim Paketieren die Prüfsummen der Quelle und Downloads. In JSON-LD werden öffnende spitze Klammern maskiert. Quellen für externe Markenlinks sind in der zentralen Unternehmensdatei gepflegt und unterliegen der Portfoliofreigabe. |
| Browser-Richtlinien | Die CSP sperrt standardmäßig Ressourcen. Skripte, Styles, Bilder und Schriften dürfen vom selben Ursprung geladen werden. Indexierbare Builds erlauben mit `connect-src 'self'` den Browserabruf eigener Ressourcen wie `robots.txt`. Die Vorschau behält die Sperre bei. Einbettungen durch andere Websites, Basis-URLs und native Formularübermittlungen sind gesperrt. `nosniff`, Referrer- und Berechtigungsrichtlinie ergänzen die CSP. |
| Transport | Die Produktionskonfiguration setzt HSTS und `upgrade-insecure-requests`. Zertifikat, Weiterleitung auf HTTPS und HSTS müssen am tatsächlichen Zielhost geprüft werden. |
| Vorschau | Der lokale Server lauscht auf `127.0.0.1`, liefert den Build aus `.preview` und akzeptiert GET und HEAD. Er zeigt eigene Fehlerseiten an und liefert keine versteckten Pfade. `X-Robots-Tag`, HTML-Robots-Metadaten und `robots.txt` steuern Suchmaschinen und Crawler. Zugriffsschutz für eine gegebenenfalls bereitgestellte externe Vorschau muss der Host durchsetzen. |
| Abhängigkeiten | Der Build nutzt Node-Standardmodule. Die Projektkonfiguration deklariert keine npm-Laufzeitpakete. CSS, Bilder und Schriften werden lokal ausgeliefert. |
| Freigaben | `npm run validate:production` besteht mit der bestätigten Konfiguration für 64 Sprachseiten. Die isolierten Tests prüfen den Abbruch bei fehlender Rechts- oder Bildmarkenfreigabe. |

## Kontakt und Datenflüsse

- Die bestätigte E-Mail-Adresse ist direkt erreichbar. Die optionale Funktion `projectIntake` ist deaktiviert. Ein Testdatensatz prüft deren Formular mit Firma, Name, E-Mail und Anliegen.
- Die Website verwendet keine Tracking-Skripte, Cookies oder Analysefunktionen. Die deutschen und englischen Datenschutzhinweise beschreiben die Protokollierung durch Netlify sowie den E-Mail-Kontakt. Bei Betriebsänderungen sind beide Fassungen abzugleichen.
- Impressum und Datenschutzhinweise werden aus bestätigten deutschen und englischen Klartexten erzeugt. Die abschließende Prüfung richtet sich nach dem tatsächlichen Diensteanbieter, den eingesetzten Diensten und den konkreten Datenflüssen. [§ 5 DDG](https://www.gesetze-im-internet.de/ddg/__5.html), [§ 25 TDDDG](https://www.gesetze-im-internet.de/ttdsg/__25.html), [DSGVO auf EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj?locale=de)

## Prüfung am Zielhost

Vor Freigabe des Livebetriebs sind TLS, produktive HTTP-Header, Fehlerseiten und Weiterleitungen zu bestätigen. Header müssen für HTML und statische Ressourcen wirksam sein. Zu prüfen sind außerdem der sichere Betreiberzugriff, die Verarbeitung von Zugriffsprotokollen und der bestätigte E-Mail-Empfänger. Die technische Abnahme und etwaige ausstehende Browsertests stehen im [Testbericht](TEST_REPORT.md).
