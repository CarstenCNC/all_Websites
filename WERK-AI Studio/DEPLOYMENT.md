# WERK-AI Studio betreiben

Der öffentliche zweisprachige Webauftritt wird statisch auf Netlify bereitgestellt. Der optionale Node-Server mit Health-Endpoint und Kontakt-Dienst ist ein separater Betriebsweg. Das Docker-Image benötigt keine npm-Laufzeitpakete.

## Öffentliche Website auf Netlify

Im Git-verknüpften Netlify-Projekt `werk-ai-studio` als Package Directory `WERK-AI Studio` und als Production Branch `main` verwenden. Das Base Directory bleibt leer und verweist dadurch auf den Repository-Root.

Solange die Unternehmensdomain aussteht, bleibt `SITE_ORIGIN` in Netlify leer. Der Produktionsbuild enthält Impressum, Datenschutz und den E-Mail-Projektkontakt sowie eine Indexierungssperre. Der statische Build betreibt keinen Kontakt-Endpunkt. Erst nach Freigabe und Einrichtung der Unternehmensdomain `SITE_ORIGIN` im Produktions-Build setzen und Canonicals, Sprachalternativen und Sitemap prüfen. Die frühere Domain-Idee `werk-ai.de` verweist auf einen anderen Anbieter. [Betreiberinformationen der fremden Domain](https://www.werk-ai.de/agb)

## Lokal starten

Voraussetzung ist Node.js 24. Verwenden Sie unter Windows `./scripts/start.ps1` und unter Linux oder macOS `sh scripts/start.sh`. Beide Skripte bauen die Website, starten den Server und laden die lokale Konfiguration aus `.env`, sofern vorhanden. Für einen Start mit Standardeinstellungen funktioniert auch `npm run dev`, unter PowerShell bei Bedarf `npm.cmd run dev`.

```text
http://127.0.0.1:4173
```

Für einen separaten Produktionsbuild und Start:

```sh
npm run build
npm start
```

Die Startadresse lässt sich für den direkten Node-Start über `HOST` und `PORT` ändern. Im Docker-Container bleibt Port `4173` fest. `STUDIO_BIND_PORT` ändert den auf dem Host gebundenen Port. Stimmen Sie bei einem geänderten Port `.env` und die aufgerufene Website-URL aufeinander ab.

## Konfiguration

Kopieren Sie `.env.example` als `.env` und passen Sie die Werte an. Compose liest die Datei beim Start. Für einen einzelnen Build mit lokaler Konfiguration eignet sich `node --env-file=.env scripts/build.mjs`.

| Variable | Verwendung |
| --- | --- |
| `SITE_ORIGIN` | Öffentliche oder lokale Website-Origin ohne Pfad. Der Build verwendet sie für die Sitemap und Metadaten. Der Server gleicht damit die Origin von Produktanfragen ab. |
| `SITE_INDEXABLE` | `true` aktiviert die öffentliche Indexierung. Dafür muss `SITE_ORIGIN` auf eine freigegebene HTTPS-Domain zeigen. Änderungen erfordern einen neuen Build. |
| `CONTACT_DATA_DIR` | Ein dediziertes, geschütztes Verzeichnis außerhalb von `dist`. Ein leerer Wert deaktiviert Anfragen. In Compose lautet der Verzeichnispfad `/var/lib/werk-ai/contact`. |
| `TRUST_PROXY` | `1`, wenn ausschließlich der lokale Reverse-Proxy den Server erreicht und `X-Real-IP` überschreibt. Der Direktbetrieb verwendet `0`. |
| `STUDIO_BIND_PORT` | Loopback-Port auf dem Docker-Host, standardmäßig `4173`. |
| `STUDIO_IMAGE_TAG` | Eindeutiger Versions- oder Commit-Tag für ein Release-Image. Für lokale Vorschauen ist der Standard `local`. |
| `STUDIO_DOMAIN`, `STUDIO_PORT` | Umgebungsvariablen des Caddy-Dienstes für Domain und Upstream-Port. `STUDIO_PORT` entspricht `STUDIO_BIND_PORT`. |

## Vorschau mit Docker Compose

```sh
docker compose config
docker compose up -d --build --wait
docker compose ps
curl -fsS http://127.0.0.1:4173/healthz
curl -fsS http://127.0.0.1:4173/api/contact
```

Der Health-Endpoint antwortet mit `{"ok":true}`. Die Kontaktabfrage liefert bei deaktiviertem Formular `{"enabled":false}`. Die Container-App läuft als unprivilegierter Benutzer mit schreibgeschütztem Root-Dateisystem. Compose bindet den Port ausschließlich an `127.0.0.1` und stellt ein separates Volume für das Anfrageverzeichnis bereit.

## Rollout auf Netcup

1. Verfügbarkeit und Freigabe der vorgesehenen Domain prüfen. DNS-Einträge erst nach Freigabe auf den Server setzen. Für Caddys automatische HTTPS-Ausstellung müssen DNS und die öffentlichen Ports 80 und 443 erreichbar sein.
2. Rechtliche Pflichtdaten und tatsächlich freigegebene Produktinformationen ergänzen. Falls Anfragen aktiviert werden, vorher Zuständigkeit, Datenschutzhinweise, Zugriff und Aufbewahrung festlegen.
3. Die geprüfte Projektversion ins Deployment-Verzeichnis übernehmen. `SITE_ORIGIN` auf die exakte freigegebene HTTPS-Origin setzen. Bei aktivem Caddy `TRUST_PROXY=1` verwenden und sicherstellen, dass der Produktionscontainer ausschließlich über seinen Loopback-Port erreichbar ist.
4. Die loopback-gebundene Anwendung mit `docker compose up -d --build --wait` bereitstellen. Health-Check, deutsche und englische URLs, direkte Unterseiten und HTTP-404 testen. `SITE_INDEXABLE=false` ist für die Vorschau vorgesehen. Für eine private Vorschau den Loopback-Port über einen SSH-Tunnel öffnen oder den Zugriff am Reverse-Proxy beschränken.
5. `deploy/Caddyfile` als Site-Block in die bestehende Caddy-Konfiguration aufnehmen. Eine vorhandene Caddy-Konfiguration kann den Block per `import` laden. `STUDIO_DOMAIN` enthält nur den Hostnamen, `STUDIO_PORT` enthält den Loopback-Port. Bei systemd können beide Variablen in einer Dienst-Ergänzung unter `[Service]` gesetzt werden. Nach Anpassung des Dienstes `systemctl daemon-reload` ausführen und den Dienst im vorgesehenen Wartungsfenster neu starten.
6. Die vollständige Caddy-Konfiguration mit den gesetzten Variablen über `caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile` prüfen. Danach den Proxy übernehmen lassen und HTTPS, Weiterleitungen, Assets, Sprachwechsel, Sicherheitsheader und Health-Endpoint von außen verifizieren. Bei öffentlicher Suchindex-Freigabe `SITE_INDEXABLE=true` setzen, neu bauen und `robots.txt` und `sitemap.xml` über HTTPS prüfen.

Die mitgelieferte Caddy-Konfiguration überschreibt `X-Real-IP`, komprimiert Antworten und prüft den Upstream. Falls ein weiterer Proxy vor Caddy steht, muss die Ermittlung der Client-Adresse vor dem Aktivieren der weitergeleiteten IP geprüft werden. [Caddy-Dokumentation zum Reverse Proxy](https://caddyserver.com/docs/caddyfile/directives/reverse_proxy)

## Produktanfragen betreiben

Mit einer konfigurierten Origin und einem privaten Ablageverzeichnis validiert die API Anfragen auf dem Server. Sie begrenzt JSON auf 16 KiB, prüft die Origin und limitiert Anfragen pro Client und insgesamt. Die Limits gelten für eine Node-Instanz und beginnen bei einem Neustart neu. Sie liegen bei sechs Anfragen pro Adresse und 60 Anfragen insgesamt je Zehn-Minuten-Fenster. Der Server übernimmt Namen, E-Mail, optionale Firma, Thema, Nachricht und die Bestätigung des Datenschutzhinweises.

Jede angenommene Anfrage landet als einzelne JSON-Datei unter einer zufälligen ID. Die API antwortet erst nach erfolgreicher Ablage. Das Team bearbeitet die Anfragen manuell über seinen geschützten Serverzugang. Auf Linux akzeptiert die Anwendung nur ein Verzeichnis, auf das allein der Dienstbenutzer zugreifen kann. Für einen lokalen Windows-Betrieb sind die Zugriffsrechte über die Windows-Dateisystemberechtigungen zu setzen.

Nehmen Sie das Volume in den Backup- und Löschprozess auf. Berechtigte Betreiber können zur Datensicherung auf dem Linux-Host beispielsweise folgendes ausführen:

```sh
umask 077
docker compose exec -T studio tar -C /var/lib/werk-ai/contact -czf - . > contact-backup.tar.gz
```

Speichern Sie die Sicherung geschützt außerhalb des Projektverzeichnisses und prüfen Sie die Wiederherstellung vor dem ersten produktiven Eingang.

## Updates und Rollback

1. Einen neuen Release- oder Commit-Tag als `STUDIO_IMAGE_TAG` setzen. Die bisherige Image-Version und die passende Konfiguration für einen Rückwechsel festhalten.
2. In der neuen Version `npm test` und `npm run build` ausführen. Docker-Image bauen und die Container-Vorschau prüfen. Falls vor dem produktiven Wechsel ein zweiter Container parallel läuft, einen separaten Compose-Projektnamen, Loopback-Port und ein eigenes Testvolume verwenden.
3. Die Zielversion mit `docker compose up -d --build --wait` übernehmen und `docker compose ps`, `/healthz`, Stichproben der Seiten sowie Formularstatus prüfen. Das Kontakt-Volume bleibt bei einem regulären Update erhalten.
4. Für den Rückwechsel die vorige Projektkonfiguration und den vorher gespeicherten `STUDIO_IMAGE_TAG` wieder einsetzen und `docker compose up -d --no-build --wait` ausführen. Danach die gleichen Checks wiederholen. Images und Kontakt-Volume gemäß dem vereinbarten Aufbewahrungsplan sichern beziehungsweise bereinigen.

## Häufige Betriebsprobleme

- **Container startet nicht.** `docker compose logs studio` prüfen. Bei aktivem Formular müssen `SITE_ORIGIN` und die Schreibrechte für das Kontakt-Volume stimmen.
- **Anfragen werden mit 403 beantwortet.** Die Adresszeile und `SITE_ORIGIN` müssen im Schema, Hostnamen und gegebenenfalls Port übereinstimmen.
- **HTTPS ist erreichbar, Caddy meldet aber einen Upstream-Fehler.** `STUDIO_PORT` und `STUDIO_BIND_PORT` abgleichen und `/healthz` direkt auf dem Host abfragen.
- **Suchmaschinen indexieren die Website noch nicht.** `SITE_INDEXABLE`, die freigegebene HTTPS-Origin, den gebauten Stand und `robots.txt` prüfen.
