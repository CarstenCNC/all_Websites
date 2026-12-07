# Änderungen am Monorepo

## 7. Dezember 2026

- step2automation für den eigenständigen Netlify-Produktionsbetrieb mit freigegebenem Schriftzug, zweisprachigem Impressum, Datenschutzhinweisen und Projektanfragen per E-Mail eingerichtet.
- Für den Start auf der Netlify-Adresse bleibt die Indexierung bis zur Anbindung der Unternehmensdomain gesperrt. Der Produktionsbuild behält dabei die Rechtstexte, Navigation und Sicherheitsheader bei.

## Unveröffentlicht

- Sieben öffentliche Websites erhalten separate Netlify-Konfigurationen mit individuellen Produktions- und Vorschau-Builds.
- Die Root-Skripte stellen einzelne Builds, eine aggregierte Prüfung und Git-basierte Netlify-Änderungserkennung bereit.
- Die statischen Publish-Pakete übernehmen projektbezogene Weiterleitungen, Sicherheits- und Cache-Header sowie Indexierungsregeln.
- Einrichtung, lokale Prüfungen, Freigaben und ALL-INKL-DNS-Zustand sind zentral dokumentiert.
