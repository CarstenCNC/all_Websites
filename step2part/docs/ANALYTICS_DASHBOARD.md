# Interne Auswertung der digitalen Vertriebsentwicklung

Der lokale Bericht verbindet die Sicht auf Website, Suchmaschinen, generative Suche und Vertrieb. Er erhält je Datenbereich bereits aggregierte Werte. Erzeugte HTML-Berichte funktionieren offline und sind zur internen Nutzung vorgesehen.

```powershell
node tools/build-growth-dashboard.js docs/analytics-snapshot.example.json "$env:TEMP/step2part-dashboard.html"
node tools/test-growth-dashboard.js
```

Die Beispieldatei enthält fiktive aggregierte Zahlen, die im Bericht mit `example: true` gekennzeichnet sind. Für eine interne Auswertung den Export mit derselben Feldstruktur außerhalb des Repositorys ablegen und `example` auf `false` setzen. Die Ausgabe bleibt außerhalb des öffentlichen Webroots. Das Programm lädt keine externen Ressourcen.

## Zeitraum und Verfügbarkeit

- `period.from` zählt zum Zeitraum. `period.toExclusive` liegt unmittelbar nach dem letzten ausgewerteten Kalendertag. Für November etwa `2026-11-01` bis vor `2026-12-01`.
- `null` bedeutet, dass ein Wert oder Datenbereich nicht erhoben wurde. `0` bedeutet eine erhobene Null. Eine leere Liste steht für einen geprüften Bereich ohne Zeilen im Zeitraum.
- Daten jeweils aus einem konsistenten Berichtsfenster übernehmen. Erfassungsgrenze und Zeitzone des Exportverfahrens intern zum Snapshot festhalten. Vergleichsfenster benötigen dieselbe Kanaldefinition, denselben Beobachtungskatalog und vergleichbare Erfassungsabdeckung.

## Kennzahlen und Herkunft

| Bereich | Felder und Bezugsgröße |
| --- | --- |
| Website | `trackedSessions` ist die Zahl erfasster Sitzungen im Zeitraum. `organicSessions` und `aiReferralSessions` sind Teilmengen. `acquisition` enthält überschneidungsfreie Sitzungen nach Kanal und normalisierter Herkunft. Erkennbare KI-Verweise hängen von den verfügbaren Referrer-Informationen und der Kanaldefinition ab. |
| Seiten und Ereignisse | `servicePageViews` und `machineParkViews` zählen Seitenaufrufe der zugeordneten Gruppen. `enquiryClicks` zählt Klicks, `uploadEvents` die erfolgreich übernommenen Upload-Ereignisse. `completedEnquiries` zählt bestätigte Formularabschlüsse. Ein vorbereiteter E-Mail-Entwurf oder Dateiauswahl im Browser ist eine frühere Stufe der Anfrage. |
| Website-Anfragequote | `sessionsWithCompletedEnquiry / trackedSessions`. Jede erfasste Sitzung mit mindestens einem bestätigten Formularabschluss zählt einmal. Beide Werte stammen aus derselben Erfassung. Bei einer fehlenden oder leeren Grundgesamtheit entfällt die Quote. |
| Suchmaschinen | `search` enthält `impressions` und `clicks` gemäß der jeweiligen Plattform. Jede Zeile benennt Plattform, Suchtyp und Segment, zum Beispiel Google Search Console, Web, DE und alle Seiten. Der Bericht weist die Werte je Zeile aus. |
| Generative Suche | `geo` erfasst freigegebene externe Stichproben je System, Methode und Segment. `observations` enthält auswertbare Beobachtungen. `mentions` und `links` enthalten Beobachtungen mit mindestens einer Erwähnung bzw. mit mindestens einem Link. Eine Beobachtung kann in beiden Maßzahlen vorkommen. |
| Vertrieb | `sales` enthält eingegangene, bewertete und qualifizierte Anfragen derselben Eingangskohorte. Die Quote lautet `qualifiedEnquiries / reviewedEnquiries`. Die Zahl eingegangener Anfragen zeigt die Größe der Kohorte, auch bei noch ausstehenden Bewertungen. |

Die getrennten Kennzahlen erlauben einen Blick auf Sichtbarkeit, Nachfrage und Qualifizierung. Eine Auswertung von Kampagnen oder Abschlusswahrscheinlichkeiten über mehrere Systeme benötigt zusätzlich eine definierte Kohorten- und Zuordnungsmethode.

## Anschluss an die Datenquellen

1. Website-Erfassung erst nach bestätigtem Datenschutz- und Messkonzept aktivieren. Vor Freigabe bleiben Ereigniskennzahlen auf `null`. Die aktuelle E-Mail-Anfrage bietet keine serverseitige Bestätigung für Upload oder erfolgreichen Versand.
2. Autorisierte Exporte aus Google Search Console und Bing Webmaster Tools je Berichtsfenster übernehmen. Plattform, Suchtyp und Segment in jeder Zeile erfassen.
3. GEO-Stichproben nach versioniertem Fragenkatalog durchführen. System, Methode, Sprache, Region und Zeitfenster festhalten. Die Auswertung zählt auswertbare Beobachtungen.
4. Vertrieb definiert nachvollziehbar, wann eine Anfrage qualifiziert ist. Je Eingangskohorte die drei aggregierten Zahlen aus dem Vertriebsprozess übernehmen.

Der Import erwartet ausschließlich aggregierte Werte und kurze Quellen- oder Segmentbezeichnungen. Kunden-, E-Mail-, Dateinamen, individuelle Sitzungskennungen, vollständige Referrer-URLs und Freitext zu Anfragen bleiben in den jeweiligen berechtigten Quellsystemen. Zugriff auf reale Berichte und Löschfristen intern festlegen.

[JSON-Beispiel](analytics-snapshot.example.json) · [Berichtsgenerator](../tools/build-growth-dashboard.js)
