# STEP2-Websites · Prüfung am 28. Dezember 2026

**Stand für die Abnahme im Themenbranch.** Kein Merge, keine Produktionsveröffentlichung. Basis ist der bei GitHub und lokal abgeglichene main-Commit `675791d13ad82234363005253e73f005c6499cc7b34cf1f87e9c85e2427d262a`. Die ursprüngliche Arbeitskopie mit offenen Änderungen blieb erhalten. Abgleich auf separaten Worktrees mit Node 24.22.1, npm 11.19.1 und dem Player-Lockfile. Die Medienfreigabe aus der lokalen Fotoliste wurde für vier der bereitgestellten Dateien übernommen.

[Abnahmepunkte P0–P2](backlog.md) · [Medien und Fotoplan](medien.md) · [Prüfbefehle](../audit/README.md) · [Rückkehrpunkte](deploys.json)

## Bildschirmvergleich

Jeweils links der bisherige Git-Stand, rechts die geänderten lokalen Produktionspakete. Chrome 159, reduzierte Bewegung. Die Tafeln zeigen den Einstieg und verlinken keine echten Anfragewege. Die vollständigen Aufnahmen können mit dem [Vergleichsskript](../audit/comparison.mjs) erneut erstellt werden.

| Sprache | Mobil | Desktop |
| --- | --- | --- |
| Deutsch | [390 px](de-390.jpg) | [1366 px](de-1366.jpg) |
| English | [390 px](en-390.jpg) | [1366 px](en-1366.jpg) |

## Änderungen und Grenzen

| Einstieg und Sitemap-Soll | Umsetzung auf Deutsch und Englisch | Freigabestand |
| --- | --- | --- |
| step2industries.de · 62 | Freigegebener Merkmalsbaum als Einstieg, Weg zum Fachbereich, 14 sprachspezifische Profiltitel mit Anfragehilfen | Dachmarke, keine Holdingbehauptung. Zusätzliche Markenbilder bleiben aus |
| www.step2part.de · 60 | Fadal im Einstieg, Maschinenbilder mit Rechteprüfung, neutrale Ersatztexte, Standort Varel, Zeichnungsstand, Lieferziel, Passung und Finish | 10 CNC und 5 Roboter. Vier weitere IDs gesperrt. Kein Upload, inquiryEnabled=false |
| www.step2elox.de · 0 | Legierung, Natur/Schwarz und Passungen für Anfragen, gekennzeichnete Studie. Altbild ohne Einbindung | searchApproved=false. Acht Kernseiten nur im isolierten Test freigegeben |
| www.step2automation.de · 68 | Mobil zuerst Projektanfrage, CNC-Handling, Kameraprüfung und Steuerung, KI-Hinweis am Konzept | E-Mail, intakeApproved=false. Keine RoboMan-Referenz |
| www.step2calc.de · 70 | STEP-Import, Testteil, Losgrößenrechnung, Kalkulationsvorschlag mit menschlicher Prüfung | Release Candidate, homeScreenshotApproved=true, showDevelopmentMedia=false. Kein Kundenzugang zugesagt |
| www.werk-core.de · 84 | Einkauf und Freigabe am Vorgang, interner Betrieb, Demo, Symbolbild, Produktbezug im Schema | screenshotsApproved=false. /login/ und https://www.app.werk-core.de/ HTTP 200, kein Login |
| www.werk-ai-player.de/de/ · 28 | Windows, CNC-Schichtübergabe und vorbereitete Antwort. Bedienung nach dem Start der Komponenten | release=null, keine Downloads, keine Modellberechnung im Browser |
| www.werk-ai-studio.de · 30 | Testfall fehlende Losgröße, Modellvergleich, sichtbarer Entwicklungsstand und Kennzeichnung simulierter Werte | Keine freigegebene Version, kein Benchmark oder Download |

Die gemeinsame Organization-ID bleibt https://www.step2part.de/#organization. Der gemeinsame Herausgeber übernimmt Anschrift, Büro und E-Mail aus der Registry. Projektkontakt und Büro sind bei Automation und Industries getrennt. Bestehende Service-, Produkt-, Artikel- und Breadcrumb-Knoten sowie die skriptfreie Elox-Microdata bleiben erhalten. Keine neuen externen Profile, Tracker oder Dienste.

## Stand vor dem Branch

Netlify meldete am 28.12. um 20:10 UTC sieben aktive Deploys auf `afd9b930` und Automation auf `675791d`. Die [unveränderlichen URLs](deploys.json) antworteten mit 200, beim Player direkt unter /de/. Vor einer Freigabe die IDs erneut mit dem jeweils veröffentlichten Stand vergleichen. Bei Regression nur im betroffenen Projekt den dann bestätigten Vorgänger über **Publish Deploy** wiederherstellen, anschließend Hauptadresse, Sprachpfade, Kontakt, Sperren, Redirects und Header prüfen. Die zugehörige Git-Korrektur über einen eigenen PR dokumentieren. Keine Umschaltung im Test.

- [Live-Abgleich](live.json) gegen den Basis-Build mit 444 Inhaltsseiten, einschließlich 42 noindex. Keine Abweichung nach Normalisierung der Zeilenenden und der Angular-Template-IDs. [56 Wechsel](journeys.json) über die öffentlichen Gruppenlinks. Alle öffentlichen Prüfungen ohne Anfrageversand.
- [Erstlauf](live-baseline.json) und [Folgelauf](live-followup.json) mit 627 unterschiedlichen Prüf-URLs, einschließlich Hostvarianten, historischer Redirects, der sieben Sitemaps, 402 Sitemap-Zielen, ausgeschlossener Seiten und kritischer Dateien. Je ein echter 404 pro Hauptdomain. Alle 402 Soll-URLs erreichbar. Kein neuer Befund im zweiten Lauf. Die 18 bestehenden Meldeschlüssel umfassen HTTP und HTTPS der sechs alten Netlify-Starts, zwei davon je Protokoll zusätzlich ohne noindex, und zwei dreistufige HTTP-Ketten des Players. Die Altprojekte wurden nicht geändert. staging.step2part.de antwortete separat mit 401. Kein Anmeldeversuch.
- Systemresolver und öffentlicher A-Abgleich ohne Auflösungsfehler. Erfolgreicher HTTPS-Abruf mit TLS-Prüfung am ausführenden Standort. Abweichende CDN-IP-Adressen allein belegen keinen Fehler. Kein globaler DNS-, Zertifikats- oder Indexnachweis.
- Die Produktionsregeln erlauben Googlebot, Bingbot, OAI-SearchBot und PerplexityBot auf sieben Startseiten. Elox sperrt alle. step2part sperrt GPTBot, Automation zusätzlich Google-Extended und ClaudeBot. Die Netlify-Vorschau von part übernimmt jetzt ausdrücklich den GPTBot-Ausschluss. Suchcrawler können dort weiterhin noindex lesen. Keine Trainingsfreigabe aus der Suchfreigabe abgeleitet.
- [Suchkonten und nächste Schritte](backlog.md) sind getrennt von den technischen Messungen. Der Suchtreffer zum alten Apex zeigt noch die frühere Adresse. Die heutige Antwort führt per 301 zu www. Keine Aussage über die Position bei Google, spätere Sichtbarkeit oder eingegangene Anfragen.

## Tests und Messgrenzen

[Ausgangsmatrix](before.txt) und [erste Branch-Matrix](after.txt) mit acht erfolgreichen Befehlen. In einem weiteren sauberen Export erreichten drei Player-Interaktionstests die vorgerenderten Elemente vor der Initialisierung. Die Nachbesserung sperrt diese Eingaben bis zum ersten Client-Render. Der direkte E-Mail-Link ist im HTML nutzbar. Neue Tests unterbrechen das Laden der Skripte und prüfen den verbleibenden Kontaktweg. Der bisherige No-Script-Test versuchte danach, gesperrte Felder auszufüllen. Er prüft nun zuerst die Sperre und aktiviert die Elemente nur in der lokalen Testseite, um den Schutz durch method=dialog separat zu prüfen.

[Abschlussmatrix mit Zwischenfehlern](matrix.json) zum Quellstand 9f0a10d. Der wiederholte Sammelcheck im frischen Worktree sowie die sieben übrigen Befehle bestanden, darunter je 18 Player-Tests in Vorschau und Produktionspaket. [Player nach der Korrektur](lh-player.json) mit 98–100 Performance. Die nachfolgenden Änderungen beschränken sich auf QA und Dokumentation.

- [Vorher](before.json) und [Branch](../group-browser.json) mit 288 Fällen je Lauf. Acht Startseiten, DE/EN, mit und ohne JavaScript, 320, 375, 390, 430, 768, 1024, 1366, 1440 und 1920 px. Gruppenwechsel per Tastatur, Fokus, lokale Menüs, Überschriften, Überlauf und Netzwerklinks. Automatisierte axe-Prüfung in 32 Konstellationen pro Lauf. [Paketprüfung](../group-pages.json) einschließlich 18 Fehlerdokumenten, Sprachpaaren, Canonicals, Ankern und strukturierten Daten.
- [Label vor](before-labels.json) und [nach](after-labels.json) auf 444 Seiten jeweils ohne Befund der Einzelregel. [Automation](automation-browser.json) mit 80 Desktop- und 80 Mobilrouten. [Part](part-browser.json) mit zehn Breiten im Einstieg, [lokalem Kontakt-Mock](part-contact.json) und [Headerprüfung](part-security.json). Automatisierte Verfahren ersetzen keine vollständige manuelle WCAG-Abnahme.
- AGB-Prüfungen mit axe und PDF-Hashes in [Chrome](../terms-browser.json), [Firefox](terms-firefox.json), [WebKit](terms-webkit.json) sowie [öffentlich](terms-live.json). Die zusätzlichen Engines wurden am Zwischenstand vor der Player-Nachbesserung geprüft.
- [Lighthouse 13.7.0 live](lh-live.json) bestand auf 32 Startansichten mit Performance 94–100, maximalem LCP 2376 ms und CLS unter 0,079. [AGB live](lh-terms.json) erreichten 31/32, Elox DE mobil lag bei 89 Performance. AGB und Elox sind absichtlich nicht indexierbar und fallen aus der SEO-Schwelle.
- [Lokaler Laborlauf](lh-local.json) mit geänderten Produktionspaketen. Schrittweise Korrektur bei step2part nach 88 Punkten und CLS 0,176 auf EN mobil. [Zwischenlauf](lh-part-final.json) mit 98 Punkten dort, gleichzeitig DE Desktop 60 Punkte und TBT 9854 ms unter paralleler Last. [Separater Lauf](lh-part-serial.json) ohne weitere Lighthouse-Prozesse auf demselben Quellstand mit 97–100 Punkten und CLS 0. [Schriftverzögerung vorher](before-delayed-font.json) und [nachher](after-delayed-font.json) mit 800 ms künstlicher Verzögerung, auf allen acht getesteten Einstiegsvarianten danach ohne Verschiebung.
- Die geänderten lokalen Startseiten erreichten mit der separaten Part-Messung mindestens 90 Performance, 100 Accessibility, 100 Best Practices und 100 SEO auf indexierbaren Seiten. Maximaler lokaler LCP 3609 ms bei Automation mobil, CLS unter 0,020. Die Loopback-Messung ohne CDN ist kein direkter Geschwindigkeitsvergleich mit Live. Keine Feldwerte für LCP, INP oder CLS. TBT ist separat ausgewiesen.
