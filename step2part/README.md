# step2part Website

Zweisprachige Website für CNC-Fertigung, Maschinenpark und Bauteilanfragen. Die öffentliche Website besteht aus statischem HTML, CSS und Browser-JavaScript. Node.js 24 erzeugt und prüft die Seiten ohne Installation von Produktionsabhängigkeiten.

## Entwickeln und prüfen

```powershell
npm run build:all-pages
npm test
npm run package:preview
npm run package:staging
npm run serve
```

Die lokale Website läuft unter `http://127.0.0.1:4173`. Der Maschinenbuild `npm run build:machines` aktualisiert die Bestandsdarstellung, Vorschauen und Anfrageoptionen. Nach Änderungen an Seiteninhalten, Navigation oder Routen den vollständigen Build verwenden.

Für die optionalen Browserprüfungen stehen `test:browser`, `test:contact` und `test:security` bereit. Externe Browserwerkzeuge lassen sich getrennt vom Projekt installieren. [Testbericht](docs/TEST_REPORT.md)

## Inhalte pflegen

| Inhalt | Quelle |
|---|---|
| Kontakt- und Gesellschaftsdaten | `site.config.json`, mit Quelle, Prüfdatum und Freigabe |
| Maschinen, bestätigte Daten und Bildrechte | `data/machines.json` |
| Zweisprachige Themenübersichten und technische Fragen | `data/platform.json`, `data/service-questions.json` |
| Fachartikel | `data/knowledge.json`, mit lokalem Editor unter `tools/knowledge-editor.html` |
| Bestandsseiten und Navigation | `tools/generate-pages.js`, `js/layout.js` |
| B2B-AGB unter `/agb.html` und `/en/agb.html` | `../scripts/terms.cjs` und `../legal/terms/`. Der Build kopiert die PDFs in den lokalen Webroot. |
| Permanente Weiterleitungen | `data/redirects.json` |

Die Kontaktseite bietet standardmäßig einen E-Mail-Entwurf. Der separat betreibbare Anfrage- und Uploaddienst steht unter `services/inquiry/`. [Dienst und Aktivierung](services/inquiry/README.md)

Produktionspakete erfordern bestätigte Unternehmensdaten, rechtlich geprüfte Seiten sowie Datenschutz- und Hostingfreigaben. Der Validator und das Produktionspaket prüfen diese Voraussetzungen. [Deployment](docs/DEPLOYMENT.md)

Das Staging-Paket legt den HTML-Webroot und die VHost-Konfiguration getrennt ab. Die lokale Paketierung benötigt weder Hosting-Zugang noch Zugangsdaten für die Prüfer. [Offene Angaben für die Abnahme](docs/OPEN_ITEMS.md)

[Projektstatus](docs/PROJECT_STATUS.md) · [Offene Punkte](docs/OPEN_ITEMS.md) · [Interner Vertriebsbericht](docs/ANALYTICS_DASHBOARD.md)
