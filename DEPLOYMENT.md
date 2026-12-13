# Continuous Deployment auf Netlify

## Netlify-Projekte einrichten

1. In Netlify für jede Zeile der [Projektübersicht](NETLIFY_PROJECTS.md) ein eigenes Projekt mit nativer GitHub-Integration erstellen. Das Repository `CarstenCNC/all_Websites` und Produktionsbranch `main` wählen. Bei Wiederverwendung eines Altprojekts zuerst bestehende Domains, Deploy-Historie und Git-Verbindung im Konto prüfen.
2. Repo-Root als Base Directory verwenden (Feld leer), das präzise Package Directory setzen und die jeweilige `netlify.toml` im Build-Log verifizieren. Automatisch vorbelegte Base-/Publish-/Build-Felder gegen die Matrix prüfen. Der TOML-Buildbefehl und der Publish-Pfad wechseln mit dem Deploy-Kontext.
3. Die Build-Variablen ausschließlich im zugehörigen Projekt und Kontext setzen. Für Deploy Previews bei Bedarf vorhandenen Zugriffsschutz verwenden oder vertrauliche Vorschauen in der UI deaktivieren. `noindex` steuert Suchmaschinen. Branch Deploys können deaktiviert bleiben; falls aktiviert, verwenden sie den Vorschau-Build.
4. Produktivfreigaben vervollständigen. Den ersten Build pro Projekt auf Quell-SHA, verwendete Konfiguration, Publish-Pfad und erfolgreiches Ende prüfen. Auf der tatsächlich zugewiesenen Netlify-Adresse Haupt- und Sprachseiten, Redirects, Sicherheitsheader und 404 testen. Canonicals, hreflang, Sitemap und JSON-LD gegen die bestätigte Unternehmensdomain prüfen. Dann nach [DNS-Anleitung](DNS_SETUP_ALL_INKL.md) die Unternehmensdomain verknüpfen.

Entwicklung → lokale Tests → Commit im Themenbranch → PR und Merge nach den geltenden Branch-Regeln → Netlify-GitHub-Build auf `main` → Veröffentlichung des erfolgreichen Deploys. GitHub Actions sind in diesem Stand nicht eingerichtet. Ein künftiger Workflow kann QA übernehmen. Produktivdeploys laufen über Netlify.

Für step2elox ist [www.step2elox.de](https://www.step2elox.de/) als Hauptadresse bestätigt. Im Produktionspaket verweisen Canonicals und Sprachalternativen darauf. HTML, Header und robots.txt sperren die Indexierung bzw. das Crawling weiterhin. Eine Sitemap folgt erst nach Freigabe. Die Vorschau bleibt ohne Domainreferenzen in den Suchmetadaten. [Netzwerkfreigaben](STEP2_WEBSITE_RELEASE_GATES.md)

## Wann Netlify baut

`[build].ignore` ruft vor dem Build einen JavaScript-Befehl ohne externe Pakete auf. Er vergleicht `CACHED_COMMIT_REF` mit `COMMIT_REF` und liefert `0` zum Überspringen oder `1` zum Bauen. Verglichen wird der kumulative Git-Diff zwischen den beiden Commits einschließlich Löschungen und beider Pfade bei Umbenennungen.

- Jede Website reagiert auf Änderungen im eigenen Verzeichnis. Für den Player gehört dazu sein lokales Lockfile.
- [scripts/site-inputs.json](scripts/site-inputs.json) ordnet gemeinsame Quellen ihren Verbrauchern zu. Registry, Gruppen-HTML und CSS betreffen alle acht Websites. Das gemeinsame Software-Schema betrifft Player und Studio. Unbekannte Root-Pfade, zentrale Konfiguration und Root-Lockfiles führen zum Build aller Websites.
- Root-Markdown, projektspezifische Markdown-Dokumentation auf oberster Ebene und in `docs/`, `deployment/` und `deploy/`, die beiden Intake-READMEs, der Projektindex, QA-Berichte, die Root-IDE-Konfiguration und GitHub-Workflow-Dateien lösen keinen Build aus. Markdown in Inhalts- oder Asset-Bäumen bleibt ein normaler Build-Eingang.
- Erst- bzw. cachelose Builds, gleiche, fehlende oder ungültige Referenzen, unvollständiger Git-Verlauf und auseinanderlaufende Historien bauen vorsorglich.

## Buildfehler und Rollback

Ein fehlgeschlagener Produktionsbuild erzeugt keine neue veröffentlichte Version. Im betroffenen Netlify-Projekt die Fehlerursache beheben und einen korrigierten Commit auf `main` bringen. Bei erneuter Prüfung desselben Commits oder einer reinen Änderung der UI-Build-Variablen im Projekt **Retry with cleared cache** (bzw. **Clear cache and deploy site**) wählen, damit der Build unabhängig von einer Git-Differenz läuft. Bei einer veröffentlichten Regression in **Deploys** des betroffenen Projekts den letzten bestätigten Deploy auswählen und **Publish Deploy** nutzen. Bei Bedarf Auto-Publishing während der Korrektur sperren und anschließend den korrigierten Stand freigeben. Die anderen Projekte besitzen eigene Deploy-Historien.

## Referenzen

- [Netlify Monorepos](https://docs.netlify.com/build/configure-builds/monorepos/)
- [Netlify Ignore Builds](https://docs.netlify.com/build/configure-builds/ignore-builds/)
- [Netlify-Dateikonfiguration](https://docs.netlify.com/build/configure-builds/file-based-configuration/)
- [Netlify Build Settings](https://docs.netlify.com/build/configure-builds/overview/)
- [Netlify Build-Variablen](https://docs.netlify.com/build/configure-builds/environment-variables/)
- [Netlify Deploy-Verwaltung und Rollback](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/)
- [GitHub-Dokumentation](https://docs.github.com/)
