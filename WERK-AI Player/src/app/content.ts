export type Language = 'de' | 'en';

export type PageKey =
  | 'features'
  | 'models'
  | 'packages'
  | 'useCases'
  | 'privacy'
  | 'gettingStarted'
  | 'download'
  | 'help'
  | 'legal'
  | 'privacyPolicy'
  | 'licensing'
  | 'terms'
  | 'notFound';

interface Fact {
  label: string;
  value: string;
}

interface Item {
  title: string;
  text: string;
  facts?: Fact[];
}

export interface Section {
  title: string;
  text?: string;
  items?: Item[];
  steps?: boolean;
}

export interface Page {
  title: string;
  description: string;
  sections?: Section[];
  faq?: { question: string; answer: string }[];
}

function model(
  language: Language,
  title: string,
  text: string,
  subject: string,
  type: string,
  knowledge: string,
  deployment: string
): Item {
  const [subjectLabel, typeLabel, knowledgeLabel, deploymentLabel] =
    language === 'de'
      ? ['Fachgebiet', 'Modelltyp', 'Wissensbereiche', 'Möglicher Betrieb']
      : ['Specialty', 'Model type', 'Knowledge areas', 'Possible deployment'];

  return {
    title,
    text,
    facts: [
      { label: subjectLabel, value: subject },
      { label: typeLabel, value: type },
      { label: knowledgeLabel, value: knowledge },
      { label: deploymentLabel, value: deployment }
    ]
  };
}

const german: Record<PageKey, Page> = {
  features: {
    title: 'KI für deinen Arbeitsalltag.',
    description:
      'WERK-AI Player ist als Desktop-Anwendung für fertig konfigurierte oder trainierte KI-Modelle vorgesehen. Die Übersicht zeigt geplante Funktionen. Der bestätigte Umfang wird mit einer veröffentlichten Version dokumentiert.',
    sections: [
      {
        title: 'Im Gespräch mit deiner Fach-KI',
        items: [
          {
            title: 'KI-Chat',
            text: 'Stelle Fragen und arbeite im Gespräch mit dem aktuell ausgewählten Modell.'
          },
          {
            title: 'Fach-KIs',
            text: 'Wähle einen spezialisierten Assistenten für Aufgaben wie Arbeitsvorbereitung, Einkauf oder technische Dokumentation.'
          },
          {
            title: 'Wissenszugriff',
            text: 'Nutze Antworten auf Grundlage der Fachinformationen, die für dein Profil und deine Rolle freigegeben sind.'
          },
          {
            title: 'Dokumentenverarbeitung',
            text: 'Beziehe berechtigte Dokumente ein, wenn Profil, Dateiformat und Verarbeitungsdienst dafür freigegeben sind.'
          },
          {
            title: 'Quellenangaben',
            text: 'Verfolge bei wissensbasierten Antworten verfügbare Verweise bis zum passenden Dokument oder Abschnitt.'
          }
        ]
      },
      {
        title: 'Modelle und Verbindungen verwalten',
        items: [
          {
            title: 'Modellbibliothek',
            text: 'Sieh nach, welche Modelle eingerichtet oder bereitgestellt sind, und wechsle zur passenden Fach-KI.'
          },
          {
            title: 'Modellimport',
            text: 'Importiere ein kompatibles Modell oder Modellpaket und prüfe fehlende Abhängigkeiten.'
          },
          {
            title: 'Modellupdates',
            text: 'Übernimm eine von deinem Anbieter oder deiner IT freigegebene Modellversion.'
          },
          {
            title: 'Lokaler Betrieb',
            text: 'Verwende ein kompatibles Modell mit der passenden Laufzeit auf eigener Hardware.'
          },
          {
            title: 'Serverbetrieb',
            text: 'Verbinde dich mit einem freigegebenen Modellserver deines Unternehmens.'
          },
          {
            title: 'Einstellungen',
            text: 'Verwalte Verbindungen und die für dein Profil verfügbaren Modelloptionen an einer Stelle.'
          },
          {
            title: 'Datenschutz',
            text: 'Berücksichtige beim Auswählen eines Profils, über welche Dienste Fragen, Dokumente und Wissensquellen verarbeitet werden.'
          }
        ]
      }
    ]
  },
  models: {
    title: 'Das passende Modell für deine Aufgabe.',
    description:
      'Eine Fach-KI verbindet ein Sprachmodell mit einem klaren Aufgabenbereich. Je nach Profil kann sie auf freigegebenes Fachwissen zugreifen oder auf zusätzlichen Beispielen trainiert sein.',
    sections: [
      {
        title: 'Acht Beispiele für Fach-KIs',
        text: 'Die folgenden Profile zeigen mögliche Einsatzszenarien. Modellpakete, Wissensquellen und Betriebsarten richten sich nach dem jeweils bereitgestellten Profil.',
        items: [
          model(
            'de',
            'CNC Expert',
            'Bereite Rückfragen zu einer Aufspannskizze vor oder finde relevante Abschnitte einer Maschinenanleitung.',
            'CNC-Fertigung',
            'Fachprofil mit Dokumentensuche',
            'Maschinenanleitungen, Werkzeugkataloge, freigegebene Arbeitsunterlagen',
            'Lokal oder auf einem Unternehmensserver'
          ),
          model(
            'de',
            'Robotics Expert',
            'Ordne eine Meldung anhand des Handbuchs ein und sammle Hinweise für die zuständige Instandhaltung.',
            'Robotik und Automatisierung',
            'Sprachmodell mit Dokumentensuche',
            'Controller-Handbücher, Meldungskataloge, Schnittstellendokumentation',
            'Lokal oder auf einem Unternehmensserver'
          ),
          model(
            'de',
            'Engineering Expert',
            'Fasse freigegebene Anforderungen zusammen und markiere offene Punkte für eine Projektbesprechung.',
            'Maschinenbau und Konstruktion',
            'Angepasstes Sprachmodell mit Fachprofil',
            'Spezifikationen, Konstruktionsrichtlinien, Projektunterlagen',
            'Lokal oder auf einem Unternehmensserver'
          ),
          model(
            'de',
            'Purchasing Expert',
            'Gleiche Lieferantendatenblätter mit internen Anforderungen ab und bereite Rückfragen vor.',
            'Technischer Einkauf',
            'Fachprofil mit Dokumentensuche',
            'Materialstämme, Beschaffungsrichtlinien, freigegebene Angebote',
            'Unternehmensserver oder freigegebene Cloud'
          ),
          model(
            'de',
            'Quality Expert',
            'Strukturiere Angaben zu einer Abweichung und finde die passenden Vorlagen für den Qualitätsbericht.',
            'Qualitätssicherung',
            'Fachprofil mit Dokumentensuche',
            'Prüfpläne, Richtlinien, Vorlagen für Abweichungsberichte',
            'Lokal oder auf einem Unternehmensserver'
          ),
          model(
            'de',
            'Software Expert',
            'Finde interne API-Konventionen und entwirf eine am Teamstandard orientierte technische Dokumentation.',
            'Softwareentwicklung',
            'Spezialisiertes Sprachmodell mit Fachprofil',
            'Freigegebene API-Dokumentation, Architekturregeln, Codekonventionen',
            'Lokal oder in einer freigegebenen Cloud'
          ),
          model(
            'de',
            'Business Assistant',
            'Fasse einen freigegebenen Prozess zusammen oder erstelle einen Entwurf für eine Aufgabenübergabe.',
            'Unternehmensorganisation',
            'Allgemeines Sprachmodell mit Fachprofil',
            'Prozessbeschreibungen, Vorlagen, freigegebene Verfahrensregeln',
            'Unternehmensserver oder freigegebene Cloud'
          ),
          model(
            'de',
            'Individuelles Kundenmodell',
            'Beantworte Fragen zum eigenen Maschinenpark, zu Produkten oder zu einem unternehmenseigenen Prozess.',
            'Unternehmensspezifische Aufgaben',
            'Individuell angepasstes Modell, optional mit LoRA-Adapter oder Dokumentensuche',
            'Vom Unternehmen ausgewählte und freigegebene Unterlagen',
            'Lokal, auf einem Unternehmensserver oder in einer freigegebenen Cloud'
          )
        ]
      },
      {
        title: 'Wie ein Modell zu seinem Fachwissen kommt',
        items: [
          {
            title: 'Fachprofil',
            text: 'Legt Aufgabe, Antwortstil und verfügbare Wissensquellen eines Assistenten fest.'
          },
          {
            title: 'Dokumentensuche (RAG)',
            text: 'Sucht passende Auszüge in freigegebenen Unterlagen und gibt sie dem Modell als Kontext für seine Antwort.'
          },
          {
            title: 'LoRA-Adapter',
            text: 'Ergänzt ein kompatibles Basismodell um eine trainierte Anpassung für bestimmte Aufgaben. Die Kombination muss zur vorgesehenen Laufzeit passen.'
          }
        ]
      }
    ]
  },
  packages: {
    title: 'WERK-AI-Modellpakete',
    description:
      'Das vorgesehene Dateiformat .werkai bündelt Informationen für die Bereitstellung einer Fach-KI. Der Inhalt richtet sich nach dem Modell und der dafür vorgesehenen Betriebsart.',
    sections: [
      {
        title: 'Was ein Paket enthalten kann',
        items: [
          {
            title: 'Modell und Basismodell',
            text: 'Ein trainiertes Modell, einen LoRA-Adapter oder eine Referenz auf das erforderliche Basismodell.'
          },
          {
            title: 'Fachprofil und Modellparameter',
            text: 'Einen Systemprompt mit Grundanweisungen, das Aufgabenprofil und passende Einstellungen für die Ausführung.'
          },
          {
            title: 'Freigegebenes Fachwissen',
            text: 'Freigegebene Inhalte oder Verweise auf dafür vorgesehene Wissensquellen. Zugriffsrechte gelten auch nach dem Import.'
          },
          {
            title: 'Version, Lizenz und Kompatibilität',
            text: 'Angaben zum Paketstand, zu den Nutzungsrechten und zu den erforderlichen Modell- und Laufzeitversionen.'
          }
        ]
      },
      {
        title: 'Vom Paket zum ersten Chat',
        text: 'Der geplante Import sieht diese fünf Schritte vor.',
        steps: true,
        items: [
          {
            title: 'Modellpaket erhalten',
            text: 'Beziehe das Paket von deinem Anbieter oder der zuständigen Stelle im Unternehmen.'
          },
          { title: 'Paket importieren', text: 'Wähle die .werkai-Datei im Importbereich aus.' },
          {
            title: 'Kompatibilität prüfen',
            text: 'Gleiche Modell, Laufzeit, Version und die erforderlichen Berechtigungen ab.'
          },
          {
            title: 'Modell bereitstellen',
            text: 'Installiere bei Bedarf das passende Basismodell oder fehlende Laufzeitkomponenten. API-basierte Profile benötigen einen geeigneten Zugang beim KI-Anbieter.'
          },
          {
            title: 'KI nutzen',
            text: 'Öffne das Fachprofil und starte einen Chat mit der vorgesehenen Verbindung.'
          }
        ]
      }
    ]
  },
  useCases: {
    title: 'Fachwissen dort nutzen, wo du arbeitest.',
    description:
      'Industrielle Teams können spezialisierte KI einsetzen, um freigegebene Unterlagen schneller zu finden, technische Informationen aufzubereiten und Routineaufgaben vorzubereiten.',
    sections: [
      {
        title: 'Beispiele aus dem Arbeitsalltag',
        items: [
          {
            title: 'Industrie und Fertigung',
            text: 'Finde in der freigegebenen Arbeitsanweisung die Unterlagen für einen Rüstvorgang und sammle offene Fragen für die Arbeitsvorbereitung.'
          },
          {
            title: 'Robotik und Automatisierung',
            text: 'Schlage eine Fehlermeldung im passenden Controller-Handbuch nach und stelle die Fundstellen für die Instandhaltung zusammen.'
          },
          {
            title: 'Maschinenbau',
            text: 'Fasse die Anforderungen aus einer Spezifikation zusammen und vergleiche freigegebene Projektstände für die nächste Abstimmung.'
          },
          {
            title: 'Einkauf und Vertrieb',
            text: 'Vergleiche freigegebene Produktdatenblätter, bereite Lieferantenfragen vor oder finde den internen Ablauf für eine Angebotserstellung.'
          },
          {
            title: 'Unternehmenswissen',
            text: 'Finde die aktuelle interne Prozessbeschreibung oder stelle relevante Informationen für eine Übergabe zusammen.'
          },
          {
            title: 'Individuelle Kundenlösungen',
            text: 'Stelle eine Fach-KI bereit, die mit den freigegebenen Begriffen, Dokumenten und Aufgaben einer Abteilung arbeitet.'
          }
        ]
      },
      {
        title: 'Eine KI, die zu deinem Unternehmen passt.',
        text: 'Ein individuelles Fachmodell kann sich am Maschinenpark, an den Fertigungsprozessen, technischen Handbüchern oder internen Wissensbereichen deines Unternehmens orientieren. Weitere Einsatzfelder sind die eigene Produktwelt, Einkauf, Vertrieb und Engineering. WERK-AI Studio ist für die Entwicklung und Prüfung solcher Modelle vorgesehen. Das freigegebene Ergebnis soll anschließend im Player für dein Team bereitgestellt werden.'
      }
    ]
  },
  privacy: {
    title: 'Du bestimmst, wie deine Daten verarbeitet werden.',
    description:
      'Wo Fragen, Dokumente und Antworten verarbeitet werden, hängt von der Modellverbindung und den eingebundenen Wissensdiensten ab. Prüfe beides, bevor du vertrauliche Informationen verwendest.',
    sections: [
      {
        title: 'Welche Daten wohin gelangen',
        items: [
          {
            title: 'Lokal auf deinem PC',
            text: 'Bei lokaler Modelllaufzeit und lokalem Wissenszugriff können Eingaben, Dokumentauszüge und Antworten auf dem PC verarbeitet werden. Externe Dienste folgen weiterhin ihren eigenen Datenwegen.'
          },
          {
            title: 'Auf dem Unternehmensserver',
            text: 'Die für eine Anfrage nötigen Daten werden an den eingerichteten Server übertragen. Die IT legt fest, welche Gruppen darauf zugreifen und welche Dienste der Server verwendet.'
          },
          {
            title: 'Bei einem freigegebenen Cloudanbieter',
            text: 'Abhängig von der Einrichtung erhält der Anbieter Eingaben, benötigte Dokumentauszüge und technische Anfragedaten. Ob und wie lange der Anbieter diese Daten speichert, ergibt sich aus dem eingerichteten Dienst und den vereinbarten Bedingungen.'
          }
        ]
      },
      {
        title: 'Was Unternehmen bei der Bereitstellung festlegen',
        items: [
          {
            title: 'Fachwissen gezielt freigeben',
            text: 'Rollen und Zugriffsrechte bestimmen, wer mit einem Profil und seinen Wissensquellen arbeiten darf.'
          },
          {
            title: 'Vertraulichkeit berücksichtigen',
            text: 'Öffentliche, interne und besonders vertrauliche Inhalte können unterschiedliche Verarbeitungsfreigaben benötigen. Die Freigabe umfasst Modell, Dokumentendienste und den Übertragungsweg.'
          },
          {
            title: 'Modellpakete prüfen',
            text: 'Verwende Pakete aus geprüften Bezugsquellen. Prüfe Herkunft, Version, Lizenz und Kompatibilität vor der Bereitstellung.'
          },
          {
            title: 'Zugangsdaten schützen',
            text: 'Verwende die von deiner IT vorgesehenen Anmeldewege und Möglichkeiten zur Schlüsselverwaltung. Halte Zugangsdaten aus Chats, freigegebenen Dateien und Modellpaketen heraus.'
          }
        ]
      }
    ]
  },
  gettingStarted: {
    title: 'Dein erster Chat mit einer Fach-KI.',
    description:
      'Diese Anleitung zeigt den vorgesehenen Ablauf für die Windows-Anwendung. Bereite dafür den passenden Installer, die Modelllaufzeit oder Serververbindung und dein freigegebenes Modell vor.',
    sections: [
      {
        title: 'Installation und Einrichtung',
        steps: true,
        items: [
          {
            title: 'Player installieren',
            text: 'Beziehe den freigegebenen Windows-Installer aus der offiziellen Bereitstellung und folge den Installationsschritten.'
          },
          { title: 'Player öffnen', text: 'Starte WERK-AI Player über das Windows-Startmenü.' },
          {
            title: 'Laufzeit oder Verbindung prüfen',
            text: 'Öffne die Verbindungseinstellungen. Für lokale Modelle brauchst du eine passende Modelllaufzeit. Für Server- oder Cloudprofile benötigst du die freigegebene Verbindung und gegebenenfalls einen Zugang.'
          },
          {
            title: 'Modellpaket importieren',
            text: 'Wähle die von deinem Anbieter oder deiner IT bereitgestellte .werkai-Datei und prüfe die Kompatibilität. Ergänze bei Bedarf das angegebene Basismodell.'
          },
          {
            title: 'Modell auswählen',
            text: 'Öffne die Modellbibliothek und wähle das eingerichtete Fachprofil mit der vorgesehenen Verbindung.'
          },
          {
            title: 'Ersten Chat starten',
            text: 'Beginne mit einer konkreten Frage zu deiner Aufgabe. Prüfe bei technischen Aussagen die verfügbaren Quellen.'
          }
        ]
      },
      {
        title: 'Im Alltag weiterarbeiten',
        items: [
          {
            title: 'Freigegebenes Fachwissen verwenden',
            text: 'Wähle Dokumente oder Wissensquellen, für die du die erforderliche Berechtigung und Verarbeitungsfreigabe hast.'
          },
          {
            title: 'Einstellungen ändern',
            text: 'Prüfe die aktive Verbindung und passe die für dein Modell freigegebenen Optionen an.'
          },
          {
            title: 'Modell aktualisieren',
            text: 'Beziehe die freigegebene Version aus derselben vertrauenswürdigen Quelle und prüfe die Paket- und Laufzeitkompatibilität erneut.'
          },
          {
            title: 'Probleme beheben',
            text: 'Beim lokalen Betrieb prüfst du Laufzeit und Basismodell. Bei Server- oder Cloudbetrieb prüfst du Verbindung und Zugang. Halte Modell- und Laufzeitversion für eine Rückfrage an den Support bereit.'
          }
        ]
      }
    ]
  },
  download: {
    title: 'WERK-AI Player für Windows',
    description:
      'Die Veröffentlichung eines Windows-Installers steht aus. Die Angaben zu Version, Windows-Kompatibilität und Systemanforderungen folgen mit einem freigegebenen Release.',
    sections: [
      {
        title: 'Vorgesehene Windows-Dateien',
        text: 'Die Dateinamen zeigen die geplante Bereitstellung.',
        items: [
          { title: 'WERK-AI-Player.exe', text: 'Vorgesehene ausführbare Datei der Desktop-Anwendung.' },
          { title: 'WERK-AI-Player-Setup.exe', text: 'Vorgesehener Installer für unterstützte Windows-PCs.' }
        ]
      },
      {
        title: 'Informationen zum Release',
        text: 'Zu einer veröffentlichten Datei gehören Versionsnummer, Datum, kompatible Windows-Versionen, Dateigröße, Systemanforderungen, Änderungshinweise, SHA-256-Prüfsumme und Installationsanleitung.'
      },
      {
        title: 'Beispielmodelle und Modellpakete',
        text: 'Die Veröffentlichung freigegebener Beispielpakete steht aus. Mit dem jeweiligen Paket werden Modelltyp, Lizenz, Kompatibilität und benötigte Laufzeit dokumentiert.'
      }
    ]
  },
  help: {
    title: 'Hilfe zu WERK-AI Player',
    description: 'Antworten zu Einrichtung, Modellpaketen, Hardware und Datenverarbeitung.',
    faq: [
      {
        question: 'Was ist WERK-AI Player?',
        answer:
          'WERK-AI Player ist als eigenständige Windows-Anwendung zur Nutzung fertig konfigurierter oder trainierter KI-Modelle und Fachprofile vorgesehen.'
      },
      {
        question: 'Was ist der Unterschied zwischen Studio und Player?',
        answer:
          'WERK-AI Studio ist für Entwicklung, Training, Evaluation und Export von Modellen vorgesehen. Im Player sollen Anwender mit den bereitgestellten Modellen und Fachprofilen arbeiten. Der Player ist für den Einsatz ohne separate Trainingsumgebung konzipiert.'
      },
      {
        question: 'Benötige ich Programmierkenntnisse?',
        answer:
          'Der Player richtet sich an Anwender ohne Programmierkenntnisse. Die IT oder dein Modellanbieter kann die passende Laufzeit oder Serververbindung vorbereiten.'
      },
      {
        question: 'Kann ich KI-Modelle lokal nutzen?',
        answer:
          'Lokaler Betrieb ist für kompatible Modelle vorgesehen. Das Modell, seine Laufzeit und die benötigten Wissensdienste bestimmen, welche Aufgaben lokal verarbeitet werden können.'
      },
      {
        question: 'Benötige ich eine Grafikkarte?',
        answer:
          'Die benötigte Hardware hängt von Modellgröße, Laufzeit und Betriebsart ab. Lokal benötigen manche Modelle eine kompatible GPU und ausreichend Grafikspeicher. Bei einem Server- oder Cloudprofil übernimmt der jeweilige Dienst die Modellberechnung.'
      },
      {
        question: 'Funktioniert WERK-AI Player ohne Internet?',
        answer:
          'Offline-Betrieb setzt voraus, dass Modell, Laufzeit, Wissensquellen und weitere benötigte Dienste vollständig lokal verfügbar sind. Externe Verbindungen werden beispielsweise für Cloudprofile und Downloads benötigt.'
      },
      {
        question: 'Kann ich eigene Modelle importieren?',
        answer:
          'Der Import kompatibler Modelle und Pakete ist vorgesehen. Welche Formate, Basismodelle und Laufzeiten unterstützt werden, wird mit dem jeweiligen Release dokumentiert.'
      },
      {
        question: 'Was ist ein .werkai-Paket?',
        answer:
          'Eine .werkai-Datei ist als Paket für ein Modell oder Fachprofil vorgesehen. Sie kann ein Modell, eine Referenz oder einen Adapter sowie Einstellungen, Wissensquellen und Angaben zu Lizenz und Version enthalten.'
      },
      {
        question: 'Kann ich Modelle mit Ollama verwenden?',
        answer:
          'Ollama kommt als lokale Modelllaufzeit infrage. Die Kompatibilität mit WERK-AI Player, unterstützte Versionen und die Einrichtung müssen mit einer Veröffentlichung bestätigt werden.'
      },
      {
        question: 'Kann ich OpenAI-Modelle verwenden?',
        answer:
          'Ein OpenAI-Profil setzt bestätigte Unterstützung im Player, einen geeigneten API-Zugang und die Freigabe für externe Verarbeitung voraus. Welche Anbieter unterstützt werden, wird mit den Versionshinweisen bestätigt.'
      },
      {
        question: 'Kann mein Unternehmen einen eigenen Modellserver betreiben?',
        answer:
          'Eine Unternehmensserver-Verbindung ist vorgesehen. Deine IT legt Serverlaufzeit, Zugänge und Netzwerkfreigaben fest. Zu den unterstützten Verbindungen gehören die Angaben im jeweiligen Release.'
      },
      {
        question: 'Wo werden meine Daten verarbeitet?',
        answer:
          'Je nach Einrichtung auf deinem PC, auf einem Unternehmensserver oder bei einem freigegebenen Cloudanbieter. Prüfe die Verbindungen sowohl für das Sprachmodell als auch für Dokumente und Wissensquellen.'
      },
      {
        question: 'Kann ich ein speziell für mein Unternehmen trainiertes Modell erhalten?',
        answer:
          'Du kannst eine individuelle KI-Lösung anfragen. Einsatzgebiet, Wissensquellen, Berechtigungen und Bereitstellung werden dabei passend zum Unternehmen festgelegt.'
      },
      {
        question: 'Wie erhalte ich Modellupdates?',
        answer:
          'Updates sollen über den Anbieter des jeweiligen Modells oder die IT deines Unternehmens bereitgestellt werden. Prüfe Version, Herkunft und Kompatibilität vor dem Import.'
      },
      {
        question: 'Welche Windows-Versionen werden unterstützt?',
        answer:
          'Die bestätigten Windows-Versionen und Hardwareanforderungen folgen mit dem ersten veröffentlichten Installer.'
      }
    ]
  },
  legal: {
    title: 'Impressum',
    description:
      'Diese Seite ist für die Anbieterkennzeichnung vorbereitet. Die verbindlichen Angaben zum Betreiber werden vor dem öffentlichen Betrieb ergänzt.',
    sections: [
      {
        title: 'Ausstehende Betreiberangaben',
        items: [
          {
            title: 'Identität und Anschrift',
            text: 'Vollständiger Name oder Firma, Rechtsform und ladungsfähige Anschrift.'
          },
          {
            title: 'Vertretung und Kontakt',
            text: 'Vertretungsberechtigte Person, E-Mail und weitere zutreffende Kontaktdaten.'
          },
          {
            title: 'Weitere Angaben',
            text: 'Registerdaten, Umsatzsteuer-ID und sonstige zutreffende Pflichtangaben.'
          }
        ]
      }
    ]
  },
  privacyPolicy: {
    title: 'Datenschutzerklärung',
    description:
      'Vorbereitete Angaben zur Website. Verantwortlicher, Hostingdetails und die verbindliche Fassung werden vor dem öffentlichen Betrieb ergänzt.',
    sections: [
      {
        title: 'Daten auf dieser Website',
        items: [
          {
            title: 'Aufruf der Website',
            text: 'Beim Seitenaufruf verarbeitet der Webserver technische Verbindungsdaten. Angaben zu Hosting, Protokollierung und Speicherdauer werden nach Festlegung der konkreten Betriebsumgebung ergänzt.'
          },
          {
            title: 'Produktdemo',
            text: 'Die Demo zeigt vorgefertigte Beispiele im Browser. Bei der Auswahl eines Beispiels bleiben die Interaktionen in der Website und werden an kein KI-Modell gesendet.'
          },
          {
            title: 'Produktanfragen',
            text: 'Die Website verarbeitet Formularangaben im Browser und erstellt daraus bei eingerichtetem Kontakt einen Entwurf im E-Mail-Programm. Ohne eingerichteten Kontakt kannst du die Angaben als Textdatei speichern. Beim Versand über dein E-Mail-Programm verarbeitet der Maildienst die Nachricht.'
          },
          {
            title: 'Cookies und Tracking',
            text: 'Die bereitgestellte Website verwendet weder Analyse- und Werbedienste noch Cookies.'
          }
        ]
      },
      {
        title: 'Vor Veröffentlichung zu ergänzen',
        text: 'Die endgültige Erklärung benötigt die tatsächlichen Betreiber- und Kontaktdaten, Angaben zum Hosting und zur Protokollierung, Verarbeitungszwecke, Rechtsgrundlagen, Empfänger, Speicherfristen und Informationen zu Betroffenenrechten.'
      }
    ]
  },
  licensing: {
    title: 'Lizenzinformationen',
    description:
      'Preise und verbindliche Lizenzbedingungen werden mit einem freigegebenen Angebot veröffentlicht.',
    sections: [
      {
        title: 'Vorgesehene Produktvarianten',
        text: 'Personal, Professional, Business und Enterprise sind mögliche Varianten. Die zugehörigen Leistungen und Nutzungsrechte werden mit dem Angebot festgelegt.'
      },
      {
        title: 'Mögliche Leistungen für Unternehmen',
        text: 'Individuelle KI-Modelle, Unternehmensmodellserver, kundenspezifisches Fachwissen, Modellupdates, Support und Unternehmensintegration können Teil einer individuellen Lösung sein.'
      },
      {
        title: 'Lizenzen für Modelle und Inhalte',
        text: 'Modelle, Adapter und Wissensquellen können eigene Nutzungsbedingungen haben. Maßgeblich sind die Bedingungen des freigegebenen Pakets und der jeweiligen Anbieter.'
      }
    ]
  },
  terms: {
    title: 'Nutzungsbedingungen',
    description:
      'Diese Seite ist für künftige Nutzungsbedingungen vorbereitet. Ob und welche Bedingungen erforderlich sind, wird vor Veröffentlichung der jeweiligen Dienste geprüft.',
    sections: [
      {
        title: 'Themen für die Freigabe',
        text: 'Vor der Veröffentlichung werden Anbieter, Geltungsbereich, Nutzungsrechte, Bedingungen für bereitgestellte Modelle sowie Kontakt und Support anhand des tatsächlichen Angebots festgelegt.'
      }
    ]
  },
  notFound: {
    title: 'Diese Seite wurde nicht gefunden.',
    description:
      'Über die Hauptnavigation oder die Startseite gelangst du zu den Informationen über WERK-AI Player.'
  }
};

const english: Record<PageKey, Page> = {
  features: {
    title: 'AI for your everyday work.',
    description:
      'WERK-AI Player is designed as a desktop app for ready-to-use or trained AI models. These are planned capabilities. Release notes will confirm what each published version supports.',
    sections: [
      {
        title: 'Work with your specialist AI',
        items: [
          {
            title: 'AI chat',
            text: 'Ask questions and work through tasks in a conversation with your chosen model.'
          },
          {
            title: 'Specialist assistants',
            text: 'Choose an assistant for a specific job, such as production planning, purchasing or technical documentation.'
          },
          {
            title: 'Knowledge access',
            text: 'Use answers based on the information approved for your profile and role.'
          },
          {
            title: 'Document processing',
            text: 'Include documents you are authorized to use when the profile, file format and processing service support them.'
          },
          {
            title: 'Source references',
            text: 'Follow available references from knowledge-based responses to the relevant document or section.'
          }
        ]
      },
      {
        title: 'Manage models and connections',
        items: [
          {
            title: 'Model library',
            text: 'See which models are configured or available to you and switch to the right specialist assistant.'
          },
          {
            title: 'Model import',
            text: 'Import a compatible model or package and check for required components.'
          },
          { title: 'Model updates', text: 'Install a model version approved by your provider or IT team.' },
          {
            title: 'Local operation',
            text: 'Run a compatible model with the appropriate runtime on your own hardware.'
          },
          { title: 'Server operation', text: 'Connect to an approved model server at your organization.' },
          {
            title: 'Settings',
            text: 'Manage connections and the model options available to your profile in one place.'
          },
          {
            title: 'Data control',
            text: 'When selecting a profile, consider which services handle your questions, documents and knowledge sources.'
          }
        ]
      }
    ]
  },
  models: {
    title: 'Choose the right model for the job.',
    description:
      'A specialist AI combines a language model with a defined role. Depending on the profile, it can use approved knowledge sources or incorporate training on additional examples.',
    sections: [
      {
        title: 'Eight examples of specialist AI',
        text: 'These profiles illustrate possible uses. Model packages, knowledge sources and deployment options depend on the profile provided.',
        items: [
          model(
            'en',
            'CNC Expert',
            'Prepare questions about a setup drawing or locate relevant sections of a machine manual.',
            'CNC machining',
            'Profile with document retrieval',
            'Machine manuals, tooling catalogs, approved work documents',
            'Local or company server'
          ),
          model(
            'en',
            'Robotics Expert',
            'Look up an alert in the manual and gather relevant information for the maintenance team.',
            'Robotics and automation',
            'Language model with document retrieval',
            'Controller manuals, alert catalogs, interface documentation',
            'Local or company server'
          ),
          model(
            'en',
            'Engineering Expert',
            'Summarize approved requirements and list open points for a project discussion.',
            'Mechanical engineering and design',
            'Adapted language model with a specialist profile',
            'Specifications, design guidelines, project documents',
            'Local or company server'
          ),
          model(
            'en',
            'Purchasing Expert',
            'Compare supplier data sheets against internal requirements and prepare follow-up questions.',
            'Technical purchasing',
            'Profile with document retrieval',
            'Material master data, purchasing guidelines, approved quotations',
            'Company server or approved cloud'
          ),
          model(
            'en',
            'Quality Expert',
            'Organize information about a deviation and find the right templates for a quality report.',
            'Quality assurance',
            'Profile with document retrieval',
            'Inspection plans, guidelines, deviation report templates',
            'Local or company server'
          ),
          model(
            'en',
            'Software Expert',
            'Find internal API conventions and draft technical documentation that follows team standards.',
            'Software development',
            'Specialized language model with a defined profile',
            'Approved API documentation, architecture rules, coding conventions',
            'Local or approved cloud'
          ),
          model(
            'en',
            'Business Assistant',
            'Summarize an approved process or draft a task handover.',
            'Business operations',
            'General language model with a specialist profile',
            'Process descriptions, templates, approved operating procedures',
            'Company server or approved cloud'
          ),
          model(
            'en',
            'Custom company model',
            'Answer questions about your own machines, products or business processes.',
            'Company-specific tasks',
            'Adapted model with optional LoRA adapter or document retrieval',
            'Documents selected and approved by the company',
            'Local, company server or approved cloud'
          )
        ]
      },
      {
        title: 'How specialist models use knowledge',
        items: [
          {
            title: 'Specialist profile',
            text: 'Defines an assistant’s role, response style and available knowledge sources.'
          },
          {
            title: 'Document retrieval (RAG)',
            text: 'Finds relevant excerpts in approved documents and gives the model that context when it prepares an answer.'
          },
          {
            title: 'LoRA adapter',
            text: 'Adds a trained adjustment for a particular task to a compatible base model. The adapter and base model must both work with the intended runtime.'
          }
        ]
      }
    ]
  },
  packages: {
    title: 'WERK-AI model packages',
    description:
      'The proposed .werkai file format brings together the information needed to set up a specialist AI. Contents depend on the model and its intended deployment.',
    sections: [
      {
        title: 'What a package can contain',
        items: [
          {
            title: 'Model and base model',
            text: 'A trained model, a LoRA adapter or a reference to the required base model.'
          },
          {
            title: 'Specialist profile and model settings',
            text: 'A system prompt with basic instructions, a task profile and settings for running the model.'
          },
          {
            title: 'Approved knowledge',
            text: 'Approved content or links to designated knowledge sources. Access permissions continue to apply after import.'
          },
          {
            title: 'Version, license and compatibility',
            text: 'Information about the package version, usage rights and required model and runtime versions.'
          }
        ]
      },
      {
        title: 'From package to first chat',
        text: 'The proposed import process has five steps.',
        steps: true,
        items: [
          {
            title: 'Get the model package',
            text: 'Obtain the package from your provider or the appropriate team in your organization.'
          },
          { title: 'Import the package', text: 'Select the .werkai file in the import area.' },
          {
            title: 'Check compatibility',
            text: 'Check the required model, runtime, versions and permissions.'
          },
          {
            title: 'Set up the model',
            text: 'Install the matching base model or runtime components where required. API-based profiles require suitable access to the AI provider.'
          },
          {
            title: 'Start using the AI',
            text: 'Open the specialist profile and start a chat with its configured connection.'
          }
        ]
      }
    ]
  },
  useCases: {
    title: 'Put specialist knowledge to work.',
    description:
      'Industrial teams can use specialist AI to find approved documents, summarize technical information and prepare for everyday tasks.',
    sections: [
      {
        title: 'Examples from the workplace',
        items: [
          {
            title: 'Industry and production',
            text: 'Find the documents called out in an approved setup instruction and list questions for the production planning team.'
          },
          {
            title: 'Robotics and automation',
            text: 'Look up an alert in the relevant controller manual and gather the references for maintenance.'
          },
          {
            title: 'Mechanical engineering',
            text: 'Summarize specification requirements and compare approved project revisions before a review.'
          },
          {
            title: 'Purchasing and sales',
            text: 'Compare approved product data sheets, prepare questions for a supplier or find the internal procedure for creating a quote.'
          },
          {
            title: 'Company knowledge',
            text: 'Locate the current internal process description or assemble the relevant information for a handover.'
          },
          {
            title: 'Custom solutions',
            text: 'Set up an assistant that works with the approved terminology, documents and tasks of a particular team.'
          }
        ]
      },
      {
        title: 'An AI that fits your company.',
        text: 'A custom model can focus on your machines, production processes, technical manuals or internal knowledge. Other uses include your product range, purchasing, sales and engineering. WERK-AI Studio is designed to develop and evaluate those models. Approved models are intended for delivery to your team through WERK-AI Player.'
      }
    ]
  },
  privacy: {
    title: 'Know where your data is processed.',
    description:
      'Where questions, documents and replies are processed depends on the model connection and the knowledge services it uses. Check both before using confidential information.',
    sections: [
      {
        title: 'Where your data goes',
        items: [
          {
            title: 'Locally on your PC',
            text: 'With a local model runtime and local knowledge access, prompts, document excerpts and replies can be processed on the PC. Any connected external services continue to follow their own data paths.'
          },
          {
            title: 'On your company server',
            text: 'The configured server receives the data needed for your request. Your IT team determines which groups can access the server and which services it uses.'
          },
          {
            title: 'With an approved cloud provider',
            text: 'Depending on the setup, the provider receives prompts, relevant document excerpts and technical request data. Storage and retention depend on the service and its agreed terms.'
          }
        ]
      },
      {
        title: 'What companies decide before rollout',
        items: [
          {
            title: 'Approve specific knowledge sources',
            text: 'Roles and access permissions determine who can use a profile and its knowledge sources.'
          },
          {
            title: 'Account for confidentiality',
            text: 'Public, internal and especially sensitive information may require different approvals. Approval covers the model, document services and the path data takes between them.'
          },
          {
            title: 'Verify model packages',
            text: 'Obtain packages through approved channels. Check their origin, version, license and compatibility before use.'
          },
          {
            title: 'Protect credentials',
            text: 'Follow your IT team’s sign-in and key management procedures. Keep credentials out of chats, shared files and model packages.'
          }
        ]
      }
    ]
  },
  gettingStarted: {
    title: 'Your first chat with a specialist AI.',
    description:
      'Follow the planned setup for the Windows app. You will need the appropriate installer, a model runtime or server connection, and your approved model.',
    sections: [
      {
        title: 'Installation and setup',
        steps: true,
        items: [
          {
            title: 'Install Player',
            text: 'Obtain the approved Windows installer through the official release channel and follow the installation steps.'
          },
          { title: 'Open Player', text: 'Launch WERK-AI Player from the Windows Start menu.' },
          {
            title: 'Check your runtime or connection',
            text: 'Open the connection settings. Local models require a compatible runtime. Server or cloud profiles require the approved connection and any applicable credentials.'
          },
          {
            title: 'Import a model package',
            text: 'Choose the .werkai file provided by your provider or IT team and check compatibility. Install the specified base model if required.'
          },
          {
            title: 'Choose a model',
            text: 'Open the model library and select the configured specialist profile and its connection.'
          },
          {
            title: 'Start your first chat',
            text: 'Begin with a specific question about your task. Check available sources for technical claims.'
          }
        ]
      },
      {
        title: 'Day-to-day use',
        items: [
          {
            title: 'Use approved knowledge',
            text: 'Select documents or sources that you are authorized to access and approved to process with your chosen profile.'
          },
          {
            title: 'Adjust settings',
            text: 'Check the active connection and adjust the options available for your model.'
          },
          {
            title: 'Update a model',
            text: 'Get the approved version from the same trusted source and check package and runtime compatibility again.'
          },
          {
            title: 'Troubleshoot',
            text: 'For local operation, check the runtime and base model. For server or cloud operation, verify the connection and access. Have the model and runtime versions ready when contacting support.'
          }
        ]
      }
    ]
  },
  download: {
    title: 'WERK-AI Player for Windows',
    description:
      'The Windows installer is pending release. Version, Windows compatibility and system requirements will be provided with an approved release.',
    sections: [
      {
        title: 'Planned Windows files',
        text: 'These filenames show how Player is intended to be distributed.',
        items: [
          { title: 'WERK-AI-Player.exe', text: 'Proposed executable for the desktop application.' },
          { title: 'WERK-AI-Player-Setup.exe', text: 'Proposed installer for supported Windows PCs.' }
        ]
      },
      {
        title: 'Release information',
        text: 'Instructions for a released file will include its version, date, supported Windows versions, download size, system requirements, change history, SHA-256 checksum and installation steps.'
      },
      {
        title: 'Example models and model packages',
        text: 'Approved examples are pending release. Each published package will document its model type, license, compatibility and required runtime.'
      }
    ]
  },
  help: {
    title: 'Help with WERK-AI Player',
    description: 'Answers about setup, model packages, hardware and data processing.',
    faq: [
      {
        question: 'What is WERK-AI Player?',
        answer:
          'WERK-AI Player is planned as a standalone Windows app for ready-to-use or trained AI models and specialist profiles.'
      },
      {
        question: 'How do Studio and Player differ?',
        answer:
          'WERK-AI Studio is designed for model development, training, evaluation and export. WERK-AI Player is intended for people who work with the resulting models and profiles. Using them in Player is designed to work without a separate training environment.'
      },
      {
        question: 'Do I need to know how to code?',
        answer:
          'Player is intended for people without programming experience. Your IT team or model provider can prepare the appropriate runtime or server connection.'
      },
      {
        question: 'Can I run AI models locally?',
        answer:
          'Local operation is planned for compatible models. The model, runtime and required knowledge services determine which tasks can run locally.'
      },
      {
        question: 'Do I need a graphics card?',
        answer:
          'Hardware requirements depend on the size of the model, the runtime and how it is deployed. Some local models require a compatible GPU and enough graphics memory. Server and cloud profiles run the model on the respective service.'
      },
      {
        question: 'Can I use WERK-AI Player offline?',
        answer:
          'Offline use requires the model, runtime, knowledge sources and other required services to be available locally. External connections are required for cloud profiles and downloads.'
      },
      {
        question: 'Can I import my own models?',
        answer:
          'Importing compatible models and packages is planned. Supported formats, base models and runtimes will be documented with each release.'
      },
      {
        question: 'What is a .werkai package?',
        answer:
          'A .werkai file is a proposed package for a model or specialist profile. It may contain a model, reference or adapter, along with settings, knowledge sources, licensing and version information.'
      },
      {
        question: 'Can I use models with Ollama?',
        answer:
          'Ollama is a candidate for running local models. WERK-AI Player compatibility, supported versions and setup instructions require confirmation in a release.'
      },
      {
        question: 'Can I use OpenAI models?',
        answer:
          'An OpenAI profile requires confirmed Player support, suitable API access and approval for external processing. Release notes will list supported providers.'
      },
      {
        question: 'Can my company run its own model server?',
        answer:
          'A company server connection is planned. Your IT team sets the runtime, credentials and network permissions. Release information will list supported connections.'
      },
      {
        question: 'Where is my data processed?',
        answer:
          'Depending on your setup, processing can happen on your PC, on a company server or with an approved cloud provider. Check the connections separately for the language model, documents and knowledge sources.'
      },
      {
        question: 'Can I get a model trained for my company?',
        answer:
          'You can inquire about a custom AI solution. Its tasks, knowledge sources, permissions and deployment can be defined for your company.'
      },
      {
        question: 'How do I get model updates?',
        answer:
          'Model updates are intended to come from the provider or your company IT team. Check the version, source and compatibility before import.'
      },
      {
        question: 'Which Windows versions are supported?',
        answer:
          'Supported Windows versions and hardware requirements will be confirmed with the first published installer.'
      }
    ]
  },
  legal: {
    title: 'Legal notice',
    description:
      'This page is prepared for the website operator’s legal details. Verified information is pending before public operation.',
    sections: [
      {
        title: 'Operator details to be confirmed',
        items: [
          {
            title: 'Identity and address',
            text: 'The full legal name or company name, legal form and address for service.'
          },
          {
            title: 'Representative and contact',
            text: 'The authorized representative, email address and any other applicable contact details.'
          },
          {
            title: 'Additional details',
            text: 'Registration information, VAT identification number and other required details where applicable.'
          }
        ]
      }
    ]
  },
  privacyPolicy: {
    title: 'Privacy policy',
    description:
      'Draft information about this website. The responsible party, hosting details and final policy are pending before public operation.',
    sections: [
      {
        title: 'Data on this website',
        items: [
          {
            title: 'Accessing the website',
            text: 'The web server processes technical connection data when you open the site. Details about hosting, logging and retention depend on the final operating environment.'
          },
          {
            title: 'Product demo',
            text: 'The demo uses prepared examples in your browser. The browser handles your selections locally and sends no input to an AI model.'
          },
          {
            title: 'Product inquiries',
            text: 'The site processes form entries in your browser and opens a draft in your email app when a contact address is configured. If no address is configured, you can save your entries as a text file. If you send the message, your email service processes it.'
          },
          {
            title: 'Cookies and tracking',
            text: 'This website uses no cookies, advertising services or analytics.'
          }
        ]
      },
      {
        title: 'Details to complete before publication',
        text: 'The final policy needs the actual operator and contact details, hosting and logging practices, purposes, legal bases, recipients, retention periods and information about data subject rights.'
      }
    ]
  },
  licensing: {
    title: 'Licensing information',
    description: 'Pricing and binding license terms will be published with an approved offer.',
    sections: [
      {
        title: 'Potential product editions',
        text: 'Personal, Professional, Business and Enterprise are possible editions. Features and usage rights will be defined with the published offer.'
      },
      {
        title: 'Possible company services',
        text: 'Custom AI models, company model servers, specialized company knowledge, model updates, support and company integration may be available as part of a custom solution.'
      },
      {
        title: 'Model and content licenses',
        text: 'Models, adapters and knowledge sources can have their own usage terms. Refer to the terms of each approved package and provider.'
      }
    ]
  },
  terms: {
    title: 'Terms of use',
    description:
      'This page is prepared for future terms. The need for terms and their scope will be reviewed before the relevant services are published.',
    sections: [
      {
        title: 'Information to confirm before release',
        text: 'Provider details, scope, usage rights, conditions for supplied models and contact and support arrangements will be defined against the actual offer.'
      }
    ]
  },
  notFound: {
    title: 'This page could not be found.',
    description: 'Use the main navigation or return home to explore WERK-AI Player.'
  }
};

export const pages: Record<Language, Record<PageKey, Page>> = {
  de: german,
  en: english
};
