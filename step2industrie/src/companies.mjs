import { readFileSync } from 'node:fs';

const registry = JSON.parse(readFileSync(new URL('../../STEP2_GROUP_REGISTRY.json', import.meta.url), 'utf8'));

// Each profile explains what to include in a first enquiry.
const profiles = {
  step2part: {
    competencies: {
      de: ['CNC-Fräsen und CNC-Drehen', 'Prototypen und Sonderteile', 'Kleinserien und Serienfertigung'],
      en: ['CNC milling and turning', 'Prototypes and special parts', 'Small batches and production runs']
    },
    logo: '/assets/brands/step2part-logo.png',
    enquiry: {
      de: 'Geben Sie Werkstoff, Stückzahl und Termin an und markieren Sie die Passungen in der Zeichnung.',
      en: 'Specify the material, quantity and target date and mark any critical fits on the drawing.'
    }
  },
  step2calc: {
    competencies: {
      de: ['3D-Bauteilanalyse', 'Fertigungsmerkmale', 'CNC-Kalkulation'],
      en: ['3D part analysis', 'Manufacturing features', 'CNC cost estimation']
    },
    logo: '/assets/brands/step2calc-icon.svg',
    logoIsIcon: true,
    enquiry: {
      de: 'Wo prüfen Sie heute die Bearbeitungsmerkmale eines STEP-Modells für Ihr Angebot?',
      en: 'How do you currently check machining features in a STEP model when preparing a quote?'
    }
  },
  step2elox: {
    competencies: {
      de: ['Eloxieren von Aluminium', 'Technische Oberflächen'],
      en: ['Aluminium anodising', 'Technical surfaces']
    },
    logo: '/assets/brands/step2elox-logo.png',
    enquiry: {
      de: 'Nennen Sie Legierung und Farbton. Welche Flächen müssen nach der Behandlung maßhaltig sein?',
      en: 'Specify the alloy and colour. Which surfaces must meet a particular tolerance after finishing?'
    }
  },
  step2automation: {
    competencies: {
      de: ['Industrierobotik', 'Sondermaschinenbau', 'Maschinenbeschickung'],
      en: ['Industrial robotics', 'Special-purpose machinery', 'Machine tending']
    },
    enquiry: {
      de: 'Wie liegt das Rohteil bereit und wie soll der Roboter es in der Maschine positionieren?',
      en: 'How is the blank presented and how should the robot position it in the machine?'
    }
  },
  'werk-core': {
    enquiry: {
      de: 'Beschreiben Sie einen Ablauf. Wer prüft den Vorgang, wer gibt ihn frei und welche Unterlagen braucht das Team?',
      en: 'Describe a workflow. Who reviews it, who approves it and which documents does the team need?'
    },
    competencies: {
      de: ['Digitale Arbeitsabläufe', 'Aufgaben und Freigaben', 'Industrielle Prozessdaten'],
      en: ['Digital workflows', 'Tasks and approvals', 'Industrial process data']
    }
  },
  'werk-ai-studio': {
    enquiry: {
      de: 'Welche Aufgabe soll das Modell lösen und wie würden Sie die Qualität der Antworten prüfen?',
      en: 'What task should the model perform and how would you assess the quality of its answers?'
    },
    competencies: {
      de: ['Training von Sprachmodellen', 'Modellbewertung', 'Modellbereitstellung'],
      en: ['Language model training', 'Model evaluation', 'Model deployment']
    }
  },
  'werk-ai-player': {
    enquiry: {
      de: 'Welche Fragen soll Ihr Team am Windows-Arbeitsplatz mit einem Modellpaket klären?',
      en: 'Which questions should a model package help your team answer on a Windows workstation?'
    },
    competencies: {
      de: ['KI-Modelle am Arbeitsplatz', 'Modellpakete', 'Zugriff auf betriebliches Fachwissen'],
      en: ['AI models in the workplace', 'Model packages', 'Access to in-house expertise']
    }
  }
};

export const companies = Object.entries(profiles).map(([id, profile]) => {
  const entry = registry.companies.find(company => company.id === id);
  if (!entry) throw new Error('Missing STEP2 registry record for ' + id);
  return {
    id,
    name: entry.brand,
    role: entry.role,
    entityType: entry.geo.entityType,
    legalName: entry.legalName,
    operator: entry.operator,
    status: entry.category,
    description: entry.detail,
    shortDescription: entry.description,
    website: entry.website,
    websiteEn: entry.websiteEn,
    englishTargetLanguage: entry.englishTargetLanguage,
    cta: entry.cta,
    contact: entry.contact,
    parentOrganization: entry.parentOrganization,
    operatorLocation: entry.operatorLocation,
    ...profile
  };
});
