# Deployment

Die zweisprachige Website wird als statisches Paket gebaut. Der Projektordner verwaltet eigene Inhalte, Freigaben und Veröffentlichungen. Node.js ab Version 22 ist für Build und Test erforderlich. Die aktuelle Entwicklungsumgebung verwendet Node 24.

## Lokale Vorschau

Im Projektverzeichnis ausführen.

```powershell
npm.cmd run build
npm.cmd run serve
```

Die Vorschau liegt unter [Deutsch](http://127.0.0.1:4174/) und [Englisch](http://127.0.0.1:4174/en/). Der Server verwendet `.preview` und bindet sich an `127.0.0.1`. Die Vorschau wird mit Indexierungssperren und ohne produktive Sitemap erzeugt. Eine zusätzliche Vorschau außerhalb des Rechners braucht einen vom Betreiber festgelegten Zugangsschutz.

## Produktionspaket erstellen

1. Betreiberin, Projektkontakt und freigegebene deutsche und englische Rechtstexte stehen in `site.config.json`. Für den freigegebenen Übergangsstand `domainReady: false` verwenden. Sobald die Unternehmensdomain zugeordnet und per HTTPS geprüft ist, die bestätigte Basisadresse in `siteUrl` eintragen und `domainReady` aktivieren.
2. Der freigegebene Umfang beschreibt das Kompetenzmodell und die Markenprofile in Textform. Für den Erststand bleibt `projectIntake` deaktiviert, Anfragen laufen über die bestätigte E-Mail-Adresse. Details stehen in [OPEN_ITEMS.md](OPEN_ITEMS.md).
3. Tests, Freigabeprüfung und Paketierung für denselben Quellstand ausführen.

```powershell
npm.cmd test
npm.cmd run validate:production
npm.cmd run package:production
```

Die Paketierung erzeugt `dist` mit den Seiten und öffentlichen Assets. Im Übergangsstand bleibt die Sitemap leer. Er sendet `noindex` als HTTP-Header und Meta-Angabe. Quellcode, Freigabedatei, Entwicklungswerkzeuge und `.preview` liegen außerhalb des Produktionspakets. Die Datei `.step2-build-output` kennzeichnet das verwaltete Ausgabeverzeichnis.

## Zielhost konfigurieren und abnehmen

| Thema | Umsetzung am Zielhost |
| --- | --- |
| Hosting | Eigenen statischen Host oder eigenen DocumentRoot für step2industries verwenden. Domain, Hostinganbieter und Zugriffsrechte sind noch festzulegen. |
| Apache | `.htaccess` liefert Header, Legacy-Weiterleitungen und die Fehlerseite. Erforderliche Module und Override-Berechtigungen in der Zielumgebung prüfen. |
| Statische Plattform | Falls der Anbieter `_headers` und `_redirects` unterstützt, deren Anwendung anhand der tatsächlichen Antworten prüfen. Für andere Anbieter die Regeln in der jeweiligen Hostkonfiguration umsetzen. |
| Cache und Kompression | HTML, `robots.txt` und Sitemap revalidieren. Assets werden mit kurzer Cache-Dauer ausgeliefert. Kompression von HTML, CSS, JS und XML am Host prüfen. |
| Liveprüfung | HTTPS-Zertifikat, HTTP-Weiterleitung, Canonicals, Sprachalternativen, Sitemap und Crawlerzugriff prüfen. Rechtstexte, Kontaktweg, Markenlinks, Fehlerseiten und Header in beiden Sprachen kontrollieren. |
| Rollback | Den zuletzt freigegebenen Stand separat aufbewahren. Den neuen Build als eigenes Release veröffentlichen und bei Fehlern auf den vorigen Stand umschalten. |

Das vorgesehene Netlify-Projekt `step2industries` verwendet das gemeinsame GitHub-Repository mit `main` als Production Branch. Der Produktionsbefehl `npm --prefix step2industrie run package:netlify` veröffentlicht aus `step2industrie/dist`. Deploy Previews bauen mit `npm --prefix step2industrie run package:netlify:preview` und veröffentlichen aus `step2industrie/.preview`. Die rechtlichen Altpfade werden über `_redirects` ausgeliefert. Einrichtung, Vorschauzugriff und Domainstatus stehen in der [zentralen Projektübersicht](../NETLIFY_PROJECTS.md).
