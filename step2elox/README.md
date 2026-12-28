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
| AGB für Geschäftskunden | `/agb/` | `/en/terms-and-conditions/` |

Der bisherige Pfad `/datenschutz/` leitet weiterhin dauerhaft auf `/datenschutzerklaerung/` weiter. Unbekannte Pfade erhalten eine deutschsprachige 404-Seite. Pfade unter `/en/` erhalten die englische 404-Seite.

## Build und Netlify

Node.js 24.22.1 verwenden und die Befehle im Repository-Root ausführen.

| Kontext | Befehl | Publish-Pfad |
| --- | --- | --- |
| Produktion | `npm run build:step2elox` | `step2elox/dist` |
| Vorschau | `npm run preview:step2elox` | `step2elox/dist-preview` |
| Website-Tests | `npm --prefix step2elox test` | Temporäre Prüfausgaben |

Die Hauptdomain [www.step2elox.de](https://www.step2elox.de/) und die [englische Startseite](https://www.step2elox.de/en/) antworten am öffentlichen Netlify-Ziel mit HTTP 200. Der Produktionsbuild generiert aus der [Gruppenregistrierung](../STEP2_GROUP_REGISTRY.json) für alle 14 Inhaltsseiten Canonical, Sprachalternativen und Open-Graph-Daten. Vorschauen und Fehlerseiten erhalten keine kanonischen Verweise. Schema.org-Microdata verbinden Website, Leistungsseiten und Betreiberangaben im statischen HTML.

Das Netlify-Projekt verwendet das Monorepo, den Production Branch `main`, ein leeres Base Directory und `step2elox` als Package Directory. Die [Netlify-Konfiguration](netlify.toml) enthält die Build- und Weiterleitungsregeln. Der Build braucht keine zusätzlichen Umgebungsvariablen.

Die Indexierung wird separat freigegeben. Die Pakete liefern `noindex` als Header und HTML-Angabe, eine Crawlersperre in `robots.txt` und keine Sitemap. Die Domain-, HTTPS- und Mailzuordnung folgt dem [DNS-Plan](../DNS_SETUP_ALL_INKL.md).

Das [zentrale AGB-Modul](../scripts/terms.cjs) stellt beide Sprachfassungen und lokale PDF-Downloads unter `/legal/terms/` bereit. Die Indexierungssperre `noindex, nofollow` gilt weiterhin für das gesamte Elox-Paket.

### Suchfreigabe und Medienprüfung vom 28.12.2026

Die [Suchregel](scripts/search-policy.mjs) steht auf `searchApproved = false`. Eine Änderung erfordert eine ausdrückliche Freigabe und einen eigenen geprüften PR. Keine Umgebungsvariable aktiviert die Suche. `npm --prefix step2elox test` erzeugt ausschließlich in einer temporären Kopie einen möglichen Freigabestand. Danach prüft der Test die bytegleiche Rückkehr zum gesperrten Paket.

Der Vorschlag beschränkt die Sitemap auf acht Seiten aus Start, beiden Verfahren und Anfrage in DE und EN. Googlebot, Bingbot und OAI-SearchBot könnten diese Seiten abrufen. Für andere Crawler einschließlich GPTBot bliebe die allgemeine Sperre bestehen. Die Vorschau bleibt vollständig gesperrt. Rechtstexte, Fehlerdokumente und AGB-PDFs behalten ihre Indexierungssperren. Nach Freigabe die gruppenweiten Sollwerte und Tests gesondert anpassen, in der Vorschau die Sperre und nach der autorisierten Veröffentlichung die tatsächlichen Header, Statuscodes, Sprachpaare und Sitemap prüfen. Webmaster-Einreichung separat freigeben.

Der neue Website-Stand kennzeichnet die Materialstudie in Bildunterschrift, Alttext und Open Graph als KI-Illustration. Die bisherige JPG-Datei bleibt an der alten URL erreichbar, wird aber nicht mehr in den Verfahrenskarten verwendet. Herkunft und Rechte als eigene Aufnahme sind ungeklärt. Für Originalaufnahmen fehlen freigegebene Ansichten von Becken, Gestell und vergleichbaren Proben vor und nach der Beschichtung.

Die Prüfung vom 13. Dezember 2026 umfasste beide Sprachfassungen, die Links in allen 16 Fußzeilen einschließlich der Fehlerseiten, die Druckansicht und die Tastaturbedienung ohne JavaScript in Chrome und WebKit bei acht Breiten von 320 bis 1920 Pixeln. Die lokal heruntergeladenen PDFs aus Vorschau und Produktionspaket entsprachen bei aktiviertem und deaktiviertem JavaScript bytegenau der Quelle. Bei einer beschädigten PDF im isolierten Test brach der Build ab und beide letzten Pakete blieben unverändert.

## Prüfung am 13. Dezember 2026 vor der AGB-Erweiterung

Die zwölf Inhaltsseiten antworteten am Netlify-Ziel über HTTPS mit HTTP 200. Der alte Datenschutzpfad leitete mit 301 weiter. Die DNS-Antworten wichen um 20:27 UTC noch ab. Cloudflare lieferte das Netlify-Ziel, Google einen älteren A-Eintrag. Vor einer Umschaltung die öffentliche Auflösung erneut prüfen.

Die lokalen Produktionsdateien bestanden die Browserprüfungen in Chrome und WebKit. Lighthouse 13.7.0 erreichte in beiden Sprachen 99 Punkte für mobile Performance, 100 für Desktop-Performance sowie 100 für Barrierefreiheit und Best Practices. Der SEO-Wert von 61 ergibt sich aus der Indexierungssperre und dem von der CSP blockierten Abruf der `robots.txt` durch Lighthouse. Der direkte HTTP-Abruf lieferte den erwarteten Status 200 mit `Disallow: /`. [Messdaten](../STEP2_WEBSITE_QA/network-surface-automation.json) · [Browsertest der Gruppenlinks](../STEP2_WEBSITE_QA/group-browser.mjs)

## Quellen und Dateien

- Startseite, Betreiberangaben und historischer Datenschutzpfad stammen aus dem bestehenden Auftritt. Die Rechtstexte verwenden die bestätigte Anschrift Gewerbestraße 9 und beschreiben die Verarbeitung der statischen Netlify-Website und den bestehenden Kontaktweg. [Impressum](https://www.step2elox.de/impressum/) · [Datenschutzerklärung](https://www.step2elox.de/datenschutzerklaerung/) · [Rechtstextquelle](content/legal.json)
- Das [lokale PNG-Logo](public/assets/step2elox-logo.png) entspricht der früheren WordPress-Datei `/wp-content/uploads/2024/09/step2elox-logo-e1725538858407.png`. Auflösung 606 × 213 Pixel, SHA-256 `68371c472e716c0fc2ff5a0a22ad88574a7bc72bbedda816427b2fbd5306a3d0`.
- Das [lokale Hintergrundbild](public/assets/eloxal-oberflaechen.jpg) entspricht der früheren WordPress-Datei `/wp-content/uploads/2024/09/3c07c625-41e0-4919-8eed-f2aeecba81bc_out-1920x1088.jpg`. Auflösung 1920 × 1088 Pixel, SHA-256 `dde8d8fd2283ac529daf255d976e0a823677c6a5a50e2afc88dff1fb46aea2a7`.
- Die Verfahrensauswahl stützt sich auf die Anbieterangaben von step2elox zu [Eloxal](https://www.wlw.de/de/firma/step2elox-22276725/produkte/eloxal-35824058) und [Hartcoatieren](https://www.wlw.de/de/firma/step2elox-22276725/produkte/hartcoatieren-35824059). Die Fachtexte erläutern die Auswahl am Bauteil. [Aluminum Anodizers Council](https://www.anodizing.org/specifying-anodized-aluminum/)
- `eloxal-muster.webp` und die kleinere Ausgabe zeigen eine mit ImageGen erstellte illustrative Materialstudie in Natur und Schwarz. Die Überschriften nutzen die lokal mitgelieferte Barlow Semi Condensed von Jeremy Tribby (SIL Open Font License, siehe `public/assets/barlow-license.txt`).
- Fließtext verwendet die Systemschriften des Endgeräts. Bilder werden lokal ausgeliefert. Die Datenschutzerklärung beschreibt die Verarbeitung für statische Auslieferung, E-Mail und Telefon. Netlifys Auftragsverarbeitungsvereinbarung vom 4. Dezember 2026 dokumentiert die Speicherfristen für Hostingprotokolle in Anhang II. [§ 5 DDG](https://www.gesetze-im-internet.de/ddg/__5.html) · [DSGVO](https://eur-lex.europa.eu/eli/reg/2016/679/oj/deu) · [§ 25 TDDDG](https://www.gesetze-im-internet.de/ttdsg/__25.html) · [Netlify DPA](https://www.netlify.com/pdf/netlify-dpa.pdf) · [Netlify-Unterauftragsverarbeiter](https://www.netlify.com/legal/subprocessors/) · [LfD Niedersachsen](https://www.lfd.niedersachsen.de/beschwerde)
