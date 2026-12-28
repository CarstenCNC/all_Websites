# Foto-Shotlist Maschinenpark

Abgleich vom 28. Dezember 2026

Die lokale, vor dem Themenbranch vorhandene Shotlist vom 14. Dezember nennt die Nutzungsbestätigung des Auftraggebers vom 13. Dezember 2026 für sieben Motive des [step2part-Firmenprofils](https://www.techpilot.com/en/profiles/step2part-gmbh). Die zugehörigen Bilddatensätze nennen als Umfang „step2part, Website DE/EN, 2026-12-13“. Diese Freigabe wurde nur für diese Website übernommen. Die Herkunft aus einem öffentlichen Verzeichnis allein würde keine Rechte belegen. Die Angaben ersetzen keine neue Bestandsprüfung.

| Motiv im bereitgestellten Bestand | Verwendung nach Sichtprüfung |
| --- | --- |
| DMU 75 monoBLOCK, DMU 70 V | Außenansichten bei Pos. 01 und 02. Keine lesbaren Zugangsdaten oder Seriennummern in den vorliegenden WebP-Dateien erkennbar. |
| Fadal VMC 15 XT | Arbeitsraum mit zwei eingespannten Metallblöcken bei Pos. 09 und auf beiden Startseiten. Keine erkennbaren Kundenkennzeichen. |
| KUKA KR210 Ultra | Eine Aufnahme mit Frässpindel oberhalb der Robotikliste. Der Auftraggeber identifizierte laut vorhandener Fotoliste den als „KRC 220“ bezeichneten Roboter als eigenen KR210 Ultra. Die einzelne Nummer innerhalb der fünf bleibt offen. |
| Hermle C800 U | Ein gemeinsames Profilbild für zwei Einheiten. Keine sichere Einzelzuordnung. |
| Hermle C1200 V | Freisteller ohne belastbaren Nachweis als eigenes Gerät. |
| Sigma Zenit 6 | Werkstückbeschriftung erkennbar. Vor einer Übernahme neutralen Aufbau fotografieren oder geprüfte anonymisierte Datei bereitstellen. |

Die letzten drei Motive, das externe Hermle-C800-V-Projektbild, das Händlerbild der Spinner und das HELLER-Symbolfoto bleiben außerhalb der Website. Für zwölf Karten fehlt damit weiterhin die freigegebene Einzelaufnahme. Ihr Status lautet „Originalfoto folgt“ bzw. „Original photo to follow“.

[Maschinendaten](../data/machines.json) führen für die vier verwendeten Bilder den Quellpfad, Freigabe, Credit, Abmessungen sowie deutsche und englische Beschriftung. Die Original-WebPs liegen ohne EXIF/XMP und unverändert unter [assets/machines](../assets/machines/). Die Webvarianten wurden lokal mit Sharp 0.35.6 erzeugt, ohne Hochskalierung oder generative Änderungen. Je Motiv gibt es AVIF in Originalgröße (Qualität 56) sowie 400 px breite Versionen in AVIF (52) und WebP (79). Der [Renderer](../tools/machine-photos.js) setzt Abmessungen und responsive Bildquellen. Die Startseite priorisiert das Fadal-Bild.

**Historischer Stand vom 9. September 2026, durch obigen Abgleich überholt**

Im Repository liegen derzeit keine eindeutig zuordenbaren und zur Veröffentlichung freigegebenen Originalfotos der 15 Bestandspositionen. Bis zur Lieferung werden auf der Website bewusst grafische Bestandsdarstellungen verwendet, die nicht wie reale Maschinenfotos ausgegeben werden.

## Verbindliche Aufnahmen je Bestandsposition

Für neue Aufnahmen je Position eine saubere Gesamtansicht schräg von vorn und eine Detailserie frontal zur jeweiligen Funktion aufnehmen. Mindestens 2400 × 1600 px im Querformat, beim Roboter auch 1600 × 2400 px im Hochformat. Ziel je ID ist `https://www.step2part.de/maschinenpark/#ID` und `https://www.step2part.de/en/maschinenpark/#ID`. Eine neue Übersichtsaufnahme für `/` und `/en/` muss auch im mobilen Beschnitt lesbar bleiben. Die laufenden Nummern sind Aufnahme- und Website-Bezeichnungen, keine Inventarnummern.

| Pos. | Bestandsposition | Pflichtmotive | Stabile ID für Aufnahme und Zielseite |
| ---: | --- | --- | --- |
| 01 | DMU 75 MonoBlock | Gesamtansicht, Bedienseite, Arbeitsraum, sinnvolles Ausstattungsdetail | `cnc-dmu-75-monoblock-01` |
| 02 | DMU 70 V | Gesamtansicht, Bedienseite, Arbeitsraum, sinnvolles Ausstattungsdetail | `cnc-dmu-70-v-01` |
| 03 | Hermle C800U – Maschine 1 | Gesamtansicht, Bedienseite, Arbeitsraum, eindeutiges Unterscheidungsmerkmal zu Maschine 2 | `cnc-hermle-c800u-01` |
| 04 | Hermle C800U – Maschine 2 | Gesamtansicht, Bedienseite, Arbeitsraum, eindeutiges Unterscheidungsmerkmal zu Maschine 1 | `cnc-hermle-c800u-02` |
| 05 | Hermle C800V – Maschine 1 | Gesamtansicht, Bedienseite, Arbeitsraum, eindeutiges Unterscheidungsmerkmal zu Maschine 2 | `cnc-hermle-c800v-01` |
| 06 | Hermle C800V – Maschine 2 | Gesamtansicht, Bedienseite, Arbeitsraum, eindeutiges Unterscheidungsmerkmal zu Maschine 1 | `cnc-hermle-c800v-02` |
| 07 | Hermle C1200V | Gesamtansicht, Bedienseite, Arbeitsraum, sinnvolles Ausstattungsdetail | `cnc-hermle-c1200v-01` |
| 08 | Sigma Zenit 6 | Gesamtansicht, Bedienseite, Arbeitsraum, sinnvolles Ausstattungsdetail | `cnc-sigma-zenit-6-01` |
| 09 | Fadal VMC 15 XT | Gesamtansicht, Bedienseite, Arbeitsraum, sinnvolles Ausstattungsdetail | `cnc-fadal-vmc-15-xt-01` |
| 10 | Spinner PD-400 mit Beladeroboter | Gesamtansicht der vollständigen Einheit, Spinner einzeln, Beladeroboter einzeln, Übergabe-/Beladesituation, Arbeitsraum | `cnc-spinner-pd-400-loader-01` |
| 11 | KUKA KR210 Ultra – Roboter 1 | Roboter vollständig, Sockel/Einbausituation, Arm und Flansch, vorhandener Greifer nur nach Freigabe | `robot-kuka-kr210-ultra-01` |
| 12 | KUKA KR210 Ultra – Roboter 2 | Roboter vollständig, Sockel/Einbausituation, Arm und Flansch, vorhandener Greifer nur nach Freigabe | `robot-kuka-kr210-ultra-02` |
| 13 | KUKA KR210 Ultra – Roboter 3 | Roboter vollständig, Sockel/Einbausituation, Arm und Flansch, vorhandener Greifer nur nach Freigabe | `robot-kuka-kr210-ultra-03` |
| 14 | KUKA KR210 Ultra – Roboter 4 | Roboter vollständig, Sockel/Einbausituation, Arm und Flansch, vorhandener Greifer nur nach Freigabe | `robot-kuka-kr210-ultra-04` |
| 15 | KUKA KR210 Ultra – Roboter 5 | Roboter vollständig, Sockel/Einbausituation, Arm und Flansch, vorhandener Greifer nur nach Freigabe | `robot-kuka-kr210-ultra-05` |

## Erst nach Bestandsfreigabe aufnehmen

Für `cnc-dmu-75-monoblock-02`, `cnc-dmf-220-linear-01`, `cnc-ctx-450-01` und `cnc-cmx-1100-v-01` gelten nach Bestätigung dieselben Aufnahmevorgaben wie oben. Bei der zweiten DMU die Unterscheidung zu Pos. 01 dokumentieren. Bei der DMF die Aufstellsituation und bei der CTX die Spannseite zeigen. Es gibt noch keine öffentlichen Ziele für diese vier IDs.

## Zusätzliche Übersichtsaufnahmen

- Breite, aufgeräumte Fertigungsübersicht im Querformat für den Einstieg der Maschinenpark-Seite.
- Zweite Übersichtsaufnahme mit CNC-Fertigung und räumlicher Einordnung, ohne sensible Kundenteile.
- Robotik-Übersicht, die Bestand zeigt, aber keine nicht belegte Kundenanlage oder Betriebsbereitschaft suggeriert.
- Vertikale beziehungsweise enger beschneidbare Varianten für Mobilgeräte.
- Menschen nur mit dokumentierter Einwilligung und vollständiger Arbeitsschutzausrüstung abbilden.

## Aufnahme- und Freigaberegeln

- Jedes Einzelbild vor Ort der stabilen ID zuordnen. Doppelte Modelle intern anhand der Maschinenakte unterscheiden.
- Originaldateien intern erhalten. Webvarianten in AVIF mit WebP-Fallback erzeugen. Das aktuelle Paket erwartet jeweils 400 px Breite und eine größere Fassung pro Format.
- Pro Foto Urheber, Aufnahmedatum, Rechteinhaber, Nutzungsumfang und Freigabestatus dokumentieren.
- Seriennummern, Typenschilder, Displays, Auftragsunterlagen, Kundenteile und sensible Hallenkennzeichnungen vor Veröffentlichung prüfen beziehungsweise unkenntlich machen.
- Typenschildaufnahmen separat als interne Prüfbilder behandeln; keine automatische Veröffentlichung.
- Dasselbe Foto nie mehreren konkreten Maschinen zuordnen. Modell- oder Herstellerbilder nur mit schriftlich geklärtem Nutzungsrecht und expliziter Kennzeichnung als Modellabbildung verwenden.
