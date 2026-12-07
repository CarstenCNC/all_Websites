# step2elox

Zweisprachige Website der step2part GmbH zu Eloxal und Harteloxal. Die Verfahrensseiten vergleichen Natur und Schwarz und erläutern die Bauteilauslegung. Die Anfrageseite bietet eine Zeichnungs-Checkliste, häufige Fragen, eine E-Mail-Vorlage sowie den direkten Kontakt über `office@step2part.de` oder `+49 4451 973 18 10`.

| Inhalt | Deutsch | Englisch |
| --- | --- | --- |
| Startseite | `/` | `/en/` |
| Eloxieren | `/eloxieren/` | `/en/anodising/` |
| Hartcoatieren | `/hartcoatieren/` | `/en/hard-anodising/` |
| Bauteilanfrage | `/anfrage/` | `/en/enquiry/` |
| Impressum | `/impressum/` | `/en/legal-notice/` |
| Datenschutz | `/datenschutzerklaerung/` | `/en/privacy/` |

Der bisherige Pfad `/datenschutz/` leitet weiterhin dauerhaft auf `/datenschutzerklaerung/` weiter. Unbekannte Pfade erhalten eine deutschsprachige 404-Seite. Pfade unter `/en/` erhalten die englische 404-Seite.

## Build und Netlify

Node.js 24.22.1 verwenden und die Befehle im Repository-Root ausführen.

| Kontext | Befehl | Publish-Pfad |
| --- | --- | --- |
| Produktion | `npm run build:step2elox` | `step2elox/dist` |
| Vorschau | `npm run preview:step2elox` | `step2elox/dist-preview` |
| Website-Tests | `npm --prefix step2elox test` | Temporäre Prüfausgaben |

Das separate Netlify-Projekt ist unter [step2elox-web.netlify.app](https://step2elox-web.netlify.app/) veröffentlicht. Es verwendet das Monorepo, den Production Branch `main`, ein leeres Base Directory und `step2elox` als Package Directory. Die [Netlify-Konfiguration](netlify.toml) enthält die Build- und Weiterleitungsregeln. Der Build braucht keine zusätzlichen Umgebungsvariablen.

Bis zur gesondert beauftragten Domainumschaltung bleiben beide Build-Kontexte außerhalb der Indexierung. Die Pakete liefern `noindex` als Header und HTML-Angabe, eine Crawlersperre in `robots.txt` und keine Sitemap. Der bisherige WordPress-Auftritt bleibt unter [step2elox.de](https://step2elox.de/) erreichbar. Die Domain-, HTTPS- und Mailzuordnung folgt dem [DNS-Plan](../DNS_SETUP_ALL_INKL.md).

## Quellen und Dateien

- Startseite, Betreiberangaben und historischer Datenschutzpfad stammen aus dem bestehenden Auftritt. Die neue Rechtstextfassung verwendet die bestätigte Anschrift Gewerbestraße 9 und beschreibt die Verarbeitung der statischen Netlify-Website und den bestehenden Kontaktweg. [Startseite](https://step2elox.de/) · [Impressum](https://step2elox.de/impressum/) · [Datenschutzerklärung des Bestands](https://step2elox.de/datenschutzerklaerung/) · [Neue Rechtstextquelle](content/legal.json)
- `public/assets/step2elox-logo.png` übernimmt das veröffentlichte PNG-Logo bytegleich. Auflösung 606 × 213 Pixel, SHA-256 `68371c472e716c0fc2ff5a0a22ad88574a7bc72bbedda816427b2fbd5306a3d0`. [Original-Logo](https://step2elox.de/wp-content/uploads/2024/09/step2elox-logo-e1725538858407.png)
- `public/assets/eloxal-oberflaechen.jpg` übernimmt das bisherige Hintergrundbild der Startseite bytegleich als lokal ausgelieferte Illustration. Auflösung 1920 × 1088 Pixel, SHA-256 `dde8d8fd2283ac529daf255d976e0a823677c6a5a50e2afc88dff1fb46aea2a7`. [Original-Hintergrundbild](https://step2elox.de/wp-content/uploads/2024/09/3c07c625-41e0-4919-8eed-f2aeecba81bc_out-1920x1088.jpg)
- Die Verfahrensauswahl stützt sich auf die Anbieterangaben von step2elox zu [Eloxal](https://www.wlw.de/de/firma/step2elox-22276725/produkte/eloxal-35824058) und [Hartcoatieren](https://www.wlw.de/de/firma/step2elox-22276725/produkte/hartcoatieren-35824059). Die Fachtexte erläutern die Auswahl am Bauteil. [Aluminum Anodizers Council](https://www.anodizing.org/specifying-anodized-aluminum/)
- `eloxal-muster.webp` und die kleinere Ausgabe zeigen eine mit ImageGen erstellte illustrative Materialstudie in Natur und Schwarz. Die Überschriften nutzen die lokal mitgelieferte Barlow Semi Condensed von Jeremy Tribby (SIL Open Font License, siehe `public/assets/barlow-license.txt`).
- Fließtext verwendet die Systemschriften des Endgeräts. Bilder werden lokal ausgeliefert. Die Datenschutzerklärung beschreibt die Verarbeitung für statische Auslieferung, E-Mail und Telefon. Netlifys Auftragsverarbeitungsvereinbarung vom 4. Dezember 2026 dokumentiert die Speicherfristen für Hostingprotokolle in Anhang II. [§ 5 DDG](https://www.gesetze-im-internet.de/ddg/__5.html) · [DSGVO](https://eur-lex.europa.eu/eli/reg/2016/679/oj/deu) · [§ 25 TDDDG](https://www.gesetze-im-internet.de/ttdsg/__25.html) · [Netlify DPA](https://www.netlify.com/pdf/netlify-dpa.pdf) · [Netlify-Unterauftragsverarbeiter](https://www.netlify.com/legal/subprocessors/) · [LfD Niedersachsen](https://www.lfd.niedersachsen.de/beschwerde)
