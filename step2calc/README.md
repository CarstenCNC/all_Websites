# step2calc Website

Statische deutsch-englische Website für CNC-Kalkulationssoftware. Die Produkttexte beziehen sich auf den lokal geprüften Release Candidate. Der öffentliche Marketingauftritt und der operative Anwendungscheckout haben separate Builds und Deployments.

## Lokal arbeiten

Node.js 22.12 oder neuer genügt für Build und statische Tests. Im Windows PowerShell bei Bedarf `npm.cmd` verwenden.

```powershell
npm run build
npm test
npm run serve
```

Die Vorschau läuft auf http://127.0.0.1:4175/. `PORT` ändert den Port. `content/` enthält Startseite, Produkteinstiege und Fachartikel. `tools/render-site.js` rendert die gemeinsamen Seitenbestandteile. `tools/build-site.js` erzeugt die HTML-Verzeichnisse, robots.txt, Sitemap und Hosting-Regeln. `css/style.css` und `js/` liefern die Darstellung und Interaktion.

Die `index.html` in diesem Ordner kannst du direkt im Browser öffnen. Nach Änderungen `npm.cmd run build` ausführen und die Browserseite neu laden.

Die B2B-AGB der step2part GmbH erscheinen unter `/agb/` und `/en/terms-and-conditions/`. Der Build übernimmt HTML und PDFs aus `../scripts/terms.cjs` und `../legal/terms/`. Die generierten PDF-Kopien verbleiben im jeweiligen Webroot. Die Softwarelizenz wird separat gepflegt.

## Browserprüfung

Die Browserprüfung nutzt Chrome und ein vorhandenes Playwright-Modul. `PLAYWRIGHT_MODULE` kann auf den Modulpfad einer vorhandenen QA-Umgebung zeigen.

```powershell
npm run test:browser
npm run test:configured-browser
```

Der zweite Lauf verwendet eine isolierte Freigabekonfiguration. Die E-Mail-Schnittstelle wird im Test abgefangen. Ergebnisse und Umfang stehen in [TEST_REPORT.md](TEST_REPORT.md).

## Veröffentlichung

Für geschütztes Staging erzeugt `npm run package:staging` ein separates Vorschaupaket mit deaktiviertem Kontakt. Zugriffsschutz und TLS des Zielhosts stehen in [DEPLOYMENT.md](DEPLOYMENT.md).

`site.config.json` enthält den bestätigten HTTPS-Origin, Ansprechpartner und die freigegebenen deutschen und englischen Rechtstexte. Nach der jeweiligen Freigabe die Kennzeichen für Marke, Kontakt, Rechtstexte, Datenschutz und Produktmedien setzen. `projectIntake` aktiviert optional den lokalen E-Mail-Entwurf auf der Kontaktseite.

```powershell
npm run build
npm test
npm run validate:production
npm run package:production
```

Ausschließlich `dist` veröffentlichen. Die Betriebsanleitung mit Zielhost-Prüfungen und Rollback steht in [DEPLOYMENT.md](DEPLOYMENT.md). Der belegte Produktstand und ausstehende Entscheidungen stehen in [PRODUCT_CAPABILITIES.md](PRODUCT_CAPABILITIES.md) und [OPEN_ITEMS.md](OPEN_ITEMS.md).
