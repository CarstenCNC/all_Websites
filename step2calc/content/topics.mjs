const page = (slug, title, description, sections, related) => ({ slug, title, description, sections, related });
const section = (title, ...paragraphs) => ({ title, paragraphs });
const isoStep = [{ label: 'ISO 10303-21 · STEP', url: 'https://www.iso.org/standard/63141.html' }];

export const topics = [
  {
    id: 'software', group: 'product', type: 'WebPage',
    de: page('software', 'CNC-Kalkulationssoftware', 'step2calc unterstützt die Kalkulation von CNC-Bauteilen anhand von STEP-Modellen. Erfahren Sie, welche Informationen eine belastbare Schätzung braucht.', [
      section('Das Modell als Ausgangspunkt', 'step2calc unterstützt die Kalkulation von CNC-Bauteilen aus STEP-Modellen. Der geprüfte Release Candidate importiert STEP-Modelle, wertet ihre Geometrie aus und leitet daraus Merkmale für die Kalkulation ab.'),
      section('Vom Bauteil zum Kalkulationsvorschlag', 'Stückzahl, Materialkosten, Maschinenstundensatz und Rüstaufwand fließen in den Vorschlag ein. Die kalkulierende Person prüft das Ergebnis und bewertet zusätzliche Aufwände, etwa für Toleranzen, Prüfung und Oberflächen.'),
      section('Produktstand', 'Der Ablauf ist im getesteten Entwicklungsstand als Release Candidate nachgewiesen. Die Funktionsübersicht beschreibt den geprüften Umfang. Die Freigabe zur produktiven Kundennutzung ist offen.'),
    ]),
    en: page('software', 'CNC cost estimation software', 'step2calc supports CNC part cost estimation from STEP models. See which inputs make a manufacturing estimate traceable.', [
      section('Start with the model', 'step2calc supports CNC part cost estimation from STEP models. The tested release candidate imports STEP models, evaluates their geometry and derives features that inform the estimate.'),
      section('Review the proposed estimate', 'Quantity, material rates, the machine hourly rate and setup effort feed into the proposal. The estimator reviews the result and considers additional work, including tolerances, inspection and finishes.'),
      section('Product status', 'The workflow was verified on a release candidate. See the feature overview for the tested scope. Approval for production use by customers is pending.'),
    ]),
  },
  {
    id: 'features', group: 'product', type: 'WebPage',
    de: page('funktionen', 'Funktionsübersicht', 'Geprüfter Funktionsumfang von step2calc im Release Candidate. STEP-Import, 3D-Ansicht, Merkmalserkennung und prüfbare Kalkulationsvorschläge.', [
      section('STEP-Import und 3D-Ansicht', 'Importieren Sie Bauteilmodelle mit den Dateiendungen .step oder .stp. Die 3D-Ansicht dient zur Kontrolle des Modells. Die Auswertung ermittelt Außenabmessungen, Volumen und Zusammenhänge zwischen Flächen und Kanten.'),
      section('Automatische Merkmalserkennung', 'step2calc erkennt unterstützte Durchgangs- und Sackbohrungen. Bei Taschen, Nuten und Stufen hängt die Erkennung von der Modellgeometrie ab. Prüfen Sie die Merkmalsliste am Modell und gleichen Sie sie mit der Zeichnung ab.'),
      section('Prüfbarer Kalkulationsvorschlag', 'Der geprüfte Ablauf bezieht Stückzahl, Maschinenstundensatz, Materialkosten und Rüstaufwand in die Kalkulation ein. Für geprüfte Mengenänderungen berechnet step2calc den Vorschlag neu. Sie prüfen den Vorschlag vor der Übernahme in die Angebotskalkulation.'),
      section('Freigabestand', 'Der beschriebene Ablauf ist lokal im Release Candidate nachgewiesen. Der Funktionsumfang einer Kundenversion und deren Freigabe stehen zur Bestätigung aus.'),
    ], ['workflow', 'feature-recognition', 'documentation', 'faq']),
    en: page('features', 'Feature overview', 'Verified scope in the step2calc release candidate. STEP import, 3D view, feature recognition and reviewable cost proposals.', [
      section('STEP import and 3D view', 'Import part models in .step or .stp format. Use the 3D view to inspect the model. The analysis derives overall dimensions, volume and connections between faces and edges.'),
      section('Automatic feature recognition', 'step2calc recognises supported through and blind holes. Pocket, slot and step recognition depends on the model geometry. Review the feature list against the model and the drawing.'),
      section('Reviewable cost proposal', 'The tested workflow uses quantity, the machine hourly rate, material rates and setup effort in the estimate. step2calc recalculates the proposal for tested quantity changes. Review the proposal before accepting it into the quote estimate.'),
      section('Release status', 'The workflow was verified locally on the release candidate. Scope and approval for a customer release are pending confirmation.'),
    ], ['workflow', 'feature-recognition', 'documentation', 'faq']),
  },
  {
    id: 'workflow', group: 'product', type: 'WebPage',
    de: page('automatische-bauteilkalkulation', 'Automatische Bauteilkalkulation', 'So fließen STEP-Geometrie, technische Anforderungen und Betriebsdaten in eine CNC-Kalkulation ein.', [
      section('Modell und Auftrag zuordnen', 'Die Kalkulation beginnt mit Modellrevision, Zeichnung, Werkstoff und Stückzahl. Diese Angaben gehören zusammen, weil bereits ein anderer Materialzustand oder eine zusätzliche Prüfung den Aufwand verändern kann.'),
      section('Geometrie auswerten', 'Im geprüften Release Candidate importiert step2calc das STEP-Modell, analysiert die Form und erkennt unterstützte Fertigungsmerkmale. Die Fachkraft ordnet das Ergebnis in den tatsächlichen Fertigungsablauf ein, einschließlich Aufspannungen, Zugänglichkeit und Prüfmerkmalen.'),
      section('Fertigungsaufwand abschätzen', 'step2calc erstellt einen Kalkulationsvorschlag mit Eingaben wie Stückzahl, Maschinenstundensatz, Materialkosten und Rüstaufwand. Vor der Angebotsfreigabe prüft die zuständige Person den Vorschlag sowie zusätzliche Anforderungen, Termin und kaufmännische Konditionen.'),
    ], ['features', 'manufacturing-cost', 'quoting', 'cnc-cost-estimation', 'automated-estimation-benefits']),
    en: page('automated-part-costing', 'Automated part cost estimation', 'How STEP geometry, technical requirements and shop data contribute to a CNC cost estimate.', [
      section('Link the model and the job', 'Start with the model revision, drawing, material and quantity. A change in the material condition or an additional inspection requirement can affect the work involved.'),
      section('Evaluate the geometry', 'In the tested release candidate, step2calc imports the STEP model, analyses its shape and identifies supported machining features. The estimator assesses the results in the context of actual operations, including setups, access and inspection.'),
      section('Estimate manufacturing effort', 'step2calc proposes an estimate using inputs such as quantity, the machine hourly rate, material rates and setup effort. Before releasing a quote, the responsible person reviews the proposal, additional requirements, lead time and commercial terms.'),
    ], ['features', 'manufacturing-cost', 'quoting', 'cnc-cost-estimation', 'automated-estimation-benefits']),
  },
  {
    id: 'model-analysis', group: 'product', type: 'WebPage',
    de: page('3d-modellanalyse', '3D-Modellanalyse für CNC-Bauteile', 'Welche Informationen aus einem 3D-Modell in eine CNC-Kalkulation einfließen und welche Fertigungsdaten den Kontext ergänzen.', [
      section('Form und Abmessungen erfassen', 'Die 3D-Ansicht im geprüften Release Candidate zeigt das importierte Bauteil. Die Analyse ermittelt die Außenabmessungen, das Volumen und die Zusammenhänge zwischen Flächen und Kanten. Die Werte helfen bei der ersten Einordnung von Werkstückgröße, Materialbedarf und Maschinenkapazität.'),
      section('Das Rohteil ableiten', 'Das umschließende Maß des Fertigteils dient als Ausgangspunkt. Für den Rohteilzuschnitt kommen je nach Verfahren Bearbeitungszugaben, Spannflächen und handelsübliche Abmessungen hinzu. Eine schmale Freiformkontur kann deshalb mehr Material erfordern, als ihr Fertigteilvolumen vermuten lässt.'),
      section('Modell und Fertigung zusammen lesen', 'Ausrichtung, Werkzeugzugang und Spannbarkeit bestimmen, welche Seiten in einer Aufspannung bearbeitet werden können. Zeichnung oder Spezifikation ergänzen Anforderungen wie Passungen, Bezugssysteme und Prüfumfang.'),
    ], ['step-files', 'feature-recognition', 'production-planning', 'geometry-and-cost']),
    en: page('3d-model-analysis', '3D model analysis for CNC parts', 'See which properties of a 3D part model feed into a CNC estimate and which shop inputs give them context.', [
      section('Read shape and dimensions', 'The 3D view in the tested release candidate displays the imported part. Analysis derives its overall dimensions, volume and connections between faces and edges. These values help assess workpiece size, likely stock requirements and suitable machine capacity.'),
      section('Estimate the stock', 'The envelope of the finished part provides a starting point. Depending on the process, stock also needs machining allowance, workholding material and a commercially available size. A slender freeform part can therefore require much more stock than its finished volume suggests.'),
      section('Read the model in the context of machining', 'Orientation, tool access and workholding determine which sides can be machined in a setup. Drawings and specifications add requirements such as fits, datum systems and inspection scope.'),
    ], ['step-files', 'feature-recognition', 'production-planning', 'geometry-and-cost']),
  },
  {
    id: 'step-files', group: 'product', type: 'WebPage',
    de: { ...page('step-dateien', 'STEP-Dateien für die CNC-Kalkulation', 'STEP-Modelle als Geometriegrundlage vorbereiten. Bauteilrevision, Einheiten, Zeichnung und Stückzahl gemeinsam prüfen.', [
      section('Was eine STEP-Datei liefert', 'STEP ist eine Normenfamilie für den Austausch von Produktdaten zwischen unterschiedlichen Systemen. Bei der CNC-Kalkulation steht das 3D-Modell mit Oberflächen, Kanten und Volumenkörpern im Mittelpunkt. Welche Zusatzinformationen mitkommen, hängt vom Export ab.'),
      section('Dateiformate in step2calc', 'Der geprüfte Release Candidate importiert Bauteilmodelle mit den Endungen .step und .stp. Der Inhalt und die Qualität des CAD-Exports beeinflussen, welche Merkmale bei der Geometrieanalyse ausgewertet werden können.'),
      section('Vor der Kalkulation prüfen', 'Klare Dateinamen und Revisionsangaben helfen, Varianten und Positionen richtig zuzuordnen. Öffnen Sie das Modell nach dem Export zur Sichtprüfung. Kontrollieren Sie Einheiten, Vollständigkeit und die Übereinstimmung mit der zugehörigen Zeichnung.'),
      section('Die Anfrage ergänzen', 'Stückzahl, Werkstoff, Toleranzen, Oberfläche und Prüfanforderungen bestimmen den Aufwand mit. Hinterlegen Sie die verbindlichen Angaben in der Anfrage oder Fertigungsspezifikation und kennzeichnen Sie abweichende Revisionen.'),
    ], ['model-analysis', 'integrations', 'data-security', 'step-file-content']), sources: isoStep },
    en: { ...page('step-files', 'STEP files for CNC cost estimation', 'Prepare STEP models for costing by checking the part revision, units, drawing and required quantity together.', [
      section('What a STEP file provides', 'STEP is a family of standards for exchanging product data across systems. In CNC estimating, the central input is the 3D model, including its surfaces, edges and solids. Additional information depends on the export.'),
      section('File formats in step2calc', 'The tested release candidate imports part models with the .step and .stp extensions. The content and quality of the CAD export affect which features can be analysed.'),
      section('Check the model before estimating', 'Clear filenames and revision identifiers help match variants to the right line items. Reopen the exported model to check its units and completeness and compare it with the associated drawing.'),
      section('Complete the enquiry', 'Quantity, material, tolerances, finish and inspection requirements all affect the work involved. Record these specifications in the enquiry or manufacturing documentation and flag any revision discrepancies.'),
    ], ['model-analysis', 'integrations', 'data-security', 'step-file-content']), sources: isoStep },
  },
  {
    id: 'feature-recognition', group: 'product', type: 'WebPage',
    de: page('feature-erkennung', 'Feature-Erkennung in 3D-Modellen', 'Bohrungen, Taschen und Konturen im Kontext der CNC-Kalkulation verstehen. Geometrie, Werkzeugzugang und Fertigungsanforderungen zusammen bewerten.', [
      section('Geometrie in Fertigungsmerkmale übersetzen', 'Eine Feature-Erkennung ordnet zusammengehörige geometrische Elemente einem Merkmal zu. Eine zylindrische Innenfläche kann Teil einer Bohrung sein. Boden- und Seitenflächen können zusammen eine Tasche beschreiben.'),
      section('Erkannte Merkmale in step2calc', 'Der getestete Release Candidate erkennt unterstützte Fälle von Durchgangs- und Sackbohrungen. Taschen, Nuten und Stufen lassen sich bei geeigneter Geometrie erkennen. Prüfen Sie den erkannten Umfang am jeweiligen Bauteil.'),
      section('Warum der Zugang eine Rolle spielt', 'Der Zugriff für ein Werkzeug hängt von der Orientierung zur Öffnung und benachbarten Geometrien ab. Eine tief liegende Tasche mit engen Innenradien kann einen anderen Aufwand verursachen als eine ähnlich große, offene Tasche.'),
      section('Merkmale fachlich prüfen', 'Zeichnung und Arbeitsvorbereitung liefern Angaben, die sich aus der Form allein häufig nicht sicher ableiten lassen. Bei einer Bohrung können zum Beispiel Passung, Oberflächenvorgabe oder Gewindeangabe die Wahl der Operation verändern.'),
    ], ['model-analysis', 'features', 'feature-recognition-guide', 'geometry-and-cost']),
    en: page('feature-recognition', 'Feature recognition in 3D models', 'Understand holes, pockets and profiles in CNC estimating and assess geometry, tool access and manufacturing requirements together.', [
      section('Translate geometry into machining features', 'Feature recognition groups related geometric elements into a feature. An internal cylindrical face can form part of a hole. Floor and side faces can together describe a pocket.'),
      section('Recognised features in step2calc', 'The tested release candidate recognises supported through and blind holes. It can identify pockets, slots and steps on suitable geometry. Check the detected features for each part.'),
      section('Consider tool access', 'A tool’s access depends on its approach to the opening and any neighbouring geometry. A deep pocket with tight internal radii can take different operations from an open pocket of similar size.'),
      section('Verify the feature in context', 'Drawings and production planning provide requirements that are often unclear from shape alone. A fit tolerance, finish specification or thread callout can change the operation needed to machine a hole.'),
    ], ['model-analysis', 'features', 'feature-recognition-guide', 'geometry-and-cost']),
  },
  {
    id: 'manufacturing-cost', group: 'product', type: 'WebPage',
    de: page('fertigungskosten', 'CNC-Fertigungskosten berechnen', 'Material, Rüstzeit, Bearbeitung, Prüfung und Losgröße als Kostentreiber von CNC-Bauteilen einordnen.', [
      section('Kosten auf Bauteil und Los beziehen', 'Material und Bearbeitung fallen in der Regel je Stück an. Rüstaufwand, Programmvorbereitung oder eine Erstmusterprüfung können je Los anfallen. Erfassen Sie, welche Positionen der gewählte Stundensatz bereits enthält, bevor Sie diese zusätzlich ansetzen.'),
      section('Unverbindliches Beispiel zum Mengeneffekt', 'Eine angenommene Rüstzeit von 45 Minuten kostet bei 80 € pro Stunde 60 € pro Los. Bei fünf Teilen sind das 12 € je Teil, bei 20 Teilen 3 € je Teil. Die Rechnung zeigt nur den Rüstanteil und setzt gleichbleibenden Rüstaufwand voraus.'),
      section('Schätzung und Preis ableiten', 'Material, Bearbeitungszeit, Prüfungen und Fremdleistungen ergeben zusammen mit den anteiligen Loskosten die Kalkulationsbasis. Für den Angebotspreis kommen die kaufmännischen Vorgaben des Betriebs hinzu.'),
    ], ['workflow', 'quoting', 'machine-hour-rate', 'setup-time', 'cnc-cost-estimation']),
    en: page('manufacturing-costs', 'Calculate CNC manufacturing costs', 'Break down CNC part costs by material, setup, machining, inspection and lot size.', [
      section('Assign costs to the part and the batch', 'Material and machining are generally incurred per piece. Setup, programme preparation and first-article inspection can apply per batch. Check which items are already included in the hourly rate before adding them as separate costs.'),
      section('Illustrative example of the quantity effect', 'An assumed 45-minute setup at €80 per hour costs €60 per batch. That is €12 per part for five pieces and €3 per part for 20 pieces. The example covers setup only and assumes the same setup effort for both quantities.'),
      section('Build the estimate and the price', 'Material, machining time, inspection, purchased services and allocated batch costs form the estimating basis. The company’s commercial policies then inform the price offered to the customer.'),
    ], ['workflow', 'quoting', 'machine-hour-rate', 'setup-time', 'cnc-cost-estimation']),
  },
  {
    id: 'quoting', group: 'product', type: 'WebPage',
    de: page('angebotskalkulation', 'Digitale CNC-Angebotskalkulation', 'CNC-Kalkulationsdaten so aufbereiten, dass Annahmen, Losgrößen und Freigaben im Angebotsprozess nachvollziehbar bleiben.', [
      section('Mit einem vollständigen Vorgang beginnen', 'Ordnen Sie Modell, Zeichnung, Material, Stückzahl und Anforderungen einer Angebotsposition zu. Ein eindeutiger Revisionsstand hilft, die kalkulierte Ausführung später wiederzufinden.'),
      section('Vorschlag übernehmen und Konditionen prüfen', 'Im lokal geprüften Release Candidate können Kalkulatoren einen geprüften Positionsvorschlag in die Angebotskalkulation übernehmen. Die Angebotsverantwortlichen ergänzen Termin, Gültigkeit, kaufmännische Bedingungen und gegebenenfalls offene Kundenfragen.'),
      section('Änderungen nachvollziehen', 'Bei einer neuen Zeichnungsrevision vergleichen Sie die wirklich geänderten Merkmale und Anforderungen. So können Sie den Aufwand für zusätzliche Bearbeitung oder Prüfung gezielt bewerten und die Preisänderung begründen.'),
    ], ['workflow', 'manufacturing-cost', 'standardize-cnc-quotes', 'manual-estimation-errors']),
    en: page('cnc-quoting', 'Digital CNC quote estimation', 'Prepare CNC estimating data so that assumptions, quantities and approvals remain traceable throughout quoting.', [
      section('Start with a complete enquiry', 'Link the model, drawing, material, quantity and requirements to the quote line. A clear revision identifier makes it possible to retrieve the configuration that was costed.'),
      section('Accept the proposal and review terms', 'In the release candidate verified locally, estimators can review a line item proposal and accept it into the quote estimate. The quote owner adds lead time, validity and commercial conditions and resolves any open questions with the customer.'),
      section('Review changes by revision', 'When a drawing changes, identify which features and requirements have changed. This makes additional machining or inspection easier to assess and helps explain any price revision.'),
    ], ['workflow', 'manufacturing-cost', 'standardize-cnc-quotes', 'manual-estimation-errors']),
  },
  {
    id: 'production-planning', group: 'product', type: 'WebPage',
    de: page('arbeitsvorbereitung', 'CNC-Arbeitsvorbereitung', 'Kalkulationsannahmen, Bauteilrevision und Prüfmerkmale als Ausgangspunkt für die Arbeitsvorbereitung zusammenführen.', [
      section('Informationen aus der Kalkulation übernehmen', 'Die Arbeitsvorbereitung braucht den gültigen Stand von Modell und Zeichnung sowie Angaben zu Material, Rohteil und Losgröße. Die bei der Schätzung angenommenen Aufspannungen und Arbeitsgänge geben einen Einstieg in die Planung.'),
      section('Vorläufige Operationen bewerten', 'Im lokal geprüften Entwicklungsstand verbindet eine vorläufige Operationsplanung die erkannte Geometrie mit hinterlegten Maschinen-, Werkzeug- und Werkstoffdaten. Prüfbeispiele decken Rohteil, Bearbeitungsrichtungen und Materialabtrag ab. Die Eignung für das konkrete Bauteil bewertet die Fachkraft.'),
      section('Arbeitsgänge und Prüfungen festlegen', 'Vor der Fertigungsfreigabe prüft die Arbeitsvorbereitung Spannmittel, Werkzeugzugang, Maschinenverfügbarkeit und die Reihenfolge der Operationen. Die Prüfplanung übernimmt relevante Merkmale aus Zeichnung und Spezifikation.'),
      section('Erfahrungswerte zurückführen', 'Soll- und Ist-Zeiten lassen sich nur sinnvoll vergleichen, wenn beide dieselbe Tätigkeit und Menge beschreiben. Werden beispielsweise Rüsten und Bearbeiten getrennt rückgemeldet, kann die Nachkalkulation Abweichungen gezielter erklären.'),
    ], ['workflow', 'model-analysis', 'digital-production-planning', 'documentation']),
    en: page('production-planning', 'CNC production planning', 'Bring estimating assumptions, the part revision and inspection requirements together for CNC production planning.', [
      section('Carry forward the estimating inputs', 'Production planning needs the valid model and drawing alongside material, stock and lot size. Setups and operations assumed in the estimate give the planner a starting point.'),
      section('Review preliminary operations', 'In the development build verified locally, preliminary operation planning uses the recognised geometry with machine, tooling and material data. Test cases cover stock, machining directions and material removal. The planner assesses whether the proposed operations fit the job.'),
      section('Define operations and inspections', 'Before releasing the job, the planner reviews fixtures, tool access, machine availability and the operation sequence. The inspection plan uses relevant requirements from the drawing and specification.'),
      section('Feed back actual results', 'Estimated and actual times are comparable when they describe the same activity and quantity. Recording setup and machining separately, for example, makes deviations easier to explain during the cost review.'),
    ], ['workflow', 'model-analysis', 'digital-production-planning', 'documentation']),
  },
  {
    id: 'solutions', group: 'solutions', type: 'CollectionPage',
    de: page('loesungen', 'Digitale Kalkulation für die CNC-Fertigung', 'Anwendungsfälle für Zerspanungsbetriebe, Lohnfertiger, Maschinenbau und technischen Einkauf.', [
      section('Zerspanung und Lohnfertigung', 'Bei häufig wechselnden Anfragen hilft ein fester Ablauf, Eingaben für Einzelteile und Kleinserien vollständig zu erfassen. Kalkulatoren prüfen Modell, Anforderungen und Fertigungsannahmen nach denselben Kriterien.'),
      section('Maschinenbau und technischer Einkauf', 'In Entwicklungs- und Beschaffungsprojekten hilft eine dokumentierte Kalkulationsbasis beim Vergleich von Konstruktionsständen, Losgrößen und Angeboten. Entscheidend ist, dass alle beteiligten Stellen dieselben technischen Anforderungen verwenden.'),
    ]),
    en: page('solutions', 'Digital estimating for CNC manufacturing', 'Use cases for CNC machining companies, job shops, machine builders and technical procurement teams.', [
      section('Machining companies and job shops', 'When enquiries change frequently, a consistent process helps estimators capture the required inputs for prototypes and small batches. Each enquiry can be reviewed using the same criteria for the model, specifications and machining assumptions.'),
      section('Machine building and technical procurement', 'Documented estimating inputs support comparisons of design revisions, lot sizes and supplier offers. Meaningful comparisons depend on all parties working from the same technical requirements.'),
    ]),
  },
  {
    id: 'machine-shops', group: 'solutions', type: 'WebPage',
    de: page('cnc-zerspanungsbetriebe', 'Für CNC-Zerspanungsbetriebe und Lohnfertiger', 'STEP-basierte Kalkulation für CNC-Lohnfertiger mit wechselnden Anfragen, Wiederholteilen und unterschiedlichen Losgrößen.', [
      section('Neue Anfragen vergleichbar aufnehmen', 'Bei Einzelteilen und Kleinserien schwankt der Anteil einmaliger Arbeiten stark. Ein einheitlicher Datensatz je Anfrage enthält Modellrevision, Werkstoff, Stückzahl und Anforderungen. So findet der Kalkulator fehlende Vorgaben frühzeitig.'),
      section('Varianten und Wiederholteile bewerten', 'Bei ähnlichen Bauteilen lohnt sich ein gezielter Vergleich von Rohteil, Bearbeitung und Prüfaufwand. Bei Wiederholaufträgen prüfen Sie zusätzlich, ob Werkzeuge, Spannmittel und bisherige Ist-Zeiten noch zum vorgesehenen Fertigungsweg passen.'),
      section('Stückzahlstaffeln ableiten', 'Bleibt der Rüstaufwand gleich, sinkt der Rüstanteil je Teil mit der Losgröße. Prüfen Sie beim Wechsel von Kleinserie zu Serie auch, ob sich Prozess, Spannkonzept oder Beschaffungsbedingungen ändern.'),
    ]),
    en: page('cnc-job-shops', 'For CNC machining companies and job shops', 'STEP-based estimating for CNC job shops handling varied enquiries, repeat orders and different batch sizes.', [
      section('Capture enquiries consistently', 'One-off work can account for very different shares of prototype and small-batch costs. A consistent record captures the model revision, material, quantity and requirements for each enquiry. Estimators can identify missing information early.'),
      section('Evaluate variants and repeat orders', 'For similar parts, compare stock, machining and inspection effort. For repeat jobs, also check whether tooling, fixtures and recorded times still match the proposed process.'),
      section('Estimate quantity breaks', 'With constant setup effort, the setup cost per part falls as the batch grows. When moving from small batches to production runs, review whether the process, workholding or purchasing conditions also change.'),
    ]),
  },
  {
    id: 'machine-building', group: 'solutions', type: 'WebPage',
    de: page('maschinenbau', 'Für Maschinenbau und technischen Einkauf', 'Fertigungsaufwand von CNC-Teilen im Maschinenbau einordnen und Angebotsgrundlagen für den technischen Einkauf vergleichen.', [
      section('Konstruktionsvarianten bewerten', 'Änderungen an Innenradien, Bohrungstiefen und Toleranzen können andere Werkzeuge, Arbeitsgänge oder Prüfungen erfordern. Bewerten Sie Varianten jeweils mit einem eindeutigen Revisionsstand und einer übereinstimmenden Bezugsmenge.'),
      section('Angebote auf derselben Grundlage vergleichen', 'Der technische Einkauf prüft, ob Angebote denselben Werkstoff, dieselbe Stückzahl und dieselben Prüf- und Oberflächenanforderungen abdecken. Lieferzeit, Dokumentation und Verpackung können den Vergleich zusätzlich beeinflussen.'),
      section('Entscheidungen für spätere Änderungen sichern', 'Halten Sie bei einer Vergabe fest, welche Annahmen zu Preis und Termin geführt haben. Bei einer neuen Revision kann das Projektteam gezielt die Auswirkungen geänderter Spezifikationen bewerten.'),
    ]),
    en: page('machine-building', 'For machine building and technical procurement', 'Estimate the manufacturing effort for machine components and compare supplier offers on consistent technical terms.', [
      section('Evaluate design variants', 'Changes to corner radii, hole depths and tolerances can require different tools, operations or inspections. Compare each variant using its own revision identifier and a consistent quantity.'),
      section('Compare offers on the same basis', 'Technical buyers check that offers cover the same material, quantity, inspection and finish requirements. Lead time, documentation and packaging may also affect the comparison.'),
      section('Record decisions for later revisions', 'At award, record the assumptions behind the price and lead time. If the design changes, the project team can assess the impact of the new requirements with that baseline.'),
    ]),
  },
  {
    id: 'technology', group: 'technology', type: 'CollectionPage',
    de: page('technologie', 'Technologie für STEP-basierte CNC-Kalkulation', 'Die technische Grundlage von step2calc. CAD-Datenaustausch, Geometrieanalyse und Fertigungsparameter im Zusammenhang.', [
      section('Geometrie und Betriebsdaten zusammenführen', 'STEP liefert die Geometrie. Der geprüfte Release Candidate von step2calc kombiniert die Bauteilauswertung im Kalkulationsablauf mit Eingaben wie Stückzahl, Materialkosten, Maschinenstundensatz und Rüstaufwand.'),
      section('Den Kalkulationsvorschlag prüfen', 'Die Fachkraft prüft erkannte Merkmale und das vorgeschlagene Ergebnis. Für den Einsatz in weiteren Prozessen sind außerdem Datenverantwortung, Revision und Freigabe des Kalkulationsstands relevant.'),
    ]),
    en: page('technology', 'Technology for STEP-based CNC costing', 'Understand the technology behind step2calc, from CAD data exchange and geometry analysis to manufacturing inputs.', [
      section('Bring geometry and shop data together', 'STEP provides the geometry. The tested step2calc release candidate combines part analysis with estimating inputs such as quantity, material rates, the machine hourly rate and setup effort.'),
      section('Review the cost proposal', 'An estimator checks the detected features and reviews the proposed result. Downstream use also depends on data ownership, revision control and approval of the estimate.'),
    ]),
  },
  {
    id: 'integrations', group: 'technology', type: 'WebPage',
    de: page('schnittstellen', 'Schnittstellen für CAD und ERP', 'STEP-Dateiaustausch und fachliche Voraussetzungen für eine Anbindung von CAD, ERP und Angebotsprozessen.', [
      section('CAD-Daten über STEP übernehmen', 'Der geprüfte Release Candidate verwendet STEP als Eingabe für die Geometrieanalyse. Für den Dateiaustausch zählen neben dem Modell eindeutige Einheiten und Revisionsangaben. Anforderungen an Toleranz, Prüfung und Oberfläche können ergänzende Unterlagen erfordern.'),
      section('Übergabe an ERP vorbereiten', 'Für eine ERP-Anbindung braucht der jeweilige Prozess eine Zuordnung von Artikelnummer, Revision, Menge und Kalkulationsdaten. Klären Sie Zuständigkeiten sowie die Behandlung von Änderungen, doppelten Einträgen und Fehlern.'),
      section('Freigabestand für Integrationen', 'Eine veröffentlichte Kundenschnittstelle und freigegebene CAD- oder ERP-Konnektoren stehen zur Bestätigung aus. Die beschriebene ERP-Übergabe nennt die fachlichen Voraussetzungen einer Integration.'),
    ]),
    en: page('integrations', 'Interfaces for CAD and ERP', 'STEP file exchange and the requirements for connecting CAD, ERP and quoting workflows.', [
      section('Bring in CAD data through STEP', 'The tested release candidate uses STEP as the input for geometry analysis. Clear units and revisions are important when exchanging files. Tolerances, inspection and finish requirements may need accompanying documents.'),
      section('Prepare an ERP handover', 'An ERP interface needs a mapping for part numbers, revisions, quantities and cost data. Agree who owns each field and how changes, duplicate records and errors will be handled.'),
      section('Integration status', 'A public customer API and approved CAD or ERP connectors are pending confirmation. The ERP handover describes what an integration would need to cover.'),
    ]),
  },
  {
    id: 'data-security', group: 'technology', type: 'WebPage',
    de: page('datensicherheit', 'Datensicherheit für CAD-Modelle', 'Wie die öffentliche Website mit CAD-Dateien umgeht und welche Angaben für einen geschützten Austausch zu klären sind.', [
      section('CAD-Dateien in freigegebenen Kanälen austauschen', 'Die öffentliche Website nimmt keine CAD-Dateien entgegen. Halten Sie vertrauliche Bauteilmodelle und Zeichnungen aus allgemeinen Kontaktanfragen heraus und stimmen Sie für einen notwendigen Austausch einen geeigneten Übertragungsweg ab.'),
      section('Anforderungen vor der Projektanbindung klären', 'Für den Einsatz mit Kundenprojekten sind Zugriffsrechte, Zweck und Dauer der Aufbewahrung, Löschung sowie der Umgang mit externen Dienstleistern zu klären. Bei automatisierter Dateiübernahme gehören auch Dateiprüfung und Ressourcenbegrenzung in das Betreuungskonzept.'),
    ]),
    en: page('data-security', 'Data security for CAD models', 'How the public website handles CAD files and what to clarify before setting up a protected exchange.', [
      section('Exchange CAD files through approved channels', 'The public website does not accept CAD file uploads. Keep confidential models and drawings out of general enquiries and agree a suitable transfer channel if files are needed.'),
      section('Review requirements before connecting a project', 'Customer deployments need clear access rights, retention and deletion arrangements and an understanding of any external service providers. For automated file intake, agree how files will be validated and resource use limited.'),
    ]),
  },
  {
    id: 'system-requirements', group: 'technology', type: 'WebPage',
    de: page('systemanforderungen', 'Systemanforderungen', 'Voraussetzungen für den Besuch der öffentlichen Website und Einordnung der Softwareanforderungen.', [
      section('Öffentliche Website', 'Die Produkt- und Fachseiten lassen sich in einem aktuellen Browser lesen. Für die Inhalte ist keine lokale Softwareinstallation erforderlich.'),
      section('step2calc in der Produktion', 'Verbindliche Systemanforderungen hängen von der freigegebenen Produktversion und der vorgesehenen Betriebsform ab. Eine unterstützte Kundenumgebung einschließlich Browser, CAD-Export und Größenlimits ist noch zu bestätigen.'),
    ]),
    en: page('system-requirements', 'System requirements', 'Requirements for visiting the public website and the status of requirements for the software itself.', [
      section('Public website', 'Product pages and guides are available in a current web browser. Reading the content requires no local software installation.'),
      section('step2calc in production', 'System requirements depend on the approved release and how it will be run. The supported customer environment, including browsers, CAD exports and model size limits, is pending confirmation.'),
    ]),
  },
  {
    id: 'support', group: 'support', type: 'CollectionPage',
    de: page('hilfe', 'Hilfe zu step2calc', 'Antworten zu STEP-Modellen, zum geprüften Kalkulationsablauf und zum aktuellen Freigabestand von step2calc.', [
      section('Technische Grundlagen finden', 'Die Dokumentation beschreibt die Eingaben, die Geometrieprüfung und die fachliche Übernahme eines Kalkulationsvorschlags. Für allgemeine Fertigungsfragen finden Sie Rechenbeispiele und Hintergrundwissen im Wissensbereich.'),
      section('Einen konkreten Fall beschreiben', 'Für die Einordnung eines technischen Problems helfen die betroffene Version, eine kurze Beschreibung des Arbeitsschritts und die erwartete Ausgabe. Nutzen Sie für vertrauliche Modelle oder Zeichnungen einen vorher abgestimmten Kanal.'),
    ]),
    en: page('support', 'step2calc help', 'Answers about STEP models, the tested estimating workflow and the current step2calc release status.', [
      section('Find technical guidance', 'The documentation covers inputs, geometry checks and review of the proposed cost estimate. For general machining questions, the knowledge section includes worked examples and background articles.'),
      section('Describe a specific issue', 'To assess a technical issue, include the version, a brief description of the step and the expected result. Use an agreed transfer channel for any confidential models or drawings.'),
    ]),
  },
  {
    id: 'documentation', group: 'support', type: 'WebPage',
    de: page('dokumentation', 'Technische Dokumentation', 'Kurzleitfaden für die STEP-basierte Bauteilkalkulation im geprüften Release Candidate von step2calc.', [
      section('1. Bauteildaten vorbereiten', 'Exportieren Sie die zum Auftrag gehörende Revision als STEP-Modell (.step oder .stp). Prüfen Sie vor der Auswertung die Vollständigkeit des Modells und halten Sie Werkstoff, Losgröße und relevante Anforderungen aus der Zeichnung bereit.'),
      section('2. Modell und Merkmale sichten', 'Kontrollieren Sie das Modell in der 3D-Ansicht und vergleichen Sie erkannte Geometrien mit der Zeichnung. Prüfen Sie besonders kostenrelevante Details wie tiefe Bohrungen, Taschen und enge Innenradien.'),
      section('3. Den Kalkulationsvorschlag bewerten', 'Nutzen Sie die vorgesehenen Kostenparameter für Menge, Material, Maschine und Rüsten und prüfen Sie die angezeigte Schätzung. Klären Sie zusätzliche Leistungen, Prüfanforderungen und kaufmännische Konditionen vor der Verwendung für ein Angebot.'),
      section('Geltungsbereich', 'Der Leitfaden beschreibt den lokal geprüften Entwicklungsstand. Die Freigabe einer Kundenversion und verbindliche Systemanforderungen stehen zur Bestätigung aus.'),
    ]),
    en: page('documentation', 'Technical documentation', 'A short guide to STEP-based CNC estimating in the tested step2calc release candidate.', [
      section('1. Prepare the part data', 'Export the correct job revision as a STEP model (.step or .stp). Check that the model is complete and have the material, batch size and relevant drawing requirements to hand.'),
      section('2. Inspect the model and features', 'Inspect the model in the 3D view and compare recognised geometry with the drawing. Pay particular attention to details that can drive cost, such as deep holes, pockets and tight internal radii.'),
      section('3. Review the cost proposal', 'Use the relevant inputs for quantity, material, machine and setup, then review the displayed estimate. Clarify additional work, inspection requirements and commercial terms before using it in a quote.'),
      section('Scope', 'The guide covers the development build verified locally. Approval of a customer release and supported system requirements are pending confirmation.'),
    ]),
  },
  {
    id: 'faq', group: 'support', type: 'WebPage',
    de: page('faq', 'Häufige Fragen zu step2calc', 'Kurze Antworten zu STEP-Import, erkannten Merkmalen, Kalkulationsvorschlägen und Kundenzugang.', [
      section('Welche Dateien wertet step2calc aus?', 'Der geprüfte Release Candidate importiert STEP-Modelle mit den Dateiendungen .step und .stp. Ergänzen Sie fertigungstechnische Anforderungen aus der Zeichnung und der Anfrage.'),
      section('Welche Merkmale können erkannt werden?', 'Die geprüfte Erkennung deckt unterstützte Fälle von Durchgangs- und Sackbohrungen ab. Bei Taschen, Nuten und Stufen hängt der Umfang von der Geometrie des jeweiligen Teils ab.'),
      section('Wie wird ein Kalkulationsvorschlag zum Angebot?', 'Die Fachkraft prüft die Geometrie, die angesetzten Kosten und zusätzliche Anforderungen. Danach entscheidet der Betrieb über Preis, Termin und kaufmännische Bedingungen.'),
      section('Wie ist der Freigabestand?', 'Der Kalkulationsablauf ist als Release Candidate geprüft. Freigabe und Angebotsumfang einer Kundenversion stehen zur Bestätigung aus.'),
    ]),
    en: page('faq', 'Frequently asked questions about step2calc', 'Short answers about STEP import, recognised features, cost proposals and approval for customer access.', [
      section('Which files can step2calc analyse?', 'The tested release candidate imports STEP models with .step and .stp extensions. Supplement the model with manufacturing requirements from the drawing and enquiry.'),
      section('Which features can it recognise?', 'The tested recognition supports cases of through and blind holes. For pockets, slots and steps, the scope depends on the geometry of the part.'),
      section('How does a cost proposal become a quote?', 'The estimator reviews geometry, estimated costs and additional requirements. The company then decides the price, lead time and commercial terms.'),
      section('What is the release status?', 'The estimating workflow has been verified in a release candidate. Approval and availability of a customer release are pending confirmation.'),
    ]),
  },
  {
    id: 'company', group: 'company', type: 'AboutPage',
    de: page('unternehmen', 'Über step2calc', 'step2calc ist von step2part entwickelte Softwaretechnologie zur STEP-basierten Kalkulation von CNC-Bauteilen.', [
      section('Entwickelt aus der CNC-Fertigung', 'step2part hat step2calc entwickelt, um CNC-Bauteilkalkulation anhand von STEP-Modellen zu unterstützen. Das Vorhaben greift einen Arbeitsschritt aus der Fertigung auf, bei dem Konstruktionsdaten und betriebliche Erfahrung zusammenkommen.'),
      section('Für die fachliche Prüfung ausgelegt', 'Die Geometrieanalyse und der Kalkulationsvorschlag unterstützen die Arbeit von Kalkulation und Fertigung. Die zuständigen Fachkräfte prüfen anhand der Projektanforderungen, welche Annahmen für das konkrete Bauteil gelten.'),
    ]),
    en: page('company', 'About step2calc', 'step2calc is software technology developed by step2part to support CNC part cost estimation from STEP models.', [
      section('Developed from CNC manufacturing practice', 'step2part developed step2calc to support CNC part costing from STEP models. It focuses on a step in manufacturing where design data and shop experience come together.'),
      section('Designed for engineering review', 'Geometry analysis and the proposed cost estimate support estimating and manufacturing teams. The responsible specialists review which assumptions apply to the particular part and its project requirements.'),
    ]),
  },
];
