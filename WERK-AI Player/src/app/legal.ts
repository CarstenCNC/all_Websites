import type { Language, Page } from './content';

const dataProtection = 'office@step2part.de';
const projectEmail = 'carsten@step2part.de';
const operator = 'step2part GmbH, Gewerbestraße 9, 26316 Varel';
const netlify = {
  terms: 'https://www.netlify.com/pdf/netlify-dpa.pdf#page=17',
  subprocessors: 'https://www.netlify.com/trust-center/',
  complaints: 'https://www.lfd.niedersachsen.de/beschwerde',
};

export const legalPages: Record<Language, Record<'legal' | 'privacyPolicy' | 'terms', Page>> = {
  de: {
    legal: {
      title: 'Impressum',
      description: 'Anbieterkennzeichnung für den Webauftritt von WERK-AI Player.',
      sections: [
        { title: 'Anbieterin gemäß § 5 DDG', text: `${operator}, Deutschland. Vertreten durch Geschäftsführerin Melanie Maiolo.` },
        { title: 'Kontakt', text: 'Projektkontakt Carsten Glaesener.',
          links: [{ label: projectEmail, href: 'mailto:' + projectEmail }, { label: '+49 4451 973 18 10', href: 'tel:+4944519731810' }] },
        { title: 'Register und Umsatzsteuer', text: 'Amtsgericht Oldenburg (Oldenburg), HRB 221163. Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG DE369833166.' },
      ],
    },
    privacyPolicy: {
      title: 'Datenschutzerklärung',
      description: 'Datenschutzhinweise zum öffentlichen Webauftritt von WERK-AI Player und zu Projektanfragen.',
      sections: [
        { title: 'Verantwortliche Stelle', text: `${operator}, Deutschland. Über diese E-Mail-Adresse erreichen Sie uns zu Datenschutzfragen.`,
          links: [{ label: dataProtection, href: 'mailto:' + dataProtection }] },
        { title: 'Hosting und Auslieferung', text: 'Die öffentliche Website wird über Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, USA, ausgeliefert. Netlify verarbeitet beim Abruf unter anderem IP-Adresse, Zeitpunkt, angeforderte Ressource und Antwortstatus sowie vom Browser übermittelte Angaben wie dessen Kennung oder die verweisende Adresse. Unser berechtigtes Interesse nach Art. 6 Abs. 1 lit. f DSGVO liegt in der zuverlässigen Bereitstellung, Fehlerdiagnose und Abwehr von Missbrauch.' },
        { title: 'Protokolle und Drittlandübermittlung', text: 'Netlifys veröffentlichte Bedingungen nennen für CDN-Verkehrs- und Zugriffsprotokolle 30 Tage online und eine Archivierung von bis zu 13 Monaten. Für Sicherheits- und Missbrauchsprotokolle nennen sie 365 Tage online und bis zu sechs Jahre im Archiv. Zugriffsdaten können durch Netlify und seine Hosting-Unterauftragsverarbeiter auch außerhalb des EWR, unter anderem in den USA, verarbeitet werden. Netlifys Bedingungen beschreiben das EU–US Data Privacy Framework, soweit anwendbar, und die EU-Standardvertragsklauseln für davon erfasste Übermittlungen. Informationen und eine Kopie der einschlägigen Garantien können Sie über unseren Datenschutzkontakt anfragen.',
          links: [{ label: 'Netlify-Auftragsverarbeitung und Protokollfristen', href: netlify.terms }, { label: 'Netlify-Unterauftragsverarbeiter', href: netlify.subprocessors }] },
        { title: 'Demo, Schriften und externe Links', text: 'Die Produktdemo arbeitet mit vorbereiteten Beispielen im Browser und sendet weder Eingaben an einen KI-Dienst noch an den Website-Server. Schriften werden über die Website geladen. Der Webauftritt verwendet keine Analyse- oder Werbecookies und lädt keine Tracking-Skripte oder eingebetteten Fremddienste. Wenn Sie einem externen Link folgen, gelten die Datenschutzhinweise des jeweiligen Anbieters.' },
        { title: 'Projektanfragen per E-Mail', text: 'Der Anfragebereich bereitet einen E-Mail-Entwurf im Browser vor. Sie entscheiden selbst über das Öffnen des Entwurfs und den Versand. Wenn Sie uns schreiben, verarbeiten wir Ihre Absenderadresse und die mitgeteilten Angaben, um Ihnen zu antworten und mögliche Projekte zu klären. Geben Sie die für eine Antwort notwendigen Daten an und stimmen Sie einen sicheren Übertragungsweg für vertrauliche Unterlagen vorab ab.' },
        { title: 'Rechtsgrundlage, Empfänger und Speicherdauer bei Anfragen', text: 'Bei vorvertraglichen Maßnahmen auf Ihre Anfrage oder zur Erfüllung eines Vertrags mit Ihnen stützen wir uns auf Art. 6 Abs. 1 lit. b DSGVO. Sonstige Anfragen, etwa im Namen eines Unternehmens, bearbeiten wir aufgrund unseres berechtigten Interesses an geschäftlicher Kommunikation nach Art. 6 Abs. 1 lit. f DSGVO. Die zuständigen Beschäftigten und die für die E-Mail-Übermittlung und -Verwaltung eingesetzten Dienstleister können die Angaben erhalten. Die Speicherdauer richtet sich nach der Bearbeitung Ihrer Anfrage und einer daraus entstehenden Geschäftsbeziehung. Gesetzliche Aufbewahrungspflichten nach Art. 6 Abs. 1 lit. c DSGVO oder die Durchsetzung von Rechtsansprüchen können eine weitere Aufbewahrung erfordern.' },
        { title: 'Ihre Rechte', text: 'Sie können unter den gesetzlichen Voraussetzungen Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit verlangen. Sie können sich bei einer Datenschutzaufsichtsbehörde beschweren, beispielsweise beim Landesbeauftragten für den Datenschutz Niedersachsen.',
          links: [{ label: 'Beschwerdestelle Niedersachsen', href: netlify.complaints }] },
        { title: 'Ihr Widerspruchsrecht nach Art. 21 DSGVO', text: 'Verarbeiten wir Daten auf Grundlage unserer berechtigten Interessen, können Sie aus Gründen, die sich aus Ihrer besonderen Situation ergeben, widersprechen.',
          links: [{ label: dataProtection, href: 'mailto:' + dataProtection }] },
      ],
    },
    terms: {
      title: 'Website- und Angebotsinformationen',
      description: 'Hinweise zu Produktinformationen, Beispielen und Anfragen.',
      sections: [
        { title: 'Produktvorschau', text: 'Die Website stellt den WERK-AI Player vor. Die interaktive Demo zeigt vorbereitete Beispiele. Informationen zu freigegebenen Software- und Modellpaketen stehen im Downloadbereich.' },
        { title: 'Individuelle Angebote', text: 'Eine Anfrage erteilt keinen Auftrag. Leistungen, Lizenzumfang und Preise ergeben sich aus dem jeweiligen Angebot nach Klärung der Anforderungen.' },
      ],
    },
  },
  en: {
    legal: {
      title: 'Legal notice',
      description: 'Website operator for the WERK-AI Player website.',
      sections: [
        { title: 'Website operator under section 5 DDG', text: `${operator}, Germany. Represented by managing director Melanie Maiolo.` },
        { title: 'Contact', text: 'Project contact Carsten Glaesener.',
          links: [{ label: projectEmail, href: 'mailto:' + projectEmail }, { label: '+49 4451 973 18 10', href: 'tel:+4944519731810' }] },
        { title: 'Commercial register and VAT', text: 'Local Court of Oldenburg (Oldenburg), HRB 221163. VAT identification number under section 27a UStG DE369833166.' },
      ],
    },
    privacyPolicy: {
      title: 'Privacy policy',
      description: 'Privacy information for the public WERK-AI Player website and project inquiries.',
      sections: [
        { title: 'Data controller', text: `${operator}, Germany. Contact us at this email address for privacy matters.`,
          links: [{ label: dataProtection, href: 'mailto:' + dataProtection }] },
        { title: 'Hosting and delivery', text: 'The public website is delivered by Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, USA. When serving requests, Netlify processes data such as the IP address, request time, requested resource and response status, as well as browser information or the referring address when supplied. Our legitimate interests under Article 6(1)(f) GDPR are reliable delivery, fault diagnosis and protection against misuse.' },
        { title: 'Logs and international transfers', text: 'Netlify’s published terms specify 30 days online and up to 13 months in archives for CDN traffic and access logs. For security and abuse logs they specify 365 days online and up to six years in archives. Netlify and its hosting subprocessors can process request data outside the EEA, including in the United States. Netlify’s terms describe the EU–US Data Privacy Framework where it applies and the EU Standard Contractual Clauses for transfers covered by those clauses. You can ask our privacy contact for information and a copy of the applicable safeguards.',
          links: [{ label: 'Netlify data processing and log retention', href: netlify.terms }, { label: 'Netlify subprocessors', href: netlify.subprocessors }] },
        { title: 'Demo, fonts and external links', text: 'The product demo runs prepared examples in your browser and sends no input to an AI service or the website server. Fonts are served with the website. The website uses no analytics or advertising cookies, tracking scripts or embedded external services. If you follow an external link, that provider’s privacy notice applies.' },
        { title: 'Project inquiries by email', text: 'The inquiry page prepares an email draft in your browser. You choose whether to open and send it. If you email us, we process your email address and the information you provide to respond and clarify possible projects. Provide the information necessary for a reply and agree a secure transfer method in advance for confidential material.' },
        { title: 'Legal basis, recipients and retention for inquiries', text: 'Article 6(1)(b) GDPR applies when you request steps before entering a contract with us or we need the information to perform your contract. For other inquiries, including communications on behalf of an organisation, we rely on our legitimate interest in business communication under Article 6(1)(f) GDPR. The staff responsible for your inquiry and providers used to transmit and operate email may receive the data. We keep it as long as needed for your inquiry and any resulting business relationship. Legal retention duties under Article 6(1)(c) GDPR or the need to establish, exercise or defend legal claims can require longer retention.' },
        { title: 'Your rights', text: 'Subject to the applicable requirements, you can request access, rectification, erasure, restriction of processing and data portability. You can complain to a supervisory authority, such as the Lower Saxony data protection authority.',
          links: [{ label: 'Lower Saxony data protection complaints', href: netlify.complaints }] },
        { title: 'Your right to object under Article 21 GDPR', text: 'Where we process personal data on the basis of legitimate interests, you can object on grounds relating to your particular situation.',
          links: [{ label: dataProtection, href: 'mailto:' + dataProtection }] },
      ],
    },
    terms: {
      title: 'Website and offer information',
      description: 'Information about product details, examples and inquiries.',
      sections: [
        { title: 'Product preview', text: 'The website introduces WERK-AI Player. The interactive demo uses prepared examples. The download area lists information about released software and model packages.' },
        { title: 'Individual offers', text: 'An inquiry does not place an order. Services, licence scope and prices are set out in the individual offer after the requirements have been clarified.' },
      ],
    },
  },
};
