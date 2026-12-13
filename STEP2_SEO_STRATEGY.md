# Suchintentionen und technische SEO

Die jeweils zuständige Website beantwortet die fachliche Frage. Die Dachmarke erklärt die Zuständigkeit, nennt Beispiele und führt zur richtigen Fachseite. Die [Registry](STEP2_GROUP_REGISTRY.json) hält Zieladressen und Suchschwerpunkte zusammen.

| Website | Suchintention | Nächster Schritt |
| --- | --- | --- |
| step2industries | STEP2-Unternehmensnetzwerk, Industrietechnologie, Kompetenzbereiche | Unternehmen vergleichen und Profil oder Website öffnen |
| step2part | CNC-Fertigung, Fräsen, Drehen, Präzisionsbauteile | Maschine, Werkstoff oder Fertigungsanfrage auswählen |
| step2calc | CNC-Kalkulationssoftware, Fertigungskalkulation, 3D-Merkmale | Analyse und Angebotskalkulation verstehen |
| step2elox | Aluminium eloxieren, Harteloxal, Oberflächentechnik | Anforderungen an Schutz und Oberfläche abstimmen |
| step2automation | Robotik, Maschinenbeschickung, Sondermaschinenbau | Anwendungsfall und Projektkontakt auswählen |
| WERK-CORE | Industrielle Arbeitsabläufe, Fachagenten und Freigaben | Arbeitsablauf und Produktzugang prüfen |
| WERK-AI Player | Modelle unter Windows einsetzen, Modellpakete | Demo und Verfügbarkeitsstatus prüfen |
| WERK-AI Studio | Sprachmodelle trainieren, bewerten und bereitstellen | Entwicklungsprozess und Dokumentation öffnen |

## Technische Regeln

- Jede Inhaltsseite behält genau einen eigenen kanonischen HTTPS-Pfad und wechselseitige Sprachverweise innerhalb derselben Domain. `hreflang` auf Links zu anderen Unternehmen kennzeichnet die Zielsprache. Es begründet keine inhaltliche Gleichheit mit deren Seiten.
- Die Dachmarke verwendet `step2industries.de` ohne www. Die übrigen sieben Hauptdomains führen www. Deutsch beginnt auf `/`, beim Player auf `/de/`. Englisch beginnt überall auf `/en/`. Bereits vorhandene Weiterleitungen bleiben erhalten.
- Von 444 Inhaltsseiten stehen 402 in den Sitemaps. Die übrigen 42 Seiten haben `noindex`. Dazu zählen sechs Seiten bei step2part, zwölf bei step2automation, die vierzehn Elox-Seiten und je zwei AGB-Seiten der übrigen fünf Websites. Die 18 Fehlerdokumente werden getrennt geprüft.
- Die [B2B-AGB](STEP2_AGB.md) sind in jeder Sprache lokal verlinkt. Die HTML-Seiten führen selbstreferenzielle Canonicals und wechselseitige Sprachverweise. Die Texte und Download-Dateien erhalten `noindex`, damit identische Vertragsbedingungen auf acht Domains nicht mit den Fachseiten konkurrieren. Bei Elox bleibt zusätzlich `nofollow` bestehen. Die Sperre verhindert keine direkte Nutzung der Links.
- step2elox erhält Canonicals und Sprachpaare für die bestätigte Hauptadresse. `noindex, nofollow` im HTML und HTTP-Header, `Disallow: /` und die fehlende Sitemap bleiben bis zu einer eigenen Freigabe bestehen. Eine Crawlersperre allein garantiert keine Entfernung bereits bekannter URLs aus Suchergebnissen.
- Für Deploy Previews gelten die jeweiligen Vorschau-Sperren. Nach Änderungen `robots.txt`, Sitemap, Statusketten, Titel, H1, Sprachpaare, JSON-LD bzw. Microdata und Fehlerseiten am tatsächlichen Zielhost prüfen.
- Die [Paketprüfung](STEP2_WEBSITE_QA/group-pages.mjs) kontrolliert Verweise, Anker, Canonicals, Sprachpaare, Betreiber-ID und Sitemaps. Lighthouse bewertet die Startseiten in beiden Sprachen. Feldwerte und Indexabdeckung sind separat in den freigeschalteten Webmaster-Konten zu beobachten.

[Freigabestand](STEP2_WEBSITE_RELEASE_GATES.md) · [Semantische Daten](STEP2_GEO_STRATEGY.md) · [Messwerte](STEP2_GROUP_INTEGRATION_REPORT.md)
