# Deployment und Rollback

## Statischer Erststart auf Netlify

Das Monorepo-Projekt ist für `step2calc-web` vorbereitet. Netlify baut mit `npm --prefix step2calc run package:netlify && npm --prefix step2calc test` und veröffentlicht `step2calc/dist`. Der Übergangsstand nutzt `domainReady: false`, sendet `noindex` als HTTP-Header und Meta-Angabe und liefert eine leere Sitemap. Canonicals und Domain-Metadaten werden erst für die bestätigte Unternehmensdomain erzeugt. Die [Netlify-Projektübersicht](../NETLIFY_PROJECTS.md) dokumentiert die Einrichtung.

Die Startseiten zeigen mit `homeScreenshotApproved: true` die freigegebene Aufnahme `feature-tree-light.png` mit zwei hervorgehobenen Bohrungen. HTML und Paket verwenden dieselbe Bildauswahl. Der vollständige Satz von Entwicklungsaufnahmen verlangt weiterhin `showDevelopmentMedia: true` und im Produktionsbuild `developmentMediaApproved: true`. Eine konfigurierte Bildmarke erfordert `logoApproved`. Im Netlify-Paket übernehmen erzwungene 301-Regeln die beiden rechtlichen Altpfade. Die Beta- und Anwendungsumgebungen haben eigene Deployments und Freigaben.

## Bestehende Infrastruktur

Das Website-Repository `step2part/step2calc_Website` ist unabhängig von der Anwendung `step2calc/step2calc`. Der Build verwendet den bestehenden Node-Einstieg und erzeugt statische Seiten, Apache-Regeln und `_headers` für kompatible Hosts. `step2industrie` und `step2automation` nutzen denselben Grundaufbau für Build und Release-Gates. `step2part` ergänzt zweisprachige Verzeichnisse, statische Routen, nginx-Konfiguration und eine eigene CI-Validierung ohne automatische Website-Umschaltung. Diese Repositories dienen als Vergleich für die vorhandene Gruppeninfrastruktur. Ein gemeinsamer CMS- oder Analytics-Dienst war für die Calc-Website im Bestand nicht belegbar.

| Ziel | Befund am 6. Dezember 2026 |
| --- | --- |
| `step2calc.de` und `www.step2calc.de` | Autoritative Nameserver `ns5.kasserver.com` und `ns6.kasserver.com`. Apex A `85.13.152.95`, www per CNAME `w021bb1b.kasserver.com` auf dieselbe ALL-INKL-IP. Das im KAS erneuerte Let's-Encrypt-Zertifikat enthält beide Namen, ist bis 6. März 2027 gültig und wurde bei beiden HTTPS-Aufrufen mit HTTP 200 verifiziert. [RIPE-Netzzuordnung](https://rdap.db.ripe.net/ip/85.13.152.95) |
| `beta.step2calc.de` | Bestehende Anwendung über HTTPS erreichbar, öffentliche Versionsinfo `2.0.0` mit Revision `353e7113`. |
| `app.step2calc.de` | Öffentliche HTTPS-Abfrage scheiterte. Der aktuelle Anwendungsbericht dokumentiert keine APP-Veröffentlichung. |
| Netcup | Die vorhandenen Unterlagen betreffen einen teilweise vorbereiteten Anwendungsumzug und ein anderes Produkt auf Netcup. Für die Marketingwebsite fehlen ein zugeordnetes Webhosting-Produkt oder ein bestätigter Server-VHost sowie ein berechtigter Zugriff. [Netcup CCP](https://www.netcup.com/en/helpcenter/documentation/general/managing-the-ccp) |
| Netlify | Das Marketingprojekt `step2calc` ist mit `step2part/step2calc_Website` und `step2calc.netlify.app` verbunden. Die Domainverwaltung zeigt nur die Netlify-Subdomain. Projektvorschauen sind auf Team-Login gestellt, Produktionssichtbarkeit bleibt öffentlich. [Netlify-Projekt](https://app.netlify.com/projects/step2calc/) |

Die Anwendungsdeployment-Dokumentation im Checkout `G:/step2calc`, darunter `AGENTS.md`, `docs/deployment/HETZNER_MANUAL_BETA_RELEASE.md` und `docs/deployment/netcup-migration.md`, beschreibt separate APP-/Beta-Abläufe. Diese Website-Aufgabe hat keine Änderungen an diesen Umgebungen vorgenommen.

## TLS am aktuellen Host wiederherstellen

Am 6. Dezember 2026 wurde im ALL-INKL KAS für den bestehenden Domain-VHost ein Let's-Encrypt-Zertifikat beantragt. Nach der Ausstellung bestanden bei Apex und www die Zertifikats- und Hostnamenprüfung. Der Webroot und die DNS-Ziele des bestehenden Hosts blieben erhalten. [ALL-INKL-Anleitung](https://all-inkl.com/en/support/tutorials/kas/ssl-schutz/ssl-zertifikat/einbindung-lets-encrypt-zertifikat_470.html)

Ein späterer Umzug zu Netcup benötigt einen konkret bestätigten Zielhost sowie eine eigene Freigabe für den DNS-Wechsel. Die dokumentierte Beta- und APP-Infrastruktur ist getrennt davon. [Externe Domains bei Netcup](https://www.netcup.com/de/helpcenter/dokumentation/webhosting/externe-domains) · [SSL bei Netcup](https://www.netcup.com/de/helpcenter/dokumentation/webhosting/ssl-verschluesselung-webhosting)

## Geschütztes Staging vorbereiten

`npm run package:staging` erzeugt `staging-dist/webroot` und eine separate nginx-VHost-Vorlage. Das Paket verwendet die Asset-Auswahlliste des Website-Builds. Es enthält `noindex`, eine leere Sitemap, `private, no-store` und deaktivierten Kontakt. Die Paketierung schreibt weder an der normalen Vorschau noch an `dist`.

1. Einen separaten HTTPS-Hostname und Webroot im bestätigten Hosting-Produkt einrichten. Die dokumentierten App-Staging-Adressen sind für die Anwendung vorgesehen. Sie zeigen weiterhin auf ALL-INKL und liefern bei der TLS-Hostnamenprüfung einen Fehler.
2. Schutz am gesamten HTTPS-VHost einrichten, einschließlich CSS, Bildern, Sitemap und robots.txt. Auf einem eigenen nginx-Host die Paketvorlage mit dem bestätigten Namen und echten Pfaden verwenden. Die Anmeldedatei liegt außerhalb des Webroots. Bei Netcup Webhosting den Schutz in der tatsächlichen Hostingkonfiguration einschließlich statischer Direktbedienung prüfen. Das Paket enthält für Apache mit aktiver `.htaccess` zunächst `Require all denied`. Diese Sperre erst nach erfolgreicher Prüfung des hostseitigen Zugriffsschutzes durch dessen konkrete Konfiguration ersetzen.
3. TLS und Zugriffsschutz zunächst mit einer neutralen Testdatei prüfen. Beim Upload nur `staging-dist/webroot` als Website-Projektinhalt verwenden. Das nginx-Beispiel und Zugangsdaten bleiben außerhalb.
4. Anonymen Zugriff auf DE/EN, Stylesheet, Bild und Sitemap blockieren. Authentifizierte Aufrufe müssen HTTP 200 mit `noindex` und `private, no-store` erhalten. Zertifikatsprüfung aktiv lassen. `/site.config.json` und interne Berichte dürfen auch angemeldet nicht abrufbar sein.

Der Netlify-Draft vom 6. Dezember 2026 ist für angemeldete Teammitglieder erreichbar. Bei der Abnahme lieferten Startseiten, CSS, Produktbild, robots.txt und Sitemap für anonyme Aufrufe HTTP 401. Die deutsche und englische Startseite wurden mit Team-Login im Browser geöffnet. Die veröffentlichte Netlify-Startseite hatte vor und nach dem Draft denselben SHA-256-Wert. [Geschützte Vorschau](https://6b1598c9ca58c2edc89f3fd8--step2calc.netlify.app/) · [Deploy-Protokoll](https://app.netlify.com/projects/step2calc/deploys/6b1598c9ca58c2edc89f3fd8)

Netlify Deploy Previews werden mit `npm run preview:step2calc` aus dem Repository gebaut und veröffentlichen `step2calc/staging-dist/webroot`. Der Zugriffsschutz wird am Netlify-Projekt konfiguriert. [Netlify Deploy Previews](https://docs.netlify.com/deploy/deploy-types/deploy-previews/)

## Lokal prüfen

```powershell
npm run build
npm test
npm run serve
```

Der lokale Standardport ist `4175`. Der Server lauscht auf `127.0.0.1` und verwendet die erzeugten Header. Er liefert die im Routenverzeichnis registrierten Seiten, öffentliche Assets, robots.txt und Sitemap aus. Die lokale Vorschau sendet `noindex, nofollow`. Die `.html`-Einstiege für Impressum und Datenschutz bleiben als kompatible Altpfade erhalten.

## Freigegebenes Website-Release

Die konkreten DNS-Ziele, bestätigten Hosting-Befunde und noch fehlenden Rechts- und Produktfreigaben für die Netlify-Produktivschaltung stehen in [NETLIFY_CUTOVER.md](NETLIFY_CUTOVER.md).

1. Betreiber, erreichbaren Kontakt und die freigegebenen deutschen und englischen Rechtsinhalte in `site.config.json` pflegen. Für den Unternehmensdomain-Wechsel die bestätigte HTTPS-Origin setzen und `domainReady` aktivieren. `productMediaApproved` bezieht sich auf den tatsächlich ausgewählten Medienumfang. Originalaufnahmen erst nach Prüfung ihrer Veröffentlichungsrechte und sichtbaren Daten aufnehmen.
2. `npm run build`, `npm test` und `npm run validate:production` ausführen. Für Netlify den Git-Deploy auf `main` verwenden. `npm run package:production` erzeugt das Paket für weitere kompatible statische Hosts.
3. Ausschließlich `dist` für das freigegebene Release verwenden. Bei Apache `mod_headers`, `mod_rewrite`, `mod_deflate` und die passenden `AllowOverride`-Freigaben prüfen. Hosting mit `_headers` und `_redirects` verarbeitet die dort erzeugten Regeln. TLS und HTTP→HTTPS am Hoster einrichten und für beide gewünschten Hostnamen prüfen.
4. Im Zielhosting Startseite, Sprachwechsel, DE/EN-Canonical und `hreflang`, Sitemap, Crawlerzugriff, Altpfade, Kontakt, Fehlerseiten, Headergröße und tatsächliche Sicherheitsheader prüfen. Lighthouse ausführen und Score, Gerät, Datum und URL protokollieren.
5. Den zuletzt funktionierenden Webroot außerhalb der Auslieferung sichern. Nach Freigabe durch den zuständigen Betreiber auf den versionierten neuen Webroot umschalten. Status, Redirects, TLS und zentrale Nutzerwege danach extern prüfen.

## Rollback

Auf den vorherigen statischen Webroot und die zugehörigen Host-Regeln zurückschalten. Danach TLS, Startseite, Sprachvarianten, vorhandene Weiterleitungen und Rechtstexte erneut prüfen. Datenbank, Anwendungsdeployments und Produkt-DNS werden über ihre separaten Betriebsabläufe gesteuert.
