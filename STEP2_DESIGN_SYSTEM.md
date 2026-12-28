# Gemeinsames Design der STEP2-Websites

[Bausteine](scripts/group-ui.cjs) · [Stile](scripts/group-ui.css) · [Holding](step2industrie/DESIGN_SYSTEM.md) · [Automation](step2automation/DESIGN_SYSTEM.md)

## Wiedererkennbare Bedienung

Ein schmaler Bereich oberhalb der lokalen Navigation enthält das ausklappbare „STEP2-Netzwerk“. Der erste Eintrag führt zur Dachmarke. Die aktuelle Website trägt einen farbigen Rand, eine eigene Fläche und `aria-current="true"`. Sie besitzt keinen Link auf sich selbst. Alle anderen freigegebenen Websites erscheinen mit Name und Fachgebiet. Der Footer trennt diese Liste von den lokalen Kontakten und Rechtstexten.

Der Firmenwechsel verwendet `details` und `summary`. Eingabetaste oder Leertaste wechseln den Zustand. Tab und Umschalt+Tab führen durch die Links. Eine durchgezogene zwei Pixel starke Kontur kennzeichnet den Tastaturfokus. Die Dreiecksrichtung zeigt den Zustand an. Das Menü ist maximal 20 rem breit, begrenzt auf 90 vw, und bleibt bei geringer Höhe scrollbar. Auf schmalen Player-Ansichten öffnet es sich im Seitenfluss. Die Websites behalten ihre lokale Navigation und Sprachwahl.

## Maßsystem und Karten

Der eigene Rechtsbereich im Footer enthält auf Deutsch „AGB“ und auf Englisch „Terms and conditions“. Die [gemeinsame Vorlage](scripts/terms.cjs) verwendet die jeweilige Schrift, einen gut sichtbaren PDF-Link und ein Inhaltsverzeichnis mit sechs Sprungzielen. Der Lesebereich ist höchstens 47 rem breit. Nummern bleiben in einer eigenen Spalte. Die Druckansicht blendet Navigation und Download aus und behält die Überschriften.

| Element | Vorgabe für die gemeinsamen Komponenten |
| --- | --- |
| Schrift | Jeweilige lokal ausgelieferte Hausschrift mit Systemrückfall. Abschnittstitel 1,7–3 rem, Zeilenhöhe 1,12. Wortmarken 1,35 rem, Text 0,96 rem mit Zeilenhöhe 1,5. |
| Fläche | Maximal 76 rem bei 91 % verfügbarer Breite. Abschnittsabstand 2,5–5 rem, Einleitung bis 66 Zeichenbreiten. |
| Raster | Eine Spalte, ab 36 rem zwei. Ab 68 rem vier STEP2-Karten, ab 82 rem fünf Karten auf den Produktseiten. Dazwischen steht die Dachmarke dort über beide Spalten. |
| Karten | Weiß, dunkler Text, 1 px Kontur, Radius 0,3 rem, Abstand 0,9 rem und Innenabstand 1–1,4 rem. Wortmarke, Akzentlinie, Fachgebiet, kurze Antwort und Link in dieser Reihenfolge. |
| Links und Buttons | Die Kartenfläche führt zum beschrifteten Website-Link. Der zusätzliche Profillink auf der Holding ist separat bedienbar. Lokale Primärbuttons bleiben den jeweiligen Kundenaktionen vorbehalten. |
| Icons | Das Menüsymbol ist eine CSS-Kontur in Textfarbe. Projekticons werden lokal ausgeliefert. Text und sichtbare Zustände tragen die Bedeutung. |
| Bewegung | Hover 160 ms und höchstens 3 px Versatz bei Geräten mit Hover und ohne Bewegungsreduktion. Die Randfarbe funktioniert auch bei reduzierter Bewegung. |

## Eigene Marken

| Website | Gestaltung |
| --- | --- |
| step2industries | Geteilte Einstiegsfläche mit freigegebener STEP-Testansicht, Inter, Fachkarten mit Wortmarken und drei gesonderte Produktprofile. |
| step2part | Dunkle Flächen, Grün und Einblick in den Arbeitsraum der Fadal. Originalfotos nach ID, neutrale Hinweise bei fehlender Zuordnung. |
| step2calc | Blaue Softwareakzente, helle Leseflächen, Merkmalsbaum aus der Bauteilanalyse. |
| step2elox | Aluminium, warme Eloxaltöne und ruhiges, skriptfreies Layout. |
| step2automation | Orange, bestehende Robotik- und Anwendungsdarstellung. |
| WERK-CORE | Industrielle Prozessdarstellung mit Petrol und eigener Navigation. |
| WERK-AI Player und Studio | Produktspezifische Typografie, Dialogdemo beim Player und Modellworkflow im Studio. Beide behalten die direkte Ansprache mit „du“. |

Für die gemeinsame Darstellung gelten typografische Wortmarken. Die ursprünglichen Bildzeichen der Fachseiten bleiben dort erhalten, wo sie freigegeben sind. Zusätzliche Markenrechte werden separat nachgewiesen. [Medienherkunft](step2industrie/COMPANY_DATA.md) · [Desktop](STEP2_WEBSITE_QA/holding-integration-1440.png) · [Mobil](STEP2_WEBSITE_QA/holding-integration-390.png)
