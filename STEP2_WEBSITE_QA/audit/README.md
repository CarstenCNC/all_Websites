# Reproduzierbare Website-Prüfung

Vom Repository-Root aus mit Node 24.22.1 arbeiten. Die [Build-Matrix](../../BUILD_MATRIX.md) ist Voraussetzung. Insbesondere die Produktionspakete einschließlich der Netlify-Varianten für Industries und Calc erzeugen. Das Prüfverzeichnis hat ein eigenes Lockfile für den HTML- und Robots-Parser. Diese Pakete werden nicht ausgeliefert. Playwright stammt wie bisher aus dem Player-Lockfile. Die Zusatzwerkzeuge axe-core 4.14.1 und Lighthouse 13.7.0 außerhalb des Repositories installieren.

## Lokale Pakete

PowerShell-Beispiel für einen neuen Ausgabeordner. Die Gruppenprüfungen schreiben ihre bisherigen JSON-Berichte. Vorhandene Ergebnisse zuvor sichern oder einen separaten Worktree verwenden.

```powershell
$qa = Join-Path $env:TEMP ('s2-review-' + [guid]::NewGuid())
New-Item -ItemType Directory -Path $qa
npm ci --prefix STEP2_WEBSITE_QA/audit --ignore-scripts
npm install --prefix $qa --no-audit --no-fund axe-core@4.14.1 lighthouse@13.7.0
$env:AXE_PATH = Join-Path $qa 'node_modules/axe-core/axe.min.js'
$cli = Join-Path $qa 'node_modules/lighthouse/cli/index.js'
$env:PAGE_SCREENSHOTS = Join-Path $qa 'after'
npm run check:network
npm run check:terms
node STEP2_WEBSITE_QA/audit/part-layout.mjs "$qa/after"
node STEP2_WEBSITE_QA/audit/media.mjs "$qa/media-after.json"
node STEP2_WEBSITE_QA/audit/lighthouse-local.mjs $cli "$qa/lh-local.json"
```

Für den Vergleich denselben Browserprüfer mit den Paketen des früheren Commits ausführen. Dazu die erweiterte group-browser.mjs unter einem freien Dateinamen in STEP2_WEBSITE_QA des Baseline-Worktrees ablegen und dort mit PAGE_SCREENSHOTS auf `$qa/before` und BROWSER_REPORT auf `$qa/before.json` ausführen. part-layout.mjs und media.mjs per absolutem Skriptpfad vom früheren Worktree aus ausführen und die Ausgaben auf before umstellen. Den Baseline-Reportpfad im Folgeprozess wieder entfernen. Danach im aktuellen Checkout die Vergleichstafeln erzeugen.

```powershell
node STEP2_WEBSITE_QA/audit/comparison.mjs $qa $qa
```

vergleich.html öffnet die lokal abgelegten Bilder. Der Schriftlade-Test verzögert WOFF2 um 800 ms und summiert unerwartete Layoutverschiebungen. Das ist ein Stresstest, keine Feldmessung. Lighthouse lokal nutzt separate Loopback-Server ohne CDN, Kompression oder Netlify-Regeln. Die Paketprüfung in group-browser.mjs berücksichtigt die lokalen Sicherheitsheader. Für eine belastbare Messreihe Lighthouse ohne andere Audits auf demselben Rechner ausführen und auch schlechte Messwerte aufbewahren. INP lässt sich aus TBT nicht ableiten.

## Öffentliche Prüfung

Nur auf einem Checkout ausführen, dessen Routen dem ausgerollten Stand entsprechen. Keine Formulare, Konten oder Uploads. Der Smoke-Test liest öffentliche Seiten und Dateien. DNS-Abgleich per Systemresolver und Google Public DNS nur mit öffentlichen Hostnamen, HTTPS mit normaler Zertifikatsprüfung. Der Test folgt Redirects manuell innerhalb der bekannten Hosts. Er speichert Pfad, ausgewählte Header-Indikatoren und Status, keine Antworttexte, Cookies oder Besucherdaten. Vorhandene alte Projekte werden nur auf der jeweiligen Startadresse geprüft. Keine Behauptung über die tatsächliche Indexierung.

```powershell
node STEP2_WEBSITE_QA/audit/smoke.mjs "$qa/first.json"
node STEP2_WEBSITE_QA/audit/smoke.mjs "$qa/next.json" "$qa/first.json"
node STEP2_WEBSITE_QA/group-live-pages.mjs "$qa/live.json"
node STEP2_WEBSITE_QA/group-journeys.mjs "$qa/journeys.json"
node STEP2_WEBSITE_QA/group-labels.mjs "$qa/live.json" $env:AXE_PATH "$qa/labels.json"
node STEP2_WEBSITE_QA/terms-browser.mjs live "$qa/terms.json"
node STEP2_WEBSITE_QA/group-lighthouse-live.mjs $cli "$qa/home.json"
node STEP2_WEBSITE_QA/group-lighthouse-live.mjs $cli "$qa/terms-lh.json" --terms
```

Ohne Vergleichsdatei gelten alle Befunde als neu. Bei Folgeläufen nur `alerts` und den Exitcode für die Meldung verwenden. `findings` enthält auch bekannte Abweichungen. Die Priorität je Schlüssel steigt etwa bei längeren Redirectketten. Neue HTTP-Statuscodes sind eigene Befunde. Der optionale dritte Dateiparameter des Smoke-Tests nimmt den aktuell geprüften Netlify-Stand im Format [deploys.json](../2026-12-28/deploys.json) entgegen, mit `-` als zweitem Argument ohne Vorbericht. Keine historischen Deploy-IDs als aktuelle Metadaten übergeben. Ohne Bestätigung bleiben SHA und Deploy null.

## PR-Vorschau

Den Deploy-Status für jedes der acht Projekte im Netlify-Konto lesen. Nur die Felder time, projects und je Projekt domain, context, state, id und sha aus der zur PR-Revision gehörigen aktuellen Vorschau exportieren. Keine Tokens. Beispiel für den Abgleich von Preview-Kontext, SHA, unveränderlicher Adresse, DE/EN, Gruppen- und Sprachlinks, Robots, Sitemap, Headern, Fehlerseite und Maschinenpark-Weiterleitungen.

```powershell
node STEP2_WEBSITE_QA/audit/preview.mjs "$qa/preview.json" (git rev-parse HEAD) "$qa/preview-check.json"
```

Für den AGB-Test eine JSON-Zuordnung Registry-ID zu geprüfter Netlify-Origin verwenden. Anwendung, E-Mail, CRM und Konten bleiben außerhalb des Tests.
