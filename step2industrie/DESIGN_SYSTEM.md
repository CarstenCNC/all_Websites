# Design-System

| Baustein | Umsetzung |
| --- | --- |
| Farbe | CSS-Variablen für helle und dunkle Flächen, Lesetext, Linien, Markenakzent und Fokus. |
| Schrift | Lokal ausgeliefertes Inter mit System-Fallback. Flexible Größen über `clamp()`, begrenzte Textbreiten. |
| Raster | Inhaltsbreite bis 80 rem, variable Seitenabstände, Text und Fotografie im geteilten Hero. Flexible Kartenraster ohne Laufzeitbibliothek. |
| Navigation | Header, Sprachwechsel, Breadcrumbs und Footer aus dem Routenmodell. Hamburger-Alternative als natives `details` mit beschriftetem Auslöser. |
| Karten | Kompetenzkarten, Markenstatus und redaktionelle Einstiege. Jede Karte hat ein zusammenhängendes Linkziel. |
| Wertschöpfung | Geordnete Liste der fünf Zuordnungen mit zugänglicher Listensemantik. |
| Eingaben | Beschriftete, native HTML-Felder mit clientseitiger Längenprüfung im optionalen E-Mail-Entwurfsformular. |
| Zustände | Deutlicher Fokus, sichtbarer Sprunglink bei Tastaturfokus, aktuelle Route, 404-Ansicht und Status bei fehlenden Angaben. |

Die gemeinsame Gestaltung liegt in [site.css](public/assets/site.css). Inter verwendet die im Repository vorhandene [SIL Open Font License](assets/fonts/OFL-Inter.txt). Die Seiten bleiben ohne JavaScript lesbar und navigierbar.
