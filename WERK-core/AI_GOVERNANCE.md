# KI-Governance und Datenschutzprüfung

Stand 6. Dezember 2026. Die belegten Kontrollen beziehen sich auf überprüfte Pfade der WERK-CORE-Anwendung. Die Veröffentlichung eines Einsatzfalls setzt die fachliche Einordnung des konkreten Zwecks, Anbieterzugangs und Datenflusses voraus. Referenzpfade in diesem Dokument beziehen sich auf `G:\Werk-Core`.

## Technische Kontrollen

| Kontrolle | Nachgewiesener Umfang | Betrieblicher Prüfschritt |
| --- | --- | --- |
| Mandanten und Benutzer | Server prüft aktives Konto, Firma, eintragsbezogene Berechtigung und Abteilungsrechte. `Admin` und `Member` bilden die primären menschlichen Rollen. Separate Herstelleridentitäten und Datenbank. Die Firmenregel kann TOTP mit einmaligen Wiederherstellungscodes für definierte Konten erzwingen. | Auf dem Zielsystem Zugriff mit zwei getrennten Firmen, entzogenem Mitglied und Stellvertretung testen. MFA-Regel der konkreten Installation erfassen. |
| Daten- und Modellzugriff | Wissenssuche bindet Mandant, Bereich und Ursprungsquelle. Modellprofile und Datenübertragungsrichtlinie können Ziele nach Zweck unterscheiden, etwa Inferenz und Embeddings. | Ziel, Modell, Datenklassen, Zuweisung und zulässige Speicherorte vor der Aktivierung festhalten. Quellenentzug und Kontextumfang im Testfall prüfen. |
| API, Geheimnisse und Verschlüsselung | Serverseitige Sitzungen, Cookie-Schutz, CSRF, HTTPS, Anmeldungslimits und gezielte Audit-Einträge. Connector-Zugangsdaten werden im Anwendungsspeicher authentifiziert verschlüsselt, Sicherungen können verschlüsselt werden. | TLS, Berechtigungen, Geheimniswechsel, Egress und Sicherung nach der konkreten Betriebsarchitektur nachweisen. Verschlüsselung einzelner Zugangsdaten belegt keine pauschale Vollverschlüsselung aller Fachdaten. |
| Freigaben und Aktionsgrenzen | Runtime und Integration prüfen Auftrag, Rolle, Lizenz, Ziel und konkrete Entscheidung. Kritische Graphknoten können an eine gebundene menschliche Freigabe gekoppelt sein. Ein beschränkter Regelweg kann geprüfte Informationen an die hinterlegte interne Geschäftsleitung versenden. | Je Prozess lesen, entwerfen, intern melden und extern ausführen separat betrachten. Bestellungen, Buchungen und Drittkommunikation nur über ihren freigegebenen Pfad aktivieren. |
| Audit und Wiederanlauf | Fachvorgänge können Version, Status, Benutzerentscheidung und Ergebnisse erfassen. Temporal und MongoDB halten unterschiedliche Teile des Laufkontexts. | Ablehnung, nachträglichen Rechteentzug, unklaren Connectorzustand, Wiederanlauf und Restore des gesamten Pfads anwendernah prüfen. |
| Aufbewahrung und Löschung | Getrennte Restore- und Archivprüfungen, lokale HR-Prüfungen mit Fristen/Löschsperren sowie revisionsgebundene Datensätze sind dokumentiert. | Verzeichnis je Datenklasse, Datenablage, Audit, Sicherung und Gegenstelle erstellen. Reale Fristen und Löschung nach Rücksicherung im Zielkontext prüfen. |

Quellcode und Dokumentation im Anwendungsklon umfassen `docs/security/security-architecture.md`, `services/api/app/services/model_data_policy.py`, `memory.py`, `integration_gateway.py`, `services/api/app/runtime/README.md` sowie die Tests zu MFA, Mandantenisolation, Modellübertragung, Lizenz und HR-Aufbewahrung.

## Risikobehandlung je Workflow

- Eingehende E-Mails, Dokumente, Webseiten und Toolausgaben sind fachliche Eingaben. Behandle darin enthaltene Anweisungen als Inhalt. In der Abnahme prüft ein synthetischer manipulierter Beleg, ob daraus eine unerlaubte Datenübertragung oder Aktion folgt.
- Gib im Modellkontext nur die benötigten Informationen und freigegebenen Quellen frei. Schränke den erlaubten Datenumfang bei externer Inferenz und Embeddings jeweils ein. Lege für sensible Fälle fest, welcher Teil menschengeführt bleibt.
- Prüfe fachliche Ergebnisse mit Quelle und Revision. Ein prüfender Mensch muss den Entwurf ändern, zurückweisen und bei fehlender Grundlage stoppen können. Für sicherheitskritische, finanzielle, rechtliche und personalbezogene Entscheidungen bleibt der Mensch verantwortlich.
- Verwende konfigurierte Integrationen und gebundene Ziele. Plane Wiederholungen und externe Sonderfälle in den Test ein. Prüfe bei unklarem Versandzustand erst den Nachweis in der Gegenstelle.

## Rechtliche Prüfung nach Zweck

| Regelwerk | Prüfung für Website bzw. Anwendung |
| --- | --- |
| DSGVO | Kontaktaufnahme, technische Protokolle und Anwendungsbetrieb können personenbezogene Daten betreffen. Art. 5, 6 und 13 bestimmen unter anderem Zweckbindung, Rechtsgrundlage und Information. Je nach Rolle und Einsatz sind Auftragsverarbeitung (Art. 28), Sicherheitsmaßnahmen (Art. 32), Drittlandtransfers (Kapitel V), Folgeabschätzung (Art. 35) und automatisierte Entscheidungen mit erheblichen Folgen (Art. 22) konkret zu prüfen. [DSGVO im EU-Amtsblatt](https://eur-lex.europa.eu/eli/reg/2016/679/oj/deu/pdf) |
| EU AI Act | Die öffentlichen, deterministischen Website-Demos senden keine Eingaben an ein Modell. Für echte Interaktionen, erzeugte Inhalte und den vorgesehenen Einsatz sind insbesondere KI-Kompetenz, Transparenz, Verbote und mögliche Hochrisiko-Einordnung anhand des aktuellen Regelwerks zu prüfen. Annex III erfasst unter anderem bestimmte Zwecke in Beschäftigung und Personalmanagement. Die zugehörigen Hochrisikoregeln beginnen nach geänderter Fassung am 2. Dezember 2027. Transparenzpflichten nach Art. 50 haben eigene Übergänge. [Konsolidierte KI-Verordnung](https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27/deu/pdf) · [Umsetzungsübersicht der EU-Kommission](https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force) |
| DDG | Die geschäftliche Website benötigt die Betreiberangaben nach § 5. Vor Freigabe die konkrete Rechtsperson, ladungsfähige Anschrift, Kontaktwege, Vertretung und je nach Betreiber Register- und Steuerangaben abgleichen. [§ 5 DDG](https://www.gesetze-im-internet.de/ddg/BJNR0950B0024.html) |
| TDDDG | § 25 betrifft Speichern und Auslesen auf Endgeräten. Vor Aktivierung von Analyse, Drittinhalten oder einwilligungsrelevanter Speicherung ist die konkrete technische Messung und Rechtsgrundlage zu prüfen. [§ 25 TDDDG](https://www.gesetze-im-internet.de/ttdsg/__25.html) |

Die öffentliche Website verwendet belegte Aussagen zu Freigaben und Zugriffsschutz. Rechtskonformität, geprüfte Zertifizierungen, garantierte Datenregionen und ein Vertriebsangebot für On-Premises erfordern eigene schriftliche Nachweise. Für den Betriebsstart sind Anbieter- und Empfängerinformationen, Protokollfristen, Verantwortlichkeiten und gegebenenfalls Auftragsverarbeitungsverträge zu bestätigen.
