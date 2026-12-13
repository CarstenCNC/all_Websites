const { copy } = require('./home');
const { words } = require('./inquiry');
const terms = require('../../scripts/terms.cjs');

const page = (id, group, de, en, extra = {}) => ({ id, group, de, en, ...extra });
const local = (slug, title, description, lead = description) => ({ slug, title, description, lead });

module.exports = [
  page('home', 'home', { ...copy.de, slug: '' }, { ...copy.en, slug: '' }),
  page('solutions', 'solutions',
    local('loesungen', 'Automatisierungslösungen', 'Lösungen für Roboterhandling, CNC-Maschinenbeschickung und Sondermaschinenbau.', 'Die passende Lösung richtet sich nach dem Materialfluss, dem Werkstück und der vorhandenen Anlage.'),
    local('solutions', 'Automation solutions', 'Automation concepts for robotic handling, CNC machine tending and special-purpose machinery.', 'The right solution depends on the workpiece, material flow and equipment already in place.'),
    { related: ['cnc', 'robot-cells', 'handling', 'special-machines', 'engineering', 'projects', 'references', 'technology-partners'] }),
  page('projects', 'solutions',
    local('projekte', 'Projektanwendungen', 'Drei technische Anwendungsbeispiele für CNC-Beladung, Roboterhandling und Kameraprüfung.', 'Diese Beispiele zeigen typische Planungsaufgaben und Entscheidungspunkte für industrielle Automatisierungsprojekte.'),
    local('projects', 'Project applications', 'Three industrial application examples covering CNC tending, robotic handling and camera-based inspection.', 'These examples describe typical planning tasks and decisions in industrial automation projects.'),
    { related: ['cnc', 'handling', 'vision', 'references'] }),
  page('references', 'solutions',
    local('referenzen', 'Referenzen', 'Übersicht zur Freigabe von Projektberichten und zu technischen Anwendungsbeispielen.', 'Hier erscheinen veröffentlichte Projektberichte nach Freigabe. Technische Anwendungsbeispiele finden Sie in der Projektübersicht.'),
    local('case-studies', 'Case studies', 'Case study publication status and technical application examples.', 'Approved project case studies will appear here. See the project overview for technical application examples.'),
    { noindex: true, stagingOnlyNavigation: true, related: ['projects'] }),
  page('technology-partners', 'solutions',
    local('technologiepartner', 'Technologiepartner', 'Herstellerauswahl und Schnittstellen im Automatisierungsprojekt.', 'Welche Komponenten passen, hängt von der Aufgabe und dem Maschinenbestand ab. Für die Auswahl zählen Schnittstellen, Wartbarkeit, Ersatzteilversorgung und der Support über die geplante Betriebsdauer.'),
    local('technology-partners', 'Technology partners', 'Vendor selection and interfaces in industrial automation projects.', 'The application and equipment already in use guide component selection. Look at interfaces, maintainability, spare parts and support throughout the expected service life.'),
    { noindex: true, stagingOnlyNavigation: true, related: ['engineering', 'industrial-networks', 'vision'] }),
  page('careers', 'company',
    local('karriere', 'Karriere', 'Karriereseite von step2automation.', 'Derzeit sind hier keine offenen Stellen veröffentlicht.'),
    local('careers', 'Careers', 'Careers at step2automation.', 'There are currently no vacancies listed here.'),
    { noindex: true, stagingOnlyNavigation: true, related: ['company'] }),
  page('contact', 'company',
    local('kontakt', 'Kontakt', 'Informationen zum Kontakt und zur technischen Projektanfrage bei step2automation.', 'Für die erste Einordnung sind Maschinenmodell, Werkstück und Ziel-Takt besonders hilfreich.'),
    local('contact', 'Contact', 'Contact information and industrial automation project inquiries at step2automation.', 'Start with the machine model, workpiece and target cycle time so we can understand the requirements.')),
  page('inquiry', 'company', { ...words.de, slug: 'projektanfrage' }, { ...words.en, slug: 'project-inquiry' }),
  page('knowledge', 'knowledge',
    local('wissen', 'Fachwissen zur Automatisierung', 'Technische Beiträge über Roboterzellen, CNC-Automatisierung, Bildverarbeitung und Projektwirtschaftlichkeit.', 'Finden Sie Antworten auf technische Fragen, die vor der Auslegung einer Automatisierungslösung geklärt werden sollten.'),
    local('insights', 'Automation insights', 'Technical guides to robot cells, CNC automation, vision and project economics.', 'Find answers to technical questions that arise when scoping an industrial automation solution.')),
  page('imprint', 'legal', local('impressum', 'Impressum', 'Rechtliche Anbieterinformationen für step2automation.'),
    local('legal-notice', 'Legal notice', 'Legal notice for the operator of step2automation.'), { noindex: true }),
  page('privacy', 'legal', local('datenschutz', 'Datenschutz', 'Hinweise zum Datenschutz auf der Website step2automation.'),
    local('privacy', 'Privacy notice', 'Privacy information for the step2automation website.'), { noindex: true }),
  page('terms', 'legal',
    local('agb', terms.title('de'), terms.description('de')),
    local('terms-and-conditions', terms.title('en'), terms.description('en')),
    { noindex: true, follow: true })
];
