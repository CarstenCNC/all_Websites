# Staging, Produktion und Rollback

## Netlify im gemeinsamen Repository

Für den Betrieb der statischen Website bei Netlify ist Carsten Glaesener der Ansprechpartner. Domainregistrierung und DNS liegen bei ALL-INKL. Eine spätere Umschaltung der Unternehmensdomain wird separat beauftragt.

Die aktuelle Konfiguration in [netlify.toml](../netlify.toml) verwendet `step2part` als Package Directory und `main` als Production Branch. Die Befehle zum Einrichten und Prüfen stehen in der [Projektübersicht](../../NETLIFY_PROJECTS.md). Der Produktionsbuild verwendet das bestehende Freigabe-Gate für Unternehmensdaten, Rechtstexte, Datenschutz und Hosting.

Die Vorschau aus dem Monorepo verwendet den bestehenden bereinigten öffentlichen Inhalt. Der Produktionsbuild veröffentlicht aus einem separaten Webroot. Die statische Netlify-Website bietet den E-Mail-Entwurf an. Der Online-Annahmeprozess hat eine [eigene Betriebsanleitung](../services/inquiry/README.md).

Die frühere Netlify-Vorschau `step2part-vorschau` war mit dem Branch `netlify-preview` aus `step2part/step2part_Website` verbunden. Die dort dokumentierte Abnahme von Commit `6ae6d40` gilt für diesen historischen Stand. [Historisches Netlify-Projekt](https://app.netlify.com/projects/step2part-vorschau)

## Staging-Paket erzeugen

```powershell
npm run build:all-pages
npm test
npm run package:staging
```

Das Paket entsteht in `release/staging-*`. Es enthält `webroot/` mit beiden Sprachen und den Artikelentwürfen zur Prüfung, `nginx/` mit eigener Hostvorlage und site.conf sowie `SHA256SUMS`. Die deutschen und englischen Kontaktseiten behalten den E-Mail-Entwurf. Das Online-Formular bleibt deaktiviert und nginx blockiert `/api` und `/api/*`. Das Paket braucht keine Produktivfreigabe. Die Canonicals und hreflang-Verweise bleiben auf der Produktionsdomain, damit die Freigabe den späteren Veröffentlichungsstand prüft.

## Geschützte Staging-Umgebung einrichten

1. Für `staging.step2part.de` ein separates Zielverzeichnis und ein zum Host passendes TLS-Zertifikat einrichten. Den freigegebenen Personenkreis und gegebenenfalls den vorgelagerten Proxy festlegen.
2. Das gesamte Paket übertragen und die Prüfsummen im Paketverzeichnis kontrollieren, etwa mit `sha256sum -c SHA256SUMS`. Ausschließlich `webroot/` als Dokumentenstamm setzen.
3. Die mitgelieferte `nginx/vhost.conf.template` enthält den bestätigten Hostnamen. TLS-Pfade, Webroot, Zugriffsdaten-Datei und Include-Pfad am Zielserver konfigurieren. Bei verwaltetem Hosting die entsprechenden Einstellungen des Betreibers verwenden und vor der Auslieferung dieselben Schutzmaßnahmen prüfen.
4. Zugriffsdaten außerhalb des Webroots anlegen und nur dem nginx-Dienst und zuständigen Personen zugänglich machen. Im Linux-Zielbetrieb eine vom nginx-System unterstützte starke Passwort-Hashmethode verwenden, etwa bcrypt bei passender `crypt()`-Unterstützung. Proxy oder CDN müssen die Zugangskontrolle für HTML, Assets und Altpfade respektieren. Zwischenspeicherung für diesen Host deaktivieren.
5. `nginx -t` ausführen und nach erfolgreichem Ergebnis den zusätzlichen Host laden. Unangemeldete Aufrufe müssen inklusive Altpfaden und Ressourcen `401` liefern. Alle Antworten tragen `X-Robots-Tag: noindex, nofollow, noarchive` und `Cache-Control: private, no-store`. Die Staging-Version von `robots.txt` sperrt alle Pfade.

[nginx-Dokumentation zum Zugangsschutz](https://nginx.org/en/docs/http/ngx_http_auth_basic_module.html)

## Staging-Abnahme

### ALL-INKL-Webhosting

Für `staging.step2part.de` ist im KAS der separate Pfad `/staging-step2part/` angelegt. Das Let's-Encrypt-Zertifikat ist öffentlich gültig. Der unangemeldete HTTPS-Aufruf liefert mit eingerichtetem KAS-Verzeichnisschutz HTTP 401. Vor der Abnahme ist der HTTP-zu-HTTPS-Wechsel zu prüfen.

Das Paket `release/all-inkl-dGxKuc/webroot.zip` enthält die statischen Dateien. Alternativ können dieselben Dateien aus `release/staging-dGxKuc/webroot/` per explizitem FTPS übertragen werden. Die KAS-Zugriffskonfiguration im Zielverzeichnis bleibt erhalten. Der Apache-Regelblock aus `release/all-inkl-dGxKuc/htaccess-staging-append.txt` wird an die vorhandene `.htaccess` angehängt. Er ersetzt weder die Datei noch die KAS-Authentifizierung.

### HTTPS-Prüfung

Den HTTPS-Host aus der Prüfumgebung testen. Das Skript liest `STAGING_QA_USER` und `STAGING_QA_PASSWORD` aus der laufenden Testumgebung. Die Zugangsdaten über den vorgesehenen Secret-Kanal bereitstellen.

```powershell
node tools/check-staging.js https://staging.step2part.de
```

Das Skript prüft ohne Anmeldung die Zugriffssperre für Inhalte, Assets und Altpfade. Mit dem Testkonto prüft es TLS, alle kanonischen Sitemap-Pfade, permanente Weiterleitungen mit Querystring, Header und die geschlossene Online-Annahme. Im Browser die Startseiten und Kontaktseiten in beiden Sprachen, die mobile Navigation und die Maschinenfilter ergänzend abnehmen. Testanfragen bis zur Freigabe des Empfangswegs ausschließlich mit vereinbarten Testdaten vorbereiten.

Das Paket `release/staging-dGxKuc` (0.2.1) mit bestätigter Hauptnummer und VHost für `staging.step2part.de` wurde lokal mit Windows nginx 1.30.8, HTTPS und Testzertifikat geprüft. Bestanden haben 60 Sitemap-Pfade, 52 permanente Weiterleitungen nach Anmeldung, Zugriffsschutz, Header und gesperrte API. Die Abnahme des tatsächlichen Staging-Hosts hängt von der Einrichtung des getrennten Webroots und eines gültigen Zertifikats ab. [Offene Punkte](OPEN_ITEMS.md)

## Produktion und Rollback

1. Bestätigte Unternehmensdaten, freigegebene Rechtstexte, Datenschutz und Hosting in den zentralen Quellen hinterlegen. Die Online-Anfrage bei Bedarf nach der gesonderten Betriebsanleitung freigeben. `npm run validate:production` und `npm run package:production` prüfen die Produktionsvoraussetzungen.
2. Vor dem Wechsel WordPress-Datenbank, Uploads, aktuellen Webroot und nginx-VHost sichern. Den Wiederherstellungspunkt dokumentieren. Live-Routen aus Webmasterdaten, bestehenden Weiterleitungen, Sitemaps und verfügbaren Zugriffsstatistiken abgleichen.
3. Den freigegebenen Produktionsstand aus dem eigens erzeugten Produktionspaket bereitstellen. Produktions-Include und vorhandene TLS-Konfiguration abgleichen. Die bisherige WordPress-Umleitung von `/datenschutz/` vor Aktivierung der neuen Migration entfernen. Die neue Regel führt beide alten Datenschutzpfade zum selben statischen Ziel.
4. Nach Betriebsfreigabe den Produktions-Webroot atomar umschalten. Kritische Routen, Weiterleitungen, Suchcrawlerzugriff und die Kontaktaufnahme von außen prüfen. Die Produktions-Sitemap in den autorisierten Webmasterkonten hinterlegen.
5. Bei Rückfall den vorherigen Webroot, die vorherige nginx-Konfiguration und gegebenenfalls die zugehörige WordPress-Datenbank wiederherstellen. Mit `nginx -t` prüfen, neu laden und die alten Routen kontrollieren. Private Anfragen und deren Aufbewahrung separat nach Betriebsplan sichern.

Das Git-Bundle des Arbeitsbeginns wurde mit `git bundle verify` geprüft. Es enthält den lokalen Ausgangsstand `7bee794`. Danach wurde der beobachtete GitHub-Stand `ccb865b` per Fast-forward übernommen. Das Bundle liegt im lokalen temporären Ordner und ersetzt die geplante Sicherung des laufenden Produktionssystems nicht.

[Vorhandene Hosting-Dokumentation](../deployment/README.md) · [Produktions-Include](../deployment/nginx-site.conf) · [Betriebsanleitung für die Online-Annahme](../services/inquiry/README.md)
