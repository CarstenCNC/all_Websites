# Unternehmens-, Marken- und Mediendaten

Stand 13. Dezember 2026. [`src/companies.mjs`](src/companies.mjs) enthält das zweisprachige Portfolio als gemeinsamen Datenbestand. Stabile IDs verknüpfen die Firmen- und Markenprofile mit dem Kompetenzmodell. Die Felder `legalName`, `operator`, `status`, `website`, `contact`, `color`, `logo`, `images`, `approval` und `relationship` halten belegte Angaben und offene Punkte im gleichen Datensatz. Leere Felder lassen sich nach Quellenprüfung und Freigabe ergänzen.

## Angaben für Betreiber und Kontakt

| Prüfobjekt | Befund | Status |
| --- | --- | --- |
| Betreiber von STEP2 Industries | Der Auftraggeber hat step2part GmbH, Gewerbestraße 9, 26316 Varel, als Websitebetreiberin sowie die Vertretungs-, Register- und Steuerangaben bestätigt. Projektanfragen gehen an Carsten Glaesener, Datenschutzanliegen an `office@step2part.de`. | Die Rechtsseiten liegen in beiden Sprachen vor. Die Unternehmensdomain bleibt offen. [Projektkonfiguration](site.config.json) |
| step2part GmbH | Die Unterlagen des Schwesterprojekts dokumentieren Gewerbestraße 9, 26316 Varel. Das Live-Impressum nennt Melanie Maiolo, Amtsgericht Oldenburg HRB 221163 und DE369833166. `office@step2part.de` stimmt zwischen Live-Auftritt und Repository überein. Für die Telefonnummer weichen die Quellen ab. | Standort und Mailbox sind belegt. Telefonnummer bleibt offen. Register- und Geschäftsführungsangaben betreffen ausschließlich step2part GmbH. |
| step2elox | Die Startseite bezeichnet den Auftritt als im Aufbau. Das Impressum nennt step2part GmbH, Melanie Maiolo und HRB 221163. `office@step2part.de` erscheint auf beiden Websites. Ein Anbieterprofil auf WLW nennt Eloxieren. | Websiteanbieter laut Impressum belegbar. Markenrechte, Leistungsumfang und Profilfreigabe offen. |
| step2automation | Die Projektkonfiguration bestätigt step2part GmbH als Betreiberin. | Das Profil beschreibt Automatisierung und Robotik im Kompetenzmodell. [Projektkonfiguration](../step2automation/site.config.json) |
| step2calc | STEP2 Calc stellt ein Softwareprojekt zur Kalkulation vor. Betreiberin der Website ist step2part GmbH. | Die Freigabe des Marketingauftritts behandelt den vorgesehenen Übergangsstand. Die Kundenversion der Software hat eine separate Freigabe. [Projektkonfiguration](../step2calc/site.config.json) |
| WERK-CORE | Die offizielle Produktseite beschreibt Aufgaben, Dokumente, Freigaben und KI-Fachagenten für den industriellen Einsatz. | Das Profil verweist auf die öffentliche Produktseite. |
| WERK-AI Player | Windows-Anwendung für die Nutzung spezialisierter KI-Modelle und betrieblichen Fachwissens. | [Produktbeschreibung](../WERK-AI%20Player/README.md) · [Deutsch](https://www.werk-ai-player.de/de/) · [Englisch](https://www.werk-ai-player.de/en/) |
| WERK-AI Studio | Entwicklungsplattform zum Verwalten, Spezialisieren und Bereitstellen eigener Sprachmodelle. | [Produktbeschreibung](../WERK-AI%20Studio/README.md) · [Deutsch](https://www.werk-ai-studio.de/) · [Englisch](https://www.werk-ai-studio.de/en/) |

[step2part](https://step2part.de/) · [step2part Impressum](https://step2part.de/impressum/) · [step2elox](https://step2elox.de/) · [step2elox Impressum](https://step2elox.de/impressum/) · [Eloxal-Anbieterprofil](https://www.wlw.de/de/firma/step2elox-22276725/produkte/eloxal-35824058) · [WERK-CORE](https://www.werk-core.de/)

## Linkprüfung

Die sieben Website-Links in der Unternehmensübersicht, auf der Startseite und in den Profilen verwenden die Adressen aus `src/companies.mjs`. Die deutschen Links führen beim Player zu `/de/` und bei den übrigen Websites zu `/`. Die englischen Links führen zu `/en/`. Beide Sprachfassungen von WERK-AI Player und WERK-AI Studio antworteten am 13. Dezember 2026 mit HTTP 200. Für step2part und step2elox sind die neuen Netlify-Auftritte eingetragen, solange die eigenen Domains auf die früheren Websites zeigen. Beide Sprachfassungen der bisherigen fünf Ziele waren am 7. Dezember 2026 über HTTPS erreichbar. [step2part](https://step2part-web.netlify.app/) · [step2automation](https://www.step2automation.de/) · [step2calc](https://www.step2calc.de/) · [step2elox](https://step2elox-web.netlify.app/) · [WERK-CORE](https://www.werk-core.de/)

## Lokale Ressourcen und Rechte

| Ressource | Ursprung | Verwendung und Freigabestand |
| --- | --- | --- |
| Industries-Icon und Ausgangsfarben | `assets/brand/step2industries-icon.svg` und vorhandene CSS-Tokens `#2b3438`, `#101315`, `#96dd55`. | Vorhandene Projektmarke. Finalen Einsatz und Logo-Nutzungsumfang bestätigen. |
| `step2part-logo.png` | Offizielle PNG-Datei der Live-Website. 773 × 232 px, SHA-256 `609BFF475C0F0737A8C6B16A8DB5FD109903D2C54F1F1D3ED1A77B2F76874379`. Dieser Hash stimmt mit den lokalen Markenleitlinien überein. | Lokal unverändert übernommen. Akzent `#96dd55` aus den dokumentierten Markenfarben. |
| `step2elox-logo.png` | Offizielle Original-PNG des step2elox-Auftritts. 606 × 213 px, SHA-256 `68371C472E716C0FC2FF5A0A22AD88574A7BC72BBEDDA816427B2FBD5306A3D0`. | Lokal unverändert übernommen. Akzent `#c55a11` aus deckenden Logo-Pixeln. |
| `step2calc-icon.svg` | Bestehendes Projekt-Icon aus `step2calc/assets/brand`, SHA-256 `ADF661DCDDB2BA15FCC9462E041647C5F2285A8C76A4EE61D63943C1E38B4001`. | Lokales Projektzeichen. Akzent `#2347d7` aus `--brand-primary` der Bestandswebsite. |
| step2automation | Projektfarbwert `#d46d21`, weiteres Projekt-Icon im Nachbarrepository. | Farbwert für den Entwurf. Bestätigung der Wort- oder Bildmarke steht aus. |
| WERK-CORE | Akzent `#0e7490` aus dem öffentlichen Auftritt. | Textdarstellung mit übernommenem Website-Akzent. Verbindliche Markenrichtlinie und offizielles Medienpaket offen. |
| Originalfotos | Das step2part-Maschineninventar kennzeichnet Bildrechte als ungeklärt. Das Automation-Projekt führt Fotos realer Roboterzellen als offen. | Das Portfolio-Array `images` bleibt bis zur Motiv- und Rechtefreigabe leer. |

Rechteprüfung für die Produktion einzeln nach Motiv, Urheberschaft, Verwendungsumfang und Freigabe dokumentieren. Die MIT-Lizenz der Bestandsprojekte regelt die Nutzung der Software. Bilder und Marken benötigen ihren jeweiligen Nutzungsnachweis. [step2part Logoquelle](https://step2part.de/wp-content/uploads/2024/09/step2part-logo.png) · [step2elox Logoquelle](https://step2elox.de/wp-content/uploads/2024/09/step2elox-logo-e1725538858407.png)

Der Erststand verwendet Textmarken für den Webauftritt und die fünf Profile. Die vorhandenen Logo-Dateien bleiben bei `showBrandAssets: false` in den Quellen. Spätere Bildmarken erfordern die Freigabe `brandAssetsApproved`. Das CNC-Symbolfoto stammt von Daniel Smyth und ist nach der Pexels-Lizenz als illustrative Aufnahme verwendbar. [Fotoquelle](https://www.pexels.com/photo/close-up-photo-of-metal-tool-10406128/) · [Pexels-Lizenz](https://www.pexels.com/license/)

## Repository- und Infrastrukturabgleich

| Lokaler Bestand | GitHub-Remote | Abgeglichene Ressourcen |
| --- | --- | --- |
| `step2industrie` | `step2part/step2industrie_Website` | Statische Vorlagen, lokales Farbsystem, Schriftpakete, Build, Sicherheitsheader und Produktionsfreigaben. Ausgangsrevision `a201696`. |
| `step2part` | `step2part/step2part_Website` | Bilinguale Website, markeneigene Typografie und Tokens, Maschineninventar, `AGENTS.md`, Unternehmensdaten und Nginx-Option. Ausgangsrevision `ccb865b`. |
| `step2automation` | `step2part/step2robot_Website` | Lokale Vorschau, Automation-Akzent, Entwurfs-Icon, Konfiguration und statische Build- und QA-Muster. Ausgangsrevision `7715458`. |
| `step2calc` | `step2part/step2calc_Website` | Lokale Vorschau, Kalkulationsillustration, Calc-Akzent, Schriftpakete und Releaseprüfungen. Ausgangsrevision `a9f50f0`. |

Die vier Git-Remotes sind lokal eingetragen. Der GitHub-Connector konnte die Metadaten von `step2part/step2part_Website` lesen. Bei den übrigen Namen antwortete die API mit Status 404. Der Abgleich stützt sich dort auf die vorhandenen Checkouts. Die Bestandsprojekte teilen lokale Farbtokens, Inter, IBM Plex Mono und ähnliche statische Releasewerkzeuge. Eine eigenständige gruppenweite Komponentenbibliothek oder gemeinsam betriebene CMS- und Deployment-Plattform ist im geprüften Bestand nicht belegt. Änderungen an den Schwester-Repositories und an ihren Deployments lagen außerhalb dieses Projekts.
