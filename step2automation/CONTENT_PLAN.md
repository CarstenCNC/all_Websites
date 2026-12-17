# Content-Plan

Stand: 6. Dezember 2026. Deutsch ist die Quellsprache, Englisch eine eigenständig redigierte Fassung. Technische Beiträge erklären die Entscheidungsgrundlagen eines Projekts. Beispiele ohne freigegebene Projektdaten sind als Anwendungsszenarien oder Rechenbeispiele formuliert.

## Inhalte im Build

| Bereich | Inhalt und Aufgabe | Quelle für die Leistungsdarstellung |
| --- | --- | --- |
| Startseite und Lösungen | Leistungsprofil, Integrationsablauf, Anwendungsszenarien, Kontakt zum Vertrieb | Bestehende Projektwebsite und Projektauftrag |
| Automatisierung | Robotik, Integration, Roboterzellen, CNC-Beschickung, Sondermaschinen und Bauteilhandling | Bestehender Automation-Auftritt, Anwendungskontext der CNC-Fertigung |
| Engineering | Anlagenintegration, Steuerung, SPS-Abläufe, Kameras, Greifer und Kommunikation | Bestehender Automation-Auftritt und öffentliche technische Herstellerdokumentation |
| Ergänzende Planungsthemen | Paletten als Werkstückpuffer, Maschinen-Retrofit, Schaltschrankplanung und Maschinensicherheit | Fachliche Planungsgrundlagen, keine separate Leistungszusage |
| Unternehmen | Produktionsbezug, Kontaktwege und fachlich passende Markenverweise | Freigegebene Konfiguration und öffentlich erreichbare Markenauftritte |
| Wissen | Zehn Leitfäden zu Automatisierungsnutzen, CNC-Bestand, Roboterlast, Schnittstellen, Doppelgreifern, Zellenplanung, Investitionskosten, Retrofit und Bildverarbeitung | Fachliche Leitfragen, offizieller technischer Kontext und gekennzeichnete Rechenannahmen |
| Referenzen | Freigabestatus und Übergang zu Anwendungsszenarien | Veröffentlichungsfreigabe je Projekt, Bild und Film |

Die Beschickung und Beladung werden auf der CNC-Automatisierungsseite behandelt. Die Bildverarbeitungsseite deckt industrielle Kamerasysteme ab. Die Seiten zu Retrofit und Maschinensicherheit erläutern Planungsfragen. Die Schaltschrankseite beschreibt Anforderungen an die Planung im Anlagenkontext. Die Ausführung eines separaten Leistungsangebots erfordert eine Bestätigung durch den Anbieter.

## Modelle im 3D-Zellenplaner

Im [Bauteilkatalog](js/cell-catalog.js) stehen drei KUKA-Roboter und drei beispielhafte KEYENCE-Stationen zur Wahl. Die Modelle wurden für die Darstellung im Browser konstruiert. Die Außenmaße beziehen sich auf die gezeigte Pose bzw. die gesamte Station. Kameraköpfe sind zur besseren Erkennbarkeit vergrößert. Die Planung ersetzt keine Prüfung von Reichweite, Traglast oder Kollisionen.

- Die Roboterbezeichnungen und Nenntraglasten orientieren sich an [KR AGILUS](https://www.kuka.com/kr-agilus), [KR CYBERTECH](https://www.kuka.com/products/robotics-systems/industrial-robots/kr-cybertech/) und [KR QUANTEC](https://www.kuka.com/products/robotics-systems/industrial-robots/kr-quantec/).
- Die Stationen zeigen eine Kamera mit Ringlicht für die [CV-X-Bildverarbeitungsplattform](https://www.keyence.de/products/vision/vision-sys/cv-x100/), einen [IV3-Vision-Sensor](https://www.keyence.de/products/sensor/vision-sensor/iv3/specs/) und einen [SR-X-Codeleser](https://www.keyence.de/products/barcode/barcode-readers/sr-x/).

## Technische Quellen und Verwendung

- Kontext für die mechanische und logische Integration von CNC-Maschinen und Robotern. [KUKA Machine Tending](https://www.kuka.com/en-us/applications/handling-automation/machine-tending-automation)
- Einordnung der PLC-Laufzeit in PC-basierter Steuerung und der möglichen EtherCAT-Peripherie. [Beckhoff TwinCAT](https://www.beckhoff.com/en-en/products/automation/), [EtherCAT Technology Group](https://www.ethercat.org/en/technology.html)
- Informationsmodelle und systemübergreifender Datenaustausch. [OPC Foundation – OPC UA](https://reference.opcfoundation.org/specs/OPC-10000-1/4/)
- Bildverarbeitung zur Teilelage, Identifikation und Prüfung. [KEYENCE Bildverarbeitungssysteme](https://www.keyence.de/products/vision/vision-sys/)
- Risikobeurteilung sowie projekt- und zeitabhängige Einordnung der Maschinenanforderungen. [DGUV Robotik](https://www.dguv.de/fb-holzundmetall/sg/sg_maf/robotik/faq/index.jsp), [EUR-Lex – Maschinenverordnung](https://eur-lex.europa.eu/eli/reg/2023/1230)

Herstellerseiten erläutern Produkte und Verfahren. Partnerstatus, Qualifikationen, Projektverfügbarkeit und Abnahme sind durch separate Freigaben zu belegen. Der Auftrag vom 13. Dezember 2026 hebt die Integration von KUKA-Robotern und KEYENCE-Kameras hervor. KR C4, TwinCAT, EtherCAT und Siemens werden technisch eingeordnet. Ein gesondertes KR C2-Angebot setzt einen dokumentierten und freigegebenen Leistungsnachweis voraus.

Die Hersteller- und Fachquellen wurden für den Livegang erneut aufgerufen. Die EtherCAT Technology Group lieferte den Inhalt beim Abruf mit Browser-Kennung. Der konsolidierte Text der Verordnung (EU) 2023/1230 nennt in Art. 54 weiterhin den 20. Januar 2027 als allgemeinen Geltungsbeginn und führt frühere Anwendungsdaten einzelner Artikel gesondert auf. [EUR-Lex – Maschinenverordnung](https://eur-lex.europa.eu/eli/reg/2023/1230)

## Redaktionelle Freigabe für den ersten Livegang

| Inhalt | Prüfung und Freigabe |
| --- | --- |
| Fachwissen und Anwendungen | Die zehn Leitfäden und drei Anwendungsszenarien erläutern Verfahren und Entscheidungskriterien. Sie enthalten keine ausgewiesenen Kundenresultate, Laufzeitdaten oder Anlagenabnahmen. Die genannten Herstellerquellen belegen den technischen Kontext. |
| Leistungsdarstellung | Der Produktionsentwurf sieht Service-Auszeichnung für industrielle Automatisierung, Roboterautomatisierung, Industrieroboterintegration, Roboterzellen, CNC-Automatisierung und Maschinenbeschickung, Sondermaschinenbau, Bauteilhandling, Engineering und Anlagenintegration, Bildverarbeitung, Greifertechnik sowie industrielle Kommunikation vor. Zur Freigabe diese Liste bestätigen und Einschränkungen oder abweichende Lieferumfänge angeben. |
| Planungsthemen | Palettierung, Retrofit, SPS-Programmierung, Steuerungstechnik, Schaltschrankplanung und Maschinensicherheit sind als Projekt- und Planungsthemen beschrieben. Ein eigenständiges Angebot je Thema und Hersteller- oder Steuerungsangaben ergänzen, sobald der Anbieter sie bestätigt und für die Veröffentlichung freigibt. |
| Marke und Einstiegsmotiv | Die bestehende Textwortmarke `step2automation` ist für den ersten Livegang freigegeben. Die gekennzeichneten [KI-Visualisierungen](BILDMOTIVE.md) zeigen Anwendungsbeispiele für KUKA-Roboter und KEYENCE-Kameras. Sie dienen weder als Kundenreferenz noch als Nachweis einer Herstellerpartnerschaft. |
| Referenzen, Partner und Stellen | Die Vorschau behält die Links für redaktionelle Prüfung. In der Produktionsnavigation führen die Projektlinks zu den ausgearbeiteten Anwendungen. Die vorbereiteten Adressen für Referenzen, Technologiepartner und Karriere bleiben bis zu eigenen Inhalten ohne Indexierung und werden in der Produktionsnavigation ausgeblendet. |

Für eine Fachfreigabe genügt eine Bestätigung der aufgeführten Leistungen mit den gewünschten Korrekturen. Ergänzende regionale Begriffe setzen ein bestätigtes Einsatzgebiet voraus. Für Herstellerpartnerschaften, Zertifikate, Kennzahlen und Referenzen sind die konkreten Formulierungen und zugehörigen Quellen freizugeben.

## RoboMan / A.R.M. als künftige Referenz

Geprüft wurden die Entwicklungsdokumentation der internen RoboMan-Repositories und die Bestandsdarstellung von step2part. Die aktuelle Engineering-Dokumentation ordnet RoboMan dem Entwicklungs- und Integrationsstand zu. Veröffentlichungs-, Produktions- und Konformitätsfreigaben sind als eigenständige Nachweise zu behandeln. Die Prüfung ergab keine Freigabe zur Veröffentlichung einer Fallstudie und keine für die Website freigegebenen Originalbilder oder Videos.

Für die redaktionelle Freigabe sind folgende Schritte offen.

1. Titel, Zuordnung zur Eigentümergesellschaft und zulässige Veröffentlichungsform schriftlich freigeben lassen.
2. Für Prozessschritte und Anlagenteile die Realisierung, den Stand der Inbetriebnahme und die geplanten Erweiterungen mit Datum und Nachweis getrennt belegen.
3. Kundennutzen, Ist-Takte und weitere Kennzahlen nur mit freigegebenem Messkontext übernehmen.
4. Rechte, Bildausschnitt und Metadaten jedes Mediums prüfen. Eine Freigabe muss der jeweiligen Originaldatei bzw. Schnittfassung zugeordnet sein.
5. Abläufe, Schnittstellen und Architektur auf einer freigegebenen Abstraktionsebene erläutern. Vertrauliche Kundendaten, Zugänge, interne Netzdetails und sicherheitskritische Schaltungen bleiben in der technischen Dokumentation.
6. Konformitäts- und Abnahmeaussagen an die dafür gültigen dokumentierten Nachweise binden. Freigegebenen Beitrag in beiden Sprachen an den Referenzbereich anbinden.

## Redaktionelle Pflege

- Neue Hersteller-, Produkt- und Partnerangaben im Vier-Augen-Prinzip mit Quelle und Datum prüfen.
- Leistungsseiten an real bestätigte Lieferumfänge anpassen. Standalone-Angebote und Anwendungsbeispiele klar benennen.
- Die beiden Sprachfassungen gemeinsam korrigieren und die Routen, Metadaten und internen Links mit dem nächsten Build prüfen.
- Referenzen, offene Stellen und Technologiepartnerschaften erst nach eigener Freigabe redaktionell erweitern.
