const { copy } = require('./home');
const { words } = require('./inquiry');
const terms = require('../../scripts/terms.cjs');

const page = (id, group, de, en, extra = {}) => ({ id, group, de, en, ...extra });
const local = (slug, title, description, lead = description) => ({ slug, title, description, lead });

module.exports = [
  page('home', 'home', { ...copy.de, slug: '' }, { ...copy.en, slug: '' }),
  page('solutions', 'solutions',
    local('loesungen', 'Automatisierungslösungen', 'Roboterhandling, CNC-Beladung, Kameraprüfung und Sondermaschinenbau für die Fertigung.', 'Wir integrieren KUKA-Roboter und KEYENCE-Kameras in neue oder bestehende Anlagen. Gemeinsam mit Ihnen legen wir fest, wie die Zelle Teile zuführt, bearbeitet und prüft.'),
    local('solutions', 'Automation solutions', 'Robotic handling, CNC machine tending, visual inspection and special-purpose machinery for production lines.', 'We integrate KUKA robots and KEYENCE cameras into new or existing lines. Together we define how your cell feeds, machines and inspects parts.'),
    { related: ['robotics', 'vision', 'cnc', 'robot-cells', 'handling', 'special-machines', 'engineering', 'projects', 'references', 'technology-partners'] }),
  page('projects', 'solutions',
    local('projekte', 'Roboterzellen planen', 'Drei technische Anwendungsbeispiele für CNC-Beladung, Roboterhandling und Kameraprüfung.', 'Wie arbeiten KUKA-Roboter, KEYENCE-Kameras und Maschinensteuerung zusammen? Diese drei Planungsbeispiele zeigen mögliche Abläufe. Die konkrete Auslegung hängt von Werkstück, Maschine und Steuerung ab.'),
    local('projects', 'Planning robot cells', 'Three industrial application examples covering CNC tending, robotic handling and camera-based inspection.', 'How do KUKA robots, KEYENCE cameras and machine controls work together? These three planning examples illustrate possible sequences. The design depends on the workpiece, machine and controller.'),
    { related: ['cnc', 'robotics', 'handling', 'vision', 'references'] }),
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
