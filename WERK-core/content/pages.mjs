const locale = ([slug, title, description, sections = []]) => ({
  slug, title, description, sections: sections.map(([title, text]) => ({ title, text })),
});

const page = (id, parent, de, en, related = []) => ({ id, parent, de: locale(de), en: locale(en), related });

export const pages = [
  page('home', null,
    ['', 'WERK-CORE – Die digitale Zukunftsfabrik für Ihr Unternehmen', 'Vernetzen Sie Menschen, KI-Mitarbeiter und Unternehmensprozesse auf einer intelligenten Plattform.'],
    ['', 'WERK-CORE – The digital future factory for your business', 'Connect people, AI employees and business processes on one intelligent platform.']),

  page('platform', 'home',
    ['plattform', 'Eine Plattform für die operative Zusammenarbeit', 'WERK-CORE bündelt Aufgaben, Unternehmenschat und Abteilungsarbeit in einem digitalen Arbeitsplatz für mittelständische Unternehmen.', [
      ['Vom Eingang zum Vorgang', 'Handlungsbedarf entsteht oft in einem Postfach, einem Dokument oder einem Gespräch. Der Arbeitsplatz bringt Aufgaben und Zuständigkeiten zusammen, damit Teams den nächsten Schritt erkennen.'],
      ['Status der Plattform', 'WERK-CORE wird im internen Betreiberumfeld eingesetzt. Der Funktionsumfang für externe Unternehmen wird im Rahmen einer Demo und einer fachlichen Abstimmung geklärt.'],
    ]],
    ['platform', 'One platform for day-to-day operations', 'WERK-CORE brings tasks, company chat and departmental work together in a digital workspace for midsize companies.', [
      ['From incoming information to work in progress', 'An email, document or conversation can all call for action. The workspace connects the task with its owner so teams know what needs to happen next.'],
      ['Platform status', 'WERK-CORE is in internal operation. The scope available to other companies can be discussed through a demo and a review of the intended process.'],
    ]], ['features', 'ai-employees', 'workflow', 'departments', 'demo']),

  page('features', 'platform',
    ['funktionen', 'Funktionen und Produktstatus', 'Ein Überblick über belegte Funktionen im Betreiberbetrieb und den aktuellen Stand der Kundenfreigabe.'],
    ['features', 'Features and product status', 'An overview of features evidenced in internal operation and the current status of customer availability.'],
    ['chat', 'tasks', 'workflow', 'knowledge', 'roadmap', 'security']),

  page('ai-employees', 'platform',
    ['ki-mitarbeiter', 'KI-Mitarbeiter für Unternehmen', 'Rollenbezogene KI-Assistenz unterstützt Teams beim Einordnen von Informationen und bei der Vorbereitung von Arbeitsschritten.', [
      ['Was ist ein KI-Mitarbeiter?', 'Ein KI-Mitarbeiter ist ein digitales Assistenzsystem, das einen fachlichen Arbeitskontext erhält. Bei einer Anfrage kann es beispielsweise Angaben strukturieren und einen Bearbeitungsvorschlag vorbereiten. Menschen verantworten Entscheidungen und Freigaben.'],
      ['Mit einer klaren Aufgabe starten', 'Legen Sie fest, welche Informationen eine Assistenz sehen darf, welches Ergebnis sie vorbereiten soll und wer es prüft. Eine Anfrage auf Vollständigkeit zu prüfen ist ein guter Einstieg.'],
    ]],
    ['ai-employees', 'AI employees for business', 'Role-based AI assistance helps teams interpret information and prepare the next steps in their work.', [
      ['What is an AI employee?', 'An AI employee is a digital assistant that works within a defined business context. It can structure information from a request and prepare a proposed next step. People retain responsibility for decisions and approvals.'],
      ['Start with a defined task', 'Specify what the assistant may see, what it should prepare and who reviews the result. Checking requests for missing details is a practical starting point.'],
    ]], ['agents', 'departments', 'demo']),

  page('agents', 'platform',
    ['ki-agenten', 'KI-Agenten im Unternehmenskontext', 'KI-Agenten verbinden Aufgaben mit Arbeitskontext und verfügbaren Werkzeugen. WERK-CORE richtet die Assistenz an Rollen und Arbeitsbereichen aus.', [
      ['Rollen und Übergaben', 'Ein Vorgang kann mehrere fachliche Perspektiven benötigen. Ein Multi-Agenten-System teilt solche Rollen auf und gestaltet die Übergabe zwischen ihnen. In WERK-CORE hängt der konkrete Ablauf von den konfigurierten Rollen, Berechtigungen und freigegebenen Workflows ab.'],
      ['Aktionen und Grenzen', 'Zwischen einem Entwurf und einer externen Aktion liegt ein fachlicher Freigabepunkt. Welche Agentenwerkzeuge und Aktionen in einer Installation aktiv sind, muss je Einsatz geprüft werden.'],
    ]],
    ['ai-agents', 'AI agents in a business context', 'AI agents connect tasks with relevant context and tools. WERK-CORE aligns assistance with business roles and workspaces.', [
      ['Roles and handoffs', 'A case may need input from several specialist roles. A multi-agent system assigns those roles and defines how they pass work between them. In WERK-CORE, the process depends on configured roles, permissions and approved workflows.'],
      ['Actions and boundaries', 'A review step separates a draft from an external action. Check which tools and actions are enabled in the intended installation.'],
    ]], ['ai-employees', 'multi-agent', 'workflow', 'security', 'insights']),

  page('multi-agent', 'platform',
    ['multi-agenten-systeme', 'Multi-Agenten-Systeme für Unternehmensprozesse', 'Fachliche Agenten teilen die Vorbereitung eines Vorgangs auf. Aufgabenstellung, Prüfung und Freigabe bleiben nachvollziehbar.', [
      ['Belegter Ablauf aus dem Einkauf', 'In einem abgenommenen E-Mail-Ablauf plant die digitale Einkaufsleitung die Bearbeitung einer Lieferantenanfrage. Eine Fachassistenz wertet den Vorgang aus. Die digitale Einkaufsleitung prüft die Ausarbeitung im Workflow, der Aufgabe und Versandentwurf vorbereitet.'],
      ['Vor einer externen Aktion', 'Der Ablauf verwendet konfigurierte Postfächer und Freigaben. Die zuständige Person prüft die fachlichen Angaben und den Versand. Die Einrichtung entscheidet, welche Rollen und Aktionen für einen Vorgang aktiviert sind.'],
    ]],
    ['multi-agent-systems', 'Multi-agent systems for business processes', 'Specialist agents divide the preparation of a case into defined steps, with traceability for instructions, review and approval.', [
      ['An evidenced procurement workflow', 'In an accepted email workflow, the digital procurement lead plans how to handle a supplier inquiry. A specialist assistant analyses the case. The digital lead reviews the result in the workflow, which prepares a task and an outgoing draft.'],
      ['Before an external action', 'The workflow uses configured mailboxes and approvals. The responsible person checks the business details and release. Setup determines which roles and actions are enabled for a case.'],
    ]], ['agents', 'workflow', 'purchasing', 'security']),

  page('workflow', 'platform',
    ['workflow-automatisierung', 'KI-Workflow-Automatisierung', 'Strukturieren Sie wiederkehrende Arbeit mit Auslösern, Bearbeitungsschritten, Zuständigkeiten und Freigaben.', [
      ['Wie ein Ablauf entsteht', 'Definierte Schritte verbinden zum Beispiel einen Eingang mit einer Prüfung und einer Aufgabe. Der Workflow-Manager dient zum Modellieren und Testen von Abläufen im Betreiberbetrieb. Verfügbare Auslöser und Aktionen hängen von der jeweiligen Installation ab.'],
      ['Wo Menschen eingreifen', 'Eine Lieferantenanfrage lässt sich als Entwurf vorbereiten und zur Sichtung an den Einkauf geben. Vor einem Versand prüft die zuständige Person Kontaktdaten, Inhalt und Zweck.'],
    ]],
    ['workflow-automation', 'AI workflow automation', 'Structure repeatable work with triggers, processing steps, owners and approvals.', [
      ['How a workflow takes shape', 'Defined steps can connect an incoming request to a review and a task. The workflow manager models and tests workflows in internal operation. Available triggers and actions depend on the installation.'],
      ['Where people step in', 'A supplier inquiry can become a draft assigned to procurement for review. Before sending it, the responsible person checks recipient details, content and purpose.'],
    ]], ['demo', 'agents', 'integrations', 'security']),

  page('knowledge', 'platform',
    ['wissensmanagement', 'Unternehmenswissen im Arbeitskontext', 'Wissensquellen unterstützen die Recherche und die Vorbereitung von Antworten im jeweiligen Arbeitsbereich.', [
      ['Quellen mit Zuständigkeit', 'Legen Sie fest, wer eine Quelle pflegt, wann sie überprüft wird und wer darauf zugreifen darf. Für eine Arbeitsanweisung ist die Gültigkeit ebenso wichtig wie der Inhalt.'],
      ['Antworten überprüfen', 'Ein Textentwurf kann Fundstellen zusammenfassen. Prüfen Sie Version und Geltungsbereich der Originalquelle, bevor die Antwort in einen Auftrag oder eine Anweisung einfließt. Die technische Umsetzung des Abrufs hängt vom Einsatzstand ab.'],
    ]],
    ['knowledge-management', 'Business knowledge in context', 'Knowledge sources support research and help people prepare answers within the relevant workspace.', [
      ['Give each source an owner', 'Decide who maintains a source, when it needs reviewing and who can access it. For work instructions, knowing which version is valid matters as much as the wording.'],
      ['Verify the answer', 'A draft can summarise relevant passages. Check the original source for version and scope before using it in an order or work instruction. The technical scope of retrieval depends on the deployment.'],
    ]], ['chat', 'technology', 'insights']),

  page('chat', 'platform',
    ['unternehmenschat', 'Unternehmenschat für fachliche Arbeit', 'Besprechen Sie einen Vorgang mit KI-Assistenz im Arbeitskontext und bereiten Sie daraus einen nächsten Schritt vor.', [
      ['Fragestellung mit Kontext', 'Ein Chat kann beim Zusammenfassen einer Anfrage oder beim Formulieren eines Entwurfs helfen. Für die spätere Bearbeitung sind Verantwortung, Quelle und Entscheidung im Vorgang festzuhalten.'],
    ]],
    ['company-chat', 'Company chat for business work', 'Use AI assistance to discuss a case in context and prepare a next step.', [
      ['Ask with context', 'Chat can help summarise a request or prepare a draft. Record ownership, the source and the decision in the case so colleagues can follow it later.'],
    ]], ['tasks', 'ai-employees', 'knowledge']),

  page('tasks', 'platform',
    ['aufgabenmanagement', 'Aufgabenmanagement mit Zuständigkeit', 'Machen Sie Arbeitsschritte, Verantwortliche und offene Entscheidungen an einem Ort sichtbar.', [
      ['Eine prüfbare Übergabe', 'Eine Aufgabe ist leichter zu übernehmen, wenn Ausgangslage, erwartetes Ergebnis und Termin klar sind. Ein Anfrageteam kann zum Beispiel die technische Klärung an die Arbeitsvorbereitung übergeben und den offenen Punkt verfolgen.'],
    ]],
    ['task-management', 'Task management with clear ownership', 'See work steps, ownership and open decisions together.', [
      ['Give the next team a clear handoff', 'A task is easier to take on when it states the context, expected result and deadline. For example, an intake team can hand a technical question to production planning and track what remains open.'],
    ]], ['workflow', 'departments', 'demo']),

  page('departments', 'home',
    ['abteilungen', 'Digitale Abteilungen und ihre Aufgaben', 'Abteilungsbezogene Arbeitsbereiche bündeln Zuständigkeiten und machen Übergaben sichtbar. Die Szenarien zeigen mögliche Einsätze im Arbeitsalltag.', [
      ['Beispiele im Betreiberbetrieb', 'Für Einkauf, Vertrieb und Sekretariat liegen Nachweise für einzelne Abläufe vor. Auch Entwürfe mit Prüfung für Social Media und unterstützende Arbeit in der Rechtsabteilung sind in internen Abnahmen dokumentiert. Eine Freigabe für weitere Unternehmen erfolgt gesondert.'],
      ['Weitere Fachbereiche in Erprobung', 'Für Personal, Marketing und IT-Administration liegen lokale Entwicklungsnachweise vor. Typische Ansatzpunkte sind interne Verwaltungsaufgaben, die Vorbereitung von Kampagnen und die Bearbeitung von Serviceanfragen.'],
    ]],
    ['departments', 'Digital departments and their responsibilities', 'Department workspaces organise responsibilities and make handoffs visible. These scenarios illustrate possible uses in day-to-day operations.', [
      ['Examples from internal operation', 'Individual processes have been evidenced for procurement, sales and the office team. Internal acceptance records also cover reviewed social media drafts and assistance for the legal department. Availability for other companies requires separate approval.'],
      ['Other areas in testing', 'HR, marketing and IT administration have local development evidence. Typical starting points include internal administration, campaign preparation and handling service requests.'],
    ]],
    ['secretariat', 'purchasing', 'sales', 'tasks', 'agents']),

  page('secretariat', 'departments',
    ['sekretariat', 'KI-Assistenz im Sekretariat', 'Ein Einsatzszenario für die Koordination eingehender Anfragen und die Vorbereitung interner Übergaben.', [
      ['Beispiel: eine Anfrage einordnen', 'Aus einer eingehenden Anfrage lassen sich Anlass, Antwortbedarf und Zuständigkeit als Entwurf strukturieren. Das Sekretariat prüft die Einordnung und übergibt den Vorgang an die passende Stelle.'],
    ]],
    ['secretariat', 'AI assistance for the office team', 'An example of organising incoming requests and preparing internal handoffs.', [
      ['Example: classifying an inquiry', 'The assistant can draft a summary covering the reason for the inquiry, whether it needs a response and who might own it. The office team checks the draft and assigns the case.'],
    ]], ['departments', 'chat', 'demo']),

  page('purchasing', 'departments',
    ['einkauf', 'KI-Assistenz im Einkauf', 'Ein Einsatzszenario für Lieferantenanfragen, strukturierte Angebotsdaten und interne Freigaben.', [
      ['Beispiel: Angebote vergleichbar machen', 'Der Einkauf prüft, ob Mengen, Liefertermine und Preisbasis übereinstimmen. Eine Assistenz kann Unterschiede zur weiteren Prüfung markieren. Die Auswahl und Bestellung bleiben in der Verantwortung des Einkaufs.'],
    ]],
    ['procurement', 'AI assistance for procurement', 'An example covering supplier inquiries, structured quotation data and internal review.', [
      ['Example: making quotations comparable', 'Procurement checks whether quantities, delivery dates and pricing assumptions match. An assistant can flag discrepancies for review. The buyer remains responsible for selection and ordering.'],
    ]], ['departments', 'workflow', 'demo']),

  page('sales', 'departments',
    ['vertrieb', 'KI-Assistenz im Vertrieb', 'Ein Einsatzszenario für die Sichtung, fachliche Klärung und Übergabe von Kundenanfragen.', [
      ['Beispiel: offene Angebotsangaben erkennen', 'Eine Assistenz kann aus einer Anfrage Menge, Liefertermin und vorhandene Unterlagen zusammenstellen. Der Vertrieb prüft fehlende Angaben und entscheidet, welche Rückfragen an den Kunden gehen.'],
    ]],
    ['sales', 'AI assistance for sales', 'An example covering triage, technical clarification and handoff of customer inquiries.', [
      ['Example: finding gaps in a quotation request', 'An assistant can compile quantities, delivery dates and available documents from a request. Sales checks missing details and decides what to ask the customer.'],
    ]], ['departments', 'tasks', 'demo']),

  page('solutions', 'home',
    ['loesungen', 'KI für den Mittelstand', 'Einsatzszenarien für produzierende Unternehmen, Maschinenbau, CNC-Fertigung, Dienstleister und Geschäftsführung.', [
      ['Produktion, Maschinenbau und CNC-Fertigung', 'Vor der Angebotsfreigabe prüfen Vertrieb und Arbeitsvorbereitung gemeinsam den Zeichnungsstand, Liefertermin und die zu klärenden Anforderungen. Ein digitaler Vorgang hält diese Rückfragen nachvollziehbar.'],
      ['Dienstleistungsunternehmen', 'Ein Team kann Anfragen nach Fachgebiet und Frist einordnen, fehlende Unterlagen nachhalten und die Antwort zur Sichtung vorlegen.'],
      ['Geschäftsführung', 'Starten Sie mit einem Prozess, der einen eindeutigen Eingang und eine verantwortliche Person hat. Messen Sie Rückfragen, Übergabezeit und Nacharbeit, bevor Sie den Einsatz erweitern.'],
    ]],
    ['solutions', 'AI for midsize businesses', 'Use cases for manufacturers, machine builders, CNC shops, service businesses and management teams.', [
      ['Manufacturing, machinery and CNC machining', 'Before a quotation goes out, sales and production planning review drawing revisions, delivery dates and open requirements together. A digital case records those questions for everyone involved.'],
      ['Service companies', 'A team can sort inquiries by specialism and deadline, track missing documents and prepare a response for review.'],
      ['Management', 'Start with a process that has a clear intake point and a named owner. Measure follow-up questions, handoff time and rework before expanding.'],
    ]], ['departments', 'demo', 'insights']),

  page('technology', 'home',
    ['technologie', 'Technologie für KI-gestützte Geschäftsprozesse', 'API, Workflow-Laufzeit und KI-Assistenz bilden die technische Grundlage für den WERK-CORE-Arbeitsplatz.', [
      ['KI-Modelle und Kontext', 'Welche Modelloptionen im konkreten Einsatz vorhanden sind, hängt von Installation und Konfiguration ab. Vor einer Anbindung sollten Datenkategorien, Herkunft, Aufbewahrung und Zugriff geprüft werden.'],
      ['Wissensabruf und MCP', 'RAG ergänzt eine Modellanfrage um ausgewählte Inhalte aus Quellen. MCP standardisiert den Zugriff auf bereitgestellte Werkzeuge oder Ressourcen. Beide Konzepte erfordern eine fachliche und technische Prüfung der verfügbaren Quellen und Rechte.'],
    ]],
    ['technology', 'Technology for AI-assisted business processes', 'An API, workflow runtime and AI assistance underpin the WERK-CORE workspace.', [
      ['AI models and context', 'Model options depend on the installation and its configuration. Review data types, provenance, retention and access before enabling a model.'],
      ['Knowledge retrieval and MCP', 'RAG adds selected source material to a model request. MCP standardises access to exposed tools or resources. Both rely on reviewing sources and permissions for the intended use.'],
    ]], ['integrations', 'security', 'knowledge', 'workflow']),

  page('integrations', 'technology',
    ['integrationen', 'Integrationen und Schnittstellen', 'Welche Anbindungen im Betreiberumfeld existieren und welche Fragen bei der Einrichtung zu klären sind.', [
      ['Native Anbindungen und Konfiguration', 'IMAP-Eingang und kontrollierter SMTP-Versand sind für einen Einkaufsablauf im Betreiberbetrieb belegt. Microsoft-365-Kalender benötigen eine eingerichtete Entra-Anwendung und die erforderlichen Zustimmungen.'],
      ['API und getestete Connectoren', 'Die Anwendung bietet APIs und signierte Workflow-Webhooks für ausgewählte Vorgänge. Für MCP und den lesenden Abruf eines Auftragsstatus aus step2calc liegen isolierte technische Tests vor. Die Freigabe für eine Kundeninstallation steht gesondert an. ERP-, CRM-, Dateiserver- und WERK-AI-Anbindungen erfordern eine eigene Integrationsprüfung.'],
    ]],
    ['integrations', 'Integrations and interfaces', 'Connections evidenced in the operator environment and questions to resolve during setup.', [
      ['Native connections and setup', 'An internal procurement workflow uses IMAP intake and controlled SMTP delivery. Microsoft 365 calendars require a configured Entra application and the necessary consent.'],
      ['API and tested connectors', 'The application provides APIs and signed workflow webhooks for selected operations. MCP and read-only order status retrieval from step2calc have isolated technical tests. Use in a customer installation requires separate approval. ERP, CRM, file servers and WERK-AI need a specific integration review.'],
    ]], ['technology', 'security', 'contact']),

  page('security', 'technology',
    ['datensicherheit', 'Datensicherheit und KI-Governance', 'Rollen, Freigaben und nachvollziehbare Aktionen sind Teil der technischen und organisatorischen Prüfung bei der Einführung.', [
      ['Identitäten, Rollen und Mandanten', 'Der Betreiberstand enthält Anmeldung, Rollen und Organisationsgrenzen. Welche Datenpfade je Installation getrennt werden und welche Berechtigungen greifen, ist im konkreten Einsatz zu prüfen.'],
      ['Freigabe und Nachvollziehbarkeit', 'Die Anwendung kennt für ausgewählte Abläufe Prüfschritte, Entwürfe und protokollierte Ereignisse. Eine fachliche Freigabe bleibt insbesondere bei externen Aktionen, finanziellen, rechtlichen oder personalbezogenen Entscheidungen erforderlich.'],
      ['Daten und Werkzeuge begrenzen', 'Eingehende Nachrichten, Dokumente und Webseiten können Anweisungen enthalten, die eine Assistenz fehlleiten. Beschränken Sie Zugriff und Werkzeugrechte auf den Vorgang und prüfen Sie sensible Ausgaben und externe Aktionen. Hosting, Modellanbieter, Verschlüsselung, Löschung und Aufbewahrung sind je Einsatz zu klären.'],
    ]],
    ['data-security', 'Data security and AI governance', 'Roles, approvals and traceable actions are part of the technical and organisational review before deployment.', [
      ['Identity, roles and organisations', 'The operator build includes login, roles and organisation boundaries. Review which data paths are isolated and which permissions apply in the intended installation.'],
      ['Review and traceability', 'Selected workflows expose review steps, drafts and recorded events. Human approval is important for external actions and financial, legal or employment decisions.'],
      ['Limit data and tools', 'Incoming messages, documents and webpages can contain instructions that misdirect an assistant. Limit data and tool access to what the case needs, and review sensitive output and external actions. Confirm hosting, model providers, encryption, deletion and retention for each deployment.'],
    ]], ['technology', 'integrations', 'privacy', 'contact']),

  page('demo', 'home',
    ['demo', 'WERK-CORE in einer Demo kennenlernen', 'Verfolgen Sie einen Beispielvorgang mit synthetischen Daten oder fragen Sie eine geführte Produktvorstellung an.'],
    ['demo', 'Get to know WERK-CORE in a demo', 'Follow a sample case with synthetic data or request a guided product walkthrough.'],
    ['platform', 'workflow', 'contact']),

  page('login', 'home',
    ['login', 'Anmeldung für bestehende Nutzer', 'Öffnen Sie den WERK-CORE-Arbeitsplatz mit dem von Ihrem Betreiber eingerichteten Zugang.', [
      ['Softwarezugang', 'Der Anmeldelink öffnet die separate WERK-CORE-Anwendung. Für Zugang, Berechtigungen und technische Unterstützung wenden Sie sich an Ihren Betreiber oder den technischen Kontakt.'],
    ]],
    ['login', 'Sign in for existing users', 'Open the WERK-CORE workspace with the access provided by your operator.', [
      ['Application access', 'The sign-in link opens the separate WERK-CORE application. For access, permissions or technical support, contact your operator or our technical contact.'],
    ]], ['contact', 'roadmap']),

  page('contact', 'home',
    ['kontakt', 'Kontakt zu WERK-CORE', 'Wählen Sie den passenden Kontakt für Produktfragen, Demo-Anfragen, technische Unterstützung oder Datenschutz.'],
    ['contact', 'Contact WERK-CORE', 'Choose the appropriate contact for product questions, demo requests, technical support or privacy.'],
    ['demo', 'company', 'privacy']),

  page('insights', 'home',
    ['wissen', 'Wissen über KI im Unternehmen', 'Fachartikel zu KI-Mitarbeitern, Agenten, Workflows und sicheren Einführungen im Mittelstand.'],
    ['insights', 'Practical insights on AI for business', 'Articles on AI employees, agents, workflows and responsible adoption in midsize companies.']),

  page('faq', 'insights',
    ['faq', 'Häufige Fragen zu WERK-CORE', 'Antworten zu Produktstatus, Softwarezugang, Demo, Integrationen und Daten.', [
      ['Kann ich WERK-CORE schon kaufen?', 'WERK-CORE befindet sich im internen Betreiberbetrieb. Geschäftskunden können eine Demo anfragen. Ein öffentlicher Kauf- oder Registrierungsprozess ist derzeit nicht freigegeben.'],
      ['Welche Funktionen sehe ich in der Demo?', 'Die Website zeigt einen simulierten Vorgang. In einer geführten Vorstellung kann der zum Prozess passende Produktumfang besprochen werden.'],
      ['Wo erhalte ich Hilfe?', 'Bestehende Nutzer wenden sich zuerst an ihren Betreiber. Für technische Rückfragen steht der technische WERK-CORE-Kontakt zur Verfügung.'],
    ]],
    ['faq', 'Frequently asked questions about WERK-CORE', 'Answers about product status, access, demos, integrations and data.', [
      ['Can I buy WERK-CORE now?', 'WERK-CORE is in internal operation. Business customers can request a demo. Public purchasing and registration are pending release.'],
      ['What does the demo show?', 'The site offers a simulated case. In a guided walkthrough, we can discuss the product scope relevant to your process.'],
      ['Where can I get help?', 'Existing users should start with their operator. The WERK-CORE technical contact can assist with technical questions.'],
    ]], ['demo', 'login', 'contact']),

  page('roadmap', 'insights',
    ['roadmap', 'Produktstand und nächste Schritte', 'Welche Produktreife heute belegt ist und welche Entscheidungen eine breitere Verfügbarkeit voraussetzt.', [
      ['Betreiberbetrieb', 'Arbeitsplatz, Aufgaben, Chat und ausgewählte Workflows werden im Betreiberumfeld eingesetzt. Art und Umfang der Funktionen hängen von Version und Konfiguration ab.'],
      ['Kundenfreigabe', 'Zugang für neue Unternehmen, öffentlicher Lizenzumfang und verbindliche Termine werden nach Produkt- und Betriebsfreigabe kommuniziert.'],
    ]],
    ['roadmap', 'Product status and next steps', 'Where the product stands today and what needs to be decided before wider availability.', [
      ['Internal operation', 'The workspace, tasks, chat and selected workflows are used in the operator environment. The exact feature set depends on version and configuration.'],
      ['Customer availability', 'Access for new companies, public licensing terms and confirmed dates will be communicated after product and operational approval.'],
    ]], ['features', 'demo', 'changelog']),

  page('changelog', 'insights',
    ['changelog', 'Website-Changelog', 'Versionshinweise zur eigenständigen WERK-CORE-Website.', [['1.0.0', 'Eigenständiger Website-Build mit deutschen und englischen Inhalten, Wissensbereich und interaktiver Prozess-Simulation.']]],
    ['changelog', 'Website changelog', 'Release notes for the standalone WERK-CORE website.', [['1.0.0', 'Standalone site build with German and English content, an article library and an interactive workflow simulation.']]], ['roadmap', 'contact']),

  page('company', 'home',
    ['unternehmen', 'Über WERK-CORE', 'WERK-CORE entsteht für die operative Zusammenarbeit in mittelständischen und produzierenden Unternehmen.', [
      ['Von der betrieblichen Aufgabe zur Plattform', 'Im Zentrum steht die Arbeit an konkreten Vorgängen. Informationen, fachliche Zuständigkeiten und kontrollierte KI-Unterstützung sollen beim Übergang zwischen Teams zusammenbleiben.'],
    ]],
    ['company', 'About WERK-CORE', 'WERK-CORE is built for day-to-day collaboration in midsize and manufacturing companies.', [
      ['Build around real work', 'The platform centres on the case at hand and keeps information, responsibilities and supervised AI support connected as work moves between teams.'],
    ]], ['platform', 'contact']),

  page('imprint', 'home',
    ['impressum', 'Impressum', 'Anbieterkennzeichnung der WERK-CORE-Website.'],
    ['legal-notice', 'Legal notice', 'Publisher information for the WERK-CORE website.']),

  page('privacy', 'home',
    ['datenschutz', 'Datenschutz', 'Informationen zum Datenschutz auf der WERK-CORE-Website.'],
    ['privacy', 'Privacy notice', 'Privacy information for the WERK-CORE website.']),
];

export const contacts = [
  ['Allgemeine Fragen', 'General questions', 'posteingang'],
  ['Interesse an WERK-CORE', 'Product inquiries', 'vertrieb'],
  ['Technische Fragen', 'Technical questions', 'it'],
  ['Zusammenarbeit und Projekte', 'Collaboration and projects', 'projekte'],
  ['Lieferanten', 'Suppliers', 'einkauf'],
  ['Rechnungen', 'Invoices', 'finanzen'],
  ['Datenschutz', 'Privacy', 'datenschutz'],
];
