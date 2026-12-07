# DNS für die Netlify-Websites bei ALL-INKL

Stand 6. Dezember 2026. Die Domains und ihre DNS-Zonen bleiben bei ALL-INKL. Die Erhebung bestand aus öffentlichen, lesenden DNS- und HTTPS-Abfragen. DNS-Zielwerte für die Monorepo-Projekte werden nach Einrichtung des jeweiligen Netlify-Projekts aus dessen Domainverwaltung übernommen. Den Projektstatus führt [NETLIFY_PROJECTS.md](NETLIFY_PROJECTS.md).

## Beobachteter Stand

Nachtrag vom 7. Dezember 2026. Das Monorepo-Projekt für step2part ist unter [step2part-web.netlify.app](https://step2part-web.netlify.app/) erreichbar. Die Unternehmensdomain ist dem neuen Projekt noch nicht zugeordnet. Für einen späteren Cutover die projektbezogenen DNS-Vorgaben erst nach Hinzufügen der Domain im Netlify-Dashboard erfassen.

Für die auflösbaren Stammdomains lieferte Google Public DNS die ALL-INKL-Nameserver `ns5.kasserver.com` und `ns6.kasserver.com`. Bei den aufgeführten Website-Hosts gab es keine IPv6-Adresse.

| Website | Stammdomain und öffentlicher DNS-Stand | `www` und HTTPS | Primärdomain für Netlify |
| --- | --- | --- | --- |
| step2part | `step2part.de`, A `85.13.144.217` | `www` A `85.13.144.217`, HTTPS 301 auf die Stammdomain, dort 200 | `step2part.de` gemäß Website-Canonicals |
| step2automation | `step2automation.de` ist in `site.config.json` belegt. Public DNS antwortete für Stammdomain und `www` mit NXDOMAIN. | Öffentliche Domainverknüpfung offen | `step2automation.de` nach Betreiberbestätigung und Bereitstellung der Zone |
| STEP2 Calc | `step2calc.de`, A `85.13.152.95` | `www` CNAME `w021bb1b.kasserver.com.`, beide HTTPS 200 | Bestätigung für die Marketingwebsite steht aus. `site.config.json` enthält noch keine Produktions-URL. |
| STEP2 Industries | Öffentliche Domain offen. `step2industries.de` und `step2industrie.de` stehen als Kandidaten in der Projektdokumentation. Stammdomains und `www` antworteten mit NXDOMAIN. | Öffentliche Domainverknüpfung offen | Betreiber bestätigt und hinterlegt die eigene Website-Domain |
| step2elox | `step2elox.de`, A `85.13.144.217` | `www` A `85.13.144.217`, HTTPS 301 auf die Stammdomain, dort 200 | Bestehender Auftritt. Im Monorepo liegt dafür kein Website-Projekt vor. |
| WERK-CORE | `werk-core.de`, A `85.13.152.95` | `www` A `62.83.129.49`, Stammdomain HTTPS 301 auf `www`, dort 200 | `www.werk-core.de` gemäß bestehendem Auftritt und Website-Canonicals |

Die Bestandsprojekte [step2part-vorschau](https://step2part-vorschau.netlify.app/) und [step2calc](https://step2calc.netlify.app/) antworteten mit HTTP 200 über Netlify. Die Projektunterlagen ordnen diese Adressen früheren Repository-Verknüpfungen zu. Für die spätere DNS-Zuordnung gilt ausschließlich die im vorgesehenen Monorepo-Projekt bestätigte `.netlify.app`-Adresse. [step2part-Bestand](step2part/docs/DEPLOYMENT.md), [STEP2-Calc-Bestand](step2calc/DEPLOYMENT.md)

## Spätere Umschaltung durch den Betreiber

1. Das jeweilige Projekt mit dem Monorepo verbinden und den Produktionsbuild samt Inhalt und Canonicals auf der Netlify-Projektadresse überprüfen. Unter **Domain management → Production domains** die bestätigte Unternehmensdomain hinzufügen und die zum Build passende Primärdomain einstellen. Netlify legt für Apex und `www` beide Namen an. Unter **Pending DNS verification** die für dieses Projekt angezeigten Zielwerte erfassen. [Externe DNS-Einrichtung bei Netlify](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/)
2. Im ALL-INKL KAS unter **Tools → DNS-Einstellungen** die bisherige Zone einschließlich Zielwerten und TTL für eine mögliche Rückschaltung sichern. Vor der Umschaltung überprüfen, ob der Mailpfad über eine vom Website-A-Record abhängige Adresse läuft. Bei step2part zeigt MX in der öffentlichen Abfrage auf `step2part-de.mail.protection.outlook.com.`. Die übrigen auflösbaren Website-Zonen lieferten MX-Ziele unter `kasserver.com`. Maßgeblich für den E-Mail-Betrieb bleibt die vorhandene Konfiguration. [ALL-INKL-Anleitung zum A-Record](https://all-inkl.com/wichtig/anleitungen/kas/tools/dns-werkzeuge/a-record-fuer-domain-aendern_241.html)
3. Für das Netlify-Standardnetz ist der dokumentierte Apex-A-Zielwert `75.2.60.5`. Für `www` den CNAME auf die bestätigte Projektadresse `<projekt>.netlify.app.` setzen. Das abschließende Zeichen im KAS ist ein Punkt. Die projektspezifische Netlify-Anzeige hat Vorrang. Beim A-Record-Wechsel die KAS-Option zur Änderung des Wildcard-A-Records abwählen. Konkurrierende A-, AAAA- oder CNAME-Einträge nur an den beiden Website-Namen prüfen und bei der Umschaltung passend ersetzen. NS, MX, SPF, DKIM, DMARC, übrige TXT-Einträge und andere Hostnamen bleiben für ihre bestehenden Dienste erhalten. [ALL-INKL-Anleitung zum CNAME](https://all-inkl.com/wichtig/anleitungen/kas/tools/dns-werkzeuge/cname_178.html), [Netlify-DNS-Zielwerte](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/)
4. Nach der DNS-Propagation die Domainverifikation und TLS-Bereitstellung im Netlify-Projekt prüfen. Per HTTPS beide Website-Namen aufrufen und Weiterleitung, Indexierung, Site-Identität, `robots.txt` und `sitemap.xml` mit der Primärdomain abgleichen. Stoppt die Zertifikatsausstellung, den projektbezogenen DNS-Status und bestehende CAA- bzw. veraltete A-/AAAA-Einträge prüfen. [Netlify-Hilfe zu TLS](https://docs.netlify.com/manage/domains/troubleshooting/troubleshoot-ssl-and-https/)
5. In der [Projektübersicht](NETLIFY_PROJECTS.md) pro Projekt die tatsächliche Netlify-Adresse, die beiden freigegebenen DNS-Ziele, die Primärdomain und das Prüfdatum erfassen. Bei einer erforderlichen DNS-Rückschaltung die gesicherten Website-Datensätze der betroffenen Domain wiederherstellen und die TTL abwarten. Für einen reinen Versionsrollback die vorherige erfolgreiche Version im jeweiligen Netlify-Projekt veröffentlichen. [Netlify-Rollback](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/#rollbacks)

## Anwendungs- und Staging-Hosts

- `app.step2calc.de` und `beta.step2calc.de` lösten beide auf `91.99.214.249` auf. Sie gehören zum separaten Calc-Anwendungsbetrieb. [STEP2-Calc-Anwendungszuordnung](step2calc/DEPLOYMENT.md)
- `www.app.werk-core.de` löste auf `62.83.129.49` auf und antwortete per HTTPS mit 200. `app.werk-core.de` verwies per CNAME auf `w021bb1b.kasserver.com.` und lieferte einen abweichenden TLS-Zertifikatsnamen. Für den Website-Umzug zählen ausschließlich `werk-core.de` und `www.werk-core.de`. [WERK-CORE-Anwendungszuordnung](WERK-core/DEPLOYMENT.md)
- `player.werk-ai.de` und `studio.werk-ai.de` antworteten mit NXDOMAIN. Ihre Software- und Produktkontexte werden separat geführt. `staging.step2part.de` ist in der bestehenden Dokumentation als eigene Vorschau bei ALL-INKL erfasst. [step2part-Staging](step2part/docs/DEPLOYMENT.md)
