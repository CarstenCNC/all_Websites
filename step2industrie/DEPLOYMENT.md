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

1. Öffentliche HTTPS-Domain und zuständigen Diensteanbieter bestätigen. Firmierung, Anschrift, Vertretung, Register- und Steuerangaben soweit anwendbar, bestätigten Kontakt und die freigegebenen deutschen sowie englischen Texte in `site.config.json` eintragen.
2. Gruppenstruktur, Markenprofile, Medien und redaktionellen Stand fachlich prüfen und in derselben Konfiguration freigeben. `projectIntake` nur für den genehmigten Kontaktweg und nach Abgleich mit den Datenschutzhinweisen aktivieren. Details stehen in [OPEN_ITEMS.md](OPEN_ITEMS.md).
3. Tests, Freigabeprüfung und Paketierung für denselben Quellstand ausführen.

```powershell
npm.cmd test
npm.cmd run validate:production
npm.cmd run package:production
```

Die aktuelle Konfiguration wird bei der Freigabeprüfung erwartungsgemäß abgelehnt. Nach erfolgreicher Prüfung erzeugt die Paketierung `dist` mit den Seiten, Assets, produktiven Crawl-Regeln und den Dateien für unterstützte Hostkonfigurationen. Nur `dist` als Grundlage für das Deployment verwenden. Quellcode, Freigabedatei, Entwicklungswerkzeuge und `.preview` liegen außerhalb des Pakets. Die Datei `.step2-build-output` kennzeichnet intern das verwaltete Ausgabeverzeichnis und kann bei der Übertragung ausgeschlossen werden.

## Zielhost konfigurieren und abnehmen

| Thema | Umsetzung am Zielhost |
| --- | --- |
| Hosting | Eigenen statischen Host oder eigenen DocumentRoot für step2industries verwenden. Domain, Hostinganbieter und Zugriffsrechte sind noch festzulegen. |
| Apache | `.htaccess` liefert Header, Legacy-Weiterleitungen und die Fehlerseite. Erforderliche Module und Override-Berechtigungen in der Zielumgebung prüfen. |
| Statische Plattform | Falls der Anbieter `_headers` und `_redirects` unterstützt, deren Anwendung anhand der tatsächlichen Antworten prüfen. Für andere Anbieter die Regeln in der jeweiligen Hostkonfiguration umsetzen. |
| Cache und Kompression | HTML, `robots.txt` und Sitemap revalidieren. Assets werden mit kurzer Cache-Dauer ausgeliefert. Kompression von HTML, CSS, JS und XML am Host prüfen. |
| Liveprüfung | HTTPS-Zertifikat, HTTP-Weiterleitung, Canonicals, Sprachalternativen, Sitemap und Crawlerzugriff prüfen. Rechtstexte, Kontaktweg, Markenlinks, Fehlerseiten und Header in beiden Sprachen kontrollieren. |
| Rollback | Den zuletzt freigegebenen Stand separat aufbewahren. Den neuen Build als eigenes Release veröffentlichen und bei Fehlern auf den vorigen Stand umschalten. |

Die Netlify-Konfiguration verwendet das gemeinsame GitHub-Repository mit `main` als Production Branch. Das Netlify-Projekt übernimmt bei erfolgreicher Freigabe das Produktionspaket aus `dist`. Deploy Previews verwenden `.preview` mit Crawlersperre. Die Einrichtung des Projekts, der Vorschau-Zugriffsschutz und die noch zu bestätigende Domain sind in der [zentralen Projektübersicht](../NETLIFY_PROJECTS.md) dokumentiert.
