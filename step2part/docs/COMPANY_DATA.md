# Unternehmensdaten und Veröffentlichungsfreigaben

Nachprüfung vom 28. Dezember 2026. Die Angaben zum früheren Auftritt vom 7. Dezember bleiben als Historie erhalten. Maßgeblich sind [Projektkonfiguration](../site.config.json) und [Netlify-Übersicht](../../NETLIFY_PROJECTS.md) mit https://www.step2part.de/ als Hauptdomain. Die [Medienliste](maschinenpark-foto-shotlist.md) dokumentiert die vier eingesetzten Motive aus der lokal bereitgestellten Profilserie, darunter der neue Fadal-Einstieg. Das bisherige Symbolfoto und die Bauartillustrationen werden in den HTML-Seiten nicht mehr verwendet. Die bestehenden Asset-URLs bleiben erhalten.

## Historischer Stand vom 7. Dezember 2026

## Identität und Kontakt

`site.config.json` enthält die Unternehmensstammdaten. Der Auftraggeber hat sie am 7. Dezember 2026 zur Veröffentlichung bestätigt.

| Datenpunkt | Abgleich | Veröffentlichungsstatus |
| --- | --- | --- |
| Name und Rechtsform | step2part GmbH | Live-Impressum und Repository stimmen überein. |
| Ort | 26316 Varel, Deutschland | Live-Impressum und Repository stimmen überein. |
| Straße | Gewerbestraße 9, 26316 Varel. Vom Auftraggeber am 6. Dezember 2026 bestätigt. | In den lokalen DE/EN-Seiten und im Organisationsschema übernommen. |
| Telefon | Hauptnummer 04451 973 18 10, vom Auftraggeber am 6. Dezember 2026 bestätigt. Ältere öffentliche Einträge führen 04451 91845-200. | In den lokalen DE/EN-Seiten und im Organisationsschema übernommen. |
| E-Mail | office@step2part.de | Live-Impressum und Repository stimmen überein. |
| Geschäftsführung | Melanie Maiolo | Live-Impressum und Repository stimmen überein. |
| Register | AG Oldenburg, HRB 221163 | Live-Impressum und Repository stimmen überein. |
| USt-IdNr. | DE369833166 | Live-Impressum und Repository stimmen überein. |
| Domain | https://step2part.de | Öffentliche Website und kanonische Projektbasis. Weiterleitung von www bei der Produktion prüfen. |

[Live-Startseite](https://step2part.de/) · [Live-Impressum](https://step2part.de/impressum/) · [Projektkonfiguration](../site.config.json)

Die Vorschau speist Kontakt, Standort, Impressum, Datenschutzentwurf, Footer und strukturierte Daten aus der Projektkonfiguration. Techpilot nennt im aktuellen Profil dieselbe Anschrift und liefert einen Kartenpunkt. Vor Auszeichnung eines Betriebseingangs als Koordinate bleibt der genaue Punkt zu prüfen. [Techpilot-Profil](https://www.techpilot.com/en/profiles/step2part-gmbh)

## Marken, Produkte und Profile

| Bezeichnung | Belegter Kontext | Veröffentlichung |
| --- | --- | --- |
| step2part GmbH | Offizieller Unternehmensname aus dem Impressum. | Einheitlicher Absender für Unternehmensseiten und Anfragen. |
| step2calc | Im Projekt als eigene Kalkulationssoftware beschrieben. | Produktname verwenden. Leistungsumfang, Schnittstelle und Produktivstatus vor konkreten Aussagen bestätigen. |
| step2elox | Eigene öffentlich erreichbare Domain und Partnerhinweis der Live-Seite. | Domainlink belegt. Rechtsform, Eigentumsverhältnis und aktueller Leistungsumfang intern klären. |
| step2automation, step2industries | Namen der im Projekt vorgesehenen Unternehmensstruktur. | Gesellschaftsstatus, Betreiber, Domains und Veröffentlichungsfreigabe intern erfassen. |
| step2offer | Historischer Name im Repository. | Aktuelle Produktbeziehung und Schnittstelle vor einer Integration prüfen. |
| Externe Unternehmensprofile | Das aktuelle Techpilot-Profil enthält Name, richtige Anschrift und die offizielle Domain. Die Live-Website verlinkt das Instagram-Profil. | Beide Profile sind auf der Standortseite und in `sameAs` eingetragen. Google, LinkedIn und WLW bleiben zur Verifizierung offen. |

[Live-Startseite und Partnerhinweise](https://step2part.de/) · [step2elox](https://step2elox.de/)

## Pflege und Nachweise

- Maschinenbestand und Quellenstatus werden separat in `data/machines.json` gepflegt. [Maschinendaten](MACHINE_DATA.md)
- Für Werkstoff-, Branchen- und Leistungsangaben prüft die technische Redaktion jede konkrete Aussage. Belege für Toleranzen, Liefermengen, branchenspezifische Zulassungen und Zertifikate gehören in den internen Datenbestand.
- Partnerlogos aus der alten Website belegen die Darstellung auf dieser Website. Medienrechte, aktuelle Partnerbeziehung, Kundenzuordnung und Nennung einzelner Projekte sind je Verwendung freizugeben.
- Bis zum Bildwechsel im Themenbranch war das Fräsbild auf beiden Startseiten ein Symbolfoto von Daniel Smyth. Die drei lokalen WebP-Größen zeigen einen CNC-Fräser am eingespannten Metallwerkstück. [Foto auf Pexels](https://www.pexels.com/photo/close-up-photo-of-metal-tool-10406128/) · [Pexels-Lizenz](https://www.pexels.com/license/)
- Die drei WebP-Motive in `assets/machine-types/` wurden mit ImageGen als Bauartillustrationen für die Maschinenkacheln erstellt. Die Bildvorgaben zeigen ein Fräszentrum mit vertikaler Spindel, ein Drehzentrum mit horizontalem Futter und einen Gelenkarmroboter, jeweils markenneutral in Dreiviertelansicht vor hellgrauem Hintergrund. Die frühere Zuordnung nach Verfahren entfällt im Themenbranch. Fotos konkreter Bestandsmaschinen werden separat im jeweiligen Maschinendatensatz gepflegt.
- `assets/brand/` enthält das vorhandene Logo und Favicon. Originale Produktionsbilder brauchen erfasste Nutzungsrechte, Motivzuordnung und Alt-Texte in beiden Sprachen. Die generische Grafik `assets/hero-machining.png` besitzt im Repository keinen Beleg als Betriebsaufnahme.
- Der Auftraggeber hat die Veröffentlichung der statischen Website auf einer Netlify-Projektadresse beauftragt. Die vier Freigabewerte dokumentieren die betriebliche Freigabe dieser Fassung. Betriebskontakt ist Carsten Glaesener. Für Vertragsanfragen beschreibt die Website den individuellen Angebotsprozess. Die Datenschutzerklärung beschreibt die statische Netlify-Auslieferung und den E-Mail-Entwurf. [Netlify-Datenverarbeitungsbedingungen](https://www.netlify.com/pdf/netlify-dpa.pdf)
- Die statische Pflege über Git bewahrt den Änderungsnachweis. Für Wissensartikel ist ein lokaler Editor verfügbar. Ein zentrales CMS mit Rollen, Freigaben, Medienrechten und Vorschau bleibt offen.
