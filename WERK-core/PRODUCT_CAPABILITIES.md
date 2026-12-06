# Produktumfang und Nachweise

Stand 6. Dezember 2026. Untersucht wurden der Anwendungsklon unter `G:\Werk-Core`, die dokumentierten Firmenabnahmen, Implementierungen und Tests sowie die öffentlichen URLs von Website und Anwendung. Die Anwendung meldet öffentlich Version 0.4.10, Installation 26. Der geprüfte lokale Git-Stand (`6eac24b`) enthielt laufende Änderungen. Die entfernte `main`-Spitze (`75aa3be`) sowie der sichtbare Versionsstand belegen für sich keine einzelnen Funktionen. [Öffentliche Versionsanzeige](https://www.app.werk-core.de/app-version.json)

## Status für öffentliche Inhalte

| Kennzeichnung | Maßstab |
| --- | --- |
| Produktiv verfügbar | Die Funktion wurde für eine eingerichtete Firmeninstallation nachgewiesen. Das konkrete Ergebnis und erforderliche Einrichtung gehören zur Aussage. |
| Beta | Technisch ausgeführte, klar begrenzte Funktion mit freigegebenem Testzugang. Für dieses Projekt ist kein allgemeines Beta-Angebot belegt. |
| In Entwicklung | Im Quellcode, in einer isolierten Prüfung oder im Entwicklungsstand vorhanden. Die separate Firmen- bzw. Kundenabnahme ist offen. |
| Geplant | Als Ausbauziel dokumentiert. Die Website nennt solche Punkte höchstens mit Status und ohne Terminversprechen. |

## Fähigkeiten

| Fähigkeit | Status und veröffentlichbarer Umfang | Nachweis im Anwendungsklon |
| --- | --- | --- |
| Digitale Abteilungen und Aufgaben | Produktiv. Rollen, Zuordnung und offene Entscheidungen strukturieren Arbeit. Kanban, Verantwortlichkeit, Status und Nachweise führen Aufgaben bis zur Bearbeitung. | `docs/STATUS/PROJECT_STATUS.md`, `docs/audit/release-0.4.1-netcup.md`, `docs/audit/connected-workflows.md` |
| KI-Mitarbeiter und Multi-Agenten-Arbeit | Produktiv im nachgewiesenen Einkaufsablauf. Die Abteilungsleitung plant, ein Fachagent bearbeitet, die Leitung prüft. Auswahl weiterer Spezialisten richtet sich nach Rolle, Erlaubnis und Auftragsumfang. Die Außenwirkung verbleibt beim freigegebenen Ablauf. | `docs/audit/release-0.4.1-netcup.md`, `services/api/app/services/agent_orchestrator.py`, `services/api/app/runtime/README.md` |
| Firmenchat und KI-Modelle | Produktiv für konfigurierte Firmenmodelle. Der Firmenchat bearbeitet bereitgestellte Aufträge und erzeugt Vorschläge. Einzelne persönliche und abteilungsspezifische Sitzungen haben eigene Abnahmen. Die genannten Modellanbieter benötigen je Installation freigegebene Zugänge. | `docs/STATUS/PROJECT_STATUS.md`, `GETTING_STARTED.md`, `services/api/app/services/model_profiles.py` |
| Workflow-Manager | Produktiv für den nachgewiesenen nativen Ablauf. Zeichnen, validieren, testen und eine feste Version veröffentlichen. Die Abnahme erfasst manuelle Starts, Zeitpläne, signierte Webhooks, Ereignisse und menschliche Prüfschritte jeweils in ihrem dokumentierten Umfeld. Mehrstufige allgemeine Freigaberegeln bleiben Ausbau. | `docs/audit/workflow-capabilities.md`, `services/api/app/runtime/README.md` |
| E-Mail und Dokumente | Produktiv für den geprüften Mailablauf. Ein verwaltetes Postfach nimmt interne Aufträge an. Nach der Prüfung kann ein definierter Informationsweg antworten. Für den geprüften Belegtyp sind PDF-Texterkennung, eine durchsuchbare Fassung und Originaldownload dokumentiert. | `docs/audit/release-0.4.1-netcup.md`, `docs/STATUS/PROJECT_STATUS.md`, `docs/audit/deployment-readiness.md` |
| Unternehmenswissen und RAG | In Entwicklung für weitergehende Anwendungsfälle. Das vorhandene Memory und die kontextbezogene Suche nutzen versionierte Wissenseinträge und aktuelle Quellenrechte. Semantisches Retrieval hängt von der Embedding-Konfiguration ab. Der Quellennachweis ergibt sich aus dem jeweiligen Ablauf. | `services/api/app/services/memory.py`, `services/api/tests/test_runtime_memory.py`, `docs/workflows/unternehmenswissen-recherche.md` |
| Sekretariat | Produktiv im Umfang der Firmenabnahme für Mailberechtigung, aktivierten Terminagenten und internen Terminentwurf. In Entwicklung bleibt der komplette Outlook-Ablauf in der konkreten Einbindung. | `docs/STATUS/PROJECT_STATUS.md`, `docs/workflows/sekretariat-assistenz.md` |
| Einkauf | Produktiv. Interne Aufträge, Vergleich von Quellen und Lieferangeboten, bearbeitete Aufgaben sowie eine geprüfte Antwort an die hinterlegte Geschäftsleitung. Wareneingang und verbindliche Bestellvorgänge erfordern die vorgesehenen Freigaben. | `docs/audit/release-0.4.1-netcup.md`, `docs/audit/release-0.4.2-netcup.md`, `docs/STATUS/PROJECT_STATUS.md` |
| Vertrieb | Produktiv im Umfang des persönlichen Vertriebschats mit Firmenmodell. Das gemeinsame Vertriebsregister ist als eigenständige Softwareerweiterung dokumentiert. | `docs/STATUS/PROJECT_STATUS.md`, `services/api/app/services/sales_cases.py` |
| Recht, Compliance und Arbeitssicherheit | Produktiv im geprüften Ablauf für Quellenbezug, Vorgangsvorlage und menschliche Entscheidung im Fachregister. Operative Rechtsberatung oder rechtsverbindliche KI-Entscheidungen sind keine Produktleistung. | `docs/STATUS/PROJECT_STATUS.md`, `docs/workflows/recht-compliance-arbeitssicherheit.md` |
| Social Media | Produktiv für die geprüfte Inhaltserstellung in der Fachsitzung, Redaktionsentwurf und Einreichung zur Prüfung. Veröffentlichung und Kennzahlen werden im dokumentierten Umfang manuell nachgewiesen. | `docs/STATUS/PROJECT_STATUS.md`, `docs/workflows/social-media.md` |
| Personal, Marketing und IT-Facharbeitsplätze | In Entwicklung. Belegt sind lokale Sitzungen und ausgewählte Abläufe für Personaladministration, Kampagnenvorbereitung und IT-Serviceaufgaben. Betreiberprüfung und Freigabe hängen vom konkreten Fachablauf ab. Die allgemeine Benutzer- und Rechteverwaltung ist verfügbar. | `docs/STATUS/PROJECT_STATUS.md` und die Fachanleitungen unter `docs/workflows/` |
| Arbeitsvorbereitung und Robotik | Produktiv im abgenommenen Umfang. Kalkulationsblätter mit Vor-/Nachkalkulation und Quellenrevision sind belegt. Die persönliche Robotiksitzung ist separat dokumentiert. | `docs/STATUS/PROJECT_STATUS.md`, `docs/audit/robotik-vps-abnahme.md` |
| Kunden-, Lizenz- und Softwarezugang | Produktive Anmeldung für eingerichtete Firmenkonten. Die öffentliche Anmeldeseite bestätigt den Zugang über die Firmenadministration. Herstellerverwaltung für Kunden-/Vertragsdaten, versionierte Lizenzpläne und signierte Lizenzzuweisungen im freigegebenen Umfang. Öffentliche Preise, Self-Service, allgemeine Kundenfreigabe und Abrechnung bleiben offen. | `docs/deployment/company-installation.md`, `services/api/app/control_plane/README.md`, `docs/STATUS/PROJECT_STATUS.md` |

Die Website kann Plattformgespräche und Vorführungen anbieten. Demo-Abläufe auf der Website verwenden synthetische Beispiele. Der App-Link öffnet den eigenständigen Zugang unter der Anwendungsdomain. Die neue Website übernimmt weder Kundensitzungen noch die Anbieter- oder Lizenzkonfiguration. [Anwendungszugang](https://www.app.werk-core.de/app)

## Originalansichten

`static/assets/werk-core-dashboard.png` zeigt die Kunden-App im isolierten Mandanten „QA Fertigung“. Der anwendungsseitige Browsertest `.tmp/qa-dashboard-operations/verify.py` erzeugt synthetische Vorgänge. `docs/audit/connected-workflows.md` verknüpft die Prüfung mit dem Dashboard.

`static/assets/werk-core-workflow.png` zeigt einen synthetischen Testfall im lokalen Workflow-Manager. `tools/flow_test_cases_acceptance.py` legt die Testwerte für Bestellung und Positionen in einem wegwerfbaren Prüfmandanten an. Beide Aufnahmen wurden auf Kundendaten, persönliche Angaben und Anmeldeinformationen geprüft.
