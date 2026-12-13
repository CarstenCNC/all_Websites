# Netlify-Produktivschaltung für step2calc.de

Vorbereitung vom 6. Dezember 2026. Die Anschlusswerte unten sind für die spätere Freigabe dokumentiert. Die [Netlify-Projektübersicht des Monorepos](../NETLIFY_PROJECTS.md) enthält die aktuellen Build-Einstellungen und den gemeinsamen GitHub-Anschluss. Die Angaben zum bisher verbundenen Projekt dokumentieren den damaligen Stand.

## Historischer Infrastrukturabgleich vom 6. Dezember 2026

Für den geplanten Übergangsstand ist `step2calc-web` das vorgesehene Monorepo-Projekt. Die folgenden Bestandswerte beziehen sich auf das damalige Projekt `step2calc`. Der aktuell vorgesehene Ablauf und Projektstatus stehen in der [Monorepo-Übersicht](../NETLIFY_PROJECTS.md).

- ALL-INKL ist autoritativer DNS-Betreiber. `ns5.kasserver.com` und `ns6.kasserver.com` liefern die bisherigen Webeinträge. Apex und www antworten auf dem ALL-INKL-Host per HTTPS mit HTTP 200. Das dortige Zertifikat deckt beide Namen ab und ist bis 6. März 2027 gültig.
- Das richtige Netlify-Projekt heißt `step2calc` und ist mit `step2part/step2calc_Website`, Branch `main`, verbunden. Netlify meldet keine Custom Domain, keinen Alias und keinen expliziten Build-Befehl oder Publish-Ordner. Im verbundenen Konto wurde keine Belegung der beiden Domainnamen durch ein anderes Projekt gefunden. Der Schutz für Nichtproduktionsdeploys ist aktiv.
- Der öffentliche Netlify-Host liefert den Altstand `6ac7c4d3c5c28a0008a0ce16`. `/site.config.json`, `/README.md` und `/tools/build-site.js` antworten dort mit HTTP 200. Die beiden Kundendomains müssen vorerst auf ALL-INKL bleiben, bis ein geprüftes öffentliches Paket am Netlify-Ziel bereitsteht.
- Der neue [Netlify-Draft](https://6b1598c9ca58c2edc89f3fd8--step2calc.netlify.app/) antwortet anonym mit HTTP 401. Er ist der geschützte Abnahmestand. [Netlify-Projekt](https://app.netlify.com/projects/step2calc/)

## DNS für den späteren Cutover

Empfohlene Hauptadresse bei externer DNS-Verwaltung ist `https://www.step2calc.de`. Sie muss als primäre Netlify-Domain und als `siteUrl` im Release übereinstimmen. Netlify kann dann die Apex-Adresse auf www umleiten. [Netlify zu primären Domains](https://docs.netlify.com/manage/domains/manage-domains/manage-multiple-domains/)

| Name in ALL-INKL | Typ | Ist | Geplantes Standardziel |
| --- | --- | --- | --- |
| `@` bzw. leeres Namensfeld | A | `85.13.152.95` | `75.2.60.5` |
| `www` | CNAME | `w021bb1b.kasserver.com` | Vom verbundenen Monorepo-Projekt für die Domain bestätigtes Ziel |

Vor dem Ändern die konkreten Werte in Netlifys DNS-Verifizierungsdialog abgleichen. Für High-Performance Edge haben die projektspezifischen Werte Vorrang. Alternativ unterstützt Netlify am Apex einen ALIAS, ANAME oder abgeflachten CNAME zu `apex-loadbalancer.netlify.com`, sofern der DNS-Anbieter dies unterstützt. Für die Apex- und www-Namen wurden keine alten AAAA-Einträge gefunden. [Netlify mit externem DNS](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/) · [ALL-INKL A-Record](https://all-inkl.com/en/support/tutorials/provider-change/setup/dns/how-to-change-the-a-record-of-a-domain_241.html) · [ALL-INKL CNAME](https://all-inkl.com/wichtig/anleitungen/providerwechsel/einrichtung/dns/cname_178.html)

Die beiden Webeinträge in der bestehenden Zone bearbeiten. Nameserver, Mailrouting, TXT-Einträge, DMARC, etwaige DKIM-Selektoren, die vorhandene ACME-Weiterleitung und Anwendungssubdomains wie `app`, `beta`, `auth` und `api` bleiben der bestehenden Infrastruktur zugeordnet. Der aktuelle SPF-Eintrag enthält `a`. Dadurch autorisiert die Regel nach dem Apex-Wechsel eine andere IP. Vor der Umschaltung mit dem Mailbetrieb prüfen, ob der bisherige Apex-A-Record für ausgehende Mail benötigt wird. Kein zusätzlicher CAA-Eintrag ist für den Standardweg erforderlich. Eine CA- oder Account-Beschränkung auf Apex-Ebene kann andere Subdomains treffen. [Netlify TLS und CAA](https://docs.netlify.com/manage/domains/secure-domains-with-https/https-ssl/)

## Recht und Freigaben

| Bereich | Offener Inhalt |
| --- | --- |
| Anbieterkennzeichnung | Betreiber und Vertretung von step2calc bestätigen. Die bereits eingetragene Anschrift in Varel dem Betreiber verbindlich zuordnen. Erreichbare Kontaktadresse sowie Registergericht, Registernummer und Steuer-ID-Angaben aufnehmen, soweit einschlägig. Freigegebene Fassungen für `/impressum/` und `/en/legal-notice/` hinterlegen. [§ 5 DDG](https://www.gesetze-im-internet.de/ddg/__5.html) |
| Datenschutzhinweise | Geltenden Netlify-Vertrag und Auftragsverarbeitung, Unterauftragsverarbeiter, Verarbeitungsorte und anwendbare Transfergrundlagen prüfen. Verantwortlichen, Hosting/CDN und Serverprotokolle, E-Mail-Kontakt, Zwecke, Rechtsgrundlagen, Empfänger, Speicherfristen und Betroffenenrechte anhand der tatsächlichen Konfiguration dokumentieren. Freigegebene Fassungen für `/datenschutz/` und `/en/privacy/` hinterlegen. [DSGVO, Art. 13 und 28](https://eur-lex.europa.eu/eli/reg/2016/679/oj) · [Netlify DPA](https://www.netlify.com/pdf/netlify-dpa.pdf) |
| Endgerätezugriffe | Der statische Website-Quellstand verwendet kein eingebundenes Tracking. Vor dem Go-live die effektive Netlify-Auslieferung auf zusätzliche Skripte und Speicherung prüfen und § 25 TDDDG anhand dieses Zustands bewerten. Netlify-Team-Login dient dem geschützten Stage-Zugriff. [§ 25 TDDDG](https://www.gesetze-im-internet.de/ttdsg/__25.html) |
| Produkt und Vertrieb | Veröffentlichung der sichtbaren Aussagen zum lokal geprüften Release Candidate und Medienfreigabe für Logo sowie beide Originalaufnahmen dokumentieren. Die Produktivfreigabe der Software, Preise, Demo, Test, Download und Portal folgen ihren eigenen Nachweisen. |
| Technische Freigabe | Hauptadresse, finalen Paketstand und Umschaltfenster bestätigen. Mailbetrieb, TLS-Erwartungen und Rückfallplan für dieses Fenster abstimmen. |

Die Stammdaten der Schwesterfirma sind als Quellenabgleich verfügbar. Der Betreiber von step2calc ist daraus noch offen. Das Build-Gate verlangt `siteUrl`, `contactEmail`, `legalEntity`, `representative`, `imprintText`, `imprintTextEn`, `privacyText`, `privacyTextEn` sowie `contactConfirmed`, `legalApproved`, `privacyApproved` und `productMediaApproved`. Marke und Anschrift stehen bereits in der Konfiguration. Weitere Pflichtangaben gehören in die freigegebenen Texte.

## Reihenfolge bei späterer Freigabe

1. Freigaben in `site.config.json` erfassen. `npm run build`, `npm test`, `npm run validate:production` und `npm run package:production` ausführen. In Netlify das gemeinsame Repository und Package Directory `step2calc` nach der [Projektübersicht](../NETLIFY_PROJECTS.md) einrichten. Die `netlify.toml` veröffentlicht Vorschauen aus `step2calc/staging-dist/webroot` und Produktion aus `step2calc/dist`. [Netlify Build-Konfiguration](https://docs.netlify.com/build/configure-builds/file-based-configuration/)
2. Vor dem ersten Push auf den verbundenen Branch die automatische Veröffentlichung im Netlify-Projekt für die Freigabeplanung berücksichtigen. Nur einen geprüften Produktionsbuild freigeben. Am Netlify-Ziel die 72 Routen, Weiterleitungen, Rechtstexte einschließlich beider AGB-Downloads, Kontakt, Sitemap, Canonicals, hreflang, Sicherheitsheader und die HTTP-404-Antworten für die drei zuvor ausgelieferten Source-Pfade prüfen. Die 70 indexierbaren Seiten stehen in der Sitemap. Beide AGB-Seiten und PDF-Dateien tragen `noindex`. [Netlify Deploy-Sperre](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/)
3. Den vorhandenen ALL-INKL-Webroot samt Zertifikat und DNS-Istwerten für den Rückfall erhalten. In Netlify die beiden Domains verbinden, www als Hauptadresse wählen und das tatsächliche DNS-Ziel prüfen. Die DNS-Umschaltung erst im freigegebenen Fenster vornehmen. Netlify stellt das verwaltete Zertifikat nach erfolgreicher Domain- und DNS-Prüfung aus. Wenn durchgehend gültiges TLS gefordert ist, Verfahren zur Vorabbereitstellung eines Zertifikats vor dem Umschaltfenster mit Netlify klären. [Netlify HTTPS-Diagnose](https://docs.netlify.com/manage/domains/troubleshooting-tips/)
4. Bei beiden autoritativen Nameservern und externen Resolvern die Werte verifizieren. HTTPS samt Zertifikat, HTTP-Weiterleitung, Apex-Weiterleitung mit Pfad und Query, Landingpages, Ausschluss interner Dateien sowie Mail und Anwendungs-Subdomains nachprüfen. Bei Fehlern DNS-Istwerte aus der Tabelle wiederherstellen und die alte ALL-INKL-Auslieferung erneut prüfen. DNS-Caches machen einen sofortigen weltweiten Rückfall unmöglich. Die alte Netlify-Version mit den öffentlich erreichbaren Source-Dateien ist kein geeignetes Rückfallpaket.
