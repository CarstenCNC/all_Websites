# Maschinenbestand, Filter und Freigabe

## Quellenabgleich am 28. Dezember 2026

**Die letzte belegte Bestandsbestätigung stammt vom 9. September 2026.** Für eine aktuelle Inventur fehlen der Abgleich vor Ort und die Freigabe der Fertigungsleitung. Die Website nennt das Bestätigungsdatum. Kein Wert aus einem Branchenverzeichnis oder Herstellerprospekt wurde zu einer Maschinenkonfiguration erklärt.

Das [öffentliche Techpilot-Profil](https://www.techpilot.com/en/profiles/step2part-gmbh) nennt beim Abruf 17 Einträge. Die Positionen der dortigen Bilderfolge ergeben folgenden Vergleich mit den 15 Website-IDs.

| Position im Profil | Anzahl | Interner Abgleich |
| --- | ---: | --- |
| 3–8, 14, 15 | 8 | Fünf Hermle-Einträge, DMU 70 V, Sigma und Fadal passen namentlich zu acht Fräspositionen. Eine gemeinsame Modellbezeichnung allein identifiziert keine Einzelmaschine. |
| 2, 10 | 2 | Zwei DMU 75 mit unterschiedlichen Jahresangaben. Intern ist nur eine Position freigegeben. Die bestehende lokale Fotozuordnung für `cnc-dmu-75-monoblock-01` belegt kein Baujahr. Zweite Maschine und Zuordnung vor Ort prüfen. |
| 9, 12, 16 | 3 | CMX 1100 V, DMF 220 linear und CTX 450 haben nur vorläufige interne Datensätze. |
| 13 | 1 | KRC 220 im Profil. Die [lokale Bildfreigabe](maschinenpark-foto-shotlist.md) bezieht sich auf ein Foto eines KR210 Ultra aus dem Bestand. Im Profil fehlen die fünf separaten Roboterpositionen der Website. |
| 1, 11, 17 | 3 | DMU 95, TC 2.6 K und ein unspezifischer Monoblock. Ohne eindeutige Entsprechung. Weitere Einheit, frühere Anlage, Projektgerät oder Doppelung intern klären. |

Umgekehrt fehlt im Profil die Spinner PD-400 mit Beladeroboter. Die 15 internen Positionen umfassen neun Fräsmaschinen, diese eine Drehmaschine und fünf Roboter. Die Differenz von zwei Einträgen ist damit kein Beleg für zwei Neuzugänge.

Die [Erfassungsvorlage](maschinenpark-nachweise.csv) trennt Bestandsstatus und Fotoerlaubnis. Für jede der 19 IDs Standort, Eigenbestand, Projektabgang, konkrete Ausführung, Achsen, Verfahrwege, nutzbare Maße, Werkstoffe, Ausrüstung und Quellenreferenz von der Fertigungsleitung bestätigen lassen. Die drei weiteren Profilhinweise getrennt zuordnen. Erst nach fachlicher Freigabe und Freigabe zur Veröffentlichung den jeweiligen Datensatz ändern. Es gibt weiterhin keine veröffentlichungsfähige vollständige Maschinenkonfiguration.

## Historische Prüfung vom 6. Dezember 2026

Der veröffentlichbare Bestand beruht auf der im Repository dokumentierten Auftraggeberbestätigung vom 9. September 2026. Für die Staging-Vorbereitung wurden außerdem die angrenzenden RoboMan-Projektunterlagen und Website-Assets auf Bestandsnachweise und veröffentlichbare Aufnahmen geprüft.

## Bestätigter Bestand

| Hersteller / Modell | Anzahl | Teilnahme am Verfahrensfilter |
| --- | ---: | --- |
| DMG MORI DMU 75 MonoBlock | 1 | CNC-Fräsen |
| DMG DMU 70 V | 1 | CNC-Fräsen |
| HERMLE C800U | 2 | CNC-Fräsen |
| HERMLE C800V | 2 | CNC-Fräsen |
| HERMLE C1200V | 1 | CNC-Fräsen |
| Sigma Zenit 6 | 1 | CNC-Fräsen |
| Fadal VMC 15 XT | 1 | CNC-Fräsen |
| Spinner PD-400 mit Beladeroboter | 1 | CNC-Drehen |
| KUKA KR210 Ultra | 5 | Industrierobotik |

Die HTML-Übersicht führt jede Einheit mit einer stabilen Adresse. Der Spinner-Beladeroboter bleibt Bestandteil ihres Eintrags. Typ, Zuordnung und Betriebsstatus sind offen. Die Prozessfilter zeigen die im bestehenden Projekt zugeordneten Verfahrensgruppen. [Bisherige Datenprüfung](maschinenpark-datenpruefung.md) · [Inventardatei](../data/machines.json)

## Vorläufige Angaben aus dem Masterprompt

| Ergänzung | Aktueller Status |
| --- | --- |
| Zweite DMU 75 monoBLOCK | Bestandsbestätigung für die zusätzliche Einheit offen. |
| DMG MORI DMF 220 linear | In der RoboMan-Projektdokumentation als Komponente geführt. Die As-built-Liste weist Modell, Aufstellort und konkrete Konfiguration als ungeprüft aus. Bestandsbestätigung offen. |
| DMG MORI CTX 450 | Bestandsbestätigung offen. |
| DMG MORI CMX 1100 V | Bestandsbestätigung offen. |

Diese vier Datensätze liegen unter `pendingMachines`. Die öffentlichen Karten, Filter, Anfrageliste, Startseitenvorschau und strukturierten Daten übernehmen ausschließlich bestätigte Einträge aus `machines`. Ein vorhandenes Modell im Datenblatt eines Herstellers belegt eine Modellfamilie. Für die Veröffentlichung installierter Leistungsdaten ist ein Nachweis zur konkreten Anlage erforderlich.

## Evidenz für Staging

| Quelle | Ergebnis für die Website |
| --- | --- |
| `data/machines.json` | 15 bestätigte Positionen, davon 10 Fertigungsmaschinen und 5 Roboter. Alle 15 Konfigurationen warten auf freigegebene Ist-Werte. Die technische Begleitausstattung der Spinner PD-400 bleibt wie bisher erfasst. |
| `G:/step2part/Roboman/docs/DMF_220/README.md` und `G:/step2part/RoboMan-KRL/compliance/03_as_built/RM-AB-01_AsBuilt_Gesamtstueckliste.csv` | Projektunterlagen nennen DMF 220 und eine Siemens-Steuerung. Die Einträge AB-CMP-003 und AB-CMP-004 sind `BLOCKED_MISSING_EVIDENCE`. Bestand, konkrete Konfiguration und produktiver Einsatz bleiben offen. |
| `G:/step2part/RoboMan-KRL/compliance/13_release/GATE_STATUS.md` | RoboMan weist offene Prüfbelege und keine Produktionsfreigabe aus. Interne Roboterdaten werden keinem der fünf bestätigten KUKA-Einträge zugeordnet. |
| Medien in den Website-Repositories und RoboMan-Unterlagen | Gefunden wurden generische Website-Motive, Testaufnahmen und interne Anlagenunterlagen. Eine eindeutige Zuordnung zu Bestandspositionen mit dokumentierter Veröffentlichungsfreigabe lag nicht vor. |

Für einen ersten Ausbau genügt ein bestätigter Datensatz pro relevanter Maschine. Die [Erfassungsvorlage](maschinenpark-nachweise.csv) enthält die stabilen IDs aller 19 bestätigten und vorläufigen Positionen. Achsfilter und Größenfilter nutzen freigegebene Ist-Werte. Bei Fräsen sind Achszahl und nutzbarer X/Y/Z-Raum im vorgesehenen Spannkonzept besonders wichtig. Für Drehteile bitte nutzbaren Durchmesser und Bearbeitungslänge getrennt erfassen. Bei den vier vorläufigen Maschinen entscheidet zunächst die Fertigungsleitung über Bestand, Standort, Betriebsstatus und Zustimmung zur Veröffentlichung. [Technische Freigaben](TECHNICAL_RELEASE_EVIDENCE.md)

## Datenmodell

| Feld | Inhalt |
| --- | --- |
| `id`, `position`, `quantity` | Stabile öffentliche ID, Anzeigenreihenfolge und eine physische Einheit pro Eintrag. Gleiche Maschinenmodelle erhalten getrennte Einträge. |
| `manufacturer`, `model`, `category` | Hersteller, Modell und Zuordnung als Fertigungsmaschine oder Industrieroboter. |
| `inventoryStatus`, `publicationApproved` | `existing`, `commissioning` oder `planned` für belegte öffentliche Einträge. `unverified` bleibt ein interner Status. |
| `sourceRefs`, `reviewedOn` | Referenz zur Datenquelle und letztes Prüfdatum. |
| `processes`, `services` | Öffentliche Verfahrensgruppe für den Filter und vorhandene Leistungszuordnungen. |
| `image`, `description` | Mediennachweis und Rechte, zweisprachiger Alternativtext, Bildunterschrift, Abmessungen sowie DE/EN-Beschreibungen. Die gemeinsame Robotikaufnahme steht separat unter `roboticsOverview`. |
| `configuration.source`, `configuration.reviewedOn`, `configuration.publicationApproved` | Bestätigter Nachweis zur Anlage, Prüfdatum und eigene Freigabe für konkrete technische Werte. `configuration: null` kennzeichnet intern offene Spezifikationen. |
| `configuration.axes`, `configuration.control` | Achsanzahl und zweisprachige Steuerungsangabe. |
| `configuration.travelMm`, `configuration.tableMm`, `configuration.workingEnvelopeMm` | Verfahrwege X/Y/Z, Maschinenbett X/Y und tatsächlich nutzbarer rechteckiger X/Y/Z-Bearbeitungsraum. Werte in mm. |
| `configuration.maxWorkpieceKg`, `configuration.spindleRpm`, `configuration.toolMagazineSlots` | Max. Werkstückmasse in kg, Spindeldrehzahl in min⁻¹ und Magazinplätze. |
| `configuration.automation`, `configuration.availability` | Zweisprachige Angaben zur Automatisierung und Verfügbarkeit. |
| `verifiedTechnicalData` | Belegte zusätzliche Daten wie die Begleitausstattung der Spinner. |

Für Drehteile können zusätzliche freigegebene Fakten zum tatsächlich nutzbaren Werkstückdurchmesser und zur Bearbeitungslänge erfasst werden. Der X/Y/Z-Filter setzt einen belegten rechteckigen Bearbeitungsraum voraus. Die Filterung nach Achsanzahl und Bearbeitungsgröße erscheint, sobald mindestens ein freigegebener öffentlicher Maschinendatensatz die jeweiligen Filterwerte enthält. Verfahrensfilter und Kategorie lassen sich kombinieren. Die einzelnen Karten bleiben auch ohne JavaScript lesbar.

## Pflegeablauf

1. Anlage anhand Typenschild und Maschinenakte identifizieren. Generation, Optionen und Betriebsstatus dokumentieren. Interne Referenzen für Nachweise nutzen.
2. Herstellerinformationen und Werte der konkreten Anlage getrennt erfassen. Für nutzbare Abmessungen Aufspann- und Kollisionsgrenzen prüfen. Prozessfähigkeit und Toleranzen benötigen einen projektspezifischen Nachweis.
3. Quelle als bestätigten Nachweis erfassen sowie Datum und Freigabe setzen. Bei einer Bestandsänderung den Status am Eintrag führen. Für Originalaufnahmen den Rechtebeleg, das Motiv und DE/EN-Alt-Texte hinterlegen. [Foto-Liste](maschinenpark-foto-shotlist.md)
4. `npm run build` und `npm test` ausführen. Die DE- und EN-Übersichten sowie die Anfrageliste prüfen.
