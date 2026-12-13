# Monorepo-Architektur

Das Repository enthält acht öffentliche Website-Projekte. Die tatsächlichen Verzeichnisnamen stehen in der [Projektübersicht](NETLIFY_PROJECTS.md). `step2elox/` enthält den statischen Nachbau der drei öffentlichen deutschen WordPress-Inhaltsseiten mit passenden englischen Fassungen. `index.html` am Root ist ein lokaler Projektindex, `STEP2_WEBSITE_QA/` enthält Prüfnachweise.

- Die STEP2-Websites, WERK-CORE und WERK-AI Studio bestehen aus statischem HTML/CSS/JavaScript mit eigenen Node-Generatoren. WERK-AI Player rendert sein Angular-Projekt statisch vor.
- Es gibt keine npm-, pnpm- oder Yarn-Workspaces, kein Turborepo und kein Nx. Jedes Projekt hat ein eigenes npm-Manifest. Das einzige eingecheckte Lockfile gehört zu WERK-AI Player. Nur dessen Build braucht eine Abhängigkeitsinstallation.
- Die [Registry](STEP2_GROUP_REGISTRY.json), [Gruppennavigation](scripts/group-ui.cjs) und [Komponentenstile](scripts/group-ui.css) werden beim Build übernommen. Das gemeinsame [Produktschema](scripts/product-schema.cjs) wird von Studio und Player genutzt. Produktspezifische Daten, Rechtstexte, Freigaben und Tests bleiben je Website lokal. Die Auslieferung benötigt keinen gemeinsamen Server. [Netzwerkarchitektur](STEP2_WEB_ECOSYSTEM.md)
- Root-`package.json` stellt npm-Einstiegspunkte bereit. Jedes Netlify-Projekt besitzt eine eigene `netlify.toml`, einen kontextabhängigen Publish-Pfad und eine eigene Deploy-Historie. Die Netlify-Projekte teilen GitHub-Repository und Produktionsbranch.
- Anwendungs-, Auth-, Upload-, Portal- und API-Systeme haben eigene Betriebswege. Netlify veröffentlicht hier die statischen Websites. Die Studio- und STEP2-Intake-Server sowie vorhandene Container-Anleitungen bleiben Teil der jeweiligen Projektstruktur.

## Änderungen im Team

Website-Agenten arbeiten primär im jeweiligen Projektverzeichnis. Bei paralleler Arbeit verwendet jeder Agent einen eigenen Branch und bei Bedarf einen eigenen Git Worktree. Die PR nennt betroffene Websites, gemeinsame Pfade und die ausgeführten Tests. Änderungen an zentraler Konfiguration und an Lockfiles werden vor dem Merge mit den betroffenen Projektverantwortlichen abgestimmt. Merge-Konflikte werden anhand beider Quellstände gelöst und anschließend erneut getestet.

Bei Änderungen an gemeinsamen Eingaben pflegt derselbe PR die Verbraucher in [scripts/site-inputs.json](scripts/site-inputs.json) unter `sharedInputs`. Schlüssel sind einzelne Dateien oder Git-Pfadpräfixe mit abschließendem Schrägstrich, Werte die IDs aller betroffenen Projekte. Ein bisher unklassifizierter Root-Pfad oder eine Änderung der Zuordnung selbst löst alle Builds aus.
