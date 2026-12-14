const { website } = require('../../scripts/group-ui.cjs');

function networkLink(id, lang, label) {
  const url = website(id, lang);
  return url ? [{ label, url }] : [];
}

const machineTendingSource = {
  label: 'KUKA – Machine Tending',
  url: 'https://www.kuka.com/en-us/applications/handling-automation/machine-tending-automation',
};
const beckhoffSource = {
  label: 'Beckhoff – TwinCAT',
  url: 'https://www.beckhoff.com/en-en/products/automation/',
};
const ethernetSources = [
  { label: 'EtherCAT Technology Group', url: 'https://www.ethercat.org/en/technology.html' },
  { label: 'OPC Foundation – OPC UA', url: 'https://reference.opcfoundation.org/specs/OPC-10000-1/4/' },
];
const visionSource = {
  label: 'KEYENCE – Bildverarbeitung / Machine Vision',
  url: 'https://www.keyence.de/products/vision/vision-sys/',
};
const safetySources = [
  { label: 'DGUV – Robotik', url: 'https://www.dguv.de/fb-holzundmetall/sg/sg_maf/robotik/faq/index.jsp' },
  { label: 'EUR-Lex – (EU) 2023/1230', url: 'https://eur-lex.europa.eu/eli/reg/2023/1230' },
];

const servicePages = [
  {
    id: 'automation', group: 'automation', offering: true,
    related: ['robotics', 'cnc', 'special-machines', 'engineering', 'handling', 'palletizing', 'retrofit'],
    de: {
      slug: 'automatisierung', title: 'Industrielle Automatisierung',
      description: 'Industrielle Automatisierung für wiederkehrende Fertigungsabläufe. Robotik, CNC-Beschickung und Sondermaschinen vom Prozess aus planen.',
      lead: 'Ein belastbares Automatisierungskonzept beginnt bei Werkstück, Maschine und Takt. Robotik, Zuführung, Greifer, Steuerung und Bedienung ergeben daraus einen zusammenhängenden Prozess.',
      sections: [
        { title: 'Den passenden Prozessschritt finden', paragraphs: ['Bei einer Maschine mit häufigen manuellen Teilewechseln liegt der Ansatz oft in der Beschickung. Bei wechselnden Bauteillagen kann zuerst eine zuverlässige Zuführung oder Lageerkennung nötig sein. Wenn ein Prüf- oder Wendeschritt den Durchsatz begrenzt, lässt sich die Zelle um die Station herum auslegen.'] },
        { title: 'Vom Ist-Takt zum Zielablauf', paragraphs: ['Die Analyse erfasst Bearbeitungszeit, Wartezeiten, Rüsten und Störungen am realen Ablauf. Im Konzept werden Übergabepunkte, Aufstellfläche und der Materialpuffer aufeinander abgestimmt. In der Integration werden die Schnittstellen, die Bedienung und die definierten Betriebs- und Fehlerfälle geprüft.'], bullets: ['Bauteilfamilien, Varianten und Losgrößen', 'Maschinenzustände, Übergaben und verfügbare Fläche', 'Personalbindung, Schichtmodell und bewertbare Zielgrößen'] },
      ],
    },
    en: {
      slug: 'automation', title: 'Industrial automation',
      description: 'Industrial automation for repeatable production processes, with robotics, CNC machine tending and special-purpose machinery designed around the application.',
      lead: 'A sound automation concept starts with the workpiece, machine and cycle time. The robot, infeed, gripper, controls and operator workflow form one continuous process.',
      sections: [
        { title: 'Identify the right step to automate', paragraphs: ['On a machine with frequent manual changeovers, part loading may be the starting point. With varying part positions, reliable infeed or position detection may come first. If an inspection or turning operation limits throughput, the cell may be designed around that station.'] },
        { title: 'From current cycle to target workflow', paragraphs: ['Process analysis records machining time, waiting, changeovers and faults on the actual workflow. The concept aligns handover points, floor space and buffering. Integration checks the interfaces, operator workflow, operating states and defined fault conditions.'], bullets: ['Part families, variants and batch sizes', 'Machine states, handovers and available space', 'Operator time, shift pattern and measurable targets'] },
      ],
    },
  },
  {
    id: 'robotics', group: 'automation', offering: true, related: ['integration', 'robot-cells', 'cnc', 'robot-payload'],
    de: {
      slug: 'roboterautomatisierung', title: 'Roboterautomatisierung',
      description: 'Industrielle Roboterautomatisierung für Beschickung, Teiletransfer und prozessnahe Aufgaben. Auslegung nach Bauteil, Reichweite und Takt.',
      lead: 'Wir planen Roboterzellen für die CNC-Beschickung und den Teiletransport. Ein KUKA-Roboter kann zum Beispiel Rohteile aus einem Magazin greifen, die Maschine beladen und fertige Werkstücke zur Prüfung bringen.',
      sections: [
        { title: 'Roboter und Greifer auf das Werkstück abstimmen', paragraphs: ['Für die Last am Roboterhandgelenk berücksichtigen wir Masse, Schwerpunkt und Trägheit von Greifer und Werkstück. Wir prüfen, ob der Roboter jede Station mit der nötigen Greiferstellung erreicht. Aus Fahrwegen, Greifzeiten und Wartezeiten auf Maschinenfreigaben ergibt sich die Dauer des Teilewechsels.'] },
        { title: 'Den Ablauf auf Ihre Fertigung zuschneiden', paragraphs: ['Liegt jedes Rohteil gleich im Magazin, genügt oft eine feste Aufnahmeposition. Bei wechselnden Varianten stimmen wir Spannmittel, Greiffinger und Roboterprogramm aufeinander ab. Je nach Aufgabe planen wir weitere Funktionen ein.'], bullets: ['Bei wechselnder Teilelage den Greifpunkt mit Kameradaten korrigieren', 'Mit einem Doppelgreifer das Fertigteil entnehmen und direkt das nächste Rohteil einsetzen', 'Nach einer Unterbrechung die Werkstückposition feststellen und den Ablauf an der passenden Stelle fortsetzen'] },
      ],
    },
    en: {
      slug: 'robotic-automation', title: 'Robotic automation',
      description: 'Industrial robotic automation for machine tending, part transfer and related operations, designed for the workpiece, reach and cycle time.',
      lead: 'We design robot cells for CNC machine tending and part transfer. For example, a KUKA robot can pick blanks from a magazine, load the machine and take finished parts to an inspection station.',
      sections: [
        { title: 'Match the robot and gripper to the part', paragraphs: ['We assess the load on the robot wrist using the mass, centre of gravity and inertia of the gripper and workpiece. We check that the gripper can reach each station at the required angle. Travel, gripping time and the wait for machine signals all contribute to the part exchange time.'] },
        { title: 'Adapt the sequence to your production process', paragraphs: ['A fixed pickup point often works when the magazine presents every blank in the same position. For a mix of parts, we match the fixtures, gripper fingers and robot program to each variant. We can also plan for the following tasks.'], bullets: ['Use camera data to adjust the pickup point when parts shift', 'Use a dual gripper to remove the finished part and load the next blank in one visit', 'Locate the part after an interruption and resume at the appropriate step'] },
      ],
    },
  },
  {
    id: 'integration', group: 'automation', offering: true, related: ['robotics', 'robot-cells', 'industrial-networks', 'cnc-interface'],
    de: {
      slug: 'roboterintegration', title: 'Industrieroboterintegration',
      description: 'Industrieroboter in Maschinen und Produktionsabläufe integrieren. Robotersteuerung, Werkstückführung und Maschinenschnittstellen abstimmen.',
      lead: 'Wir binden KUKA-Roboter in bestehende Fertigungsanlagen ein. Dazu stimmen wir die Bewegungen des Roboters mit dem Greifer, der CNC-Maschine und der speicherprogrammierbaren Steuerung (SPS) ab.',
      sections: [
        { title: 'Den Werkstückwechsel an der CNC koordinieren', paragraphs: ['Wir legen fest, wo der Greifer das Werkstück aufnimmt und wie er es wiederholgenau im Spannmittel ablegt. Für jeden Schritt vereinbaren wir, welche Steuerung ihn auslöst, welche Freigaben sie braucht und welches Signal den Abschluss bestätigt.', 'Bei der Inbetriebnahme testen wir den Teilewechsel auch mit fehlenden Rückmeldungen. Meldet der Greifer zum Beispiel kein Werkstück, muss die Bedienperson erkennen können, wo der Ablauf steht und wie sie ihn fortsetzt.'] },
        { title: 'Vorhandene KUKA-Steuerung einbinden', paragraphs: ['Wir erfassen Steuerungsgeneration, Softwarestand, installierte Optionen, Lastdaten und angeschlossene Geräte. Die Bezeichnung KR C4 gibt die Steuerungsgeneration an. Welche Schnittstellen wir nutzen können, hängt zusätzlich vom Robotertyp und der Ausstattung der Maschine ab.'], links: [machineTendingSource] },
      ],
    },
    en: {
      slug: 'industrial-robot-integration', title: 'Industrial robot integration',
      description: 'Integrate industrial robots into machines and production workflows by coordinating the robot controller, part handling and machine interfaces.',
      lead: 'We integrate KUKA robots into existing production lines. We coordinate robot movements with the gripper, the CNC machine and the programmable logic controller (PLC).',
      sections: [
        { title: 'Coordinate part exchange at the CNC machine', paragraphs: ['We define where the gripper picks up the part and how it places it consistently in the fixture. For each step, we specify which controller starts it, what conditions it requires and which signal confirms completion.', 'During commissioning we also test how the cell responds to missing signals. If the gripper fails to detect a part, for example, the operator needs to see where the cycle stopped and how to resume it.'] },
        { title: 'Connect an existing KUKA controller', paragraphs: ['We record the controller generation, software version, installed options, load data and connected devices. KR C4 identifies the controller generation. The interfaces we can use also depend on the robot model and the options installed on the machine.'], links: [machineTendingSource] },
      ],
    },
  },
  {
    id: 'robot-cells', group: 'automation', offering: true, related: ['integration', 'machine-safety', 'handling', 'cell-planning'],
    de: {
      slug: 'roboterzellen', title: 'Roboterzellen für die Fertigung',
      description: 'Industrielle Roboterzellen mit auf den Prozess abgestimmter Zuführung, Greifertechnik, Bedienung und Maschinenintegration.',
      lead: 'Eine Roboterzelle verbindet Roboter, Werkstückzuführung, Prozessstationen und Bedienkonzept zu einer Funktionseinheit. Das Layout folgt den Aufgaben der Zelle und den Zugängen im Betrieb.',
      sections: [
        { title: 'Materialfluss und Zugang im selben Layout planen', paragraphs: ['Rohteile, Fertigteile, Prüfstationen und Wechselbehälter benötigen klare Übergabepunkte. Ein guter Entwurf berücksichtigt außerdem Bedienplätze, Wartungszugänge und den Materialnachschub, damit häufige Eingriffe den Prozess möglichst wenig unterbrechen.'] },
        { title: 'Abläufe vor der Übergabe prüfen', paragraphs: ['Zur technischen Erprobung gehören typische Werkstückvarianten und relevante Fehlerfälle. In einer Beschickungszelle können das ein leerer Platz, ein nicht sicher erfasstes Teil, eine ausstehende Maschinenfreigabe oder eine Unterbrechung während des Transfers sein. Prüfumfang und Abnahmekriterien werden projektbezogen definiert.'] },
      ],
    },
    en: {
      slug: 'robot-cells', title: 'Robot cells for manufacturing',
      description: 'Industrial robot cells with part feeding, grippers, operator workflow and machine integration designed around your process.',
      lead: 'A robot cell combines the robot, part infeed, process stations and operating concept into a functional unit. The layout follows the cell tasks and access needs of the production team.',
      sections: [
        { title: 'Plan material flow and access in the same layout', paragraphs: ['Blanks, finished parts, inspection stations and exchangeable containers need clear handover points. The design also accounts for operator positions, maintenance access and replenishment so that frequent interventions cause minimal disruption.'] },
        { title: 'Check workflows before handover', paragraphs: ['Technical trials cover representative part variants and relevant faults. In a tending cell these may include an empty position, an uncertain pickup, a pending machine permission or an interruption during transfer. Acceptance criteria and scope are defined for each project.'] },
      ],
    },
  },
  {
    id: 'cnc', group: 'automation', offering: true, related: ['robot-cells', 'retrofit', 'cnc-retrofit-guide', 'cnc-interface', 'cnc-cost'],
    de: {
      slug: 'cnc-automatisierung', title: 'CNC-Automatisierung und Maschinenbeschickung',
      description: 'CNC-Maschinen automatisieren und Werkstücke automatisch be- und entladen. Ablauf, Spannmittel und Maschinenschnittstelle im Zusammenspiel planen.',
      lead: 'Bei der robotergestützten CNC-Maschinenbeschickung übernimmt die Automation den Werkstückwechsel. Rohteil, Spannmittel, Tür, Bearbeitungsprogramm und Ablage müssen dafür im richtigen Zustand sein.',
      sections: [
        { title: 'Wie die automatische CNC-Beladung abläuft', paragraphs: ['Nach Bearbeitungsende übergibt die Maschine den definierten Wechselzustand. Der Roboter entnimmt das bearbeitete Werkstück und legt den neuen Rohling in die Aufnahme. Der CNC-Zyklus startet nach den vorgesehenen Rückmeldungen über Werkstücklage und Spannung sowie der Freigabe der Maschine.'], links: [machineTendingSource] },
        { title: 'Was an der Bestandsmaschine zu prüfen ist', paragraphs: ['Entscheidend sind die real verfügbaren Schnittstellen und Optionen. Tür und Spannmittel müssen sich für den automatisierten Ablauf eignen. Im Arbeitsraum brauchen Greifer und Werkstück genügend Freiraum auch bei der ungünstigsten Variante. Kühlschmierstoff und Späne fließen in die Greifer- und Reinigungsstrategie ein.'], bullets: ['Hersteller, Baureihe, Steuerung und vorhandene Optionen', 'Werkstückdaten und Aufspannung', 'Ist-Takt, Wechselzeit und benötigte Pufferdauer'] },
      ],
    },
    en: {
      slug: 'cnc-machine-automation', title: 'CNC machine automation and robot tending',
      description: 'Automate CNC machine loading and unloading. Design the workflow, workholding and machine interface around the workpiece and available options.',
      lead: 'In robotic CNC machine tending, automation changes the workpiece. For this to work, the blank, fixture, door, machining program and unload station all need to be in the correct state.',
      sections: [
        { title: 'How automatic CNC loading works', paragraphs: ['After machining, the machine signals the defined changeover state. The robot removes the machined part and places the new blank in the fixture. The CNC cycle starts after the planned position and clamping feedback has been received and the machine has granted permission.'], links: [machineTendingSource] },
        { title: 'What to check on an existing machine', paragraphs: ['Identify the interfaces and options actually installed. The door and fixture need to support the automated workflow. The gripper and workpiece require enough clearance in the machining area, including with the most demanding variant. Coolant and chips affect the gripping and cleaning concept.'], bullets: ['Manufacturer, model range, controls and installed options', 'Workpiece data and workholding', 'Current cycle, changeover time and required buffer duration'] },
      ],
    },
  },
  {
    id: 'special-machines', group: 'automation', offering: true, related: ['engineering', 'handling', 'grippers', 'vision'],
    de: {
      slug: 'sondermaschinenbau', title: 'Sondermaschinenbau für individuelle Prozesse',
      description: 'Individuelle Sondermaschinen und Prozessstationen für Handhabung, Zuführung und Integration in bestehende Fertigungsabläufe.',
      lead: 'Eine Sondermaschine bildet einen definierten Prozess ab, für den eine Standardstation das Werkstück, den Bauraum oder die Taktanforderung nicht ausreichend abdeckt.',
      sections: [
        { title: 'Funktion und Werkstück zusammen betrachten', paragraphs: ['Bei einer Wendestation müssen etwa die Greifflächen und die neue Übergabelage erreichbar bleiben. Bei einer Prüfstation bestimmen Merkmale, Bezugsflächen und zulässige Abweichungen die Vorrichtung und Messtechnik. Die Aufgabenbeschreibung legt fest, was an der Schnittstelle zur nächsten Station bereitstehen muss.'] },
        { title: 'Robustheit ist Teil der Auslegung', paragraphs: ['Verschleißteile, Reinigungszugänge, Umrüsten und Störungsdiagnose gehören früh in den Entwurf. Die prüfbare Funktionsbeschreibung hält fest, welche Varianten, Prozessgrenzen und Fehlersituationen zum vorgesehenen Einsatz gehören.'] },
      ],
    },
    en: {
      slug: 'special-purpose-machinery', title: 'Special-purpose machinery',
      description: 'Custom machinery and process stations for handling, infeed and integration into existing manufacturing workflows.',
      lead: 'Special-purpose machinery addresses a defined process where a standard station cannot fully accommodate the workpiece, available space or cycle requirements.',
      sections: [
        { title: 'Design around the function and the workpiece', paragraphs: ['At a turning station, for example, the grip surfaces and the new handover position must remain accessible. At an inspection station, the characteristics, datum surfaces and permitted variation determine the fixture and measuring technology. The specification defines what must be ready for the next station.'] },
        { title: 'Build robustness into the design', paragraphs: ['Wear parts, cleaning access, changeovers and fault diagnosis belong in the design from the start. A testable functional description documents the variants, process limits and fault conditions within the intended use.'] },
      ],
    },
  },
  {
    id: 'handling', group: 'automation', offering: true, related: ['grippers', 'palletizing', 'vision', 'cnc'],
    de: {
      slug: 'bauteilhandling', title: 'Automatisiertes Bauteilhandling',
      description: 'Werkstücke automatisch aufnehmen, ausrichten, wenden und ablegen. Teilefluss und Übergabepunkte für industrielle Prozesse auslegen.',
      lead: 'Bauteilhandling umfasst das Aufnehmen, Übergeben, Ausrichten und Ablegen von Werkstücken. Die Methode richtet sich nach Oberfläche, Geometrie, Lage und dem nächsten Prozessschritt.',
      sections: [
        { title: 'Übergaben aus dem Werkstück ableiten', paragraphs: ['Grat, Ölfilm, Maßstreuung und empfindliche Flächen beeinflussen die Wahl der Greifstelle. Für einen definierten Wechsel zwischen Positionen kann eine mechanische Referenz genügen. Frei liegende oder wechselnd orientierte Teile brauchen gegebenenfalls eine vorgeschaltete Lagebestimmung.'] },
        { title: 'Materialfluss mit Toleranzen planen', paragraphs: ['Ein Prüfteil und ein Muster aus der Grenzlage zeigen früh, ob Aufnahme und Ablage ausreichend reproduzierbar sind. Bei unklarer Lage oder einem fehlerhaften Griff benötigt der Ablauf einen definierten Stopp oder eine Ablage zur Nachprüfung.'] },
      ],
    },
    en: {
      slug: 'automated-part-handling', title: 'Automated part handling',
      description: 'Pick, orient, turn and place workpieces automatically. Design industrial part flow and handovers around the workpiece.',
      lead: 'Part handling covers picking, transferring, orienting and placing workpieces. The method depends on surface, geometry, apparent position and the next process step.',
      sections: [
        { title: 'Define handovers from the workpiece', paragraphs: ['Burrs, oil, dimensional variation and sensitive surfaces affect the choice of grip point. A mechanical datum may be sufficient for movement between defined positions. Loose parts or varying orientations may require prior position detection.'] },
        { title: 'Plan material flow with tolerances in mind', paragraphs: ['Trial parts, including specimens near tolerance limits, help establish whether pickup and placement are repeatable. An uncertain position or a failed grip needs a defined stop or a location for reinspection.'] },
      ],
    },
  },
  {
    id: 'palletizing', group: 'automation', related: ['handling', 'grippers', 'robot-cells'],
    de: {
      slug: 'palettierung', title: 'Palettierung und Werkstückpuffer',
      description: 'Palettierung in industriellen Roboterzellen planen. Werkstückträger, Belegungsmuster, Puffer und Wechselzustände definieren.',
      lead: 'In einer Fertigungszelle dienen Paletten als definierte Aufnahme für Roh- oder Fertigteile. Belegungsmuster, Pufferzeit und Palettenwechsel bilden gemeinsam die Schnittstelle zum Materialfluss.',
      sections: [
        { title: 'Belegung und Positionierung', paragraphs: ['Ein definierter Werkstückträger vereinfacht das Anfahren. Werden mehrere Lagen verwendet, spielen Stapelhöhe, Zwischenlagen und die erreichbare Entnahmerichtung eine Rolle. Eine quittierte Belegung hilft, leere Positionen und bereits bearbeitete Teile einzuordnen.'] },
        { title: 'Puffer aus Schicht und Nachschub ableiten', paragraphs: ['Für eine grobe Dimensionierung wird der vorgesehene Zeitraum bis zur nächsten Nachfüllung durch den realen Zellzyklus geteilt. Dazu kommen Reserven für Bedienintervalle, Teilevarianz und organisatorische Unterbrechungen. Auch die Ablagekapazität fertig bearbeiteter Teile muss zum Zeitraum passen.'] },
      ],
    },
    en: {
      slug: 'palletizing', title: 'Palletizing and workpiece buffers',
      description: 'Plan palletizing for industrial robot cells with workpiece carriers, loading patterns, buffers and pallet exchange states.',
      lead: 'In a production cell, pallets provide defined positions for blanks or finished parts. The loading pattern, buffer duration and pallet exchange together form the material-flow interface.',
      sections: [
        { title: 'Loading patterns and positioning', paragraphs: ['A defined part carrier simplifies the robot approach. With multiple layers, stack height, separators and accessible pickup direction matter. Confirmed occupancy helps identify empty positions and parts that have already been machined.'] },
        { title: 'Size the buffer for shifts and replenishment', paragraphs: ['An initial capacity estimate divides the planned time until replenishment by the actual cell cycle. Allow for operator intervals, part variation and organisational interruptions. The finished-part output capacity needs to cover that period as well.'] },
      ],
    },
  },
  {
    id: 'retrofit', group: 'automation', related: ['cnc', 'machine-safety', 'cnc-retrofit-guide', 'retrofit-guide'],
    de: {
      slug: 'retrofit', title: 'Retrofit und Maschinenmodernisierung',
      description: 'Voraussetzungen für den Retrofit einer Werkzeugmaschine. Mechanischer Bestand, Steuerung, Schnittstellen und Produktionsstillstand bewerten.',
      lead: 'Ein Retrofit modernisiert ausgewählte Funktionen einer vorhandenen Maschine. Für ein Automatisierungsprojekt ist zuerst zu klären, welche Mechanik, Steuerung und Peripherie weitergenutzt werden können.',
      sections: [
        { title: 'Bestand technisch bewerten', paragraphs: ['Der Ist-Stand umfasst die gepflegte Dokumentation, die tatsächlich installierten Optionen, den Zustand von Mechanik und Elektrik sowie die Verfügbarkeit von Service und Ersatzteilen. Für die Beschickung kommen Arbeitsraum, Tür, Spannmittel und die mögliche Maschinenkommunikation hinzu.'] },
        { title: 'Umbau, Stillstand und Wiederanlauf abgrenzen', paragraphs: ['Die Variante wird anhand von verfügbarem Stillstandsfenster, erwarteter Restlaufzeit und Aufwand für Wiederinbetriebnahme bewertet. Vor Änderungen sind Verantwortlichkeiten für die Bewertung der Maschine, die Dokumentation und erforderliche Prüfungen projektbezogen zu klären.'], links: safetySources },
      ],
    },
    en: {
      slug: 'machine-retrofit', title: 'Machine retrofit and modernisation',
      description: 'Assess machine-tool retrofit prerequisites, including existing mechanics, controls, interfaces and production downtime.',
      lead: 'A retrofit updates selected functions on an existing machine. An automation project begins by identifying the mechanical, controls and peripheral equipment that can stay in use.',
      sections: [
        { title: 'Assess the installed equipment', paragraphs: ['The baseline includes maintained documentation, installed options, mechanical and electrical condition, and the availability of service and spare parts. For automated tending, assess the working area, door, workholding and possible machine communications as well.'] },
        { title: 'Define the modification, downtime and restart', paragraphs: ['Assess each option against the available shutdown window, expected remaining service life and recommissioning effort. Before modification, establish responsibility for machine assessment, documentation and any required verification.'], links: safetySources },
      ],
    },
  },
];

const engineeringPages = [
  {
    id: 'engineering', group: 'engineering', offering: true,
    related: ['plc', 'controls', 'vision', 'grippers', 'industrial-networks', 'machine-safety', 'cabinets'],
    de: {
      slug: 'engineering', title: 'Engineering und Anlagenintegration',
      description: 'Mechanik, Sensorik, Steuerung und Bedienung für industrielle Automatisierungsprojekte zusammen auslegen und prüfen.',
      lead: 'Engineering verbindet den physischen Prozess mit der Steuerung. Layout, Greifer, Sensorik und Bedienung werden so geplant, dass sie denselben Ablauf abbilden.',
      sections: [
        { title: 'Übergaben und Verantwortlichkeiten definieren', paragraphs: ['Die Funktionsbeschreibung legt fest, wo ein Werkstück bereitliegt, welche Anlage einen Schritt ausführt und wie der Zustand gemeldet wird. Daraus ergeben sich die mechanischen Anforderungen, das Schnittstellenverzeichnis und die Bedienabläufe.'] },
        { title: 'Prüfbare Übergabe vorbereiten', paragraphs: ['Testfälle folgen aus typischen Varianten, Grenzbedingungen und Fehlern. Ein Prüfplan beschreibt Ausgangslage, erwartetes Verhalten und Ergebnis. Die vereinbarte Dokumentation unterstützt den Betrieb bei Diagnose, Wartung und späteren Änderungen.'] },
      ],
    },
    en: {
      slug: 'engineering', title: 'Engineering and systems integration',
      description: 'Design and verify the mechanical systems, sensors, controls and operator workflows of an industrial automation project together.',
      lead: 'Engineering connects the physical process with the controls. Layout, grippers, sensors and operator controls are designed to support the same workflow.',
      sections: [
        { title: 'Define handovers and responsibilities', paragraphs: ['The functional description records where a part is ready, which system performs a step and how its state is reported. This informs the mechanical requirements, interface register and operator workflows.'] },
        { title: 'Prepare a verifiable handover', paragraphs: ['Test cases follow from typical variants, boundary conditions and faults. A test plan records the starting state, expected behaviour and result. The agreed documentation helps operators diagnose, maintain and modify the system later.'] },
      ],
    },
  },
  {
    id: 'plc', group: 'engineering', related: ['controls', 'industrial-networks', 'cnc-interface'],
    de: {
      slug: 'sps-programmierung', title: 'SPS-Programmierung für Automatisierungsabläufe',
      description: 'SPS-Programmierung für Anlagenabläufe verstehen. Zustände, Diagnose, Schnittstellen und Wiederanlauf in Roboterzellen planen.',
      lead: 'Die SPS koordiniert Zustände, Betriebsarten und Schnittstellen. Eine nachvollziehbare Ablaufstruktur hilft, Störungen einzugrenzen und einen unterbrochenen Prozess eindeutig einzuordnen.',
      sections: [
        { title: 'Prozessschritte und Zustände sichtbar machen', paragraphs: ['Für jeden Zustand werden Bedingungen, Aktion und Rückmeldung definiert. Warnungen sollten den betroffenen Prozessschritt und die fehlende Rückmeldung benennen. Beim Wiederanlauf sind die tatsächlichen Maschinen- und Werkstückzustände relevant.'] },
        { title: 'Steuerungsumgebung aus dem Bestand ableiten', paragraphs: ['In TwinCAT kann die SPS-Laufzeit mit PC-basierter Steuerung und EtherCAT-Peripherie verbunden werden. Bei einem Siemens-Bestand klärt die Bestandsaufnahme Projektstand, CPU- und Softwareversion sowie vorhandene Optionen. Die geeignete Plattform ergibt sich aus den Projektrahmenbedingungen.'], links: [beckhoffSource] },
      ],
    },
    en: {
      slug: 'plc-programming', title: 'PLC programming for automation sequences',
      description: 'Understand PLC programming for automation, including sequence states, diagnostics, interfaces and restart in robot cells.',
      lead: 'The PLC coordinates sequence states, operating modes and interfaces. A clear sequence structure helps identify faults and establish where an interrupted process has stopped.',
      sections: [
        { title: 'Make process steps and states visible', paragraphs: ['Define the conditions, action and feedback for each state. Alarms should identify the process step and feedback involved. A restart depends on the actual position and state of the equipment and workpieces.'] },
        { title: 'Assess the installed controls environment', paragraphs: ['In TwinCAT, the PLC runtime can be combined with PC-based control and EtherCAT equipment. Assessing an existing Siemens installation involves establishing the project revision, CPU and software versions, and available options. The choice of platform depends on each project.'], links: [beckhoffSource] },
      ],
    },
  },
  {
    id: 'controls', group: 'engineering', related: ['plc', 'cabinets', 'industrial-networks', 'engineering'],
    de: {
      slug: 'steuerungstechnik', title: 'Steuerungstechnik und Prozessvisualisierung',
      description: 'Steuerungstechnik für Roboter, CNC und Peripherie. Aufgaben zwischen Anlagensteuerung, Bedienoberfläche und Überwachung definieren.',
      lead: 'Steuerungstechnik verteilt Aufgaben zwischen Anlagensteuerung, CNC, Roboter und Peripherie. Die Bedienoberfläche macht Betriebszustände und Eingriffe für das Produktionsteam verständlich.',
      sections: [
        { title: 'Aufgaben der einzelnen Systeme zuordnen', paragraphs: ['Die CNC verantwortet beispielsweise den Bearbeitungszyklus. Der Roboter führt den Werkstückwechsel aus und die Zellensteuerung koordiniert die übergeordneten Zustände. Eine klare Zuordnung verhindert widersprüchliche Befehle zwischen den Systemen.'] },
        { title: 'Prozessanzeige und Maschinenüberwachung', paragraphs: ['Eine Visualisierung zeigt an, welche Station auf ein Teil oder eine Rückmeldung wartet. Für Maschinenüberwachung können Betriebszeit, Stillstandsgründe und Zyklusstatus ausgewertet werden, sofern diese Signale im Projekt verfügbar und eindeutig definiert sind.'] },
      ],
    },
    en: {
      slug: 'control-systems', title: 'Control systems and process visualisation',
      description: 'Control systems for robots, CNC machines and peripheral equipment, with clear roles for cell control, operator interfaces and monitoring.',
      lead: 'Controls distribute tasks between the cell controller, CNC, robot and peripherals. The operator interface makes operating states and available interventions clear to the production team.',
      sections: [
        { title: 'Assign responsibilities to each system', paragraphs: ['For example, the CNC owns the machining cycle. The robot performs part changes and the cell controller coordinates overall states. Clear ownership prevents conflicting commands between systems.'] },
        { title: 'Process display and machine monitoring', paragraphs: ['A display shows which station is waiting for a part or for feedback. Machine monitoring can analyse running time, downtime causes and cycle status when those signals are available and unambiguously defined.'] },
      ],
    },
  },
  {
    id: 'cabinets', group: 'engineering', related: ['engineering', 'controls', 'machine-safety'],
    de: {
      slug: 'schaltschrankbau', title: 'Schaltschrankplanung für Automatisierungsanlagen',
      description: 'Technische Anforderungen an Schaltschränke für Robotik und Automation. Einbau, Versorgung, Wartungszugang und Dokumentation koordinieren.',
      lead: 'Bei der Schaltschrankplanung müssen Einbauort, Versorgung, Peripherie und Wartungszugang zusammenpassen. Die Anforderungen werden vor dem Aufbau im Anlagenkonzept festgehalten.',
      sections: [
        { title: 'Platzbedarf und Umgebung berücksichtigen', paragraphs: ['Abmessungen, Verlustleistung und Umgebungseinflüsse prägen die Wahl von Gehäuse und Einbauort. Ein Anlagenlayout sollte Kabelwege, Bedienzugänge und Platz zum Austausch von Bauteilen vorsehen.'] },
        { title: 'Dokumentation mit dem Aufbau abgleichen', paragraphs: ['Kennzeichnung, Geräte- und Klemmenzuordnung sowie der revidierte Schaltplan unterstützen Inbetriebnahme und Wartung. Prüfumfang und elektrische Anforderungen hängen von der jeweiligen Anlage, ihrem Einsatzort und den vereinbarten Verantwortlichkeiten ab.'] },
      ],
    },
    en: {
      slug: 'control-cabinet-planning', title: 'Control cabinet planning',
      description: 'Technical requirements for automation control cabinets, including installation, power, maintenance access and documentation.',
      lead: 'Cabinet planning aligns installation location, power supply, peripherals and maintenance access. These requirements should be recorded in the system design before assembly.',
      sections: [
        { title: 'Allow for space and environmental conditions', paragraphs: ['Dimensions, heat dissipation and environmental factors shape enclosure and location selection. The layout should provide cable routes, service access and room to replace components.'] },
        { title: 'Reconcile documentation with the installation', paragraphs: ['Labels, device and terminal assignments, and updated drawings support commissioning and maintenance. Verification scope and electrical requirements depend on the system, the installation site and agreed responsibilities.'] },
      ],
    },
  },
  {
    id: 'vision', group: 'engineering', offering: true, related: ['handling', 'integration', 'machine-vision-guide'],
    de: {
      slug: 'bildverarbeitung', title: 'Industrielle Bildverarbeitung und Kamerasysteme',
      description: 'Kamerasysteme für Lageerkennung, Werkstückidentifikation und Inline-Prüfung auslegen. Optik, Beleuchtung und Rückmeldung abstimmen.',
      lead: 'Wir integrieren KEYENCE-Kameras in Roboterzellen und Prüfstationen. Sie erfassen die Lage eines Werkstücks vor dem Greifen, lesen Teilecodes oder prüfen nach der Bearbeitung, ob eine Bohrung vorhanden ist.',
      sections: [
        { title: 'Den Greifpunkt aus dem Kamerabild bestimmen', paragraphs: ['Wenn Teile auf einem Förderband verdreht ankommen, ermittelt die Kamera Position und Drehwinkel. Wir übertragen diese Werte in das Koordinatensystem des Roboters. So kann ein KUKA-Roboter seinen Griff an die tatsächliche Lage des Teils anpassen.'] },
        { title: 'Die Kamera mit Musterteilen erproben', paragraphs: ['Wir wählen Sichtfeld, Auflösung, Arbeitsabstand und Beleuchtung passend zum Prüfmerkmal. An Musterteilen prüfen wir, wie sich Reflexionen, Ölfilme und wechselnde Oberflächen auf die Erkennung auswirken.'] },
        { title: 'Prüfergebnisse an die SPS übergeben', paragraphs: ['Wir legen fest, wie die Steuerung auf das Ergebnis der KEYENCE-Kamera reagiert. Fehlt zum Beispiel eine Bohrung, kann der Roboter das Teil getrennt ablegen. Ist das Bild uneindeutig, kann die Steuerung eine erneute Aufnahme anfordern.'], links: [visionSource] },
      ],
    },
    en: {
      slug: 'industrial-machine-vision', title: 'Industrial machine vision and camera systems',
      description: 'Design industrial camera systems for part location, identification and inline inspection with coordinated optics, lighting and feedback.',
      lead: 'We integrate KEYENCE cameras into robot cells and inspection stations. They locate workpieces before pickup, read part codes or check whether a hole is present after machining.',
      sections: [
        { title: 'Use the camera image to guide the gripper', paragraphs: ['When parts arrive on a conveyor at different angles, the camera measures their position and rotation. We convert these values into robot coordinates so a KUKA robot can adjust its grip to the position of each part.'] },
        { title: 'Test the camera with sample parts', paragraphs: ['We select the field of view, resolution, working distance and lighting to suit the feature under inspection. We use sample parts to check how reflections, oil films and variations in surface finish affect detection.'] },
        { title: 'Send inspection results to the PLC', paragraphs: ['We define how the controller responds to the result from the KEYENCE camera. For example, the robot can set aside a part with a missing hole. If the image is inconclusive, the controller can request another image.'], links: [visionSource] },
      ],
    },
  },
  {
    id: 'grippers', group: 'engineering', offering: true, related: ['handling', 'cnc', 'robot-payload', 'dual-gripper'],
    de: {
      slug: 'greifertechnik', title: 'Greifertechnik und Handlingsysteme',
      description: 'Greifertechnik für Werkstückhandling und CNC-Beladung. Greifprinzip, Werkstückoberfläche, Platz und Rückmeldung aufeinander abstimmen.',
      lead: 'Der Greifer verbindet Roboter und Werkstück. Greiffinger, Antrieb, Sensorik und Anschluss müssen zum Bauteil, zur Bewegung und zur Prozessumgebung passen.',
      sections: [
        { title: 'Greifprinzip und Werkstückoberfläche', paragraphs: ['Greifkonturen können ein Teil geometrisch sichern oder über Kraft und Reibung halten. Form, Gewicht, Oberflächenzustand und Beschleunigung prägen die Auslegung. Bei pneumatischer, elektrischer oder anderer Betätigung beeinflussen Versorgung und Diagnose die Auswahl.'] },
        { title: 'Die Aufnahme prüfbar machen', paragraphs: ['Greiferstatus und Werkstückstatus sind unterschiedliche Informationen. Je nach Aufgabe kann eine zusätzliche Erfassung erforderlich sein, um leeren Griff, falsche Lage oder einen instabilen Sitz zu erkennen. Wechselfinger oder Doppelgreifer können das Konzept erweitern, wenn Platz und Lastreserven ausreichen.'] },
      ],
    },
    en: {
      slug: 'gripper-technology', title: 'Gripper technology and handling systems',
      description: 'Gripper technology for workpiece handling and CNC loading, aligned with the grip principle, part surface, clearance and feedback.',
      lead: 'The gripper connects the robot and workpiece. Fingers, actuation, sensing and mounting must suit the part, motion and process environment.',
      sections: [
        { title: 'Grip principle and workpiece surface', paragraphs: ['Finger geometry can physically capture a workpiece or hold it through force and friction. Shape, weight, surface condition and acceleration affect the design. Power supply and diagnostics inform the choice of pneumatic, electric or other actuation.'] },
        { title: 'Make a pickup verifiable', paragraphs: ['Gripper state and workpiece state are different information. To detect an empty grip, incorrect orientation or unstable seating, a process may need additional sensing. Interchangeable fingers or dual grippers can extend the concept if clearance and load margins permit.'] },
      ],
    },
  },
  {
    id: 'industrial-networks', group: 'engineering', offering: true, related: ['plc', 'controls', 'cnc-interface', 'integration'],
    de: {
      slug: 'industrielle-kommunikation', title: 'Industrielle Kommunikation und Schnittstellen',
      description: 'Industrielle Kommunikation zwischen Roboter, CNC, SPS und Peripherie. Prozesssignale, Ethernet und Maschinenzustände abstimmen.',
      lead: 'Industrielle Kommunikation verbindet Informationen aus Roboter, CNC, SPS, Kameras und Leitebene. Entscheidend ist, wofür ein Signal verwendet wird und wie die Beteiligten auf fehlende Daten reagieren.',
      sections: [
        { title: 'Daten nach ihrer Funktion einordnen', paragraphs: ['Zyklische Prozessdaten, Auftragsinformationen und historische Laufzeiten haben unterschiedliche Anforderungen an Aktualität und Verfügbarkeit. EtherCAT ist ein Industrial-Ethernet-System für Automatisierung. OPC UA bietet Dienste und Informationsmodelle für den systemübergreifenden Datenaustausch.'], links: ethernetSources },
        { title: 'Schnittstellen modellieren und testen', paragraphs: ['Eine Signalliste definiert Richtung, Einheit, Bedeutung, Gültigkeit sowie Verhalten bei Unterbrechung. Für den Betrieb kommen Wartungszugriffe, Rechte und die dokumentierte Einbindung in die vorhandene Infrastruktur hinzu. Die konkrete Anbindung richtet sich nach den installierten Baugruppen und Optionen.'] },
      ],
    },
    en: {
      slug: 'industrial-communications', title: 'Industrial communications and interfaces',
      description: 'Plan industrial communications between the robot, CNC, PLC and peripherals, with clear process signals and machine state information.',
      lead: 'Industrial communications connect information from robots, CNC machines, PLCs, cameras and supervisory systems. The purpose of each signal and the response to missing data are central design decisions.',
      sections: [
        { title: 'Classify data by function', paragraphs: ['Cyclic process data, job information and historical run times have different requirements for timing and availability. EtherCAT is an industrial Ethernet system for automation. OPC UA provides services and information models for data exchange between systems.'], links: ethernetSources },
        { title: 'Model and test the interfaces', paragraphs: ['A signal list defines direction, unit, meaning, validity and behaviour on interruption. Maintenance access, permissions and documented integration with existing infrastructure are also relevant. The specific connection depends on the installed hardware and options.'] },
      ],
    },
  },
  {
    id: 'machine-safety', group: 'engineering', related: ['robot-cells', 'retrofit', 'cell-planning'],
    de: {
      slug: 'maschinensicherheit', title: 'Maschinensicherheit in der Zellenplanung',
      description: 'Maschinensicherheit bei der Planung von Roboterzellen berücksichtigen. Risikobeurteilung, Schutzkonzept und Prüfverantwortung einordnen.',
      lead: 'Bei der Zellenplanung werden mögliche Gefährdungen für vorgesehene Betriebsarten, Einrichtung, Reinigung und Instandhaltung betrachtet. Daraus werden geeignete Schutzmaßnahmen abgeleitet und projektbezogen geprüft.',
      sections: [
        { title: 'Das Schutzziel beginnt bei der Anwendung', paragraphs: ['Werkstück, Greifer, Maschine und Robotik wirken gemeinsam. Materialzugänge, Bewegungsbereiche und vorhandene Maschinen bilden deshalb den Ausgangspunkt für die Risikobeurteilung und für die Planung von Schutzmaßnahmen.'] },
        { title: 'Verantwortung und belastbare Nachweise festlegen', paragraphs: ['Welche Prüfungen, Unterlagen und Rollen gelten, hängt von der konkreten Anlage, der Änderung und dem Zeitpunkt der Bereitstellung ab. Freigabestatus und Konformitätsaussagen setzen dokumentierte projektspezifische Nachweise voraus.'], links: safetySources },
      ],
    },
    en: {
      slug: 'machine-safety', title: 'Machine safety in robot cell planning',
      description: 'Include machine safety in robot cell planning by assessing hazards, protective measures and responsibility for verification.',
      lead: 'Cell planning assesses potential hazards across operating modes, setup, cleaning and maintenance. Projects define and verify protective measures based on that assessment.',
      sections: [
        { title: 'Start with the application', paragraphs: ['Workpieces, grippers, machines and robots interact in the same system. Material access, motion areas and installed equipment are therefore starting points for the risk assessment and planning of protective measures.'] },
        { title: 'Assign responsibility and obtain evidence', paragraphs: ['Required verification, documentation and roles depend on the specific equipment, modification and date of placing it on the market. Release status and conformity claims require documented evidence for the specific project.'], links: safetySources },
      ],
    },
  },
  {
    id: 'company', group: 'company', related: ['automation', 'engineering', 'contact'],
    de: {
      slug: 'unternehmen', title: 'Über step2automation',
      description: 'step2automation verbindet industrielle Robotik, CNC-Automatisierung und Engineering. Der technische Ansatz folgt dem Werkstück und dem Produktionsablauf.',
      lead: 'step2automation verbindet Robotik, CNC-Beschickung und Engineering für individuelle Fertigungsaufgaben. Ausgangspunkt sind reale Werkstücke, vorhandene Maschinen und erreichbare Produktionsziele.',
      sections: [
        { title: 'Fertigungswissen als Ausgangspunkt', paragraphs: ['Die Zusammenarbeit zwischen Fertigung und Automatisierung hilft, Werkstücktoleranzen, Aufspannung, Rüsten und Qualität früh in die Planung einzubeziehen. Die Website von step2part zeigt, welche CNC-Fertigungsaufgaben und Werkstoffe diesen Anwendungskontext prägen.'], links: networkLink('step2part', 'de', 'step2part – CNC-Fertigung') },
        { title: 'Technischer Austausch zum Projekt', paragraphs: ['Für das erste Gespräch reichen eine kurze Beschreibung des heutigen Ablaufs und die gewünschte Veränderung. Angaben zu Maschine, Werkstückfamilie und Ziel-Taktzeit helfen bei der Eingrenzung der technischen Fragen.'] },
        { title: 'Digitale Betriebsabläufe', paragraphs: ['Dokumentation, Aufgaben und Freigaben begleiten die technische Integration. WERK-CORE adressiert diese organisatorischen Abläufe im Industriebetrieb.'], links: networkLink('werk-core', 'de', 'WERK-CORE – Betriebssoftware') },
      ],
    },
    en: {
      slug: 'company', title: 'About step2automation',
      description: 'step2automation brings industrial robotics, CNC machine tending and engineering together around the workpiece and manufacturing workflow.',
      lead: 'step2automation combines robotics, CNC machine tending and engineering for individual production tasks. We start with the actual workpieces, installed machines and achievable production objectives.',
      sections: [
        { title: 'Start from manufacturing knowledge', paragraphs: ['Collaboration between machining and automation helps account for tolerances, workholding, changeovers and quality requirements early. The step2part website describes the CNC machining tasks and materials that shape this application context.'], links: networkLink('step2part', 'en', 'step2part – CNC machining') },
        { title: 'Discuss the engineering requirements', paragraphs: ['A short description of the current workflow and the change you want to make is enough for an initial discussion. Machine details, part family and target cycle time help narrow down the engineering questions.'] },
        { title: 'Digital workflows in industrial operations', paragraphs: ['Documentation, tasks and approvals accompany technical integration. WERK-CORE addresses these organisational workflows in industrial operations.'], links: networkLink('werk-core', 'en', 'WERK-CORE – industrial operations software') },
      ],
    },
  },
];

const knowledgePages = [
  {
    id: 'automation-value', group: 'knowledge', related: ['automation', 'investment-model', 'cnc-cost'],
    de: {
      slug: 'wissen/wann-lohnt-sich-roboterautomatisierung', title: 'Wann lohnt sich eine Roboterautomatisierung?',
      description: 'Roboterautomatisierung wirtschaftlich einordnen. Wiederholbarkeit, Maschinenbelegung und tatsächlich verfügbare Bedienzeit prüfen.',
      lead: 'Roboterautomatisierung kann sich lohnen, wenn ein wiederkehrender, technisch stabiler Prozess messbar mehr nutzbare Fertigungszeit schafft oder Personalbindung reduziert.',
      sections: [
        { title: 'Den Engpass mit Ist-Daten bestimmen', paragraphs: ['Beobachten Sie mehrere repräsentative Aufträge. Erfassen Sie Maschinenlaufzeit, manuelle Eingriffe, Wartezeit, Störungen und Nacharbeit. Bei einer Bearbeitung von 20 Minuten mit einem kurzen Werkstückwechsel ist der Nutzen anders gelagert als bei regelmäßigem Maschinenstillstand durch fehlenden Materialnachschub.'] },
        { title: 'Nutzen mit realistischen Randbedingungen rechnen', paragraphs: ['Bewerten Sie zusätzliche Fertigungszeit nur dann als Mehrerlös, wenn Kapazität gebraucht wird und der nachfolgende Prozess sie nutzen kann. Zeit, die Beschäftigte für andere Aufgaben gewinnen, ist ein eigener Nutzen. Stellen Sie einmalige Investitionen, laufende Kosten und Anlaufaufwand gegenüber.'], bullets: ['Engpass und Zielgröße vor der Investition festlegen', 'Qualität, Ergonomie und Verfügbarkeit gesondert bewerten', 'Eine vorsichtige und eine günstige Annahme durchrechnen'] },
      ],
    },
    en: {
      slug: 'insights/when-robotic-automation-pays', title: 'When does robotic automation pay off?',
      description: 'Assess whether robotic automation is worthwhile by checking repeatability, machine utilisation and the operator time actually available.',
      lead: 'Robotic automation can pay off when a stable, repetitive process creates measurably more usable machine time or reduces the time operators are tied to the machine.',
      sections: [
        { title: 'Find the bottleneck in production data', paragraphs: ['Observe several representative jobs. Record machine time, manual interventions, waiting, faults and rework. A twenty-minute machining cycle with a short part change has a different business case from a machine that routinely sits idle waiting for material.'] },
        { title: 'Use realistic assumptions', paragraphs: ['Value extra machine time as additional revenue only where demand exists and downstream processes can absorb it. Operator time made available for other work is a separate benefit. Compare the benefits with one-off investment, running costs and ramp-up cost.'], bullets: ['Identify the bottleneck and target before investing', 'Assess quality, ergonomics and availability separately', 'Calculate a cautious case and a favourable case'] },
      ],
    },
  },
  {
    id: 'cnc-retrofit-guide', group: 'knowledge', related: ['cnc', 'retrofit-guide', 'cnc-interface'],
    de: {
      slug: 'wissen/bestehende-cnc-maschine-automatisieren', title: 'Wie lässt sich eine bestehende CNC-Maschine automatisieren?',
      description: 'Praxisorientierte Prüfung für die automatische Beschickung einer CNC-Bestandsmaschine. Tür, Spannmittel, Signale und Werkstückwechsel.',
      lead: 'Eine vorhandene CNC-Maschine lässt sich zum automatischen Werkstückwechsel nutzen, wenn Arbeitsraum, Spannmittel, Zugang und Schnittstellen den Ablauf zuverlässig ermöglichen.',
      sections: [
        { title: 'Bestandsaufnahme an der konkreten Maschine', paragraphs: ['Sammeln Sie Typenschild, Softwarestand, Betriebsanleitung und Optionsliste. Prüfen Sie mit den zuständigen Personen, ob der Hersteller eine Beschickungsschnittstelle oder Nachrüstung vorsieht und welche Zustände im Bestand verfügbar sind. Der Modellname allein klärt diese Fragen selten.'], links: [machineTendingSource] },
        { title: 'Einen repräsentativen Werkstückwechsel betrachten', paragraphs: ['Untersuchen Sie, wie der Greifer durch die Tür zur Spannung gelangt und das Werkstück ablegt. Prüfen Sie mit Musterteilen, welche Späne oder Kühlmittelreste den Griff und die Auflage beeinflussen. Leiten Sie daraus Anforderungen an den Ablauf, die Rückmeldungen und die Prozessprüfung ab.'] },
      ],
    },
    en: {
      slug: 'insights/automating-an-existing-cnc-machine', title: 'How can an existing CNC machine be automated?',
      description: 'Assess an existing CNC machine for automated tending by checking the door, workholding, signals and part change.',
      lead: 'An existing CNC machine can support automated part changes when its working area, workholding, access and interfaces reliably support the workflow.',
      sections: [
        { title: 'Assess the specific installed machine', paragraphs: ['Collect the nameplate data, software version, operating instructions and options list. Ask the responsible teams whether a manufacturer tending interface or retrofit is available and which states the machine can expose today. The model name alone rarely answers these questions.'], links: [machineTendingSource] },
        { title: 'Study a representative part change', paragraphs: ['Examine how the gripper reaches through the door and places the workpiece in the fixture. Use trial parts to understand how chips and residual coolant affect gripping and seating. Translate these observations into workflow, feedback and process verification requirements.'] },
      ],
    },
  },
  {
    id: 'robot-payload', group: 'knowledge', related: ['robotics', 'grippers', 'dual-gripper'],
    de: {
      slug: 'wissen/robotertraglast-bestimmen', title: 'Welche Robotertraglast wird benötigt?',
      description: 'Robotertraglast aus Greifer, Werkstücken, Anbauteilen und Lastdaten bestimmen. Schwerpunkt und Trägheit im Einsatz prüfen.',
      lead: 'Für die Vorauswahl zählen Werkstück, Greifer und alle Anbauteile am Roboterflansch. Die zulässige Last hängt außerdem von Schwerpunkt, Trägheit und Bewegungsprofil ab.',
      sections: [
        { title: 'Den schwersten Betriebszustand aufnehmen', paragraphs: ['Erfassen Sie Werkzeug, Adapter, mitbewegte Technik und die schwerste zulässige Werkstückkombination. Ein Doppelgreifer kann im Wechselmoment gleichzeitig ein Rohteil und ein bearbeitetes Teil tragen. Prüfen Sie alle vorgesehenen Beladungszustände.'] },
        { title: 'Lastdaten gegen das konkrete Modell prüfen', paragraphs: ['Der Abstand des Schwerpunkts verändert die Momente am Flansch. Eine lange Anordnung kann daher mehr Einfluss haben als eine kleine Erhöhung der Masse. Die Vorauswahl muss am Lastdiagramm und mit den Herstellerwerkzeugen für die konkrete Kombination geprüft werden. Prüfen Sie Reichweite und Orientierung separat.'] },
      ],
    },
    en: {
      slug: 'insights/robot-payload-selection', title: 'What robot payload do you need?',
      description: 'Assess robot payload from the gripper, workpieces and attachments. Verify centre of gravity and inertia for the actual application.',
      lead: 'The initial robot selection includes the workpiece, gripper and every attachment at the wrist. Permissible loads also depend on centre of gravity, inertia and motion profile.',
      sections: [
        { title: 'Record the heaviest operating state', paragraphs: ['Include the tool, adapter, moving equipment and heaviest permitted workpiece combination. A dual gripper may carry a blank and a machined part at the same time during a change. Check each intended load state.'] },
        { title: 'Check the load against the specific model', paragraphs: ['The centre-of-gravity offset changes moments at the wrist. A longer tool assembly can therefore have a greater effect than a small mass increase. Verify the initial selection against the manufacturer’s load diagram and tools for the specific combination. Check reach and orientation separately.'] },
      ],
    },
  },
  {
    id: 'cnc-interface', group: 'knowledge', related: ['cnc', 'industrial-networks', 'plc'],
    de: {
      slug: 'wissen/kommunikation-roboter-cnc', title: 'Wie kommunizieren Roboter und CNC?',
      description: 'Das Prinzip der Kommunikation zwischen Roboter und CNC. Freigaben, Zustände, Quittungen und Fehlerfälle bei der Maschinenbeschickung.',
      lead: 'Roboter und CNC stimmen einen Werkstückwechsel über definierte Zustände und Quittungen ab. Die konkrete Anbindung hängt von den Optionen und Verantwortlichkeiten in der Anlage ab.',
      sections: [
        { title: 'Ein Handshake macht den Schritt nachvollziehbar', paragraphs: ['Beispielsweise meldet die CNC, dass die Bearbeitung abgeschlossen ist. Die Zellenlogik prüft, ob der Wechsel vorgesehen ist, und der Roboter bestätigt den Abschluss seiner Aufgabe. Eine klare Definition je Zustand reduziert Mehrdeutigkeiten bei verspäteten oder abgebrochenen Signalen.'] },
        { title: 'Fehlerfälle gehören in die Spezifikation', paragraphs: ['Definieren Sie, wie eine fehlende Quittung, ein Kommunikationsverlust oder ein Neustart angezeigt wird. Der Ablauf muss den tatsächlichen Prozesszustand wiederfinden können. Diagnose- und Prozessdaten werden entsprechend ihrer Funktion verarbeitet. Sicherheitsfunktionen sind im projektspezifischen Schutzkonzept zu bewerten.'], links: ethernetSources },
      ],
    },
    en: {
      slug: 'insights/robot-cnc-communication', title: 'How do a robot and CNC machine communicate?',
      description: 'Understand robot-to-CNC communication for machine tending, including permission, state, acknowledgement and fault handling.',
      lead: 'The robot and CNC coordinate the workpiece change through defined states and acknowledgements. Actual connectivity depends on installed options and responsibilities in the cell.',
      sections: [
        { title: 'A handshake makes each step traceable', paragraphs: ['For example, the CNC reports that machining is complete. Cell logic checks that the change is due and the robot acknowledges the end of its task. Clear definitions for each state reduce ambiguity when signals are delayed or interrupted.'] },
        { title: 'Include fault cases in the specification', paragraphs: ['Define how a missing acknowledgement, loss of communication or restart is reported. The workflow needs to recover the actual process state. Diagnostics and process information are handled according to their function. Safety functions require assessment in the project-specific protective concept.'], links: ethernetSources },
      ],
    },
  },
  {
    id: 'dual-gripper', group: 'knowledge', related: ['grippers', 'cnc', 'robot-payload'],
    de: {
      slug: 'wissen/doppelgreifer-cnc', title: 'Welche Vorteile bietet ein Doppelgreifer?',
      description: 'Doppelgreifer bei der CNC-Beschickung bewerten. Werkstückwechsel, Nebenzeit, Roboternutzlast und Bauraum vergleichen.',
      lead: 'Ein Doppelgreifer kann Rohteil und Fertigteil in einem Maschinenbesuch wechseln. Der Nutzen hängt davon ab, welche Wege dadurch tatsächlich entfallen und welche Last und Störkontur hinzukommen.',
      sections: [
        { title: 'Die Wechselzeit an der Maschine vergleichen', paragraphs: ['Der Roboter kann einen Rohling mitführen, das Fertigteil aufnehmen und den Rohling direkt einsetzen. Die Fahrt zur Ablage verschiebt sich in die anschließende Bearbeitungszeit, sofern Layout und Ablauf dies erlauben. Messen Sie den Maschinenstillstand beim Wechsel für beide Varianten.'] },
        { title: 'Zusätzliche Anforderungen einrechnen', paragraphs: ['Zwei Werkstücke, Aufnahmen und Sensoren erhöhen Masse und Platzbedarf. Besonders eng sind oft Türdurchgang und Spannbereich. Bei einer Unterbrechung müssen beide Greiferplätze getrennt und eindeutig bewertet werden können.'] },
      ],
    },
    en: {
      slug: 'insights/dual-grippers-for-cnc', title: 'What are the advantages of a dual gripper?',
      description: 'Assess dual grippers for CNC tending by comparing change time, non-cutting time, robot payload and clearance.',
      lead: 'A dual gripper can unload the finished part and load a blank in one visit to the machine. The benefit depends on which movements are eliminated and what additional load and clearance the tool requires.',
      sections: [
        { title: 'Compare the change time at the machine', paragraphs: ['The robot can carry a blank, pick up the finished part and insert the blank directly. Travel to the unload station can then occur during machining where the layout and sequence allow it. Measure the period when the machine is stopped for both options.'] },
        { title: 'Account for additional requirements', paragraphs: ['Two workpieces, fixtures and sensors add weight and bulk. The doorway and workholding area are often especially tight. After an interruption, each of the two gripper positions needs a separate and unambiguous assessment.'] },
      ],
    },
  },
  {
    id: 'cell-planning', group: 'knowledge', related: ['robot-cells', 'machine-safety', 'handling'],
    de: {
      slug: 'wissen/roboterzelle-planen', title: 'Wie plant man eine Roboterzelle?',
      description: 'Roboterzellen planen vom Materialfluss bis zur Erprobung. Layout, Bedienung und prüfbare Anforderungen für den späteren Betrieb.',
      lead: 'Die Planung einer Roboterzelle beginnt mit Materialfluss, Prozesszuständen und Zielgrößen. Dann lassen sich Layout, Zugänge und technische Anforderungen der Stationen ausarbeiten.',
      sections: [
        { title: 'Die bewegten Teile und die stationären Grenzen erfassen', paragraphs: ['Skizzieren Sie Einbringung, Roh- und Fertigteilplätze, Stationen und Bedienzugänge. Erfassen Sie die größten Werkstücke, volle Behälter, Maschinentüren und die für Service benötigte Fläche. Berücksichtigen Sie auch die Aufstellung und Versorgung der Komponenten.'] },
        { title: 'Abnahmefälle in die Planung aufnehmen', paragraphs: ['Prüfen Sie vor der Detailplanung, welche Werkstückvarianten und Zustandsübergänge später gemessen werden sollen. Planen Sie Rüsten und Nachfüllen als eigene Abläufe. Dokumentieren Sie Soll-Takt, Messbedingungen und zulässige Abweichungen für den Vergleich beim Anlauf.'], links: safetySources },
      ],
    },
    en: {
      slug: 'insights/planning-a-robot-cell', title: 'How do you plan a robot cell?',
      description: 'Plan a robot cell from material flow to trials, covering layout, operator access and testable operating requirements.',
      lead: 'Robot cell planning starts with material flow, process states and targets. These inform the layout, access and technical requirements at each station.',
      sections: [
        { title: 'Map moving parts and fixed constraints', paragraphs: ['Sketch deliveries, blank and finished-part positions, process stations and operator access. Record the largest workpieces, full containers, machine doors and space needed for servicing. Include component installation and utilities.'] },
        { title: 'Include acceptance cases in the design', paragraphs: ['Before detailed design, decide which variants and state transitions will be tested. Plan changeovers and replenishment as their own workflows. Record the target cycle, measurement conditions and permitted deviations so they can be compared during ramp-up.'], links: safetySources },
      ],
    },
  },
  {
    id: 'cnc-cost', group: 'knowledge', related: ['cnc', 'automation-value', 'investment-model'],
    de: {
      slug: 'wissen/kosten-cnc-automatisierung', title: 'Was kostet eine CNC-Automatisierung?',
      description: 'Die wesentlichen Kostentreiber einer CNC-Automatisierung einordnen, von Werkstückzuführung und Greifer bis zur Integration und Inbetriebnahme.',
      lead: 'Die Kosten einer CNC-Automatisierung hängen von Werkstücken, Maschinenoptionen, Puffer, Greifer, Schutzkonzept und Integrationsaufwand ab. Eine belastbare Schätzung braucht einen abgegrenzten Liefer- und Prüfumfang.',
      sections: [
        { title: 'Positionen für eine Kostenschätzung', paragraphs: ['Erfassen Sie Roboter und Peripherie, Zuführung und Ablage, Greifer und Spannmittel, Steuerung und Integration, Schutzmaßnahmen, Dokumentation und Inbetriebnahme. Für Bestandsmaschinen gehören erforderliche Anpassungen und mögliche Stillstandskosten ebenfalls in die Betrachtung.'] },
        { title: 'Prüf- und Betriebsaufwand berücksichtigen', paragraphs: ['Investition, Anlauf und laufender Betrieb lassen sich getrennt vergleichen. Planen Sie Aufwände für Bemusterung, Rüsten, unterbrechungsbedingte Tests, Wartung und Ersatzteile ein. Die technischen Annahmen hinter dem Umfang müssen für mehrere Konzepte gleich sein.'] },
      ],
    },
    en: {
      slug: 'insights/cnc-automation-cost', title: 'How much does CNC automation cost?',
      description: 'Assess the main cost drivers for CNC automation, from part feeding and grippers to integration and commissioning.',
      lead: 'CNC automation cost depends on part geometry, machine options, buffers, grippers, protective measures and integration effort. A robust estimate needs a defined delivery and verification scope.',
      sections: [
        { title: 'Cost items for an initial estimate', paragraphs: ['List the robot and peripherals, infeed and output, grippers and workholding, controls and integration, protective measures, documentation and commissioning. For existing machines, consider required modifications and potential downtime cost.'] },
        { title: 'Account for verification and operation', paragraphs: ['Compare investment, ramp-up and ongoing operation separately. Include trial parts, changeovers, interrupted-cycle tests, maintenance and replacement parts. Use the same technical assumptions when comparing concepts.'] },
      ],
    },
  },
  {
    id: 'retrofit-guide', group: 'knowledge', related: ['retrofit', 'cnc-retrofit-guide', 'machine-safety'],
    de: {
      slug: 'wissen/voraussetzungen-maschinen-retrofit', title: 'Welche Voraussetzungen gelten bei einem Retrofit?',
      description: 'Unterlagen, mechanischen Zustand, Optionen und Abnahmefenster bei einem Retrofit strukturiert prüfen.',
      lead: 'Für einen Retrofit braucht es einen nachvollziehbaren Maschinenbestand, eine technisch geeignete Basis und ein abgestimmtes Umbau- und Abnahmefenster.',
      sections: [
        { title: 'Dokumentation und installierte Optionen vergleichen', paragraphs: ['Gleichen Sie Dokumentationsstand und Maschine ab. Bewerten Sie vorhandene Umbauten, Ersatzteilverfügbarkeit, Funktion der Mechanik und den Zugriff auf die Steuerungsdaten. Halten Sie offene Punkte für den Ortstermin fest.'] },
        { title: 'Geltungsbereich der Änderung und Prüfung festlegen', paragraphs: ['Besprechen Sie mit den verantwortlichen Stellen, welche bisherigen Funktionen und Schnittstellen die Änderung berührt. Stimmen Sie Prüfungen, Ersatzstrategie, Wiederinbetriebnahme und die Dokumentation der tatsächlich ausgeführten Änderung auf das Zeitfenster ab.'], links: safetySources },
      ],
    },
    en: {
      slug: 'insights/machine-retrofit-prerequisites', title: 'What are the prerequisites for a machine retrofit?',
      description: 'Review documentation, mechanical condition, installed options and the acceptance window before a machine retrofit.',
      lead: 'Retrofitting requires a documented machine baseline, an engineering assessment of the existing equipment and an agreed modification and acceptance window.',
      sections: [
        { title: 'Compare documentation and installed options', paragraphs: ['Check documentation against the actual machine. Assess existing modifications, spare part availability, mechanical condition and access to controls data. Record unresolved questions for the on-site review.'] },
        { title: 'Define the scope of change and verification', paragraphs: ['Discuss which functions and interfaces the change affects with the responsible teams. Coordinate verification, fallback plans, recommissioning and record updates around the agreed downtime window.'], links: safetySources },
      ],
    },
  },
  {
    id: 'machine-vision-guide', group: 'knowledge', related: ['vision', 'handling', 'engineering'],
    de: {
      slug: 'wissen/industrielle-bildverarbeitung-einsetzen', title: 'Welche Rolle spielt industrielle Bildverarbeitung?',
      description: 'Industrielle Bildverarbeitung für Lageerkennung, Identifikation oder Prüfung bewerten. Geeignete Muster und Bedingungen für Vorversuche definieren.',
      lead: 'Industrielle Bildverarbeitung kann Teile erkennen, ihre Lage bestimmen oder Merkmale prüfen. Entscheidend ist, welche konkrete Entscheidung die Anlage mit dem Ergebnis treffen soll.',
      sections: [
        { title: 'Prüfaufgabe und typische Störungen erfassen', paragraphs: ['Definieren Sie Messmerkmal, Fehlertyp und zulässige Abweichung. Stellen Sie Muster mit variierenden Oberflächen, Verschmutzungen und Positionen zusammen. Die Erprobung sollte auch den relevanten Einfluss von Reflexionen und wechselnder Beleuchtung abdecken.'], links: [visionSource] },
        { title: 'Kriterien für die Übergabe an die Automatisierung', paragraphs: ['Legen Sie fest, welche Merkmale und Qualitätsinformationen weitergegeben werden, wie viel Zeit für die Prüfung verfügbar ist und was mit unklaren Ergebnissen geschieht. Bei robotergestütztem Greifen gehört die Zuordnung zum Roboterkoordinatensystem in die Bewertung.'] },
      ],
    },
    en: {
      slug: 'insights/industrial-machine-vision-applications', title: 'What is the role of industrial machine vision?',
      description: 'Assess vision for part location, identification or inspection. Define representative samples and conditions for initial trials.',
      lead: 'Industrial machine vision can identify parts, determine their position or inspect features. The design starts with the decision the machine needs to make from the result.',
      sections: [
        { title: 'Record the inspection task and likely disturbances', paragraphs: ['Define the characteristic, defect type and allowed variation. Collect samples with a range of surfaces, contamination and positions. Trials should also cover relevant reflections and lighting variations.'], links: [visionSource] },
        { title: 'Define how the result feeds into automation', paragraphs: ['Identify which features and quality information need to be sent, how much time is available and what happens when the result is uncertain. Robot-guided pickup also requires checking the mapping to the robot coordinate system.'] },
      ],
    },
  },
  {
    id: 'investment-model', group: 'knowledge', related: ['automation-value', 'cnc-cost', 'automation'],
    de: {
      slug: 'wissen/wirtschaftlichkeit-automatisierung', title: 'Wie bewertet man die Wirtschaftlichkeit einer Fertigungsautomation?',
      description: 'Wirtschaftlichkeit von Automatisierung berechnen. Investition, Schichtmodell, Maschinenlaufzeit, Personalbindung und Betriebskosten vergleichen.',
      lead: 'Eine wirtschaftliche Bewertung vergleicht den realen Ausgangsprozess mit einer klar beschriebenen Zielvariante. Nutzen und Kosten müssen auf demselben Zeitraum und Schichtmodell beruhen.',
      sections: [
        { title: 'Eine einfache Ausgangsrechnung', paragraphs: ['Angenommen, eine Anlage kostet einschließlich Integration 90.000 Euro. Nutzbare zusätzliche Kapazität und frei werdende Personalkosten werden mit jährlich 36.000 Euro angesetzt, laufende Mehrkosten mit 6.000 Euro. Im vereinfachten Beispiel beträgt der jährliche Nettonutzen 30.000 Euro. Die statische Amortisationsdauer ergibt sich zu 90.000 geteilt durch 30.000, also drei Jahren.'] },
        { title: 'Sensitivität und Grenzen darstellen', paragraphs: ['Liegt der reale jährliche Nettonutzen bei 20.000 Euro, steigt der Zeitraum auf 4,5 Jahre. Die Beispielrechnung unterstellt konstante Jahreswerte und enthält keine Finanzierung, Abzinsung, Steuern, Restwerte oder Anlaufkurve. Im Projekt sind die Annahmen mit realen Schicht-, Betriebs- und Auftragsdaten abzugleichen.'] },
      ],
    },
    en: {
      slug: 'insights/evaluating-automation-return', title: 'How do you evaluate the return on production automation?',
      description: 'Assess automation return by comparing investment, shift patterns, machine run time, operator involvement and operating cost.',
      lead: 'An economic assessment compares the current process with a clearly defined target process. Benefits and costs need to use the same period and shift model.',
      sections: [
        { title: 'A simple starting calculation', paragraphs: ['Assume the investment including integration is €90,000. Value the usable capacity gains and labour savings at €36,000 per year and additional running cost at €6,000. The illustrative annual net benefit is €30,000. The simple payback period is €90,000 divided by €30,000, or three years.'] },
        { title: 'Show sensitivity and the model limits', paragraphs: ['If the actual annual net benefit is €20,000, payback rises to 4.5 years. The example assumes constant annual figures and leaves out financing, discounting, tax, residual values and ramp-up. Use actual shift, cost and order data to check assumptions for a project.'] },
      ],
    },
  },
];

module.exports = [...servicePages, ...engineeringPages, ...knowledgePages];
