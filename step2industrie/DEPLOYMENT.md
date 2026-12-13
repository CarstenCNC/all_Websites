# Deployment

Die zweisprachige Website wird als statisches Paket gebaut. Der Projektordner verwaltet eigene Inhalte, Freigaben und Veröffentlichungen. Node.js ab Version 22 ist für Build und Test erforderlich. Die aktuelle Entwicklungsumgebung verwendet Node 24.

## Lokale Vorschau

Im Projektverzeichnis ausführen.

```powershell
npm.cmd run build
npm.cmd run serve
```

Die Vorschau liegt unter [Deutsch](http://127.0.0.1:4174/) und [Englisch](http://127.0.0.1:4174/en/). Der Server verwendet `.preview` und bindet sich an `127.0.0.1`. Die Vorschau wird mit Indexierungssperren und ohne produktive Sitemap erzeugt. Eine zusätzliche Vorschau außerhalb des Rechners braucht einen vom Betreiber festgelegten Zugangsschutz.

## Produktionspaket erstellen

1. Betreiberin, Projektkontakt und freigegebene deutsche und englische Rechtstexte stehen in `site.config.json`. Mit `domainReady: true` ist `https://step2industries.de` als kanonische HTTPS-Adresse konfiguriert. Für den Build muss das Monorepo einschließlich [Registry](../STEP2_GROUP_REGISTRY.json) und [Build-Modulen](../scripts/) vorliegen.
2. Der Auftritt verwendet Wortmarken und dokumentierte [Medien](COMPANY_DATA.md). `showBrandAssets` und `projectIntake` sind deaktiviert. Anfragen laufen über die bestätigte E-Mail-Adresse. Details stehen in [OPEN_ITEMS.md](OPEN_ITEMS.md).
3. Tests, Freigabeprüfung und Paketierung für denselben Quellstand ausführen.

```powershell
npm.cmd test
npm.cmd run validate:production
npm.cmd run package:netlify
```

Die Paketierung erzeugt `dist` mit 64 Seiten, zwei Fehlerseiten, öffentlichen Assets und einer Sitemap mit 62 Einträgen. Der Preview-Build setzt `noindex` im HTTP-Header und im HTML. Die Preview-Sitemap bleibt leer. Quellcode, Freigabedatei, Entwicklungswerkzeuge und `.preview` liegen außerhalb des Produktionspakets. Die Datei `.step2-build-output` kennzeichnet das verwaltete Ausgabeverzeichnis.

Der Build liest die [gemeinsamen B2B-AGB](../legal/terms/), prüft die Prüfsummen von Text und PDFs und übernimmt die beiden PDFs nach `/legal/terms/`. Im Produktionspaket bleiben die beiden HTML-Fassungen mit `noindex, follow` außerhalb der Sitemap. Vor der Bereitstellung beide Footer-Links auf `/agb/` und `/en/terms-and-conditions/`, den Sprachwechsel und die passenden Downloads prüfen. Für die PDFs sind `Content-Type: application/pdf` und `X-Robots-Tag: noindex` vorgesehen.

## Zielhost konfigurieren und abnehmen

| Thema | Umsetzung am Zielhost |
| --- | --- |
| Hosting | Netlify-Projekt `step2industries`, Hauptdomain `step2industries.de`, Alias `www.step2industries.de`. |
| Apache-Variante | `npm.cmd run package:production` baut für diesen alternativen Hostingpfad eine `.htaccess` mit Headern, Legacy-Weiterleitungen und Fehlerseite. |
| Netlify | `_headers` und `_redirects` sowie die Regeln der `netlify.toml` anhand der tatsächlichen Antworten prüfen. |
| Cache und Kompression | HTML, `robots.txt` und Sitemap revalidieren. Assets werden mit kurzer Cache-Dauer ausgeliefert. Kompression von HTML, CSS, JS und XML am Host prüfen. |
| Liveprüfung | HTTPS-Zertifikat, HTTP-Weiterleitung, Canonicals, Sprachalternativen, Sitemap und Crawlerzugriff prüfen. Rechtstexte, Kontaktweg, Markenlinks, Fehlerseiten und Header in beiden Sprachen kontrollieren. |
| Rollback | Den zuletzt freigegebenen Stand separat aufbewahren. Den neuen Build als eigenes Release veröffentlichen und bei Fehlern auf den vorigen Stand umschalten. |

Das vorgesehene Netlify-Projekt `step2industries` verwendet das gemeinsame GitHub-Repository mit `main` als Production Branch. Der Produktionsbefehl `npm --prefix step2industrie run package:netlify` veröffentlicht aus `step2industrie/dist`. Deploy Previews bauen mit `npm --prefix step2industrie run package:netlify:preview` und veröffentlichen aus `step2industrie/.preview`. Die rechtlichen Altpfade werden über `_redirects` ausgeliefert. Einrichtung, Vorschauzugriff und Domainstatus stehen in der [zentralen Projektübersicht](../NETLIFY_PROJECTS.md).
