# Content-Plan

Der Wissensbereich richtet sich an Kalkulation, Arbeitsvorbereitung, Einkauf und Geschäftsführung. Er beantwortet konkrete Fachfragen zu CNC-Zerspanung und Vorkalkulation. Die Sprachfassungen beschreiben dieselben Arbeitsschritte mit den im Deutschen und Englischen gebräuchlichen Fachbegriffen.

## Fachartikel

| Fachfrage | Deutsche Route | Englische Route |
|---|---|---|
| CNC-Bauteile kalkulieren | `/wissen/cnc-bauteile-kalkulieren/` | `/en/knowledge/cnc-cost-estimation/` |
| Inhalt einer STEP-Datei | `/wissen/was-steht-in-einer-step-datei/` | `/en/knowledge/what-is-in-a-step-file/` |
| Funktionsprinzip der Feature-Erkennung | `/wissen/wie-feature-erkennung-funktioniert/` | `/en/knowledge/how-feature-recognition-works/` |
| Maschinenstundensatz | `/wissen/maschinenstundensatz-berechnen/` | `/en/knowledge/calculate-machine-hour-rate/` |
| Rüstzeiten und Mengeneffekt | `/wissen/ruestzeiten-kalkulieren/` | `/en/knowledge/estimate-setup-time/` |
| Geometrie und Fertigungspreis | `/wissen/bauteilgeometrie-und-fertigungspreis/` | `/en/knowledge/part-geometry-and-machining-cost/` |
| CNC-Angebote standardisieren | `/wissen/cnc-angebote-standardisieren/` | `/en/knowledge/standardize-cnc-quotes/` |
| Nutzen automatisierter Kalkulation | `/wissen/vorteile-automatisierter-bauteilkalkulation/` | `/en/knowledge/benefits-of-automated-part-estimation/` |
| Fehler in der manuellen Kalkulation | `/wissen/fehler-bei-manueller-cnc-kalkulation/` | `/en/knowledge/manual-cnc-estimating-errors/` |
| Arbeitsvorbereitung digitalisieren | `/wissen/arbeitsvorbereitung-digitalisieren/` | `/en/knowledge/digitize-production-planning/` |

Die Artikelquellen liegen in `content/knowledge.mjs`. Themen mit eigener Produktseite beantworten als Fachartikel eine konkrete methodische Frage. Die Produktseite beantwortet Fragen zur Software und verweist bei Bedarf auf die passenden Grundlagenartikel. Das Artikelverzeichnis erleichtert die Navigation zu den einzelnen Arbeitsschritten.

## Fachliche Beispiele

- Die Beispielkalkulation verwendet 25 Teile, 8 Minuten Maschinenzeit je Teil und 45 Minuten Rüstzeit je Los bei 92 € pro Stunde. Mit angenommenen Material-, Entgrat- und Prüfkosten ergibt sich vor weiteren Zuschlägen eine Stückkostensumme von 24,83 €.
- Der Artikel zur Losgröße vergleicht dieselben angenommenen Rüstkosten von 69 € bei fünf und 25 Teilen. Er nennt die Bedingung, dass in beiden Fällen einmal gerüstet wird.
- Die Artikel zu STEP und Feature-Erkennung erläutern Geometrie und Datenqualität anhand einer Platte. Veröffentlichte NIST-Testfälle bieten Beispiele für STEP-Geometrie und PMI. [NIST-Testfälle](https://www.nist.gov/ctl/smart-connected-systems-division/smart-connected-manufacturing-systems-group/mbe-pmi-0)
- Der Artikel zur Geometrie beschreibt den Einfluss des Tascheninnenradius auf die Werkzeugwahl. Eine konkrete Zeitersparnis hängt von Werkzeug und Bahn ab. [Sandvik Coromant zu geschlossenen Taschen](https://www.sandvik.coromant.com/en-gb/knowledge/milling/milling-holes-cavities-pockets/closed-pockets-or-angles)

## Maschinenstundensatzrechner

Der Rechner teilt die zugeordneten jährlichen Maschinenkosten in Euro durch die geplanten verrechenbaren Jahresstunden. Die Eingaben erlauben zwei Nachkommastellen und erfordern einen positiven Stundenwert. Die Ausgabe wird in der Seitensprache auf zwei Nachkommastellen formatiert. Vorgabewerte sind 138.000 € und 1.500 Stunden. Bei 1.300 Stunden ergeben sich mit den gleichen Jahreskosten 106,15 € pro Stunde.

Die Kalkulation läuft mit flüchtigen Eingaben im aktuell geöffneten Dokument. Formel und Rechenbeispiel stehen im HTML bereit, wenn JavaScript deaktiviert ist. Die Zusammensetzung der Maschinenkosten und die Stundenbasis übernimmt der Betrieb aus seinem Kalkulationsmodell.

## Redaktionelle Pflege

1. Fachbegriffe, Einheiten, Formeln und Beispielzahlen vor Änderungen in beiden Sprachen abgleichen.
2. Beispielannahmen im jeweiligen Artikel sichtbar benennen. Für Aussagen zu step2calc die bestätigten Fähigkeiten in [PRODUCT_CAPABILITIES.md](PRODUCT_CAPABILITIES.md) heranziehen.
3. Freigegebene Anwendungsbeispiele mit Produktversion, Datenherkunft und Veröffentlichungsfreigabe dokumentieren. Quellen zu allgemeinen Fachinformationen an der jeweiligen Seite verlinken.
4. Changelog, Roadmap sowie Referenzen nach fachlicher Freigabe mit Daten aus dem Produktteam pflegen. Fallstudien brauchen außerdem eine Freigabe für Kundennamen, Zahlen und Bildmaterial.
