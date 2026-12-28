# Design-System

| Baustein | Umsetzung |
| --- | --- |
| Farbe | CSS-Variablen für helle und dunkle Flächen, Lesetext, Linien, Markenakzent und Fokus. |
| Schrift | Lokal ausgeliefertes Inter mit System-Fallback. Flexible Größen über `clamp()`, begrenzte Textbreiten. |
| Raster | Inhaltsbreite bis 80 rem, variable Seitenabstände, Text und vollständige step2calc-Ansicht im geteilten Hero. Vier STEP2-Karten, darunter drei WERK-Produktkarten. |
| Navigation | Header, Sprachwechsel, Breadcrumbs und Footer aus dem Routenmodell. Gruppen- und Mobilmenü verwenden native `details` mit gemeinsamem Namen. |
| Karten | Farbige Wortmarke, Zuständigkeit und Kurzbeschreibung. Die Unternehmenswebsite ist über die Kartenfläche erreichbar, der Profillink führt zur internen Detailseite. |
| Wertschöpfung | Fünf verlinkte Kompetenzbereiche in einer ungeordneten Liste. Die konkrete Aufgabe bestimmt die Prozessauswahl. |
| Eingaben | Beschriftete, native HTML-Felder mit clientseitiger Längenprüfung im optionalen E-Mail-Entwurfsformular. |
| Zustände | Deutlicher Fokus, sichtbarer Sprunglink bei Tastaturfokus, aktuelle Route, 404-Ansicht und Status bei fehlenden Angaben. |

Die Gestaltung der Dachmarke liegt in [site.css](public/assets/site.css). Der Build ergänzt [die gemeinsamen Stile](../scripts/group-ui.css) für Gruppenmenü, Wortmarken und Footer. Inter verwendet die im Repository vorhandene [SIL Open Font License](assets/fonts/OFL-Inter.txt). Die Seiten bleiben ohne JavaScript lesbar und navigierbar.
