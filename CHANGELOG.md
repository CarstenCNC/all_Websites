# Änderungen am Monorepo

## 7. Dezember 2026

- step2elox als achtes unabhängiges Website-Projekt ergänzt. Die drei öffentlichen Seiten des bestehenden WordPress-Auftritts und ihre englischen Fassungen werden statisch gebaut. Das Netlify-Paket hält die Indexierung bis zur gesonderten Domainumschaltung gesperrt.

- STEP2 Calc, STEP2 Industries, WERK-CORE, WERK-AI Player und WERK-AI Studio erhalten deutsche und englische Betreiber- und Datenschutzhinweise für ihre öffentlichen Netlify-Auftritte. Projektanfragen gehen an Carsten Glaesener. Softwareanwendungen und Upload-Dienste werden separat betrieben.
- Der Netlify-Build von step2part hält die Verzeichnisse für den deutschen und englischen Maschinenpark frei von kollidierenden HTML-Aliasdateien.

- step2automation für den eigenständigen Netlify-Produktionsbetrieb mit freigegebenem Schriftzug, zweisprachigem Impressum, Datenschutzhinweisen und Projektanfragen per E-Mail eingerichtet.
- Für den Start auf der Netlify-Adresse bleibt die Indexierung bis zur Anbindung der Unternehmensdomain gesperrt. Der Produktionsbuild behält dabei die Rechtstexte, Navigation und Sicherheitsheader bei.

## Unveröffentlicht

- Sieben öffentliche Websites erhalten separate Netlify-Konfigurationen mit individuellen Produktions- und Vorschau-Builds.
- Die Root-Skripte stellen einzelne Builds, eine aggregierte Prüfung und Git-basierte Netlify-Änderungserkennung bereit.
- Die statischen Publish-Pakete übernehmen projektbezogene Weiterleitungen, Sicherheits- und Cache-Header sowie Indexierungsregeln.
- Einrichtung, lokale Prüfungen, Freigaben und ALL-INKL-DNS-Zustand sind zentral dokumentiert.
