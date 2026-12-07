# Netlify-Projekte

Die acht Websites werden von der step2part GmbH betrieben. Ziel für alle Projekte ist das Netlify-Team step2part mit [CarstenCNC/all_Websites](https://github.com/CarstenCNC/all_Websites). Produktionsbranch ist `main`, alle Projekte nutzen Node.js **24.22.1** und npm. Das **Base Directory** bleibt leer (Repository-Root). Das **Package Directory** entspricht exakt dem Website-Verzeichnis. Netlify liest dort die jeweilige `netlify.toml`. Publish-Pfade sind relativ zum Root.

| Website / Betreiberstand | Package Directory | Framework | Produktionsbefehl | Publish Directory | Netlify-Projekt / URL | Unternehmensdomain |
| --- | --- | --- | --- | --- | --- | --- |
| step2part GmbH | `step2part` | HTML, CSS, JS, Node-Generator | `npm run build:step2part` | `step2part/release/netlify` | [step2part-web](https://step2part-web.netlify.app/) im Team step2part. Die älteren Projekte `step2part` und `step2part-vorschau` verwenden das frühere Repository. | `https://step2part.de` bei ALL-INKL. Die Netlify-Projektadresse ist öffentlich. |
| step2automation · step2part GmbH | `step2automation` | HTML, CSS, JS, Node-Generator | `npm run build:step2automation` | `step2automation/dist` | [step2automation](https://step2automation.netlify.app/) im Team step2part. Das historische Projekt `step2robot` verwendet sein bisheriges Repository. | `step2automation.de` als Ziel vorgesehen. Derzeit ohne öffentlichen Registereintrag oder Domainzuordnung im Netlify-Projekt. |
| STEP2 Calc | `step2calc` | HTML, CSS, JS, Node-Generator | `npm --prefix step2calc run package:netlify && npm --prefix step2calc test` | `step2calc/dist` | [step2calc-web](https://step2calc-web.netlify.app/). Das frühere Projekt `step2calc` und die Softwareprojekte sind separat. | `www.step2calc.de` als früherer Vorschlag. Domainfreigabe für diese Marketingwebsite offen. |
| STEP2 Industries | `step2industrie` | HTML, CSS, JS, Node-Generator | `npm --prefix step2industrie run package:netlify` | `step2industrie/dist` | [step2industries](https://step2industries.netlify.app/). Das frühere Projekt heißt `step2industrie`. | Offen |
| step2elox | `step2elox` | Statisches HTML und CSS, Node-Generator | `npm run build:step2elox` | `step2elox/dist` | [step2elox-web](https://step2elox-web.netlify.app/) · [Produktionsdeploy](https://app.netlify.com/projects/step2elox-web/deploys/6b16f318a58e6ffe9a16166b) | `https://step2elox.de` im bisherigen WordPress-Betrieb bei ALL-INKL. |
| WERK-CORE | `WERK-core` | HTML, CSS, JS, Node-Generator | `npm run build:werk-core` | `WERK-core/dist` | [werk-core-web](https://werk-core-web.netlify.app/). Das Projekt `werk-core-website` bedient den bisherigen Auftritt. | `www.werk-core.de` im bisherigen Betrieb. |
| WERK-AI Player | `WERK-AI Player` | Angular 22, TypeScript, statisches Prerendering | `npm run build:werk-ai-player` | `WERK-AI Player/dist/werk-ai-player/browser` | [werk-ai-player](https://werk-ai-player.netlify.app/) | Offen |
| WERK-AI Studio | `WERK-AI Studio` | HTML, CSS, ES-Module, Node-Generator | `npm run build:werk-ai-studio` | `WERK-AI Studio/dist` | [werk-ai-studio](https://werk-ai-studio.netlify.app/) | Offen |

| Website | Erforderliche Build-Variablen und Freigabequellen |
| --- | --- |
| step2part | Keine eigene Env-Variable. Freigabefelder und Texte gemäß `step2part/site.config.json` und Release-Check. |
| step2automation | Keine eigene Env-Variable. Schriftzug, E-Mail-Anfrage, Betreiberangaben und DE/EN-Rechtstexte in `step2automation/site.config.json`. Für den Start auf der Netlify-Adresse gilt `domainReady: false`. Nach verifizierter Unternehmensdomain und TLS aktiviert `true` deren Canonicals, Sprachverweise und Sitemap. |
| STEP2 Calc | Keine eigene Env-Variable. Betreiber, Domain, Kontakt, bilinguale Rechtstexte und Freigaben unter `step2calc/site.config.json`. |
| STEP2 Industries | Keine eigene Env-Variable. Betreiber, Domain, Kontakt, Rechtstexte und Freigaben unter `step2industrie/site.config.json`. |
| step2elox | Keine zusätzliche Env-Variable. Inhalte stehen in `step2elox/content/`. Beide Netlify-Kontexte verwenden vorerst `noindex` und sperren das Crawling. |
| WERK-CORE | Keine zusätzliche Variable für die aktuelle Veröffentlichung. Freigegebene Texte und Indexierungsstatus stehen in `content/legal.json`. `WERK_CORE_LEGAL_JSON` kann die Fassung für Netlify überschreiben. `SITE_APP_URL` steuert optional den Link zur separaten Anwendung. |
| WERK-AI Player | Für den Start auf der Netlify-Adresse bleibt `SITE_URL` leer. Nach Verifikation einer eigenen Unternehmensdomain setzt deren HTTPS-Origin die Canonicals und aktiviert die Indexierung. Kontakt und freigegebene Downloads stehen in `src/app/site-config.json`. |
| WERK-AI Studio | Für den Start auf der Netlify-Adresse bleibt `SITE_ORIGIN` leer. Erst eine verifizierte Unternehmensdomain im Produktionskontext aktiviert deren Canonicals und die Indexierung. |

**Änderungserkennung** · Für jedes Projekt prüft Netlify den eigenen Pfad und deklarierte gemeinsame Eingaben. Zentraler Build-Code und Root-Lockfiles betreffen alle. Details und Sonderfälle stehen unter [Continuous Deployment](DEPLOYMENT.md).

**Betriebsstand vom 7. Dezember 2026** · Alle acht Websites sind auf ihren eigenen Netlify-Adressen veröffentlicht. Ihre Produktionsdeploys und Rollbacks lassen sich pro Projekt verwalten. Unternehmensdomains und Mailrouten verbleiben in ihrem bisherigen Betrieb. Projektbezogene DNS-Ziele für eigene Domains können bei einer später beauftragten Domainzuordnung ermittelt werden. [Geprüfte Deploys und Abnahme](TEST_REPORT.md) · [Offene Punkte](OPEN_ITEMS.md) · [DNS-Plan](DNS_SETUP_ALL_INKL.md)
