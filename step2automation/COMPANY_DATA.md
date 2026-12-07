# Unternehmensdaten und Veröffentlichungsfreigaben

Stand 6. Dezember 2026. Diese Datei dokumentiert die Quellenlage für den Websitebetrieb und die redaktionelle Freigabe.

## step2automation

| Angabe | Befund | Quelle |
| --- | --- | --- |
| Markenname | Der Auftraggeber hat die bestehende Textwortmarke `step2automation` für die Veröffentlichung freigegeben. | [Projektkonfiguration](site.config.json), [Projektbeschreibung](README.md) |
| Bildmarke und Hausfarben | Der gewählte Erststart verwendet die Textwortmarke mit dem bestehenden Farb- und Schriftsystem. Ein Bildlogo kann nach eigener Freigabe im Modus `image` hinterlegt werden. | [Designsystem](DESIGN_SYSTEM.md), [Stilregeln](css/style.css) |
| Standort | Gewerbestraße 9, 26316 Varel, aus der Projektkonfiguration und den Kontaktangaben der Betreiberin. | [Projektkonfiguration](site.config.json), [step2part-Impressum](https://step2part.de/impressum/) |
| Betreiber und Rechtsform | Die step2part GmbH ist als Betreiberin bestätigt. | [Projektkonfiguration](site.config.json) |
| Vertretung, Register und steuerliche Angaben | Die Arbeitsfassung übernimmt Geschäftsführerin Melanie Maiolo, Amtsgericht Oldenburg (Oldenburg), HRB 221163, und USt-IdNr. DE369833166 aus den geprüften Betreiberangaben. Einschlägige weitere Pflichtangaben sind Teil der Textfreigabe. | [step2part-Impressum](https://step2part.de/impressum/), [Registerportal](https://www.handelsregister.de/rp_web/normalesuche/welcome.xhtml) |
| Öffentliche Domain und Kontakt | Der Erststart ist unter `https://step2automation.de` geplant. Projektanfragen gehen an `carsten@step2part.de`. Domainbereitstellung, DNS, TLS und Hostingkonfiguration stehen noch aus. | [Projektkonfiguration](site.config.json) |
| Impressum und Datenschutzerklärung | Inhalte und Freigaben hängen vom Betreiber, Hosting und tatsächlichen Anfrageprozess ab. | [Projektkonfiguration](site.config.json), [§ 5 DDG](https://www.gesetze-im-internet.de/ddg/__5.html), [DSGVO](https://eur-lex.europa.eu/eli/reg/2016/679/oj/deu) |

## Marken und digitale Angebote

| Name | Quellenlage | Fachlicher Bezug |
| --- | --- | --- |
| step2part GmbH | Bestätigte Betreiberin von step2automation mit Standort Gewerbestraße 9, 26316 Varel. | CNC-Fertigung und Teilefertigung. [Registerportal](https://www.handelsregister.de/rp_web/normalesuche/welcome.xhtml), [Unternehmensdaten](../step2part/docs/COMPANY_DATA.md) |
| step2elox | Die öffentlich erreichbare Seite im Aufbau nennt Gewerbestr. 9, 26316 Varel und `office@step2part.de`. Rechtsträger und operativer Zusammenhang mit step2automation bleiben offen. | Eloxal und Oberflächenveredelung als mögliche Ergänzung zu Fertigungsthemen. [Website](https://step2elox.de/), [Anbieterprofil für Eloxal](https://www.wlw.de/de/firma/step2elox-22276725/produkte/eloxal-35824058) |
| step2calc | Der Workspace enthält ein separates Projekt. Die Ausgangskonfiguration enthält keine freigegebene Ziel-URL. Die geprüften HTTPS-Adressen `step2calc.de` und `www.step2calc.de` lieferten bei der Zertifikatsprüfung einen Namensfehler. | Kalkulation und Wirtschaftlichkeit, sobald fachliche Verknüpfung und URL bestätigt sind. [Projektkonfiguration](../step2calc/site.config.json) |
| step2industries | Der Workspace-Ordner `step2industrie` konfiguriert die Marke als `STEP2 Industries`. Die Ausgangskonfiguration enthält keine freigegebene Ziel-URL. Die DNS-Abfragen auf `step2industrie.de` und `step2industries.de` ergaben keinen A-Eintrag. | Einordnung in gemeinsame Fertigungsthemen nach Bestätigung. [Projektkonfiguration](../step2industrie/site.config.json) |
| WERK-CORE | Die öffentliche HTTPS-Startseite war unter `www.werk-core.de` erreichbar. Sie beschreibt eine Industrieplattform für interne Aufgaben, Dokumente, Freigaben, Abteilungskommunikation und Angebotsvergleich. | Digitalisierung interner Fertigungsabläufe. Eine technische Integration oder gemeinsame rechtliche Trägerschaft mit step2automation ist nicht bestätigt. [Website](https://www.werk-core.de/) |

Die Feststellungen aus Website-Impressen beruhen auf der Eigenauskunft der jeweiligen Anbieter. In der Namenssuche des Registerportals gab es für `step2elox`, `step2calc` und `step2industries` keinen Treffer.

Im erzeugten Staging verlinkt der Footer auf step2part und step2elox. Der Unternehmensbereich verweist auf step2part im Zusammenhang mit CNC-Fertigung und WERK-CORE im Zusammenhang mit Betriebssoftware. Alle drei Ziele wurden per HTTPS-GET mit HTTP 200 bestätigt. [step2part](https://step2part.de/), [step2elox](https://step2elox.de/), [WERK-CORE](https://www.werk-core.de/)

## Leistungs- und Projektevidenz

- Der Projektauftrag liefert die fachlichen Themen für die Vorschau. Die Bestandswebsite beschreibt Robotik, Maschinenbeschickung und industrielle Integration als Positionierung. Für die Produktionsfreigabe sind Angebotsumfang, Einsatzregion und betriebliche Zuständigkeiten zu bestätigen.
- Die lokalen step2part-Seiten nennen KUKA KR210 Ultra, Siemens S7-1500, Beckhoff TwinCAT 3, OPC UA, EtherCAT, PROFINET und Industriekameras. Die Übernahme als step2automation-Referenz setzt die Zuordnung zur Marke und belegbare Projektstände voraus. [step2part Automatisierung](../step2part/automatisierung.html), [step2part Steuerungstechnik](../step2part/steuerungstechnik.html)
- Im benachbarten Workspace `G:/step2part` liegen interne Repositories zu RoboMan (`Roboman`, `RoboMan-CNC`, `RoboMan-KRL`). Die interne Prüfdokumentation führt den Engineering- und Integrationsstatus als `BLOCKED_MISSING_EVIDENCE`. Interne Komponentenlisten liefern Ansatzpunkte für die fachliche Redaktion. Die Freigabe zur Verwendung des Projektnamens, der Projektinhalte und der Medien auf step2automation wurde in den gesichteten Unterlagen nicht gefunden. Die Freigabeakte sollte die verantwortliche Stelle, den belegten Realisierungsstand je Funktion und die Rechte an jedem Medium enthalten.

## Prüfung vor der Produktionsfreigabe

- Angaben des Betreibers und Verantwortlichen abgleichen. Leicht erreichbares Impressum mit den im konkreten Fall einschlägigen Pflichtangaben bereitstellen. [§ 5 DDG](https://www.gesetze-im-internet.de/ddg/__5.html)
- Für den tatsächlichen Betrieb Zwecke, Rechtsgrundlagen, Empfänger, Speicherfristen, Auftragsverarbeitung, Rechte und technische Maßnahmen dokumentieren. Besonders relevant sind Hostingprotokolle, Anfrageformular, Anhänge und die Weitergabe an das zuständige Team. [DSGVO, insbesondere Art. 5, 6, 13, 28 und 32](https://eur-lex.europa.eu/eli/reg/2016/679/oj/deu)
- Endgerätezugriffe durch optionale Analyse oder externe Einbettungen vor Aktivierung bewerten. § 25 TDDDG sieht einen Einwilligungsvorbehalt und eng bestimmte Ausnahmen vor. [§ 25 TDDDG](https://www.gesetze-im-internet.de/ttdsg/__25.html)
- Die vorgeschlagene B2B-Anfrage für Industrieprojekte ist nach dem derzeitigen Funktionsumfang voraussichtlich kein Dienst im Hinblick auf einen Verbrauchervertrag im Sinne von § 2 Nr. 26 BFSG. Die tatsächliche Ausrichtung und mögliche zusätzliche Angebote bei Freigabe prüfen. WCAG 2.2 AA ist das projektseitige Ziel. [BFSG § 2](https://www.gesetze-im-internet.de/bfsg/__2.html), [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- Bei journalistisch-redaktionell gestalteten Angeboten zusätzlich die Anwendbarkeit von § 18 Abs. 2 MStV für den Wissensbereich prüfen. [Medienstaatsvertrag, § 18](https://www.gesetze-bayern.de/Content/Document/MStV-18)
