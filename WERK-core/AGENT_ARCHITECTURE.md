# Architektur der Anwendung und Agenten

WERK-CORE läuft im Anwendungsklon `G:\Werk-Core` als API-first-Monorepo. `apps/app` enthält die Kundenanwendung in React und Vite. `apps/admin` enthält die separate Herstelleroberfläche. FastAPI und MongoDB liefern die operativen Kundendaten. Temporal führt die dauerhaften Agenten- und Graphläufe aus. Die vorhandene `apps/website` im Monorepo exportiert Next.js-Seiten. Die neue Website wird als eigenes Projekt gebaut und in einem separaten Artefakt ausgeliefert.

```mermaid
flowchart LR
  Web[Öffentliche Website] -->|Link zum Anmelden| App[Kunden-App]
  App --> API[Kunden-API]
  API --> Data[(Mandantendaten und Audit)]
  API --> Run[Scheduler und Temporal-Worker]
  Run --> Data
  Run --> Models[Freigegebene Modellendpunkte]
  Run --> Gateway[Freigabe- und Connectorprüfungen]
  Gateway --> Targets[Konfigurierte Gegenstellen]
  Admin[Herstellerportal] --> Control[Hersteller-API]
  Control --> Contracts[(Lizenz- und Vertragsdaten)]
  Control -->|Signierter Lizenzexport| API
```

## Vom Auftrag zur geprüften Aktion

1. Ein berechtigter Mensch, ein konfigurierter Maileingang oder ein publizierter Workflow liefert den Auftrag mit Mandant und fachlichem Kontext. Ein Workflowstart bindet den Lauf an eine unveränderliche Version und protokolliert Auslöser und verantwortlichen Benutzer, soweit im Ablauf vorhanden.
2. Der Orchestrator ermittelt die zuständige Abteilung und wählt verfügbare, berechtigte Fachrollen aus. Agentenanweisungen und relevante Konfigurationsrevisionen sind an den Lauf gebunden. Dynamische Auswahl meint hier vorhandene Fachagenten aus der jeweiligen Organisationsstruktur.
3. Fachagenten greifen innerhalb ihres erlaubten Kontexts auf Daten zu und bereiten einen Befund oder einen Entwurf vor. Die Leitungsrolle prüft das Ergebnis und kann bei fehlenden Angaben eine interne Rückfrage auslösen. Modellantworten und freigegebene Aktionen durchlaufen definierte Aktivitäten.
4. Wo eine menschliche Entscheidung erforderlich ist, wartet der Lauf auf die Freigabe für den konkreten Vorgang. Die Laufzeit prüft bei der Fortsetzung Mandant, Rolle, Lizenz und Tool-Berechtigung erneut. Ein freigegebener externer Knoten erhält nur sein zugelassenes Ziel und erlaubte Nutzdaten.
5. Die Anwendung erfasst Laufstatus, Ergebnisse und Entscheidungen. Während Temporal den Ablaufzustand hält, enthält MongoDB die fachlichen Ergebnisse, Protokolle und Freigabebelege. Wiederanlauf und Sicherung müssen beide Systeme abdecken. Eine Modellanfrage kann bei einem Ausfall zwischen Annahme durch den Anbieter und dauerhafter Bestätigung erneut gestellt werden. Für externe Connectoren muss die Deduplizierung auch auf der Gegenseite geprüft werden.

## Fachliche Grenzen

| Bereich | Referenz und Abgrenzung |
| --- | --- |
| Graphen | `flow_definitions`, `flow_graphs`, `flow_automation` und `flow_approvals` der Kunden-API. Native Graph-Laufzeit mit versionierten Definitionen, Vorschau, Freigaben und optionalem Temporal-Worker. |
| Agententeams | `services/api/app/services/agent_orchestrator.py`, `agent_configuration.py` und `services/api/app/runtime/`. Gesteuerte Auswahl von Leitung und Spezialisten in berechtigten Abteilungen. |
| Wiederaufnahme | `services/api/app/runtime/README.md`. Stabile Laufkennung, dauerhafte Prüfschritte, getrennte Aktivitäten und festgehaltene Ergebnisse. |
| Wissen | `services/api/app/services/memory.py`. Zugriff hängt von Mandant, Wissensbereich und aktuellen Rechten an der Ursprungsquelle ab. Optionales semantisches Ranking verwendet die konfigurierte Embedding-Gegenstelle. |
| Modelle | `model_profiles.py`, `model_providers.py`, `model_data_policy.py`. Verwaltung im Anwendungsbackend mit Modellprofilen und Prüfungen für Ziel und Zweck von Modellübertragungen. |
| Hersteller | `services/api/app/control_plane/README.md`. Separate Identitäten, Datenbank und Audit. Vertrag und signierter Lizenzexport können in der Kundeninstallation ausgewertet werden. Die Datenbank des Herstellers dient Vertragsmetadaten. |

Die Marketingwebsite verwendet den bestehenden Anwendungszugang und geprüfte Screenshots. Der Demonstrationsbereich stellt feste Beispieldaten im Browser dar und bleibt technisch von Kunden-API, Agentenlaufzeit, Hersteller-API und Modellanbietern getrennt.
