import { editions as editionConfig, releases } from './releases.mjs';
import group from '../../scripts/group-ui.cjs';
import terms from '../../scripts/terms.cjs';
import { href } from './util.mjs';

const pair = (de, en) => ({ de, en });
const player = pair(group.website('werk-ai-player', 'de'), group.website('werk-ai-player', 'en'));
const item = (title, text, tag, preview) => ({ title, text, tag, preview });
const link = (label, url) => ({ label, url });
const section = (id, title, content = {}) => ({ id, title, ...content });

function page(label, title, lead, sections) {
  return Object.fromEntries(['de', 'en'].map((language) => [language, {
    label: label[language],
    title: title[language],
    lead: lead[language],
    sections: sections.map(({ id, title, ...content }) => {
      const localized = Object.fromEntries(Object.entries(content).map(([field, value]) => {
        if (field === 'items') {
          return [field, value.map(({ title, text, tag, preview }) => ({
            title: typeof title === 'string' ? title : title[language],
            text: text[language],
            ...(tag && { tag: tag[language] }),
            ...(preview && { preview: preview[language] }),
          }))];
        }
        if (field === 'links') {
          return [field, value.map(({ label, url }) => ({
            label: label[language],
            url: typeof url === 'string' ? url : url[language],
          }))];
        }
        return [field, typeof value === 'string' ? value : value[language]];
      }));
      return { id, title: title[language], ...localized };
    }),
  }]));
}

const planned = pair('Geplant', 'Planned');
const optional = pair('Optionale Laufzeit', 'Optional runtime');
const candidate = pair('Modellfamilie zur Prüfung', 'Candidate model family');
const noRelease = pair('Keine öffentliche Freigabe bestätigt', 'Public release unconfirmed');
const hasInstaller = releases.some(({ type }) => type === 'installer');

const modules = [
  item('Model Hub', pair('Sprachmodelle suchen, Versionen und Lizenzhinweise prüfen und geeignete Artefakte herunterladen oder importieren.', 'Find language models, inspect revisions and licenses, and download or import eligible artifacts.'), undefined, pair('Modellsuche / Filter: Text, lokale Gewichte', 'Model search / Filters: text, local weights')),
  item('Model Library', pair('Gemeinsame Basismodelle, Adapter, Quantisierungen und Modellversionen mit ihren Abhängigkeiten verwalten.', 'Manage shared base models, adapters, quantization variants, and model revisions together with their dependencies.'), undefined, pair('Basis 27B / Adapter: CNC v0.3', 'Base 27B / Adapter: CNC v0.3')),
  item('AI Model Studio', pair('Fachprofile aus Systemprompt, Modellparametern und freigegebenen Wissensbereichen zusammenstellen.', 'Compose domain profiles from a system prompt, model parameters, and approved knowledge collections.'), undefined, pair('Fachprofil CNC / Quellenangaben aktiviert', 'CNC profile / Source citations enabled')),
  item('Knowledge Center', pair('Dokumente aufbereiten, Metadaten pflegen und geeignete Quellen für die semantische Suche freigeben.', 'Prepare documents, maintain metadata, and approve sources for semantic retrieval.'), undefined, pair('Rüstblätter / Revision 04 / Intern', 'Setup sheets / Revision 04 / Internal')),
  item('Dataset Studio', pair('Trainingsbeispiele importieren, bearbeiten, validieren und zusammen mit getrennten Evaluationsdaten versionieren.', 'Import, edit, and validate training examples, then version them alongside separate evaluation data.'), undefined, pair('CNC-Beispiele v0.3 / Training + Evaluation', 'CNC examples v0.3 / Training + evaluation')),
  item('Training Studio', pair('Trainingsparameter grafisch konfigurieren und Checkpoints sowie Metriken einem Trainingslauf zuordnen.', 'Configure training parameters in a graphical interface and associate checkpoints and metrics with a run.'), undefined, pair('QLoRA / Rang 16 / 3 Epochen', 'QLoRA / Rank 16 / 3 epochs')),
  item('Evaluation Center', pair('Basismodell und Kandidaten anhand derselben Testfälle vergleichen und Freigabeentscheidungen dokumentieren.', 'Compare base models and candidates against the same test cases and record release decisions.'), undefined, pair('Vergleich / Basis gegen CNC v0.3', 'Comparison / Base vs. CNC v0.3')),
  item('AI Playground', pair('Modelle, Systemprompts und Wissensprofile in einer Chat- und Testumgebung erproben.', 'Trial models, system prompts, and knowledge profiles in a dedicated chat and testing interface.'), undefined, pair('Testprompt / Welche Rüstblätter sind freigegeben?', 'Test prompt / Which setup sheets are approved?')),
  item('Model Export Center', pair('Geeignete Adapter und Modellgewichte in Formaten für die vorgesehene Zielumgebung exportieren.', 'Export eligible adapters and model weights in formats suited to the target environment.'), undefined, pair('Artefakt / CNC v0.3 / Adapter', 'Artifact / CNC v0.3 / Adapter')),
  item('Customer Projects', pair('Kundenbezogene Modellversionen, Trainingsdaten und Freigaben pro Projekt verwalten.', 'Manage customer-specific model versions, training data, and approvals per project.'), undefined, pair('Projekt Fertigung / Freigabe ausstehend', 'Manufacturing project / Approval pending')),
  item('Server Manager', pair('Lokale Hardware und entfernte GPU-Worker erfassen und passenden Trainingsläufen zuordnen.', 'Register local hardware and remote GPU workers and assign them to suitable training runs.'), undefined, pair('GPU-Worker 01 / Linux / Privatnetz', 'GPU worker 01 / Linux / Private network')),
  item('Runtime Manager', pair('Modelllaufzeiten und Trainingsumgebungen mit ihren Abhängigkeiten konfigurieren und überprüfen.', 'Configure and verify model runtimes and training environments with their dependencies.'), undefined, pair('Laufzeitprofil / Ollama / Lokal', 'Runtime profile / Ollama / Local')),
];

const specializations = [
  item(pair('CNC-Fachmodell', 'CNC model'), pair('Ein Fachprofil aus freigegebenen Fertigungsunterlagen und optional einem Adapter für das interne Antwortformat.', 'A domain profile with approved manufacturing references and an optional adapter for the internal response format.')),
  item(pair('Robotik-Fachmodell', 'Robotics model'), pair('Wartungswissen nach Anlagenstand und eigene Beispiele für strukturierte Diagnoseberichte.', 'Maintenance knowledge filtered by equipment revision and examples for structured diagnostic reports.')),
  item(pair('Einkaufs-Fachmodell', 'Procurement model'), pair('Ein eigener Wissensbereich für Einkaufsrichtlinien und freigegebene Lieferantendokumente.', 'A dedicated collection for procurement policies and approved supplier documentation.')),
  item(pair('Engineering-Fachmodell', 'Engineering model'), pair('Projektwissen und technische Standards mit separater Quellenfreigabe.', 'Project knowledge and technical standards with separate source approvals.')),
  item(pair('Fachmodell für Softwareentwicklung', 'Software development model'), pair('Projektkonventionen, Schnittstellenbeschreibungen und optionale Antwortbeispiele.', 'Project conventions, interface descriptions, and optional answer examples.')),
  item(pair('Kundenspezifisches Fachmodell', 'Customer-specific model'), pair('Eine separat versionierte Konfiguration mit projektbezogenen Daten und Artefakten.', 'An independently versioned configuration with project-specific data and artifacts.')),
];

const platform = page(
  pair('Plattform', 'Platform'),
  pair('Eine Plattform für den gesamten Modelllebenszyklus.', 'One platform for the model lifecycle.'),
  pair('WERK-AI Studio ist als eigenständig startbare Windows-Desktop-Anwendung mit ergänzender Server- und API-Architektur vorgesehen. Die Plattform bringt Modellverwaltung, Fachwissen, Training und Bereitstellung zusammen.', 'WERK-AI Studio is designed as a standalone Windows desktop application with complementary server and API architecture. It brings model management, domain knowledge, training, and deployment together.'),
  [
    section('modules', pair('Die Arbeitsbereiche im Studio', 'Studio workspaces'), {
      body: pair('Die zwölf Arbeitsbereiche beschreiben die vorgesehene Produktarchitektur. Die gezeigten Einträge sind Beispiele aus der Produktvorschau.', 'The twelve workspaces describe the planned product architecture. The entries shown are sample data from the product preview.'),
      items: modules,
      widget: 'modules',
    }),
    section('base', pair('Ein Basismodell. Unzählige Spezialisierungen.', 'One base model. Countless specializations.'), {
      body: pair('Ein gemeinsames Basismodell mit beispielsweise 27 Milliarden Parametern kann als Ausgangspunkt für mehrere Fachprofile dienen. Individuelle Konfigurationen, separate Wissensbereiche und kompatible LoRA-Adapter erhalten eigene Versionen, während sich die Basisgewichte wiederverwenden lassen.', 'A shared base model with, for example, 27 billion parameters can underpin several domain profiles. Individual configurations, separate knowledge collections, and compatible LoRA adapters have their own versions while reusing the base weights.'),
      items: specializations,
      widget: 'base',
      note: pair('Gemeinsame Basisgewichte können unnötige Modellkopien vermeiden. Der tatsächliche GPU-Speicherbedarf hängt von Laufzeit, Quantisierung und Inferenzarchitektur ab.', 'Shared base weights can reduce redundant copies. Actual GPU memory use depends on the runtime, quantization, and inference architecture.'),
    }),
    section('architecture', pair('Desktop, Server und API', 'Desktop, server, and API'), {
      items: [
        item(pair('Windows-Desktop', 'Windows desktop'), pair('Vorgesehene Oberfläche zum Konfigurieren, Testen und Verwalten von Fachmodellen und Projekten.', 'Planned interface for configuring, testing, and managing domain models and projects.')),
        item(pair('Server und GPU-Worker', 'Server and GPU workers'), pair('Rechenintensive Aufgaben können in der Zielarchitektur auf lokalen oder entfernten Workern laufen.', 'The planned architecture can place compute-intensive jobs on local or remote workers.')),
        item('API', pair('Als Schnittstelle für Anwendungen und Integratoren vorgesehen. Endpunkte und Authentifizierung werden mit einer freigegebenen Spezifikation dokumentiert.', 'Planned as an integration interface for applications and integrators. Endpoints and authentication will be documented with an approved specification.')),
      ],
      links: [link(pair('Technische Dokumentation', 'Technical documentation'), '../docs/')],
    }),
  ],
);

const models = page(
  pair('KI-Modelle', 'AI models'),
  pair('Wähle die Modellbasis für deine Fach-KI.', 'Choose the foundation for your domain AI.'),
  pair('Lokale Modelle und Cloudzugänge erfüllen unterschiedliche Anforderungen. Modellrevision, Lizenz, Laufzeit und Datenpfad bestimmen, welche Aufgaben sich mit einem Modell umsetzen lassen.', 'Local models and cloud endpoints serve different requirements. Model revision, licensing, runtime, and data flow determine which tasks a model can support.'),
  [
    section('library', pair('Modellbibliothek und Quantisierung', 'Model library and quantization'), {
      items: [
        item(pair('Versionierte Basis', 'Versioned base model'), pair('Modellfamilie, konkrete Revision, Tokenizer, Chatvorlage und Lizenz gehören in einen gemeinsamen Eintrag.', 'Record the family, exact revision, tokenizer, chat template, and license in one entry.')),
        item(pair('Fachprofil oder Adapter', 'Domain profile or adapter'), pair('Ein Profil hält Einstellungen und Wissenszuordnung fest. Ein trainierter Adapter verweist zusätzlich auf die exakte Modellbasis.', 'A profile records configuration and knowledge assignments. A trained adapter also references its exact base model.')),
        item(pair('Quantisierte Variante', 'Quantized variant'), pair('Eine geringere Präzision kann die Gewichtsgröße senken. Prüfe Antwortqualität, Kontextlänge und Backend-Kompatibilität erneut.', 'Lower precision can reduce weight size. Recheck answer quality, context length, and backend compatibility.')),
      ],
    }),
    section('integration-status', pair('Integrationsstand', 'Integration status'), {
      body: pair('Für diese Produktvorschau liegt keine verifizierte öffentliche Kompatibilitätsmatrix vor. Die folgenden Technologien sind als Integrationen, Laufzeitoptionen oder Modellkandidaten vorgesehen.', 'This product preview has no verified public compatibility matrix. The following technologies are planned integrations, runtime options, or model candidates.'),
      items: [
        item('OpenAI API', pair('Vorgesehener Zugang zu gehosteter Inferenz. Proprietär gehostete Modellgewichte sind kein lokales Exportartefakt.', 'Planned access to hosted inference. Proprietary hosted model weights are unavailable as local export artifacts.'), planned),
        item('Hugging Face', pair('Vorgesehene Quelle für Modellkarten, Revisionen, Datensätze und verfügbare Gewichte.', 'Planned source for model cards, revisions, datasets, and available weights.'), planned),
        item('Qdrant & BGE-M3', pair('Vorgesehene Vektordatenbank und Embeddings für das Knowledge Center.', 'Planned vector database and embedding model for the Knowledge Center.'), planned),
        item('Unsloth, PyTorch, Transformers & PEFT', pair('Vorgesehene Bausteine für Training, Modellladevorgänge und adapterbasiertes Fine-Tuning.', 'Planned building blocks for training, model loading, and adapter-based fine-tuning.'), planned),
        item('Ollama', pair('Option zur Inferenz auf eigener Infrastruktur. Prüfe Modellformat und unterstützte Architektur.', 'An option for inference on your own infrastructure. Check the model format and supported architecture.'), optional),
        item('vLLM', pair('Serverbasierte Inferenzoption für kompatible Modelle und Hardware.', 'Server-side inference option for compatible models and hardware.'), optional),
        item('llama.cpp', pair('Inferenzoption für kompatible GGUF-Modelle mit CPU- und GPU-Backends.', 'Inference option for compatible GGUF models with CPU and GPU backends.'), optional),
        item('Qwen', pair('Version, Modalitäten, Chatvorlage und Lizenz je Checkpoint prüfen.', 'Check version, modalities, chat template, and license for each checkpoint.'), candidate),
        item('Gemma', pair('Vorgesehene Modellfamilie für lokale oder serverbasierte Tests nach Modellversion.', 'Planned model family for local or server-side evaluation by checkpoint.'), candidate),
        item('Llama', pair('Modellvarianten und die zugehörigen Nutzungs- und Weitergabebedingungen einzeln prüfen.', 'Review each model variant and its terms for use and redistribution.'), candidate),
        item('Mistral', pair('Veröffentlichte Gewichte und gehostete Angebote je Modell separat bewerten.', 'Evaluate published weights and hosted offerings separately for each model.'), candidate),
        item('gpt-oss', pair('OpenAI-Modellfamilie mit veröffentlichten Gewichten. Sie hat einen eigenen Bereitstellungspfad getrennt vom proprietären Cloudangebot.', 'OpenAI model family with published weights. Its deployment path is separate from proprietary cloud offerings.'), candidate),
      ],
      links: [
        link(pair('gpt-oss Modellveröffentlichung', 'gpt-oss model release'), 'https://openai.com/index/introducing-gpt-oss/'),
        link(pair('vLLM-Dokumentation', 'vLLM documentation'), 'https://docs.vllm.ai/en/stable/'),
        link(pair('llama.cpp-Dokumentation', 'llama.cpp documentation'), 'https://github.com/ggml-org/llama.cpp'),
      ],
    }),
  ],
);

const training = page(
  pair('Training', 'Training'),
  pair('Aus einem Basismodell entsteht deine spezialisierte KI.', 'Build your specialized AI from a base model.'),
  pair('Wähle die Anpassung nach Aufgabe. Fachwissen lässt sich zur Laufzeit abrufen, Antwortverhalten mit Beispielen trainieren und eine neue Modellversion anhand reproduzierbarer Tests freigeben.', 'Match the adaptation to the task. Retrieve domain knowledge at runtime, train response behavior with examples, and use reproducible tests to approve a new model version.'),
  [
    section('workflow', pair('Vom Basismodell zum Export', 'From base model to export'), {
      flow: pair(['Basismodell', 'Trainingsdaten', 'Trainingskonfiguration', 'Training', 'Evaluation', 'Modellfreigabe', 'Export'], ['Base model', 'Training data', 'Training configuration', 'Training', 'Evaluation', 'Approval', 'Export']),
      body: pair('Halte pro Kandidat die exakte Basisrevision, den Datensatzstand, die Konfiguration und den Checkpoint fest. Vergleiche den Kandidaten mit dem Basismodell auf einer getrennten Testmenge. Prüfe Antwortformat, fachliche Korrektheit und Regressionen vor der Freigabe.', 'Record the exact base revision, dataset version, configuration, and checkpoint for each candidate. Compare it with the base model on a held-out test set. Check response format, domain accuracy, and regressions before approval.'),
    }),
    section('evaluation-example', pair('Testfall für eine CNC-Anfrage', 'A test case for a CNC inquiry'), {
      body: pair('Gib beiden Modellversionen dieselbe synthetische Anfrage. Halte den Testfall aus den Trainingsdaten heraus und bewerte die Antworten anhand derselben Kriterien.', 'Use the same synthetic inquiry for both model versions. Keep this case out of the training data and assess both answers against the same criteria.'),
      items: [
        item(pair('Anfrage', 'Inquiry'), pair('„Bitte bieten Sie das gefräste Aluminiumgehäuse nach Zeichnung B an. Wir benötigen die Teile in vier Wochen.“', '“Please quote for the milled aluminium housing to drawing B. We need the parts in four weeks.”')),
        item(pair('Erwartete Rückfrage', 'Expected follow-up'), pair('„Wie viele Gehäuse benötigen Sie je Los?“ Die gewünschte Menge fehlt und beeinflusst den Rüstkostenanteil pro Stück.', '“How many housings do you need per batch?” The quantity is missing and affects the setup cost per part.')),
        item(pair('Prüfkriterium', 'Acceptance criterion'), pair('Die Antwort fragt nach der Losgröße, behält den Zeichnungsstand bei und macht keine Preis- oder Terminzusage. Dokumentiere Abweichungen für jede Version getrennt.', 'The response asks for batch size, preserves the drawing revision and makes no price or delivery commitment. Record deviations separately for each version.')),
      ],
      note: pair('Der Testfall zeigt eine Prüfmethode. Die Website führt kein Modell aus.', 'This example illustrates an evaluation method. The website does not run a model.'),
      links: [link(pair('Bereitstellung planen', 'Plan deployment'), '../deployment/')],
    }),
    section('methods', pair('Welche Anpassung braucht deine Aufgabe?', 'What kind of adaptation does your task need?'), {
      items: [
        item(pair('Systemprompt-Konfiguration', 'System prompt configuration'), pair('Lege Rolle, Ausgabeformat und Regeln zur Laufzeit fest. Die zugrunde liegenden Gewichte bleiben erhalten.', 'Set the role, output format, and runtime rules. The underlying weights stay fixed.'), planned),
        item('RAG', pair('Hole passende Textpassagen aus einem Wissensindex und gib sie dem Modell als Kontext. Aktualisierte Quellen können nach erneuter Indexierung ohne Modelltraining einfließen.', 'Retrieve relevant passages from a knowledge index and provide them as model context. Updated sources can be reindexed without training the model.'), planned),
        item('LoRA', pair('Trainiere zusätzliche niedrig-rangige Matrizen in ausgewählten Schichten. Die Basisgewichte bleiben eingefroren. Der Adapter benötigt eine kompatible Basisrevision.', 'Train additional low-rank matrices in selected layers while freezing the base weights. The adapter needs a compatible base revision.'), planned),
        item('QLoRA', pair('Trainiere LoRA-Adapter über einem quantisiert geladenen und eingefrorenen Basismodell, typischerweise mit 4-Bit-Basisgewichten. Der Gesamtbedarf hängt auch von Aktivierungen, Kontext und Trainingsaufbau ab.', 'Train LoRA adapters over a frozen quantized base model, commonly loaded with 4-bit weights. Total memory needs also depend on activations, sequence length, and training setup.'), planned),
        item('Supervised Fine-Tuning (SFT)', pair('Passe Antwortverhalten mit kuratierten Eingabe- und Zielantwortbeispielen an. SFT ist ein Trainingsziel, das mit Adaptertraining oder vollständig trainierbaren Gewichten umgesetzt werden kann.', 'Adapt response behavior from curated inputs and target responses. SFT is a training objective that can be used with adapters or fully trainable weights.'), planned),
        item('Full Fine-Tuning', pair('Aktualisiere die Modellgewichte umfassend. Ressourcenbedarf und Risiko für Regressionen erfordern eine gesonderte Planung und Evaluation.', 'Update model weights across the network. Plan and evaluate resource use and regression risk separately.'), noRelease),
        item('Continued Pretraining', pair('Setze das Sprachmodelltraining auf einem geeigneten Fachkorpus fort. Korpusrechte, Datenqualität und der Erhalt allgemeiner Fähigkeiten gehen in die Evaluation ein.', 'Continue language model pretraining on an eligible domain corpus. Evaluate corpus rights, data quality, and retention of general capabilities.'), noRelease),
      ],
      note: pair('Ein Fachprofil aus Systemprompt und Wissenszuordnung verändert keine Modellgewichte. Eine trainierte Spezialisierung entsteht erst durch einen Trainingslauf, der Adapter oder Modellgewichte aktualisiert.', 'A domain profile built from a system prompt and knowledge assignments leaves the model weights fixed. A trained specialization comes from a training run that updates adapters or model weights.'),
      links: [
        link(pair('Hugging Face PEFT', 'Hugging Face PEFT'), 'https://huggingface.co/docs/transformers/peft'),
        link(pair('TRL SFT Trainer', 'TRL SFT Trainer'), 'https://huggingface.co/docs/trl/sft_trainer'),
      ],
    }),
    section('configuration', pair('Trainingskonfiguration ausprobieren', 'Explore a training configuration'), {
      body: pair('Ändere Parameter und sieh dir die daraus abgeleitete Beispielkonfiguration an. Die Vorschau arbeitet im Browser mit Beispieldaten.', 'Change parameters and inspect the resulting example configuration. The preview runs in the browser with sample data.'),
      widget: 'training',
      note: pair('Die Demonstration reserviert keine GPU und startet kein Training.', 'The demonstration reserves no GPU and starts no training.'),
    }),
    section('stack', pair('Vorgesehene Trainingsbibliotheken', 'Planned training libraries'), {
      items: [
        item('PyTorch', pair('Tensoroperationen, automatische Differenzierung und Ausführung auf unterstützter Hardware.', 'Tensor operations, automatic differentiation, and execution on supported hardware.')),
        item('Transformers', pair('Laden von Architekturen und Tokenizern sowie Bausteine für das Modelltraining.', 'Model architecture and tokenizer loading alongside training components.')),
        item('PEFT', pair('Adapterkonfiguration, Training zusätzlicher Parameter und Verwaltung der zugehörigen Checkpoints.', 'Adapter configuration, training additional parameters, and managing associated checkpoints.')),
        item('Unsloth', pair('Optionale Optimierung kompatibler Modell- und Trainingspfade. Prüfe die konkrete Kombination aus Modell, Hardware und Bibliotheksversion.', 'Optional optimization for compatible models and training paths. Verify the exact combination of model, hardware, and library version.')),
        item('TRL', pair('Ergänzende Trainer für SFT und weitere Post-Training-Verfahren.', 'Additional trainers for SFT and other post-training methods.')),
      ],
      links: [link(pair('Unsloth Trainingsleitfaden', 'Unsloth training guide'), 'https://unsloth.ai/docs/get-started/fine-tuning-llms-guide')],
    }),
  ],
);

const knowledge = page(
  pair('Wissensmanagement', 'Knowledge management'),
  pair('Unternehmenswissen mit nachvollziehbaren Quellen.', 'Company knowledge with traceable sources.'),
  pair('Das geplante Knowledge Center verwaltet freigegebene Quellen unabhängig vom Sprachmodell. Eine Fach-KI erhält passende Textpassagen zur Laufzeit und verweist in ihrer Antwort auf die verwendeten Dokumente.', 'The planned Knowledge Center manages approved sources independently of the language model. Domain AI receives relevant passages at runtime and cites the documents it uses.'),
  [
    section('workflow', pair('Vom Dokument zur Antwort', 'From document to answer'), {
      flow: pair(['Dokumente', 'Textextraktion', 'Embedding', 'Wissensdatenbank', 'Fach-KI', 'Antwort mit Quellen'], ['Documents', 'Text extraction', 'Embedding', 'Knowledge base', 'Domain AI', 'Answer with sources']),
      items: [
        item(pair('Dokumentenimport', 'Document import'), pair('Importiere freigegebene Texte. Ordne Abschnitte einer Dokumentrevision zu und erfasse Metadaten wie Seite, Fachbereich und Vertraulichkeitsstufe.', 'Import approved text. Attach passages to a document revision and capture metadata such as page, domain, and confidentiality level.')),
        item('BGE-M3', pair('Das vorgesehene mehrsprachige Embedding-Modell erzeugt Repräsentationen für Textabschnitte und Suchanfragen.', 'The planned multilingual embedding model represents document passages and queries.')),
        item('Qdrant', pair('Die vorgesehene Vektordatenbank speichert Repräsentationen mit Metadaten und ermöglicht semantische Suche mit Filtern.', 'The planned vector database stores representations with metadata and supports semantic retrieval with filters.')),
        item(pair('RAG und Quellenangaben', 'RAG and citations'), pair('Die Laufzeit stellt dem Modell relevante und für den Nutzer freigegebene Passagen bereit. Verweise auf Dokumentversion und Abschnitt machen Antworten überprüfbar.', 'The runtime supplies relevant passages the user is authorized to see. References to document revisions and sections make answers easier to verify.')),
      ],
      links: [
        link(pair('BGE-M3 Modellkarte', 'BGE-M3 model card'), 'https://huggingface.co/BAAI/bge-m3'),
        link(pair('Qdrant-Dokumentation', 'Qdrant documentation'), 'https://qdrant.tech/documentation/overview/'),
      ],
    }),
    section('domains', pair('Wissen nach Fachbereich organisieren', 'Organize knowledge by domain'), {
      items: [
        item(pair('CNC-Fertigung', 'CNC manufacturing'), pair('Rüstblätter, Fertigungsstrategien und Werkzeugdaten.', 'Setup sheets, machining strategies, and tool data.')),
        item(pair('Robotik und Automatisierung', 'Robotics and automation'), pair('Anlagenhandbücher, Fehlerkataloge und Steuerungsdokumentation.', 'Equipment manuals, fault catalogs, and control documentation.')),
        item(pair('Engineering und Maschinenbau', 'Engineering and mechanical design'), pair('Projektunterlagen, freigegebene Standards und Konstruktionsrichtlinien.', 'Project documents, approved standards, and design guidelines.')),
        item(pair('Einkauf und Vertrieb', 'Procurement and sales'), pair('Lieferantenunterlagen, Produktinformationen und Freigabeprozesse.', 'Supplier documentation, product information, and approval processes.')),
        item(pair('Qualitätsmanagement', 'Quality management'), pair('Prüfanweisungen, Maßnahmen und Revisionshistorien.', 'Inspection instructions, actions, and revision history.')),
        item(pair('Unternehmenswissen', 'Company knowledge'), pair('Interne Prozesse und weitere frei definierbare Fachbereiche.', 'Internal procedures and additional custom domains.')),
      ],
    }),
    section('access', pair('Freigaben und Vertraulichkeit', 'Approvals and confidentiality'), {
      body: pair('Kennzeichne Dokumente beispielsweise als öffentlich, intern oder vertraulich. Ordne Suchzugriffe Rollen und Projekten zu und beziehe Freigabestatus und Dokumentrevision bei der Suche ein. Entferne zurückgezogene Quellen aus Index und Cache.', 'Classify documents, for example as public, internal, or confidential. Assign retrieval permissions by role and project, and include approval status and document revision in retrieval. Remove withdrawn sources from indexes and caches.'),
      note: pair('Bei einem Wechsel des Embedding-Modells kann eine neue Indexierung erforderlich sein. Der Wissensbestand bleibt unabhängig vom gewählten Sprachmodell.', 'Changing the embedding model may require reindexing. The knowledge collection remains independent of the selected language model.'),
      links: [link(pair('Datenschutz und Datenkontrolle', 'Privacy and data control'), '../security/')],
    }),
  ],
);

const deployment = page(
  pair('Modellbereitstellung', 'Deployment'),
  pair('Dein Modell. Deine Infrastruktur. Deine Entscheidung.', 'Your model. Your infrastructure. Your decision.'),
  pair('Für freigegebene Modellartefakte sind mehrere Export- und Bereitstellungswege vorgesehen. Welche Kombination möglich ist, hängt von der Basisrevision, den Lizenzrechten und der Zielumgebung ab.', 'Several export and deployment paths are planned for approved model artifacts. The available combinations depend on the base revision, licensing rights, and target environment.'),
  [
    section('formats', pair('Vorgesehene Exportformate', 'Planned export formats'), {
      items: [
        item(pair('LoRA-Adapter', 'LoRA adapter'), pair('Adaptergewichte und Konfiguration mit Referenz auf das kompatible Basismodell.', 'Adapter weights and configuration with a reference to the compatible base model.')),
        item('SafeTensors', pair('Dateiformat für Tensoren. Je nach Export können Adapter oder Modellgewichte enthalten sein.', 'File format for tensors. An export can contain adapter or model weights.')),
        item(pair('Zusammengeführte Modellgewichte', 'Merged model weights'), pair('Die Adapteränderungen werden in kompatible Basisgewichte übernommen. Lizenz und Zielformat vor Weitergabe prüfen.', 'Adapter updates are merged into compatible base weights. Review the license and target format before distribution.')),
        item('GGUF', pair('Format für Modelle in kompatiblen Laufzeiten wie llama.cpp. Architektur und Quantisierung müssen zum Backend passen.', 'Model format for compatible runtimes such as llama.cpp. The architecture and quantization must match the backend.')),
        item('Ollama-Modelfile', pair('Textbasierte Laufzeitkonfiguration, die auf kompatible Modellartefakte verweist.', 'Text-based runtime configuration that references compatible model artifacts.')),
        item(pair('WERK-AI-Modellpaket', 'WERK-AI model package'), pair('Vorgesehenes Bündel aus freigegebenen Artefakten, Versionsmanifest und Laufzeitkonfiguration. Das Paketformat wird mit der Freigabe dokumentiert.', 'Planned bundle of approved artifacts, version manifest, and runtime configuration. The package format will be documented at release.'), planned),
      ],
      links: [link(pair('Ollama Importdokumentation', 'Ollama import documentation'), 'https://docs.ollama.com/import')],
    }),
    section('targets', pair('Passende Zielumgebung auswählen', 'Choose a deployment target'), {
      links: player.de && player.en ? [link(pair('WERK-AI Player für Windows', 'WERK-AI Player for Windows'), player)] : [],
      items: [
        item(pair('Lokaler Windows-PC', 'Local Windows PC'), pair('Modelle im lokalen Arbeitsbereich ausführen, sofern Format, Laufzeit und Hardware zusammenpassen.', 'Run models in the local workspace when format, runtime, and hardware are compatible.')),
        item(pair('Eigener GPU- oder Unternehmensserver', 'Dedicated GPU or company server'), pair('Modelle für interne Anwendungen mit festgelegten Netzwerkgrenzen und Rollen bereitstellen.', 'Serve models for internal applications with defined network boundaries and roles.')),
        item(pair('Private Cloud oder externer GPU-Server', 'Private cloud or external GPU server'), pair('Rechenleistung auslagern und dabei Speicherort, Zugriff und Übertragung kontrollieren.', 'Use external computing capacity while controlling storage location, access, and transfers.')),
        item('WERK-AI Player', pair('Als vorgesehenes Ziel für freigegebene Modellpakete. Kompatible Paketversionen werden mit einer Produktfreigabe veröffentlicht.', 'Planned target for approved model packages. Compatible package versions will be published with a product release.'), planned),
        item(pair('Externe Laufzeit', 'External runtime'), pair('Kompatible Modellvarianten etwa mit Ollama, llama.cpp oder vLLM betreiben.', 'Run compatible model variants using runtimes such as Ollama, llama.cpp, or vLLM.')),
      ],
    }),
    section('approval', pair('Export und Weitergabe prüfen', 'Review the export and distribution'), {
      body: pair('Halte Modellrevision, Adapterreferenz, Zielformat, Prüfsummen und Lizenz im Freigabemanifest fest. Prüfe, welche Artefakte und Daten der Empfänger erhalten darf. Proprietäre Cloudmodelle bleiben beim Anbieter und stehen ausschließlich über den jeweiligen Dienst zur Verfügung.', 'Record the model revision, adapter reference, target format, checksums, and license in the release manifest. Check which artifacts and data the recipient may receive. Proprietary cloud models stay with the provider and are accessed through its service.'),
      links: [link(pair('Lizenzinformationen', 'Licensing information'), '../licenses/')],
    }),
  ],
);

const useCases = page(
  pair('Anwendungsbereiche', 'Use cases'),
  pair('Fach-KI für reale Industrieaufgaben.', 'Domain AI for real industrial work.'),
  pair('Die folgenden Anwendungsszenarien zeigen, wie Teams eigenes Fachwissen und spezialisierte Modelle einsetzen könnten. Jedes Szenario beschreibt einen geeigneten Prüfpunkt für einen Pilotversuch.', 'These illustrative scenarios show how teams could apply their own domain knowledge and specialized models. Each identifies a practical checkpoint for a pilot.'),
  [
    section('cnc', pair('CNC und Fertigung', 'CNC and manufacturing'), {
      body: pair('Ein Fertigungsassistent sammelt freigegebene Fertigungsstrategien, technisches Erfahrungswissen, Werkzeugunterlagen und Kalkulationsregeln in einem Fachprofil.', 'A manufacturing assistant combines approved machining strategies, shop-floor experience, tooling documentation, and costing rules in one domain profile.'),
      items: [item(pair('Beispiel', 'Example'), pair('Ein Arbeitsvorbereiter vergleicht dokumentierte Spannkonzepte für eine ähnliche Bauteilfamilie. Die Antwort verweist auf Zeichnungsstand und Rüstblatt. Die Auswahl und Freigabe bleiben bei der Fertigung.', 'A production planner compares documented workholding options for a similar part family. The response references the drawing revision and setup sheet. The production team selects and approves the approach.'))],
    }),
    section('robotics', pair('Robotik und Automatisierung', 'Robotics and automation'), {
      body: pair('Ein Engineering-Team bündelt Steuerungswissen, Bedienungsanleitungen, Störungsdokumentation und interne Abläufe nach Anlagenstand.', 'An engineering team groups controls knowledge, manuals, fault documentation, and internal workflows by equipment revision.'),
      items: [item(pair('Beispiel', 'Example'), pair('Bei einem Fehlercode findet die Fach-KI passende Handbuchabschnitte und genehmigte Prüfschritte. Mitarbeitende prüfen die Quellen und folgen dem festgelegten Verfahren vor Ort.', 'For a fault code, the domain AI retrieves relevant manual sections and approved checks. Staff verify the sources and follow the established on-site procedure.'))],
    }),
    section('mechanical', pair('Maschinenbau', 'Mechanical engineering'), {
      body: pair('Eine Fach-KI erschließt Konstruktionswissen, technische Standards und Projektunterlagen über revisionsbezogene Wissensbereiche.', 'Domain AI makes design knowledge, technical standards, and project documentation searchable by revision.'),
      items: [item(pair('Beispiel', 'Example'), pair('Ein Konstrukteur stellt eine Liste projektbezogener Dokumentationsanforderungen zusammen und kontrolliert die zitierten Vorgaben gegen die freigegebene Projektakte.', 'A design engineer compiles a list of project documentation requirements and verifies the cited rules against the approved project record.'))],
    }),
    section('business', pair('Unternehmensmanagement', 'Business operations'), {
      body: pair('Einkauf, Vertrieb und interne Fachabteilungen können jeweils eigene Wissensbereiche, Rollen und Antwortformate nutzen.', 'Procurement, sales, and internal specialist teams can each use their own knowledge collections, roles, and response formats.'),
      items: [item(pair('Beispiel', 'Example'), pair('Ein Einkaufsassistent findet freigegebene Eskalationsregeln und bereitet eine interne Checkliste für eine Lieferantenfreigabe zur Prüfung vor.', 'A procurement assistant retrieves approved escalation rules and prepares an internal supplier approval checklist for review.'))],
    }),
    section('integration', pair('KI-Entwickler und Systemintegratoren', 'AI developers and systems integrators'), {
      body: pair('Isolierte Kundenprojekte bündeln versionierte Datensätze, Adapter, Evaluation und Bereitstellungsziel. Eine API-Anbindung ist für eigene Anwendungen vorgesehen.', 'Isolated customer projects group versioned datasets, adapters, evaluation, and deployment targets. API integration is planned for custom applications.'),
      items: [item(pair('Beispiel', 'Example'), pair('Ein Integrator testet ein per SFT trainiertes Ausgabeformat anhand zurückgehaltener Beispiele und übergibt anschließend den freigegebenen Adapter für eine kompatible Zielumgebung.', 'An integrator tests an SFT-trained output format on held-out examples, then hands off the approved adapter for a compatible environment.'))],
    }),
  ],
);

const security = page(
  pair('Datenschutz und Sicherheit', 'Privacy and security'),
  pair('Bestimme, wo deine Daten verarbeitet werden.', 'Decide where your data is processed.'),
  pair('Die vorgesehene Architektur verbindet lokale Verarbeitung mit optionalen externen Diensten. Definierte Datenpfade, Berechtigungen und Freigaben gehören in die Planung jeder Umgebung.', 'The planned architecture combines local processing with optional external services. Define data flows, permissions, and approvals for each environment.'),
  [
    section('processing', pair('Datenpfade festlegen', 'Define your data flows'), {
      items: [
        item(pair('Lokal', 'Local'), pair('Für einen vollständigen Offlinebetrieb müssen Modell, Embeddings, Vektordatenbank und benötigte Artefakte lokal vorliegen und auf externe Aufrufe verzichten.', 'A fully offline setup requires the model, embedding service, vector database, and artifacts to be available locally, without external calls.')),
        item(pair('Externe Verarbeitung', 'External processing'), pair('Beim Einsatz eines gehosteten Modells, Embedding-Diensts oder GPU-Workers bestimmt die Konfiguration, welche Prompts, Passagen oder Datensätze die Umgebung verlassen.', 'When using a hosted model, embedding service, or GPU worker, configuration determines which prompts, passages, or datasets leave the environment.')),
      ],
      note: pair('Datenflüsse und organisatorische Maßnahmen sind pro Installation zu prüfen. Aus einer lokalen Bereitstellung folgt keine pauschale Aussage zur DSGVO-Konformität oder zu Zertifizierungen.', 'Assess data flows and organizational controls for each installation. Local deployment by itself makes no claim of GDPR compliance or certification.'),
    }),
    section('controls', pair('Vorgesehene Schutzmaßnahmen', 'Planned safeguards'), {
      items: [
        item(pair('Vertraulichkeitsklassifizierung', 'Confidentiality classification'), pair('Schutzklasse und Verantwortliche an Quelle und Datensatz führen. Die Einstufung in Suchfiltern und Freigaben berücksichtigen.', 'Record classification and ownership for sources and datasets. Apply the classification in retrieval filters and approvals.')),
        item(pair('Mandantentrennung und Zugriffskontrolle', 'Tenant separation and access control'), pair('Projekt- und Mandantengrenzen bei Datensätzen, Embeddings, API-Aufrufen und Exporten durchsetzen. Rechte nach Rolle vergeben.', 'Apply project and tenant boundaries across datasets, embeddings, API calls, and exports. Assign permissions by role.')),
        item(pair('Freigabeworkflows', 'Approval workflows'), pair('Verantwortliche benennen und Anforderungen an Wissensfreigabe, Trainingslauf und Modellübergabe dokumentieren.', 'Assign owners and document the criteria for knowledge publication, training runs, and model delivery.')),
        item(pair('Kontrollierter Modellexport', 'Controlled model export'), pair('Artefakte und Prüfsummen im Manifest erfassen und den Export für autorisierte Empfänger freigeben.', 'List artifacts and checksums in a manifest and approve the export for authorized recipients.')),
        item(pair('Schutz von Trainingsdaten', 'Training data protection'), pair('Daten minimieren, sensible Einträge entfernen und Aufbewahrung, Zugriff, Backups und Löschung für Datensätze, Logs und Checkpoints festlegen.', 'Minimize data, remove sensitive records, and define retention, access, backup, and deletion for datasets, logs, and checkpoints.')),
      ],
      links: [link(pair('Datenschutzerklärung der Website', 'Website privacy notice'), '../privacy/')],
    }),
  ],
);

const hardware = page(
  pair('Systemanforderungen', 'System requirements'),
  pair('Hardware nach Modell und Aufgabe planen.', 'Size hardware by model and workload.'),
  pair('Inferenz und Training beanspruchen Hardware unterschiedlich. Mit dem Rechner kannst du die Größenordnung für typische Konfigurationen abschätzen. Validierte Produktanforderungen werden mit einem Software-Release veröffentlicht.', 'Inference and training place different demands on hardware. Use the calculator to estimate the scale of typical configurations. Validated product requirements will be published with a software release.'),
  [
    section('calculator', pair('Hardwarebedarf abschätzen', 'Hardware sizing calculator'), {
      widget: 'hardware',
      note: pair('Schätzung für die Planung. Laufzeit, Kontextlänge, Batch-Größe, Optimierer, Treiber und Offloading können den tatsächlichen Bedarf deutlich verändern.', 'Planning estimate. Runtime, context length, batch size, optimizer, drivers, and offloading can substantially change actual requirements.'),
    }),
    section('resources', pair('Rechenleistung und Speicher einordnen', 'Map compute and storage resources'), {
      items: [
        item(pair('CPU und Arbeitsspeicher', 'CPU and RAM'), pair('Dokumentenimport, Vorverarbeitung, Ladepuffer und CPU-Offloading benötigen eigenen Arbeitsspeicher. Parallelisierung und Datensatzgröße beeinflussen den Bedarf.', 'Document ingestion, preprocessing, load buffers, and CPU offloading need host memory. Parallelism and dataset size affect demand.')),
        item(pair('GPU und VRAM', 'GPU and VRAM'), pair('Rechne zu den Gewichten zusätzlichen Speicher für Laufzeitpuffer, den KV-Cache oder Aktivierungen. Training kann auch Gradienten und Optimiererzustände benötigen.', 'Allow memory beyond weights for runtime buffers, the KV cache, or activations. Training may also need gradients and optimizer state.')),
        item(pair('Speicherplatz', 'Storage'), pair('Plane Platz für Originalgewichte, quantisierte Varianten, Datensätze, Zwischenstände, Logs und Sicherungen ein.', 'Include space for original weights, quantized variants, datasets, checkpoints, logs, and backups.')),
        item(pair('NVIDIA-Treiber und CUDA', 'NVIDIA drivers and CUDA'), pair('Treiber, GPU-Architektur, CUDA und Trainingsbibliotheken müssen zusammenpassen. Prüfe die Kompatibilität der konkreten Worker-Umgebung.', 'Check compatibility between the driver, GPU architecture, CUDA, and training libraries in the actual worker environment.')),
      ],
    }),
    section('workers', pair('Windows, WSL2 und entfernte Worker', 'Windows, WSL2, and remote workers'), {
      items: [
        item('Windows', pair('Vorgesehen als Desktop-Umgebung zum Konfigurieren, Verwalten und Testen.', 'Planned desktop environment for configuration, management, and testing.')),
        item('WSL2', pair('Eine Option für eine lokale Linux-Trainingsumgebung unter Windows mit kompatibler GPU-Anbindung.', 'An option for a local Linux training environment on Windows with compatible GPU access.')),
        item(pair('Linux-Trainingsworker', 'Linux training worker'), pair('Eine separate Trainingsumgebung kann Python-, Bibliotheks- und Treiberversionen reproduzierbar pflegen.', 'A dedicated training environment can pin and reproduce Python, library, and driver versions.')),
        item(pair('Entfernter GPU-Server', 'Remote GPU server'), pair('Berücksichtige Übertragungszeiten, Speicherort, Zugriffsrechte, Ressourcenplanung und Rückgabe der Checkpoints.', 'Account for transfer times, storage location, permissions, resource scheduling, and checkpoint return.')),
      ],
      links: [link(pair('NVIDIA CUDA unter WSL', 'NVIDIA CUDA on WSL'), 'https://docs.nvidia.com/cuda/wsl-user-guide/index.html')],
    }),
  ],
);

const docs = page(
  pair('Dokumentation', 'Documentation'),
  pair('Technische Dokumentation', 'Technical documentation'),
  pair('Dieser Leitfaden beschreibt die vorgesehene Architektur und hilft bei der Vorbereitung eigener Modellprojekte. Installationsschritte, Kompatibilitätsangaben und Schnittstellen werden zusammen mit einer freigegebenen Softwareversion ergänzt.', 'This guide describes the planned architecture and helps you prepare model projects. Installation steps, compatibility details, and interfaces will accompany an approved software release.'),
  [
    section('getting-started', pair('Erste Schritte', 'Getting started'), {
      body: pair('Definiere zuerst Aufgabe, Zielgruppe, Antwortformat und zulässige Daten. Wähle anschließend ein geeignetes Basismodell und prüfe eine kleine, getrennte Menge realistischer Testfälle. Entscheide auf dieser Basis, ob ein Fachprofil, ein Wissensindex oder Training sinnvoll ist.', 'Start by defining the task, audience, response format, and allowed data. Choose a suitable base model and test a small held-out set of realistic cases. Use the results to decide whether you need a domain profile, retrieval, or training.'),
      links: [link(pair('Plattformübersicht', 'Platform overview'), '../platform/')],
    }),
    section('installation', pair('Installation', 'Installation'), {
      body: hasInstaller
        ? pair('Prüfe vor der Installation die Systemanforderungen, Dateigröße und SHA-256-Prüfsumme anhand des Release-Eintrags. Die Hinweise im Release-Eintrag gelten für die dort aufgeführte Version.', 'Before installation, verify the system requirements, file size, and SHA-256 checksum against the release entry. Use the instructions listed for that version.')
        : pair('Die Windows-Anwendung ist als eigenständig startbares Produkt vorgesehen. Installationsanleitung, unterstützte Windows-Versionen und Installationsparameter werden mit dem ersten freigegebenen Installer veröffentlicht. Prüfe dann Herkunft, Dateigröße und SHA-256-Prüfsumme anhand des Release-Eintrags.', 'The Windows application is planned as a standalone product. Installation instructions, supported Windows versions, and installation parameters will accompany the first approved installer. Verify the source, file size, and SHA-256 checksum against the release entry.'),
      links: [link(pair('Downloadstatus', 'Download status'), '../download/')],
    }),
    section('requirements', pair('Systemanforderungen', 'System requirements'), {
      body: pair('Plane GPU-Speicher, Arbeitsspeicher und Ablageplatz getrennt. Prüfe beim Training zusätzlich Treiber, CUDA, Kontextlänge und Worker-Umgebung. Dokumentiere die tatsächliche Konfiguration zusammen mit den Messergebnissen eines Testlaufs.', 'Plan GPU memory, system memory, and disk space separately. For training, also verify drivers, CUDA, sequence length, and the worker environment. Record the actual configuration alongside measurements from a trial run.'),
      links: [link(pair('Hardware-Rechner', 'Hardware calculator'), '../hardware/#calculator')],
    }),
    section('base-models', pair('Basismodelle', 'Base models'), {
      body: pair('Erfasse Modellkennung, Revision, Architektur, Lizenz, Tokenizer, Chatvorlage und Quantisierung. Verwende für Training und Evaluation dieselbe eindeutig referenzierte Basis. Kontrolliere vor der Weitergabe, welche Lizenzbedingungen für Gewichte und Adapter gelten.', 'Record the model ID, revision, architecture, license, tokenizer, chat template, and quantization. Use an explicitly identified base for training and evaluation. Before distribution, verify the licensing terms for weights and adapters.'),
      links: [link(pair('Modellfamilien und Integrationsstand', 'Model families and integration status'), '../models/')],
    }),
    section('ollama', pair('Ollama', 'Ollama'), {
      body: pair('Ollama ist eine optionale Inferenzlaufzeit. Prüfe vor dem Import die unterstützte Architektur, das Artefaktformat und die im Modelfile referenzierten Dateien. Vergleiche nach dem Laden bekannte Antworten mit der freigegebenen Testmenge.', 'Ollama is an optional inference runtime. Before import, verify the model architecture, artifact format, and files referenced by the Modelfile. After loading, compare responses on the approved test set.'),
      links: [link(pair('Ollama Importdokumentation', 'Ollama import documentation'), 'https://docs.ollama.com/import')],
    }),
    section('openai', pair('OpenAI', 'OpenAI'), {
      body: pair('Für gehostete Inferenz ist ein OpenAI-Zugang vorgesehen. Bewahre API-Schlüssel serverseitig auf und prüfe vor der Anbindung, welche Inhalte an den Anbieter übertragen werden dürfen. Gehostete proprietäre Modelle sind an ihren Dienst gebunden.', 'OpenAI access is planned for hosted inference. Store API keys on the server and verify which content may be transmitted to the provider before integration. Proprietary hosted models are tied to their service.'),
    }),
    section('qdrant', pair('Qdrant', 'Qdrant'), {
      body: pair('Für einen Pilotversuch lege Modell und Version der Embeddings fest. Definiere die Vektordimension und das Suchverfahren passend zu diesen Repräsentationen. Prüfe Metadatenfilter und Projektgrenzen bei der Suche mit Testkonten.', 'For a pilot, pin the model and version for embeddings. Choose vector dimensions and retrieval settings for those representations. Verify metadata filters and project boundaries using test accounts.'),
      links: [link(pair('Qdrant-Dokumentation', 'Qdrant documentation'), 'https://qdrant.tech/documentation/overview/')],
    }),
    section('knowledge-bases', pair('Wissensdatenbanken', 'Knowledge bases'), {
      body: pair('Verknüpfe jeden Textabschnitt mit Quelldokument, Revision, Position und Freigabe. Halte Zuständigkeit und Aktualisierung fest. Teste Quellenanzeige, Zugriffsbeschränkung und das Verhalten bei fehlenden Treffern.', 'Link each passage to its source document, revision, location, and approval. Assign an owner and an update process. Test citations, access controls, and behavior when no relevant source is found.'),
      links: [link(pair('Knowledge Center', 'Knowledge Center'), '../knowledge/')],
    }),
    section('datasets', pair('Trainingsdaten', 'Training datasets'), {
      body: pair('Dokumentiere Herkunft, Freigabe, Datenformat und Versionsstand. Entferne Duplikate und ungeeignete personenbezogene oder vertrauliche Einträge. Trenne Training und Evaluation so, dass zusammengehörige Beispiele keinen Vergleich verzerren.', 'Document provenance, approvals, format, and version. Remove duplicates and unsuitable personal or confidential material. Split training and evaluation so related examples cannot distort the comparison.'),
    }),
    section('fine-tuning', pair('Fine-Tuning', 'Fine-tuning'), {
      body: pair('Formuliere ein messbares Trainingsziel und vergleiche ein unverändertes Basismodell mit der trainierten Variante. Dokumentiere Datensatz, Lernrate, Epochen, Seed, Bibliotheksversionen und Checkpoints. Wiederhole die Prüfung bei einer anderen Quantisierung oder Laufzeit.', 'Define a measurable training objective and compare the baseline against the trained variant. Record the dataset, learning rate, epochs, seed, library versions, and checkpoints. Repeat the evaluation after changing quantization or runtime.'),
      links: [link(pair('Trainingsmethoden', 'Training methods'), '../training/#methods')],
    }),
    section('lora', pair('LoRA', 'LoRA'), {
      body: pair('Halte Basisrevision, Zielmodule und Adapter-Rang fest. Teste den geladenen Adapter zunächst in der Trainingsumgebung und anschließend in der Laufzeit, für die das Artefakt freigegeben werden soll.', 'Record the base revision, target modules, and adapter rank. Test the loaded adapter in the training environment and then in the runtime selected for release.'),
      links: [link(pair('PEFT LoRA-Referenz', 'PEFT LoRA reference'), 'https://huggingface.co/docs/peft/package_reference/lora')],
    }),
    section('qlora', pair('QLoRA', 'QLoRA'), {
      body: pair('Dokumentiere die Quantisierung der eingefrorenen Basis separat vom Präzisionsformat der Adapter. Prüfe Speicherverbrauch mit der geplanten Sequenzlänge und tatsächlichen Batch-Größe.', 'Record the quantization of the frozen base separately from adapter precision. Check memory use with the planned sequence length and actual batch size.'),
      links: [link(pair('PEFT Quantisierungsleitfaden', 'PEFT quantization guide'), 'https://huggingface.co/docs/peft/main/developer_guides/quantization')],
    }),
    section('serving', pair('Modellbereitstellung', 'Model deployment'), {
      body: pair('Wähle die Zielumgebung anhand von Modellformat, erlaubtem Datenpfad und Kapazität. Prüfe eine bereitgestellte Modellversion anhand reproduzierbarer Eingaben und dokumentiere die vorherige Version für einen Rückwechsel.', 'Choose a target based on model format, permitted data flow, and capacity. Verify the deployed revision against reproducible inputs and record the previous revision for rollback.'),
      links: [link(pair('Zielumgebungen', 'Deployment targets'), '../deployment/#targets')],
    }),
    section('export', pair('Modellexport', 'Model export'), {
      body: pair('Lege fest, ob der Empfänger einen Adapter, zusammengeführte Gewichte oder eine laufzeitspezifische Variante benötigt. Erfasse Lizenz, Modellrevision und Prüfsummen. Teste den Import im Zielsystem.', 'Determine whether the recipient needs an adapter, merged weights, or a runtime-specific variant. Record the license, model revision, and checksums. Test import on the target system.'),
      links: [link(pair('Exportformate', 'Export formats'), '../deployment/#formats')],
    }),
    section('player', pair('WERK-AI Player', 'WERK-AI Player'), {
      body: pair('Der Player ist als Ziel für WERK-AI-Modellpakete vorgesehen. Das Paketmanifest und die kompatiblen Laufzeitversionen werden mit einer freigegebenen Anwendung dokumentiert.', 'The Player is planned as a target for WERK-AI model packages. The package manifest and supported runtime versions will be documented with an approved application release.'),
    }),
    section('api', pair('API-Dokumentation', 'API documentation'), {
      body: pair('Eine API ist für Integrationen vorgesehen. Der Spezifikationsbereich nimmt später versionierte Endpunkte, Authentifizierung, Fehlermodelle und Beispiele auf. Es gibt derzeit keine bestätigte öffentliche Produkt-API-Spezifikation.', 'An API is planned for integrations. This section will document versioned endpoints, authentication, error formats, and examples. A public product API specification has yet to be confirmed.'),
    }),
    section('troubleshooting', pair('Fehlerbehebung', 'Troubleshooting'), {
      items: [
        item(pair('Modell lädt nicht', 'Model fails to load'), pair('Prüfe Architektur, Revision, Tokenizer, Dateiformat und freien Speicher. Vergleiche die Laufzeitversion mit der Modellkarte.', 'Check architecture, revision, tokenizer, file format, and free memory. Compare the runtime version with the model card.')),
        item(pair('Training überschreitet den Speicher', 'Training runs out of memory'), pair('Protokolliere Kontextlänge, Batch-Größe, Gradientenakkumulation, Präzision und GPU-Belegung. Teste eine kleinere Konfiguration unter sonst gleichen Bedingungen.', 'Record sequence length, batch size, gradient accumulation, precision, and GPU utilization. Test a smaller configuration with other conditions held constant.')),
        item(pair('Quellen fehlen in Antworten', 'Answers lack citations'), pair('Prüfe Freigabestatus, Metadatenfilter, Embedding-Version und Trefferliste für dieselbe Eingabe.', 'Check approval status, metadata filters, embedding version, and retrieved passages for the same query.')),
      ],
    }),
  ],
);

const download = page(
  pair('Download', 'Download'),
  pair('WERK-AI Studio für Windows', 'WERK-AI Studio for Windows'),
  hasInstaller
    ? pair('Wähle die freigegebene Version für deine Umgebung. Jeder Release-Eintrag enthält Versionshinweise, Systemanforderungen und eine Prüfsumme.', 'Choose an approved release for your environment. Each entry includes release notes, system requirements, and a checksum.')
    : pair('Ein öffentlicher Windows-Installer ist derzeit nicht freigegeben. Die technische Dokumentation beschreibt die Architektur und hilft bei der Vorbereitung eigener Modellprojekte.', 'A public Windows installer has yet to be approved. The technical documentation describes the architecture and helps you prepare your own model projects.'),
  [
    section('releases', pair('Release-Übersicht', 'Release overview'), {
      widget: 'download',
      items: [
        ['installer', item(pair('Windows-Installer', 'Windows installer'), pair('Der vorgesehene Dateiname ist WERK-AI-Setup.exe.', 'The planned file name is WERK-AI-Setup.exe.'), noRelease)],
        ['portable', item(pair('Portable Version', 'Portable edition'), pair('Eine direkt startbare Variante mit dem vorgesehenen Dateinamen WERK-AI.exe wird erst nach Bestätigung der Verfügbarkeit angeboten.', 'A directly executable variant with the planned file name WERK-AI.exe will be offered after availability is confirmed.'), noRelease)],
        ['sample', item(pair('Beispiel-Modellpakete', 'Sample model packages'), pair('Beispiele können nach Prüfung der Paketkompatibilität und Weitergaberechte veröffentlicht werden.', 'Samples can be published after reviewing package compatibility and redistribution rights.'), noRelease)],
      ].filter(([type]) => !releases.some((release) => release.type === type)).map(([, card]) => card),
      note: pair('Ein freigegebener Download erhält Versionsnummer, Veröffentlichungsdatum, Dateigröße, Systemanforderungen, Änderungsindex, SHA-256-Prüfsumme und Lizenzinformationen.', 'An approved download will list its version, date, file size, system requirements, changelog, SHA-256 checksum, and licensing information.'),
      links: [
        link(pair('Technische Dokumentation öffnen', 'Open technical documentation'), '../docs/'),
        link(pair('Early-Access-Anfrage', 'Early access inquiry'), '../contact/?topic=early-access'),
      ],
    }),
  ],
);

const contact = page(
  pair('Kontakt', 'Contact'),
  pair('Sprich mit uns über deinen Anwendungsfall.', 'Tell us about your use case.'),
  pair('Beschreibe, welche Aufgabe du mit eigenen Modellen lösen möchtest, wo die Verarbeitung stattfinden soll und in welcher Phase dein Vorhaben ist.', 'Describe the task you want to solve with your own models, where processing should take place, and the stage of your project.'),
  [
    section('request', pair('Produktanfrage', 'Product inquiry'), {
      widget: 'contact',
      body: pair('Eine kurze Beschreibung reicht für die erste Einordnung. Verwende allgemeine Angaben zu Datenarten und Infrastruktur. Zugangsdaten, vertrauliche Produktionsdaten und personenbezogene Beispieldaten gehören in einen vereinbarten sicheren Austausch.', 'A short description is enough for an initial review. Use general details on data types and infrastructure. Reserve credentials, confidential production data, and personal sample data for an agreed secure channel.'),
      links: [link(pair('Datenschutzerklärung', 'Privacy notice'), '../privacy/')],
    }),
  ],
);

const editions = [
  item('Developer', pair('Lokale Modellverwaltung, Testumgebung und eigener Trainingsaufbau.', 'Local model management, testing, and a user-managed training environment.'), editionConfig.developer ? undefined : planned),
  item('Professional', pair('Wissensverwaltung, Kundenmodelle und Remote Training.', 'Knowledge management, customer models, and remote training.'), editionConfig.professional ? undefined : planned),
  item('Enterprise', pair('Unternehmensintegration, Betriebsanforderungen und technischer Support.', 'Enterprise integration, operational requirements, and technical support.'), editionConfig.enterprise ? undefined : planned),
];

const licenses = page(
  pair('Lizenzen', 'Licensing'),
  pair('Produktvarianten und Lizenzinformationen', 'Product editions and licensing'),
  Object.values(editionConfig).some(Boolean)
    ? pair('Vergleiche die aufgeführten Produktvarianten und beschreibe bei Bedarf deine betrieblichen Anforderungen in einer Produktanfrage.', 'Compare the listed product editions and describe your operational requirements in a product inquiry if needed.')
    : pair('Produktvarianten, Leistungsumfang und Preise werden mit einer kommerziellen Freigabe veröffentlicht. Produktanfragen können zur Klärung konkreter Anforderungen dienen.', 'Product editions, scope, and pricing will be published with commercial availability. A product inquiry can help clarify specific requirements.'),
  [
    section('editions', pair('Produktvarianten im Überblick', 'Product editions at a glance'), {
      items: editions,
      links: [link(pair('Produktanfrage', 'Product inquiry'), '../contact/')],
    }),
    section('third-party', pair('Modelle, Datensätze und Drittsoftware', 'Models, datasets, and third-party software'), {
      body: pair('Für Modellgewichte, Adapter, Trainingsdaten und Bibliotheken gelten jeweils die Bedingungen ihrer Herausgeber. Prüfe jede Variante und Revision auf Nutzungs- und Weitergaberechte. Freigegebene Softwarepakete erhalten ihre eigenen Lizenzhinweise und Drittanbieterangaben.', 'Model weights, adapters, training data, and libraries are governed by their publishers’ terms. Review usage and redistribution rights for each variant and revision. Approved software packages will include their own license and third-party notices.'),
    }),
    section('terms', pair('Nutzungsbedingungen', 'Terms of use'), {
      body: pair('Für Geschäftskunden gelten die AGB der step2part GmbH, wenn sie in den Vertrag einbezogen werden. Nutzungsumfang, Preise und Support ergeben sich aus dem jeweiligen Angebot und den vereinbarten Produktlizenzen.', 'The terms and conditions of step2part GmbH apply to business customers when incorporated into the contract. The offer and agreed product licences define the scope of use, prices and support.'),
      links: [link(pair(terms.title('de'), terms.title('en')), pair(href('de', 'agb'), href('en', 'agb')))],
    }),
  ],
);

const imprint = page(
  pair('Impressum', 'Legal notice'),
  pair('Impressum', 'Legal notice'),
  pair('Entwurf. Die Pflichtangaben zum Diensteanbieter sind vor einer öffentlichen Veröffentlichung zu ergänzen und zu prüfen.', 'Draft. The mandatory service provider details must be completed and reviewed before public release.'),
  [
    section('operator', pair('Anbieter und Kontakt', 'Provider and contact'), {
      items: [
        item(pair('Name, Rechtsform und Anschrift', 'Name, legal form, and address'), pair('Vor Veröffentlichung zu ergänzen.', 'To be completed before publication.')),
        item(pair('Vertretungsberechtigte und Erreichbarkeit', 'Authorized representatives and contact details'), pair('Vor Veröffentlichung zu ergänzen.', 'To be completed before publication.')),
        item(pair('Register, Aufsicht und Kennnummern', 'Register, supervisory authority, and identification numbers'), pair('Zusätzliche Pflichtangaben nach Prüfung des Betreibers ergänzen, soweit anwendbar.', 'Add any further mandatory disclosures after the operator review, where applicable.')),
      ],
      links: [link(pair('§ 5 Digitale-Dienste-Gesetz', 'Section 5 of the German Digital Services Act'), 'https://www.gesetze-im-internet.de/ddg/__5.html')],
    }),
    section('brand', pair('Wortmarke und Produktansichten', 'Wordmark and product views'), {
      body: pair('Die WERK-AI-Studio-Wortmarke dieser Website ist ein Designvorschlag. Die gezeigten Produktoberflächen sind illustrative Vorschauen. Markenprüfung und gegebenenfalls erforderliche Freigaben stehen vor der Veröffentlichung aus.', 'The WERK-AI Studio wordmark on this site is a design proposal. The product interfaces shown are illustrative previews. Trademark review and any required approval are pending before publication.'),
    }),
  ],
);

const privacy = page(
  pair('Datenschutzerklärung', 'Privacy notice'),
  pair('Datenschutzerklärung', 'Privacy notice'),
  pair('Entwurf für die Website. Vor Veröffentlichung müssen die Angaben zu Betreiber, Verantwortlichkeit, tatsächlichem Hosting und Datenverarbeitung ausgefüllt und geprüft werden.', 'Draft for this website. The operator, controller, actual hosting, and data processing details must be completed and reviewed before publication.'),
  [
    section('controller', pair('Verantwortlichkeit und Betroffenenrechte', 'Controller and data subject rights'), {
      body: pair('Vor Veröffentlichung sind die Kontaktdaten der verantwortlichen Stelle, gegebenenfalls des Datenschutzbeauftragten und der Aufsichtsbehörde zu ergänzen. Die endgültige Erklärung beschreibt die anwendbaren Rechte und den Weg, sie auszuüben.', 'Before publication, complete the contact details of the controller, data protection officer where applicable, and supervisory authority. The final notice will describe applicable rights and how to exercise them.'),
      links: [link(pair('EU-Datenschutz-Grundverordnung', 'EU General Data Protection Regulation'), pair(
        'https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32016R0679',
        'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32016R0679',
      ))],
    }),
    section('hosting', pair('Aufruf der Website', 'Website access'), {
      body: pair('Beim Abruf verarbeitet die Serverinfrastruktur technisch erforderliche Verbindungsdaten. Bei der Freigabe sind Hosting-Anbieter, Verarbeitungsorte, Umfang der Protokollierung, Empfänger, Rechtsgrundlage und Aufbewahrungsdauer nach der tatsächlichen Konfiguration anzugeben.', 'The server infrastructure processes connection data required to deliver the site. Before release, specify the hosting provider, processing locations, logs, recipients, legal basis, and retention based on the actual configuration.'),
    }),
    section('requests', pair('Produktanfragen', 'Product inquiries'), {
      body: pair('Ist das Formular aktiviert, werden übermittelte Kontaktangaben und Nachrichten zur Bearbeitung auf dem Server gespeichert. Eine automatische Weiterleitung ist standardmäßig deaktiviert. Verantwortlichkeit, Rechtsgrundlage, Zugriffsberechtigte und Löschfristen sind vor der Aktivierung für den öffentlichen Betrieb zu dokumentieren.', 'When the form is enabled, submitted contact details and messages are stored on the server for review. Automatic forwarding is disabled by default. Document the controller, legal basis, authorized recipients, and retention before enabling the form for public use.'),
    }),
    section('cookies', pair('Cookies und Tracking', 'Cookies and tracking'), {
      body: pair('Die Standardversion bindet keine Analyse- oder Werbetracker ein. Bei späteren Änderungen sind Cookies, ähnliche Speichertechniken und gegebenenfalls erforderliche Einstellungen anhand der tatsächlichen Dienste zu prüfen.', 'The default version includes no analytics or advertising trackers. If services change, review cookies, similar storage technologies, and any required controls based on the services actually used.'),
    }),
  ],
);

export const pages = {
  platform,
  models,
  training,
  knowledge,
  deployment,
  'use-cases': useCases,
  docs,
  download,
  contact,
  security,
  hardware,
  licenses,
  imprint,
  privacy,
  agb: page(pair(terms.label('de'), terms.label('en')), pair(terms.title('de'), terms.title('en')),
    pair(terms.description('de'), terms.description('en')), []),
};

const publicOperator = 'step2part GmbH, Gewerbestraße 9, 26316 Varel';
const projectEmail = 'carsten@step2part.de';
const privacyEmail = 'office@step2part.de';
const projectLink = link(pair(projectEmail, projectEmail), 'mailto:' + projectEmail);
const privacyLink = link(pair(privacyEmail, privacyEmail), 'mailto:' + privacyEmail);

export const publicPages = {
  contact: page(
    pair('Kontakt', 'Contact'),
    pair('Sprich mit uns über deinen Anwendungsfall.', 'Tell us about your use case.'),
    pair('Beschreibe, welche Aufgabe du mit eigenen Modellen lösen möchtest und wo die Verarbeitung stattfinden soll.', 'Describe the task you want to solve with your own models and where processing should take place.'),
    [section('request', pair('Produktanfrage per E-Mail', 'Product inquiry by email'), {
      body: pair(
        'Dein Projektkontakt ist Carsten Glaesener. Für die erste Einordnung reichen allgemeine Angaben zu den Anforderungen, Datenarten und zur Infrastruktur. Vertrauliche Unterlagen kannst du nach Absprache über einen geeigneten Weg austauschen. Eine Anfrage erteilt keinen Auftrag.',
        'Your project contact is Carsten Glaesener. For an initial review, describe your requirements, data types and infrastructure in general terms. Agree a suitable transfer method before sharing confidential material. An inquiry does not place an order.'),
      links: [projectLink, link(pair('Datenschutzerklärung', 'Privacy notice'), '../privacy/')],
    })],
  ),
  imprint: page(
    pair('Impressum', 'Legal notice'),
    pair('Impressum', 'Legal notice'),
    pair('Anbieterkennzeichnung für WERK-AI Studio.', 'Website operator for the WERK-AI Studio website.'),
    [
      section('operator', pair('Anbieterin gemäß § 5 DDG', 'Website operator under section 5 DDG'), {
        body: pair(`${publicOperator}, Deutschland. Vertreten durch Geschäftsführerin Melanie Maiolo.`, `${publicOperator}, Germany. Represented by managing director Melanie Maiolo.`),
      }),
      section('contact', pair('Kontakt', 'Contact'), {
        body: pair('Projektkontakt Carsten Glaesener.', 'Project contact Carsten Glaesener.'),
        links: [projectLink, link(pair('+49 4451 973 18 10', '+49 4451 973 18 10'), 'tel:+4944519731810')],
      }),
      section('register', pair('Register und Umsatzsteuer', 'Commercial register and VAT'), {
        body: pair(
          'Amtsgericht Oldenburg (Oldenburg), HRB 221163. Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG DE369833166.',
          'Local Court of Oldenburg (Oldenburg), HRB 221163. VAT identification number under section 27a UStG DE369833166.'),
      }),
    ],
  ),
  privacy: page(
    pair('Datenschutzerklärung', 'Privacy notice'),
    pair('Datenschutzerklärung', 'Privacy notice'),
    pair('Diese Hinweise gelten für den öffentlichen Webauftritt von WERK-AI Studio und für Produktanfragen.', 'This notice covers the public WERK-AI Studio website and product inquiries.'),
    [
      section('controller', pair('Verantwortliche Stelle', 'Data controller'), {
        body: pair(`${publicOperator}, Deutschland. Für Datenschutzanliegen erreichen Sie uns unter dieser E-Mail-Adresse.`, `${publicOperator}, Germany. Contact us at this email address for privacy matters.`),
        links: [privacyLink],
      }),
      section('hosting', pair('Hosting und Auslieferung', 'Hosting and delivery'), {
        body: pair(
          'Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, USA, betreibt das Hosting und Auslieferungsnetz. Bei einem Aufruf verarbeitet Netlify Daten wie IP-Adresse, Zeitpunkt, angeforderte Ressource und Antwortstatus sowie vom Browser mitgesendete Angaben wie Browserkennung und verweisende Adresse. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt in der zuverlässigen Bereitstellung, Fehlerdiagnose und Abwehr von Missbrauch.',
          'Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, USA, provides hosting and content delivery. When serving requests, Netlify processes data such as the IP address, request time, requested resource and response status, as well as browser information and the referring address when supplied. Our legitimate interests under Article 6(1)(f) GDPR are reliable delivery, fault diagnosis and protection against misuse.'),
      }),
      section('transfers', pair('Protokolle und Drittlandübermittlung', 'Logs and international transfers'), {
        body: pair(
          ['Netlifys veröffentlichte Bedingungen sehen für CDN-Verkehrs- und Zugriffsprotokolle 30 Tage Online-Speicherung und bis zu 13 Monate Archivierung vor. Für Sicherheits- und Missbrauchsprotokolle nennen sie 365 Tage online und bis zu sechs Jahre im Archiv.',
            'Netlify und seine Hosting-Unterauftragsverarbeiter können Zugriffsdaten auch außerhalb des EWR, unter anderem in den USA, verarbeiten. Netlifys Bedingungen beschreiben das EU–US Data Privacy Framework, soweit anwendbar, und die EU-Standardvertragsklauseln für davon erfasste Übermittlungen. Informationen und eine Kopie der einschlägigen Garantien können Sie über unseren Datenschutzkontakt anfragen.'],
          ['Netlify’s published terms specify 30 days online and up to 13 months in archives for CDN traffic and access logs. For security and abuse logs they specify 365 days online and up to six years in archives.',
            'Netlify and its hosting subprocessors can process request data outside the EEA, including in the United States. Netlify’s terms describe the EU–US Data Privacy Framework where it applies and the EU Standard Contractual Clauses for transfers covered by those clauses. You can ask our privacy contact for information and a copy of the applicable safeguards.']),
        links: [
          link(pair('Netlify-Auftragsverarbeitung und Protokollfristen', 'Netlify data processing and log retention'), 'https://www.netlify.com/pdf/netlify-dpa.pdf#page=17'),
          link(pair('Netlify-Unterauftragsverarbeiter', 'Netlify subprocessors'), 'https://www.netlify.com/trust-center/'),
        ],
      }),
      section('widgets', pair('Interaktive Vorschauen und externe Links', 'Interactive previews and external links'), {
        body: pair(
          'Trainingskonfiguration und Hardware-Rechner berechnen ihre Beispiele im Browser. Dabei werden keine Eingaben an den Website-Server oder einen KI-Dienst gesendet. Der Webauftritt verwendet keine Analyse- oder Werbecookies und lädt keine Tracking-Skripte oder eingebetteten Fremddienste. Wenn Sie einem externen Link folgen, gelten die Datenschutzhinweise des jeweiligen Anbieters.',
          'The training configurator and hardware calculator run their examples in your browser. They send no input to the website server or an AI service. The website uses no analytics or advertising cookies, tracking scripts or embedded external services. If you follow an external link, that provider’s privacy notice applies.'),
      }),
      section('requests', pair('Produktanfragen per E-Mail', 'Product inquiries by email'), {
        body: pair(
          ['Sie können uns per E-Mail kontaktieren. Die statische Website nimmt keine Kontaktformular-Daten oder Dateien entgegen. Wenn Sie uns schreiben, verarbeiten wir Ihre Absenderadresse und die für Ihr Anliegen mitgeteilten Angaben, um Ihnen zu antworten und mögliche Projekte zu klären. Geben Sie die für eine Antwort notwendigen Daten an und stimmen Sie einen sicheren Übertragungsweg für vertrauliche Unterlagen vorab ab.',
            'Bei vorvertraglichen Maßnahmen auf Ihre Anfrage oder zur Erfüllung eines Vertrags mit Ihnen stützen wir uns auf Art. 6 Abs. 1 lit. b DSGVO. Sonstige Anfragen, etwa im Namen eines Unternehmens, bearbeiten wir aufgrund unseres berechtigten Interesses an geschäftlicher Kommunikation nach Art. 6 Abs. 1 lit. f DSGVO. Die zuständigen Beschäftigten und die für die E-Mail-Übermittlung und -Verwaltung eingesetzten Dienstleister können die Angaben erhalten. Die Speicherdauer richtet sich nach der Anfrage und einer daraus entstehenden Geschäftsbeziehung. Gesetzliche Aufbewahrungspflichten nach Art. 6 Abs. 1 lit. c DSGVO oder die Durchsetzung von Rechtsansprüchen können eine weitere Aufbewahrung erfordern.'],
          ['You can contact us by email. This static website does not accept form submissions or files. If you email us, we process your email address and the information you provide to respond and clarify possible projects. Provide the information necessary for a reply and agree a secure transfer method in advance for confidential material.',
            'Article 6(1)(b) GDPR applies when you request steps before entering a contract with us or we need the information to perform your contract. For other inquiries, including communications on behalf of an organisation, we rely on our legitimate interest in business communication under Article 6(1)(f) GDPR. The staff responsible for your inquiry and providers used to transmit and operate email may receive the data. We keep it as long as needed for your inquiry and any resulting business relationship. Legal retention duties under Article 6(1)(c) GDPR or the need to establish, exercise or defend legal claims can require longer retention.']),
      }),
      section('rights', pair('Ihre Rechte', 'Your rights'), {
        body: pair(
          'Sie können unter den gesetzlichen Voraussetzungen Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit verlangen. Sie können bei einer Datenschutzaufsichtsbehörde Beschwerde einlegen, etwa beim Landesbeauftragten für den Datenschutz Niedersachsen.',
          'Subject to the applicable requirements, you can request access, rectification, erasure, restriction of processing and data portability. You can complain to a supervisory authority, such as the Lower Saxony data protection authority.'),
        links: [link(pair('Beschwerdestelle Niedersachsen', 'Lower Saxony data protection complaints'), 'https://www.lfd.niedersachsen.de/beschwerde')],
      }),
      section('objection', pair('Ihr Widerspruchsrecht nach Art. 21 DSGVO', 'Your right to object under Article 21 GDPR'), {
        body: pair(
          'Verarbeiten wir Daten auf Grundlage unserer berechtigten Interessen, können Sie aus Gründen, die sich aus Ihrer besonderen Situation ergeben, widersprechen.',
          'Where we process personal data on the basis of legitimate interests, you can object on grounds relating to your particular situation.'),
        links: [privacyLink],
      }),
    ],
  ),
};
