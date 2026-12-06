# Suchintentionen und Zielseiten

Stand 6. Dezember 2026. Die Zuordnung orientiert sich an der fachlichen Aufgabe des Besuchers. Für die englischen Zielseiten gilt der entsprechende Pfad unter `/en/`.

| Suchintention | Begriffe DE | Begriffe EN | Primäre Zielseite |
| --- | --- | --- | --- |
| Regionalen CNC-Fertigungspartner finden | CNC-Zerspanung Varel, CNC-Fertiger Niedersachsen, Präzisionsfertigung Norddeutschland | CNC machining in Lower Saxony, precision machining in Germany | `/` |
| Verfügbare Fertigungsverfahren vergleichen | CNC-Leistungen, CNC-Fertigung im Überblick | CNC machining services, CNC machining capabilities | `/leistungen/` |
| Lohnfertiger für ein konkretes Bauteil auswählen | CNC-Zerspanungsbetrieb, CNC-Lohnfertigung, CNC-Auftragsfertigung, CNC-Lohnzerspaner | CNC contract manufacturing, CNC subcontract machining | `/zerspanung.html` |
| Frästeil beauftragen | CNC-Frästeile Hersteller, 3-Achs-Fräsen, 5-Achs-Lohnfertigung | CNC-milled parts, 3-axis CNC milling, 5-axis CNC milling | `/cnc-fraesen.html` |
| Drehteil beauftragen | CNC-Drehteile Hersteller, CNC-Drehen | CNC-turned parts, CNC turning | `/cnc-drehen.html` |
| Einzelteil, Prototyp oder Kleinserie beauftragen | CNC-Prototypen, CNC-Einzelteilfertigung, CNC-Sonderteile, CNC-Kleinserien | CNC prototype manufacturing, one-off machining, low-volume CNC manufacturing | `/prototypen-serie.html` |
| Werkstoff und Bearbeitung abstimmen | Aluminium fräsen, Stahl bearbeiten, Edelstahl zerspanen | Aluminium machining, steel machining, stainless steel machining | `/materialien.html` |
| Oberfläche für ein bearbeitetes Bauteil planen | Aluminium fräsen und eloxieren, Oberflächenveredelung, Eloxieren | Anodising CNC parts, machined aluminium surface finishes | `/weitere-verfahren.html` |
| Technologische Ausstattung eines Fertigers verstehen | Digitale CNC-Fertigung, CAD/CAM, industrielle Digitalisierung | Digital CNC manufacturing, CAD/CAM, industrial digitalisation | `/technologien/` |
| Maschine oder Roboterausstattung prüfen | CNC-Maschinenpark, DMU 75 MonoBlock, KUKA KR210 Ultra | CNC machine park, production equipment, industrial robot inventory | `/maschinenpark/` |
| Automatisierung eines Maschinenprozesses anfragen | Roboterautomatisierung, CNC-Maschinenbeschickung, CNC-Fertigung mit Robotern | Robotic machine tending, automated CNC manufacturing | `/roboterzellen.html` |
| CAD/CAM- und Fertigungsplanung verstehen | CAD/CAM-Prozess, Fertigungsvorbereitung, Prozessplanung | CAD/CAM process planning, CNC production planning | `/prozess.html` |
| STEP-Kalkulation technisch einordnen | CNC-Bauteile anhand von STEP-Dateien kalkulieren, digitale Bauteilkalkulation, step2calc | Automated CNC cost estimation, STEP file quotation, step2calc | `/step2calc/` |
| Fertiger für Industrieprojekt auswählen | CNC-Zulieferer Maschinenbau, Anlagenbau, Automatisierungstechnik | CNC machining for machine building, plant engineering, automation engineering | `/branchen/` |
| Anfrage für Luftfahrt prüfen | CNC-Fertigung Luftfahrt, Rückverfolgbarkeit, Prüfunterlagen | Aerospace machining, traceability, inspection documentation | `/luftfahrt.html` |
| Fertigungsqualität und Prüfplanung bewerten | CNC-Präzision, Toleranzen, Prüfprotokoll, Messtechnik nach Zeichnung | Precision machining, CNC part inspection, machining tolerances | `/qualitaet.html` |
| CNC-Bauteil anfragen | CNC-Angebot anfragen, Zeichnung und STEP-Modell zur Angebotsanfrage | Request a CNC quotation, CNC part enquiry | `/kontakt.html#anfrageformular` |
| Unternehmens- und Standortinformationen finden | step2part GmbH, step2part Standort Varel, Ansprechpartner | step2part GmbH, CNC machining company in Varel | `/ueber-uns.html`, Standortdetails unter `/standort.html` |
| Anfrage fachlich vorbereiten | CNC-Fachwissen, Fertigungsfragen, Konstruktion und Einkauf | CNC machining guidance, design and procurement | `/wissen/` |

Die Werkstoff-, Finish- und Branchenbegriffe bezeichnen Nutzerfragen. Die öffentlich darstellbare Leistungstiefe hängt von bestätigten Werkstoffen, Fertigungsdaten und Freigaben ab. Für Raumfahrtprojekte ist eine eigenständige Zielseite erst bei belastbarer, individueller Fachsubstanz sinnvoll. Friesland, Oldenburg, Wilhelmshaven, Ammerland und Bremen können in belegten regionalen Zusammenhängen vorkommen. Standortangaben führen nach Varel.

## Routen und Themenüberschneidungen

- Die eingeführten Übersichtsseiten `/leistungen/`, `/technologien/`, `/branchen/`, `/step2calc/` und `/wissen/` verlinken auf die jeweils passende detailreiche Zielseite. Die Implementierung erhält etablierte `.html`-Pfade.
- `data/redirects.json` ordnet alternative Pfade den vorhandenen Zielen zu. `/cnc-zerspanung/` und `/cnc-lohnfertigung/` führen zur bestehenden Zerspanungsseite. `/digitale-bauteilkalkulation/` und `/online-kalkulation/` führen zu `/step2calc/`.
- Die älteren Inhalte `/kalkulation.html` und `/ki-software.html` überschneiden sich mit `/step2calc/`. Die Positionierung dieser Seiten und veröffentlichte Aussagen zur automatischen Angebotsabgabe sind beim Relaunch zu überprüfen. `/step2calc/` beantwortet die Produkt- und Kalkulationsintention.
- Die Fachartikel in `/wissen/` beantworten einzelne Informationsfragen. Die Leistungsseiten bleiben die Ziele für Anfragen. [Artikelübersicht und Freigabe](CONTENT_PLAN.md)
- Suchanfragen, Impressionen und Zielseiten können nach Freigabe und Einrichtung der Webmaster-Konten in Google Search Console und Bing Webmaster Tools abgeglichen werden. Für diese Matrix sind keine Suchvolumina oder Rankings erhoben worden.

[Seitenkatalog](../data/platform.json) · [Weiterleitungstabelle](../data/redirects.json)
