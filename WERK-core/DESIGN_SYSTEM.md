# Design System

## Gestaltungsrichtung

Die bisherige WERK-CORE-Website kombiniert helle Flächen mit industriellen Motiven und dunklen technischen Bereichen. Die Überarbeitung stellt den echten Arbeitsplatz in den Hero. Die CNC-Illustration bleibt bei den Einsatzszenarien. Der Workflow-Manager erscheint bei der Erklärung von Abläufen und Freigaben.

```text
[Marke]       Plattform · Abteilungen · Lösungen · Technologie · Wissen       [Sprache] [Zugang] [Demo]

[Produktstatus]                 [WERK-CORE Arbeitsplatz]
[Hauptüberschrift]              [Originalansicht, synthetische Daten]
[Markenbotschaft und CTA]

[KI-Mitarbeiter]               [Workflow-Automatisierung]               [Sicherheit & Freigaben]
```

Auf schmalen Bildschirmen folgen Text und Produktansicht untereinander. Die Navigation klappt mit einem nativen Disclosure-Element aus.

## Tokens und Komponenten

| Rolle | Wert |
|---|---|
| Schrift | Inter, lokale variable WOFF2-Datei aus STEP2 Calc mit SIL OFL |
| Grundflächen | Weiß `#ffffff`, helle Fläche `#f0f6f5` |
| Text | `#12282e`, sekundär `#435960` |
| Primäre Aktion | Petrol `#006659`, Hover `#004b43` |
| Akzent auf dunklen Flächen | Mint `#bcf2df` |
| Linien und Fokus | `#cbd9d9`, Fokus `#2351c4` |

Die Website übernimmt aus STEP2 Calc die Inter-Schrift, Petrol als Aktionsfarbe und die Grundmuster für Container, Fokus und Sprunglink. WERK-CORE ergänzt damit Bildschirmrahmen, Inhaltskarten, Statusdarstellung, Prozessschritte und die zweisprachige Navigation.

Produktbilder haben feste intrinsische Abmessungen, beschreibende Alternativtexte und Herkunftshinweise. Die Hauptansicht ist per Link in voller Größe abrufbar. Die Demo nutzt native `details`-Elemente. Zustände sind per Tastatur bedienbar und benötigen keinen Anwendungsaufruf. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
