# STEP2PART Digital Growth Platform

## Ziel und Ausgangspunkt

Die Plattform verbindet CNC-Fertigung in Varel mit digitaler Bauteilanfrage, transparentem Maschinenbestand und technischem Einkaufwissen. Der Relaunch baut auf der vorhandenen zweisprachigen statischen Website auf. Das System benötigt für öffentliche Inhalte weder eine Datenbank noch serverseitige Renderprozesse.

| Bereich | Ist | Soll |
|---|---|---|
| Öffentlichkeit | WordPress am Apex-Host, englische Startseite liefert 404 | Eigenständige statische DE/EN-Ausgabe mit abgestimmter URL-Migration |
| Vertrieb | Mailbasierte Kontaktaufnahme und keine bestätigte öffentliche Kalkulations-API | Strukturierte Teileanfrage, später freigegebene Dateiannahme und Kalkulationsintegration |
| Fertigungsdaten | 15 bestätigte Bestandspositionen, begrenzte Konfigurationsdaten | Filterbare HTML-Bestandsübersicht und Freigabe je technischem Merkmal |
| Inhalte | Bilingualer Katalog und bestehende Maschinenpark-Seiten | Eigenständige Übersichten zu Leistungen, Technologien, Branchen und Wissen |
| Unternehmensidentität | Abweichende öffentliche und im Repository hinterlegte Kontaktdaten | Fachlich bestätigter Stammdatensatz für Website, Impressum und strukturierte Daten |
| Betrieb | Lokaler Build und nginx-Releasevorlage | Wiederholbare Tests, Staging, Rollback und kontrollierter Betreiberwechsel |

## Gestaltung

Inter für Lesetext und IBM Plex Mono für technische Beschriftungen. Weiß (#FFFFFF), heller Bestandshintergrund (#F5F6F3), Anthrazit (#151A16), Markengrün (#96DD55) und dunkles Linkgrün (#315E1C) aus dem vorhandenen Farbsystem. Der Einstieg ordnet H1, Leistungsversprechen und zwei Aktionen links an. Die technische Werkstückillustration rechts stellt den Bezug zu STEP und CAM her. Auf kleinen Displays führt der Text den Einstieg ohne Bildüberlagerung. Die Illustration wird als solche kenntlich gemacht. Originalfotografie wird nach Motiv- und Rechtefreigabe ergänzt.

## Reihenfolge

1. Repository und Live-URLs prüfen, vorhandenen Projektstand sichern.
2. Zweisprachigen Einstieg, Informationsarchitektur und Datenpflege ausbauen.
3. Kalkulation und Anfrage auf den tatsächlich verfügbaren Funktionsumfang abstimmen.
4. Lokale Release- und Browserabnahme durchführen, externe Freigaben dokumentieren.
5. Staging, Live-Migration und Erfolgsmessung nach Betreiberfreigabe durchführen.

Anforderungen und Prüfstatus stehen in [PROJECT_STATUS.md](PROJECT_STATUS.md). Fachliche und operative Freigaben stehen in [OPEN_ITEMS.md](OPEN_ITEMS.md).
