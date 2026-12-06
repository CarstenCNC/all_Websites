const stepSource = {
  label: 'NIST · STEP File Analyzer and Viewer',
  url: 'https://www.nist.gov/services-resources/software/step-file-analyzer-and-viewer'
};
const stepExampleSource = {
  label: 'NIST · CAD models and STEP test files',
  url: 'https://www.nist.gov/ctl/smart-connected-systems-division/smart-connected-manufacturing-systems-group/mbe-pmi-0'
};
const featureSource = {
  label: 'NIST · A Feature-Based Machining System Using STEP',
  url: 'https://www.nist.gov/publications/feature-based-machining-system-using-step'
};
const planningSource = {
  label: 'NIST · A Machining Process Planning Activity Model for System Integration',
  url: 'https://www.nist.gov/publications/machining-process-planning-activity-model-system-integration'
};
const millingSource = {
  label: 'Sandvik Coromant · Milling formulas and definitions',
  url: 'https://www.sandvik.coromant.com/en-gb/knowledge/machining-formulas-definitions/milling-formulas-definitions'
};
const cornersSource = {
  label: 'Sandvik Coromant · Milling closed pockets or angles',
  url: 'https://www.sandvik.coromant.com/en-gb/knowledge/milling/milling-holes-cavities-pockets/closed-pockets-or-angles'
};
const costPlanningSource = {
  label: 'IHK Frankfurt am Main · Kostenplanung',
  url: 'https://www.frankfurt-main.ihk.de/hauptnavigation/gruendung-und-foerderung/existenzgruendung-schritt-fuer-schritt/businessplan/kostenplanung-5248900'
};
const pricingSource = {
  label: 'IHK Darmstadt · Kalkulieren und mit Kennziffern überwachen',
  url: 'https://www.ihk.de/darmstadt/produktmarken/beraten-und-informieren/festigung-wachstum/kaufmaennisches/kalkulation-3795552'
};

function machineRateForm(labels) {
  return `<section class="machine-rate" aria-labelledby="machine-rate-title" hidden>
  <h2 id="machine-rate-title">${labels.title}</h2>
  <p id="machine-rate-description">${labels.description}</p>
  <form id="machine-rate-form" aria-describedby="machine-rate-description">
    <div class="machine-rate-fields">
      <div>
        <label for="machine-rate-cost">${labels.annualCosts}</label>
        <input id="machine-rate-cost" type="number" inputmode="decimal" min="0" step="0.01" value="138000" required>
      </div>
      <div>
        <label for="machine-rate-hours">${labels.annualHours}</label>
        <input id="machine-rate-hours" type="number" inputmode="decimal" min="0.01" step="0.01" value="1500" required>
      </div>
    </div>
    <button class="btn" type="submit">${labels.submit}</button>
    <output id="machine-rate-result" for="machine-rate-cost machine-rate-hours" data-result-label="${labels.result}" data-error-label="${labels.error}" aria-live="polite" aria-atomic="true"></output>
  </form>
</section>`;
}

export const knowledge = [
  {
    id: 'cnc-cost-estimation',
    related: ['machine-hour-rate', 'setup-time', 'geometry-and-cost', 'manufacturing-cost'],
    de: {
      slug: 'wissen/cnc-bauteile-kalkulieren',
      title: 'Wie kalkuliert man CNC-Bauteile?',
      description: 'Vom Zeichnungsstand zur Stückkostenrechnung für CNC-Bauteile. Material, Maschinenzeit, Rüsten und Zusatzleistungen anhand eines Rechenbeispiels.',
      sections: [
        {
          title: 'Mit vollständigen Auftragsdaten beginnen',
          paragraphs: [
            'Erfassen Sie Zeichnungs- und Modellrevision, Werkstoff, Stückzahl, Toleranzen, Oberflächen und geforderte Prüfungen. Aus diesen Angaben leiten Sie Rohteil, Bearbeitungsfolge, Aufspannungen und Zusatzleistungen ab.'
          ]
        },
        {
          title: 'Kosten je Los und je Teil erfassen',
          paragraphs: [
            'Ermitteln Sie zunächst Materialkosten pro Rohteil und Maschinenzeit je Werkstück. Teilen Sie die Zeit in Minuten durch 60 und multiplizieren Sie sie mit dem Maschinenstundensatz. Verteilen Sie einmalige Rüst- und Programmierkosten auf die Losmenge. Prüfen Sie danach Werkzeugverbrauch, Nacharbeit, Prüfung und Fremdleistungen anhand Ihres Kalkulationsschemas.'
          ]
        },
        {
          title: 'Unverbindliche Beispielrechnung für 25 Teile',
          paragraphs: [
            'Eine gefräste Platte benötigt im Beispiel 8 Minuten Maschinenzeit bei 92 € pro Stunde. Das ergibt gerundet 12,27 € je Teil. Für 45 Minuten Rüsten zum gleichen Satz fallen 69 € pro Los an, also 2,76 € je Teil. Mit 8,40 € Material und 1,40 € Entgraten und Prüfen summieren sich die angesetzten Stückkosten gerundet auf 24,83 €.',
            'Die Zahlen sind fiktiv. Gemeinkosten, Gewinn, Versand und Steuern gehören nur dann in diese Summe, wenn das gewählte Kalkulationsschema sie an dieser Stelle erfasst.'
          ]
        }
      ],
      sources: [planningSource, millingSource, pricingSource]
    },
    en: {
      slug: 'knowledge/cnc-cost-estimation',
      title: 'How do you estimate the cost of CNC parts?',
      description: 'Build a CNC part cost estimate from the drawing revision through material, machine time, setup and secondary operations. Includes a worked example.',
      sections: [
        {
          title: 'Start with complete job data',
          paragraphs: [
            'Record the drawing and model revision, material, quantity, tolerances, surface finish and inspection requirements. Use these inputs to plan the stock, operation sequence, setups and secondary operations.'
          ]
        },
        {
          title: 'Calculate batch and unit costs',
          paragraphs: [
            'Estimate the material cost for each blank and the machine time per part. Divide minutes by 60, then multiply by the machine-hour rate. Spread setup and programming costs over the batch. Account for tool consumption, rework, inspection and outsourced operations according to your costing method.'
          ]
        },
        {
          title: 'Illustrative estimate for 25 parts',
          paragraphs: [
            'A milled plate takes 8 minutes of machine time at €92 per hour, or €12.27 per part when rounded. A 45-minute setup at the same rate costs €69 per batch, or €2.76 per part. Adding €8.40 for material and €1.40 for deburring and inspection gives a rounded unit cost of €24.83.',
            'These figures are hypothetical. Include overhead, profit, shipping and taxes at the appropriate stage for your costing method.'
          ]
        }
      ],
      sources: [planningSource, millingSource, pricingSource]
    }
  },
  {
    id: 'step-file-content',
    related: ['feature-recognition-guide', 'digital-production-planning', 'step-files'],
    de: {
      slug: 'wissen/was-steht-in-einer-step-datei',
      title: 'Welche Informationen enthält eine STEP-Datei?',
      description: 'Erfahren Sie, welche Geometrie, Baugruppen und Fertigungsinformationen eine STEP-Datei enthalten kann und was vor der Kalkulation zu prüfen ist.',
      sections: [
        {
          title: 'Geometrie und Produktstruktur',
          paragraphs: [
            'STEP ist eine Normenfamilie für den Austausch von Produktmodelldaten. Dateien mit der Endung .step oder .stp können Einzelteile oder Baugruppen sowie geometrische Flächen, Kanten und Volumenkörper beschreiben. Der Inhalt hängt vom Anwendungsprotokoll und den Einstellungen beim CAD-Export ab.'
          ]
        },
        {
          title: 'Maße und Toleranzen im Modell',
          paragraphs: [
            'Exporte nach AP242 können Produkt- und Fertigungsinformationen (PMI) enthalten. Dazu gehören beispielsweise Maße und geometrische Toleranzen. Grafische PMI erscheinen als Anmerkungen im Modell. Semantische PMI können von geeigneten Programmen als strukturierte Angaben verarbeitet werden.'
          ]
        },
        {
          title: 'Beispiel für die Kalkulationsprüfung',
          paragraphs: [
            'Bei einer Platte mit einer zylindrischen Öffnung lässt sich der geometrische Durchmesser aus dem Modell ermitteln. Eine Toleranzklasse wie H7 ergibt sich aus der zugehörigen PMI, Zeichnung oder Spezifikation. Prüfen Sie die Übereinstimmung von Revision, Einheiten und ergänzenden Unterlagen, bevor Sie die Bearbeitung kalkulieren. NIST stellt STEP-Testdateien mit und ohne PMI zur Ansicht bereit.'
          ]
        }
      ],
      sources: [stepSource, stepExampleSource]
    },
    en: {
      slug: 'knowledge/what-is-in-a-step-file',
      title: 'What information does a STEP file contain?',
      description: 'Learn what geometry, assemblies and manufacturing information a STEP file can contain and which details to check before estimating costs.',
      sections: [
        {
          title: 'Geometry and product structure',
          paragraphs: [
            'STEP is a family of standards for exchanging product model data. Files with the .step or .stp extension can describe parts or assemblies, including surfaces, edges and solid bodies. The content depends on the application protocol and CAD export settings.'
          ]
        },
        {
          title: 'Dimensions and tolerances in the model',
          paragraphs: [
            'AP242 exports can include product and manufacturing information (PMI) such as dimensions and geometric tolerances. Graphical PMI appears as model annotations. Compatible software can also process semantic PMI as structured data.'
          ]
        },
        {
          title: 'An example from estimating',
          paragraphs: [
            'For a plate with a cylindrical opening, the geometric diameter can be measured from the model. A tolerance class such as H7 comes from the associated PMI, drawing or specification. Confirm that the revision, units and supporting documents agree before estimating the operation. NIST provides both geometry-only STEP test files and examples with PMI.'
          ]
        }
      ],
      sources: [stepSource, stepExampleSource]
    }
  },
  {
    id: 'feature-recognition-guide',
    related: ['step-file-content', 'geometry-and-cost', 'feature-recognition', 'model-analysis'],
    de: {
      slug: 'wissen/wie-feature-erkennung-funktioniert',
      title: 'Wie funktioniert automatische Feature-Erkennung?',
      description: 'Wie CNC-Fertigungsmerkmale aus der Geometrie eines 3D-Modells abgeleitet werden und wo Kalkulation und Arbeitsvorbereitung nachprüfen müssen.',
      sections: [
        {
          title: 'Von Modellflächen zu Fertigungsmerkmalen',
          paragraphs: [
            'Bei geometrischer Feature-Erkennung untersucht ein Programm Flächen und deren Nachbarschaften. Zusammenhängende Flächen können ein Fertigungsmerkmal beschreiben, etwa eine Bohrung, Tasche oder Nut. Für die Abgrenzung sind Form, Ausrichtung, Öffnungen und angrenzende Flächen maßgeblich.'
          ]
        },
        {
          title: 'Beispiel mit einer Bohrung und einer Tasche',
          paragraphs: [
            'In einer Beispielplatte kann eine innenliegende Zylinderfläche mit zwei Öffnungen auf eine Durchgangsbohrung hinweisen. Ein ebener Boden mit seitlichen Wänden kann eine Tasche bilden. Sich schneidende Merkmale oder auf mehrere Modellflächen aufgeteilte Wände können die Zuordnung erschweren.'
          ]
        },
        {
          title: 'Die Fertigungseinschätzung ergänzen',
          paragraphs: [
            'Ein erkanntes Merkmal liefert Anhaltspunkte für Bearbeitungsrichtungen und Aufwandsabschätzung. Prüfen Sie Werkzeug- und Halterzugang, Spannung, Toleranzen und Material anhand der vorgesehenen Maschine und der Auftragsunterlagen.'
          ]
        }
      ],
      sources: [featureSource, planningSource]
    },
    en: {
      slug: 'knowledge/how-feature-recognition-works',
      title: 'How does automated feature recognition work?',
      description: 'Understand how machining features are inferred from 3D geometry and which details estimators and production planners still need to review.',
      sections: [
        {
          title: 'From model faces to machining features',
          paragraphs: [
            'Geometric feature recognition examines part faces and their adjacency. Connected faces can describe a machining feature such as a hole, pocket or slot. Shape, orientation, openings and neighboring faces help classify each feature.'
          ]
        },
        {
          title: 'A plate with a hole and a pocket',
          paragraphs: [
            'In an example plate, an internal cylindrical face with two openings can indicate a through hole. A flat floor surrounded by side walls can form a pocket. Intersecting features or walls split into several faces can make classification harder.'
          ]
        },
        {
          title: 'Add the manufacturing assessment',
          paragraphs: [
            'Recognized features provide a starting point for estimating machining directions and effort. Review tool and holder access, workholding, tolerances and material against the selected machine and job documents.'
          ]
        }
      ],
      sources: [featureSource, planningSource]
    }
  },
  {
    id: 'machine-hour-rate',
    related: ['cnc-cost-estimation', 'setup-time', 'manual-estimation-errors'],
    de: {
      slug: 'wissen/maschinenstundensatz-berechnen',
      title: 'Wie berechnet man einen Maschinenstundensatz?',
      description: 'Berechnen Sie den Maschinenstundensatz aus Jahreskosten und verrechenbaren Maschinenstunden. Mit Rechenbeispiel und Rechner.',
      sections: [
        {
          title: 'Bezugsgröße und Kostengrenzen festlegen',
          paragraphs: [
            'Teilen Sie die einer Maschine zugeordneten jährlichen Kosten durch die planbaren verrechenbaren Maschinenstunden pro Jahr. Legen Sie vorher fest, welche Stunden Ihr Betrieb als verrechenbar behandelt. Planen Sie Wartung, Stillstand und Auslastung ein und verwenden Sie dieselbe Zeitbasis in der Auftragskalkulation.'
          ]
        },
        {
          title: 'Jahreskosten zusammenstellen',
          paragraphs: [
            'Je nach Betrieb zählen Abschreibung oder Leasing, Instandhaltung, Raum, Versorgung und Maschinenenergie zum Satz. Dokumentieren Sie, ob Bedienpersonal, Verbrauchsmittel und Werkzeugkosten im Satz enthalten sind oder als eigene Positionen angesetzt werden. Jede Position sollte genau einmal eingehen.'
          ]
        },
        {
          title: 'Unverbindliches Beispiel zur Auslastung',
          paragraphs: [
            '138.000 € zugeordnete Jahreskosten geteilt durch 1.500 verrechenbare Stunden ergeben 92,00 € pro Stunde. Bei gleichen Jahreskosten und 1.300 Stunden ergibt sich gerundet ein Satz von 106,15 € pro Stunde. Die Werte veranschaulichen die Rechnung mit angenommenen Eingaben.'
          ]
        }
      ],
      sources: [costPlanningSource],
      calculatorMarkup: machineRateForm({
        title: 'Maschinenstundensatz berechnen',
        description: 'Der Rechner teilt die Jahreskosten durch die verrechenbaren Jahresstunden. Die Vorgabewerte sind unverbindliche Beispiele. Die Rechnung erfolgt im Browser.',
        annualCosts: 'Zugeordnete Jahreskosten in Euro',
        annualHours: 'Verrechenbare Maschinenstunden pro Jahr',
        submit: 'Stundensatz berechnen',
        result: 'Maschinenstundensatz',
        error: 'Der Stundensatz liegt außerhalb des darstellbaren Zahlenbereichs.'
      })
    },
    en: {
      slug: 'knowledge/calculate-machine-hour-rate',
      title: 'How do you calculate a machine-hour rate?',
      description: 'Calculate a machine-hour rate from annual costs and chargeable annual machine hours. Includes a worked example and a calculator.',
      sections: [
        {
          title: 'Define the time and cost basis',
          paragraphs: [
            'Divide the annual costs allocated to a machine by its planned chargeable hours per year. Decide which hours your shop can charge to jobs. Factor in maintenance, downtime and expected utilization, then use the same time basis in job estimates.'
          ]
        },
        {
          title: 'Add up annual costs',
          paragraphs: [
            'Depending on the shop, the rate may include depreciation or lease costs, maintenance, floor space, utilities and machine energy. Document whether operator time, consumables and tooling are included in the rate or listed separately. Count each cost once.'
          ]
        },
        {
          title: 'Illustrative utilization calculation',
          paragraphs: [
            '€138,000 in allocated annual costs divided by 1,500 chargeable hours gives €92.00 per hour. With the same costs and 1,300 hours, the rounded rate is €106.15 per hour. These assumed inputs illustrate the calculation.'
          ]
        }
      ],
      sources: [costPlanningSource],
      calculatorMarkup: machineRateForm({
        title: 'Machine-hour rate calculator',
        description: 'The calculator divides annual costs by chargeable annual machine hours. The defaults are illustrative. The calculation runs in your browser.',
        annualCosts: 'Allocated annual costs in euros',
        annualHours: 'Chargeable machine hours per year',
        submit: 'Calculate hourly rate',
        result: 'Machine-hour rate',
        error: 'The hourly rate is outside the supported numeric range.'
      })
    }
  },
  {
    id: 'setup-time',
    related: ['machine-hour-rate', 'cnc-cost-estimation', 'production-planning'],
    de: {
      slug: 'wissen/ruestzeiten-kalkulieren',
      title: 'Welche Rolle spielen Rüstzeiten in der CNC-Kalkulation?',
      description: 'Rechnen Sie Rüstkosten je Los und je Teil und erfassen Sie wiederkehrende Spannvorgänge sowie Erstteilprüfung nach ihrer tatsächlichen Häufigkeit.',
      sections: [
        {
          title: 'Rüstvorgänge und Stückzeit zeitlich trennen',
          paragraphs: [
            'Zum Rüsten können das Bereitstellen und Einrichten von Spannmitteln, Werkzeugen und dem Nullpunkt sowie das Einfahren des ersten Teils gehören. Ordnen Sie die Tätigkeiten dem Auftrag, dem Los oder dem einzelnen Werkstück zu, je nachdem, wie oft sie anfallen. Erfassen Sie Erstteilprüfung und Programmieraufwand nach Ihrem betrieblichen Kostenmodell.'
          ]
        },
        {
          title: 'Unverbindliches Beispiel für die Losgröße',
          paragraphs: [
            'Bei 45 Minuten Rüstzeit und einem angenommenen Satz von 92 € pro Stunde kostet ein Rüstvorgang 69 €. Bei fünf Teilen sind das 13,80 € pro Teil, bei 25 Teilen 2,76 €. Das gilt, wenn für das jeweilige Los einmal gerüstet wird und der Aufwand gleich bleibt.'
          ]
        },
        {
          title: 'Wiederkehrende Spannwechsel berücksichtigen',
          paragraphs: [
            'Muss das Bedienpersonal jedes Werkstück für die Rückseitenbearbeitung umspannen, fällt diese Handhabung pro Teil an. Das erstmalige Einrichten der zweiten Vorrichtung kann separat pro Los anfallen. Schreiben Sie beide Häufigkeiten auf, bevor Sie Stückkosten für größere Mengen ableiten.'
          ]
        }
      ],
      sources: [planningSource]
    },
    en: {
      slug: 'knowledge/estimate-setup-time',
      title: 'How does setup time affect CNC cost estimates?',
      description: 'Calculate setup costs per batch and per part, accounting for repeat workholding changes and first-part inspection at the frequency they occur.',
      sections: [
        {
          title: 'Separate setup from per-part time',
          paragraphs: [
            'Setup can include preparing and installing fixtures, loading tools, setting the work coordinate origin and proving the first part. Assign tasks to the job, batch or individual part depending on how often they occur. Account for first-part inspection and programming according to your shop’s costing method.'
          ]
        },
        {
          title: 'Illustrative batch size calculation',
          paragraphs: [
            'At an assumed rate of €92 per hour, a 45-minute setup costs €69. That is €13.80 per part for five parts and €2.76 per part for 25. This assumes one setup for each batch at the same cost.'
          ]
        },
        {
          title: 'Account for repeat workholding changes',
          paragraphs: [
            'If operators reposition every workpiece to machine the back side, that handling recurs for each part. Setting up the second fixture may be a separate batch-level task. Record both frequencies before estimating costs at larger quantities.'
          ]
        }
      ],
      sources: [planningSource]
    }
  },
  {
    id: 'geometry-and-cost',
    related: ['feature-recognition-guide', 'cnc-cost-estimation', 'manufacturing-cost'],
    de: {
      slug: 'wissen/bauteilgeometrie-und-fertigungspreis',
      title: 'Wie beeinflusst die Bauteilgeometrie den Fertigungspreis?',
      description: 'Innenradien, tiefe Taschen und Bearbeitungsrichtungen beeinflussen Werkzeugwahl, Aufspannung und Maschinenzeit beim CNC-Fräsen.',
      sections: [
        {
          title: 'Innenradien und Zugänglichkeit prüfen',
          paragraphs: [
            'Kleine Innenradien begrenzen den für die Kontur verfügbaren Fräserdurchmesser. Tiefe Taschen können eine größere Werkzeugauskragung erfordern, wodurch die Schwingungsneigung zunimmt. Die Auswirkung auf die Laufzeit hängt unter anderem von Werkstoff, Werkzeug, Eingriff und Bearbeitungsstrategie ab.'
          ]
        },
        {
          title: 'Beispiel mit zwei Taschenvarianten',
          paragraphs: [
            'Eine Tasche mit einem Innenradius von 2 mm kann im Eckbereich einen zusätzlichen Bearbeitungsschritt mit einem kleinen Fräser erfordern. Erlaubt die Konstruktion einen größeren Radius, kann der Betrieb prüfen, ob sich die Ecke mit demselben Werkzeug wie der übrige Taschenbereich bearbeiten lässt. Die Zeitersparnis hängt von der konkreten Werkzeugbahn ab.'
          ]
        },
        {
          title: 'Bearbeitungsrichtungen und Rohteil zusammen betrachten',
          paragraphs: [
            'Seitliche Bohrungen oder Unterseitenmerkmale können eine zusätzliche Orientierung oder Aufspannung erfordern. Das Verhältnis von Rohteil zu Fertigteil beeinflusst außerdem Materialbedarf und Zerspanungsvolumen. Berücksichtigen Sie Spannzugaben, handelsübliche Rohteilabmessungen und die vorgesehene Maschine.'
          ]
        }
      ],
      sources: [cornersSource, planningSource]
    },
    en: {
      slug: 'knowledge/part-geometry-and-machining-cost',
      title: 'How does part geometry affect machining cost?',
      description: 'Learn how internal radii, deep pockets and machining directions influence tool selection, workholding and machine time in CNC milling.',
      sections: [
        {
          title: 'Check internal radii and access',
          paragraphs: [
            'Small internal radii limit the cutter diameter available to finish the contour. Deep pockets can require greater tool overhang and increase the tendency to vibrate. The effect on cycle time depends on factors such as material, tool, cutting engagement and machining strategy.'
          ]
        },
        {
          title: 'A comparison of two pockets',
          paragraphs: [
            'A pocket with a 2 mm internal radius may require an extra pass with a small cutter to finish the corners. If the design permits a larger radius, the shop can assess whether the existing pocket tool can also finish the corners. Any time saving depends on the actual toolpath.'
          ]
        },
        {
          title: 'Consider machining directions and raw stock together',
          paragraphs: [
            'Side holes and underside features can require another orientation or setup. The relationship between the raw stock and finished part also affects material requirements and removal volume. Allow for workholding stock, commercially available blank sizes and the selected machine.'
          ]
        }
      ],
      sources: [cornersSource, planningSource]
    }
  },
  {
    id: 'standardize-cnc-quotes',
    related: ['manual-estimation-errors', 'automated-estimation-benefits', 'quoting'],
    de: {
      slug: 'wissen/cnc-angebote-standardisieren',
      title: 'Wie lassen sich CNC-Angebote standardisieren?',
      description: 'Standardisieren Sie CNC-Angebote mit einheitlichen Eingaben, versionierten Annahmen, nachvollziehbaren Kostenpositionen und einer fachlichen Freigabe.',
      sections: [
        {
          title: 'Verbindliche Auftragsdaten festlegen',
          paragraphs: [
            'Legen Sie für jede Anfrage Bauteilrevision, Werkstoff, Losgröße, Anforderungen an Toleranz und Oberfläche, Prüfaufwand und zugesicherte Zusatzleistungen fest. Ein einheitliches Schema erleichtert den Vergleich zwischen Anfragen und schafft einen Ausgangspunkt für Rückfragen.'
          ]
        },
        {
          title: 'Annahmen mitführen und Änderungen freigeben',
          paragraphs: [
            'Speichern Sie die Version des verwendeten Maschinenstundensatzes, die angenommene Rüst- und Stückzeit sowie die Herkunft wesentlicher Material- und Fremdleistungspreise. Halten Sie Abweichungen für Sonderteile direkt bei der jeweiligen Position fest.'
          ]
        },
        {
          title: 'Beispiel mit mehreren Mengenstaffeln',
          paragraphs: [
            'Bei einer Anfrage über 10, 25 und 100 Teile beginnt jede Staffel mit derselben freigegebenen Modellrevision. Rüstkosten, Beschaffungskonditionen und gegebenenfalls zusätzliche Lose werden für jede Menge angepasst. Nach der technischen Prüfung ergänzt der Vertrieb Lieferumfang, Termin, Gültigkeit und Preisfreigabe.'
          ]
        }
      ]
    },
    en: {
      slug: 'knowledge/standardize-cnc-quotes',
      title: 'How can you standardize CNC quotes?',
      description: 'Build a consistent CNC quoting process with common inputs, versioned assumptions, traceable cost items and technical review.',
      sections: [
        {
          title: 'Define the job data you need',
          paragraphs: [
            'Record the part revision, material, batch size, tolerance and finish requirements, inspection effort and any agreed secondary operations. A common template makes enquiries easier to compare and gives estimators a clear place to flag missing details.'
          ]
        },
        {
          title: 'Record assumptions and approve changes',
          paragraphs: [
            'Store the machine-rate version, estimated setup and cycle times, and the source of major material and outsourcing costs. Record exceptions for special parts against the relevant line item.'
          ]
        },
        {
          title: 'An example with three quantity breaks',
          paragraphs: [
            'For an enquiry with quantities of 10, 25 and 100, start each estimate from the same approved part revision. Adjust the setup, purchasing terms and any additional production batches for each quantity. After technical review, sales adds the supply scope, lead time, validity and approved price.'
          ]
        }
      ]
    }
  },
  {
    id: 'automated-estimation-benefits',
    related: ['standardize-cnc-quotes', 'cnc-cost-estimation', 'workflow'],
    de: {
      slug: 'wissen/vorteile-automatisierter-bauteilkalkulation',
      title: 'Was bringt automatisierte Bauteilkalkulation?',
      description: 'Welche Arbeitsschritte sich bei CNC-Vorkalkulationen vereinheitlichen lassen und wie ein Fertigungsbetrieb die Wirkung nachvollziehbar bewertet.',
      sections: [
        {
          title: 'Wiederkehrende Arbeitsschritte vereinheitlichen',
          paragraphs: [
            'Eine automatisierte Vorkalkulation kann Modellinformationen strukturiert übernehmen und freigegebene Kalkulationsregeln wiederholt anwenden. Dadurch lassen sich Angebote anhand derselben Eingaben vergleichen und Änderungen an Annahmen gezielter verfolgen.'
          ]
        },
        {
          title: 'Zeit für fachliche Entscheidungen einplanen',
          paragraphs: [
            'Nutzen Sie die technische Prüfung für Entscheidungen mit Einfluss auf Fertigbarkeit und Preis, etwa beim Werkzeugzugang, bei schwer bearbeitbaren Werkstoffen oder bei engen Toleranzen. Halten Sie fest, welche Angaben aus dem Modell stammen und welche der Betrieb zur Kalkulation ergänzt.'
          ]
        },
        {
          title: 'Ein Pilotprojekt auswerten',
          paragraphs: [
            'Wählen Sie wiederkehrende Teilefamilien und einige Sonderfälle. Messen Sie die Zeit von der vollständigen Anfrage bis zur geprüften Kalkulation und vergleichen Sie bei gefertigten Teilen die geschätzten mit den erfassten Zeiten. Bewerten Sie Abweichungen getrennt nach Rüsten, Laufzeit und Zusatzleistungen.'
          ]
        }
      ]
    },
    en: {
      slug: 'knowledge/benefits-of-automated-part-estimation',
      title: 'What are the benefits of automated part costing?',
      description: 'See which CNC estimating tasks can be made consistent and how to measure the impact on quoting time and estimate accuracy.',
      sections: [
        {
          title: 'Make repeatable tasks consistent',
          paragraphs: [
            'Automated preliminary estimates can capture structured model information and apply approved costing rules consistently. This makes estimates easier to compare using the same inputs and helps teams trace changes in assumptions.'
          ]
        },
        {
          title: 'Make time for technical decisions',
          paragraphs: [
            'Use technical review to resolve factors that affect manufacturability and cost, such as tool access, difficult materials and tight tolerances. Record which details came from the model and which the shop added during estimating.'
          ]
        },
        {
          title: 'Measure a pilot project',
          paragraphs: [
            'Select recurring part families and several unusual cases. Measure the time from complete enquiry to reviewed estimate, then compare estimated and recorded times for manufactured parts. Review deviations separately for setup, cycle time and secondary operations.'
          ]
        }
      ]
    }
  },
  {
    id: 'manual-estimation-errors',
    related: ['machine-hour-rate', 'setup-time', 'standardize-cnc-quotes'],
    de: {
      slug: 'wissen/fehler-bei-manueller-cnc-kalkulation',
      title: 'Welche Fehler entstehen bei manueller CNC-Kalkulation?',
      description: 'Typische Fehlerquellen in CNC-Kalkulationen sind abweichende Revisionen, falsche Einheiten, veraltete Sätze und fehlende Nebenzeiten.',
      sections: [
        {
          title: 'Revision, Einheiten und Mengen abgleichen',
          paragraphs: [
            'Prüfen Sie, ob Modell, Zeichnung und Anfrage denselben Revisionsstand haben. Kontrollieren Sie die Einheiten für Abmessungen, Zeiten und Preise und gleichen Sie Stückzahl und Losgröße ab. Dokumentieren Sie Annahmen zu widersprüchlichen Angaben, sobald diese geklärt sind.'
          ]
        },
        {
          title: 'Beispiel für einen Zeitumrechnungsfehler',
          paragraphs: [
            'Eine Bearbeitungszeit von 18 Minuten entspricht 0,30 Stunden. Bei 92 € pro Stunde ergibt das 27,60 €. Wer 18 Minuten mit 0,18 Stunden ansetzt, erhält 16,56 € und unterschätzt die Maschinenkosten in diesem Beispiel um 11,04 €.'
          ]
        },
        {
          title: 'Nebenzeiten und Quellen prüfen',
          paragraphs: [
            'Vergleichen Sie die verwendete Maschinenrate mit der freigegebenen Version. Prüfen Sie vor der Angebotsfreigabe, ob Werkzeugwechsel, Werkstückhandhabung, Entgraten, Prüfung und beauftragte Fremdleistungen gemäß Kalkulationsschema berücksichtigt sind.'
          ]
        }
      ]
    },
    en: {
      slug: 'knowledge/manual-cnc-estimating-errors',
      title: 'What can go wrong in manual CNC estimating?',
      description: 'Common CNC estimating errors include mismatched revisions, incorrect units, outdated machine rates and missing non-cutting time.',
      sections: [
        {
          title: 'Check revisions, units and quantities',
          paragraphs: [
            'Verify that the model, drawing and enquiry use the same revision. Check the units for dimensions, time and prices, then reconcile the order quantity and batch size. Record how any conflicting requirements were resolved.'
          ]
        },
        {
          title: 'A time conversion example',
          paragraphs: [
            'A machining time of 18 minutes is 0.30 hours. At €92 an hour, that costs €27.60. Entering 0.18 hours gives €16.56 and underestimates the machine cost by €11.04 in this example.'
          ]
        },
        {
          title: 'Review non-cutting time and cost sources',
          paragraphs: [
            'Check that you have the approved machine rate. Before releasing the quote, verify that tool changes, part handling, deburring, inspection and outsourced services are accounted for in line with your costing method.'
          ]
        }
      ]
    }
  },
  {
    id: 'digital-production-planning',
    related: ['step-file-content', 'standardize-cnc-quotes', 'production-planning'],
    de: {
      slug: 'wissen/arbeitsvorbereitung-digitalisieren',
      title: 'Wie digitalisiert man die Arbeitsvorbereitung?',
      description: 'Strukturieren Sie den Übergang von CAD und Kalkulation zu Arbeitsplan, Ressourcenbedarf, Freigabe und Rückmeldung aus der CNC-Fertigung.',
      sections: [
        {
          title: 'Eine freigegebene Datenbasis schaffen',
          paragraphs: [
            'Verknüpfen Sie CAD-Modell, Zeichnung, Material und Kundenanforderungen über Teilenummer und Revision. Legen Sie fest, wer Eingaben klärt und wer den Arbeitsplan freigibt. Übernehmen Sie aus der Kalkulation nur bestätigte Fertigungsannahmen für die weitere Planung.'
          ]
        },
        {
          title: 'Den Arbeitsplan nachvollziehbar aufbauen',
          paragraphs: [
            'Erfassen Sie Rohteil, Arbeitsgänge, Spannlage, Maschine, Werkzeuge, Prüfanforderungen sowie Rüst- und Stückzeiten. Referenzieren Sie geprüfte Dokumente und kennzeichnen Sie Änderungen mit einer neuen Revision, damit Fertigung und Qualitätssicherung den freigegebenen Stand anwenden.'
          ]
        },
        {
          title: 'Beispiel mit einer Revisionsänderung',
          paragraphs: [
            'Wird eine Bohrung in der nächsten Bauteilrevision zur Passbohrung, prüft die Arbeitsvorbereitung ergänzende Bearbeitung und Messmittel. Sie aktualisiert die betroffenen Arbeitsgänge und die Zeitannahmen. Rückgemeldete Rüst- und Stückzeiten helfen bei künftigen Kalkulationen vergleichbarer Teile.'
          ]
        }
      ],
      sources: [planningSource]
    },
    en: {
      slug: 'knowledge/digitize-production-planning',
      title: 'How do you digitize CNC production planning?',
      description: 'Structure the handover from CAD and estimating to process routing, resource planning, release and feedback from the CNC shop floor.',
      sections: [
        {
          title: 'Establish a controlled set of inputs',
          paragraphs: [
            'Link the CAD model, drawing, material and customer requirements by part number and revision. Assign responsibility for resolving input questions and releasing the routing. Carry confirmed manufacturing assumptions from the estimate into detailed planning.'
          ]
        },
        {
          title: 'Document the process routing',
          paragraphs: [
            'Record the blank, operations, setup orientation, machine, tools, inspection requirements, setup time and cycle time. Reference reviewed documents and assign a new revision to changes so production and quality teams can work from the released instructions.'
          ]
        },
        {
          title: 'An example of a revision change',
          paragraphs: [
            'If the next part revision specifies a controlled fit for an existing hole, production planning reviews any additional machining and gauging. The team updates the affected operations and time estimates. Recorded setup and cycle times inform estimates for comparable jobs.'
          ]
        }
      ],
      sources: [planningSource]
    }
  }
].map(({ id, de, en, related }) => ({
  id,
  group: 'knowledge',
  type: 'Article',
  de: { ...de, related },
  en: { ...en, related }
}));
