# Deployment der WERK-CORE-Website

## Unabhängige Auslieferung über Netlify

Netlify baut den öffentlichen Marketingauftritt im Projekt `werk-core-web` aus dem Produktionsbranch `main`. Das Base Directory bleibt leer, das Package Directory ist `WERK-core`. Die [netlify.toml](netlify.toml) veröffentlicht ausschließlich `WERK-core/dist`. [Netlify-Projektübersicht](../NETLIFY_PROJECTS.md)

Der vorliegende Produktionsstand verwendet die zweisprachigen Anbieter- und Datenschutzangaben in [content/legal.json](content/legal.json). `approved` muss für jedes veröffentlichte Rechtstextpaket `true` sein. Netlify kann die Fassung bei Bedarf über `WERK_CORE_LEGAL_JSON` ersetzen. Die lokale Datei `release/legal.json` wird ebenfalls als freigabepflichtige Überschreibung unterstützt.

Die Domain `www.werk-core.de` ist freigegeben. `domainReady: true` aktiviert im Produktionsbuild Canonicals, Sprachalternativen und Sitemap. Vorschau und nicht freigegebene Konfigurationen bleiben für Suchmaschinen gesperrt.

Die [gemeinsamen B2B-AGB](../legal/terms/) werden unabhängig von den Anbieter- und Datenschutzangaben eingebunden. Der Build prüft die Prüfsummen von Text und PDFs und übernimmt die beiden PDFs nach `/legal/terms/`. Von 86 Sprachseiten erscheinen 84 in der Produktionssitemap. Die AGB unter `/agb/` und `/en/terms-and-conditions/` tragen `noindex, follow`. Vor der Bereitstellung die Links in den Fußzeilen, den Sprachwechsel und beide PDF-Downloads prüfen. Für die PDFs sind `Content-Type: application/pdf` und `X-Robots-Tag: noindex` vorgesehen.

Die öffentlichen Kontaktlinks führen zu `carsten@step2part.de` für Anfragen und Demos sowie zu `office@step2part.de` für Datenschutz. Der Zugang der Firmenkunden bleibt eine direkte Verlinkung auf `www.app.werk-core.de`. Die Website enthält eine statische Demo mit Beispieldaten. `screenshotsApproved` bleibt bis zur gesonderten Medienfreigabe auf `false`. In diesem Zustand zeigt die Startseite die mit ImageGen erstellte vernetzte Fabrik. Die Lösungsseite verwendet die CNC-Illustration.

## Beobachteter Betrieb am 6. Dezember 2026

| Adresse | Prüfung |
| --- | --- |
| `https://www.werk-core.de/` | HTTPS 200. Caddy leitet an nginx weiter. Die bestehende Website ist ein statischer Next.js-Export aus der Anwendungs-Repository. |
| `https://werk-core.de/` | HTTPS 301 auf `https://www.werk-core.de/`. Die Anwendungsdokumentation beschreibt die Weiterleitung beim Domainanbieter ALL-INKL. |
| `https://www.app.werk-core.de/` | HTTPS 200. Im Browser führt die Adresse zur Firmenanmeldung unter `/app`. Der öffentliche Link der alten Website verwendet diese Adresse. Beobachtete App-Version 0.4.10. |
| `https://app.werk-core.de/` | Abweichendes DNS-Ziel. Die TLS-Prüfung mit dem Standard-Zertifikatsspeicher schlug fehl. |
| `/api/v1/auth/session` | Website-Host 404. App-Host ohne Kundensitzung 401 und `Cache-Control: no-store`. |

Die Netcup-Anwendungsinstallation ist in `infrastructure/compose.production.yml`, `infrastructure/Caddyfile` und `docs/deployment/company-installation.md` der [Anwendungs-Repository](https://github.com/step2part/Werk-Core) dokumentiert. Sie liefert die alte Website als eigenes Image innerhalb des Firmen-Releasepakets aus. Eine unabhängige Website-Auslieferung benötigt eine eigene Freigabe und einen unabhängig umschaltbaren Document Root oder ein gleichwertiges statisches Release-Ziel.

## Zuständigkeiten der Hosts

| Bereich | Auslieferung |
| --- | --- |
| Öffentliche Website | Statischer Build aus diesem Projekt, öffentlich unter `www.werk-core.de`, mit eigener Versionshistorie und ausschließlich lesendem Webserver. |
| Anmeldung und Anwendung | Link auf die konfigurierte HTTPS-Adresse, standardmäßig `https://www.app.werk-core.de/`. Anmeldeformular, Session-Cookie, Lizenz und Anmeldung befinden sich in der bestehenden Anwendung. |
| Agenten, API, Kundendaten | Betrieb und Updates nach dem Verfahren der Anwendungsinstallation. Der Website-Host erhält ausschließlich `dist/` und besitzt keine App-Netzfreigabe, App-Konfiguration oder App-Zugangsdaten. |
| Vorschau | Eigener stagingfähiger Host mit Zugriffsschutz per IP-Freigabe oder HTTP-Authentifizierung und Preview-Build. |

Ein Weiterleitungslink erfordert weder gemeinsame Cookies noch CORS oder einen Reverse Proxy zur Anwendungs-API. Für den Umstieg auf eine netcup-interne getrennte Instanz kann der aktuelle DNS-Stand erhalten bleiben, sofern der vorhandene öffentliche Caddy-Host den statischen Dienst erreicht. Bei einem separaten Hostingziel sind A- und AAAA-Einträge des Website-Hosts beim zuständigen DNS-Anbieter und die TLS-Validierung zu prüfen. Der App-Hostname bleibt der Anwendung zugeordnet. Die Stammdomain behält ihre Weiterleitung zur kanonischen HTTPS-Adresse.

Die App verwendet für „Zur Produktseite“ derzeit `/`, was auf dem App-Host erneut zur Anmeldung führt. Bei der nächsten freigegebenen App-Veröffentlichung diesen Link auf `https://www.werk-core.de/` umstellen und die Rücknavigation prüfen. Die Website verwendet bereits den bestätigten App-Einstieg.

## Lokaler Build und Freigabe

1. Node-Version und Projektbefehle aus `README.md` übernehmen. Mit `npm test` den Build und die integrierten Prüfungen ausführen.
2. `npm run build` erzeugt die Vorschau in `dist/`. Vorschauzugänge über HTTPS sichern. `noindex` dient der Suchmaschinensteuerung. Pflichtangaben und personenbezogene Inhalte gehören ausschließlich in eine für den jeweiligen Einsatz freigegebene Umgebung.
3. Rechtsverantwortliche prüfen Änderungen an Anbieterkennzeichnung, Datenschutzerklärung und ihren beiden Sprachfassungen. Die versionierte Fassung liegt in `content/legal.json`. Lokale Builds können bei Bedarf eine freigegebene `release/legal.json` verwenden. Bei Änderung der App-Adresse `SITE_APP_URL` auf den bestätigten HTTPS-Einstieg setzen.
4. `npm run release` für `https://www.werk-core.de` ausführen. Nur das Ergebnis unter `dist/` einschließlich der erforderlichen Hostkonfiguration verpacken. Dem Paket eine Prüfsumme, die Website-Version aus `CHANGELOG.md` und den zugehörigen Quellstand zuordnen. Die bisherige Website und Proxy-Konfiguration vor der Umschaltung datiert sichern.
5. Das geprüfte Paket in einen neuen, außerhalb weiterer Projekte liegenden Release-Pfad übertragen. `dist/` enthält das gesamte öffentliche Artefakt. Rechtstextquelle, Repository-Historie, Build-Quellen, Vorschaukonfiguration, Screenshots mit Echtdaten und Anwendungsdateien bleiben außerhalb des Website-Webroots.

Die Rechtstextdatei erwartet für `imprint` und `privacy` jeweils die Abschnitte beider Sprachfassungen. Jeder Abschnitt enthält eine Überschrift und Klartext. Das folgende Format zeigt ausschließlich Platzhalter. `approved` erst nach der tatsächlichen Freigabe auf `true` setzen.

```json
{
  "approved": false,
  "domainReady": false,
  "screenshotsApproved": false,
  "imprint": {
    "de": [{"title": "…", "text": "…"}],
    "en": [{"title": "…", "text": "…"}]
  },
  "privacy": {
    "de": [{"title": "…", "text": "…"}],
    "en": [{"title": "…", "text": "…"}]
  }
}
```

## Netcup mit Caddy und nginx

Das Beispiel [`deploy/nginx.conf.example`](deploy/nginx.conf.example) setzt eine nginx-Instanz auf dem Proxy-Host voraus. In dieser Variante liest nginx die Dateien unter `/srv/werk-core-website/current`. Der Link `current` verweist auf ein freigegebenes, versioniertes Verzeichnis unter `/srv/werk-core-website/releases/`. Der nginx-Dienst läuft mit ausschließlich lesendem Zugriff. Bei Caddy im bestehenden Docker-Netz ist Loopback dessen eigener Container. In diesem Fall betreibt der Website-Stack die statische nginx-Instanz auf einem dedizierten Proxy-Netz und verbindet Caddy mit diesem Netz. nginx hört dann im Container auf dessen internem Interface und Port. Es wird kein Direktport veröffentlicht.

Der freigegebene Caddy-Host für die Website erhält als einziges Ziel den unabhängigen statischen Dienst. Beispiel für Caddy und nginx auf demselben Host.

```caddy
www.werk-core.de {
    encode zstd gzip
    header Strict-Transport-Security "max-age=31536000"
    reverse_proxy 127.0.0.1:8086
}
```

Vor der Umschaltung die neue Konfiguration mit `nginx -t` und `caddy validate` prüfen. Der bestehende App-Installationsmanager schreibt die bisherige Website-Site-Datei und kann ihr Image bei Updates ersetzen. Den Besitz des Website-VHosts im bestehenden Freigabeprozess eindeutig übergeben. Im aktiven Caddy darf genau eine Site-Konfiguration für `www.werk-core.de` gelten. Die App-Zuordnung bleibt in ihrem eigenen VHost. Ein Test des nächsten App-Updates im Staging bestätigt, dass dieser die unabhängige Website nicht überschreibt. [Anwendungsinstallation](https://github.com/step2part/Werk-Core/blob/main/docs/deployment/company-installation.md)

Auf einem Apache-Webspace aktiviert `dist/.htaccess` die Fehlerseite, Header und Weiterleitungen. Der Host benötigt `mod_rewrite`, `mod_headers`, `AllowOverride` für `FileInfo`, `Indexes` und die verwendeten `Options` sowie optional `mod_deflate`. Bei einem statischen Dienst mit `_headers` wird `dist/_headers` ausgewertet. Dort Weiterleitungen für `/impressum.html` und `/datenschutz.html` separat auf die Verzeichnisrouten konfigurieren und die SPA-Fallback-Regel weglassen. Die CSP erlaubt Ressourcen und Verbindungen auf demselben Ursprung und sperrt Formularübermittlungen. Pro Hosttyp die tatsächlich ausgelieferten Antwort-Header kontrollieren. HSTS am HTTPS-Proxy für die Website einstellen.

## Abnahme und Rollback

- Alle freigegebenen Seiten und ihre Sprachwechsel prüfen. Die Startseite und die Rechtsseiten müssen 200 liefern, unbekannte Routen und `/api/` 404. Die alten `.html`-Rechtsrouten leiten zur passenden Verzeichnisroute weiter. Die vorhandenen Kontakt- und Demo-Links öffnen bei Bedarf einen E-Mail-Entwurf. Testnachrichten nur im freigegebenen Kontext absenden.
- Produktions-Sitemap, robots.txt, Canonicals, `hreflang`, OG-Bild, Content-Type, CSP, HSTS und Cache-Header prüfen. Die statische Demo ohne Anmeldung durchspielen und im Browser-Netzwerkprotokoll prüfen, ob sie beim Wechsel der Schritte ohne Requests auskommt. Die App-Weiterleitung und App-Sitzungsantwort getrennt prüfen.
- Metadaten und sichtbaren Stand der Veröffentlichung mit dem freigegebenen Artefakt vergleichen. Deployzeit, Version, Freigabe und Prüfsumme protokollieren.
- Bei einem Fehler `current` auf das letzte geprüfte Release zurückschalten. Falls der VHost geändert wurde, die gesicherte entsprechende Konfiguration prüfen und neu laden. Bei einem zusätzlichen CDN HTML-Cache leeren und Kernrouten, Weiterleitungen, TLS und App-Zugang erneut prüfen. Ein Website-Rollback verwendet ausschließlich statische Releases und die Website-VHost-Konfiguration. Datenbanksicherungen und Lizenzstand werden im separaten Wiederherstellungsverfahren der Anwendung bearbeitet.

Beispiele für lesende Kontrollen nach einem freigegebenen Rollout.

```powershell
curl.exe -fsSI https://www.werk-core.de/
curl.exe -fsS https://www.werk-core.de/robots.txt
curl.exe -fsS https://www.werk-core.de/sitemap.xml
curl.exe -sSI https://www.werk-core.de/api/v1/auth/session
curl.exe -sSI https://www.app.werk-core.de/
```

Diese Umsetzung umfasst den lokalen Website-Build und die Vorlagen für den Betrieb. Ein produktiver Rollout, DNS-Änderungen und die netcup-seitige Umschaltung erfolgen nach Betreiberfreigabe.
