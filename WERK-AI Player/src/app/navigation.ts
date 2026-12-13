import routeSlugs from './routes.json';
import siteConfig from './site-config.json';
import groupLinks from './group-links.generated.json';
import type { Language } from './content';

export const slugs = routeSlugs;
export const languages = ['de', 'en'] as const;
export type RouteKey = keyof typeof slugs.de;
export const primary: RouteKey[] = ['home', 'features', 'models', 'useCases', 'privacy', 'gettingStarted', 'download', 'help'];
export const footer: RouteKey[] = ['legal', 'privacyPolicy', 'business', 'licensing', 'terms'];

const labels: Record<Language, Record<RouteKey, string>> = {
  de: {
    home: 'Startseite', features: 'Funktionen', models: 'KI-Modelle', packages: 'Modellpakete',
    useCases: 'Anwendungsbereiche', privacy: 'Datenschutz', gettingStarted: 'Erste Schritte',
    download: 'Download', help: 'Hilfe', inquiry: 'Anfrage', legal: 'Impressum',
    privacyPolicy: 'Datenschutzerklärung', licensing: 'Lizenzinformationen', terms: 'Website- und Angebotsinformationen',
    business: groupLinks.terms.de.label, notFound: 'Seite nicht gefunden'
  },
  en: {
    home: 'Home', features: 'Features', models: 'AI models', packages: 'Model packages', useCases: 'Use cases',
    privacy: 'Data control', gettingStarted: 'Getting started', download: 'Download', help: 'Help',
    inquiry: 'Inquiry', legal: 'Legal notice', privacyPolicy: 'Privacy policy', licensing: 'Licensing',
    terms: 'Website and offer information', business: groupLinks.terms.en.label, notFound: 'Page not found'
  }
};

export const label = (language: Language, page: RouteKey) => labels[language][page];
export const translate = (language: Language, de: string, en: string) => language === 'de' ? de : en;
export const path = (language: Language, page: RouteKey = 'home') => {
  const slug = slugs[language][page];
  return `/${language}/${slug ? slug + '/' : ''}`;
};

export interface Download {
  name: string;
  url: string;
  sha256: string;
}

interface Release {
  version: string;
  date: string;
  windows: string;
  size: string;
  requirements: string;
  changelog: string;
  files: Download[];
}

interface SiteConfig {
  siteUrl: string;
  studioUrl: string | null;
  contactEmail: string | null;
  release: Release | null;
  modelDownloads: Download[];
  licenseTiers: { name: string; description: Record<Language, string> }[];
}

export const site: SiteConfig = siteConfig;
export const overviewUrl = groupLinks.overview;
export const studioUrl = (language: Language) => site.studioUrl || groupLinks.studio[language];
