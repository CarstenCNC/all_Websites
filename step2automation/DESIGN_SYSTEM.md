# Designsystem

Die Website übernimmt Inter und die zentralen Grün-, Grau- und Anthrazitwerte von step2part. In Kopf- und Fußbereich steht die für den Erststart freigegebene Textwortmarke `step2automation`. Der Browser-Tab zeigt einen Ausschnitt der Robotergrafik aus der Anlagenübersicht. Das Automation-Icon steht für Vorschauen im Bildlogo-Modus bereit. Eine später freigegebene Bildmarke lässt sich als lokales Asset konfigurieren.

| Wert | Verwendung |
| --- | --- |
| `#96dd55` | Primäre Aktion und Schrittnummern |
| `#234515` | Links auf hellen Flächen |
| `#4f7d35` | Fokusring und Hinweisflächen |
| `#171a1c` | Titel und interaktive Beschriftungen |
| `#101315` | Einstieg und Projektablauf |
| `#f3f4f4` | Leistungsübersicht, Fußbereich und alternative Inhaltsflächen |

Inter liegt lokal als variable WOFF2-Schrift bei. Breite Titel führen zum Inhalt. Die technischen Detailseiten begrenzen die Lesebreite und halten Quellen bei den zugehörigen Erläuterungen. Abstände und Schriftgrößen skalieren mit der Viewportbreite. Die Schrittnummern gehören zur tatsächlichen Projektabfolge.

Die Startseite zeigt eine Roboterzelle mit KUKA-Roboter und KEYENCE-Kamera. Auf schmalen Bildschirmen steht das Bild über dem Einstiegstext. Die [KI-Visualisierungen](BILDMOTIVE.md) erläutern Anwendungsbeispiele. Das Template [visuals.js](templates/visuals.js) liefert lokale WebP-Dateien in zwei Größen mit lokalisierten Bildbeschreibungen und Kennzeichnung.

Das frühere CNC-Anwendungsfoto von EGU-Metall ist als `cnc-tending` im Bestand. Die JPEG-Ableitungen wurden auf 640 und 1280 Pixel Breite skaliert und stehen unter CC BY-SA 3.0. [Original und Bildrechte](https://commons.wikimedia.org/wiki/File:EGU-Metall_CNC-Fr%C3%A4sen_mit_Roboterautomatisierung.jpg) · [Lizenz CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)

Die statische Navigation, sichtbare Fokusringe, Sprunglinks, Formularbeschriftungen und Live-Statusmeldungen unterstützen die Bedienung per Tastatur. Gruppenmenü und mobiles Menü nutzen native `details`-Elemente. Beim Öffnen schließt der Browser das jeweils andere Menü auch ohne JavaScript. Die Gruppenkarten berücksichtigen `prefers-reduced-motion`. [Testbericht](TEST_REPORT.md) · [Browserprüfungen der Gruppenintegration](../STEP2_WEBSITE_QA/network-surface-automation.json)
