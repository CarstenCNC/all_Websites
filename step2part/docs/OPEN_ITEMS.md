# Offene Punkte und Freigaben

Stand 6. Dezember 2026. Der Auftraggeber hat **Gewerbestraße 9, 26316 Varel**, **04451 973 18 10** und den Staging-Host **staging.step2part.de** bestätigt. Die produktive WordPress-Website und externe Plattformen sind separat zu pflegen.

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
| Geschäftsdaten | Anschrift und Hauptnummer sind bestätigt. Ausstehend ist die Freigabe der restlichen Impressumsdaten einschließlich Geschäftsführung, Register und USt-IdNr. |
| Datenschutz | Freigegebener Text in DE und EN. Für die fachliche Erstellung oder Prüfung werden Hostinganbieter und Ort, Beteiligte für Hosting/CDN/E-Mail, Umfang und Fristen der Server-Logs, Aufbewahrung der Anfrage-E-Mails und ggf. Datenschutzkontakt benötigt. Der Staging-Entwurf beschreibt bereits den tatsächlichen Standardbetrieb der Vorschau. [Art. 13 DSGVO](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX%3A32016R0679) |
| AGB | Freigegebene B2B-AGB in DE und EN oder Entscheidung, ob eine AGB-Seite beim Relaunch angeboten wird. Die Dateien im Bestand sind Entwürfe. |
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
