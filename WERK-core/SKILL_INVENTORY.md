# Skill Inventory

| Skill | Einsatz |
|---|---|
| `frontend-design` | Gestaltungsrichtung, Layout, Typografie, semantische Oberflächen und visuelle Prüfung der Überarbeitung |
| `chrome-devtools-cli` | Browserprüfung der Bestandswebsite und der lokalen Vorschau mit der in WebStorm enthaltenen Chrome-Schnittstelle |

Die verfügbaren Skills wurden anhand ihres ausgewiesenen Einsatzzwecks geprüft. SEO und GEO folgen den offiziellen Richtlinien in [SEO_AUDIT.md](SEO_AUDIT.md) und [GEO_AUDIT.md](GEO_AUDIT.md). Produktarchitektur und Deployment stützen sich auf das bestehende WERK-CORE-Repository, seine `AGENTS.md`, `apps/website/README_AI.md` und die dort verlinkten Entwicklungs- und Abnahmenachweise.

Die lokale Website hat keine npm-Laufzeitpakete und ruft keine MCP-Tools auf. In der Entwicklung dienten der JetBrains-Tooladapter für Chrome sowie Web-Recherche zur Prüfung offizieller Quellen. Die verfügbaren Anwendungsconnectoren sind getrennt in [INTEGRATION_MATRIX.md](INTEGRATION_MATRIX.md) erfasst.

| Wiederverwendung | Herkunft und Behandlung |
|---|---|
| WERK-CORE Screenshots | Originale aus den WERK-CORE-Abnahmefixtures, auf synthetische Inhalte geprüft. Herkunft in [PRODUCT_CAPABILITIES.md](PRODUCT_CAPABILITIES.md). |
| CNC-Illustration | `apps/website/public/assets/leitstand-cnc.webp` der bestehenden WERK-CORE-Site. Das Ursprungsprojekt dokumentiert die Erzeugung und das Motiv. Der MIT-Hinweis des Ursprungsprojekts liegt bei den Assets. |
| Inter | Lokale Datei aus `step2calc/assets/fonts/`; Lizenztext liegt neben der Schriftdatei. |
| Shared Web Foundation | Muster für Typografie, Fokus, statischen Build und Publikationsfreigabe aus STEP2 Calc. Die WERK-CORE-Site hält eine eigene Inhalts- und Build-Struktur. |
