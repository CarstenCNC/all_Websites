# step2part Marken- und UI-Leitlinien

Stand: 10. September 2026

## Verifizierte Quellen

- Referenzwebsite: <https://step2part.de/>
- Dort am Prüftag tatsächlich eingebundenes Logo: <https://step2part.de/wp-content/uploads/2024/09/step2part-logo.png>
- Lokale, unveränderte Originaldatei: `assets/brand/step2part-logo.png`
- Daraus abgeleitete Favicons: `assets/brand/step2part-favicon.png` und `/favicon.ico`
- Dateieigenschaften: PNG mit Alpha-Kanal, 773 × 232 px, SHA-256 `609BFF475C0F0737A8C6B16A8DB5FD109903D2C54F1F1D3ED1A77B2F76874379`

Im Repository war vor der Umstellung keine zum Live-Logo passende SVG- oder höher aufgelöste Originaldatei vorhanden. Die PNG-Datei wird deshalb lokal und ohne Filter, Umfärbung oder Hotlink verwendet. Sie enthält transparente Innenränder: sichtbare Pixel liegen ungefähr im Bereich x=139–745 und y=1–178. Die Website berücksichtigt das mit einer ausreichend großen `contain`-Darstellung; das Motiv wird weder beschnitten noch verzerrt.

Das Favicon zeigt die vollständige, unveränderte Wort-/Bildmarke auf einer transparenten quadratischen Arbeitsfläche. Dafür wurden ausschließlich die transparenten Außenränder der Original-PNG reduziert; es wurde kein isoliertes oder neu gezeichnetes Markensymbol erzeugt.

Die Live-Seite verwendete am Prüftag im berechneten Browserstil `Titillium Web` für Fließtext und `Red Hat Display` für Überschriften. Die neue Website behält ihr bereits durchgängig eingesetztes, gut lesbares System aus `Inter`, System-Fallbacks und `IBM Plex Mono` für technische Kennzeichnungen. Die Typografie des Logos selbst bleibt ausschließlich Bestandteil der Originalgrafik.

## A. Aus Originalquellen übernommen

| Token / Fundstelle | Exakter Wert | Quelle | Verwendung |
| --- | --- | --- | --- |
| `--brand-green` | `#96DD55` | häufigster voll deckender Grünwert der Original-PNG | Logo unverändert; zentrale Aktionsflächen und präzise Akzente |
| `--brand-gray` | `#7F7F7F` | häufigster voll deckender Grauwert der Original-PNG | Bestandteil des Logos; grafische Markenreferenz |
| `--brand-gray-light` | `#BFBFBF` | dritthäufigster voll deckender Wert der Original-PNG | heller Bestandteil des Logo-Bildelements |
| Live-CSS-Akzent | `#AEC90B` | Footer-Hover der Referenzwebsite | dokumentierte Referenz, nicht mit dem helleren Logo-Grün gleichgesetzt |
| Live-CSS-CTA | `#005B00` → `#003D00` | berechneter Hintergrund der drei alten Leistungs-CTAs | dokumentierter Bestandteil des alten Website-Themes; nicht als Logo-Farbe übernommen |

Kantenglättungs- und teiltransparente Mischpixel wurden bei der Ermittlung der Grundfarben nicht als eigene Markenfarben gewertet.

## B. Für die neue Website ergänzend abgeleitet

| Token | Exakter Wert | Zweck |
| --- | --- | --- |
| `--brand-green-hover` | `#82C744` | Hoverfläche für grüne Aktionsbuttons |
| `--brand-green-strong` | `#315E1C` | Links, aktive Navigation und grüner Text auf hellen Flächen |
| `--brand-green-deep` | `#234515` | dunklere Interaktionszustände |
| `--brand-green-soft` | `#EEF8E8` | dezente Akzentflächen, Tabellen- und Kartenhinweise |
| `--page-background` | `#F5F6F3` | warmer, heller Seitenhintergrund |
| `--surface` | `#FFFFFF` | Karten und Formulare |
| `--surface-alternate` | `#ECEFE9` | alternierende Bereiche |
| `--text-primary` | `#1D221D` | Überschriften und Primärtext |
| `--text-secondary` | `#4E584E` | Fließtext |
| `--text-muted` | `#5D685D` | Sekundärtext |
| `--border` | `#D9DED5` | Linien und Kartenränder |
| `--focus-ring-color` | `#4F7D35` | gut sichtbarer Tastaturfokus |
| `--industrial-dark` | `#151A16` | hochwertige dunkle Industrieflächen |
| `--status-error` | `#B42318` | Fehlerzustände, getrennt vom Markengrün |
| `--status-success` | `#256B35` | Erfolgsmeldungen |
| `--status-warning` | `#8A4B08` | Warnungen |

Wichtige gemessene Kontraste: Logo-Grün auf Weiß `1,64:1` (daher nicht für normalen Text), dunkles UI-Grün auf Weiß `7,64:1`, Primärtext auf Logo-Grün `9,83:1`, Primärtext auf Seitenhintergrund `14,91:1`, Fokusgrün auf Weiß `4,86:1`. Primärbuttons verwenden deshalb dunkle Schrift auf dem unveränderten hellen Grün.

## C. Nicht als Markenfarben behandeln

Farben aus Maschinen- und Fertigungsfotos, Funken- und Metallpartikeln, Partnerlogos, Fremdmarken sowie Social-Media-Inhalten sind keine step2part Markenfarben. Funktionale Fehler-, Warn- und Erfolgsfarben bleiben semantisch unterscheidbar. Maschinenbilder werden nicht mit einem pauschalen Grünfilter versehen.

## Verwendungsregeln

- Das Logo wird ausschließlich proportional, unverändert und mit `object-fit: contain` auf ruhigen hellen Flächen eingesetzt.
- Header-, mobile Menü- und Footer-Logos verlinken auf die Startseite der aktuellen Sprache und haben einen zugänglichen Linknamen.
- Helles Markengrün dient Aktionsflächen und grafischen Akzenten. Für kleinen Text auf hellen Flächen wird `--brand-green-strong` verwendet.
- Dunkle Flächen verwenden Anthrazit mit sparsamem Grün; Blau- und Cyanwerte des vorherigen Themes sind keine Markenfarben mehr.
- Aktive Navigation wird zusätzlich unterstrichen. Fehlerhinweise verwenden Text und Form, nicht nur Farbe.
- Tastaturfokus bleibt sichtbar; reduzierte Bewegung wird weiterhin über `prefers-reduced-motion` respektiert.

## Visuelle Prüfnachweise

Die Dateien unter `docs/screenshots/` dokumentieren den lokalen Ausgangszustand, die Live-Referenz und die nach der Umstellung geprüften Ansichten. Sie sind Prüfnachweise, keine Quelle für Farbwerte oder Inhalte.
