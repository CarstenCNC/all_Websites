# Deployment

Das Netlify-Projekt verwendet das gemeinsame GitHub-Repository mit `main` als Production Branch. Die [zentrale Projektübersicht](../NETLIFY_PROJECTS.md) enthält die Einstellungen. Netlify veröffentlicht das freigegebene statische E-Mail-Paket. Der Produktionsbuild schlägt fehl, wenn `projectIntake` aktiviert ist, weil der separate Node-Dienst für Anfragen auf einem eigenen Diensthost betrieben wird. Deploy Previews nutzen ebenfalls den E-Mail-Modus und liefern `noindex` aus. Für externe Vorschauen mit unveröffentlichten Inhalten den Zugriff im Netlify-Projekt beschränken.

Der folgende Befehl überprüft die öffentliche Projektadresse aus dem Repository-Root.

```powershell
npm --prefix step2automation run check:deployment -- --url=https://step2automation.netlify.app
```

## Lokale Staging-Umgebung

Die Website baut mit Node.js 24 eigenständig aus diesem Repository. `npm run package:staging` erzeugt das statische Verzeichnis `dist-staging/`. Die lokale Vorschau nutzt das Staging-Paket und bindet an `127.0.0.1`. Sie ist für redaktionelle und technische Abnahme auf dem Entwicklungsrechner vorgesehen.

```powershell
npm run build
npm test
npm run package:staging
npm run serve
```

Standardadresse ist `http://127.0.0.1:4176/`. Der lokale Projektanfragedienst verwendet einen temporären Ordner und speichert synthetische Anfragen für die Prüfung. Testreferenzen tragen im API-Ergebnis das Merkmal `preview`. Die Vorschau integriert einen simulierten Scanner. Staging-Testdaten im temporären Ordner laufen nach einer Stunde ab. Ein reguläres Schließen des Servers entfernt den Vorschauordner.

Ein gemeinsamer externer Staging-Host ist bisher nicht bestätigt. Für eine spätere Bereitstellung `dist-staging/` hinter Zugriffsschutz ausliefern und die Staging-Indexierungssperre beibehalten. Für die Abnahme des echten Anfragedienstes eine separate Konfiguration samt separatem Speicher und synthetischen Testdaten verwenden.

## Freigabe und statisches Produktionspaket

Für den Erststart auf der Netlify-Projektadresse ist der statische E-Mail-Modus gewählt. Projektanfragen richten sich an Carsten Glaesener unter `carsten@step2part.de`. Der Node-Dienst für Anfragen ist erst bei einem späteren Formularbetrieb erforderlich. Mit `domainReady: false` versieht der Build alle Seiten mit `noindex` und hält die Einträge der Sitemap zurück. Nach gesonderter Einrichtung und erfolgreichem HTTPS-Test der Unternehmensdomain `domainReady` im Repository auf `true` setzen. Der nächste Produktionsbuild erzeugt die Canonicals, hreflang-Verweise und Sitemap für `siteUrl`.

1. In `site.config.json` die freigegebene HTTPS-Domain, Kontaktadresse, Betreiber- und Adressdaten, Vertretung und geltende Register-/Umsatzsteuerangaben aus überprüften Quellen eintragen. Der Erststart verwendet `brandMode: "wordmark"` mit leerer `logoUrl`. Ein späterer Wechsel zu `brandMode: "image"` erfordert ein freigegebenes Original-Logo als lokales Asset unter `/assets/`.
2. Vollständiges Impressum und Datenschutzhinweise für beide Sprachen pflegen. Die entsprechenden Freigabewerte `brandApproved`, `contactConfirmed`, `legalApproved` und `privacyApproved` erst nach der tatsächlichen Freigabe setzen. Den Formularbetrieb separat anhand des konkreten Hostings prüfen. Wenn `projectIntake` für Produktion aktiv sein soll, nach Freigabe `intakeApproved` setzen.
3. Build, Tests und den Release-Validator ausführen. Nach bestandenem Validator das Paket `dist/` erzeugen und prüfen.
4. Auf den freigegebenen HTTPS-Host ausschließlich `dist/` als neuen DocumentRoot übertragen. Der Code des separaten Anfragedienstes und sein Speicher gehören außerhalb des Webroots auf den Diensthost.
5. Hosting-Status, TLS, Aufruf der deutschen und englischen Seiten, Canonicals, Sitemap, Weiterleitungen, gesetzte Response-Header und das Verhalten des Kontaktpfads überprüfen. Bei aktivierter Projektanfrage den Eingang einer synthetischen Anfrage über Reverse-Proxy, Scanner und interne Übergabe prüfen.

```powershell
npm run build
npm test
npm run validate:production
npm run package:production
```

Für Apache enthält der Build `.htaccess`. Prüfe, dass die Module und die vorgesehenen `AllowOverride`-Einstellungen wirksam sind. Hosts mit `_headers` können diese Datei unmittelbar verwenden. Bei nginx müssen die aus dem Build stammenden Response-Header und Weiterleitungen passend zur eingesetzten Serverkonfiguration übernommen werden. `index.html` in Verzeichnissen ausliefern und fehlende Seiten mit HTTP 404 behandeln. HSTS auf dem bestätigten HTTPS-Host prüfen. Der Kontaktbetrieb über die API erfordert einen Node-Dienst mit Reverse-Proxy.

- Apache erhält sieben exakte 301-Regeln über `mod_alias` und ein eigenes 404-Dokument. Für Netlify stellt `_redirects` alle sieben Altpfade per HTTP 301 zu. Die Inhalte der Zielseiten liegen im jeweiligen Verzeichnis als `index.html`. [Apache mod_alias](https://httpd.apache.org/docs/2.4/en/mod/mod_alias.html) · [Netlify Redirect Options](https://docs.netlify.com/manage/routing/redirects/redirect-options/)
- Für nginx `node tools/export-nginx.js --production` ausführen und die Ausgabe in den freigegebenen TLS-Serverblock übernehmen. Der Ausschnitt setzt Header, Weiterleitungen und zweisprachige 404-Antworten. Root, Zertifikat und bei freigegebenem Formular die separate Proxy-Route gehören zur Hostkonfiguration. Vor einem Reload die vollständige Konfiguration mit `nginx -t` validieren. [nginx HTTP-Kernmodul](https://nginx.org/en/docs/http/ngx_http_core_module.html)
- Nach dem Bereitstellen prüft `npm run check:deployment` alle erwarteten Inhalts- und Aliasrouten, HTTP-Header, Metadaten, Sitemap, robots.txt, 404-Antworten, relevante Dateien und den Status des Anfragedienstes auf der freigegebenen Domain. Der Befehl ruft Seiten und Status nur lesend ab. Für die lokale Vorschau `npm run check:deployment -- --staging` verwenden. Der direkte Proxy-, ClamAV- und Warteschlangentest mit einem abgestimmten synthetischen Eingang bleibt ein separater Abnahmeschritt.

Mit Freigabe ist ein statischer Erststart über den veröffentlichten E-Mail-Kontakt möglich. Dazu `projectIntake` vor dem Produktionsbuild auf `false` setzen, die Datenschutzhinweise für E-Mail-Kontakt auswählen und den API-Pfad am Host geschlossen halten. Der Rechner bleibt verfügbar. Für den Upload-Start `projectIntake` und `intakeApproved` erst nach der Betriebsabnahme aktivieren. Entwürfe mit `[[…]]`-Platzhaltern werden vom Produktionsbuild zurückgewiesen. [Rechtstexte zur Abstimmung](LEGAL_RELEASE_DRAFT.md)

## Separater Produktionsbetrieb der Projektanfrage

Den Dienst per `node services/inquiry/server.js` unter einem eigenen unprivilegierten POSIX-Dienstkonto starten. Er bindet auf Loopback. Halte den Datenpfad und seine übergeordneten Freigaben außerhalb von allen Webroots und Aliasen. Das private Verzeichnis muss vor dem Start mit Modus `0700` eingerichtet und Eigentum des Dienstkontos sein.

| Umgebungsvariable | Belegung |
| --- | --- |
| `STEP2AUTOMATION_INTAKE_ENABLED` | `true` nach Betriebsfreigabe |
| `STEP2AUTOMATION_INTAKE_ORIGIN` | Exakte freigegebene HTTPS-Origin ohne abschließenden Schrägstrich |
| `STEP2AUTOMATION_INTAKE_STORAGE` | Absoluter Pfad zu einem bestehenden privaten Verzeichnis außerhalb von Code und Webroots |
| `STEP2AUTOMATION_INTAKE_WEBROOT` | Absoluter Pfad zum veröffentlichten Webroot |
| `STEP2AUTOMATION_INTAKE_CLAMSCAN` | Absoluter Pfad zum freigegebenen lokalen ClamAV-Programm `clamscan` |
| `STEP2AUTOMATION_INTAKE_RETENTION_HOURS` | Bestätigte Löschfrist von 1 bis 8760 Stunden |
| `STEP2AUTOMATION_INTAKE_MAX_QUEUED` | Kapazitätsgrenze zwischen 1 und 10000 Vorgängen anhand des verfügbaren Speicherplatzes |
| `STEP2AUTOMATION_INTAKE_PORT` | Interner freier Loopback-Port |

ClamAV mit regelmäßig aktualisierten offiziellen Signaturen betreiben. Der Dienst testet den Scanner beim Start und prüft hochgeladene Anhänge vor Übernahme in die Warteschlange. Veraltete Signaturen, verschlüsselte Dateien und überschrittene interne Scangrenzen müssen in der konkreten Scanner-Installation zur Ablehnung führen. Scanner- und Proxy-Verhalten in der Zielumgebung prüfen. [ClamAV Scanning](https://docs.clamav.net/manual/Usage/Scanning.html)

Der Reverse-Proxy veröffentlicht ausschließlich die exakte Route `/api/project-request`. `GET` liefert den Status des Dienstes und `POST` nimmt Formularanfragen an. Ebenfalls auf dem Host einrichten und testen:

- Anfragerate und gleichzeitige Verbindungen pro tatsächlicher Client-Adresse begrenzen. Vertrauenswürdige Proxy-Kette prüfen, wenn ein CDN oder weiterer Proxy eingesetzt wird.
- Request-Größe auf 11 MiB begrenzen und kurze Client-Body-Timeouts wählen. Das Upstream-Lesetimeout muss die Verarbeitungszeit einschließlich eines Scans von bis zu 30 Sekunden abdecken.
- Zwischenspeicherung für diesen Pfad deaktivieren und Request-Bodies aus Protokollen, Tracing und Fehlerberichten ausschließen. Bei nginx `proxy_request_buffering off` und `proxy_http_version 1.1` setzen, um unnötige zusätzliche Upload-Kopien zu vermeiden.
- TLS am öffentlichen Host terminieren, die tatsächliche `Origin` weiterreichen und den Loopback-Port nicht ins öffentliche Netz exponieren.

## Interne Übergabe und Rollback

Eine erfolgreiche API-Referenz bestätigt die Übernahme in die private Warteschlange. Ein Vorgang enthält `request.json`, gegebenenfalls neutral benannte Anhänge, Eingangszeit und Ablaufzeit. Die Fachabteilung braucht einen internen Arbeitsablauf für Eingangskontrolle, Bearbeitung, dokumentierte Übergabe und Löschung. Der Dienst sendet keine Benachrichtigung. Ein freigegebener interner Prozess kann die Vorgangskennung übernehmen. Dateien über den geschützten Arbeitsplatz öffnen und Betreiberregeln für Rechte, Datenträgerverschlüsselung, Backup, Wiederherstellung und Löschung berücksichtigen.

Vor einer Bereitstellung das vorhandene Release einschließlich versteckter Dateien außerhalb des Webroots sichern. Das neue Paket in ein separates Release-Verzeichnis übertragen und den DocumentRoot nach der Prüfung atomar umschalten. Bei einem Fehler den vorherigen DocumentRoot wiederherstellen und die API bei Bedarf im Proxy deaktivieren. Die bestehende private Warteschlange bleibt unter Kontrolle des Betriebsteams und folgt weiterhin der freigegebenen Löschfrist.
