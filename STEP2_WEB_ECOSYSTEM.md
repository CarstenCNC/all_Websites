# Das STEP2-Unternehmensnetzwerk

Stand 13. Dezember 2026 · [Stammdaten](STEP2_GROUP_REGISTRY.json) · [Integration und Abnahme](STEP2_GROUP_INTEGRATION_REPORT.md)

[step2industries](https://step2industries.de/) bündelt die Kompetenzen des Netzwerks. Die [deutsche Übersicht](https://step2industries.de/unternehmen/) und die [englische Übersicht](https://step2industries.de/en/companies/) erklären die Zuständigkeiten. Der Einstieg über [www.step2industries.de](https://www.step2industries.de/) führt auf die konfigurierte Hauptdomain ohne www.

## Fachliche Zuständigkeiten

Über den Rechtsbereich im Footer ist die deutsch- oder englischsprachige Fassung der [B2B-AGB der step2part GmbH](STEP2_AGB.md) erreichbar. HTML und PDF liegen jeweils auf der besuchten Website. Die Marke bestimmt weder eine weitere Vertragspartei noch eine gesellschaftsrechtliche Beziehung. Impressum, Datenschutz, Lizenzhinweise und bestehende Kontaktwege bleiben eigenständig.

| Projekt im Repository | Öffentlicher Auftritt | Rolle und typischer Einstieg |
| --- | --- | --- |
| `step2industrie` | [step2industries](https://step2industries.de/) | Dachmarke. Welche Fachrichtung passt zum Vorhaben? |
| `step2part` | [step2part](https://www.step2part.de/) | CNC-Fertigung. Ein Bauteil anhand von Zeichnung oder Modell anfragen. |
| `step2calc` | [step2calc](https://www.step2calc.de/) | Kalkulationssoftware. Merkmale eines 3D-Modells für die Angebotserstellung nutzen. |
| `step2elox` | [step2elox](https://www.step2elox.de/) | Oberflächentechnik. Aluminiumoberfläche und Passungen abstimmen. |
| `step2automation` | [step2automation](https://www.step2automation.de/) | Robotik und Sondermaschinenbau. Eine Maschine automatisiert beschicken. |
| `WERK-core` | [WERK-CORE](https://www.werk-core.de/) | Softwareprodukt für betriebliche Arbeitsabläufe und Freigaben. |
| `WERK-AI Player` | [WERK-AI Player](https://www.werk-ai-player.de/de/) | Softwareprodukt für die Nutzung spezialisierter Modelle am Arbeitsplatz. |
| `WERK-AI Studio` | [WERK-AI Studio](https://www.werk-ai-studio.de/) | Softwareprodukt für Training, Bewertung und Bereitstellung von Modellen. |

Die [Netlify-Konfiguration](NETLIFY_PROJECTS.md), die lokalen Impressumsquellen unter `evidence` und die [Betriebsangaben](OPEN_ITEMS.md) belegen die step2part GmbH in Varel als Websitebetreiberin. Das Portfolio beschreibt die operative Zusammenarbeit. Eine eigenständige Holdinggesellschaft, Beteiligungsquoten und weitere juristische Personen sind durch diese Unterlagen nicht belegt. `step2robot` ist eine historische Projektbezeichnung. Unter den acht öffentlichen Websites gibt es keine bloß geplante Marke. Die Verfügbarkeit der zugehörigen Anwendungen ist getrennt zu prüfen.

## Aufbau und Pflege

1. Namen, Rollen, Kurztexte, Zieladressen beider Sprachen, Kontakt, Logoquelle und Nachweise in der [Registry](STEP2_GROUP_REGISTRY.json) ändern. Freigabeschalter, Fachinhalt und Rechtstexte im jeweiligen Projekt prüfen. Die Freigabe einer Website umfasst weder Bildmarken noch Softwaredownloads.
2. [group-ui.cjs](scripts/group-ui.cjs) erzeugt den Firmenwechsel, die Wortmarken, die Karten und den Netzwerkbereich im Footer. Die [Holding-Profile](step2industrie/src/companies.mjs) ergänzen Fachbegriffe und lokal gespeicherte Bilder. Die übrigen Websites binden ihre eigenen Leistungs- und Kontaktbereiche ein.
3. Der [Player-Generator](WERK-AI%20Player/scripts/group-template.mjs) erstellt vor dem Angular-Build die Sprachvorlagen und Links. Die übrigen Generatoren erzeugen HTML direkt. [Gemeinsame Stile](scripts/group-ui.css) gehen in die jeweiligen Pakete ein. Für step2part und step2calc werden auch die versionierten HTML- und CSS-Ausgaben synchronisiert.
4. Über [site-inputs.json](scripts/site-inputs.json) werden nur betroffene Projekte neu gebaut. Jedes Paket bleibt ohne Anfragen an andere STEP2-Domains nutzbar. Es gibt keine geteilte Browser-Sitzung, zentrale Formularübermittlung oder nachgeladene Fernkonfiguration.
5. Mit `npm run check` und dem [Paket- und Browserablauf](BUILD_MATRIX.md) beide Sprachen, Statuswechsel, Fehlerseiten und die zentralen Verweise prüfen.

Die Root-Datei [index.html](index.html) ist der lokale Projektindex. QA, Upload-Dienste, Container und frühere Netlify-Projekte bilden keine weiteren Unternehmensauftritte. [Deployment](DEPLOYMENT.md) · [Freigaben](STEP2_WEBSITE_RELEASE_GATES.md) · [Design](STEP2_DESIGN_SYSTEM.md) · [SEO](STEP2_SEO_STRATEGY.md) · [GEO](STEP2_GEO_STRATEGY.md)
