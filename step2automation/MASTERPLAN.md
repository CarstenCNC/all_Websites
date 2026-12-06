# Masterplan

Die Website unterstützt B2B-Anfragen für Automatisierung industrieller Fertigungsprozesse. Sie führt Entscheider und technische Ansprechpartner vom konkreten Anwendungsfall über technische Entscheidungskriterien zur strukturierten Projektanfrage.

| Bereich | Umsetzung |
| --- | --- |
| Plattform | Eigenständige statische Seitengenerierung mit gemeinsamem Layout, lokalem Designsystem und getrennten Sprachpfaden |
| Inhalte | Themenseiten für Robotik, CNC, Sondermaschinenbau und Engineering, technische Anwendungsbeispiele und zehn zweisprachige Fachbeiträge |
| Anfragen | Drei Abschnitte von Prozess und Maschine bis Ansprechpartner und Anlagen, separate Wirtschaftlichkeitsabschätzung |
| Betrieb | Separater Node-Dienst mit privater Ablage für Eingänge, lokal demonstriert mit synthetischen Testdaten |
| Sichtbarkeit | Veröffentlichungsabhängige Metadaten, Sitemap, strukturierte Daten und Crawler-Regeln |
| Abnahme | Reproduzierbare lokale Staging-Vorschau, Prüfungen für Build, Inhalte, Browser, Barrierefreiheit, Anfrage und Release |

Die Abfolge für den Produktionsstart führt über bestätigte Betreiber- und Markenangaben, fachliche Inhaltsfreigabe, geprüfte Hostingkonfiguration, End-to-End-Abnahme des Anfragediensts und eine eigenständige Veröffentlichungsentscheidung. [Offene Punkte](OPEN_ITEMS.md)

Die vorhandenen Gruppen-Tokens und Fonts liefern die visuelle Basis. Navigation, Footer und SEO werden beim Build zentral gerendert. Das Dateiformat der Inhaltsseiten dient als redaktionelle Quelle im Versionsmanagement. Die Site hat keine Laufzeitverbindung zu anderen Gruppen-Checkouts. [Ressourceninventar](SKILL_INVENTORY.md)
