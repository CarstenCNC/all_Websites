# Offene Punkte und Freigaben

Stand 6. Dezember 2026. Die Website ist als lokale Vorschau vorgesehen. Vor einer produktiven Veröffentlichung sind die folgenden Daten und Entscheidungen zu bestätigen.

| Thema | Offener Punkt | Erforderlich für |
| --- | --- | --- |
| Betreiber und Firmierung | Festlegen, wer die Website verantwortet. Firmierung, Rechtsform, Anschrift, Vertretung und gegebenenfalls Registergericht, Registernummer und Steuerkennzeichen bestätigen. | Impressum, Schema.org-Publisher und Produktionsfreigabe |
| Gesellschaftsstruktur | Status der Holding, vorhandene Rechtsträger, Markeninhaberschaft und etwaige Beteiligungsverhältnisse dokumentieren. Eine Veröffentlichung als strategisches Konzept erfordert eine Bestätigung dieser Darstellung. | Gruppenprofil, Management, Beteiligungen und `structureApproved` |
| Portfolio | Markenstatus, Anbieter, Domains, Kontakte und Zulässigkeit der Marken-/Logo-Verwendung für alle fünf Profile freigeben. step2automation und step2calc benötigen bestätigte öffentliche Zielseiten, sofern diese verlinkt werden sollen. | Unternehmensprofile und `portfolioApproved` |
| Medien | Rechte und Verwendung der Originalaufnahmen sowie der weiteren Medien für diesen Webauftritt bestätigen. Die Herkunft je Medium dokumentieren. | `mediaApproved` |
| Rechtstexte | Vollständiges Impressum und Datenschutzhinweise für Deutsch und Englisch auf Grundlage der tatsächlichen Veröffentlichung prüfen und freigeben. | `legalApproved` und `privacyApproved` |
| Kontakt | Zentrale E-Mail-Adresse, gegebenenfalls Telefonnummer und Zuständigkeit festlegen. Bei aktiviertem Formular den E-Mail-Prozess sowie die nötigen Datenschutzinformationen bestätigen. | `contactConfirmed` und funktionsfähige Anfragen |
| Redaktion | Beide Sprachfassungen und die Portfolioaussagen freigeben. Managementangaben, konkrete Projekte, Meldungen, Stellen oder Beteiligungsangebote können nach übermittelter Bestätigung ergänzt werden. | `editorialApproved` |
| Hosting | Domain, Hostinganbieter, Veröffentlichungsrechte und Betriebsprozess bestätigen. Angaben zum Hosting in die Datenschutzhinweise übernehmen. | `siteUrl`, HTTPS, Canonicals und öffentliche Sitemap |
| Liveabnahme | Nach der Bereitstellung TLS, produktive Header, Crawlerzugriff, Links, Formularkonfiguration, Web-Vitals und Indexierbarkeit am Zielhost abnehmen. | Betriebsfreigabe und Nachweis der Livequalität |

Solange die Angaben ausstehen, blockieren `npm run validate:production` und `npm run package:production` die Erstellung eines freigegebenen Produktionsstands. Status der einzelnen Marken und Zuständigkeiten mit den verlinkten Quellen in [GROUP_STRUCTURE.md](GROUP_STRUCTURE.md) und [COMPANY_DATA.md](COMPANY_DATA.md) dokumentieren.
