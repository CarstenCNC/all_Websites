# Bildbestand und nächste Aufnahmen

Die Inventare [vorher](media-before.json) und [nachher](media-after.json) vergleichen die Produktionspakete mit den Bilddateien in den jeweiligen Asset-Quellen. Gezählt sind Dateien, einschließlich Größen und Formaten. 40 von 59 waren vorher statisch referenziert, jetzt sind es 45 von 75. Je Eintrag stehen Projekt, Quellpfad, absolute URL im Paket, SHA-256, Herkunft, Motiv, Rechtehinweis, Nachweis, Ersatzbedarf und Einsatzorte. Gleiche Hashes bedeuten identische Dateien, unabhängig vom Namen. `usage` führt pro HTML- oder CSS-Verweis den Paketpfad auf. Die URL einer Seite ergibt sich aus der Domain und dem Pfad ohne abschließendes `index.html`. Eine leere URL bedeutet außerhalb des Pakets. Der Status „verwendet“ sagt allein nichts über Rechte aus.

Die Suche umfasst statische Dateiverweise einschließlich srcset, CSS-url(), OG, Twitter, Icons und JSON-LD. Inline-SVG, Demos, Canvas, dynamisch berechnete URLs und frühere QA-Aufnahmen sind keine separaten Bilddateien dieses Inventars. Die interaktiven Produktdemos sind Beispiele. Für Zugangsdaten, Kundendaten und Veröffentlichungsrechte bleibt eine menschliche Prüfung erforderlich.

[Zusätzlich vorgefundene lokale Dateien](candidates.json) sind separat gehasht. Von zwölf Dateien außerhalb der Git-Basis stimmen vier bytegenau mit den übernommenen WebPs überein. Alle übrigen bleiben im ursprünglichen Arbeitsordner. Die Inventare umfassen elf Hash-Gruppen mit Mehrfachverwendung, darunter Calc/Industries, die historische Materialstudie und die drei Größen des alten Fräsbilds.

## Entscheidung vom 28.12.2026

- Die [part-Fotoliste](../../step2part/docs/maschinenpark-foto-shotlist.md) dokumentiert die lokal bereitgestellte Freigabe und Sichtprüfung. Das Firmenprofil allein wäre kein Rechtebeleg. Die autorisierte Verwendung ist auf step2part beschränkt. Drei Einzelzuordnungen und eine getrennte KUKA-Ansicht ergeben 16 Webdateien. Kein Austausch zwischen gleichnamigen Einheiten. Die übrigen zwölf Karten nennen den fehlenden Originalnachweis. Die vier vorläufigen Datensätze bleiben unveröffentlicht.
- Auf Industries ersetzt die reale Calc-Entwicklungsansicht die generierte Hero-Studie. Das Teil mit zwei Bohrungen ist synthetisch. Die Fachkarten verwenden Wortmarken. Das bisherige kleine Material-Icon ist kein Foto einer Leistung. Die lokal vorgefundene generierte Hallenszene und das externe HELLER-Bild wurden nicht übernommen.
- Die Elox-Materialstudie und die Automation-Konzepte werden als KI gekennzeichnet. Das Elox-Altbild ist ohne statischen Verweis weiterhin über den alten Dateipfad verfügbar. Die generische Fabrik bei CORE ist ein Symbolbild. Die zwei internen CORE-Ansichten bleiben gesperrt. Keine Freigabe weiterer Calc-Ansichten, neuer Produktdownloads oder externer Kundenreferenzen.

## Aufnahmeplan zusätzlich zur Maschinenliste

Ziele bezeichnen DE und das zugehörige englische Sprachpaar. Die Kennungen sind Vorschläge zur internen Ablage. Fotos mindestens 2400 × 1600 px, hochformatige Variante 1600 × 2400 px, Softwareansichten nativ ab 1440 × 900 px bei gut lesbarer Schrift. Vollbild und Detail getrennt erfassen. Nicht hochskalieren.

| ID und Ziel | Motiv und Perspektive | Freigabe und Abnahme |
| --- | --- | --- |
| IND-01 · step2industries.de/ | Saubere Fertigungsübersicht diagonal aus der Halle, CNC und Werkstückübergabe erkennbar | Betriebsleitung und Rechteinhaber bestätigen zusätzlich die Nutzung auf der Dachmarke |
| PART-00 · www.step2part.de/ | Eigenes neutrales Aluminium-Muster im Arbeitsraum, schräg über dem Schraubstock und Detail der Passbohrung | Fertigungsleitung bestätigt Eigenmuster und Maschinen-ID. Für alle Einzelansichten gilt die verlinkte Liste |
| ELX-01 · www.step2elox.de/eloxieren/ | Gestell und Becken vom zulässigen Besucherstandpunkt, seitlicher Blick auf Aufhängung | Anlagenleitung prüft Betrieb, Bildrechte und sichtbare Kennzeichnungen |
| ELX-02 · www.step2elox.de/hartcoatieren/ | Dasselbe freigegebene Muster vorher und nachher in Natur und Schwarz, gleiche Beleuchtung, Detail der maskierten Passung | Technik bestätigt Legierung, Verfahren, Farbe und Zuordnung |
| AUT-01 · www.step2automation.de/ | Reale Zelle vom Bediengang, KUKA beim Teilewechsel, ruhende Greiferansicht und Kameraperspektive | Projektleitung bestätigt Eigenleistung und Projektstand. Kunden- und Markenfreigabe dokumentieren |
| AUT-02 · www.step2automation.de/projektanfrage/ | Sondermaschine mit Übergabe und Kameraprüfung, Übersicht und Detail der Schnittstelle | Keine erkennbaren Kundenprodukte, kein Rückschluss auf geprüfte Sicherheit. RoboMan separat freigeben |
| CALC-02 · www.step2calc.de/software/ | STEP-Testteil, Merkmalsbaum und Annahmen vor der fachlichen Prüfung, jeweils frontal | Produktleitung benennt Build und Status. Keine Preise oder Freigabe eines Kundenportals ableiten |
| CORE-01/02 · www.werk-core.de/demo/ | Dashboard und Freigabe im Workflow-Manager, nur Testmandant | Vorhandene Originale erneut auf Daten prüfen und screenshotsApproved separat freigeben |
| PLAYER-01 · www.werk-ai-player.de/de/ | Windows-Profilwahl und synthetische Schichtübergabe, sichtbar markierte Testquelle | Produktleitung bestätigt Version, tatsächlich ausgeführte Funktion und Rechte |
| STUDIO-01 · www.werk-ai-studio.de/ | Testfall „fehlende Losgröße“ im Modellvergleich und Freigabeschritt | Produktleitung bestätigt Version, Modellrechte und Beispielstatus. Keine simulierten Benchmarks als Ergebnis |

Vor Veröffentlichung Original, Urheber, Datum, Einwilligung, Verwendungszweck, Marken, Sprachen und Rechteumfang dokumentieren. Personen, Typenschilder, Seriennummern, Kennzeichen, Displays, Zeichnungen, Auftrags- und Zugangsdaten aus dem öffentlichen Bild ausschließen. Originale und Identifikationsfotos intern halten. Bildunterschrift, Alttext und Credit DE/EN am freigegebenen Motiv formulieren, Abmessungen fest eintragen, WebP/AVIF mit passenden Größen bereitstellen, Hero priorisieren. Die Fachredaktion prüft den mobilen Ausschnitt und die Zuordnung vor dem Build.
