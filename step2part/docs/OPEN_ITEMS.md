# Offene Punkte und Freigaben

## Nachprüfung vom 28. Dezember 2026

Der bisherige WordPress- und Staging-Plan beschreibt einen älteren Stand. Für die Abnahme gelten die [Netlify-Veröffentlichungsschritte](../../STEP2_WEBSITE_RELEASE_GATES.md). DNS und alte Staging-Hosts bleiben separate Betriebsfragen.

- Die Redaktion hat drei Einzelansichten und eine gemeinsame Robotikaufnahme aus der lokal dokumentierten Medienfreigabe übernommen. Zwölf Einzelpositionen, eine Hallenaufnahme und die Nutzung außerhalb von step2part benötigen eigene Belege. [Fotoliste](maschinenpark-foto-shotlist.md)
- Die Fertigungsleitung muss den [Bestandsabgleich](MACHINE_DATA.md) über alle 19 IDs abschließen und technische Ist-Werte, darunter Werkstoffe und Verfahrwege, mit separater Webfreigabe belegen.
- Produktzugang, Online-Dateiannahme, Suchkonten und Messdaten sind weiterhin separat zu behandeln.

## Archiv vom 6. Dezember 2026

Der Auftraggeber hat **Gewerbestraße 9, 26316 Varel**, **04451 973 18 10** und den Staging-Host **staging.step2part.de** bestätigt. Die produktive WordPress-Website und externe Plattformen sind separat zu pflegen.

## Für die Staging-Abnahme

| Benötigt | Konkrete Angabe oder Freigabe |
|---|---|
| Zielserver und TLS | `staging.step2part.de` löst bereits per DNS auf. Der HTTPS-Abruf erhält momentan ein Zertifikat für `*.kasserver.com` statt für die Staging-Domain. Benötigt werden Hostingzugang oder zuständige Person für ein separates Staging-Verzeichnis, passendes TLS-Zertifikat und den Zugriffsschutz. |
| Zugang für die Abnahme | Freigabe für die Bereitstellung auf diesem Staging-Ziel, Liste der zugelassenen Prüfer und gewünschter Zugangsschutz. Zugangsdaten über den vorgesehenen Secret-Kanal übergeben. |
| Testumfang | Freigabe für die abnahmefähige Variante mit E-Mail-Entwurf und deaktivierter Dateiannahme. Für den Formularcheck einen internen Testempfänger benennen, falls ein tatsächlicher Versand geprüft werden soll. |

Die lokale Paketvorbereitung ist von diesen Freigaben unabhängig. [Deployment](DEPLOYMENT.md)

## Vor der Veröffentlichung

| Benötigt | Konkrete Angabe oder Freigabe |
|---|---|
| Geschäftsdaten | Unternehmensdaten einschließlich Geschäftsführung, Register und USt-IdNr. am 7. Dezember 2026 durch den Auftraggeber bestätigt. |
| Datenschutz | Die deutsche und englische Fassung beschreiben die statische Auslieferung über Netlify, E-Mail-Anfragen und Betroffenenrechte. Bei Änderungen des Hostingvertrags, der Datenverarbeitung oder der Datenschutzkontakte die Angaben anpassen. |
| B2B-AGB | Die Seiten `/agb.html` und `/en/agb.html` enthalten die jeweiligen AGB und den PDF-Download. Vor der Veröffentlichung HTML und PDF mit der für Angebote vorgesehenen Fassung abgleichen. |
| Migration | Benennung des Hosts und des Betreibers für Produktionsfreigabe, vollständige WordPress- und Datenbanksicherung, Rückfallprüfung sowie vorhandene Weiterleitungen und Auswertung relevanter alter URLs. |
| Schrittweite für weitere Firmenauftritte | Quelle oder verwalteter Systemzugang für den eigenständigen step2elox-Auftritt, falls seine Schreibweise im selben Durchgang vereinheitlicht werden soll. Die Website nennt bereits die richtige Anschrift in Kurzform. Gesellschaftsstatus und Anbieterangaben der einzelnen Marken separat bestätigen. |

## Für spätere Ausbauschritte

| Bereich | Konkreter nächster Nachweis |
|---|---|
| Maschinen und Inhalte | Freigegebene Ist-Konfigurationen je Maschine, Nachweis zum Status der vier vorläufigen Maschinenpositionen, Originalaufnahmen mit Rechten und freigegebene Referenzbeispiele. Materialien, Oberflächen, Simultanbearbeitung, Branchenqualifikationen und die zwölf Entwürfe fachlich abzeichnen lassen. |
| step2calc / step2offer | Integrationsverantwortlichen, isoliertes Testmandat, passenden API-Vertrag und Service-Identität bestimmen. Das vorhandene step2calc-Beta-Setup nicht als Testbereich für Website-Dateien verwenden. |
| Online-Dateiannahme | Freigabe für den konkreten Datentransfer, privaten Speicher, laufenden Schadsoftwarescanner, Datenlöschfrist, Datensicherung, Störungsmeldung und zuständiges Anfrage-Team. |
| Unternehmensprofile und Suche | Offizielle URLs für Google, LinkedIn und WLW sowie den richtigen Betriebseingang auf der Karte bestätigen. Techpilot und Instagram sind geprüft. Zuständige Search-Console- und Bing-Webmaster-Konten beziehungsweise anonymisierte URL- und Leistungsdaten für die Migration bereitstellen. Externe Verzeichnisse mit Altangaben beim jeweiligen Anbieter aktualisieren. |
| Analytics und CMS | Freigegebene Datenquellen für Aggregatbericht und Definition einer qualifizierten Anfrage bereitstellen. Für künftiges CMS Rollen für Redaktion, fachliche Prüfung, Medienfreigabe und Veröffentlichung benennen. |

[Unternehmensdaten](COMPANY_DATA.md) · [Technische Freigaben](TECHNICAL_RELEASE_EVIDENCE.md) · [Kalkulationsintegration](CALCULATION_INTEGRATION.md) · [Sicherheitsbericht](SECURITY_REPORT.md) · [Inhaltsplan](CONTENT_PLAN.md)
