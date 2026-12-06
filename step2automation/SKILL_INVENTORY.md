# Skill- und Ressourceninventar

Bestandsaufnahme am 6. Dezember 2026 für das eigenständige Website-Repository `step2automation`.

## Projektregeln und Werkzeuge

| Fundstelle | Ergebnis |
| --- | --- |
| `G:/AGENTS.md`, `G:/all_Websites/AGENTS.md`, `step2automation/AGENTS.md` | Keine Anweisungsdatei an den drei Stellen gefunden. Die bestehende [Projektanleitung](README.md) beschreibt Node-Build, Freigaben und statische Publikation. |
| `step2part/AGENTS.md` | Geprüfte Regeln des Nachbarprojekts für Quellkataloge, Bildrechte, zweisprachige Inhalte, QA und eigenständige Deployments. |
| Node.js, npm, Git, ripgrep | Lokal verfügbar. Geprüfte Versionen Node.js 24.22.1 und npm 11.19.1. Der Website-Build und der Anfragedienst benötigen keine npm-Laufzeitpakete. |
| Chrome und Edge | Lokal installierte Browser. GitHub CLI und ClamScan waren im lokalen Befehlsinventar nicht verfügbar. |
| GitHub MCP | Lesender Zugriff auf Gruppeninstallationen und einzelne Repositories geprüft. Keine Remote-Änderung vorgenommen. |
| Websuche und öffentliche Richtlinien | Für technische Herstellerquellen, Suchrichtlinien und Rechtsquellen verwendet. Quellen stehen in den jeweiligen Inhalts- und Auditdateien. |
| JetBrains, Command Monitor, Node REPL, Computer Use | Entwicklungs-, Prozess- und Browserwerkzeuge der Sitzung. Die Browserprüfung und ihre verwendeten Werkzeuge sind im [Testbericht](TEST_REPORT.md) dokumentiert. |
| Daybreak Defense Factory | Verfügbares Cloud-Security-Werkzeug für ausdrücklich angeforderte Daybreak-Scans. Der Website-Check erfolgt lokal am Build und Anfragedienst. |
| Sites, Space und übrige App-Connectoren | Für die Umsetzung im vorhandenen lokalen Repository reichen Build, Shell, Browser und GitHub. Kein zusätzlicher App- oder Hosting-Dienst aktiviert. |

## Skills der Sitzung

| Skill | Eignung und Einsatz |
| --- | --- |
| `frontend-design` | Für Entwurf, Typografie, technische Bildsprache und Layout verwendet. Die lokale `SKILL.md` ist verfügbar. |
| `web-design-guidelines` | Für die Schlussprüfung von Quellcode, Navigation, Layout und Anfrageformular angewendet. [Aktuelle Prüfkriterien](https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md) |
| `chrome-devtools-cli`, `computer-use:computer-use` | Der IDE-CLI-Einstieg öffnete Staging. Nach Timeouts bei DevTools-Kommandos liefen Browserabnahme und Screenshots im eigenen Headless-Chrome-Profil mit den vorhandenen QA-Modulen. Computer Use war dafür entbehrlich. |
| `command-monitor` | Für den Staging-Server sowie die Browser- und Lighthouse-Läufe verwendet. |
| `imagegen` | Verfügbar für Rasterassets. Das Projekt verwendet ein belegtes Beispielfoto mit Quellenangabe und vorhandene technische Grafik. |
| `openai-docs` | Verfügbar für OpenAI-Produkte und API-Onboarding. Die Crawler-Prüfung folgt der offiziellen Bot-Dokumentation aus dem Projektauftrag. |
| `skill-creator`, `skill-installer` | Verfügbar. Für das Projekt wurde kein Skill installiert oder neu erstellt. |
| `implement-design-figma` | Verfügbar für Figma-Übergaben. Für die Website lag kein Figma-Entwurf vor. |
| `cloud-environment:cloud-desktop`, `cloud-environment:cloud-environment-runtime` | Verfügbar für verwaltete Cloud-Umgebungen. Der Projektpfad und die Browserumgebung liegen auf dem lokalen Windows-Rechner. |
| `database-connection-management` | Verfügbar für JetBrains-Datenquellen. Die erfassten Anfragen nutzen eine private Dateiwarteschlange. |
| `defense-factory:codex-security-cloud` | Verfügbar für Daybreak. Lokale Schutzmaßnahmen und Prüfergebnisse stehen im [Sicherheitsbericht](SECURITY_REPORT.md). |
| `documents:documents`, `pdf:pdf`, `presentations:Presentations`, `spreadsheets:Spreadsheets`, `spreadsheets:excel-live-control`, `template-creator:template-creator` | Verfügbar. Projektquellen und Abnahmedokumente liegen als Webdateien und Markdown im Repository. |
| `pages:write-page`, `pages:maintain-space`, `pages:manage-schedules`, `pages:organize-space`, `pages:page-comments` | Verfügbar für ChatGPT Space. Die angeforderten Markdown-Dateien liegen im Website-Repository. |
| `plugin-management:plugin-management`, `sites:sites`, `sites:sites-remix` | Verfügbar für Plugins und verwaltetes Sites-Hosting. Ziel ist das bestehende Git-Projekt. |
| `work-pets:create-pet`, `work-pets:pets`, `work-pets:update-pet` | Verfügbar für ChatGPT Pets. Kein Bezug zum Website-Auftrag. |
| `create-statusline`, `review-agent` | Im lokalen `.system`-Skill-Verzeichnis zusätzlich sichtbar. Die beiden Einträge gehören nicht zum freigegebenen Skill-Katalog der Sitzung. |

Ein installierter Spezialskill für SEO, GEO/AEO, CMS oder Deployment war im Sitzungsinventar nicht vorhanden. Die Umsetzung verwendet die vorhandenen Generatoren und Prüfkonzepte der Gruppe sowie die offiziellen Richtlinien und lokalen Entwicklungswerkzeuge.

## Repositories und Gruppenkomponenten

| Quelle | Geprüfte Wiederverwendung |
| --- | --- |
| `CarstenCNC/all_Websites` | Workspace-Repository mit eigenständigen eingebetteten Git-Checkouts. GitHub-Zugriff bestätigt. |
| `step2part/step2robot_Website` | Remote des lokalen Automation-Checkouts. Der GitHub-Connector konnte die Metadaten dieses Remotes nicht abrufen. Lokaler Node-SSG, Release-Validator, Header-Generator, Vorschau, Assets und Tests bilden die Basis. Der vorhandene [MIT-Lizenztext](LICENSE) bleibt erhalten. |
| `step2part/step2part_Website` | Privates Repository im Connector verfügbar. Designreferenzen, lokal eingebettete OFL-Schriften, bilinguale Katalogstruktur, Fachartikelpflege, Anfragearchitektur und Deployment-Dokumentation geprüft. Das Original-Logo ist eine eigene Marke. Geprüfte Farben und Schriften lassen sich im Automation-Design als Familienbezug verwenden. Für die neuen, lokal vorhandenen Quelldateien des Anfrage-Backends war kein Lizenztext auffindbar. Die Automation-Implementierung verwendet das geprüfte Speichermodell und eine eigene Schnittstelle für Projektdaten. |
| `step2part/step2calc_Website`, `step2part/step2industrie_Website` | Lokale Checkouts und Remotes vorhanden. Der GitHub-Connector konnte die Metadaten der Remotes nicht abrufen. Das Industrieprojekt hat eine ähnliche statische Release-Struktur und CNC-Bildmaterial. Die geprüften Dateien liefern kein freigegebenes Originalfoto der Automation-Sparte. |
| `step2part/Roboman`, `step2part/RoboMan-KRL`, `step2part/Werbemittel` | Private Repositories im Connector vorhanden. Das RoboMan-README dokumentiert ein internes Projekt. Die Werbemittel-Liste enthält einen RoboMan-Banner. Für eine öffentliche Referenz mit Projektstatus, Medien und technischen Konfigurationen liegt keine nachweisbare Freigabe vor. |
| `step2part/Werk-Core` und lokale `WERK-*`-Ordner | Gruppenprodukte mit eigenem Betrieb und eigener Infrastruktur. Die Automation-Website baut und startet eigenständig. |
| `step2part/agentskills` | Öffentlicher Gruppen-Skillkatalog mit Apache-2.0-Lizenz. Letzter per Connector gelisteter Commit vom 31. August 2026. Die Kategorien `development` und `documents` enthielten nur Platzhalterdateien. Die sichtbaren Skills zu KUKA KRC4, Maschinenrichtlinie und Schlüsselgenerierung passen zu anderen Aufgaben der Gruppe. [Katalog](https://github.com/step2part/agentskills) |

Die Automation-Vorschau nutzt einen zentralen Dateikatalog als redaktionelle Quelle. Ein separat betriebenes CMS oder eine Medienverwaltung war nicht vorhanden. Gemeinsam nutzbar sind die Gruppenmuster für Inhalt, Datenschutz, Design, SEO, statische Auslieferung und die Abfolge der QA-Schritte. Die in `step2automation` früher referenzierte Workspace-Playwright-Installation unter `../tools/qa` war vor Ort nicht vorhanden. `STEP2_WEBSITE_QA` enthielt lediglich einen älteren QA-Nachweis des Nachbarprojekts.

Die Dokumentation für den Betrieb des Projektformulars, die getrennte Veröffentlichung des statischen Pakets und die lokale Staging-Umgebung steht in [Deployment](DEPLOYMENT.md).

Die optionale Browserprüfung nutzt bereits lokal vorhandene QA-Module aus dem Lighthouse-Werkzeugsatz. Puppeteer Core und axe-core werden über den dokumentierten Modulpfad geladen. Der Prüflauf installiert keine Projekt- oder Browserpakete. [Testbericht](TEST_REPORT.md)
