const section = (title, text) => ({ title, text });
const source = (label, url) => ({ label, url });

const ragPaper = source('Lewis et al., Retrieval-Augmented Generation (NeurIPS 2020)', 'https://arxiv.org/abs/2005.11401');
const mcpSpec = 'https://modelcontextprotocol.io/specification/latest';
const nistProfile = source('NIST AI 600-1, Generative Artificial Intelligence Profile', 'https://doi.org/10.6028/NIST.AI.600-1');

function article(id, related, de, en) {
  return { id, de: { ...de, related }, en: { ...en, related } };
}

export const articles = [
  article('ai-employees-guide', ['ai-agents-guide', 'suitable-tasks', 'human-ai'], {
    slug: 'ki-mitarbeiter',
    title: 'Was sind KI-Mitarbeiter?',
    description: 'KI-Mitarbeiter sind Softwareassistenten mit einer definierten Rolle. Sie bereiten wiederkehrende Aufgaben vor und übergeben ihre Ergebnisse an das zuständige Team.',
    sections: [
      section('Eine Rolle in Software übersetzen', 'Eine Rolle beschreibt den Zweck, die erlaubten Daten und das erwartete Ergebnis. Ein digitaler Assistent im Sekretariat könnte eine Nachricht einordnen, eine Rückfrage entwerfen und eine Aufgabe vorbereiten. Das Team legt fest, welche Postfächer und Vorlagen dazu gehören und wer die Ergebnisse übernimmt. Geschäftliche Zusagen und Entscheidungen bleiben beim zuständigen Menschen.'),
      section('Beispiel aus dem Anfrageeingang', 'In einem fiktiven Betrieb schickt ein Kunde eine Anfrage für 40 Drehteile. Der Assistent erfasst Stückzahl und Wunschtermin und markiert die fehlende Zeichnungsrevision. Anschließend bereitet er einen Entwurf für die Rückfrage vor. Der Vertrieb sieht Ausgangsmail und Entwurf zusammen, prüft den Empfänger und entscheidet über den Versand.'),
      section('Die Rolle vor dem Einsatz abnehmen', 'Schreiben Sie eine einseitige Rollenbeschreibung mit typischen Eingängen, erwarteter Ausgabe und Übergabepunkt. Testen Sie auch unvollständige und falsch zugeordnete Nachrichten. Eine Rolle ist im Alltag greifbar, wenn das zuständige Team die Ausgabe zügig prüfen kann und für Fehler einen eindeutigen Rückweg kennt.'),
    ],
  }, {
    slug: 'ai-employees',
    title: 'What are AI employees?',
    description: 'AI employees are software assistants with a defined role. They prepare recurring tasks and hand their results over to the responsible team.',
    sections: [
      section('Define the role in software', 'A role specifies the purpose, permitted data and expected output. A digital office assistant might classify a message, draft a follow-up and prepare a task. The team defines which mailboxes and templates are in scope and who owns the result. The responsible person retains authority over business decisions and commitments.'),
      section('Example from an enquiry inbox', 'In a fictional manufacturer, a customer requests 40 turned parts. The assistant captures the quantity and requested date and flags the missing drawing revision. It then prepares a follow-up draft. Sales reviews the original message alongside the draft, checks the recipient and decides whether to send it.'),
      section('Accept the role before rollout', 'Write a one-page role description with typical inputs, an expected output and a handover point. Test incomplete and misrouted messages too. A role is practical when the responsible team can review the output quickly and knows how to correct mistakes.'),
    ],
  }),
  article('ai-agents-guide', ['ai-employees-guide', 'multi-agent-guide', 'agent-safety'], {
    slug: 'ki-agenten',
    title: 'Wie funktionieren KI-Agenten?',
    description: 'Ein KI-Agent bearbeitet ein Ziel innerhalb definierter Grenzen. Ein Modell verarbeitet Kontext, und die Anwendung prüft, welche Werkzeuge oder nächsten Schritte zugelassen sind.',
    sections: [
      section('Vom Auftrag zum Ergebnis', 'Ein Agent erhält eine Aufgabe, beispielsweise eine Eingangsnotiz zu strukturieren. Er kann Kontext lesen, einen nächsten Schritt vorschlagen und das Ergebnis eines erlaubten Werkzeugs erneut auswerten. Die Anwendung prüft dabei Identität und Rechte. Sie bestimmt auch, wie viele Schritte erlaubt sind und wann der Lauf an einen Menschen übergeben wird.'),
      section('Beispiel aus dem Kundenservice', 'Ein fiktiver Ersatzteilservice erhält eine unvollständige Anfrage. Der Agent liest die freigegebene Tabelle mit Produktfamilien und sucht nach der genannten Seriennummer. Wenn zwei Treffer passen, erstellt er eine Aufgabe mit beiden Quellen und der offenen Frage. Die Zuordnung bleibt offen, bis der Service die korrekte Maschine bestätigt.'),
      section('Werkzeuge nur für den definierten Zweck', 'Eine Produktsuche braucht Lesezugriff auf einen Katalog. Sie braucht keine Rechte zum Ändern von Stammdaten oder Versenden von Nachrichten. Dokumentieren Sie pro Werkzeug Datenumfang, erlaubte Parameter und Fehlermeldungen. Eine begrenzte Laufzeit und eine Übergabe bei fehlenden Informationen machen das Verhalten im Betrieb besser vorhersehbar.'),
    ],
  }, {
    slug: 'ai-agents',
    title: 'How do AI agents work?',
    description: 'An AI agent works towards a goal within defined limits. A model interprets context, and the application verifies which tools or next steps are permitted.',
    sections: [
      section('From assignment to output', 'An agent receives an assignment such as organising an incoming note. It can read context, propose the next step and interpret the result of a permitted tool. The application checks identity and permissions. It also sets a step limit and determines when to hand the run over to a person.'),
      section('Example from customer service', 'A fictional spare-parts team receives an incomplete enquiry. The agent reads an approved product-family table and looks up the serial number. If two records match, it creates a task containing both sources and the open question. The link stays unresolved until the service team confirms the machine.'),
      section('Scope tools to their purpose', 'Looking up products requires read access to a catalogue. Keep master-data editing and outbound messaging outside that tool’s scope. Record the data boundaries, accepted parameters and failure responses for each tool. A time limit and a handover for missing information make behaviour more predictable in operation.'),
    ],
  }),
  article('multi-agent-guide', ['ai-agents-guide', 'process-automation', 'approvals-guide'], {
    slug: 'multi-agenten-systeme',
    title: 'Was ist ein Multi-Agenten-System?',
    description: 'In einem Multi-Agenten-System arbeiten mehrere spezialisierte Softwareagenten an einem Vorgang. Klare Übergaben halten Teilergebnisse, Zuständigkeiten und Grenzen nachvollziehbar.',
    sections: [
      section('Warum Arbeit auf mehrere Rollen verteilen?', 'Spezialisierte Rollen sind sinnvoll, wenn Teilaufgaben getrennte Datenzugriffe oder Fachregeln haben. Ein koordinierender Ablauf legt die Reihenfolge fest und führt Ergebnisse zusammen. Eine Recherche-Rolle kann etwa freigegebene Spezifikationen lesen, während die Vertriebsrolle nur den daraus freigegebenen Auszug erhält.'),
      section('Beispiel über drei Abteilungen', 'Für eine fiktive Gehäuseanfrage extrahiert eine Rolle Material, Stückzahl und Terminwunsch. Eine zweite sammelt die technischen Fragen der Arbeitsvorbereitung. Eine dritte erstellt eine Übersichtsnotiz für den Vertrieb. Jede Übergabe enthält Vorgangsnummer, benötigte Daten, Quelle und offene Punkte. Eine verantwortliche Person entscheidet, ob die Anfrage ausreichend geklärt ist.'),
      section('Übergaben auf Widersprüche prüfen', 'Legen Sie ein gemeinsames Ausgabeformat und einen Abbruchzustand fest. Wenn Teilaufgaben zwei Zeichnungsstände melden, bleibt der Vorgang offen. Ein Testlauf sollte doppelte Übergaben, fehlende Antworten und widersprüchliche Ergebnisse abdecken. Für einen geradlinigen Prozess mit wenigen Entscheidungen reicht oft ein einzelner Ablauf mit festen Regeln.'),
    ],
  }, {
    slug: 'multi-agent-systems',
    title: 'What is a multi-agent system?',
    description: 'In a multi-agent system, several specialised software agents work on one case. Explicit handovers make partial results, responsibilities and boundaries clear.',
    sections: [
      section('Why divide work across roles?', 'Specialised roles make sense when subtasks require separate access rights or domain rules. A coordinating workflow sets the order and brings the results together. A research role might read approved specifications, while a sales role receives only the approved extract.'),
      section('Example spanning three teams', 'For a fictional housing enquiry, one role extracts material, quantity and requested date. A second assembles technical questions for production planning. A third drafts a summary for sales. Each handover includes a case reference, required data, source and open issues. A responsible person decides whether the enquiry is sufficiently clear.'),
      section('Check handovers for disagreements', 'Define a common output format and a stop state. If subtasks report two drawing revisions, keep the case open. Test duplicate handovers, missing responses and contradictory results. For a straightforward process with few decisions, a single rules-based workflow is often sufficient.'),
    ],
  }),
  article('process-automation', ['suitable-tasks', 'approvals-guide', 'sme-adoption'], {
    slug: 'geschaeftsprozesse-automatisieren',
    title: 'Geschäftsprozesse mit KI automatisieren',
    description: 'Gute KI-Workflows kombinieren eindeutige Prozessregeln mit begrenzten Modellaufgaben. So bleiben Ausnahmen sichtbar und Freigaben nachvollziehbar.',
    sections: [
      section('Den Ablauf vom Ergebnis her beschreiben', 'Benennen Sie zuerst, was am Ende vorliegen soll, etwa ein geprüfter Anfragevorgang. Schreiben Sie dann Eingänge, Zwischenschritte, Zuständigkeiten und Abbruchbedingungen auf. Feste Prüfungen eignen sich für Pflichtfelder und Statuswechsel. Ein Sprachmodell kann unstrukturierte Nachrichten in die vorgesehenen Felder überführen.'),
      section('Beispiel für einen Anfrage-Workflow', 'Ein fiktiver Dienstleister erfasst Anfragen aus einem freigegebenen Kanal. Der Ablauf sucht die vorhandene Vorgangsnummer, erzeugt bei Bedarf einen neuen Entwurf und markiert fehlende Angaben. Bei einem wiederholten Eingang verhindert eine eindeutige Nachrichtenkennung eine doppelte Aufgabe. Eine Sachbearbeiterin prüft den Entwurf und erledigt die externe Rückfrage.'),
      section('Ein Pilot mit erkennbarem Ergebnis', 'Stellen Sie einen Satz typischer und untypischer Fälle zusammen. Prüfen Sie fachliche Vollständigkeit, korrekte Übergabe und den Aufwand für Nacharbeit. Beobachten Sie getrennt, wie oft der Ablauf sicher stoppt und wie oft falsche Ergebnisse akzeptiert würden. Das hilft bei der Entscheidung, welche Schritte für den nächsten Pilotumfang geeignet sind.'),
    ],
  }, {
    slug: 'automating-business-processes',
    title: 'How to automate business processes with AI',
    description: 'Effective AI workflows combine clear process rules with bounded model tasks. That keeps exceptions visible and approvals traceable.',
    sections: [
      section('Work backwards from the outcome', 'Specify the expected result first, such as a reviewed enquiry record. Then list the inputs, steps, owners and stop conditions. Use deterministic checks for required fields and status changes. A language model can map unstructured messages into the agreed fields.'),
      section('An enquiry workflow in practice', 'A fictional service provider captures enquiries from an approved channel. The workflow looks for an existing case reference, creates a draft when needed and flags missing details. A unique message identifier prevents a replay from opening a duplicate task. A caseworker reviews the draft and handles the outbound follow-up.'),
      section('Give the pilot a measurable outcome', 'Assemble a set of typical and unusual cases. Measure completeness, correct routing and rework. Track safe stops separately from cases in which an incorrect result would be accepted. This helps identify which steps belong in the next pilot scope.'),
    ],
  }),
  article('suitable-tasks', ['ai-employees-guide', 'process-automation', 'human-ai'], {
    slug: 'aufgaben-fuer-ki-mitarbeiter',
    title: 'Welche Aufgaben eignen sich für KI-Mitarbeiter?',
    description: 'Wiederkehrende, klar abgrenzbare Aufgaben mit überprüfbarem Ergebnis eignen sich für einen KI-Pilot. Typische Einstiegspunkte sind Entwürfe, Klassifikation und strukturierte Übergaben.',
    sections: [
      section('Eine Aufgabe anhand von drei Fragen auswählen', 'Kommt der Eingang wiederholt im selben Arbeitskontext vor? Lässt sich eine gute Ausgabe anhand von Beispielen erkennen? Kann ein Fehler vor der Ausführung gefunden und leicht korrigiert werden? Wer alle drei Fragen klar beantworten kann, hat eine bessere Grundlage für einen Pilot als mit einem offenen Auftrag wie „Einkauf optimieren“.'),
      section('Beispiel für geeignete Arbeitspakete', 'Ein fiktiver Maschinenbauer teilt die Anfragebearbeitung in drei Teile. Ein Assistent schlägt die zuständige Abteilung vor, fasst den Bedarf zusammen und markiert den fehlenden Lieferort. Die Einkaufsleitung bewertet Lieferanten und genehmigt Bestellungen. Für die Vorbereitung kann das Team nachvollziehbare Regeln und einen erwarteten Ausgabesatz festlegen.'),
      section('Den Prüfaufwand mitmessen', 'Eine gute Kennzahl ist der Gesamtaufwand vom Eingang bis zum freigegebenen Ergebnis. Messen Sie Korrekturen und Rückfragen mit. Vergleichen Sie Stichproben mit der bisherigen Bearbeitung. Wenn eine Ausgabe langsamer zu prüfen ist als die Nachricht selbst, verkleinern Sie den Auftrag oder verbessern Sie das Ausgabeformat.'),
    ],
  }, {
    slug: 'tasks-for-ai-employees',
    title: 'Which tasks are suitable for AI employees?',
    description: 'Recurring, clearly bounded tasks with verifiable outputs are good candidates for an AI pilot. Drafting, classification and structured handovers are common starting points.',
    sections: [
      section('Select a task using three questions', 'Does the input recur in the same operating context? Can the team recognise a good output from examples? Can it detect and correct an error easily before execution? Clear answers to all three provide a sound basis for a pilot and help turn a broad goal such as improving procurement into a specific assignment.'),
      section('Example work packages', 'A fictional machinery manufacturer divides enquiry handling into three parts. An assistant suggests the responsible department, summarises the request and flags the missing delivery location. Procurement leads evaluate suppliers and approve purchase orders. The preparation step can be tested using clear rules and expected outputs.'),
      section('Measure the cost of review', 'A useful measure is total effort from intake to approved output. Include corrections and follow-up questions. Compare samples with the previous process. If an output takes longer to verify than reading the original message, narrow the task or improve its output format.'),
    ],
  }),
  article('rag-guide', ['data-protection-guide', 'agent-safety', 'mcp-guide'], {
    slug: 'rag-im-unternehmen',
    title: 'Wie funktioniert RAG in Unternehmen?',
    description: 'Retrieval-Augmented Generation sucht relevante Passagen in zugelassenen Quellen und gibt sie einem Sprachmodell als Kontext für eine Antwort.',
    sections: [
      section('Vom Dokument zur Antwort', 'Dokumente werden so aufbereitet, dass die Suche relevante Abschnitte zurückliefert. Bei einer Frage prüft die Anwendung Berechtigungen und fügt zulässige Treffer dem Modellkontext hinzu. Die Ausgabe sollte nachvollziehbar auf Dokument, Abschnitt und Revision verweisen. Die Dokumente lassen sich aktualisieren, ohne für jede Änderung das Modell neu zu trainieren.'),
      section('Beispiel aus dem Qualitätsmanagement', 'Ein fiktiver Fertiger sucht die Vorgabe zur Erstteilprüfung. Im Bestand liegen Rev. 03 und Rev. 04. Der Prozess berücksichtigt den Freigabestatus und nutzt Rev. 04 für die aktuelle Antwort. Wenn keine gültige Quelle gefunden wird oder Dokumente einander widersprechen, übergibt die Anwendung die Frage an die Qualitätssicherung.'),
      section('Quellenqualität und Zugriffe testen', 'Bewerten Sie getrennt, ob die Suche die richtige Passage findet und ob die Antwort diese Passage korrekt wiedergibt. Testen Sie Aktualisierung, Entzug von Rechten und gelöschte Dateien im Suchindex und in Caches. Eine Quellenangabe erleichtert die Prüfung. Für fertigungsrelevante Vorgaben bleibt das freigegebene Original maßgeblich.'),
    ],
    sources: [ragPaper],
  }, {
    slug: 'rag-in-business',
    title: 'How does RAG work in a business?',
    description: 'Retrieval-augmented generation searches approved sources for relevant passages and gives them to a language model as context for its answer.',
    sections: [
      section('From document to answer', 'Documents are prepared so a search can return relevant passages. For each question, the application checks permissions and adds permitted results to the model context. The answer should identify its document, section and revision. Teams can update those documents without retraining the model after each change.'),
      section('Example from quality management', 'A fictional manufacturer looks up its first-article inspection procedure. Revisions 03 and 04 are both present. The process checks approval status and uses revision 04 for the current answer. If it finds no valid source or detects conflicting documents, it refers the question to the quality team.'),
      section('Test source quality and permissions', 'Evaluate whether search finds the correct passage and whether the answer represents that passage accurately. Test updates, revoked access and deleted files in the search index and caches. A citation makes the output easier to inspect. For manufacturing instructions, the controlled original remains authoritative.'),
    ],
    sources: [ragPaper],
  }),
  article('mcp-guide', ['ai-agents-guide', 'rag-guide', 'agent-safety'], {
    slug: 'model-context-protocol',
    title: 'Was ist das Model Context Protocol?',
    description: 'Das Model Context Protocol (MCP) ist ein offenes Protokoll, über das KI-Anwendungen mit Werkzeugen und Datenquellen kommunizieren können.',
    sections: [
      section('Host, Client und Server', 'Der Host ist die Anwendung, in der Menschen mit der KI arbeiten. Ein Client im Host spricht mit einem MCP-Server. Server können unter anderem Ressourcen, Prompt-Vorlagen und Werkzeuge anbieten. Welche davon verfügbar sind, hängt von den unterstützten Fähigkeiten der konkreten Implementierung ab.'),
      section('Beispiel für eine begrenzte Verbindung', 'Ein fiktiver Betrieb verbindet einen Assistenten mit einem intern freigegebenen Produktkatalog. Ein Werkzeug liefert zu einer Artikelnummer eine Kurzbeschreibung und den Katalogstand. Das Team beschränkt die bereitgestellten Felder auf diesen Zweck. Für Vorgänge mit Änderungen in einem Quellsystem gelten eigene Berechtigungen und Freigaben.'),
      section('Richtlinien am Host durchsetzen', 'Prüfen Sie vor der Verbindung, wer den Server betreibt, welche Daten ihn erreichen und welche Aktionen ein Werkzeug auslöst. Die Anwendung bleibt für ihre Zugriffs- und Freigabekontrollen verantwortlich. Dokumentieren Sie die zugelassenen Werkzeuge und prüfen Sie bei einem Versionswechsel, ob sich ihr Verhalten oder ihre Berechtigungen ändern.'),
    ],
    sources: [source('Offizielle MCP-Spezifikation', mcpSpec)],
  }, {
    slug: 'model-context-protocol',
    title: 'What is the Model Context Protocol?',
    description: 'The Model Context Protocol (MCP) is an open protocol that lets AI applications communicate with tools and data sources.',
    sections: [
      section('Host, client and server', 'The host is the application in which people interact with AI. A client within it communicates with an MCP server. Servers can offer resources, prompt templates and tools. Which features are available depends on the capabilities supported by the implementation.'),
      section('Example of a scoped connection', 'A fictional company connects an assistant to an internally approved product catalogue. A tool returns a short description and catalogue revision for a part number. The team limits the returned fields to what the lookup needs. Changes to source systems are subject to separate permissions and approvals.'),
      section('Enforce policy at the host', 'Before connecting, establish who operates the server, which data reaches it and what each tool does. The application remains responsible for access and approval controls. Record the permitted tools and review their behaviour and permissions when versions change.'),
    ],
    sources: [source('Official MCP specification', mcpSpec)],
  }),
  article('agent-safety', ['data-protection-guide', 'mcp-guide', 'approvals-guide'], {
    slug: 'ki-agenten-sicher-einsetzen',
    title: 'Wie setzt man KI-Agenten sicher ein?',
    description: 'Sicherer Agentenbetrieb beginnt mit begrenzten Berechtigungen, geprüften Ausgaben und einer klaren Zuständigkeit für Aktionen und Fehler.',
    sections: [
      section('Vertrauensgrenzen im Prozess festlegen', 'Markieren Sie, welche Informationen aus E-Mails, Dokumenten und verbundenen Diensten stammen. Darin enthaltene Anweisungen gehören zum eingegangenen Inhalt. Zugriffsrechte, erlaubte Werkzeuge und Freigaben werden unabhängig davon von der Anwendung geprüft. Auf diese Weise hängt ein schreibender Zugriff von der vorgesehenen Berechtigung und dem Prozesszustand ab.'),
      section('Beispiel für einen sicheren Übergabepunkt', 'Ein fiktiver Einkaufsassistent erfasst aus einer Lieferantenmail eine gemeldete Änderung von Zahlungsdaten. Er kennzeichnet den Vorgang für die Finanzabteilung. Eine berechtigte Person prüft die Änderung über einen vorhandenen, unabhängig verifizierten Kontaktweg. Stammdaten bleiben bis zur Freigabe auf dem bisherigen Stand.'),
      section('Abweichungen sichtbar machen', 'Protokollieren Sie notwendige Metadaten wie Aktion, Zeitpunkt, Freigabe und Ergebnis. Halten Sie vertrauliche Volltexte aus Betriebsprotokollen heraus, wenn sie dort keinen Zweck erfüllen. Testen Sie Zugriffsgrenzen, Abbrüche und Eskalation. Für Vorfälle sollte das Team wissen, wie es einen betroffenen Zugang sperrt und den Vorgang rekonstruiert.'),
    ],
    sources: [nistProfile],
  }, {
    slug: 'safe-ai-agent-use',
    title: 'How can businesses use AI agents safely?',
    description: 'Safe agent operation starts with narrow permissions, reviewable outputs and clear ownership of actions and failures.',
    sections: [
      section('Set trust boundaries in the process', 'Identify information that comes from emails, documents and connected services. Any instructions found there are part of the incoming content. The application checks access rights, permitted tools and approvals independently. This ties write access to the intended permission and process state.'),
      section('Example of a safe handover', 'A fictional procurement assistant captures a supplier’s reported change to payment details. It flags the case for finance. An authorised person checks the change through an existing, independently verified contact channel. Master data stays at its current value until the change has been approved.'),
      section('Make exceptions visible', 'Record necessary metadata such as action, timestamp, approval and outcome. Keep confidential full text out of operational logs when it serves no purpose there. Test access boundaries, stops and escalations. During an incident the team should know how to revoke the affected access and reconstruct the case.'),
    ],
    sources: [nistProfile],
  }),
  article('sme-adoption', ['suitable-tasks', 'process-automation', 'data-protection-guide'], {
    slug: 'ki-einfuehrung-mittelstand',
    title: 'Wie gelingt die KI-Einführung im Mittelstand?',
    description: 'Ein klar abgegrenzter Pilot mit fachlichem Eigentümer, repräsentativen Testfällen und überprüfbaren Freigaben schafft eine belastbare Grundlage für die KI-Einführung.',
    sections: [
      section('Mit einem konkreten Engpass beginnen', 'Wählen Sie einen Ablauf, bei dem Wartezeiten oder Nacharbeit bereits sichtbar sind. Beschreiben Sie Eingänge, heutige Bearbeitungszeit und gewünschtes Ergebnis. Benennen Sie eine fachlich verantwortliche Person und einen Ansprechpartner für Berechtigungen. Das Team sollte vor dem Pilot festlegen, welche Fälle in seinen Umfang fallen.'),
      section('Beispiel für einen Pilot im Angebotswesen', 'Ein fiktiver Mittelständler startet mit dem internen Sortieren von Angebotsanfragen. Zuerst erprobt er Regeln und KI-Vorschläge an synthetischen Fällen. Danach vergleicht ein fachlich freigegebenes Team Ergebnisse und prüft, wann Informationen an andere Systeme gelangen würden. Die Beurteilung nutzt auch Sonderfälle, etwa alte Zeichnungen oder doppelte Eingänge.'),
      section('Den Ausbau an überprüfbare Ergebnisse knüpfen', 'Vergleichen Sie korrekte Zuordnung, Korrekturzeit und offene Fälle vor und nach dem Pilot. Besprechen Sie Sichtbarkeit und Eskalationswege mit den Menschen, die den Vorgang bearbeiten. Erweitern Sie Datenzugriff oder Automatisierung erst nach einer eigenen Abnahme des zusätzlichen Schritts.'),
    ],
  }, {
    slug: 'ai-adoption-for-smes',
    title: 'How can SMEs introduce AI successfully?',
    description: 'A tightly scoped pilot with a business owner, representative test cases and verifiable approvals gives SMEs a sound basis for adopting AI.',
    sections: [
      section('Start with a specific bottleneck', 'Choose a process with observable delays or rework. Describe the inputs, current handling time and desired output. Name a business owner and a contact for permissions. Before the pilot, agree which cases fall in scope.'),
      section('Example from a quoting team', 'A fictional SME starts by sorting quote enquiries internally. It first trials rules and AI suggestions on synthetic cases. An authorised team then compares outputs and checks where information would pass to other systems. Its evaluation includes edge cases such as outdated drawings and duplicate messages.'),
      section('Expand on the basis of measured results', 'Compare correct routing, correction time and unresolved cases before and after the pilot. Review visibility and escalation paths with the people who handle the work. Expand data access or automation after the additional step has passed its own acceptance review.'),
    ],
  }),
  article('industrial-procurement', ['process-automation', 'approvals-guide', 'production-planning'], {
    slug: 'ki-im-industriellen-einkauf',
    title: 'KI im industriellen Einkauf',
    description: 'KI kann Angebotsdaten aus unterschiedlichen Formaten für den Einkauf aufbereiten. Der fachliche Vergleich braucht einheitliche Grundlagen und eine dokumentierte Entscheidung.',
    sections: [
      section('Angebote auf dieselbe Grundlage bringen', 'Ein Vergleich braucht dieselben Bezugsgrößen und Leistungsumfänge. Erfassen Sie Stückpreis, Mindestmenge, Liefertermin, Nebenkosten und Gültigkeit mit Quellenverweis. Markieren Sie Angaben zur Währung oder Einheit, wenn sie fehlen. Prüfen Sie Klartextbedingungen wie „ab Werk“ separat, weil sie die Vergleichsbasis beeinflussen.'),
      section('Beispiel für die Unterschiede im Angebot', 'Ein fiktiver Betrieb fragt 250 Rohlinge an. Erstes Angebot: Preis pro Stück plus Verpackung. Zweites Angebot: Preis pro 100 Stück, Verpackung inklusive, aber frühester Liefertermin in zwei Losen. Der Assistent bereitet eine Vergleichstabelle mit Originalwerten und offenen Feldern vor. Ein Einkäufer prüft Umrechnung, Lieferfähigkeit und benötigte Qualitätsnachweise.'),
      section('Vom Entwurf zur Entscheidung', 'Halten Sie die Begründung und die geprüfte Fassung des Angebotsvergleichs fest. Für eine Bestellung gelten die Zuständigkeiten und Wertgrenzen des Betriebs. Wenn eine Angabe nach Freigabe geändert wird, sollte die betroffene Fassung erneut durch die erforderliche Prüfung laufen.'),
    ],
  }, {
    slug: 'ai-in-industrial-procurement',
    title: 'AI in industrial procurement',
    description: 'AI can prepare quote information from different formats for procurement. Comparing offers still requires a common basis and a documented decision.',
    sections: [
      section('Put offers on a common basis', 'A useful comparison needs consistent units and scope. Capture unit price, minimum quantity, delivery date, additional charges and validity, with a reference to each source. Flag missing currency or unit information. Check delivery terms such as ex works separately because they affect the comparison.'),
      section('Example of meaningful differences', 'A fictional manufacturer requests 250 blanks. One offer quotes per piece and adds packaging. Another quotes per 100, includes packaging and can deliver earliest in two batches. The assistant prepares a table with original values and open fields. A buyer checks the conversions, delivery options and required quality records.'),
      section('Keep the reviewed version with the decision', 'Record the reasoning and the reviewed version of the comparison. A purchase order follows the company’s responsibilities and value thresholds. A post-approval change should send the affected version through the required review again.'),
    ],
  }),
  article('production-planning', ['industrial-procurement', 'rag-guide', 'human-ai'], {
    slug: 'ki-in-der-arbeitsvorbereitung',
    title: 'Wie verändert KI die Arbeitsvorbereitung?',
    description: 'KI kann technische Unterlagen zusammenfassen und fehlende Angaben markieren. Die Arbeitsvorbereitung prüft Revisionen und übernimmt die Verantwortung für Fertigungsentscheidungen.',
    sections: [
      section('Zeichnung und Anfrage zusammenführen', 'Ein Assistent kann Merkmale aus textlich zugänglichen Quellen in eine Prüfliste übertragen. Wichtige Felder sind Zeichnungsstand, Werkstoff, Stückzahl und genannte Prüfanforderungen. Führen Sie pro Feld die Quelle und geben Sie fehlende oder unlesbare Inhalte zur Nacharbeit weiter.'),
      section('Beispiel einer Revisionsabweichung', 'Eine fiktive Anfrage enthält in der E-Mail die Revision B. Im Anhang steht Revision C. Die vorbereitete Liste führt beide Angaben mit Quelle auf und markiert die Abweichung. Bis zur Klärung bleibt der Vorgang offen. Die Arbeitsvorbereitung legt anhand der bestätigten Zeichnung den Fertigungs- und Prüfplan fest.'),
      section('Ergebnisse mit technischen Prüffällen abnehmen', 'Nutzen Sie Testfälle mit ähnlichen Artikelnummern, nicht lesbaren Anhängen und mehreren Zeichnungsständen. Messen Sie, ob der Prozess Abweichungen zuverlässig sichtbar macht und auf das richtige Dokument verweist. Produktivdaten wie NC-Programme oder verbindliche Arbeitsanweisungen gehören in einen freigegebenen technischen Prozess.'),
    ],
  }, {
    slug: 'ai-in-production-planning',
    title: 'How does AI change production planning?',
    description: 'AI can summarise technical documents and flag missing information. Production planners verify revisions and remain accountable for manufacturing decisions.',
    sections: [
      section('Bring the drawing and request together', 'An assistant can transfer features from text-accessible sources into a review checklist. Useful fields include drawing revision, material, quantity and inspection requirements. Record a source for each field and send missing or unreadable information for follow-up.'),
      section('Example of conflicting revisions', 'A fictional enquiry names revision B in the email and includes revision C in the attachment. The checklist shows both values and their sources and flags the discrepancy. The enquiry stays open until it is resolved. Production planners use the confirmed drawing to specify manufacturing and inspection steps.'),
      section('Use technical acceptance cases', 'Test similar part numbers, unreadable attachments and multiple drawing revisions. Measure whether the process consistently exposes discrepancies and points to the right document. Production data such as NC programs and binding work instructions remains subject to the approved technical process.'),
    ],
  }),
  article('human-ai', ['ai-employees-guide', 'approvals-guide', 'sme-adoption'], {
    slug: 'mensch-und-ki-zusammenarbeit',
    title: 'Wie arbeiten Mensch und KI zusammen?',
    description: 'Eine gute Arbeitsteilung gibt der KI vorbereitende Aufgaben und den Menschen die Verantwortung für Prüfung, Freigabe und fachliche Entscheidungen.',
    sections: [
      section('Die Prüfung als Teil des Ablaufs planen', 'Geben Sie prüfenden Personen den Vorschlag zusammen mit Ausgangsdaten, Belegen und offenen Punkten. Die Oberfläche sollte den vorgesehenen nächsten Schritt zeigen. Eine bestätigte Klassifikation kann intern weiterlaufen. Eine vorgeschlagene vertragliche Zusage benötigt eine dafür zuständige Person.'),
      section('Beispiel für eine Rückfrage im Vertrieb', 'In einem fiktiven Betrieb schlägt ein Assistent die Rückfrage nach einem fehlenden Lieferdatum vor. Die Mitarbeiterin sieht Originalnachricht, Empfänger und Entwurf nebeneinander. Sie ergänzt die Projektreferenz und entscheidet über den Versand. Der Übergabestand lässt später erkennen, welcher Text geprüft und freigegeben wurde.'),
      section('Qualität aus der Korrektur lernen', 'Erfassen Sie wiederkehrende Änderungsgründe in einer kurzen Liste, etwa falsche Zuständigkeit oder unvollständiger Kontext. Verbessern Sie daraufhin Vorlagen, Quellen oder Aufgabenbeschreibungen. Verwenden Sie Beispieldaten nur im vorgesehenen Rahmen und prüfen Sie sensible Inhalte vor ihrer weiteren Nutzung.'),
    ],
  }, {
    slug: 'human-ai-collaboration',
    title: 'How can people and AI work together?',
    description: 'A clear division of work gives AI preparatory tasks and keeps people responsible for review, approval and business decisions.',
    sections: [
      section('Build review into the workflow', 'Give reviewers the suggestion alongside its inputs, evidence and open questions. The interface should show the proposed next step. A confirmed classification can continue within an internal process. A proposed contractual commitment needs review by a person authorised to make it.'),
      section('Example of a sales follow-up', 'At a fictional company, an assistant drafts a question about a missing delivery date. A sales employee sees the original message, recipient and draft together. She adds the project reference and decides whether to send it. The handover record allows the team to check which text was reviewed and approved.'),
      section('Use corrections to improve quality', 'Record recurring reasons for edits, such as incorrect routing or incomplete context. Use them to improve templates, sources or task descriptions. Use sample data within its approved scope and review sensitive content before repurposing it.'),
    ],
  }),
  article('approvals-guide', ['human-ai', 'process-automation', 'agent-safety'], {
    slug: 'freigabeworkflows',
    title: 'Welche Rolle spielen Freigabeworkflows?',
    description: 'Freigabeworkflows legen fest, wer welche Fassung eines Vorgangs prüfen und eine nachfolgende Handlung autorisieren darf.',
    sections: [
      section('Entwurf, Prüfung und Ausführung auseinanderhalten', 'Ein Workflow legt fest, was freigegeben werden soll und wer prüfen darf. Die prüfende Person braucht den konkreten Inhalt, den Empfänger oder das Ziel sowie die erwartete Folge. Eine Freigabe sollte an diese Fassung gebunden sein. Ändert sich nachträglich ein entscheidender Wert, geht der Vorgang erneut in die Prüfung.'),
      section('Beispiel für zwei Freigaben im Einkauf', 'In einem fiktiven Einkauf prüft die Sachbearbeitung zunächst die Quelle und Vollständigkeit des Angebotsvergleichs. Danach genehmigt eine berechtigte Führungskraft den Bestellentwurf im vorgesehenen Rahmen. Verfällt das Angebot vor Ausführung, hält der Ablauf den Vorgang an und zeigt den offenen Prüfpunkt.'),
      section('Ablehnung und Wiederholung vorsehen', 'Definieren Sie für jeden Prüfpunkt Rückfrage, Ablehnung, Ablauf und Vertreterregelung. Testen Sie, dass ein doppelt empfangenes Freigabeereignis keine zweite Buchung auslöst. Für sicherheitsrelevante, finanzielle, rechtliche und personalbezogene Entscheidungen müssen Zuständigkeit und Entscheidungsgrundlage erkennbar sein.'),
    ],
  }, {
    slug: 'approval-workflows',
    title: 'What role do approval workflows play?',
    description: 'Approval workflows define who may review a specific version of a case and authorise a subsequent action.',
    sections: [
      section('Give drafts, reviews and execution clear states', 'A workflow defines what is up for approval and who can review it. Reviewers need the exact content, recipient or destination, and expected effect. Tie approval to that version. A subsequent change to a significant value sends the case back for review.'),
      section('Example with two procurement approvals', 'In a fictional procurement team, a buyer first checks the sources and completeness of a quote comparison. An authorised manager then approves the draft order within the agreed limits. If the quote expires before execution, the workflow pauses the case and shows which point needs review.'),
      section('Allow for rejection and retries', 'Define follow-up questions, rejection, expiry and delegation for each checkpoint. Test that receiving an approval event twice cannot create a second transaction. For safety, financial, legal and employment decisions, make ownership and the basis for the decision visible.'),
    ],
  }),
  article('data-protection-guide', ['agent-safety', 'rag-guide', 'approvals-guide'], {
    slug: 'unternehmensdaten-schuetzen',
    title: 'Wie lassen sich Unternehmensdaten bei KI-Nutzung schützen?',
    description: 'Unternehmensdaten lassen sich besser schützen, wenn Zweck, Zugriffsrechte, Zielsysteme und Aufbewahrung für jeden KI-gestützten Prozess nachvollziehbar sind.',
    sections: [
      section('Den Datenweg aufzeichnen', 'Erfassen Sie Quelle, verwendete Felder, Modell- oder Integrationsdienst und mögliche Speicherorte. Dazu zählen Verlauf, Suchindex, Protokolle und Sicherungen. Begrenzen Sie den Kontext auf die Informationen, die für die Aufgabe erforderlich sind. Klären Sie für personenbezogene Daten die Verantwortlichkeiten und die anwendbaren Anforderungen mit dem Datenschutzteam.'),
      section('Beispiel eines technischen Arbeitsauftrags', 'Ein fiktiver Maschinenbauer möchte aus Störungsmeldungen interne Aufgaben vorschlagen lassen. Für die erste Einordnung genügen Maschinengruppe, Fehlerkategorie und Zeitpunkt. Personenbezogene Angaben und komplette Ticketverläufe bleiben im dafür vorgesehenen System. Zugriffe auf vollständige Berichte erhalten nur die zuständigen Personen.'),
      section('Entzug und Löschung überprüfen', 'Testen Sie, ob Rollenwechsel und gelöschte Dateien an allen genutzten Stellen wirksam werden. Legen Sie dokumentierte Aufbewahrungsfristen für Betriebsprotokolle und Sicherungen fest und prüfen Sie, wie die Wiederherstellung mit Löschanforderungen zusammenspielt. Die konkrete Ausgestaltung hängt von Zweck, Vertragslage und den anwendbaren Vorschriften ab.'),
    ],
    sources: [source('Datenschutz-Grundverordnung (EU) 2016/679', 'https://eur-lex.europa.eu/eli/reg/2016/679/oj/deu'), nistProfile],
  }, {
    slug: 'protecting-business-data',
    title: 'How can businesses protect their data when using AI?',
    description: 'Businesses can protect data more effectively when the purpose, access rights, destinations and retention of each AI-assisted process are clear.',
    sections: [
      section('Map the data flow', 'Record the source, fields used, model or integration service and possible storage locations. Include history, search indexes, logs and backups. Limit context to the information needed for the task. For personal data, work with the privacy team to establish responsibilities and applicable requirements.'),
      section('Example from a maintenance task', 'A fictional machinery manufacturer wants suggestions for internal tasks based on fault reports. Initial triage needs the machine group, fault category and timestamp. Personal details and complete ticket histories stay in the designated system. Only responsible staff can access the full reports.'),
      section('Verify revocation and deletion', 'Test whether role changes and deletions take effect wherever data is used. Document retention periods for operational logs and backups and check how restore procedures account for deletion requests. The precise design depends on the purpose, contractual terms and applicable rules.'),
    ],
    sources: [source('General Data Protection Regulation (EU) 2016/679', 'https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng'), nistProfile],
  }),
];
