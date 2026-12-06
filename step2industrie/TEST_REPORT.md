# Testbericht

Stand 6. Dezember 2026. Node.js 24.22.1, Chrome und Lighthouse 13.5.0. Geprüft wurde der lokal erzeugte Stand.

| Prüfung | Ergebnis |
| --- | --- |
| `npm.cmd run build` | 58 reguläre Seiten und zwei lokalisierte Fehlerseiten erzeugt. |
| `npm.cmd test` | 3 Tests bestanden. Alle Routen, H1, Sprachalternativen, Canonicals, Sitemap, strukturierte Daten und interne Link- und Asset-Ziele im isolierten Produktionspaket geprüft. |
| Browser-Routenprüfung | 116 Aufrufe für alle 58 Seiten bei 320 und 1440 px. HTTP 200, Sprache, Sprachwechselziele und H1 geprüft. Keine horizontalen Überläufe, defekten geladenen Bilder oder Konsolenfehler. |
| Bedienung ohne JavaScript | Bei 390 px Sprunglink per Tab erreicht. Menü per Tastatur geöffnet, Unternehmensübersicht gewählt und auf das englische Gegenstück gewechselt. |
| Visuelle Stichproben | Finale Screenshots der DE-Startseite bei 1440 px, der EN-Startseite bei 390 px und des DE-Markenprofils bei 320 px geprüft. Hero, Typografie, Anordnung, Bildschnitt und schmale Navigation kontrolliert. |
| HTTP-Verhalten | Alte Impressumsroute antwortet mit 301, fehlender abschließender Schrägstrich mit 308, unbekannte EN-URL und Abrufe von Konfiguration und Quellcode mit 404, POST mit 405. |
| Portfolio | 3 veröffentlichte Markenwebsites und 2 Impressen per HTTPS mit Status 200 geprüft. [Unternehmensdaten](COMPANY_DATA.md) |
| Freigaben | Der reale Produktionsstand wird wegen offener Angaben verweigert. Ein isolierter Teststand mit synthetischen Freigaben validiert Paketierung, Rechtstexte, Kontaktformular-Markup, HTTPS-Header und Crawler-Regeln. |

## Lighthouse auf der deutschen Startseite

| Metrik | Mobil | Desktop |
| --- | ---: | ---: |
| Performance | 100 | 100 |
| Barrierefreiheit | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 58 | 58 |
| LCP | 1,74 s | 0,41 s |
| CLS | 0,031 | 0,002 |
| Total Blocking Time | 0 ms | 0 ms |

Die beiden fehlgeschlagenen SEO-Audits betreffen die beabsichtigte Sperre der lokalen Vorschau durch `noindex` und `robots.txt`. Ein öffentlicher SEO-Wert und INP-Felddaten können erst am freigegebenen Host ermittelt werden. Der automatisierte Barrierefreiheitswert deckt einen Teil der WCAG-Prüfpunkte ab. Vor Freigabe sind eine vollständige manuelle WCAG-2.2-AA-Abnahme inklusive Assistenztechnik, breitere Browserabdeckung, die Überprüfung des realen Kontaktwegs und die Live-Prüfung von Hosting und Rechtstexten offen. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
