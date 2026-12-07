# Netlify-Projekte

Für alle Einträge gilt [CarstenCNC/all_Websites](https://github.com/CarstenCNC/all_Websites), Produktionsbranch `main`, Node.js **24.22.1** und npm. Das **Base Directory** bleibt leer (Repository-Root). Das **Package Directory** ist exakt das unten genannte Website-Verzeichnis, einschließlich Leerzeichen und Großschreibung. Netlify liest die jeweilige `netlify.toml` aus diesem Verzeichnis. Die Publish-Pfade sind relativ zum Root. Die Tabelle enthält vorgeschlagene Netlify-Namen für neu anzulegende Projekte.

| Website / Betreiberstand | Package Directory | Framework | Produktionsbefehl | Publish Directory | Netlify-Projekt / URL | Unternehmensdomain |
| --- | --- | --- | --- | --- | --- | --- |
| step2part GmbH | `step2part` | HTML, CSS, JS, Node-Generator | `npm run build:step2part` | `step2part/release/netlify` | [step2part-web](https://step2part-web.netlify.app/) im Team step2part. Die älteren Projekte `step2part` und `step2part-vorschau` verwenden das frühere Repository. | `https://step2part.de` bei ALL-INKL. Die Netlify-Projektadresse ist öffentlich. |
| step2automation · step2part GmbH | `step2automation` | HTML, CSS, JS, Node-Generator | `npm run build:step2automation` | `step2automation/dist` | [step2automation](https://step2automation.netlify.app/) im Team step2part. Das historische Projekt `step2robot` verwendet sein bisheriges Repository. | `step2automation.de` als Ziel vorgesehen. Derzeit ohne öffentlichen Registereintrag oder Domainzuordnung im Netlify-Projekt. |
| STEP2 Calc, Betreiberfreigabe offen | `step2calc` | HTML, CSS, JS, Node-Generator | `npm run build:step2calc` | `step2calc/dist` | Historisch [step2calc](https://step2calc.netlify.app/) aus separater Quellverbindung. Wiederverwendung oder neuer Name nach Kontoprüfung. | Cutover-Kandidat `https://www.step2calc.de`. Im Release offen. |
| STEP2 Industries, Betreiberfreigabe offen | `step2industrie` | HTML, CSS, JS, Node-Generator | `npm run build:step2industrie` | `step2industrie/dist` | Vorschlag `step2industries`. URL offen. | Offen |
| WERK-CORE, Rechtstextfreigabe offen | `WERK-core` | HTML, CSS, JS, Node-Generator | `npm run build:werk-core` | `WERK-core/dist` | Vorschlag `werk-core`. URL offen. | `https://www.werk-core.de` |
| WERK-AI Player, Betreiberfreigabe offen | `WERK-AI Player` | Angular 22, TypeScript, statisches Prerendering | `npm run build:werk-ai-player` | `WERK-AI Player/dist/werk-ai-player/browser` | Vorschlag `werk-ai-player`. URL offen. | Vorschlag `https://player.werk-ai.de` |
| WERK-AI Studio, Betreiberfreigabe offen | `WERK-AI Studio` | HTML, CSS, ES-Module, Node-Generator | `npm run build:werk-ai-studio` | `WERK-AI Studio/dist` | Vorschlag `werk-ai-studio`. URL offen. | Vorschlag `https://studio.werk-ai.de` |

| Website | Erforderliche Build-Variablen und Freigabequellen |
| --- | --- |
| step2part | Keine eigene Env-Variable. Freigabefelder und Texte gemäß `step2part/site.config.json` und Release-Check. |
| step2automation | Keine eigene Env-Variable. Schriftzug, E-Mail-Anfrage, Betreiberangaben und DE/EN-Rechtstexte in `step2automation/site.config.json`. Für den Start auf der Netlify-Adresse gilt `domainReady: false`. Nach verifizierter Unternehmensdomain und TLS aktiviert `true` deren Canonicals, Sprachverweise und Sitemap. |
| STEP2 Calc | Keine eigene Env-Variable. Betreiber, Domain, Kontakt, bilinguale Rechtstexte und Freigaben unter `step2calc/site.config.json`. |
| STEP2 Industries | Keine eigene Env-Variable. Betreiber, Domain, Kontakt, Rechtstexte und Freigaben unter `step2industrie/site.config.json`. |
| WERK-CORE | `WERK_CORE_LEGAL_JSON` (Produktions-Build-Scope, freigegebene bilinguale JSON-Datei als Variablenwert) für Netlify. Lokal unterstützt das Projekt auch `release/legal.json`. `SITE_APP_URL` steuert optional den getrennten App-Link. |
| WERK-AI Player | `SITE_URL` (Produktions-Build-Scope) mit freigegebener öffentlicher HTTPS-Origin. Projektkonfiguration für Kontakt, Links und freigegebene Downloads in `src/app/site-config.json`. |
| WERK-AI Studio | `SITE_ORIGIN` (Produktions-Build-Scope) mit freigegebener öffentlicher HTTPS-Origin. Der Produktionsbefehl aktiviert die Indexierung. |

**Änderungserkennung** · Für jedes Projekt prüft Netlify den eigenen Pfad und deklarierte gemeinsame Eingaben. Zentraler Build-Code und Root-Lockfiles betreffen alle. Details und Sonderfälle stehen unter [Continuous Deployment](DEPLOYMENT.md).

**Status** · Am 7. Dezember 2026 hat Netlify `step2part-web` aus `main` veröffentlicht. Package Directory, GitHub-Verbindung, Deploy-Commit und öffentliche HTTPS-Antworten wurden geprüft. [Produktionsdeploy](https://app.netlify.com/projects/step2part-web/deploys/6b16bb48fe08c45c85b8e423)

Auch step2automation ist über das eigene Projekt im Monorepo angebunden. GitHub-Integration, Produktionsbranch, Package Directory und Publish-Pfad wurden am 7. Dezember 2026 im Netlify-Konto geprüft. [Deploy-Verlauf](https://app.netlify.com/projects/step2automation/deploys)

Die übrigen fünf vorhandenen Websites warten auf ihren Monorepo-Anschluss. Weitere Ergebnisse und offene Schritte stehen im [Testbericht](TEST_REPORT.md), unter [Offene Punkte](OPEN_ITEMS.md) und im [DNS-Plan](DNS_SETUP_ALL_INKL.md).
