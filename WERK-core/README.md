# WERK-CORE Website

Eigenständige deutsch- und englischsprachige Marketing- und Vertriebswebsite für WERK-CORE. Der Build rendert die Seiten als HTML. Die Website benötigt im Betrieb einen statischen Webserver. Anmeldung, Mandanten, Lizenzen und Agenten verbleiben in der WERK-CORE-Anwendung.

## Lokal öffnen

Die [index.html](index.html) im Projektordner öffnet die Startübersicht mit Links zur Website, zur Roadmap und zum Changelog. Die Dateivorschau lässt sich ohne Webserver im Browser öffnen. Nach Änderungen an Inhalten, Gestaltung oder Bildern `npm run build` erneut ausführen und die Vorschau im Browser neu laden.

Node.js ab Version 22 verwenden.

```sh
npm run build
npm run preview
```

Die HTTP-Vorschau läuft auf [127.0.0.1:4184](http://127.0.0.1:4184/). `PORT` setzt bei Bedarf einen anderen Port. Mit `npm test` lassen sich Vorschau und indexierbarer Build getrennt in einem temporären Verzeichnis prüfen.

## Inhalte pflegen

- `content/pages.mjs` enthält Produktseiten, Titel, Beschreibungen, deutsch-englische Routen und freigegebene Kontaktadressen.
- `content/articles.mjs` enthält die Fachartikel und ihre Quellen.
- [AGB-Modul](../scripts/terms.cjs) und [gemeinsame Inhalte](../legal/terms/) liefern die B2B-AGB unter `/agb/` und `/en/terms-and-conditions/` mit Sprachwechsel und PDF-Download.
- `scripts/render.mjs` enthält die gemeinsame Seitenstruktur und die synthetischen Demo-Abläufe.
- `static/assets/` enthält das Stylesheet, lokale Schriftdateien und die Produktbilder.
- `dist/` enthält ausschließlich das für die Website erzeugte Auslieferungspaket.

## Produktion

Der Netlify-Produktionsbefehl `npm run netlify:production` baut das statische Paket mit den zweisprachigen Rechtstexten aus [content/legal.json](content/legal.json). Die Domain [www.werk-core.de](https://www.werk-core.de/) ist für Canonicals, Sprachalternativen und Sitemap aktiviert. Die App-Aufnahmen bleiben bis zur gesonderten Medienfreigabe in der lokalen Vorschau. Die Einstellungen und der Ablauf stehen unter [Deployment](DEPLOYMENT.md).

Die verlinkte Anmeldung lässt sich über `SITE_APP_URL` konfigurieren. Der Standard ist `https://www.app.werk-core.de/`. Eine leere Variable blendet den externen Zugang aus und bietet den technischen Kontakt an.

Produktstatus, Quellen und offene Freigaben stehen in [Product Capabilities](PRODUCT_CAPABILITIES.md) und [Open Items](OPEN_ITEMS.md).
