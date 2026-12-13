# Freigabe und Rückkehr zum vorherigen Stand

Geltungsbereich ist die Vernetzung der acht bestehenden öffentlichen Websites im Repository `CarstenCNC/all_Websites`. Die projektbezogenen Produktionsschalter bleiben verbindlich. [Konfiguration je Website](NETLIFY_PROJECTS.md) · [Prüfprotokoll](STEP2_GROUP_INTEGRATION_REPORT.md)

## Änderungen freigeben

Für [AGB-Änderungen](STEP2_AGB.md) vor dem Einsatz die Vertragspartei und den Kundenkreis abgleichen. Je Sprache die aktuelle PDF-Anlage, Version und sichtbar ausgegebenen Klauseln vergleichen. `npm run check:terms` testet die acht lokalen Pakete. Die technische Prüfung gibt keine Auskunft über die Wirksamkeit einer Klausel im Einzelvertrag.

| Schritt | Voraussetzung und Nachweis |
| --- | --- |
| Bestand sichern | SHA des bisherigen `main`, Betreiberin, Projektzuordnung und letzter veröffentlichter Netlify-Deploy je Website prüfen. Den Wiederherstellungspunkt vor dem Merge mit der folgenden Tabelle abgleichen. |
| Quellen abgleichen | `evidence` in der [Registry](STEP2_GROUP_REGISTRY.json), Freigabeschalter, bestätigte Hauptadresse, Sprachziele, Nutzungsrechte, lokale Rechtstexte und Kontaktwege prüfen. |
| Lokal bauen | Im sauberen Git-Export mit Node 24.22.1 `npm run check` und anschließend `npm run build` ausführen. Für die HTTP-Weiterleitungen die speziellen Netlify-Pakete von Calc und Industries erzeugen. Danach `npm run check:network` und die [weiteren Projektprüfungen](BUILD_MATRIX.md) ausführen. |
| Barrierefreiheit und Leistung | Beide Sprachen, acht Breiten, Tastatur, sichtbarer Fokus, reduzierte Bewegung, ohne Skripte und mit Skripten prüfen. Lighthouse-Ziele 90 Performance, 95 Accessibility, 95 Best Practices und 95 SEO auf indexierbaren Seiten. |
| Staging | Themenbranch und PR verwenden. Die zum selben Commit gehörenden Deploy Previews, deren Zugriff, Sprachwechsel, Gruppenlinks, 404, Header und Indexierungsschutz prüfen. Keine echten Anfragen einreichen. |
| Produktion | Nur nach bestandenen Prüfungen und den geltenden Branch-Regeln in `main` integrieren. Die acht Netlify-Projekte veröffentlichen unabhängig. Commit, Projekt, Auslieferungspfad und Status vergleichen. HTTPS, Domainvarianten, Weiterleitungen, Hauptseiten, Unterseiten, Header, Robots, Sitemap und Netzwerkziele erneut prüfen. |
| Regression | Betroffenes Netlify-Projekt auswählen, bei Bedarf automatische Veröffentlichung sperren, den geprüften früheren Deploy über **Publish Deploy** reaktivieren. Danach Status, Canonicals, Sprachseiten und Kontakte verifizieren. Fehlerkorrektur über einen neuen PR einspielen. |

## Veröffentlichung der B2B-AGB

Für [PR 33](https://github.com/CarstenCNC/all_Websites/pull/33) wurden der vollständige Git-Verlauf des bisherigen Hauptstands `7acba101` gesichert und alle acht bisherigen Netlify-Deployments über ihre jeweilige unveränderliche Adresse geprüft. Jedes lieferte HTTP 200. Der [Nachweis pro Projekt](STEP2_WEBSITE_QA/terms-deployments.json) nennt unter `previous.id` den Rückkehrpunkt unmittelbar vor der AGB-Änderung, unter `preview.id` die geprüfte Vorschau und unter `production.id` das Ergebnis. Der Live-Abgleich vom 14. Dezember 2026 ergab auf allen acht Websites den identischen Quellstand `afd9b930`.

Bei einem Rückgriff auf den Stand vor PR 33 fehlen die neuen öffentlichen AGB-Links. Die zum jeweiligen Auftrag gespeicherten Vertragsunterlagen bleiben maßgeblich. Eine Rücknahme muss auch im Git-Stand nachvollzogen werden, damit der nächste Build die gewünschte Fassung erhält.

## Frühere Wiederherstellungspunkte vom 13. Dezember 2026

Vor der Integration war `c70f93a069db993586281c0ed1d98320829791902b4a2cd0f4e3358314a3c070` der Hauptbranch. Das lokal gesicherte Git-Bundle enthält seine vollständige Historie. `git bundle verify` war erfolgreich. SHA-256 des Bundles ist `B6999CF0148478657BD5C050A32C60A6998892A4163DB19F066300CDDF598C1C`. Die Sicherung gehört außerhalb der öffentlichen Webpakete aufbewahrt.

| Netlify-Projekt | Zuvor veröffentlicht und abrufbar | Quellstand |
| --- | --- | --- |
| step2elox-web | [6b1ef0fb8304a25ce3d7f8a1](https://app.netlify.com/projects/step2elox-web/deploys/6b1ef0fb8304a25ce3d7f8a1) | `bfaefaa2d02d` |
| werk-ai-studio | [6b1eec93d452b6387c5ca9f0](https://app.netlify.com/projects/werk-ai-studio/deploys/6b1eec93d452b6387c5ca9f0) | `d62a64338e6d` |
| werk-ai-player | [6b1eec93bc1dacab417bd0c5](https://app.netlify.com/projects/werk-ai-player/deploys/6b1eec93bc1dacab417bd0c5) | `d62a64338e6d` |
| werk-core-web | [6b1ef17d567287d902cb32dc](https://app.netlify.com/projects/werk-core-web/deploys/6b1ef17d567287d902cb32dc) | `c70f93a069db` |
| step2industries | [6b1ef0fbc96b8a0a1b15c971](https://app.netlify.com/projects/step2industries/deploys/6b1ef0fbc96b8a0a1b15c971) | `bfaefaa2d02d` |
| step2calc-web | [6b1eee1abc1dacab417c0bb6](https://app.netlify.com/projects/step2calc-web/deploys/6b1eee1abc1dacab417c0bb6) | `86040dfbf409` |
| step2automation | [6b1eee0227a5d7fa19ed4a1a](https://app.netlify.com/projects/step2automation/deploys/6b1eee0227a5d7fa19ed4a1a) | `d8abb30485c9` |
| step2part-web | [6b1eee1aeedc177adedf9cd1](https://app.netlify.com/projects/step2part-web/deploys/6b1eee1aeedc177adedf9cd1) | `86040dfbf409` |

Die unterschiedlichen Quellstände ergeben sich aus der projektbezogenen Änderungserkennung. Bei einem späteren Release die aktuell veröffentlichte Version jedes Projekts neu ermitteln. Die Rückkehr zu den genannten Versionen ist vorbereitet. Eine probeweise Umschaltung auf dem produktiven Host würde den laufenden Auftritt ändern.

## Nachweis der Veröffentlichung

Am 13. Dezember 2026 wurde [PR 30](https://github.com/CarstenCNC/all_Websites/pull/30) auf allen acht Websites veröffentlicht. Vor der separaten Nachbesserung der Linknamen bei Calc wurde der Stand `4bf6ecb` als vollständiges Git-Bundle verifiziert. SHA-256 ist `83A0C7EA7A2D166E11A83D0AA6F6E778C2EB34A06800E0AEE6ED2D26EB1F65C7`. Für die Rücknahme **allein dieser Calc-Korrektur** ist [Deploy 6b1f031bd452b6387c63af9b](https://app.netlify.com/projects/step2calc-web/deploys/6b1f031bd452b6387c63af9b) der unmittelbare Vorgänger. Bei [PR 31](https://github.com/CarstenCNC/all_Websites/pull/31) übersprangen die sieben übrigen Projekte den Build gemäß Änderungserkennung. Die endgültigen Referenzen stehen im [Deploymentprotokoll](STEP2_WEBSITE_QA/group-deployments.json).

## Grenzen der aktuellen Freigabe

- step2industries steht für die Dachmarke. Zusätzliche gesellschaftsrechtliche Angaben oder Bildmarken benötigen gesonderte Belege. [Holding-Freigaben](step2industrie/OPEN_ITEMS.md)
- step2elox wird unter der bestätigten Domain mit Indexierungssperre betrieben. Eine Änderung der Suchfreigabe erfordert einen eigenen Beschluss und angepasste HTML-, Header-, Robots- und Sitemap-Tests.
- Bestehende E-Mail-Wege bleiben erhalten. Für Upload-Dienste, zusätzliche Formulare, Softwarezugänge, Downloads, Preise und weitere Produktmedien gelten die separaten [Projektfreigaben](OPEN_ITEMS.md).
- DNS-Vertragswechsel, Mailrouting und Anwendungsbetrieb bleiben eigenständig. Das [DNS-Protokoll](DNS_SETUP_ALL_INKL.md) ist für die Auswertung zwischengespeicherter Altziele maßgeblich. Eine reine Website-Änderung erfordert keine DNS-Umstellung.
