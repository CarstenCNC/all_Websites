# Technische Prüfung der Kalkulationsanbindung

Stand 6. Dezember 2026. Geprüft wurden der derzeitige step2part-Anfragedienst, der lokale step2calc-Anwendungscheckout und die Dokumentation der lokalen step2offer-API. Die Prüfung war lesend. Der geschützte Website-Stagingstand verwendet die bestehende E-Mail-Anfrage. Eine Kalkulationsintegration ist für diese Staging-Abnahme nicht erforderlich.

## Vorhandene Schnittstellen

| System | Belegter Ablauf | Ausstehende Entscheidung |
| --- | --- | --- |
| step2part | Der optionale Dienst prüft Mehrteileanfragen, inspiziert Dateitypen, scannt Dateien vor Annahme und speichert eine `request.json` mit Referenz, Eingangs- und Ablaufzeit, Kontakt, Positionen, Anhangsliste und SHA-256 im privaten Speicher. | Betreiber und Vertrieb bestimmen, welche Datensätze an welches System übergeben werden dürfen. [Anfragedienst](../services/inquiry/README.md) |
| step2calc SaaS | Revision `876a007b` enthält sitzungs- und mandantengebundene Produktschnittstellen. `POST /api/inquiries` legt eine Anfrage mit serverseitig vergebener ID an. `POST /api/inquiries/:id/models` legt Positionen zu einer vorhandenen Anfrage an. Dateiabläufe verwenden `POST /api/files/upload-intents` und `POST /api/files/:fileId/finalize` mit Berechtigungsprüfung, zugeordnetem Bezug und SHA-256. Der Browserablauf im Anwendungstest bestätigt das Anlegen der Anfrage und die Zuordnung eines STEP-Uploads. | Produktbetreiber muss einen unterstützen Weg für eine Website-Übergabe festlegen. Produktinterne Benutzeraktionen sind an Sitzungen und Rollen gebunden. Ein separater, versionierter Vertrag für externe Anfragen samt Dienstidentität und Wiederholschutz lag in den geprüften Unterlagen nicht vor. |
| step2calc Kalkulation | Die native Planung erwartet unter anderem eine bereits vorliegende Geometrie, Rohteil, Werkstoff- und Maschinenbezug, Zugänglichkeitsbewertung sowie Planungs- und Kalkulationsrechte. Die vorhandenen Abnahmeunterlagen führen diesen Workflow als lokal geprüften Release Candidate. | Die Betriebsdaten, Freigabeschritte und Angebotsentscheidung bleiben bei den hierfür berechtigten Mitarbeitenden. |
| step2offer | `G:/step2part/step2offer/local-app/api/README.md` dokumentiert lokale Routen für Authentifizierung, Benutzer, Dateiablage und Status. | Ein für step2part freigegebener Vorgangs- oder Kalkulationsimport ließ sich aus der lokalen API-Dokumentation nicht bestätigen. |

Interne Prüfquellen sind `G:/step2calc/mono.repo/apps/step2calc-api/src/app/saas/app.ts`, `production-workflow-routes.ts`, `file-routes.ts`, `native-automation.ts`, der Browsertest `mono.repo/saas-e2e/native-step-price-automatic-scenario.cjs` und `STEP2CALC_NATIVE_FINAL_PRODUCTION_ACCEPTANCE.md`. Der Abnahmebericht weist für App und Beta einen gemeinsamen Produktivdatenraum aus. Für Schreibtests wird ein separat isoliertes Produkt-Staging mit eigenem Mandanten, Speicher und Testdaten benötigt.

## Abzustimmende Zuordnung

| Heute im Anfragespeicher | Zielentscheidung für die Übergabe |
| --- | --- |
| `requestId` und Fingerprint | Eine stabile Zuordnung zur numerischen Produktanfrage festlegen. Wiederholungen und die Wiederaufnahme nach einem Timeout dürfen keine Dublette erzeugen. Der Browser erhält weiterhin die Eingangsreferenz von step2part. |
| Name, Firma, E-Mail, optional Telefon, Beschreibung und Lieferwunsch | Vertrieb legt fest, welche Felder übernommen werden und ob Personen und Unternehmen manuell zugeordnet werden. Die lokale Webreferenz bleibt für Rückfragen erhalten. |
| Positionen mit Bezeichnung, Menge, Werkstoffgruppe, Oberfläche und Toleranzhinweis | Menge und Beschreibung sind vorhanden. Werkstoffgruppe, Maschinenwunsch und Oberfläche benötigen eine fachliche Zuordnung zu den Stammdaten des Zielmandanten. Fehlende Angaben führen zur Bearbeitung im Team. |
| Je Position optional STEP-Modell und PDF-Zeichnung mit neutralem Dateinamen und SHA-256 | STEP der Position zuordnen und PDF separat als Zeichnung klassifizieren. Zugriffs- und Dateifreigabe sowie erlaubte Formate und Größen im Ziel verifizieren. |
| `receivedAt` und `expiresAt` | Betreiber bestätigt, wann ein Vorgang nach Übergabe als übernommen gilt und wann Original, Produktkopie oder Backup gelöscht werden. Die Frist im Eingangsspeicher löscht keine Zielkopien. |

Eine spätere serverseitige Übergabe soll erst nach erfolgreicher privater Annahme und fachlicher Zuweisung erfolgen. Der Datenfluss beginnt bei der bestehenden Warteschlange und endet zunächst bei einer im Produkt zur Prüfung vorgelegten Anfrage. Ein automatisches Kaufangebot gehört nicht zu diesem Eingangsschritt. Die Betriebsverantwortlichen entscheiden, ob sie den Vorgang zuerst manuell im Produkt übernehmen oder einen Dienstzugang für kontrollierte Übergaben bereitstellen.

## Kleinste nötige Freigabe für eine Integration

1. **Produktbetreiber:** step2calc oder step2offer als Ziel auswählen. Isolierte Staging-Origin, freigegebene API-Version, Mandant und unterstützte Authentifizierung benennen. Eine Dienstidentität nur über den vorgesehenen Secret-Kanal bereitstellen.
2. **Vertrieb und Fertigung:** manuelle oder automatisierte Übernahme festlegen. Produktrollen, Zuordnung von Firma und Position, Stammdatenregeln sowie fachlichen Abnahmeschritt benennen.
3. **IT und Datenschutz:** erlaubte Felder und Dateitypen, Zielsystem und Speicherort, Zugriffsrechte, Reaktionsweg, Fristen und Löschung von Quell- und Zielkopien bestätigen.
4. **Technische Abnahme:** mit synthetischen Testdaten eine Anfrage mit zwei Positionen prüfen. Fälle für bereits übernommene Referenz, abgelehnte Datei, abgelaufenen Zugang, Teilerfolg mit Wiederanlauf, Löschung sowie Mandantentrennung durchspielen.
