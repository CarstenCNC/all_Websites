# DNS für die Netlify-Websites bei ALL-INKL

Stand 13. Dezember 2026. Die Domains und ihre DNS-Zonen liegen bei ALL-INKL. Die Zuordnung zu den einzelnen Netlify-Projekten steht in der [Projektübersicht](NETLIFY_PROJECTS.md).

## Beobachteter Stand

Am 13. Dezember lieferten step2automation, WERK-AI Player und WERK-AI Studio ihre Websites über HTTPS unter `www` aus. Aufrufe über HTTP sowie über die Stammdomain erreichten dieselbe Website mit Status 200. Bei STEP2 Industries führen beide Schreibweisen zu `https://step2industries.de/`.

Die neue STEP2part-Website ist unter [www.step2part.de](https://www.step2part.de/) per HTTPS erreichbar. Beide autoritativen Nameserver sowie Google und Cloudflare bestätigten die neuen Webziele. Der lokale DNS-Resolver lieferte während der Prüfung noch die vorherige IP-Adresse 85.13.144.217 aus seinem Cache. Die TTL beträgt zwei Stunden. Die DNS-Zone wird weiterhin im alten KAS verwaltet.

Die Domain von step2elox zeigt weiterhin auf die bisherige WordPress-Website. Die Umschaltung ist zurückgestellt. [Neue STEP2elox-Website](https://step2elox-web.netlify.app/)

Die autoritativen Nameserver heißen `ns5.kasserver.com` und `ns6.kasserver.com`.

| Website | Stammdomain und öffentlicher DNS-Stand | `www` und HTTPS | Primärdomain für Netlify |
| --- | --- | --- | --- |
| step2part | `step2part.de`, A `75.2.60.5` | `www` CNAME `step2part-web.netlify.app.`, HTTPS 200 für Startseite und Maschinenpark. Das Zertifikat gilt für beide Namen. | `www.step2part.de` |
| step2automation | `step2automation.de`, A `75.2.60.5` | `www` CNAME `step2automation.netlify.app.`, HTTPS 200 | `www.step2automation.de` |
| STEP2 Calc | `step2calc.de`, A `75.2.60.5` (vorher `85.13.152.95`) | `www` CNAME `step2calc-web.netlify.app.` (vorher `w021bb1b.kasserver.com.`), HTTPS 200 | `www.step2calc.de` |
| STEP2 Industries | `step2industries.de`, A `75.2.60.5` (vorher `85.13.152.95`). Beide autoritativen ALL-INKL-Nameserver bestätigen die neuen Webziele. | `www` hat einen eigenen CNAME auf `step2industries.netlify.app.` (vorher über den Wildcard-CNAME). Am Netlify-Ziel antwortete die Hauptdomain per HTTPS mit 200. Das Zertifikat gilt für beide Namen. HTTP auf der Hauptdomain und HTTPS auf `www` leiteten per 301 auf die HTTPS-Hauptdomain weiter. Bei `www` blieben Pfad und Query-Parameter erhalten. | `step2industries.de` ist im Netlify-Projekt `step2industries` als Hauptdomain eingetragen. |
| step2elox | `step2elox.de`, A `85.13.144.217`, MX `10 w01e2562.kasserver.com.` | `www` A `85.13.144.217`, HTTPS 301 auf die Stammdomain, dort 200 beim WordPress-Auftritt | `step2elox.de` ist im Projekt `step2elox-web` zugeordnet. |
| WERK-CORE | `werk-core.de`, A `75.2.60.5` (vorher `85.13.152.95`) | `www` CNAME `werk-core-web.netlify.app.` (vorher A `62.83.129.49`), HTTPS 200 | `www.werk-core.de` |
| WERK-AI Player | `werk-ai-player.de`, A `75.2.60.5` | `www` CNAME `werk-ai-player.netlify.app.`, HTTPS 200 auf `/de/` | `www.werk-ai-player.de` |
| WERK-AI Studio | `werk-ai-studio.de`, A `75.2.60.5` | `www` CNAME `werk-ai-studio.netlify.app.`, HTTPS 200 | `www.werk-ai-studio.de` |

Die öffentlichen DNS- und HTTPS-Werte für step2elox wurden am 13. Dezember 2026 erneut geprüft. Der Kontakt `office@step2part.de` verwendet die bereits vorhandene Mailroute der step2part-Domain. Für den Netlify-Start sind keine Änderungen an den E-Mail-Zonen vorgesehen.

Die Bestandsprojekte [step2part-vorschau](https://step2part-vorschau.netlify.app/) und [step2calc](https://step2calc.netlify.app/) antworteten mit HTTP 200 über Netlify. Die Projektunterlagen ordnen diese Adressen früheren Repository-Verknüpfungen zu. Für die spätere DNS-Zuordnung gilt ausschließlich die im vorgesehenen Monorepo-Projekt bestätigte `.netlify.app`-Adresse. [step2part-Bestand](step2part/docs/DEPLOYMENT.md), [STEP2-Calc-Bestand](step2calc/DEPLOYMENT.md)

## DNS-Einträge für die ausstehende Umschaltung von STEP2elox

Im ALL-INKL-KAS unter **Tools → DNS-Einstellungen** die bestehende Zone öffnen. Für die Stammdomain den A-Eintrag mit leerem Namen bearbeiten. Einen bestehenden A-Eintrag mit dem exakten Namen `www` durch den CNAME ersetzen. Falls `www` bisher den Wildcard-Eintrag verwendet, einen eigenen CNAME anlegen. Die Wildcard und die E-Mail-Einträge behalten ihre Werte.

| Zone | Name im KAS | Typ | Data | Prio |
| --- | --- | --- | --- | --- |
| `step2elox.de` (später) | *(leer)* | A | `75.2.60.5` | 0 |
| `step2elox.de` (später) | `www` | CNAME | `step2elox-web.netlify.app.` | 0 |

Die Netlify-Zielnamen gehören nur ins DNS. Bei den sieben bereits umgezogenen Websites leiten die Produktionsadressen unter `netlify.app` auf die Firmenadressen weiter. Für STEP2elox die Weiterleitung erst nach der Prüfung der neuen Website mit gültigem HTTPS aktivieren.

## Spätere Umschaltung durch den Betreiber

1. Das jeweilige Projekt mit dem Monorepo verbinden und den Produktionsbuild samt Inhalt und Canonicals auf der Netlify-Projektadresse überprüfen. Unter **Domain management → Production domains** die bestätigte Unternehmensdomain hinzufügen und die zum Build passende Primärdomain einstellen. Netlify legt für Apex und `www` beide Namen an. Unter **Pending DNS verification** die für dieses Projekt angezeigten Zielwerte erfassen. [Externe DNS-Einrichtung bei Netlify](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/)
2. Im ALL-INKL KAS unter **Tools → DNS-Einstellungen** die bisherige Zone einschließlich Zielwerten und TTL für eine mögliche Rückschaltung sichern. Vor der Umschaltung überprüfen, ob der Mailpfad über eine vom Website-A-Record abhängige Adresse läuft. Bei step2part zeigt MX in der öffentlichen Abfrage auf `step2part-de.mail.protection.outlook.com.`. Die übrigen auflösbaren Website-Zonen lieferten MX-Ziele unter `kasserver.com`. Maßgeblich für den E-Mail-Betrieb bleibt die vorhandene Konfiguration. [ALL-INKL-Anleitung zum A-Record](https://all-inkl.com/wichtig/anleitungen/kas/tools/dns-werkzeuge/a-record-fuer-domain-aendern_241.html)
3. Für das Netlify-Standardnetz ist der dokumentierte Apex-A-Zielwert `75.2.60.5`. Für `www` den CNAME auf die bestätigte Projektadresse `<projekt>.netlify.app.` setzen. Das abschließende Zeichen im KAS ist ein Punkt. Die projektspezifische Netlify-Anzeige hat Vorrang. Beim A-Record-Wechsel die KAS-Option zur Änderung des Wildcard-A-Records abwählen. Konkurrierende A-, AAAA- oder CNAME-Einträge nur an den beiden Website-Namen prüfen und bei der Umschaltung passend ersetzen. NS, MX, SPF, DKIM, DMARC, übrige TXT-Einträge und andere Hostnamen bleiben für ihre bestehenden Dienste erhalten. [ALL-INKL-Anleitung zum CNAME](https://all-inkl.com/wichtig/anleitungen/kas/tools/dns-werkzeuge/cname_178.html), [Netlify-DNS-Zielwerte](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/)
4. Nach der DNS-Propagation die Domainverifikation und TLS-Bereitstellung im Netlify-Projekt prüfen. Per HTTPS beide Website-Namen aufrufen und Weiterleitung, Indexierung, Site-Identität, `robots.txt` und `sitemap.xml` mit der Primärdomain abgleichen. Stoppt die Zertifikatsausstellung, den projektbezogenen DNS-Status und bestehende CAA- bzw. veraltete A-/AAAA-Einträge prüfen. [Netlify-Hilfe zu TLS](https://docs.netlify.com/manage/domains/troubleshooting/troubleshoot-ssl-and-https/)
5. In der [Projektübersicht](NETLIFY_PROJECTS.md) pro Projekt die tatsächliche Netlify-Adresse, die beiden freigegebenen DNS-Ziele, die Primärdomain und das Prüfdatum erfassen. Bei einer erforderlichen DNS-Rückschaltung die gesicherten Website-Datensätze der betroffenen Domain wiederherstellen und die TTL abwarten. Für einen reinen Versionsrollback die vorherige erfolgreiche Version im jeweiligen Netlify-Projekt veröffentlichen. [Netlify-Rollback](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/#rollbacks)

## Anwendungs- und Staging-Hosts

- `app.step2calc.de` und `beta.step2calc.de` lösten beide auf `91.99.214.249` auf. Sie gehören zum separaten Calc-Anwendungsbetrieb. [STEP2-Calc-Anwendungszuordnung](step2calc/DEPLOYMENT.md)
- `www.app.werk-core.de` löste auf `62.83.129.49` auf und antwortete per HTTPS mit 200. `app.werk-core.de` verwies per CNAME auf `w021bb1b.kasserver.com.` und lieferte einen abweichenden TLS-Zertifikatsnamen. Für den Website-Umzug zählen ausschließlich `werk-core.de` und `www.werk-core.de`. [WERK-CORE-Anwendungszuordnung](WERK-core/DEPLOYMENT.md)
- `staging.step2part.de` ist in der bestehenden Dokumentation als eigene Vorschau bei ALL-INKL erfasst. [step2part-Staging](step2part/docs/DEPLOYMENT.md)
