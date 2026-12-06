# Datenprüfung Maschinenpark

Stand: 9. September 2026

## Öffentlich verwendete, bestätigte Angaben

- 15 eindeutige Bestandspositionen laut verbindlicher Auftraggeberangabe.
- Zehn Einträge in der Kategorie CNC-Fertigung / Fertigungsmaschinen.
- Fünf einzeln geführte KUKA KR210 Ultra.
- Je zwei getrennte Hermle C800U und Hermle C800V.
- Eine Spinner PD-400 mit Beladeroboter.
- Die Zusätze „Maschine 1/2“ und „Roboter 1–5“ dienen nur der Website-Unterscheidung.

Die zentrale Datengrundlage speichert pro Eintrag die stabile ID, Position, öffentliche Bezeichnung, Modell, Kategorie, Beschreibung, Bild-/Rechtestatus, bestätigte technische Angaben, Quelle/Freigabestatus, Leistungen und Anfrageart.

## Noch nicht technisch bestätigt

Im Repository wurden keine Handbücher, Datenblätter zur konkreten Generation, Baujahre, Optionslisten, Typenschildfotos oder internen Maschinenblätter gefunden. Deshalb bleiben insbesondere folgende Felder intern offen und werden auf der Maschinenpark-Seite nicht als Fakten ausgegeben:

- Achszahl, Bearbeitungsart und konkrete Maschinenvariante;
- Verfahrwege, nutzbarer Bearbeitungsraum und zulässige Bauteilabmessungen;
- Tisch, Tischbelastung und Spannmittel;
- Spindel, Drehzahl, Werkzeugaufnahme und Magazinplätze;
- Steuerung und Softwarestand;
- Maschinenpräzision, erreichbare Bauteiltoleranz und Prozessfähigkeit;
- Robotervariante, Reichweite, Nenntraglast, Greifer, Steuerung und Einbindung;
- Betriebsstatus, interne Nutzung, laufende Integration oder Kundenprojektzuordnung.

Die einzige über den Modellnamen hinaus bestätigte Begleitausstattung ist der Beladeroboter der Spinner PD-400. Dessen Typ und eine Zuordnung zu einem der fünf KUKA-Roboter sind ausdrücklich nicht bestätigt.

## Ergänzend geprüfte Herstellerquellen

Ergänzend wurden offizielle Quellen von DMG MORI, HERMLE und KUKA geprüft. Sie belegen die Existenz bestimmter Modellfamilien beziehungsweise Varianten, aber nicht Generation, Baujahr oder Ausstattung der konkreten step2part-Bestandspositionen:

- [DMG MORI: DMU 75 monoBLOCK 2. Generation](https://de.dmgmori.com/produkte/maschinen/fraesen/5-achs-fraesen/monoblock/dmu-75-monoblock-2nd) – aktuelle zweite Generation, deshalb nicht auf die unbestimmte Bestandsmaschine übertragen.
- [HERMLE: historische Referenz C 800 U/C 800 V](https://www.hermle.de/fileadmin/website/5_NEWS-UND-MEDIA/5_2_Mediathek/Kundenzeitschriften/insights_april_2013_de.pdf) – Modellreferenz aus einem fremden Anwenderbericht, kein Ausstattungsnachweis für step2part.
- [HERMLE: Anwenderbericht zur C 1200 V](https://www.hermle.de/de/branchen-loesungen/anwenderberichte/detail/ein-praxisgerechtes-dienstleitungs-konzept-als-erfolgsfaktor/) – Modellfamilienreferenz, keine konkrete Bestandsausführung.
- [KUKA: KR 210 R3100 ultra C Datenblatt](https://www.kuka.com/-/media/kuka-downloads/imported/8350ff3ca11642998dbdc81dcc2ed44c/0000189068_en.pdf) – dokumentiert eine konkrete Variante, deren Suffix und Ausstattung für die fünf Bestandsroboter nicht bestätigt sind.

Für DMU 70 V, Spinner PD-400, Sigma Zenit 6 und Fadal VMC 15 XT ergab die gezielte Suche in offiziellen Herstellerdomains keine belastbare, eindeutig passende Quelle. Aus diesem Grund wurden auch dort keine technischen Werte ergänzt. Die Quellen und ihr Status sind zusätzlich maschinenlesbar in der zentralen Datendatei hinterlegt.

## Dokumentierte Abweichungen zum bisherigen Projektstand

Die vorherige Maschinenpark-Seite nannte pauschal einen Fräsbereich von 2000 × 900 × 800 mm, einen Drehbereich bis Ø 400 mm, Roboter bis 210 kg sowie verschiedene Steuerungen und Schnittstellen. Für diese Aussagen liegt im Repository kein belastbarer Nachweis zur konkreten Bestandsmaschine vor. Sie wurden daher nicht in den neuen Maschinenbestand übernommen und von der neuen Maschinenpark-Seite entfernt.

Die Datei `assets/hero-machining.png` zeigt eine generische CNC-/Robotikszene, besitzt im Repository aber keinen Bildnachweis und keine dokumentierte Nutzungsfreigabe. Sie wird deshalb weder auf der Maschinenpark-Seite noch im Maschinenpark-Abschnitt der Startseite als Aufnahme des tatsächlichen Bestands verwendet.

## Benötigte Prüfung und Freigabe

1. Pro Maschine Typenschild und vollständige Typbezeichnung intern prüfen; Seriennummern nicht ungeprüft veröffentlichen.
2. Baujahr, Generation, Variante und Sonderausstattung aus Maschinenakte oder Herstellerunterlagen zur konkreten Ausführung belegen.
3. Technische Daten stets mit Quelle, Dokumentversion, Seite, Prüfdatum und Freigabe versehen.
4. Maschinenverfahrweg, nutzbaren Bearbeitungsraum und mögliche Bauteilgröße getrennt erfassen.
5. Fertigungstoleranzen nur aus validierter Prozessfähigkeit beziehungsweise belastbaren Projektnachweisen ableiten.
6. Für jeden KUKA-Roboter Steuerung, Greifer, Einbindung und Betriebsstatus separat aufnehmen.
7. Den Spinner-Beladeroboter erst nach eindeutiger Identifikation einem Roboterdatensatz zuordnen; bis dahin keine Bestandsaddition oder Zuordnung vornehmen.
