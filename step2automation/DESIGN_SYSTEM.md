# Designsystem

Die Website übernimmt Inter und die zentralen Grün-, Grau- und Anthrazitwerte von step2part. In Kopf- und Fußbereich steht die für den Erststart freigegebene Textwortmarke `step2automation`. Der Browser-Tab zeigt einen Ausschnitt der Robotergrafik aus der Anlagenübersicht. Das Automation-Icon steht für Vorschauen im Bildlogo-Modus bereit. Eine später freigegebene Bildmarke lässt sich als lokales Asset konfigurieren.

| Wert | Verwendung |
| --- | --- |
| `#96dd55` | Primäre Aktion, Akzente an Bild- und Leistungskacheln |
| `#234515` | Links auf hellen Flächen |
| `#4f7d35` | Fokusring und Hinweisflächen |
| `#171a1c` | Titel und interaktive Beschriftungen |
| `#101315` | Abschnitt zum Projektablauf und Bildnachweis |
| `#f3f4f4` | Einstieg, Fußbereich und alternative Inhaltsflächen |

Inter liegt lokal als variable WOFF2-Schrift bei. Breite Titel führen zum Inhalt. Die technischen Detailseiten begrenzen die Lesebreite und halten Quellen bei den zugehörigen Erläuterungen. Abstände und Schriftgrößen skalieren mit der Viewportbreite. Karten nutzen eine schmale obere Markenfarbkante. Die Schrittnummern gehören zur tatsächlichen Projektabfolge.

Die Startseite setzt das Lichtbild eines realen CNC-Bearbeitungszentrums mit Beladeroboter dem Text gegenüber. EGU-Metall hat die Aufnahme unter CC BY-SA 3.0 veröffentlicht. Die lokalen JPEG-Ableitungen wurden auf 640 und 1280 Pixel Breite skaliert und werden unter derselben Lizenz angeboten. Der Bildnachweis auf beiden Startseiten kennzeichnet die Aufnahme als Anwendungsfoto. [Original und Bildrechte](https://commons.wikimedia.org/wiki/File:EGU-Metall_CNC-Fr%C3%A4sen_mit_Roboterautomatisierung.jpg) · [Lizenz CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)

Die statische Navigation, sichtbare Fokusringe, Sprunglinks, Formularbeschriftungen und Live-Statusmeldungen unterstützen die Bedienung per Tastatur. Gruppenmenü und mobiles Menü nutzen native `details`-Elemente. Beim Öffnen schließt der Browser das jeweils andere Menü auch ohne JavaScript. Die Gruppenkarten berücksichtigen `prefers-reduced-motion`. [Testbericht](TEST_REPORT.md) · [Browserprüfungen der Gruppenintegration](../STEP2_WEBSITE_QA/network-surface-automation.json)
