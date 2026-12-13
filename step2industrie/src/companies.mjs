import { readFileSync } from 'node:fs';

const registry = JSON.parse(readFileSync(new URL('../../STEP2_GROUP_REGISTRY.json', import.meta.url), 'utf8'));

// The local file owns editorial detail and approved artwork for the holding profiles.
const profiles = {
  step2part: {
    competencies: {
      de: ['CNC-Fräsen und CNC-Drehen', 'Prototypen und Sonderteile', 'Kleinserien und Serienfertigung'],
      en: ['CNC milling and turning', 'Prototypes and special parts', 'Small batches and production runs']
    },
    logo: '/assets/brands/step2part-logo.png',
    image: { file: 'mill.webp', width: 840, height: 560 }
  },
  step2calc: {
    competencies: {
      de: ['3D-Bauteilanalyse', 'Fertigungsmerkmale', 'CNC-Kalkulation'],
      en: ['3D part analysis', 'Manufacturing features', 'CNC cost estimation']
    },
    logo: '/assets/brands/step2calc-icon.svg',
    logoIsIcon: true,
    image: { file: 'feature-tree-light.png', width: 1440, height: 1080 }
  },
  step2elox: {
    competencies: {
      de: ['Eloxieren von Aluminium', 'Technische Oberflächen'],
      en: ['Aluminium anodising', 'Technical surfaces']
    },
    logo: '/assets/brands/step2elox-logo.png',
    image: { file: 'aluminium-study-small.webp', width: 650, height: 488 }
  },
  step2automation: {
    competencies: {
      de: ['Industrierobotik', 'Sondermaschinenbau', 'Maschinenbeschickung'],
      en: ['Industrial robotics', 'Special-purpose machinery', 'Machine tending']
    },
    image: { file: 'robot.webp', width: 840, height: 560 }
  },
  'werk-core': {
    competencies: {
      de: ['Digitale Arbeitsabläufe', 'Aufgaben und Freigaben', 'Industrielle Prozessdaten'],
      en: ['Digital workflows', 'Tasks and approvals', 'Industrial process data']
    }
  },
  'werk-ai-studio': {
    competencies: {
      de: ['Training von Sprachmodellen', 'Modellbewertung', 'Modellbereitstellung'],
      en: ['Language model training', 'Model evaluation', 'Model deployment']
    }
  },
  'werk-ai-player': {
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
