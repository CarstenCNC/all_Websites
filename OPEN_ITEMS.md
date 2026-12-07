# Offene Punkte vor der Veröffentlichung

| Website | Ausstehende Freigaben bzw. Eingaben |
| --- | --- |
| step2part | Betriebskontakt Carsten Glaesener. Produktionsfreigabe für die Netlify-Projektadresse erteilt. Die separate Umschaltung von `step2part.de` bedarf eines eigenen Auftrags. |
| step2automation | Die Netlify-Projektadresse ist für den öffentlichen Start mit Schriftzug und E-Mail-Anfragen freigegeben. Für den späteren Betrieb unter `step2automation.de` sind Inhaberschaft, DNS und HTTPS zu klären. Nach erfolgreicher Domainabnahme `domainReady` aktivieren. [Offene Betreiberangaben](step2automation/OPEN_ITEMS.md) |
| STEP2 Calc | Öffentliche Origin festlegen und Betreiber, Kontakt, Vertretung, Rechtstexte sowie Produkt-/Medienfreigabe in der Website-Konfiguration erfassen. Historisches Netlify-Projekt vor einer Wiederverwendung prüfen. |
| STEP2 Industries | Öffentliche Origin, bestätigte Anbieter- und Kontaktdaten, bilinguale Rechtstexte und die erforderlichen redaktionellen, Struktur-, Portfolio- und Medienfreigaben erfassen. |
| WERK-CORE | Bilinguale Rechtstexte freigeben und dem Produktionsbuild als `WERK_CORE_LEGAL_JSON` bereitstellen. |
| WERK-AI Player | Domain und öffentliche Inhalte gemäß Projektfreigabe bestätigen. `SITE_URL` im Produktions-Build setzen. Anbieterkennzeichnung, Datenschutz und Kontakt vor dem öffentlichen Start prüfen. Software-/Modellpakete folgen der separaten Produktfreigabe. |
| WERK-AI Studio | Domain, rechtliche Angaben und öffentliche Inhalte gemäß Projektfreigabe bestätigen. `SITE_ORIGIN` im Produktions-Build setzen. Bei Bedarf einen separat betriebenen und freigegebenen Kontakt-Dienst einrichten. |
| step2elox | Website-Quellverzeichnis fehlt. Aufnahme in die Build-Matrix ist nach Bereitstellung des Quellprojekts möglich. |

Die Netlify-Projekte im zuständigen Konto mit dem [Monorepo verknüpfen](DEPLOYMENT.md), die vom Konto zugewiesenen URLs und projektspezifischen DNS-Ziele erfassen und die veröffentlichten Artefakte pro Website abnehmen. Erst danach folgt ein separat freigegebener DNS-Termin bei ALL-INKL. Die vorhandenen Mailrouten und Produkt-Subdomains sind in der [DNS-Anleitung](DNS_SETUP_ALL_INKL.md) berücksichtigt.
