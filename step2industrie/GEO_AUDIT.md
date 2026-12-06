# GEO-Audit

Stand 6. Dezember 2026. Der Auftritt beschreibt die strategische Ausrichtung, das Kompetenzmodell und den jeweils belegten Status der Portfolioeinträge in öffentlich lesbarem HTML. Die Prüfung bezieht sich auf den lokalen Build und die daraus ableitbare Produktionskonfiguration. Ergebnisse aus generativen Suchdiensten liegen ohne veröffentlichten Auftritt noch aus.

| Prüfpunkt | Ergebnis |
| --- | --- |
| Zuordnung von Aussagen | Status, Bezeichnung, Beschreibung, Unternehmenswebsite und Kontakt stammen aus einem gemeinsamen DE/EN-Portfolio. Sichtbare Hinweise kennzeichnen Konzepte, Softwareprojekte, eine eigenständige Gesellschaft und einen Markenauftritt im Aufbau. [Unternehmensdaten](COMPANY_DATA.md) |
| Eindeutigkeit der Entitäten | Der Produktionsgraph verwendet eine beständige Website-ID und eine separate ID für den freigegebenen Betreiber. Die Portfolioverlinkung erfolgt über normale HTML-Links. `sameAs`, `parentOrganization` und `subOrganization` sind im geprüften Graphen nicht belegt und werden nicht ausgegeben. [Unternehmensstruktur](GROUP_STRUCTURE.md) · [Schema.org Organization](https://schema.org/Organization) |
| Nachvollziehbare Kompetenzkette | Die Startseite und die Gruppenseite erläutern das strategische Kompetenzmodell und verlinken auf die einzelnen Fachgebiete. Die Beschreibung der Schnittstellen setzt keine produktive technische Integration voraus. |
| Redaktionelle Differenzierung | Fachseiten behandeln die Zusammenarbeit und die Übergaben im Kompetenzmodell. Die operativen Auftritte liefern Details zum konkreten Angebot. Der Newsbereich beschreibt seine redaktionellen Schwerpunkte. Beiträge und Referenzen benötigen belastbare Quellen und Redaktionserlaubnis. [Suchintentionen](KEYWORD_MAPPING.md) |
| Crawlerzugriff | Produktive Regeln erlauben öffentliche Seiten für legitime Suchcrawler einschließlich `OAI-SearchBot`. Der Zugriff der Vorschau ist lokal eingeschränkt. CDN und Hosting müssen die vorgesehenen Crawlregeln auf den tatsächlichen öffentlichen URLs umsetzen. [OpenAI Crawler](https://developers.openai.com/api/docs/bots) |

Google nennt crawlbare und indexierte Inhalte sowie eigenständige fachliche Inhalte als Basis seiner generativen Suchfunktionen. Bing dokumentiert XML-Sitemaps als Discovery-Signal und bietet Berichte über Zitationen in generativen Bing-Diensten. OpenAI dokumentiert `OAI-SearchBot` für die Suche und die getrennte robots.txt-Steuerung von `GPTBot` für Training. Der allgemeine Produktionszugriff enthält keine gesonderte GPTBot-Regel. [Google-Leitfaden zu generativer Suche](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Bing zu Sitemaps und Erreichbarkeit](https://blogs.bing.com/webmaster/2025/7/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search/) · [Bing AI Performance](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) · [OpenAI Crawler](https://developers.openai.com/api/docs/bots)

## Prüfung am Produktionshost

1. Erreichbarkeit der öffentlichen HTML-Routen, Sitemap und `robots.txt` am HTTPS-Host prüfen. CDN- und Firewallregeln für zulässige Crawler anhand der Betreiberhinweise prüfen, bei OAI-SearchBot mit den veröffentlichten IP-Bereichen abgleichen.
2. Die Such- und Indexberichte beider Sprachbereiche in der Search Console und in Bing Webmaster Tools auswerten. Verfügbare Bing-Berichte zu Zitationen und URLs nach Vorliegen erster Daten prüfen.
3. Freigegebene Fachartikel mit konkreter Aufgabenstellung, Autorenschaft oder fachlicher Verantwortung, Aktualisierungsdatum und belegbaren weiterführenden Angaben ergänzen. Fachliche Fragen in DE/EN als Evaluationsstichprobe verwenden und Antworten an den jeweils belegten Aussagen messen.

[Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a) · [OpenAI Crawler und IP-Quellen](https://developers.openai.com/api/docs/bots) · [SEO-Audit](SEO_AUDIT.md)
