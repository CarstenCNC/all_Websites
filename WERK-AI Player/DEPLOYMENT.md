# WERK-AI Player bereitstellen

Der öffentliche Webauftritt ist ein statischer Angular-Build für Netlify. Das vorhandene Docker-Image verwendet einen Node.js-Buildschritt und einen unprivilegierten nginx-Laufzeitcontainer für lokale Prüfungen.

Der Build enthält die Lizenzhinweise für den gebündelten Code und die Schrift als `/3rdpartylicenses.txt` und `/manrope-license.txt`.

## Konfiguration

| Einstellung | Zweck | Vorgabe |
| --- | --- | --- |
| `SITE_URL` | Öffentliche Basis-URL für Canonicals, Sitemap und Open Graph. Wird beim Build gesetzt. | `siteUrl` in `src/app/site-config.json` |
| `PLAYER_PORT` | Host-Port für den Container auf `127.0.0.1`. | `8080` |
| `studioUrl` | Verifizierte Website von WERK-AI Studio. | Leer |
| `contactEmail` | Verifizierte E-Mail-Adresse für Produktanfragen. | Leer |
| `release` | Angaben zur tatsächlich veröffentlichten Windows-Version. | Leer |
| `modelDownloads` | Veröffentlichte Beispielmodelle und Modellpakete. | Leere Liste |
| `licenseTiers` | Zentrale Daten für eine spätere Lizenzübersicht. | Ohne freigegebene Preise oder Bedingungen |

`SITE_URL` erwartet eine freigegebene HTTPS-Origin ohne Pfad. Für lokale Prüfungen verwendet der Build standardmäßig `http://127.0.0.1:4174`. Einstellungen in `src/app/site-config.json` gelangen in die öffentlichen Webdateien.

## Öffentliche Website auf Netlify

Im Git-verknüpften Netlify-Projekt `werk-ai-player` als Package Directory `WERK-AI Player` und als Production Branch `main` verwenden. Das Base Directory bleibt leer und verweist dadurch auf den Repository-Root. Der Produktionsbefehl aus `netlify.toml` baut mit der in diesem Projekt gesperrten npm-Abhängigkeitsliste.

Solange die Unternehmensdomain aussteht, bleibt `SITE_URL` in Netlify leer. Der Produktionsbuild enthält Impressum, Datenschutz und den E-Mail-Projektkontakt sowie eine Indexierungssperre. Erst nach Freigabe und Einrichtung der Unternehmensdomain `SITE_URL` im Produktions-Build setzen, neu bauen und Canonicals, Sprachalternativen und Sitemap prüfen. Die frühere Domain-Idee `werk-ai.de` verweist auf einen anderen Anbieter. [Betreiberinformationen der fremden Domain](https://www.werk-ai.de/agb)

## Container lokal prüfen

Eine Kopie von `.env.example` als `.env` anlegen und bei Bedarf den Port und die Basis-URL anpassen. Anschließend aus dem Projektverzeichnis ausführen.

```sh
docker compose config --quiet
docker compose up --build --wait
docker compose ps
curl -fsS http://127.0.0.1:8080/healthz
curl -I http://127.0.0.1:8080/de/
curl -I http://127.0.0.1:8080/en/
curl -I http://127.0.0.1:8080/en/unknown-route/
```

Der Health Check liefert `200 OK` mit `ok`. Die Startseiten liefern `200 OK`. Die unbekannte englische Route liefert `404 Not Found` mit der englischen Fehlerseite. Der Aufruf von `/` leitet nach `/de/` weiter.

```sh
docker compose down
```

Wenn Docker auf dem Zielserver bereits für andere Projekte verwendet wird, kann ein eigener Port in `.env` gesetzt werden. Der interne Containerport bleibt `8080`.

## Später auf Netcup betreiben

1. Auf dem Zielserver Docker mit Compose und einen Host-nginx bereitstellen. Die Projektdateien für den freigegebenen Stand kopieren, einschließlich `package-lock.json`.
2. Den gewählten Hostnamen bei Netcup auf die tatsächlich erreichbare Serveradresse zeigen lassen. Den A-Record für IPv4 und bei vorhandenem IPv6 den AAAA-Record passend setzen.
3. Die produktive `SITE_URL` und den gewählten Loopback-Port in `.env` festlegen. Den Container mit `docker compose up --build --wait` starten und die lokalen Prüfungen durchführen.
4. Ein gültiges TLS-Zertifikat mit automatischer Verlängerung für den gewählten Hostnamen bereitstellen. Die Proxy-Vorlage verwendet `/var/www/letsencrypt` als Webroot für HTTP-01. Für die Erstausstellung per HTTP-01 zunächst den HTTP-Serverblock ohne TLS-Serverblock aktivieren. Bei DNS-01 den DNS-Nachweis verwenden.
5. [deploy/netcup.nginx.conf.example](deploy/netcup.nginx.conf.example) als Vorlage für den virtuellen Host verwenden. Hostname, beide Zertifikatspfade und den Loopback-Port angleichen. Die Konfiguration mit `nginx -t` validieren und nginx neu laden.
6. Über HTTPS beide Sprachen, die Fehlerseiten, Demo, Kontaktweg, Sitemap und tatsächlich freigegebene Downloads prüfen. Der Proxy lässt den internen Health Check auf dem Host verfügbar.

Der Container setzt unter anderem Content Security Policy, Referrer Policy, MIME-Schutz und Frame-Schutz. Der TLS-Proxy ergänzt HSTS. HTML und nicht versionierte Dateien werden revalidiert. Dateinamen mit Build-Hash werden länger zwischengespeichert. Container und Proxy-Beispiel deaktivieren Zugriffsprotokolle. Betriebsfehler können im Fehlerprotokoll erscheinen. Die Datenschutzerklärung muss den tatsächlichen Betrieb und die Protokollierung durch den Hosting-Anbieter berücksichtigen.

## Vor der öffentlichen Freigabe

- Anbieterkennzeichnung, Datenschutzinformationen und Projektkontakt in der gebauten Website gegen die freigegebenen Angaben zur step2part GmbH prüfen.
- Den Studio-Link und die Produktkontaktadresse verifizieren. Mit konfigurierter Adresse die Übergabe einer Testanfrage an ein E-Mail-Programm prüfen.
- `release` erst mit freigegebenen Windows-Dateien befüllen. Die Versionsnummer, das Veröffentlichungsdatum, unterstützte Windows-Versionen, Dateigröße, Systemanforderungen, Änderungen und Installationshinweise aus dem geprüften Release übernehmen.
- Software- und Modellpakete unter `public/downloads/` bereitstellen. Ein Download-Eintrag hat die Felder `name`, `url` und `sha256`. Der Pfad folgt dem Muster `/downloads/Dateiname`. Der Build prüft die tatsächliche Datei und ihre SHA-256-Prüfsumme. Die Prüfsumme lässt sich mit `Get-FileHash -Algorithm SHA256` unter Windows oder `sha256sum` unter Linux bestimmen.
- Bei einer späteren Live-KI-Demo die Modellzugänge ausschließlich im Backend verwalten und Rate Limits sowie Kostenlimits konfigurieren.

## Aktualisieren und zurückrollen

Ein geprüftes Image vor dem Wechsel mit dem zugehörigen Quellstand markieren oder in einer Registry versionieren. Nach dem Wechsel den lokalen Health Check und die HTTPS-Routen erneut prüfen. Für einen Rollback das bisherige Image erneut unter dem bisherigen Compose-Dienst starten oder den vorherigen Quellstand mit seiner Konfiguration bauen. Der Webcontainer benötigt keine persistente Datenbank.
