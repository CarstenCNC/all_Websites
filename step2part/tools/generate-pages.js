const fs = require("fs");
const path = require("path");
const site = require("../site.config.json");
const { renderContact } = require("./quote-page");
const serviceQuestions = require("../data/service-questions.json");
const group = require("../../scripts/group-ui.cjs");
const terms = require("../../scripts/terms.cjs");

const root = path.resolve(__dirname, "..");
const enDir = path.join(root, "en");
fs.mkdirSync(enDir, { recursive: true });

const ROOT_GENERATED = new Set([
  "impressum.html",
  "agb.html",
  "datenschutz.html",
  "cnc-fraesen.html",
  "cnc-drehen.html",
  "weitere-verfahren.html",
  "materialien.html",
  "qualitaet.html",
  "maschinenpark.html",
  "prototypen-serie.html",
  "roboterzellen.html",
  "steuerungstechnik.html",
  "vision-sensorik.html",
  "luftfahrt.html",
  "luftfahrt-inspektion.html",
  "ki-software.html",
  "ueber-uns.html",
  "prozess.html",
  "team.html",
  "karriere.html",
  "projekte.html",
  "standort.html",
  "kontakt.html",
  "kalkulation.html",
  "digitalisierung.html",
  "zerspanung.html"
]);

const GROUP = {
  de: {
    home: "Start",
    quote: "Angebot anfragen",
    contact: "Kontakt aufnehmen",
    process: "Ablauf",
    focus: "Leistungsschwerpunkte",
    focusLead: "Konkrete Bausteine, die in Projekten einzeln oder als komplette Prozesskette eingesetzt werden.",
    practice: "In der Praxis",
    data: "Technische Eckdaten",
    dataLead: "Richtwerte und typische Rahmenbedingungen. Verbindliche Angaben werden projektbezogen abgestimmt.",
    ctaTitle: "Projekt oder Bauteil besprechen?",
    ctaText: "Senden Sie uns Zeichnung, STEP-Modell oder Ihre Aufgabenstellung. Wir melden uns mit einer klaren Einschätzung.",
    ctaButton: "Anfrage starten",
    noteLegal: "Hinweis: Dieser Rechtstext ist ein Platzhalter und muss vor dem Live-Gang durch verbindliche Firmendaten und juristisch geprüfte Inhalte ersetzt werden."
  },
  en: {
    home: "Home",
    quote: "Request a quote",
    contact: "Contact us",
    process: "Workflow",
    focus: "Service Focus",
    focusLead: "Concrete building blocks that can be used individually or as one connected process chain.",
    practice: "In Practice",
    data: "Technical Data",
    dataLead: "Typical reference values and project parameters. Binding values are confirmed for each project.",
    ctaTitle: "Discuss a project or part?",
    ctaText: "Send us a drawing, STEP model or a short task description. We will reply with a clear assessment.",
    ctaButton: "Start request",
    noteLegal: "Note: This legal text is a placeholder and must be replaced with binding company data and legally reviewed content before go-live."
  }
};

const parents = {
  zerspanung: { file: "zerspanung.html", de: "Zerspanung", en: "Machining" },
  automatisierung: { file: "automatisierung.html", de: "Automatisierung", en: "Automation" },
  luftfahrt: { file: "luftfahrt.html", de: "Luftfahrt", en: "Aerospace" },
  digitalisierung: { file: "digitalisierung.html", de: "Digitalisierung", en: "Digital" },
  company: { file: "ueber-uns.html", de: "Unternehmen", en: "Company" },
  legal: { file: "impressum.html", de: "Rechtliches", en: "Legal" }
};

function pair(de, en) {
  return { de, en };
}

function rows(items) {
  return items;
}

const pages = [
  {
    file: "zerspanung.html",
    parent: parents.zerspanung,
    de: {
      eyebrow: "CNC-Zerspanung",
      title: "CNC-Lohnfertigung in Niedersachsen",
      meta: "CNC-Zerspanung in Varel, Friesland. Fräs- und Drehteile in Einzelstücken und Kleinserien anfragen. Welche Angaben zu Werkstoff, Toleranzen und Termin helfen?",
      lead: "step2part fertigt CNC-Fräs- und Drehteile in Varel. Wir prüfen Geometrie, Werkstoff, Aufspannung und Toleranzen für Einzelteile und Kleinserien.",
      cards: [
        ["⚙", "Fräsen", "3- und 5-Achs-Fräsen nach technischer Prüfung komplexer Konturen, Freiformflächen und Passungen."],
        ["◉", "Drehen", "Drehteile, Futterteile und kombinierte Dreh-Fräs-Bearbeitung mit angetriebenen Werkzeugen."],
        ["✓", "Qualität", "Messstrategie, Dokumentation und Rückverfolgbarkeit werden direkt in den Ablauf eingeplant."]
      ],
      featuresTitle: "Vom Rohteil bis zur geprüften Baugruppe",
      features: rows([
        ["Arbeitsvorbereitung", "CAM-Strategie, Spannkonzept, Werkzeugauswahl und Maschinenbelegung werden vor Fertigungsstart abgestimmt."],
        ["Automatisierte Fertigung", "Roboterzellen, Palettenhandling und Prozessüberwachung ermöglichen stabile Laufzeiten."],
        ["Dokumentation", "Messprotokolle, Materialzeugnisse und Prüfberichte werden bei Bedarf mitgeliefert."]
      ]),
      sideTitle: "Typische Bauteile",
      sideText: "Präzisionsteile, Vorrichtungen, Funktionsmuster, Kleinserien, Gehäuse, Adapter, Halter und komplexe Fräs-Dreh-Komponenten.",
      tags: ["Stahl", "Aluminium", "Edelstahl", "5-Achs-Fräsen"],
      specs: [
        ["Fräsen", "nutzbarer Arbeitsraum und Aufspannung je Projekt"],
        ["Drehen", "Durchmesser und Spannlänge nach Bauteil"],
        ["Achsen", "3- und 5-Achs-Fräsen nach Bauteilgeometrie"],
        ["Toleranzen", "nach Zeichnung und abgestimmter Prüfung"]
      ]
    },
    en: {
      eyebrow: "CNC Machining",
      title: "Precision CNC machining in northern Germany",
      meta: "Request one-off or small-batch CNC milled and turned parts from Varel, Germany. Prepare your material, tolerance and delivery requirements for a quote.",
      lead: "step2part manufactures CNC-milled and turned parts in Varel, Germany. We review geometry, material, workholding and tolerances for one-offs and low-volume batches.",
      cards: [
        ["⚙", "Milling", "3- and 5-axis milling, subject to technical review for complex contours, freeform surfaces and fits."],
        ["◉", "Turning", "Turned parts, chuck parts and combined turn-mill machining with driven tools."],
        ["✓", "Quality", "Measurement strategy, documentation and traceability are planned into the process from the start."]
      ],
      featuresTitle: "From raw stock to inspected assembly",
      features: rows([
        ["Preparation", "CAM strategy, fixturing, tool selection and machine allocation are aligned before production starts."],
        ["Automated production", "Robot cells, pallet handling and process monitoring enable stable machine runtime."],
        ["Documentation", "Measurement reports, material certificates and inspection records are supplied on request."]
      ]),
      sideTitle: "Typical parts",
      sideText: "Precision parts, fixtures, functional prototypes, small series, housings, adapters, brackets and complex mill-turn components.",
      tags: ["Steel", "Aluminium", "Stainless steel", "5-axis milling"],
      specs: [
        ["Milling", "usable machining envelope and workholding assessed per project"],
        ["Turning", "diameter and clamping length assessed per part"],
        ["Axes", "3-axis or 5-axis milling depending on geometry"],
        ["Tolerances", "to drawing and agreed inspection requirements"]
      ]
    }
  },
  {
    file: "cnc-fraesen.html",
    parent: parents.zerspanung,
    de: {
      eyebrow: "CNC-Fräsen",
      title: "3- und 5-Achs-Fräsen in Varel",
      meta: "CNC-Fräsen in Varel für Prototypen und Kleinserien. Werkzeugzugang, Passungen und Eloxal am Beispiel eines Aluminiumhalters klären.",
      lead: "Bei einem Gehäuse mit seitlichen Bohrungen prüfen wir, ob sich mehrere Seiten in einer Aufspannung bearbeiten lassen. Dafür brauchen wir die Lage der Bohrungen, die Bezugsflächen und die geforderten Toleranzen.",
      cards: [
        ["5", "5-Achs-Fräsen", "Komplexe Hinterschneidungen, Freiformflächen und Mehrseitenbearbeitung in wenigen Aufspannungen."],
        ["⌖", "Passungen & Konturen", "Bohrbilder, Taschen, Dichtflächen und Funktionskonturen mit enger Maßführung."],
        ["CAM", "Digitale Programmierung", "TopSolid, SprutCAM und ENCY mit angepassten Postprozessoren für sichere Maschinenläufe."]
      ],
      featuresTitle: "Sicheres Fräsen anspruchsvoller Geometrien",
      features: rows([
        ["Spanntechnik", "Wir planen Aufspannung, Nullpunkte und Zwischenkontrollen passend zur Bauteilgeometrie."],
        ["Werkzeugstrategie", "Schruppen, Schlichten, Restmaterialbearbeitung und Oberflächenstrategie werden bauteilbezogen kombiniert."],
        ["Prozessstabilität", "Simulation, Kollisionskontrolle und dokumentierte Programme reduzieren Risiken in der Fertigung."]
      ]),
      sideTitle: "Maschinen & Steuerungen",
      sideText: "Bearbeitung auf 3- bis 5-Achs-Maschinen mit Heidenhain-, Siemens- und Fanuc-Umgebungen.",
      tags: ["TopSolid", "SprutCAM", "ENCY", "Heidenhain", "Siemens 840D", "Fanuc"],
      specs: [
        ["Achsbereiche", "3- und 5-Achs-Fräsen nach technischer Prüfung"],
        ["Bauteilarten", "Prismen, Gehäuse, Vorrichtungen, Freiformteile"],
        ["Werkstoffe", "Aluminium, Stahl und Edelstahl nach Projektprüfung"],
        ["Qualität", "Zwischenmessung, Endprüfung, Messprotokoll optional"]
      ]
    },
    en: {
      eyebrow: "CNC Milling",
      title: "3-axis and 5-axis milling in Varel",
      meta: "CNC milling in Varel, Germany, for prototypes and small batches. See how tool access, fits and anodising affect an aluminium bracket.",
      lead: "For a housing with holes on several faces, we check whether we can machine them in one setup. To do so, we need the hole positions, datum surfaces and required tolerances.",
      cards: [
        ["5", "5-axis milling", "Complex undercuts, freeform surfaces and multi-side machining in fewer setups."],
        ["⌖", "Fits & contours", "Hole patterns, pockets, sealing faces and functional contours with tight dimensional control."],
        ["CAM", "Digital programming", "TopSolid, SprutCAM and ENCY with adapted postprocessors for reliable machine runs."]
      ],
      featuresTitle: "Reliable milling of demanding geometries",
      features: rows([
        ["Fixturing", "We plan clamping, datums and intermediate checks around the actual part geometry."],
        ["Tool strategy", "Roughing, finishing, rest machining and surface strategy are combined for the part."],
        ["Process stability", "Simulation, collision checks and documented programs reduce production risk."]
      ]),
      sideTitle: "Machines & controls",
      sideText: "Machining on 3- to 5-axis equipment with Heidenhain, Siemens and Fanuc environments.",
      tags: ["TopSolid", "SprutCAM", "ENCY", "Heidenhain", "Siemens 840D", "Fanuc"],
      specs: [
        ["Axes", "3- and 5-axis milling, subject to technical review"],
        ["Part types", "Prismatic parts, housings, fixtures, freeform parts"],
        ["Materials", "Aluminium, steel and stainless steel, subject to project review"],
        ["Quality", "In-process checks, final inspection, optional report"]
      ]
    }
  },
  {
    file: "cnc-drehen.html",
    parent: parents.zerspanung,
    de: {
      eyebrow: "CNC-Drehen",
      title: "Drehteile und Dreh-Fräs-Komponenten",
      meta: "CNC-Drehen für Präzisionsdrehteile, Futterteile, Stangenteile und kombinierte Dreh-Fräs-Bearbeitung.",
      lead: "Rundteile, Wellen, Buchsen und komplexe Dreh-Fräs-Geometrien entstehen mit abgestimmten Werkzeugen, stabilen Programmen und reproduzierbarer Qualität.",
      cards: [
        ["◉", "Futter- und Stangenteile", "Einzelteile, Kleinserien und wiederkehrende Losgrößen mit sauberer Maßführung."],
        ["↻", "Angetriebene Werkzeuge", "Bohrungen, Querbearbeitungen, Nuten und Fräsmerkmale direkt im Drehprozess."],
        ["µ", "Enge Toleranzen", "Kontrollierte Passungen, Rundlauf, Planlauf und Oberflächen nach Zeichnung."]
      ],
      featuresTitle: "Wirtschaftlich bei rotationssymmetrischen Teilen",
      features: rows([
        ["Bauteilorientierung", "Dreh- und Fräsoperationen werden so kombiniert, dass Umspannungen reduziert werden."],
        ["Serienfähigkeit", "Werkzeugstandzeiten, Spannmittel und Prüfintervalle werden für stabile Wiederholteile ausgelegt."],
        ["Finish", "Entgraten, Oberflächenanforderungen und Montagevorbereitung können integriert werden."]
      ]),
      sideTitle: "Typische Drehteile",
      sideText: "Wellen, Achsen, Flansche, Buchsen, Distanzstücke, Gewindeteile und kombinierte Dreh-Fräs-Bauteile.",
      tags: ["Dreh-Fräsen", "Futterteile", "Stangenmaterial", "Rundlauf", "Passungen"],
      specs: [
        ["Durchmesser", "anhand von Zeichnung und Spannkonzept"],
        ["Länge", "abhängig von Werkstück, Überstand und Werkzeugzugang"],
        ["Merkmale", "Gewinde, Nuten, Querbohrungen, Fräskonturen"],
        ["Losgrößen", "Prototyp bis Serie"]
      ]
    },
    en: {
      eyebrow: "CNC Turning",
      title: "Turned parts and mill-turn components",
      meta: "CNC turning for precision turned parts, chuck parts, bar parts and combined mill-turn machining.",
      lead: "Round parts, shafts, bushings and complex mill-turn geometries are produced with matched tools, stable programs and repeatable quality.",
      cards: [
        ["◉", "Chuck and bar parts", "One-offs, small batches and recurring lots with controlled dimensions."],
        ["↻", "Driven tools", "Holes, cross machining, grooves and milled features directly in the turning process."],
        ["µ", "Tight tolerances", "Controlled fits, concentricity, face runout and surfaces to drawing."]
      ],
      featuresTitle: "Efficient for rotational parts",
      features: rows([
        ["Part orientation", "Turning and milling operations are combined to reduce re-clamping."],
        ["Series capability", "Tool life, clamping and inspection intervals are designed for stable repeat parts."],
        ["Finish", "Deburring, surface requirements and assembly preparation can be integrated."]
      ]),
      sideTitle: "Typical turned parts",
      sideText: "Shafts, axles, flanges, bushings, spacers, threaded parts and combined mill-turn components.",
      tags: ["Mill-turn", "Chuck parts", "Bar stock", "Runout", "Fits"],
      specs: [
        ["Diameter", "assessed from drawing and workholding"],
        ["Length", "depends on workpiece, overhang and tool access"],
        ["Features", "Threads, grooves, cross holes, milled contours"],
        ["Lot sizes", "Prototype to series"]
      ]
    }
  },
  {
    file: "weitere-verfahren.html",
    parent: parents.zerspanung,
    de: {
      eyebrow: "Weitere Verfahren",
      title: "Schleifen, Erodieren, Bohren und Finish",
      meta: "Ergänzende Fertigungsverfahren: Bohren, Gewinden, Schleifen, Erodieren, Entgraten und Oberflächenfinish.",
      lead: "Viele Bauteile benötigen mehr als Fräsen oder Drehen. Wir integrieren Zusatzverfahren in die Fertigungskette, damit Passungen, Oberflächen und Funktionsbereiche komplett fertig werden.",
      cards: [
        ["⌁", "Schleifen", "Rund- und Flachschleifen für Funktionsflächen, Passungen und hohe Oberflächengüte."],
        ["⚡", "Erodieren", "Draht- und Senkerodieren für harte Werkstoffe, filigrane Konturen und kleine Radien."],
        ["✓", "Finish", "Entgraten, Kantenbrechen, Gewindeprüfung und montagefertige Übergabe."]
      ],
      featuresTitle: "Zusatzprozesse ohne Medienbruch",
      features: rows([
        ["Prozessplanung", "Bereits in der Angebotsphase wird geklärt, welche Nacharbeit für Funktion und Kosten sinnvoll ist."],
        ["Partnernetzwerk", "Spezialprozesse werden mit qualifizierten Partnern abgestimmt, ohne dass Sie zusätzliche Schnittstellen managen müssen."],
        ["Endkontrolle", "Alle Zusatzverfahren fließen in die Endprüfung und Dokumentation ein."]
      ]),
      sideTitle: "Ergänzende Leistungen",
      sideText: "Bohren, Reiben, Gewinden, Schleifen, Erodieren, Entgraten, Beschriften und Oberflächenbehandlung über Partner.",
      tags: ["Schleifen", "Erodieren", "Entgraten", "Gewinde", "Finish", "Beschichten"],
      specs: [
        ["Schleifen", "Funktionsflächen und Passungen"],
        ["Erodieren", "harte Werkstoffe und filigrane Konturen"],
        ["Oberflächen", "nach Zeichnung und Bauteilfunktion"],
        ["Dokumentation", "Prüfprotokolle optional"]
      ]
    },
    en: {
      eyebrow: "More Processes",
      title: "Grinding, EDM, drilling and finishing",
      meta: "Additional manufacturing processes: drilling, threading, grinding, EDM, deburring and surface finishing.",
      lead: "Many parts need more than milling or turning. We integrate additional processes into the manufacturing chain so fits, surfaces and functional areas are delivered complete.",
      cards: [
        ["⌁", "Grinding", "Cylindrical and surface grinding for functional faces, fits and high surface quality."],
        ["⚡", "EDM", "Wire and sinker EDM for hard materials, fine contours and small radii."],
        ["✓", "Finish", "Deburring, edge breaking, thread checks and assembly-ready handover."]
      ],
      featuresTitle: "Additional processes without handoff friction",
      features: rows([
        ["Process planning", "Required finishing is clarified early for function, lead time and cost."],
        ["Partner network", "Special processes are coordinated with qualified partners without adding interfaces for you."],
        ["Final inspection", "All additional processes are included in final inspection and documentation."]
      ]),
      sideTitle: "Complementary services",
      sideText: "Drilling, reaming, threading, grinding, EDM, deburring, marking and partner-managed surface treatment.",
      tags: ["Grinding", "EDM", "Deburring", "Threads", "Finish", "Coating"],
      specs: [
        ["Grinding", "functional faces and fits"],
        ["EDM", "hard materials and fine contours"],
        ["Surfaces", "to drawing and part function"],
        ["Documentation", "inspection reports optional"]
      ]
    }
  },
  {
    file: "materialien.html",
    parent: parents.zerspanung,
    de: {
      eyebrow: "Materialien",
      title: "Werkstoffe sicher beherrschen",
      meta: "Materialkompetenz für CNC-Bauteile aus Aluminium, Stahl und Edelstahl.",
      lead: "Werkstoff, Geometrie und Fertigungsstrategie gehören zusammen. Wir wählen Bearbeitung, Werkzeuge und Prüfplan passend zum Material und zur späteren Funktion.",
      cards: [
        ["Fe", "Stahl & Edelstahl", "Vergütungs-, Werkzeug- und rostfreie Stähle für belastbare Präzisionsteile."],
        ["Al", "Aluminium & Buntmetalle", "Leichte, gut bearbeitbare Werkstoffe für Vorrichtungen, Gehäuse und Funktionsbauteile."],
        ["VA", "Edelstahl", "Für korrosionsbeanspruchte Bauteile stimmen wir Werkstoff und Oberflächenanforderungen auf den Einsatz ab."]
      ],
      featuresTitle: "Materialgerechte Fertigung",
      features: rows([
        ["Beschaffung", "Materialbeschaffung mit Zeugnis oder Verarbeitung beigestellter Rohteile."],
        ["Zerspanstrategie", "Schnittwerte, Kühlung, Werkzeug und Spannung werden materialabhängig festgelegt."],
        ["Rückverfolgbarkeit", "Chargen, Zeugnisse und Prüfmerkmale werden auf Wunsch dokumentiert."]
      ]),
      sideTitle: "Werkstoffgruppen",
      sideText: "Benennen Sie Legierung, Lieferzustand und Oberflächenanforderung für Aluminium, Stahl oder Edelstahl.",
      tags: ["Aluminium", "Stahl / Steel", "Edelstahl / Stainless steel"],
      specs: [
        ["Metalle", "Aluminium, Stahl und Edelstahl"],
        ["Zeugnisse", "Materialzeugnis optional"],
        ["Oberflächen", "roh, gestrahlt, eloxiert, beschichtet über Partner"]
      ]
    },
    en: {
      eyebrow: "Materials",
      title: "Reliable material expertise",
      meta: "Material selection and machining considerations for aluminium, steel and stainless steel CNC parts.",
      lead: "Material, geometry and manufacturing strategy belong together. We select machining, tools and inspection plans around the material and the part function.",
      cards: [
        ["Fe", "Steel & stainless", "Heat-treated, tool and stainless steels for robust precision components."],
        ["Al", "Aluminium & non-ferrous", "Lightweight and machinable materials for fixtures, housings and functional parts."],
        ["SS", "Stainless steel", "For components exposed to corrosion, we review the grade and finish requirements against the operating environment."]
      ],
      featuresTitle: "Material-specific manufacturing",
      features: rows([
        ["Sourcing", "Material sourcing with certificate or machining of customer-supplied stock."],
        ["Machining strategy", "Cutting data, coolant, tooling and clamping are selected for the material."],
        ["Traceability", "Batches, certificates and inspection features are documented on request."]
      ]),
      sideTitle: "Material groups",
      sideText: "Specify alloy, condition and finish requirements for aluminium, steel or stainless steel.",
      tags: ["Aluminium", "Stahl / Steel", "Edelstahl / Stainless steel"],
      specs: [
        ["Metals", "aluminium, steel and stainless steel"],
        ["Certificates", "material certificate optional"],
        ["Surfaces", "raw, blasted, anodized, coated through partners"]
      ]
    }
  },
  {
    file: "qualitaet.html",
    parent: parents.zerspanung,
    de: {
      eyebrow: "Qualität & Messtechnik",
      title: "Geprüft, dokumentiert, rückverfolgbar",
      meta: "Qualitätssicherung und Messtechnik für CNC-Bauteile: CMM, Prüfprotokolle, Erstmuster und Rückverfolgbarkeit.",
      lead: "Qualität entsteht nicht erst am Ende. Prüfmerkmale, Messstrategie und Dokumentation werden vor Fertigungsstart festgelegt und während der Produktion abgesichert.",
      cards: [
        ["CMM", "Koordinatenmessung", "Taktile und optische Messung für funktionskritische Merkmale und komplexe Geometrien."],
        ["EMPB", "Erstmusterprüfung", "Strukturierte Erstmuster, Messprotokolle und Prüfpläne nach Projektanforderung."],
        ["↺", "Rückverfolgbarkeit", "Material, Programmstand, Prüfergebnisse und Änderungen bleiben nachvollziehbar."]
      ],
      featuresTitle: "Qualität als Bestandteil der Prozesskette",
      features: rows([
        ["Prüfplanung", "Zeichnungsmerkmale, Passungen und kritische Funktionen werden vorab identifiziert."],
        ["Zwischenkontrolle", "Bei engen Toleranzen werden relevante Maße bereits während der Fertigung geprüft."],
        ["Dokumentation", "Messprotokoll, Materialzeugnis und Fertigungsfreigabe können projektbezogen geliefert werden."]
      ]),
      sideTitle: "Standards",
      sideText: "Fertigung nach Zeichnung, DIN ISO 2768, projektspezifischen Prüfplänen und kundenspezifischen Anforderungen.",
      tags: ["CMM", "DIN ISO 2768", "EMPB", "Prüfplan", "Messprotokoll", "Traceability"],
      specs: [
        ["Messmittel", "taktil, optisch, 3D-Koordinatenmessung"],
        ["Reports", "Messprotokoll, EMPB, Materialzeugnis"],
        ["Toleranzen", "nach Zeichnung und abgestimmter Prüfung"],
        ["Prüffrequenz", "Erstmuster, Stichprobe, 100%-Prüfung nach Bedarf"]
      ]
    },
    en: {
      eyebrow: "Quality & Metrology",
      title: "Inspected, documented, traceable",
      meta: "Quality assurance and metrology for CNC parts: CMM, inspection reports, first articles and traceability.",
      lead: "Quality is not added at the end. Inspection features, measurement strategy and documentation are defined before production and secured during machining.",
      cards: [
        ["CMM", "Coordinate measurement", "Tactile and optical measurement for critical features and complex geometries."],
        ["FAI", "First article inspection", "Structured first articles, measurement reports and inspection plans to project requirements."],
        ["↺", "Traceability", "Material, program version, inspection results and changes remain transparent."]
      ],
      featuresTitle: "Quality as part of the process chain",
      features: rows([
        ["Inspection planning", "Drawing features, fits and critical functions are identified up front."],
        ["In-process checks", "Relevant dimensions are checked during production when tolerances are tight."],
        ["Documentation", "Measurement report, material certificate and production release can be delivered per project."]
      ]),
      sideTitle: "Standards",
      sideText: "Manufacturing to drawing, DIN ISO 2768, project-specific inspection plans and customer-specific requirements.",
      tags: ["CMM", "DIN ISO 2768", "FAI", "Inspection plan", "Report", "Traceability"],
      specs: [
        ["Equipment", "tactile, optical, 3D coordinate measurement"],
        ["Reports", "measurement report, FAI, material certificate"],
        ["Tolerances", "to drawing and agreed inspection requirements"],
        ["Frequency", "first article, sampling, 100% inspection as needed"]
      ]
    }
  },
  {
    file: "maschinenpark.html",
    parent: parents.zerspanung,
    de: {
      eyebrow: "Maschinenpark",
      title: "Maschinen, Steuerungen und Automatisierung",
      meta: "Maschinenpark von step2part: CNC-Fräsen, CNC-Drehen, Roboterzellen, Steuerungen und Messtechnik.",
      lead: "Unser Maschinenpark ist auf durchgängige Fertigung ausgelegt: CNC-Maschinen, Roboterhandling, Messtechnik und Software sind miteinander verbunden.",
      cards: [
        ["5", "5-Achs-Fräsen", "Komplexe Geometrien, Mehrseitenbearbeitung und Freiformflächen."],
        ["◉", "Drehen & Dreh-Fräsen", "Rundteile, Futterteile und kombinierte Bearbeitung."],
        ["🤖", "Roboterzellen", "Automatisiertes Handling für mannlose Laufzeiten und reproduzierbare Abläufe."]
      ],
      featuresTitle: "Nicht nur Maschinen, sondern Prozessfähigkeit",
      features: rows([
        ["CAM & Postprozessoren", "Programme werden digital vorbereitet, simuliert und maschinenspezifisch ausgegeben."],
        ["Zellenintegration", "CNC, Roboter, Kamera und SPS tauschen Zustände und Prozessdaten aus."],
        ["Messtechnik", "Prüfmittel und Messstrategie sind in die Fertigungsplanung integriert."]
      ]),
      sideTitle: "Technologie-Stack",
      sideText: "Heidenhain, Siemens 840D, Fanuc, KUKA, Siemens S7-1500, Beckhoff TwinCAT 3, OPC UA und EtherCAT.",
      tags: ["Heidenhain", "Siemens 840D", "Fanuc", "KUKA", "S7-1500", "TwinCAT", "OPC UA"],
      specs: [
        ["Fräsbereich", "nutzbarer Arbeitsraum und Aufspannung je Projekt"],
        ["Drehbereich", "abhängig von Aufspannung und Werkzeugzugang"],
        ["Roboter", "Greifer, Werkstück und Einbaulage projektbezogen prüfen"],
        ["Kommunikation", "OPC UA, EtherCAT, PROFINET, REST"]
      ]
    },
    en: {
      eyebrow: "Machine Park",
      title: "Machines, controls and automation",
      meta: "step2part machine park: CNC milling, CNC turning, robot cells, controls and metrology.",
      lead: "Our machine park is designed for connected manufacturing: CNC machines, robot handling, metrology and software work together.",
      cards: [
        ["5", "5-axis milling", "Complex geometries, multi-side machining and freeform surfaces."],
        ["◉", "Turning & mill-turn", "Round parts, chuck parts and combined machining."],
        ["🤖", "Robot cells", "Automated handling for unattended runtime and repeatable workflows."]
      ],
      featuresTitle: "Not just machines, but process capability",
      features: rows([
        ["CAM & postprocessors", "Programs are prepared digitally, simulated and output for the specific machine."],
        ["Cell integration", "CNC, robot, camera and PLC exchange status and process data."],
        ["Metrology", "Inspection equipment and measurement strategy are integrated into planning."]
      ]),
      sideTitle: "Technology stack",
      sideText: "Heidenhain, Siemens 840D, Fanuc, KUKA, Siemens S7-1500, Beckhoff TwinCAT 3, OPC UA and EtherCAT.",
      tags: ["Heidenhain", "Siemens 840D", "Fanuc", "KUKA", "S7-1500", "TwinCAT", "OPC UA"],
      specs: [
        ["Milling range", "usable machining envelope and workholding assessed per project"],
        ["Turning range", "depends on workholding and tool access"],
        ["Robot", "gripper, workpiece and installation assessed per project"],
        ["Communication", "OPC UA, EtherCAT, PROFINET, REST"]
      ]
    }
  },
  {
    file: "prototypen-serie.html",
    parent: parents.zerspanung,
    de: {
      eyebrow: "Prototyp bis Serie",
      title: "Vom ersten Muster zur stabilen Serie",
      meta: "CNC-Fertigung vom Prototyp über Muster und Kleinserie bis zur reproduzierbaren Serienfertigung.",
      lead: "Wir begleiten Bauteile über den gesamten Lebenszyklus: schnell zum ersten Muster, sauber in die Nullserie und stabil in wiederkehrende Losgrößen.",
      cards: [
        ["1", "Prototyp", "Schnelle Einzelteile zur Funktionsprüfung, Konstruktionserprobung und Variantenentscheidung."],
        ["0", "Nullserie", "Absicherung von Fertigungsstrategie, Messplan, Kosten und Montagefähigkeit."],
        ["∞", "Serie", "Wiederholbare Qualität, stabile Laufzeiten und transparente Dokumentation."]
      ],
      featuresTitle: "Skalieren ohne Neuanfang",
      features: rows([
        ["Lernkurve nutzen", "Erkenntnisse aus dem Prototyp fließen direkt in CAM, Werkzeuge und Vorrichtungen ein."],
        ["Kosten stabilisieren", "Rüstzeiten, Zykluszeiten und Prüfaufwand werden vor Serienstart optimiert."],
        ["Lieferfähigkeit", "Material, Kapazität und Prüfplan werden für wiederkehrende Abrufe geplant."]
      ]),
      sideTitle: "Geeignet für",
      sideText: "Entwicklungsprojekte, Ersatzteile, Kleinserien, Vorrichtungen, Baugruppen und wiederkehrende CNC-Teile.",
      tags: ["Prototyp", "Nullserie", "Kleinserie", "Abrufe", "Baugruppen"],
      specs: [
        ["Losgrößen", "1 Stück bis Serie"],
        ["Daten", "STEP, Zeichnung, DXF, PDF"],
        ["Dokumentation", "Messprotokoll und Materialzeugnis optional"],
        ["Lieferung", "projektbezogen, Express nach Abstimmung"]
      ]
    },
    en: {
      eyebrow: "Prototype to Series",
      title: "From first sample to stable series",
      meta: "CNC manufacturing from prototype through samples and small batches to repeatable series production.",
      lead: "We support parts through their lifecycle: fast first samples, clean pilot lots and stable recurring quantities.",
      cards: [
        ["1", "Prototype", "Fast one-offs for functional testing, design validation and variant decisions."],
        ["0", "Pilot series", "Validation of machining strategy, inspection plan, cost and assembly fit."],
        ["∞", "Series", "Repeatable quality, stable runtime and transparent documentation."]
      ],
      featuresTitle: "Scale without starting over",
      features: rows([
        ["Use the learning curve", "Insights from prototypes flow directly into CAM, tooling and fixtures."],
        ["Stabilize cost", "Setup time, cycle time and inspection effort are optimized before series start."],
        ["Delivery capability", "Material, capacity and inspection plan are prepared for recurring orders."]
      ]),
      sideTitle: "Suitable for",
      sideText: "Development projects, spare parts, small batches, fixtures, assemblies and recurring CNC parts.",
      tags: ["Prototype", "Pilot series", "Small batch", "Call-offs", "Assemblies"],
      specs: [
        ["Lot sizes", "1 piece to series"],
        ["Input data", "STEP, drawing, DXF, PDF"],
        ["Documentation", "measurement report and certificate optional"],
        ["Delivery", "project-based, express by agreement"]
      ]
    }
  },
  {
    file: "automatisierung.html",
    parent: parents.automatisierung,
    de: {
      eyebrow: "Automatisierung & Robotik",
      title: "Autonome Fertigung, rund um die Uhr",
      meta: "Roboterzellen, Steuerungstechnik und Vision-Systeme für mannlose Fertigung und stabile Produktionsprozesse.",
      lead: "Roboterzellen, Steuerungstechnik und Bildverarbeitung greifen bei uns ineinander. So läuft die Zerspanung auch in der mannlosen Schicht wiederholgenau weiter.",
      cards: [
        ["🤖", "Roboterzellen", "Automatische Beladung, Palettenhandling und Teilefluss."],
        ["PLC", "Steuerung & SPS", "Zellenlogik, Sicherheitsabläufe und Kommunikation."],
        ["◉", "Vision & Sensorik", "Lageerkennung, Inline-Prüfung und Qualitätsrückführung."]
      ],
      featuresTitle: "Mechanik, Steuerung und Software aus einem Denken",
      features: rows([
        ["Autonome Laufzeit", "Die Zelle ist auf reproduzierbare Abläufe und klare Fehlerreaktionen ausgelegt."],
        ["Offene Schnittstellen", "OPC UA, EtherCAT, PROFINET und REST verbinden Maschine, Roboter und Leitebene."],
        ["Qualitätsloop", "Kamera- und Messdaten können in Entscheidungen und Dokumentation zurückgeführt werden."]
      ]),
      sideTitle: "Projekt A.R.M.",
      sideText: "Automatisierte Roboterbasierte Metallbearbeitung: CNC, Roboter, Kamera und SPS arbeiten über definierte Schnittstellen zusammen.",
      tags: ["KUKA", "S7-1500", "TwinCAT 3", "OPC UA", "Vision", "24/7"],
      specs: [
        ["Roboter", "KUKA KR 150/210 projektabhängig"],
        ["Steuerung", "Siemens, Beckhoff, CNC-Schnittstellen"],
        ["Daten", "OPC UA, EtherCAT, REST"],
        ["Ziel", "mannlose Schicht, stabile Qualität"]
      ]
    },
    en: {
      eyebrow: "Automation & Robotics",
      title: "Autonomous manufacturing around the clock",
      meta: "Robot cells, control technology and vision systems for unattended manufacturing and stable production processes.",
      lead: "Robot cells, controls and machine vision work together. This keeps machining repeatable even during unattended shifts.",
      cards: [
        ["🤖", "Robot cells", "Automatic loading, pallet handling and part flow."],
        ["PLC", "Controls & PLC", "Cell logic, safety sequences and communication."],
        ["◉", "Vision & sensors", "Position detection, inline inspection and quality feedback."]
      ],
      featuresTitle: "Mechanics, controls and software in one system",
      features: rows([
        ["Autonomous runtime", "The cell is designed for repeatable workflows and clear fault reactions."],
        ["Open interfaces", "OPC UA, EtherCAT, PROFINET and REST connect machine, robot and supervisory layer."],
        ["Quality loop", "Camera and measurement data can feed decisions and documentation."]
      ]),
      sideTitle: "A.R.M. project",
      sideText: "Automated robot-based metal machining: CNC, robot, camera and PLC cooperate through defined interfaces.",
      tags: ["KUKA", "S7-1500", "TwinCAT 3", "OPC UA", "Vision", "24/7"],
      specs: [
        ["Robot", "KUKA KR 150/210, project-dependent"],
        ["Control", "Siemens, Beckhoff, CNC interfaces"],
        ["Data", "OPC UA, EtherCAT, REST"],
        ["Goal", "unattended shift, stable quality"]
      ]
    }
  },
  {
    file: "roboterzellen.html",
    parent: parents.automatisierung,
    de: {
      eyebrow: "Roboterzellen",
      title: "Roboterhandling für CNC-Prozesse",
      meta: "Roboterzellen für CNC-Beladung, Palettenhandling, Teilehandling und automatisierte Fertigung.",
      lead: "Wir integrieren Roboter in CNC-Prozesse: vom Rohteilmagazin über die Beladung bis zur Ablage geprüfter Teile. Ziel ist ein stabiler, sicherer und wirtschaftlicher Materialfluss.",
      cards: [
        ["↔", "Teilehandling", "Greifer, Magazine und Ablagen passend zu Bauteilgeometrie und Losgröße."],
        ["▦", "Paletten & Vorrichtungen", "Spannkonzepte und Referenzierung für wiederholgenaue Abläufe."],
        ["24", "Mannlose Schicht", "Abläufe, Sensorik und Störreaktionen für unbeaufsichtigte Laufzeiten."]
      ],
      featuresTitle: "Eine Zelle, die zur Fertigung passt",
      features: rows([
        ["Greiftechnik", "Mechanik und Sensorik werden für Rohteile, Halbfertigteile und Fertigteile ausgelegt."],
        ["Sicherheit", "Zellensicherheit, Zugänge, Freigaben und Not-Halt-Konzepte werden berücksichtigt."],
        ["Integration", "Roboter, CNC, SPS und Kamera tauschen Freigaben und Zustände aus."]
      ]),
      sideTitle: "Robotertechnik",
      sideText: "KUKA-basierte Zellen, kundenspezifische Greifer, Magazine, Vorrichtungen und Schnittstellen zur CNC.",
      tags: ["KUKA", "Greifer", "Magazine", "Paletten", "Sicherheit", "OPC UA"],
      specs: [
        ["Traglast", "abhängig von Roboterkonfiguration und Greifer"],
        ["Zelltypen", "Beladen, Entladen, Umsetzen, Prüfen"],
        ["Schnittstellen", "OPC UA, digitale IOs, PROFINET"],
        ["Betrieb", "manuell, teilautomatisiert, mannlos"]
      ]
    },
    en: {
      eyebrow: "Robot Cells",
      title: "Robot handling for CNC processes",
      meta: "Robot cells for CNC loading, pallet handling, part handling and automated manufacturing.",
      lead: "We integrate robots into CNC processes: from raw stock magazine to machine loading and storage of inspected parts. The goal is stable, safe and economical material flow.",
      cards: [
        ["↔", "Part handling", "Grippers, magazines and trays matched to part geometry and lot size."],
        ["▦", "Pallets & fixtures", "Clamping concepts and referencing for repeatable workflows."],
        ["24", "Unattended shift", "Sequences, sensors and fault reactions for unattended runtime."]
      ],
      featuresTitle: "A cell that fits production",
      features: rows([
        ["Gripper technology", "Mechanics and sensors are designed for raw, semi-finished and finished parts."],
        ["Safety", "Cell safety, access, releases and emergency stop concepts are included."],
        ["Integration", "Robot, CNC, PLC and camera exchange releases and states."]
      ]),
      sideTitle: "Robot technology",
      sideText: "KUKA-based cells, custom grippers, magazines, fixtures and CNC interfaces.",
      tags: ["KUKA", "Gripper", "Magazines", "Pallets", "Safety", "OPC UA"],
      specs: [
        ["Payload", "depends on robot configuration and gripper"],
        ["Cell types", "loading, unloading, transfer, inspection"],
        ["Interfaces", "OPC UA, digital IOs, PROFINET"],
        ["Operation", "manual, semi-automated, unattended"]
      ]
    }
  },
  {
    file: "steuerungstechnik.html",
    parent: parents.automatisierung,
    de: {
      eyebrow: "Steuerung & SPS",
      title: "Zellensteuerung mit klaren Schnittstellen",
      meta: "Steuerungstechnik und SPS für Automatisierungszellen mit Siemens, Beckhoff, OPC UA und EtherCAT.",
      lead: "Eine Roboterzelle ist nur so zuverlässig wie ihre Steuerungslogik. Wir planen Abläufe, Zustände, Freigaben und Kommunikation so, dass die Fertigung kontrollierbar bleibt.",
      cards: [
        ["PLC", "SPS-Logik", "Ablaufketten, Verriegelungen, Fehlerbilder und sichere Zustände."],
        ["↔", "CNC-Kommunikation", "Programmanwahl, Maschinenstatus, Freigaben und Prozessdaten."],
        ["API", "Leitebene", "REST, OPC UA und Datenmodelle für Monitoring und Dokumentation."]
      ],
      featuresTitle: "Robuste Steuerung statt Einzellösungen",
      features: rows([
        ["Zustandsmodell", "Jede Komponente hat definierte Zustände, Übergänge und Fehlerreaktionen."],
        ["Diagnose", "Fehlertexte, Prozessdaten und Bedienerhinweise machen Stillstände nachvollziehbar."],
        ["Erweiterbarkeit", "Schnittstellen werden so ausgelegt, dass neue Maschinen oder Sensoren ergänzt werden können."]
      ]),
      sideTitle: "Plattformen",
      sideText: "Siemens S7-1500, Beckhoff TwinCAT 3, CNC-Schnittstellen, OPC UA, EtherCAT, PROFINET und REST-APIs.",
      tags: ["S7-1500", "TwinCAT 3", "OPC UA", "EtherCAT", "PROFINET", "REST"],
      specs: [
        ["SPS", "Siemens und Beckhoff"],
        ["Kommunikation", "OPC UA, EtherCAT, PROFINET, digitale IOs"],
        ["Daten", "Maschinenstatus, Auftrag, Messwert, Fehler"],
        ["Dokumentation", "Signallisten, Ablaufbeschreibungen, Tests"]
      ]
    },
    en: {
      eyebrow: "Control & PLC",
      title: "Cell control with clear interfaces",
      meta: "Control technology and PLC for automation cells with Siemens, Beckhoff, OPC UA and EtherCAT.",
      lead: "A robot cell is only as reliable as its control logic. We plan sequences, states, releases and communication so production remains controllable.",
      cards: [
        ["PLC", "PLC logic", "Sequences, interlocks, fault patterns and safe states."],
        ["↔", "CNC communication", "Program selection, machine status, releases and process data."],
        ["API", "Supervisory layer", "REST, OPC UA and data models for monitoring and documentation."]
      ],
      featuresTitle: "Robust controls instead of isolated fixes",
      features: rows([
        ["State model", "Every component has defined states, transitions and fault reactions."],
        ["Diagnostics", "Fault texts, process data and operator hints make downtime understandable."],
        ["Extensibility", "Interfaces are designed so new machines or sensors can be added."]
      ]),
      sideTitle: "Platforms",
      sideText: "Siemens S7-1500, Beckhoff TwinCAT 3, CNC interfaces, OPC UA, EtherCAT, PROFINET and REST APIs.",
      tags: ["S7-1500", "TwinCAT 3", "OPC UA", "EtherCAT", "PROFINET", "REST"],
      specs: [
        ["PLC", "Siemens and Beckhoff"],
        ["Communication", "OPC UA, EtherCAT, PROFINET, digital IOs"],
        ["Data", "machine status, order, measurement, fault"],
        ["Documentation", "signal lists, sequence descriptions, tests"]
      ]
    }
  },
  {
    file: "vision-sensorik.html",
    parent: parents.automatisierung,
    de: {
      eyebrow: "Vision & Sensorik",
      title: "Sehen, prüfen und zurückführen",
      meta: "Vision-Systeme und Sensorik für Lageerkennung, Inline-Prüfung und datenbasierte Fertigungsprozesse.",
      lead: "Kameras und Sensoren machen Automatisierung robuster: Sie erkennen Lage, Orientierung, Merkmale und Fehler und geben diese Informationen an Roboter, CNC oder Qualitätssicherung zurück.",
      cards: [
        ["◉", "Lageerkennung", "Bauteile erkennen, ausrichten und für Roboter oder Maschine referenzieren."],
        ["✓", "Inline-Prüfung", "Merkmale, Oberflächen, Anwesenheit und Prozesszustände direkt in der Zelle prüfen."],
        ["3D", "Georeferenzierung", "Mess- und Bilddaten in Bauteil- oder CAD-Koordinaten zurückführen."]
      ],
      featuresTitle: "Sensorik als Teil des Regelkreises",
      features: rows([
        ["Kameraauswahl", "Optik, Beleuchtung und Auflösung werden anhand der Prüfaufgabe festgelegt."],
        ["Datenfusion", "Bild-, Mess- und Maschinendaten werden kombiniert, statt isoliert betrachtet."],
        ["Entscheidungen", "Ergebnisse können Freigaben, Nacharbeit, Sortierung oder Dokumentation auslösen."]
      ]),
      sideTitle: "Typische Aufgaben",
      sideText: "Lagebestimmung, Anwesenheitsprüfung, Oberflächenfehler, Maßprüfung, Code-Erkennung und Qualitätsdokumentation.",
      tags: ["Kamera", "Sensorik", "Inline", "CATIA", "KI", "REST", "OPC UA"],
      specs: [
        ["Sensoren", "2D/3D-Kameras, Laser, Wegsensoren"],
        ["Auswertung", "Regeln, Bildverarbeitung, KI-Modelle"],
        ["Ausgabe", "Koordinaten, Qualitätsstatus, Messwerte"],
        ["Integration", "Roboter, SPS, CNC, Cloud"]
      ]
    },
    en: {
      eyebrow: "Vision & Sensors",
      title: "See, inspect and feed back",
      meta: "Vision systems and sensors for position detection, inline inspection and data-driven manufacturing processes.",
      lead: "Cameras and sensors make automation more robust: they detect position, orientation, features and defects and feed this information back to robot, CNC or quality assurance.",
      cards: [
        ["◉", "Position detection", "Detect, align and reference parts for robot or machine."],
        ["✓", "Inline inspection", "Check features, surfaces, presence and process states directly in the cell."],
        ["3D", "Geo-referencing", "Return image and measurement data to part or CAD coordinates."]
      ],
      featuresTitle: "Sensors as part of the control loop",
      features: rows([
        ["Camera selection", "Optics, lighting and resolution are chosen around the inspection task."],
        ["Data fusion", "Image, measurement and machine data are combined instead of isolated."],
        ["Decisions", "Results can trigger releases, rework, sorting or documentation."]
      ]),
      sideTitle: "Typical tasks",
      sideText: "Position detection, presence checks, surface defects, dimensional checks, code reading and quality documentation.",
      tags: ["Camera", "Sensors", "Inline", "CATIA", "AI", "REST", "OPC UA"],
      specs: [
        ["Sensors", "2D/3D cameras, lasers, displacement sensors"],
        ["Evaluation", "rules, image processing, AI models"],
        ["Output", "coordinates, quality status, measurements"],
        ["Integration", "robot, PLC, CNC, cloud"]
      ]
    }
  },
  {
    file: "luftfahrt.html",
    parent: parents.luftfahrt,
    de: {
      eyebrow: "Luftfahrt",
      title: "Präzision und Dokumentation für Luftfahrtprozesse",
      meta: "Luftfahrt-Lösungen von step2part: präzise Bauteile, KI-gestützte Inspektion und Rückverfolgbarkeit.",
      lead: "Luftfahrtprojekte verlangen kontrollierte Prozesse, klare Daten und präzise Rückverfolgbarkeit. Wir verbinden Fertigung, Bildverarbeitung und Software für Bauteile und Qualitätsabläufe.",
      cards: [
        ["✈", "Bauteile", "Präzisionsteile und Vorrichtungen nach abgestimmter Zeichnung und Anforderung an die Werkstoffdokumentation."],
        ["◉", "Inspektion", "Kamera- und KI-gestützte Erkennung von Oberflächenmerkmalen und Fehlern."],
        ["CATIA", "Georeferenzierung", "Fehlerpositionen und Messdaten werden in CAD- beziehungsweise Bauteilkoordinaten überführt."]
      ],
      featuresTitle: "Qualität mit digitaler Rückführung",
      features: rows([
        ["Prüfstrategie", "Merkmale, Toleranzen und Dokumentationsumfang werden vorab definiert."],
        ["Datenkette", "Sensor-, Bild- und CAD-Daten werden strukturiert verarbeitet."],
        ["Nachvollziehbarkeit", "Ergebnisse lassen sich für Qualitätssicherung und Nacharbeit gezielt verwenden."]
      ]),
      sideTitle: "Schwerpunkte",
      sideText: "Präzisionsfertigung, Vorrichtungen, KI-Inspektion, CATIA-Übergabe und digitale Qualitätssicherung.",
      tags: ["CATIA", "Aluminium", "Vision", "KI", "Traceability"],
      specs: [
        ["Bauteile", "Präzisionsteile und Vorrichtungen"],
        ["Inspektion", "Kamera, Sensorik, KI-Auswertung"],
        ["Daten", "Koordinaten, Fehlerklassen, Prüfstatus"],
        ["Dokumentation", "projektspezifische Prüfberichte"]
      ]
    },
    en: {
      eyebrow: "Aerospace",
      title: "Precision and documentation for aerospace processes",
      meta: "Aerospace solutions by step2part: precision parts, AI-supported inspection and traceability.",
      lead: "Aerospace projects require controlled processes, clear data and precise traceability. We combine manufacturing, image processing and software for parts and quality workflows.",
      cards: [
        ["✈", "Parts", "Precision components and fixtures to agreed drawings and material documentation requirements."],
        ["◉", "Inspection", "Camera- and AI-supported detection of surface features and defects."],
        ["CATIA", "Geo-referencing", "Defect positions and measurements are transferred into CAD or part coordinates."]
      ],
      featuresTitle: "Quality with digital feedback",
      features: rows([
        ["Inspection strategy", "Features, tolerances and documentation scope are defined up front."],
        ["Data chain", "Sensor, image and CAD data are processed in a structured way."],
        ["Traceability", "Results can be used directly for quality assurance and rework."]
      ]),
      sideTitle: "Focus areas",
      sideText: "Precision manufacturing, fixtures, AI inspection, CATIA handover and digital quality assurance.",
      tags: ["CATIA", "Aluminium", "Vision", "AI", "Traceability"],
      specs: [
        ["Parts", "precision parts and fixtures"],
        ["Inspection", "camera, sensors, AI evaluation"],
        ["Data", "coordinates, defect classes, inspection status"],
        ["Documentation", "project-specific inspection reports"]
      ]
    }
  },
  {
    file: "luftfahrt-inspektion.html",
    parent: parents.luftfahrt,
    de: {
      eyebrow: "Inspektion & KI",
      title: "Fehlererkennung mit präziser Positionsrückgabe",
      meta: "KI-gestützte Inspektion für Luftfahrtbauteile mit Kamera, Sensorik und CATIA-Georeferenzierung.",
      lead: "Oberflächenfehler werden nicht nur erkannt, sondern geometrisch eingeordnet. Dadurch können Qualitätssicherung, Nacharbeit und Dokumentation mit belastbaren Positionen arbeiten.",
      cards: [
        ["AI", "KI-Klassifizierung", "Fehlerbilder werden erkannt, bewertet und mit Prüfmerkmalen verknüpft."],
        ["3D", "Koordinatenbezug", "Bildpunkte werden über Kalibrierung in Bauteil- oder CAD-Koordinaten transformiert."],
        ["QS", "Qualitätsdaten", "Ergebnisse werden strukturiert an QS, CATIA oder Analysesysteme übergeben."]
      ],
      featuresTitle: "Von der Kamera bis zur CAD-Markierung",
      features: rows([
        ["Aufnahme", "Beleuchtung, Optik und Sensorik werden auf das Bauteil abgestimmt."],
        ["Auswertung", "Bildverarbeitung und KI trennen relevante Merkmale von Störungen."],
        ["Übergabe", "Position, Fehlerklasse und Prüfergebnis werden digital weitergegeben."]
      ]),
      sideTitle: "Nutzen",
      sideText: "Weniger manuelle Sucharbeit, bessere Reproduzierbarkeit und klare Daten für Nacharbeit und Freigabe.",
      tags: ["Vision", "KI", "CATIA", "REST", "Koordinaten", "QS"],
      specs: [
        ["Eingaben", "Kamera, Sensorik, CAD-Bezug"],
        ["Ausgaben", "Fehlerklasse, Position, Bildausschnitt"],
        ["Integration", "CATIA, QS-Systeme, REST-APIs"],
        ["Einsatz", "Prüfplätze, Zellen, Nacharbeitsprozesse"]
      ]
    },
    en: {
      eyebrow: "Inspection & AI",
      title: "Defect detection with precise position feedback",
      meta: "AI-supported inspection for aerospace parts with camera, sensors and CATIA geo-referencing.",
      lead: "Surface defects are not only detected, but geometrically located. This gives quality assurance, rework and documentation reliable positions to work with.",
      cards: [
        ["AI", "AI classification", "Defect patterns are detected, assessed and linked to inspection features."],
        ["3D", "Coordinate reference", "Image points are transformed into part or CAD coordinates via calibration."],
        ["QA", "Quality data", "Results are transferred to QA, CATIA or analytics systems in structured form."]
      ],
      featuresTitle: "From camera to CAD marker",
      features: rows([
        ["Acquisition", "Lighting, optics and sensors are selected around the part."],
        ["Evaluation", "Image processing and AI separate relevant features from noise."],
        ["Handover", "Position, defect class and inspection result are passed on digitally."]
      ]),
      sideTitle: "Benefit",
      sideText: "Less manual search effort, better repeatability and clear data for rework and release.",
      tags: ["Vision", "AI", "CATIA", "REST", "Coordinates", "QA"],
      specs: [
        ["Inputs", "camera, sensors, CAD reference"],
        ["Outputs", "defect class, position, image crop"],
        ["Integration", "CATIA, QA systems, REST APIs"],
        ["Use", "inspection stations, cells, rework processes"]
      ]
    }
  },
  {
    file: "digitalisierung.html",
    parent: parents.digitalisierung,
    de: {
      eyebrow: "Digitalisierung & KI",
      title: "Die digitale Prozesskette",
      meta: "Digitale Prozesskette von STEP-Datei über Kalkulation, CAM, Fertigung und Messprotokoll.",
      lead: "Ein einziger Datenstrom von der STEP-Datei bis zum Messprotokoll: Wir verbinden Kalkulation, CAM, Fertigung und Qualitätssicherung zu einer durchgängigen softwaregestützten Kette.",
      cards: [
        ["STEP", "3D-Daten", "Geometrie, Toleranzen und Merkmale werden strukturiert übernommen."],
        ["API", "Schnittstellen", "REST, OPC UA und Datenmodelle verbinden Maschine, Cloud und QS."],
        ["AI", "KI-Anwendungen", "Feature-Erkennung, Bildverarbeitung und Assistenzsysteme beschleunigen Abläufe."]
      ],
      featuresTitle: "Daten statt Doppelarbeit",
      features: rows([
        ["Konsistenz", "Informationen werden einmal übernommen und danach strukturiert weiterverwendet."],
        ["Transparenz", "Kalkulation, Fertigung und Prüfung bleiben nachvollziehbar."],
        ["Skalierung", "Cloud- und API-Dienste lassen sich für wachsende Anfragen erweitern."]
      ]),
      sideTitle: "Digitale Bauteilakte",
      sideText: "Vom Angebot über CAM bis zum Messwert entsteht eine nachvollziehbare digitale Historie.",
      tags: ["STEP", "AP242", "REST", "OPC UA", "Cloud", "KI"],
      specs: [
        ["Formate", "STEP, IGES, STL, PDF, DXF"],
        ["Dienste", "Kalkulation, Feature-Erkennung, Monitoring"],
        ["Daten", "Geometrie, Zeiten, Werkzeug, Messwert"],
        ["Integration", "API, Cloud, Fertigungszelle"]
      ]
    },
    en: {
      eyebrow: "Digital & AI",
      title: "The digital process chain",
      meta: "Digital process chain from STEP file through quoting, CAM, production and measurement report.",
      lead: "One data stream from STEP file to measurement report: we connect quoting, CAM, manufacturing and quality assurance into a continuous software-supported chain.",
      cards: [
        ["STEP", "3D data", "The model provides geometry. Technical drawings add tolerances and inspection requirements."],
        ["API", "Interfaces", "REST, OPC UA and data models connect machines, cloud and QA."],
        ["AI", "AI applications", "Feature recognition, image processing and assistance systems speed up workflows."]
      ],
      featuresTitle: "Data instead of duplicate work",
      features: rows([
        ["Consistency", "Information is captured once and reused in structured form."],
        ["Transparency", "Quoting, manufacturing and inspection remain traceable."],
        ["Scaling", "Cloud and API services can grow with request volume."]
      ]),
      sideTitle: "Digital part record",
      sideText: "A traceable digital history is created from quote through CAM to measurement value.",
      tags: ["STEP", "AP242", "REST", "OPC UA", "Cloud", "AI"],
      specs: [
        ["Formats", "STEP, IGES, STL, PDF, DXF"],
        ["Services", "quoting, feature recognition, monitoring"],
        ["Data", "geometry, time, tool, measurement"],
        ["Integration", "API, cloud, production cell"]
      ]
    }
  },
  {
    file: "kalkulation.html",
    parent: parents.digitalisierung,
    de: {
      eyebrow: "Angebotsvorbereitung",
      title: "CNC-Kalkulation mit STEP-Modell und Zeichnung",
      meta: "So bereiten Sie Zeichnung, STEP-Modell, Werkstoff und Mengen für ein CNC-Angebot von step2part vor.",
      lead: "Für Ihr Angebot prüfen wir Geometrie, Werkstoff, Stückzahl und Anforderungen an Toleranz, Oberfläche und Prüfung.",
      cardsTitle: "Was wir für die Kalkulation benötigen",
      cardsLead: "Geben Sie die wichtigsten Angaben je Bauteil an.",
      cards: [
        ["STEP", "Modell und Zeichnung", "Gleichen Sie Teilenummer und Revision ab. Die Zeichnung ergänzt die Geometrie um Toleranzen, Bezüge und Prüfanforderungen."],
        ["MAT", "Werkstoff und Oberfläche", "Nennen Sie die geforderte Legierung, den Lieferzustand und die Spezifikation für die Oberfläche."],
        ["LOS", "Stückzahl und Lieferbedarf", "Trennen Sie den Bedarf für das erste Los von geplanten Folgeabrufen."]
      ],
      ctaTitle: "Bauteil anfragen",
      ctaText: "Für vertrauliche oder umfangreiche Unterlagen stimmen wir mit Ihnen ab, wie Sie die Dateien übermitteln können."
    },
    en: {
      eyebrow: "Quotation preparation",
      title: "CNC costing from a STEP model and drawing",
      meta: "Prepare your drawing, STEP model, material specification and quantities for a CNC quotation from step2part.",
      lead: "We assess geometry, material, quantity, tolerances, finish and inspection requirements for each quote.",
      cardsTitle: "What we need to prepare a quote",
      cardsLead: "Provide the following information for each part.",
      cards: [
        ["STEP", "Model and drawing", "Check that part numbers and revisions match. The drawing adds tolerances, datums and inspection requirements to the geometry."],
        ["MAT", "Material and finish", "State the required alloy, condition and surface specification."],
        ["LOT", "Quantity and delivery", "Distinguish the first order quantity from planned repeat orders."]
      ],
      ctaTitle: "Request a quote",
      ctaText: "For confidential or large files, agree on the transfer method with us."
    }
  },
  {
    file: "ki-software.html",
    parent: parents.digitalisierung,
    de: {
      eyebrow: "KI & Software",
      title: "Software, die Fertigung versteht",
      meta: "KI- und Softwarelösungen für Fertigung, Feature-Erkennung, Bildverarbeitung, APIs und Cloud-Automatisierung.",
      lead: "Wir entwickeln Software dort, wo Standardtools an Schnittstellen enden: Feature-Erkennung, Maschinenkommunikation, Bildverarbeitung, Datenmodelle und Cloud-Dienste für industrielle Prozesse.",
      cards: [
        ["AI", "Feature & Vision AI", "Erkennung von Fertigungsmerkmalen, Bauteilpositionen und Oberflächenfehlern."],
        ["API", "Schnittstellen", "REST-APIs, OPC UA, Datenmodelle und Integrationen zwischen Systemen."],
        ["☁", "Cloud & Backend", "Serverseitige Verarbeitung, Datenhaltung, Monitoring und skalierbare Dienste."]
      ],
      featuresTitle: "Software als Fertigungsbaustein",
      features: rows([
        ["Domänenwissen", "Zerspanung, Messtechnik und Automatisierung fließen direkt in die Logik ein."],
        ["Integration", "Bestehende Maschinen, CAM-Systeme und QS-Prozesse werden angebunden."],
        ["Wartbarkeit", "Schnittstellen, Datenmodelle und Tests werden projektbezogen dokumentiert."]
      ]),
      sideTitle: "Technologien",
      sideText: "Python, REST, SQL, Docker, OPC UA, ADS, Cloud-Dienste, Bildverarbeitung und KI-Modelle.",
      tags: ["Python", "REST", "SQL", "Docker", "OPC UA", "ADS", "AI"],
      specs: [
        ["Anwendungen", "Kalkulation, Vision, Monitoring, Integration"],
        ["Schnittstellen", "REST, OPC UA, TCP/IP, ADS"],
        ["Betrieb", "lokal, Edge, Cloud nach Anforderung"],
        ["Output", "APIs, Dashboards, Worker, Datenpipelines"]
      ]
    },
    en: {
      eyebrow: "AI & Software",
      title: "Software that understands manufacturing",
      meta: "AI and software solutions for manufacturing, feature recognition, image processing, APIs and cloud automation.",
      lead: "We build software where standard tools stop at interfaces: feature recognition, machine communication, image processing, data models and cloud services for industrial processes.",
      cards: [
        ["AI", "Feature & vision AI", "Recognition of manufacturing features, part positions and surface defects."],
        ["API", "Interfaces", "REST APIs, OPC UA, data models and integrations between systems."],
        ["☁", "Cloud & backend", "Server-side processing, data storage, monitoring and scalable services."]
      ],
      featuresTitle: "Software as a manufacturing component",
      features: rows([
        ["Domain knowledge", "Machining, metrology and automation knowledge is built into the logic."],
        ["Integration", "Existing machines, CAM systems and QA processes are connected."],
        ["Maintainability", "Interfaces, data models and tests are documented for the project."]
      ]),
      sideTitle: "Technologies",
      sideText: "Python, REST, SQL, Docker, OPC UA, ADS, cloud services, image processing and AI models.",
      tags: ["Python", "REST", "SQL", "Docker", "OPC UA", "ADS", "AI"],
      specs: [
        ["Applications", "quoting, vision, monitoring, integration"],
        ["Interfaces", "REST, OPC UA, TCP/IP, ADS"],
        ["Operation", "local, edge, cloud as required"],
        ["Output", "APIs, dashboards, workers, data pipelines"]
      ]
    }
  },
  {
    file: "ueber-uns.html",
    parent: parents.company,
    de: {
      eyebrow: "Über uns",
      title: "Maschinenbau und Software in einem Team",
      meta: "Über step2part: Fertigung, Automatisierung und Software für den Weg vom 3D-Modell zum fertigen Bauteil.",
      lead: "step2part verbindet praktische Fertigungserfahrung mit Software- und Automatisierungskompetenz. Unser Anspruch ist ein durchgängiger Weg vom digitalen Modell bis zum geprüften Teil.",
      cards: [
        ["⚙", "Fertigung", "CNC-Zerspanung, Werkstoffverständnis und Qualitätsplanung."],
        ["🤖", "Automatisierung", "Robotik, SPS, Vision und mannlose Prozessketten."],
        ["API", "Software", "Kalkulation, Schnittstellen, Datenmodelle und KI-Anwendungen."]
      ],
      featuresTitle: "Wie wir arbeiten",
      features: rows([
        ["Technisch klar", "Wir sprechen über Geometrien, Toleranzen, Risiken und Kosten ohne Umwege."],
        ["End-to-End", "Konstruktion, CAM, Fertigung, Messung und Daten werden zusammen gedacht."],
        ["Pragmatisch", "Die Lösung muss im Shopfloor funktionieren und wirtschaftlich bleiben."]
      ]),
      sideTitle: "Positionierung",
      sideText: "Kein reiner Lohnfertiger und kein reines Softwarehaus: step2part sitzt an der Schnittstelle zwischen Maschine, Daten und Bauteil.",
      tags: ["CNC", "CAM", "Robotik", "SPS", "Vision", "Software"],
      specs: [
        ["Fokus", "Präzisionsbauteile und Fertigungsautomatisierung"],
        ["Arbeitsweise", "datenbasiert, messbar, nachvollziehbar"],
        ["Ziel", "schneller vom Modell zum fertigen Bauteil"],
        ["Zusammenarbeit", "Projekt, Einzelteil, Serie, Entwicklung"]
      ]
    },
    en: {
      eyebrow: "About us",
      title: "Mechanical engineering and software in one team",
      meta: "About step2part: manufacturing, automation and software for the path from 3D model to finished part.",
      lead: "step2part combines practical manufacturing experience with software and automation competence. Our ambition is a continuous path from digital model to inspected part.",
      cards: [
        ["⚙", "Manufacturing", "CNC machining, material understanding and quality planning."],
        ["🤖", "Automation", "Robotics, PLC, vision and unattended process chains."],
        ["API", "Software", "Quoting, interfaces, data models and AI applications."]
      ],
      featuresTitle: "How we work",
      features: rows([
        ["Technically clear", "We talk about geometry, tolerances, risks and cost directly."],
        ["End-to-end", "Design, CAM, manufacturing, measurement and data are considered together."],
        ["Pragmatic", "The solution must work on the shopfloor and remain economical."]
      ]),
      sideTitle: "Positioning",
      sideText: "Not only a machining supplier and not only a software company: step2part sits at the interface between machine, data and part.",
      tags: ["CNC", "CAM", "Robotics", "PLC", "Vision", "Software"],
      specs: [
        ["Focus", "precision parts and manufacturing automation"],
        ["Mode", "data-based, measurable, traceable"],
        ["Goal", "faster from model to finished part"],
        ["Collaboration", "project, one-off, series, development"]
      ]
    }
  },
  {
    file: "prozess.html",
    parent: parents.company,
    de: {
      eyebrow: "Unser Prozess",
      title: "Vom 3D-Modell zum fertigen Bauteil",
      meta: "Der step2part-Prozess: Anfrage, Kalkulation, CAM, Fertigung, Prüfung und Lieferung.",
      lead: "Ein klarer Ablauf reduziert Rückfragen, Risiken und Wartezeiten. Jeder Schritt erzeugt Daten für den nächsten, bis das Bauteil geprüft und lieferbereit ist.",
      process: [
        ["Modell & Anfrage", "Sie senden STEP-Modell, Zeichnung oder Aufgabenstellung."],
        ["Technische Prüfung", "Wir prüfen Geometrie, Material, Toleranzen, Stückzahl und Risiken."],
        ["Kalkulation", "Bearbeitungszeiten, Werkzeuge, Material und Prüfaufwand werden ermittelt."],
        ["CAM & Fertigung", "Programme, Spannkonzept und Maschinenlauf werden vorbereitet und umgesetzt."],
        ["Prüfung & Lieferung", "Messung, Dokumentation, Finish und Versand schließen den Auftrag ab."]
      ],
      cards: [
        ["1", "Klare Eingangsdaten", "Je vollständiger Modell und Zeichnung sind, desto schneller wird die Anfrage belastbar."],
        ["2", "Technische Rückfragen", "Offene Punkte werden früh geklärt, bevor sie in Fertigung oder Qualität kosten."],
        ["3", "Dokumentierte Ergebnisse", "Messwerte, Materialdaten und Freigaben bleiben nachvollziehbar."]
      ],
      featuresTitle: "Was Sie vorbereiten können",
      features: rows([
        ["3D-Modell", "STEP AP242 ist ideal, ergänzend Zeichnung mit Toleranzen und Oberflächen."],
        ["Rahmendaten", "Stückzahl, Zieltermin, Materialwunsch und spätere Verwendung helfen bei der Bewertung."],
        ["Qualität", "Kennzeichnen Sie kritische Merkmale, Prüfberichte und Dokumentationsbedarf."]
      ]),
      sideTitle: "Schnelle Bewertung",
      sideText: "Für einfache Bauteile reichen oft STEP-Datei und PDF-Zeichnung. Für Baugruppen oder Automatisierung prüfen wir zusätzlich Schnittstellen und Prozessumgebung.",
      tags: ["STEP", "Zeichnung", "CAM", "CMM", "Lieferung"],
      specs: [
        ["Erste Rückmeldung", "projektabhängig, häufig innerhalb eines Werktags"],
        ["Angebot", "nach technischer Prüfung"],
        ["Daten", "STEP, PDF, DXF, STL, Fotos, Lastenheft"],
        ["Output", "Bauteil, Baugruppe, Messbericht, Dokumentation"]
      ]
    },
    en: {
      eyebrow: "Our Process",
      title: "From 3D model to finished part",
      meta: "The step2part process: request, quoting, CAM, manufacturing, inspection and delivery.",
      lead: "A clear workflow reduces questions, risks and waiting time. Each step creates data for the next until the part is inspected and ready for delivery.",
      process: [
        ["Model & request", "You send STEP model, drawing or task description."],
        ["Technical review", "We check geometry, material, tolerances, quantity and risks."],
        ["Quoting", "Machining time, tools, material and inspection effort are estimated."],
        ["CAM & manufacturing", "Programs, fixture concept and machine run are prepared and executed."],
        ["Inspection & delivery", "Measurement, documentation, finish and shipping close the order."]
      ],
      cards: [
        ["1", "Clear input data", "The more complete model and drawing are, the faster the request becomes reliable."],
        ["2", "Technical questions", "Open points are clarified early before they cost time in manufacturing or quality."],
        ["3", "Documented results", "Measurements, material data and releases remain traceable."]
      ],
      featuresTitle: "What you can prepare",
      features: rows([
        ["3D model", "STEP AP242 is ideal, plus drawing with tolerances and surfaces."],
        ["Project data", "Quantity, target date, material preference and use case help assessment."],
        ["Quality", "Mark critical features, required reports and documentation needs."]
      ]),
      sideTitle: "Fast assessment",
      sideText: "For simple parts, STEP file and PDF drawing are often enough. For assemblies or automation we also review interfaces and process environment.",
      tags: ["STEP", "Drawing", "CAM", "CMM", "Delivery"],
      specs: [
        ["First reply", "project-dependent, often within one working day"],
        ["Quote", "after technical review"],
        ["Data", "STEP, PDF, DXF, STL, photos, specification"],
        ["Output", "part, assembly, measurement report, documentation"]
      ]
    }
  },
  {
    file: "team.html",
    parent: parents.company,
    de: {
      eyebrow: "Team",
      title: "Kompetenzen, die zusammenarbeiten",
      meta: "Das step2part-Team: Fertigung, CAM, Automatisierung, Software und Qualität arbeiten gemeinsam.",
      lead: "Hinter step2part steht ein interdisziplinärer Ansatz. Entscheidend ist nicht nur eine Rolle, sondern das Zusammenspiel aus Fertigung, Automatisierung, Software und Qualität.",
      cards: [
        ["CNC", "Fertigung & CAM", "Maschinenverständnis, Strategien, Postprozessoren und Werkstofferfahrung."],
        ["PLC", "Automatisierung", "Roboter, SPS, Sensorik, Sicherheit und Prozessintegration."],
        ["QA", "Qualität & Daten", "Messstrategie, Dokumentation, Software und digitale Rückverfolgbarkeit."]
      ],
      featuresTitle: "Was das für Projekte bedeutet",
      features: rows([
        ["Kurze Wege", "Technische Rückfragen werden direkt zwischen Fertigung, Software und Automatisierung geklärt."],
        ["Gemeinsames Ziel", "Bauteilqualität, Prozessstabilität und Wirtschaftlichkeit werden zusammen bewertet."],
        ["Lernende Prozesse", "Erkenntnisse aus Fertigung und Messung verbessern Programme und Datenmodelle."]
      ]),
      sideTitle: "Ansprechpartner",
      sideText: "Beschreiben Sie uns Ihr Vorhaben. Wir stimmen die technischen Ansprechpartner für Ihr Projekt mit Ihnen ab.",
      tags: ["CAM", "CNC", "SPS", "Robotik", "Software", "QS"],
      specs: [
        ["Disziplinen", "Fertigung, CAM, Automation, Software, Qualität"],
        ["Arbeitsweise", "projektbezogen, direkt, technisch"],
        ["Kommunikation", "klare Verantwortlichkeiten und kurze Rückfragen"],
        ["Ziel", "fertigbares, messbares, lieferbares Ergebnis"]
      ]
    },
    en: {
      eyebrow: "Team",
      title: "Competences working together",
      meta: "The step2part team: manufacturing, CAM, automation, software and quality work together.",
      lead: "step2part is built around an interdisciplinary approach. The key is not a single role, but the interaction of manufacturing, automation, software and quality.",
      cards: [
        ["CNC", "Manufacturing & CAM", "Machine understanding, strategies, postprocessors and material experience."],
        ["PLC", "Automation", "Robots, PLC, sensors, safety and process integration."],
        ["QA", "Quality & data", "Measurement strategy, documentation, software and digital traceability."]
      ],
      featuresTitle: "What this means for projects",
      features: rows([
        ["Short paths", "Technical questions are clarified directly between manufacturing, software and automation."],
        ["Shared goal", "Part quality, process stability and economics are assessed together."],
        ["Learning processes", "Insights from manufacturing and measurement improve programs and data models."]
      ]),
      sideTitle: "Contacts",
      sideText: "Tell us about your project. We will coordinate the technical contacts for your requirements.",
      tags: ["CAM", "CNC", "PLC", "Robotics", "Software", "QA"],
      specs: [
        ["Disciplines", "manufacturing, CAM, automation, software, quality"],
        ["Mode", "project-based, direct, technical"],
        ["Communication", "clear responsibilities and short feedback loops"],
        ["Goal", "manufacturable, measurable, deliverable result"]
      ]
    }
  },
  {
    file: "karriere.html",
    parent: parents.company,
    de: {
      eyebrow: "Karriere",
      title: "Arbeiten an Fertigung, Robotik und Software",
      meta: "Karriere bei step2part: Rollen in CNC, CAM, Automatisierung, Software und Qualität.",
      lead: "Wir bauen Prozesse, die Maschine, Software und Bauteil zusammenbringen. Dafür suchen wir Menschen, die technisch sauber denken und praktische Umsetzung ernst nehmen.",
      cards: [
        ["CNC", "CNC & CAM", "Programmierung, Rüsten, Prozessoptimierung und Fertigungsqualität."],
        ["🤖", "Automation", "Roboterzellen, SPS, Sensorik und Schnittstellen."],
        ["API", "Software", "APIs, Datenverarbeitung, Bildverarbeitung und Fertigungslogik."]
      ],
      featuresTitle: "Was uns wichtig ist",
      features: rows([
        ["Praxisnähe", "Gute Lösungen funktionieren an der Maschine, nicht nur in der Präsentation."],
        ["Lernbereitschaft", "Neue Werkstoffe, Maschinen und Schnittstellen gehören zum Alltag."],
        ["Qualitätsanspruch", "Toleranzen, Daten und Dokumentation werden ernst genommen."]
      ]),
      sideTitle: "Initiativbewerbung",
      sideText: "Wir freuen uns über kurze, konkrete Initiativkontakte per E-Mail. Beschreiben Sie Ihre Erfahrung und Ihren fachlichen Schwerpunkt.",
      tags: ["CNC", "CAM", "SPS", "Robotik", "Python", "QS"],
      specs: [
        ["Bereiche", "Fertigung, Automation, Software, Qualität"],
        ["Kontakt", "office@step2part.de"],
        ["Unterlagen", "kurzes Profil, Schwerpunkt, Verfügbarkeit"],
        ["Kontakt", "Initiativkontakt per E-Mail"]
      ],
      ctaTitle: "Interesse an step2part?",
      ctaText: "Schreiben Sie kurz, in welchem Bereich Sie mitarbeiten möchten und welche Erfahrung Sie mitbringen."
    },
    en: {
      eyebrow: "Careers",
      title: "Work on manufacturing, robotics and software",
      meta: "Careers at step2part: roles in CNC, CAM, automation, software and quality.",
      lead: "We build processes that connect machine, software and part. We are looking for people who think technically and take practical implementation seriously.",
      cards: [
        ["CNC", "CNC & CAM", "Programming, setup, process optimization and manufacturing quality."],
        ["🤖", "Automation", "Robot cells, PLC, sensors and interfaces."],
        ["API", "Software", "APIs, data processing, image processing and manufacturing logic."]
      ],
      featuresTitle: "What matters to us",
      features: rows([
        ["Practical mindset", "Good solutions work at the machine, not only in a presentation."],
        ["Learning", "New materials, machines and interfaces are part of daily work."],
        ["Quality mindset", "Tolerances, data and documentation are taken seriously."]
      ]),
      sideTitle: "Unsolicited application",
      sideText: "We welcome concise speculative applications by email. Tell us about your experience and technical focus.",
      tags: ["CNC", "CAM", "PLC", "Robotics", "Python", "QA"],
      specs: [
        ["Areas", "manufacturing, automation, software, quality"],
        ["Contact", "office@step2part.de"],
        ["Documents", "short profile, focus area, availability"],
        ["Contact", "Speculative applications by email"]
      ],
      ctaTitle: "Interested in step2part?",
      ctaText: "Send a short note about the area you want to work in and the experience you bring."
    }
  },
  {
    file: "projekte.html",
    parent: parents.company,
    de: {
      eyebrow: "Projekte",
      title: "Referenzen aus Fertigung, Robotik und Software",
      meta: "Projektbeispiele von step2part: A.R.M. Roboterzelle, Luftfahrt-Inspektion, STEP-Kalkulation und Automatisierung.",
      lead: "Unsere Projekte zeigen die Verbindung aus CNC, Automatisierung, Vision und Software. Die Beispiele sind bewusst technisch beschrieben, damit Nutzen und Umsetzung greifbar werden.",
      cardsTitle: "Ausgewählte Projekte",
      cards: [
        ["A.R.M.", "Automatisierte Roboterbasierte Metallbearbeitung", "Roboter-, Kamera-, CNC- und SPS-Kommunikation über definierte Schnittstellen für 24/7-Fertigung."],
        ["AI", "KI-Inspektion für Luftfahrtbauteile", "Oberflächenfehler erkennen, klassifizieren und präzise an CATIA beziehungsweise QS-Systeme übergeben."],
        ["STEP", "Automatische STEP-Kalkulation", "Feature-Erkennung und Preislogik für schnellere, konsistente Angebotsprozesse."],
        ["CNC", "Bauteilhandling für Fräsmaschinen", "Kameragestützte Lagebestimmung, Roboterhandling und automatisierte Fixierung."],
        ["WEB", "Eloxalprozess mit Webshop-Anbindung", "Geometrieanalyse, Preisberechnung und Übergabe von Prozessparametern an die Anlage."]
      ],
      featuresTitle: "Gemeinsame Muster",
      features: rows([
        ["Schnittstellen", "CNC, SPS, Roboter, Kamera und Software werden über klare Protokolle verbunden."],
        ["Datenlogik", "Geometrie-, Prozess- und Messdaten werden strukturiert nutzbar gemacht."],
        ["Industrienutzen", "Automatisierung reduziert manuelle Schritte und macht Qualität reproduzierbarer."]
      ]),
      sideTitle: "Projektgespräch",
      sideText: "Detailreferenzen und technische Unterlagen teilen wir im persönlichen Gespräch, wenn Anforderungen und Vertraulichkeit geklärt sind.",
      tags: ["OPC UA", "KUKA", "CATIA", "STEP", "Vision", "Cloud"],
      specs: [
        ["Typen", "Fertigungszelle, Software, Inspektion, Bauteil"],
        ["Disziplinen", "CNC, Robotik, SPS, Vision, Cloud"],
        ["Output", "Prozess, Bauteil, Daten, Dokumentation"],
        ["Zusammenarbeit", "Konzept, Umsetzung, Optimierung"]
      ]
    },
    en: {
      eyebrow: "Projects",
      title: "References from manufacturing, robotics and software",
      meta: "step2part project examples: A.R.M. robot cell, aerospace inspection, STEP quoting and automation.",
      lead: "Our projects show the connection of CNC, automation, vision and software. The examples are intentionally technical so value and implementation become tangible.",
      cardsTitle: "Selected projects",
      cards: [
        ["A.R.M.", "Automated robot-based metal machining", "Robot, camera, CNC and PLC communication via defined interfaces for 24/7 manufacturing."],
        ["AI", "AI inspection for aerospace parts", "Detect and classify surface defects and transfer precise positions to CATIA or QA systems."],
        ["STEP", "Automated STEP quoting", "Feature recognition and pricing logic for faster, consistent quoting processes."],
        ["CNC", "Part handling for milling machines", "Camera-based position detection, robot handling and automated fixation."],
        ["WEB", "Anodizing process with webshop link", "Geometry analysis, price calculation and transfer of process parameters to the plant."]
      ],
      featuresTitle: "Common patterns",
      features: rows([
        ["Interfaces", "CNC, PLC, robot, camera and software are connected through clear protocols."],
        ["Data logic", "Geometry, process and measurement data become structured and usable."],
        ["Industrial value", "Automation reduces manual steps and makes quality more repeatable."]
      ]),
      sideTitle: "Project discussion",
      sideText: "Detailed references and technical documents are shared personally once requirements and confidentiality are clarified.",
      tags: ["OPC UA", "KUKA", "CATIA", "STEP", "Vision", "Cloud"],
      specs: [
        ["Types", "production cell, software, inspection, part"],
        ["Disciplines", "CNC, robotics, PLC, vision, cloud"],
        ["Output", "process, part, data, documentation"],
        ["Collaboration", "concept, implementation, optimization"]
      ]
    }
  },
  {
    file: "standort.html",
    parent: parents.company,
    de: {
      eyebrow: "Standort",
      title: "Anfahrt, Kontakt und Projektstart",
      meta: "Standort- und Kontaktseite von step2part mit Anfahrtshinweisen und Projektstartinformationen.",
      lead: "Hier finden Sie die Kontaktwege und vorbereitete Standortinformationen. Die konkrete Firmenadresse muss vor dem Live-Gang mit den echten Stammdaten ergänzt werden.",
      cards: [
        ["@", "E-Mail", "office@step2part.de für Anfragen, Zeichnungen und erste technische Abstimmungen."],
        ["↗", "Projektstart", "Senden Sie STEP, Zeichnung, Stückzahl, Material und Zieltermin für eine schnelle Bewertung."],
        ["⌖", "Anfahrt", "Adress- und Anfahrtsdaten werden mit den verbindlichen Firmendaten ergänzt."]
      ],
      featuresTitle: "Vor dem ersten Gespräch",
      features: rows([
        ["Bauteildaten", "STEP-Datei und Zeichnung helfen, Geometrie und Toleranzen schnell zu prüfen."],
        ["Rahmen", "Stückzahl, Liefertermin, Material und Dokumentationsbedarf klären den Umfang."],
        ["Automatisierung", "Bei Zellenprojekten sind Layout, vorhandene Maschinen und Schnittstellen wichtig."]
      ]),
      sideTitle: "Standortdaten",
      sideText: "Die Website ist vorbereitet. Bitte echte Adresse, Telefonnummer, Anfahrtsbeschreibung und Kartenlink ergänzen, sobald die finalen Firmendaten vorliegen.",
      tags: ["Kontakt", "Anfrage", "STEP", "Zeichnung", "Anfahrt"],
      specs: [
        ["E-Mail", "office@step2part.de"],
        ["Adresse", "vor Live-Gang ergänzen"],
        ["Telefon", "vor Live-Gang ergänzen"],
        ["Kartenlink", "vor Live-Gang ergänzen"]
      ]
    },
    en: {
      eyebrow: "Location",
      title: "Directions, contact and project start",
      meta: "step2part location and contact page with directions and project start information.",
      lead: "This page contains contact paths and prepared location information. The concrete company address must be added with binding master data before go-live.",
      cards: [
        ["@", "Email", "office@step2part.de for requests, drawings and first technical coordination."],
        ["↗", "Project start", "Send STEP, drawing, quantity, material and target date for a fast assessment."],
        ["⌖", "Directions", "Address and direction details will be added with the binding company data."]
      ],
      featuresTitle: "Before the first discussion",
      features: rows([
        ["Part data", "STEP file and drawing help us review geometry and tolerances quickly."],
        ["Scope", "Quantity, delivery date, material and documentation needs clarify the request."],
        ["Automation", "For cell projects, layout, existing machines and interfaces matter."]
      ]),
      sideTitle: "Location data",
      sideText: "The website structure is ready. Add real address, phone number, directions and map link once final company data is available.",
      tags: ["Contact", "Request", "STEP", "Drawing", "Directions"],
      specs: [
        ["Email", "office@step2part.de"],
        ["Address", "add before go-live"],
        ["Phone", "add before go-live"],
        ["Map link", "add before go-live"]
      ]
    }
  },
  {
    file: "kontakt.html",
    parent: parents.company,
    de: {
      eyebrow: "Kontakt",
      title: "Kontakt",
      meta: "Kontakt zu step2part: Anfrage für CNC-Bauteile, Automatisierung, Luftfahrtinspektion und digitale Fertigungsprozesse.",
      lead: "Senden Sie uns Zeichnung, STEP-Modell oder eine kurze Aufgabenbeschreibung. Für eine schnelle Bewertung helfen Stückzahl, Material, Zieltermin und Qualitätsanforderungen.",
      ctaTitle: "Direkt per E-Mail starten",
      ctaText: "CAD-Daten können Sie Ihrem E-Mail-Entwurf als Anhang hinzufügen.",
      ctaButton: "E-Mail schreiben",
      ctaHref: "mailto:office@step2part.de"
    },
    en: {
      eyebrow: "Contact",
      title: "Contact",
      meta: "Contact step2part for CNC parts, automation, aerospace inspection and digital manufacturing processes.",
      lead: "Send us a drawing, STEP model or a short task description. Quantity, material, target date and quality requirements help us assess quickly.",
      ctaTitle: "Start directly by email",
      ctaText: "You can attach CAD files to your email draft.",
      ctaButton: "Write email",
      ctaHref: "mailto:office@step2part.de"
    }
  }
];

const locationPage = pages.find(page => page.file === "standort.html");
for (const lang of ["de", "en"]) {
  const en = lang === "en";
  const address = site.street + ", " + site.postalCode + " " + site.city;
  locationPage[lang].lead = en ? "Contact our team in Varel to discuss your manufacturing project." : "Kontaktieren Sie unser Team in Varel für Ihr Fertigungsprojekt.";
  locationPage[lang].sideText = address;
  locationPage[lang].cards[2][2] = address;
  locationPage[lang].specs = [["E-Mail", site.contactEmail], [en ? "Address" : "Adresse", address]];
  if (site.contactPhone) locationPage[lang].specs.push([en ? "Phone" : "Telefon", site.contactPhone]);
  const profiles = (site.profiles || []).filter(profile => profile.verifiedOn);
  if (profiles.length) {
    locationPage[lang].prose = [
      [en ? "Company profiles" : "Unternehmensprofile", profiles.map(profile =>
        `<a href="${esc(profile.url)}">${esc(profile.name)}</a>`).join(" · ")]
    ];
  }
}

const legalPages = [
  {
    file: "impressum.html",
    parent: parents.legal,
    de: {
      title: "Impressum",
      meta: "Anbieterkennzeichnung, Kontaktdaten und Registerangaben der step2part GmbH.",
      eyebrow: "Rechtliches",
      lead: "Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG)."
    },
    en: {
      title: "Legal notice",
      meta: "Provider information, contact details and commercial registration for step2part GmbH.",
      eyebrow: "Legal",
      lead: "Provider information pursuant to section 5 of the German Digital Services Act (DDG)."
    }
  },
  {
    file: "datenschutz.html",
    parent: parents.legal,
    de: {
      title: "Datenschutzerklärung",
      meta: "Datenschutzhinweise der step2part GmbH zum Besuch des Webauftritts und zur Bearbeitung von Anfragen.",
      eyebrow: "Rechtliches",
      lead: "Hier erfahren Sie, wie die step2part GmbH personenbezogene Daten beim Besuch dieses Webauftritts und bei Kontaktanfragen verarbeitet."
    },
    en: {
      title: "Privacy Notice",
      meta: "How step2part GmbH handles personal data when you visit this website or contact us.",
      eyebrow: "Legal",
      lead: "This notice explains how step2part GmbH processes personal data when you visit this website or contact us."
    }
  },
  {
    file: "agb.html",
    parent: parents.legal,
    de: { title: terms.title("de"), meta: terms.description("de") },
    en: { title: terms.title("en"), meta: terms.description("en") }
  }
];

const notice = legalPages.find(page => page.file === "impressum.html");
const privacy = legalPages.find(page => page.file === "datenschutz.html");
for (const lang of ["de", "en"]) {
  const en = lang === "en";
  const mailLink = `<a href="mailto:${esc(site.contactEmail)}">${esc(site.contactEmail)}</a>`;
  const phoneLink = site.contactPhone
    ? `<br><a href="tel:${site.contactPhone.replace(/[^+0-9]/g, "")}">${esc(site.contactPhone)}</a>`
    : "";
  const provider = `${esc(site.companyName)}<br>${esc(site.street)}<br>${esc(site.postalCode)} ${esc(site.city)}<br>${en ? "Germany" : "Deutschland"}`;
  notice[lang].prose = [
    [en ? "Provider" : "Anbieter", provider],
    [en ? "Managing director" : "Geschäftsführung", esc(site.managingDirector)],
    [en ? "Contact" : "Kontakt", mailLink + phoneLink],
    [en ? "Commercial register" : "Handelsregister", esc(site.registerCourt + ", " + site.registerNumber)],
    [en ? "VAT identification number under section 27a UStG" : "Umsatzsteuer-ID gemäß § 27a UStG", esc(site.vatId)]
  ];
  privacy[lang].prose = en ? [
    ["Controller and contact", `${provider}<br>${mailLink}${phoneLink}<br>Please use these contact details for questions about personal data or to exercise your rights.`],
    ["Website delivery and security", "Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, USA, provides the hosting and content delivery network. When a page or file is requested, Netlify processes technical data such as the IP address, request time, requested address and response status. Browser information and the referring address may also be transmitted if the browser supplies them. We rely on Article 6(1)(f) GDPR for our legitimate interests in delivering the website, diagnosing faults and protecting the service against misuse. Netlify’s published terms specify 30 days of online retention and up to 13 months of archiving for CDN traffic and access logs. For security and abuse logs they specify 365 days online and up to six years in archival storage."],
    ["Recipients and international transfers", `Netlify and its hosting subprocessors can process request data outside the European Economic Area, including in the United States. Netlify’s <a href="https://www.netlify.com/pdf/netlify-dpa.pdf">data processing terms</a> describe the transfer safeguards, including the EU–US Data Privacy Framework where it applies and the European Commission’s Standard Contractual Clauses for transfers covered by those clauses. Netlify lists its <a href="https://www.netlify.com/trust-center/">subprocessors and their locations</a>. You can use ${mailLink} to request information about the applicable safeguards and a copy of them.`],
    ["Cookies, fonts and external links", "The static website uses no analytics or advertising cookies, visitor tracking scripts or embedded maps and social media widgets. Fonts are served with the website. Your browser may cache files to display the website efficiently. If you follow a link to a third-party website, that provider processes the visit under its own privacy terms."],
    ["Enquiries by email or phone", "The enquiry form opens a draft in your email application. We receive the form details when you send that email. The Netlify website has no online upload service. When you contact us, we process the contact details and information you provide, including the subject, message and any attachments you send, to handle your enquiry and follow-up. Please provide the contact details and information needed for a reply. Arrange a suitable transfer method with us before sharing confidential drawings or models."],
    ["Legal basis, recipients and retention for enquiries", "Article 6(1)(b) GDPR applies when you request steps before entering a contract with us or when processing is necessary to perform your contract. For other enquiries, including communications on behalf of an organisation, we rely on our legitimate interest in responding and maintaining business communications under Article 6(1)(f) GDPR. The staff responsible for your enquiry and the service providers used to transmit and operate email may receive the data. We keep it as long as needed for the enquiry and any resulting business relationship. Legal retention duties under Article 6(1)(c) GDPR or the need to establish, exercise or defend legal claims can require longer retention."],
    ["Your rights", "Under the GDPR, you may request access to your personal data, rectification, erasure or restriction of processing and, where applicable, data portability. You may object to processing based on Article 6(1)(f) GDPR on grounds relating to your particular situation (Article 21 GDPR). You may also complain to a data protection supervisory authority. One option is the <a href=\"https://www.lfd.niedersachsen.de/beschwerde\">Lower Saxony data protection authority</a>."]
  ] : [
    ["Verantwortliche Stelle und Kontakt", `${provider}<br>${mailLink}${phoneLink}<br>Über diese Kontaktdaten erreichen Sie uns bei Fragen zum Datenschutz und zur Ausübung Ihrer Rechte.`],
    ["Bereitstellung und Sicherheit der Website", "Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, USA, stellt das Hosting und das Auslieferungsnetz bereit. Beim Abruf einer Seite oder Datei verarbeitet Netlify technische Daten wie IP-Adresse, Zeitpunkt, angeforderte Adresse und Antwortstatus. Je nach Browser können auch dessen Kennung und die Adresse der verweisenden Seite übermittelt werden. Grundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unsere berechtigten Interessen sind die Auslieferung der Website, die Fehlerdiagnose und der Schutz vor Missbrauch. Netlifys veröffentlichte Bedingungen sehen für CDN-Verkehrs- und Zugriffsprotokolle 30 Tage Online-Speicherung und eine Archivierung bis zu 13 Monaten vor. Für Sicherheits- und Missbrauchsprotokolle nennen sie 365 Tage online und bis zu sechs Jahre im Archiv."],
    ["Empfänger und Übermittlungen in Drittländer", `Netlify und seine Hosting-Unterauftragsverarbeiter können Zugriffsdaten auch außerhalb des Europäischen Wirtschaftsraums verarbeiten, unter anderem in den USA. Netlify beschreibt in seinen <a href="https://www.netlify.com/pdf/netlify-dpa.pdf">Bedingungen zur Auftragsverarbeitung</a> die Garantien für diese Übermittlungen, darunter das EU–US Data Privacy Framework, soweit es anwendbar ist, und die Standardvertragsklauseln der Europäischen Kommission für davon erfasste Übermittlungen. Netlify veröffentlicht eine Liste seiner <a href="https://www.netlify.com/trust-center/">Unterauftragsverarbeiter und ihrer Standorte</a>. Informationen zu den einschlägigen Garantien und eine Kopie können Sie über ${mailLink} anfragen.`],
    ["Cookies, Schriften und externe Links", "Der statische Webauftritt setzt keine Analyse- oder Werbecookies und lädt keine Skripte zur Besucherverfolgung, eingebetteten Karten oder Social-Media-Plugins. Schriften werden mit der Website ausgeliefert. Ihr Browser kann Dateien zwischenspeichern, um die Website schneller anzuzeigen. Wenn Sie einem externen Link folgen, verarbeitet der jeweilige Anbieter den Besuch nach seinen eigenen Datenschutzhinweisen."],
    ["Anfragen per E-Mail oder Telefon", "Das Anfrageformular öffnet einen Entwurf in Ihrem E-Mail-Programm. Die Angaben erreichen uns mit dem Versand der E-Mail. Die Netlify-Website bietet keinen Online-Dateiupload an. Wenn Sie uns kontaktieren, verarbeiten wir die von Ihnen mitgeteilten Kontaktdaten und Angaben, einschließlich Thema, Nachricht und etwaiger Anhänge, um Ihre Anfrage und Rückfragen zu bearbeiten. Bitte geben Sie die für eine Antwort erforderlichen Kontaktdaten und Informationen an. Stimmen Sie bei vertraulichen Zeichnungen oder Modellen vorab einen geeigneten Übertragungsweg mit uns ab."],
    ["Rechtsgrundlage, Empfänger und Speicherdauer bei Anfragen", "Art. 6 Abs. 1 lit. b DSGVO gilt, wenn Sie vorvertragliche Maßnahmen anfragen oder die Verarbeitung zur Erfüllung Ihres Vertrags erforderlich ist. Bei sonstigen Anfragen, etwa wenn Sie für ein Unternehmen handeln, stützen wir die Verarbeitung auf unser berechtigtes Interesse an der Beantwortung und geschäftlichen Kommunikation nach Art. 6 Abs. 1 lit. f DSGVO. Empfänger können die zuständigen Beschäftigten und die für die Übermittlung und den Betrieb von E-Mail eingesetzten Dienstleister sein. Wir speichern die Daten so lange, wie sie zur Bearbeitung der Anfrage und für eine daraus entstehende Geschäftsbeziehung erforderlich sind. Gesetzliche Aufbewahrungspflichten nach Art. 6 Abs. 1 lit. c DSGVO oder die Geltendmachung, Ausübung und Verteidigung von Rechtsansprüchen können eine längere Speicherung erfordern."],
    ["Ihre Rechte", "Nach der DSGVO können Sie Auskunft über Ihre personenbezogenen Daten, deren Berichtigung, Löschung oder Einschränkung der Verarbeitung sowie gegebenenfalls Datenübertragbarkeit verlangen. Einer Verarbeitung nach Art. 6 Abs. 1 lit. f DSGVO können Sie aus Gründen widersprechen, die sich aus Ihrer besonderen Situation ergeben (Art. 21 DSGVO). Sie haben außerdem das Recht auf Beschwerde bei einer Datenschutzaufsichtsbehörde, etwa beim <a href=\"https://www.lfd.niedersachsen.de/beschwerde\">Landesbeauftragten für den Datenschutz Niedersachsen</a>."]
  ];
}
pages.push(...legalPages);

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function pagePath(file, lang) {
  return lang === "en" ? path.join(enDir, file) : path.join(root, file);
}

function relPrefix(lang) {
  return lang === "en" ? "../" : "";
}

function alternateHref(file, lang) {
  return lang === "en" ? `../${file}` : `en/${file}`;
}

function renderHead(page, data, lang, prefix) {
  const htmlLang = lang === "en" ? "en" : "de";
  const title = `${data.title} | step2part`;
  const deHref = lang === "en" ? `../${page.file}` : page.file;
  const enHref = lang === "en" ? page.file : `en/${page.file}`;
  const robots = page.file === "impressum.html" || page.file === "datenschutz.html" || page.file === "agb.html" ? '<meta name="robots" content="noindex">\n  ' : "";
  return `<!DOCTYPE html>
<html lang="${htmlLang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(data.meta || data.lead)}">
  ${data.legalDraft ? '<meta name="legal-status" content="draft">' : ""}
  ${robots}<link rel="preload" href="${prefix}assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${prefix}css/style.css">
  <link rel="alternate" hreflang="de" href="${deHref}">
  <link rel="alternate" hreflang="en" href="${enHref}">
</head>`;
}

function renderBreadcrumb(page, data, lang) {
  const t = GROUP[lang];
  const parts = [`<a href="index.html">${esc(t.home)}</a>`];
  if (page.parent && page.parent.file !== page.file) {
    parts.push('<span class="sep">/</span>');
    parts.push(`<a href="${esc(page.parent.file)}">${esc(page.parent[lang])}</a>`);
  }
  parts.push('<span class="sep">/</span>');
  parts.push(`<span>${esc(data.title)}</span>`);
  return parts.join("");
}

function renderHero(page, data, lang) {
  const t = GROUP[lang];
  const isContact = page.file === "kontakt.html";
  const contact = isContact ? "mailto:office@step2part.de" : "kontakt.html";
  const primaryLabel = isContact ? (lang === "en" ? "Write email" : "E-Mail schreiben") : t.quote;
  const parentLink = page.parent && page.parent.file !== page.file ? page.parent.file : "index.html";
  const parentLabel = page.parent && page.parent.file !== page.file ? page.parent[lang] : t.home;
  return `<section class="page-hero">
    <div class="hero-bg"></div>
    <div class="hero-grid-lines"></div>
    <div class="container">
      <nav class="breadcrumb reveal in" aria-label="${lang === "en" ? "Breadcrumb" : "Brotkrumennavigation"}">${renderBreadcrumb(page, data, lang)}</nav>
      <span class="eyebrow reveal in">${esc(data.eyebrow)}</span>
      <h1 class="reveal in">${esc(data.title)}</h1>
      <p class="lead reveal in d1">${esc(data.lead)}</p>
      <div class="actions reveal in d2">
        <a href="${contact}" class="btn">${esc(primaryLabel)} <span class="arw">→</span></a>
        <a href="${parentLink}" class="btn btn-secondary">${esc(parentLabel)}</a>
      </div>
    </div>
  </section>`;
}

function renderCards(data, lang) {
  if (!data.cards || !data.cards.length) return "";
  const t = GROUP[lang];
  const cards = data.cards.map(([icon, title, text]) => `<div class="card hoverable card-topline">
          <div class="card-icon">${esc(icon)}</div>
          <h3>${esc(title)}</h3>
          <p>${esc(text)}</p>
        </div>`).join("\n        ");
  return `<section class="section">
    <div class="container">
      <div class="section-head center mx-auto reveal">
        <span class="eyebrow">${esc(data.cardsEyebrow || data.eyebrow)}</span>
        <h2>${esc(data.cardsTitle || t.focus)}</h2>
        <p class="lead mx-auto">${esc(data.cardsLead || t.focusLead)}</p>
      </div>
      <div class="grid-3 reveal" style="margin-top:36px">
        ${cards}
      </div>
    </div>
  </section>`;
}

function renderFeatures(data, lang) {
  if (!data.features || !data.features.length) return "";
  const t = GROUP[lang];
  const features = data.features.map((item) => `<li><strong>${esc(item[0])}</strong> - ${esc(item[1])}</li>`).join("\n            ");
  const tags = (data.tags || []).map((tag) => `<li>${esc(tag)}</li>`).join("");
  return `<section class="section alt">
    <div class="container">
      <div class="grid-2 wide">
        <div class="reveal">
          <span class="eyebrow">${esc(t.practice)}</span>
          <h2>${esc(data.featuresTitle || t.practice)}</h2>
          ${data.featuresLead ? `<p class="lead">${esc(data.featuresLead)}</p>` : ""}
          <ul class="feature-list" style="margin-top:24px">
            ${features}
          </ul>
        </div>
        <div class="reveal d1">
          <div class="card feature" style="height:100%">
            <h3>${esc(data.sideTitle || data.title)}</h3>
            <p>${esc(data.sideText || data.lead)}</p>
            ${tags ? `<ul class="tag-list" style="margin-top:18px">${tags}</ul>` : ""}
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function renderProcess(data, lang) {
  if (!data.process || !data.process.length) return "";
  const t = GROUP[lang];
  const cls = data.process.length >= 5 ? "process cols-5" : "process";
  const steps = data.process.map(([title, text]) => `<div class="step"><h3>${esc(title)}</h3><p>${esc(text)}</p></div>`).join("\n        ");
  return `<section class="section">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">${esc(t.process)}</span>
        <h2>${esc(data.processTitle || data.title)}</h2>
      </div>
      <div class="${cls} reveal" style="margin-top:40px">
        ${steps}
      </div>
    </div>
  </section>`;
}

function renderSpecs(data, lang) {
  if (!data.specs || !data.specs.length) return "";
  const t = GROUP[lang];
  const body = data.specs.map(([key, value]) => `<tr><td>${esc(key)}</td><td class="mono">${esc(value)}</td></tr>`).join("\n                ");
  return `<section class="section alt">
    <div class="container">
      <div class="grid-2 wide">
        <div class="reveal">
          <span class="eyebrow">${esc(t.data)}</span>
          <h2>${esc(data.specsTitle || t.data)}</h2>
          <p class="lead">${esc(data.specsLead || t.dataLead)}</p>
        </div>
        <div class="reveal d1">
          <div class="table-scroll">
            <table class="spec-table">
              <thead><tr><th>${lang === "en" ? "Parameter" : "Parameter"}</th><th>${lang === "en" ? "Value" : "Wert"}</th></tr></thead>
              <tbody>
                ${body}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function renderProse(data, lang) {
  if (!data.prose) return "";
  const t = GROUP[lang];
  const sections = data.prose.map(([title, html]) => `<h2>${esc(title)}</h2>\n        <p>${html}</p>`).join("\n\n        ");
  return `<section class="section">
    <div class="container-narrow">
      <div class="prose reveal">
        ${data.legalDraft ? `<div class="form-note">${esc(t.noteLegal)}</div>` : ""}
        ${sections}
      </div>
    </div>
  </section>`;
}

function renderCta(data, lang) {
  const t = GROUP[lang];
  const href = data.ctaHref || "kontakt.html";
  return `<section class="cta">
    <div class="container">
      <h2>${esc(data.ctaTitle || t.ctaTitle)}</h2>
      <p>${esc(data.ctaText || t.ctaText)}</p>
      <div class="actions" style="justify-content:center">
        <a href="${esc(href)}" class="btn btn-light btn-lg">${esc(data.ctaButton || t.ctaButton)} <span class="arw">→</span></a>
      </div>
    </div>
  </section>`;
}

function renderServiceQuestions(file, lang) {
  const questions = serviceQuestions[file];
  if (!questions) return "";
  const en = lang === "en";
  const related = {
    "kalkulation.html": [group.website("step2calc", lang), en ? "Explore the software under development at step2calc" : "Kalkulationssoftware in Entwicklung bei step2calc"],
    "cnc-fraesen.html": ["weitere-verfahren.html#eloxieren", en ? "Anodising after milling" : "Eloxieren nach dem Fräsen"],
    "zerspanung.html": ["kalkulation.html", en ? "Prepare your STEP model and drawing" : "STEP-Modell und Zeichnung vorbereiten"],
    "weitere-verfahren.html": [group.website("step2elox", lang), en ? "Aluminium anodising at step2elox" : "Eloxieren von Aluminium bei step2elox"]
  }[file];
  return `<section class="section" aria-labelledby="questions-heading">
    <div class="container">
      <h2 id="questions-heading">${en ? "Technical questions" : "Technische Fragen"}</h2>
      <div class="growth-card-grid grid-2">
        ${questions.map(([id, deQuestion, deAnswer, enQuestion, enAnswer]) => `<div id="${esc(id)}" class="card"><h3>${esc(en ? enQuestion : deQuestion)}</h3><p>${esc(en ? enAnswer : deAnswer)}</p></div>`).join("\n        ")}
      </div>
      <div class="actions">
        ${related?.[0] ? `<a class="text-link" href="${esc(related[0])}">${esc(related[1])}</a>` : ""}
        <a class="btn btn-secondary" href="maschinenpark/">${en ? "See the machine park" : "Maschinenpark ansehen"}</a>
        <a class="text-link" href="leistungen/">${en ? "Related machining services" : "Verwandte Leistungen"}</a>
      </div>
    </div>
  </section>`;
}

function renderTerms(page, lang) {
  const breadcrumb = renderBreadcrumb(page, { title: terms.label(lang) }, lang);
  const content = terms.render(lang, { pageHref: page.file, assetBase: relPrefix(lang) || "./" });
  return `<div class="container-narrow section-sm">
    <nav class="breadcrumb" aria-label="${lang === "en" ? "Breadcrumb" : "Brotkrumennavigation"}">${breadcrumb}</nav>
    <h1>${esc(page[lang].title)}</h1>
    ${content}
  </div>`;
}

function renderPage(page, lang) {
  const data = page[lang];
  const prefix = relPrefix(lang);
  const contactBody = page.file === "kontakt.html" ? renderContact(lang) : "";
  const body = page.file === "agb.html" ? renderTerms(page, lang) : [
    renderHero(page, data, lang),
    renderProcess(data, lang),
    renderCards(data, lang),
    contactBody,
    renderFeatures(data, lang),
    renderSpecs(data, lang),
    renderProse(data, lang),
    renderServiceQuestions(page.file, lang),
    renderCta(data, lang)
  ].filter(Boolean).join("\n\n");
  return `${renderHead(page, data, lang, prefix)}
<body>
<header id="site-header"></header>

<main>
${body}
</main>

<footer id="site-footer"></footer>
<script defer src="${prefix}js/layout.js"></script>
<script defer src="${prefix}js/effects.js"></script>
</body>
</html>
`;
}

let rootWritten = 0;
let enWritten = 0;
for (const page of pages) {
  if (ROOT_GENERATED.has(page.file)) {
    fs.writeFileSync(pagePath(page.file, "de"), renderPage(page, "de"), "utf8");
    rootWritten++;
  }
  fs.writeFileSync(pagePath(page.file, "en"), renderPage(page, "en"), "utf8");
  enWritten++;
}

require("./generate-home").run();
require("./generate-platform").run();
require("./routes").writeNginxRoutes();
rootWritten++;
enWritten++;

console.log(`Generated ${rootWritten} German pages and ${enWritten} English pages.`);

// Keep the verified machine inventory, machine-park routes, homepage previews
// and inquiry references in sync after the legacy page generator has run.
require("./generate-machine-content.js").run();
