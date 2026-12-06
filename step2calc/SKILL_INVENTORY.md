# Skill-Inventar

## Verwendet

| Skill | Herkunft und Lizenzangabe | Einsatz |
| --- | --- | --- |
| `frontend-design` | Installierter lokaler Skill unter `.codex/skills/frontend-design`, Apache-2.0 laut beigefügter LICENSE.txt | Layout, Typografie, Farb- und Bildhierarchie, Gestaltungsprüfung |
| `chrome-devtools-cli` | WebStorm Air, gebündeltes ChromeDevTools MCP, Apache-2.0 laut SKILL.md | Isolierte Browserkontexte, erste Sichtprüfung und Rechnerprüfung |
| `web-design-guidelines` | Lokales Vercel-Review-Skill, geprüft gegen die aktuelle offizielle Regeldatei | Prüfung von Fokus, Navigation, Beschriftungen, Formularen und Responsive Verhalten |
| `command-monitor` | WebStorm Air | Überwachung von Browserprüfungen und Labormessungen |

Die installierte Browser-CLI lieferte auf einzelnen Befehlen einen Daemon-Timeout. Die wiederholbare Browserprüfung lief über das bereits im Anwendungscheckout installierte Playwright 1.63.0 (Microsoft, Apache-2.0) mit Chrome 158. Lighthouse 13.5.0 (Google, Apache-2.0) wurde ausschließlich für QA verwendet. Die Website hat keine npm-Laufzeitpakete, Fremdskripte oder Buildzeit-Skill-Abhängigkeiten. Die Website steht unter MIT. Die lokal ausgelieferte Inter-Schrift enthält ihre OFL-Datei. Anwendungsgrafiken stammen aus dem Produktcheckout. Die Veröffentlichung verlangt eine Medienfreigabe.

## Geprüfte Quellen und Werkzeuge

- GitHub-MCP und lokale Git-Remotes für die Herkunft der Checkouts. Die verbundenen Leseaufrufe der beiden GitHub-Repositories lieferten 404. Die fachliche Bestandsaufnahme stützt sich auf die lokalen Quellen und bestätigten öffentlichen HTTPS-Befunde.
- Die Anwendungsregeln aus `G:/step2calc/AGENTS.md` und das dortige Skill-Verzeichnis `.agents/skills/` wurden als Bestand erfasst. Der Katalog umfasst vierzehn projektspezifische Skills für Architektur, CAD, Kalkulation, Mandanten, Lizenzen, Oberfläche und QA.
- Die statische Schwesterinfrastruktur von step2part, step2industrie und step2automation wurde für Build, Sprachrouten, Release-Prüfungen, Formulare und Hosting verglichen. Details stehen in [DEPLOYMENT.md](DEPLOYMENT.md).
- Offizielle Such-, Crawler- und Accessibility-Quellen stehen in [SEO_AUDIT.md](SEO_AUDIT.md), [GEO_AUDIT.md](GEO_AUDIT.md) und [TEST_REPORT.md](TEST_REPORT.md).
