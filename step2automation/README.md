# step2automation

Zweisprachige Website für industrielle Automatisierung, Robotik und Sondermaschinenbau. Das HTML wird mit Node.js 24 statisch erzeugt. Die Website und der Anfragedienst laufen eigenständig im Repository.

```powershell
npm test
npm run serve
```

Die lokale Staging-Vorschau läuft auf http://127.0.0.1:4176/. Der Server baut das Staging-Paket beim Start. Für die Anfragefunktion ausschließlich synthetische Daten und Testdateien verwenden.

Öffne die `index.html` in diesem Ordner per Doppelklick für die Dateivorschau. Nach Änderungen aktualisiert `npm.cmd run build` die Vorschau. Lade anschließend die Browserseite neu. Die Anfragefunktion benötigt die Staging-Vorschau über HTTP.

- `data/pages.js` enthält die zweisprachigen Leistungs- und Fachinhalte.
- `templates/` enthält Seitentypen, Layout, Startseite und Projektanfrage.
- `site.config.json` enthält Betreiberangaben, Kontaktdaten und Freigaben.
- Das [zentrale AGB-Modul](../scripts/terms.cjs) liefert die Seiten `/agb/` und `/en/terms-and-conditions/` sowie beide PDF-Downloads unter `/legal/terms/`. Die Seiten bleiben aus der Sitemap ausgeschlossen. Footer und Sprachwechsel funktionieren auch ohne JavaScript.
- `npm run build` und `npm run package:staging` schreiben das gesperrte Paket nach `dist-staging/`.
- `npm run validate:production` prüft die verbindlichen Freigaben und rendert zur Kontrolle im Speicher.
- `npm run package:production` schreibt bei gültigen Freigaben das Paket nach `dist/`.
- `npm run check:deployment` prüft die freigegebene Domain lesend. `npm run check:deployment -- --staging` prüft die lokale Vorschau.
- `npm run serve:intake` startet den separaten Produktionsdienst mit freigegebener Host-, Speicher- und Scannerkonfiguration.

Für die Inhaltspflege siehe [Content-Plan](CONTENT_PLAN.md). Für Hosting, Wahrung der Freigaben und Rollback siehe [Deployment](DEPLOYMENT.md). Der [Testbericht](TEST_REPORT.md) enthält die Ergebnisse und Voraussetzungen für die Browserabnahme.
