# Themenplan und Fachfreigabe

Stand 6. Dezember 2026. Der Katalog unter `data/knowledge.json` enthält zwölf DE/EN-Entwürfe. Jeder Entwurf beantwortet eine Kundenfrage, erklärt die technische Entscheidung und gibt Hinweise für die Anfrage.

| Frage | Entwurfsroute DE | Verlinkte Leistung | Zur Fachfreigabe ergänzen oder prüfen |
| --- | --- | --- | --- |
| Was kostet ein CNC-gefertigtes Bauteil? | `/wissen/cnc-kosten/` | `/zerspanung.html` | Freigegebenes Rechenbeispiel zur Aufteilung von Rüst- und Stückkosten. |
| Wann ist 5-Achs-Fräsen wirtschaftlicher als 3-Achs-Fräsen? | `/wissen/5-achs-fraesen/` | `/cnc-fraesen.html` | Beispiel mit Aufspannfolge und Werkzeugzugang. Bestätigte Unternehmensdaten zur Achsbearbeitung getrennt prüfen. |
| Wie fließt eine STEP-Datei in die Kalkulation ein? | `/wissen/step-dateien/` | `/step2calc/` | Eigenes freigegebenes Modell mit ausgewählten Features und zugehöriger Zeichnung. |
| Wie beeinflussen Toleranzen die Fertigungskosten? | `/wissen/toleranzen/` | `/qualitaet.html` | Zeichnungsbeispiel zu einem funktionskritischen Bezug und der vorgesehenen Prüfung. |
| Welche Aluminiumwerkstoffe eignen sich für CNC-Bauteile? | `/wissen/werkstoffauswahl/` | `/materialien.html` | Lieferzustände, tatsächlich bearbeitete Legierungen und Beispiele für Sichtoberflächen bestätigen. |
| Wie konstruiert man ein CNC-Frästeil fertigungsgerecht? | `/wissen/fertigungsgerechte-konstruktion/` | `/cnc-fraesen.html` | Eigene Skizze zu Werkzeugzugang, Innenradius und Aufspannfläche. |
| Wann lohnt sich Roboterbeschickung? | `/wissen/robotik/` | `/roboterzellen.html` | Freigegebenes Prozessbeispiel mit Teilebereitstellung und Greifer. Laufzeit- und Verfügbarkeitsaussagen prüfen. |
| Was ist beim Eloxieren von CNC-Bauteilen zu beachten? | `/wissen/eloxieren/` | `/weitere-verfahren.html` | Freigegebene Beispiele zu Maskierung, Kontaktstellen und Passflächen. Zuständigkeit für den Prozess klären. |
| Welche Daten benötigt ein CNC-Lohnfertiger für ein Angebot? | `/wissen/angebotsdaten/` | `/kontakt.html` | Beispieldatensatz mit Position und Revision. Tatsächlich verfügbare Übermittlungswege abgleichen. |
| Was leistet eine digitale Angebotskalkulation? | `/wissen/digitale-angebotskalkulation/` | `/step2calc/` | Freigegebenes Beispiel einer Änderungsbewertung. Funktionsumfang und Produktivstatus prüfen. |
| Einzelteil oder Kleinserie: Welche Strategie passt? | `/wissen/einzelteile-kleinserien/` | `/prototypen-serie.html` | Praxisbeispiel zur Wiederverwendbarkeit von Programmen, Spannmitteln und Prüfplänen. |
| Wie kann man CNC-Kosten konstruktiv reduzieren? | `/wissen/konstruktive-kostenoptimierung/` | `/cnc-fraesen.html` | Freigegebene Skizze einer konstruktiven Änderung mit dokumentierter funktionaler Bewertung. |

Die englischen Entwurfspfade liegen unter `/en/wissen/` und verwenden dasselbe Slug-Paar. Inhalte der Übersicht `/wissen/` erklären bereits die Vorbereitung einer CNC-Anfrage. Der Entwurfsstatus gilt für die einzelnen Artikel.

## Erste Fachprüfung im geschützten Staging

Die zwölf Sprachpaare und ihre Leistungsziele wurden mit dem Katalog abgeglichen. Der erste Freigabelauf kann mit den Themen Angebotsdaten, fertigungsgerechte Konstruktion, Toleranzen und Einzelteile/Kleinserien beginnen. Die Texte verwenden allgemeine technische Beispiele ohne konkrete Maschinenwerte, Preise oder Produktivzusagen. Ein Anwendungsbeispiel bleibt eine optionale Ergänzung, sofern die Fachredaktion die allgemeine Fassung freigibt.

- Fertigungsleitung prüft CNC-, Rüst- und Prüfhinweise sowie Aussagen zu den tatsächlich verfügbaren Bearbeitungsverfahren. Für eine erste Entscheidung genügen die betroffenen Slugs und je Slug Freigabe für beide Sprachen oder konkrete Korrektur.
- Produktteam prüft die STEP- und Kalkulationstexte. Das Produktrepository belegt den internen nativen Ablauf als lokal geprüften Release Candidate. Der sichtbare Website-Prozess führt weiterhin zur Anfrage und fachlichen Angebotsprüfung. [Technische Integrationsprüfung](CALCULATION_INTEGRATION.md)
- Zuständige für Robotik und Oberfläche prüfen jede betriebliche Zuordnung. Für eigene Projekt- oder Medienbeispiele sind Freigabeinhaber und Veröffentlichungsumfang zu erfassen. [Vorlage für die Fachfreigabe](TECHNICAL_RELEASE_EVIDENCE.md)

## Abnahme vor Veröffentlichung

1. Fachredaktion prüft technische Aussagen, Einheiten, Bauteilbezug und Quellen. Eigene Fotos oder Produktionsbeispiele brauchen Medien- und Projektfreigabe.
2. Vertrieb prüft, ob die Artikel zum aktuellen Leistungsangebot, den Formularfeldern und den gewählten Anforderungsbeispielen passen.
3. Redaktion gleicht DE und EN fachlich ab. Sie erfasst Autor und tatsächliches Prüf- oder Änderungsdatum, sobald intern bestätigt.
4. `reviewed: true` wird erst nach fachlicher Freigabe beider Sprachfassungen gesetzt. Der Build weist die übrigen Artikel als Entwurf mit `noindex` aus und lässt sie aus Sitemap, Wissensnavigation und Produktionspaket. Entwürfe im lokalen Build eignen sich zur internen Prüfung.
5. Für freigegebene Artikel Canonical, hreflang, Breadcrumb, interne Links, Suchsnippet und sichtbaren Artikelinhalt nach einem neuen Build prüfen.

## Ergänzende Inhalte nach Datenfreigabe

- Leistungsseiten um konkrete Fertigungsgrenzen, belegte Werkstoffe, realistische Stückzahlbereiche und einen projektspezifischen Anfrageweg ergänzen. [Maschinendaten](MACHINE_DATA.md)
- Für Branchen, Werkstoffe und Spezialverfahren jeweils eine eigene indexierbare Seite nur bei individuellen technischen Inhalten und Nachweisen anlegen. Thematische Überschneidungen mit bestehenden Seiten vor Veröffentlichung abstimmen. [Suchintentionen](KEYWORD_MAPPING.md)
- Originalfotos aus Fertigung, Qualitätsprüfung und Automatisierung redaktionell nach Gerät, Prozess, Rechtebeleg und Alt-Text pflegen.

[Artikelkatalog](../data/knowledge.json) · [Seitengenerator](../tools/generate-platform.js)
