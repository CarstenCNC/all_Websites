# Produktumfang und Freigabestand

Interne Bestandsaufnahme vom 6. Dezember 2026. Geprüft wurden das Website-Repository `step2part/step2calc_Website` (Ausgangsstand `a9f50f0`) und der lokale Checkout der Anwendung `step2calc/step2calc` unter `G:/step2calc` (Branch `dev`, Stand `876a007b`). Die Remote-URLs sind in beiden Checkouts hinterlegt. Die verbundenen GitHub-Lesezugriffe lieferten für diese Repositories HTTP 404. Die fachliche Prüfung stützt sich auf die lokalen Quellen, vorhandene Testnachweise und öffentliche HTTPS-Abfragen. Die Anwendung wurde dafür weder neu gestartet noch verändert.

## Verfügbarkeit

| Stand | Beleg und Bedeutung für die Website |
| --- | --- |
| Produktiv | Für den untersuchten nativen Workflow ist eine produktive Kundenfreigabe offen. Die letzte dokumentierte native Abnahme weist einen lokal geprüften Release Candidate aus. Der APP-Host lieferte bei der erneuten Abfrage keine gültige TLS-Verbindung. |
| Beta | `https://beta.step2calc.de/de/` antwortete am 6. Dezember mit HTTP 200 und dem Titel „step2calc“. Das öffentliche Versionsdokument meldete `2.0.0`, Revision `353e7113`, gebaut am 19. Oktober. Dieselbe Revision war im November dokumentiert, als eine neuere Promotion gestoppt wurde. Die Abfrage belegt die Erreichbarkeit der Oberfläche. Der konkrete Funktionsumfang des aktiven Beta-Builds bleibt ohne autorisierten Login und Workflow-Test offen. |
| Entwicklung / lokale Abnahme | Die folgenden Funktionen sind im Anwendungscode belegt und in benannten lokalen Szenarien geprüft. Öffentliche Texte verwenden für diese Funktionen die Kennzeichnung „Entwicklungsstand“ oder „lokal geprüft“. |
| Geplant | Ein extern freigegebener Produktfahrplan fehlt. Technische Abnahmepunkte dokumentieren keine zugesagten Releases oder Termine. |

## Fachliche Nachweise

| Thema | Nachweisbarer Entwicklungsstand | Grenze für öffentliche Aussagen |
| --- | --- | --- |
| STEP und Viewer | Import von `.step` und `.stp`, Darstellung in der bestehenden Positionsansicht, 3D-Ansicht und Bereitstellung von Geometrieinformationen wie Abmessungen, Volumen, Flächen und Topologie. | Den Umfang für weitere CAD-Formate je Bereitstellungsprofil prüfen. Ein zugelassenes Format für ergänzende Dokumente belegt keine 3D-Analyse. |
| Feature-Erkennung | Die Oberfläche zeigt und gruppiert erkannte geometrische Bohrungen. Lokale Referenzfälle umfassen Durchgangs- und Sackbohrungen sowie ausgewählte prismatische Merkmale wie Tasche, Nut und Stufe. Die Fachansicht erlaubt Prüfung und Klassifizierung. | Geometrische Merkmale und fertigungstechnische Entscheidungen haben verschiedene Nachweise. Gewinde, Passungen, Werkzeugzugang, Aufspannungen und vollständige Feature-Abdeckung bedürfen der fachlichen Prüfung. |
| Arbeitsvorbereitung | Vorläufige Operationsplanung verbindet erkannte Geometrie mit Werkstoff-, Maschinen-, Werkzeug- und Strategievorgaben. Lokale Fälle decken Rohteil, Bearbeitungsrichtungen und Materialabtrag ab. | Eine vorläufige Planung benötigt qualifizierte Stammdaten. CAM-Programmierung und Fertigungsfreigabe gehören außerhalb der belegten Website-Aussagen. |
| Fertigungskosten | Lokale Native- und Browserreferenzen belegen Kalkulationsvorschläge aus Werkstoff, Maschinenstundensatz, Zeitvorgaben, Rüstkosten und Menge sowie nachvollziehbare Kostenstände. Relevante fehlende Werte führen zu einem unvollständigen Ergebnis. Für definierte Testfälle ist eine automatische Neuberechnung belegt. | Die Beträge der E2E-Fälle stammen aus synthetischen Testvorgaben. Bearbeitungszeiten und Vollständigkeit hängen von Geometrie, Katalog, qualifizierten Parametern und der Konfiguration ab. |
| Angebotskalkulation | Gespeicherte Positionsvorschläge, Neubewertung bei Mengenänderung und bewusste Übernahme in die Angebotskalkulation sind lokal geprüft. | Der bestätigte Ablauf umfasst einen menschlichen Freigabeschritt. Eine autonome externe Preiszusage oder Angebotsübermittlung wird aus den Nachweisen nicht abgeleitet. |
| Benutzer, Lizenzen und Bereitstellung | Die Anwendung besitzt Registrierung und Einladungen im SaaS-Code, Sitzungsanmeldung, Rollen und Berechtigungen sowie eine mandanten- und benutzerbezogene Lizenzauflösung. Separater Windows-/SQL-Pfad mit Offline-Lizenzierung ist vorhanden. | Laufzeitoptionen belegen keinen öffentlichen Selbstbedienungszugang. Kommerzielle Angebote, Download, Testzugang und Windows-Kundeninstallation bleiben bis zur jeweiligen Freigabe offen. |
| Integrationen | Vorhandene Produktintegration mit einem externen Kalkulationsanbieter und separater TopSolid-Konnektor im Repository. | Veröffentlichung setzt einen bestätigten Einsatzbereich voraus. Ein allgemeiner ERP-/CAD-Anschluss, eine öffentlich nutzbare Kalkulations-API und eine zertifizierte Partnerintegration bleiben unbelegt. |
| KI und Automatisierung | Das Repository enthält gesonderte Entwicklungsartefakte für einen KI-Validator. Die oben beschriebenen STEP- und Kalkulationsnachweise beziehen sich auf den dokumentierten nativen Workflow. | Kein KI-Produktclaim ohne eigene Bereitstellungs-, Datenverarbeitungs- und Fachfreigabe. |

## Belege für Screenshots und Beispiele

- Die Website-Dateien `assets/visuals/feature-tree-light.png` und `assets/visuals/mixed-holes.png` sind per SHA-256 mit den Originalaufnahmen `sidebar-position-light-1440-open.png` und `mixed-holes.step-minimal.png` in `.local/13.9-feature-tree/` abgeglichen. Die sichtbaren Modelle beruhen auf synthetischen STEP-Fixtures aus `mono.repo/feature-tree-e2e/generate-fixtures.cpp` und dokumentierten Browserabläufen. Beide Ansichten enthalten keinen zugewiesenen Kunden. Eine Veröffentlichung kennzeichnet den Entwicklungsstand und erfordert `productMediaApproved`. Das Website-Logo entspricht bytegenau dem Original `mono.repo/apps/step2calc-ui/src/assets/step2calc.logo.svg`.
- Die Kosten-Browseraufnahme und die Testberichte enthalten zustands- und versionsabhängige technische Informationen. Öffentliche Kostenbeispiele verwenden eigene, ausgewiesene Annahmen.
- Kundenreferenzen, Logos Dritter, Produktivkennzahlen, live berechnete Angebote und herunterladbare CAD-Modelle benötigen jeweils einen eigenen Veröffentlichungsnachweis. Ein Beispielbauteil ist ein fachliches Demonstrationsmodell.

## Interne Quellen im Anwendungscheckout

- `AGENTS.md`, `README.md`, `step2calc.geometry/README.md` und `docs/ui-audit/SCREEN_INVENTORY.md` für Architektur, Technologien und UI-Einstiege.
- `mono.repo/apps/step2calc-api/src/app/saas/file-routes.ts`, `viewer-feature-routes.ts` und `mongo-planning-routes.ts` für die serverseitigen Einstiegspunkte. Die vorhandenen Positions- und Planungsansichten und `mono.repo/saas-e2e/native-step-price-automatic-scenario.cjs` belegen den Nutzerablauf.
- `STEP2CALC_NATIVE_FEATURE_RECOGNITION_FINAL.md`, `STEP2CALC_NATIVE_CALCULATION_ENGINE_FINAL.md`, `STEP2CALC_NATIVE_FULL_INTEGRATION_FINAL.md` und `STEP2CALC_NATIVE_FINAL_PRODUCTION_ACCEPTANCE.md` für die geprüfte fachliche Kette und Freigabestufen.
- `STEP2CALC_LICENSING_FINAL_REPORT.md`, `docs/deployment/FINAL_REPORT.md`, `docs/deployment/netcup-migration.md` und `.air/promts/erledigte/13.32_Deployment_Abschluss_Neuer_Agent_REPORT.md` für Lizenzierung, Auslieferung, Hosting und den zuletzt dokumentierten Freigabestatus.
