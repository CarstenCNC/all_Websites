# Unternehmens-, Marken- und Mediendaten

Medienprüfung 28. Dezember 2026, Datenbasis 13. Dezember 2026. Die [Registry](../STEP2_GROUP_REGISTRY.json) liefert Namen, Kompetenzbereiche, Kurz- und Langtexte, Ziele, Kontakt und Status beider Sprachfassungen. [Die lokale Profilkonfiguration](src/companies.mjs) ergänzt die Kompetenzen und die Fragen für die erste Kontaktaufnahme. Der Build übernimmt nur öffentliche Linkziele. [Gruppenstruktur](GROUP_STRUCTURE.md)

## Anbieterin und Kontakt

Die step2part GmbH, Gewerbestraße 9, 26316 Varel, betreibt die Websites. Geschäftsführerin ist Melanie Maiolo. Amtsgericht Oldenburg (Oldenburg), HRB 221163, USt-IdNr. DE369833166. Die Telefonangabe der Betreiberin ist +49 4451 973 18 10. Projektanfragen zur Dachmarke gehen an Carsten Glaesener unter `carsten@step2part.de`, Datenschutzanliegen an `office@step2part.de`. Die Impressumsdaten stehen in den jeweiligen lokalen Quellen. [Konfiguration der Holding](site.config.json) · [Bestätigte Unternehmensdaten](../step2part/site.config.json)

## Zieladressen

Die Hauptadresse der Dachmarke ist [step2industries.de](https://step2industries.de/). Die www-Adresse führt auf diese Domain. Die sieben Unternehmens- und Produktkarten führen zur jeweiligen Website und über „Profil“ zur ausführlicheren Darstellung. WERK-AI Player nutzt `/de/`, die weiteren Auftritte nutzen `/` für Deutsch. Englisch liegt jeweils unter `/en/`. Die aufgelösten URLs stehen in der [Registry](../STEP2_GROUP_REGISTRY.json). Nach dem DNS-Wechsel bei step2part und step2elox sind bei älteren Antworten die beschriebenen Resolver-Unterschiede zu beachten. [DNS-Protokoll](../DNS_SETUP_ALL_INKL.md)

## Motive im aktuellen Webauftritt

Die verwendeten Materialien liegen im [lokalen Bilderverzeichnis](public/assets/images/). Der neue Paketstand nutzt die freigegebene Entwicklungsansicht von step2calc für Einstieg und Linkvorschau. Die Karten verwenden Wortmarken und Fachbeschreibungen. Alte Bild-URLs bleiben erreichbar. Die folgende Übersicht dokumentiert auch die frühere Verwendung.

| Datei | Herkunft und Einordnung |
| --- | --- |
| `aluminium-study.webp` und `aluminium-study-small.webp` | Bytegleiche Übernahmen aus `step2elox/public/assets/eloxal-muster.webp` und `eloxal-muster-klein.webp`. Die mit ImageGen erstellte Materialstudie in Natur und Schwarz diente als Hero und als Bild der Oberflächenkarte. Das kleine Tab-Symbol `material-icon.png` zeigt einen Ausschnitt. [Mediennachweis](../step2elox/README.md) |
| `mill.webp` und `robot.webp` | Bytegleich aus dem [Maschinentypen-Verzeichnis](../step2part/assets/machine-types/). Die Illustrationen zeigen Bauarten eines Fräszentrums und eines Gelenkarmroboters. Der Maschinenbestand ist separat bei step2part dokumentiert. [Bildnachweis](../step2part/docs/COMPANY_DATA.md) |
| `feature-tree-light.png` | Bytegleich aus der öffentlich freigegebenen [Produktansicht von step2calc](../step2calc/assets/visuals/feature-tree-light.png). Das synthetische STEP-Testteil enthält zwei Bohrungen. [Medienfreigabe](../step2calc/OPEN_ITEMS.md) · [Build-Auswahl](../step2calc/tools/public-files.js) |

Die Karten verwenden die typografischen Wortmarken aus dem [gemeinsamen Renderer](../scripts/group-ui.cjs). Die individuellen Logo-Dateien bleiben bei `showBrandAssets: false` außerhalb des Produktionspakets. Eine zusätzliche Bildmarkenfassung erfordert `brandAssetsApproved`. Die früheren Symbolfotos von Daniel Smyth sind in den Bestandsquellen dokumentiert. [Fotoquelle](https://www.pexels.com/photo/close-up-photo-of-metal-tool-10406128/) · [Pexels-Lizenz](https://www.pexels.com/license/)

## Markenquellen

| Ressource | Ursprung | Verwendung und Freigabestand |
| --- | --- | --- |
| Industries-Icon und Ausgangsfarben | `assets/brand/step2industries-icon.svg` und vorhandene CSS-Tokens `#2b3438`, `#101315`, `#96dd55`. | Die freigegebene Textmarke nutzt die Projektfarben. Für das Bildzeichen ist eine weitere Freigabe erforderlich. |
| `step2part-logo.png` | Offizielle PNG-Datei der Live-Website. 773 × 232 px, SHA-256 `609BFF475C0F0737A8C6B16A8DB5FD109903D2C54F1F1D3ED1A77B2F76874379`. Dieser Hash stimmt mit den lokalen Markenleitlinien überein. | Lokal unverändert übernommen. Akzent `#96dd55` aus den dokumentierten Markenfarben. |
| `step2elox-logo.png` | Offizielle Original-PNG des step2elox-Auftritts. 606 × 213 px, SHA-256 `68371C472E716C0FC2FF5A0A22AD88574A7BC72BBEDDA816427B2FBD5306A3D0`. | Lokal unverändert übernommen. Akzent `#c55a11` aus deckenden Logo-Pixeln. |
| `step2calc-icon.svg` | Bestehendes Projekt-Icon aus `step2calc/assets/brand`, SHA-256 `ADF661DCDDB2BA15FCC9462E041647C5F2285A8C76A4EE61D63943C1E38B4001`. | Lokales Projektzeichen. Akzent `#2347d7` aus `--brand-primary` der Bestandswebsite. |
| step2automation | Projektfarbwert `#d46d21`. | Akzent der Automationskarte. Wortmarke bestätigt, Bildzeichen gesondert freizugeben. |
| WERK-CORE | Akzent `#0e7490` aus dem öffentlichen Auftritt. | Textdarstellung mit übernommenem Website-Akzent. Verbindliche Markenrichtlinie und offizielles Medienpaket offen. |
| WERK-AI Player und WERK-AI Studio | Kartenakzente `#1e50a2` und `#d9f99f` der [lokalen Gestaltung](public/assets/site.css). | Typografische Wortmarken für beide Produkte. |

Die Archivkopien der Bildzeichen liegen [lokal im Projekt](public/assets/brands/). Für zusätzliche Originalaufnahmen sind Motiv, Nutzungsumfang und Rechte zu dokumentieren.

## Historische Projektquellen

| Lokaler Bestand | GitHub-Remote | Abgeglichene Ressourcen |
| --- | --- | --- |
| `step2industrie` | `step2part/step2industrie_Website` | Statische Vorlagen, lokales Farbsystem, Schriftpakete, Build, Sicherheitsheader und Produktionsfreigaben. Ausgangsrevision `a201696`. |
| `step2part` | `step2part/step2part_Website` | Bilinguale Website, markeneigene Typografie und Tokens, Maschineninventar, `AGENTS.md`, Unternehmensdaten und Nginx-Option. Ausgangsrevision `ccb865b`. |
| `step2automation` | `step2part/step2robot_Website` | Lokale Vorschau, Automation-Akzent, Entwurfs-Icon, Konfiguration und statische Build- und QA-Muster. Ausgangsrevision `7715458`. |
| `step2calc` | `step2part/step2calc_Website` | Lokale Vorschau, Kalkulationsillustration, Calc-Akzent, Schriftpakete und Releaseprüfungen. Ausgangsrevision `a9f50f0`. |

Das aktuelle Monorepo ist `CarstenCNC/all_Websites`. Jede Website hat einen eigenen Netlify-Build und ein eigenes Deployment. [Architektur](../MONOREPO_ARCHITECTURE.md) · [Deployment](../DEPLOYMENT.md)
