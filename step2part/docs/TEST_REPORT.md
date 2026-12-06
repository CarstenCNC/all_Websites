# Testbericht

Stand 6. Dezember 2026. Geprüft wurde die lokale DE/EN-Vorschau der Version 0.2.0. Der produktive WordPress-Ausgangsstand ist im [SEO-Audit](SEO_AUDIT.md) dokumentiert.

## Funktionsprüfung

| Prüfbereich | Ergebnis |
|---|---|
| Statische Seitengenerierung und Routing | `npm test` erfolgreich nach dem abschließenden Build. Geprüft wurden 90 deutsche und englische Seiten, 60 Sitemap-URLs, 48 Weiterleitungsregeln, Metadaten, strukturierte Daten und der Paket-Freigabemechanismus. Der HTTP-Test prüfte die Route-Zielstatus, Weiterleitungen und den Ausschluss privater Pfade. |
| Navigation und Responsive Design | `npm run test:browser` erfolgreich. Chrome 158 prüfte beide Startseiten bei 390, 768, 1024 und 1440 CSS-Pixeln. Das mobile Menü lässt sich öffnen und mit Escape schließen, der Fokus kehrt zur Menütaste zurück. Sprachwechsel und Seitenbreite waren in allen acht Kombinationen korrekt. |
| Maschinenpark | In beiden Sprachen waren 15 Maschinen- und Robotikeinträge vorhanden. Geprüft wurden Kategorie, Verfahren, Trefferanzahl und Rücksetzen. Die Filter nach Achsanzahl und nutzbarem Arbeitsraum wurden mit synthetischen Testwerten einschließlich Kombination, leerem Ergebnis und Rücksetzen geprüft. Ihre Anzeige auf der Website bleibt an freigegebene Konfigurationen gebunden. |
| Indexierbare Inhalte ohne JavaScript | Alle 60 Sitemap-Pfade lieferten lokal 200. Überschriften, Ersatznavigation, individuelle Metadaten, Canonical, Sprachverweise und JSON-LD waren vorhanden. Beide Maschinenparkseiten zeigten alle Karten. Ein unbekannter Testpfad lieferte 404. |
| Kontakt und Online-Anfrage | Lokaler Browserdurchlauf in beiden Sprachen mit E-Mail-Fallback ohne JavaScript, Mehrbauteilanfrage, Datei-Upload und Wiederholung nach simuliertem Fehler. Vier Backendtests bestanden. Sie decken erfolgreiche Annahme mit Wiederholschutz, fehlerhafte Formate und Größen, fremde Herkunft, Scannerfehler, Aufräumen und die gesperrte Standardkonfiguration ab. [Sicherheitsbericht](SECURITY_REPORT.md) |
| Sicherheit und Vorschaupaket | `npm run test:security` erfolgreich für 60 Paket-URLs mit aus der nginx-Konfiguration übernommenen Headern. Browser-Skripte, Ressourcen und DE/EN-Ersatznavigation luden ohne Fehler. Die Browserweiterleitung für den älteren Maschinenparkpfad erhielt Parameter und Fragment. |
| Tatsächlicher nginx-Prozess | Windows nginx 1.30.8 über lokalem HTTP. `nginx -t`, 60 Sitemap-URLs, alle 48 permanenten Weiterleitungen mit Querystring, zweisprachige 404-Antworten, private Pfade, gzip, CSP und nosniff erfolgreich. |
| Lokaler Fachartikeleditor | In Chrome bei 390 CSS-Pixeln geprüft. JSON laden, einen Artikel bearbeiten, Freigabe zurücksetzen und geänderte Datei herunterladen. Die Teständerung blieb in der Browserdatei. |
| Automatisierte Barrierefreiheit | axe-core meldete auf den beiden Start-, Maschinenpark- und Anfrageseiten keine WCAG-A/AA-Verletzung. Die Seiten wurden bei 390 CSS-Pixeln geprüft. Kontraste, einzelne Beziehungen zwischen sichtbarem Text und zugänglichem Namen sowie Linkerkennung im Fließtext sind zusätzlich manuell zu prüfen. |
| Vertriebskennzahlen | Die automatisierten Dashboard-Checks zu getrennten Datenquellen, Bezugsgrößen, fehlenden Kennzahlen, Eingabeprüfung und CLI-Ausgabe bestanden. |

Browserprüfung und Test des Vorschaupakets wurden nach dem abschließenden Build erfolgreich wiederholt. Der Browserprüflauf meldete auf den Startseiten 16.497 Byte unkomprimiertes JavaScript und einen lokalen CLS von 0 bei allen vier Auflösungen. Die Testgrenze für die Summe der Skripte lag bei 150 kB. [Browserprüfung](../tools/test-growth-browser.js)

## Mobiler Lighthouse-Labortest

Lighthouse 13.7.0 mit lokalem Chrome. Die Score-Stichprobe umfasst vier Kategorien und je einen mobilen Durchlauf pro Startseite am integrierten Stand vor dem abschließenden Browserdurchlauf.

| Adresse | Performance | Barrierefreiheit | Best Practices | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| DE-Vorschau `/` | 100 | 100 | 100 | 100 | 1,2 s | 0 | 50 ms |
| EN-Vorschau `/en/` | 100 | 100 | 100 | 100 | 1,4 s | 0 | 0 ms |

Je Startseite wurden rund 191 KiB übertragen. Die Laufzeitwerte gelten für die lokale Messumgebung. INP und Core-Web-Vitals-Feldwerte sind für den Relaunch erst nach geeigneter Produktionserhebung bewertbar. [PageSpeed-Dokumentation](https://developers.google.com/speed/docs/insights/v5/about)

## Reproduktion

Die optionalen Programme für Browserprüfungen liegen im QA-Verzeichnis außerhalb des Webroots. Das Skript startet einen lokalen Preview-Server. Ein vorhandener Preview-Server kann mit `QA_BASE_URL` angegeben werden.

```powershell
npm.cmd test
$qa = Join-Path $env:TEMP 'step2part-qa'
npm.cmd install --prefix $qa playwright axe-core lighthouse
$env:PLAYWRIGHT_MODULE = Join-Path $qa 'node_modules/playwright'
$env:AXE_CORE_MODULE = Join-Path $qa 'node_modules/axe-core'
npm.cmd run test:browser
npm.cmd run test:security
```

Chrome wird über den installierten Chrome-Kanal geöffnet. `CHROME_PATH` kann auf eine abweichend installierte ausführbare Datei zeigen. `QA_REPORT_PATH` speichert eine optionale JSON-Evidenzdatei im jeweils angegebenen Pfad.

## Freigabe und verbleibende Prüfungen

- Die Produktionsvalidierung hat die Veröffentlichung erwartungsgemäß gesperrt. Offen waren die Freigaben für Unternehmensdaten, Rechtstexte, Datenschutz und Hosting sowie Platzhalter in den deutschen und englischen Datenschutz- und AGB-Seiten.
- Staging-Abnahme mit Zielserver, TLS, echtem Schadsoftwarescanner, dauerhaftem privatem Speicher, Benachrichtigung, Aufbewahrung und End-to-End-Betrieb der Uploadstrecke steht aus.
- Vollständige manuelle WCAG-Prüfung, externe Linkziele außerhalb der Audits und nutzerbasierte INP-Messungen stehen aus.
- Der Schema Markup Validator prüfte den im Build erzeugten JSON-LD-Graphen der Leistungsübersicht `/leistungen/` im Code-Modus mit 0 Fehlern und 0 Warnungen. Das Ergebnis umfasst die CollectionPage mit verknüpfter Organization, WebSite, ImageObject und BreadcrumbList. Der Google Rich Results Test forderte beim Einreichen desselben Codeausschnitts eine Anmeldung. Die Rich-Results-Prüfung bleibt offen. Der URL-Modus benötigt anonym öffentlich erreichbare Ressourcen. [Schema Markup Validator](https://validator.schema.org/) · [Google Rich Results Test](https://support.google.com/webmasters/answer/7445569?hl=en)

## Nachprüfung für Staging 0.2.1

| Prüfung | Lokaler Befund |
|---|---|
| Anschrift und Datenschutzentwürfe | Chrome DevTools bestätigte die Anschrift Gewerbestraße 9, 26316 Varel im sichtbaren Text und in den strukturierten Daten auf Kontakt, Standort, Impressum und Datenschutz in beiden Sprachen. Die acht Ansichten enthielten keine alte Anschrift. Beide Datenschutzseiten zeigten ihren Staging-Titel und führten `legal-status=draft` sowie `noindex,follow`. |
| Browser und Responsive Design | `npm run test:browser` in Chrome 158.0.8127.108 erfolgreich. 390, 768, 1024 und 1440 CSS-Pixel in beiden Sprachen ohne horizontalen Überlauf. 60 Sollpfade auch ohne JavaScript erreichbar. 15 Bestandskarten je Sprache und Filtertest mit synthetischen Größenwerten. Sechs axe-core-Stichproben ohne automatisierte Verstöße. Die manuelle Barrierefreiheitsprüfung bleibt offen. |
| Kontakt | `npm run test:contact` erfolgreich. E-Mail-Entwürfe, Mehrteileanfrage über simulierte API und E-Mail-Pfad ohne JavaScript in beiden Sprachen geprüft. |
| CSP im Vorschaupaket | `npm run test:security` erfolgreich für 60 Paketpfade. Geprüft wurden CSP-kompatible Auslieferung, Ressourcen, Ersatznavigation und die Maschinenpark-Weiterleitungen im Browser. |
| nginx-Stagingpaket | `release/staging-Pejyv5` mit einem lokalen TLS-Testzertifikat und echtem nginx geprüft. `nginx -t` bestand. Ohne Anmeldung griff der Zugriffsschutz vor der Weiterleitung mit HTTP 401. Mit Anmeldung wurden 60 Sollpfade und 52 Weiterleitungen geprüft. `noindex`, `no-store`, CSP und die Sperre von GET und POST für die Online-Annahme waren wirksam. |

Die lokale TLS-Prüfung verwendet das vorbereitete Paket. Die Bereitstellung und Abnahme mit dem tatsächlichen Staging-Host, dessen Zertifikat und benannten Prüfern stehen aus. Die früheren Lighthouse-Werte oben beziehen sich auf Version 0.2.0.

Mit der bestätigten Rufnummer und dem fest eingetragenen Staging-Host wurde `release/staging-dGxKuc` neu erzeugt. `npm test` und der lokale HTTPS-Test mit nginx bestanden erneut.
