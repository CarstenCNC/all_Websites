import groupUi from '../../scripts/group-ui.cjs';
import terms from '../../scripts/terms.cjs';
import { companies } from './companies.mjs';
import { companyKey, escape as e, languages, route, routes } from './site.mjs';

const icon = '/assets/brand/step2industries-icon.svg';
const heroImage = '/assets/images/feature-tree-light.png';
const heroAlt = {
  de: 'Entwicklungsansicht von step2calc mit zwei markierten Durchgangsbohrungen im synthetischen STEP-Testteil',
  en: 'Development view of step2calc highlighting two through holes in a synthetic STEP test part'
};
const brandId = 'step2industries';
const groupRoutes = ['strategie', 'vision', 'werte', 'unternehmensentwicklung', 'management'];
const capabilityRoutes = ['industrielle-fertigung', 'automatisierung', 'softwareentwicklung',
  'kuenstliche-intelligenz', 'industrielle-digitalisierung', 'oberflaechenveredelung'];
const specialists = {
  'industrielle-fertigung': ['step2part'],
  automatisierung: ['step2automation'],
  softwareentwicklung: ['step2calc'],
  'kuenstliche-intelligenz': ['werk-ai-studio', 'werk-ai-player'],
  'industrielle-digitalisierung': ['werk-core'],
  oberflaechenveredelung: ['step2elox']
};
const developmentRoutes = ['partnerschaften', 'beteiligungen', 'innovation', 'technologieentwicklung'];
const valueChain = [
  ['Engineering', 'Engineering', 'Bauteildaten und Anforderungen klären', 'Define part data and requirements', 'technologieentwicklung'],
  ['Fertigung', 'Manufacturing', 'Geometrie und Toleranzen umsetzen', 'Machine parts to the required tolerances', 'unternehmen/step2part'],
  ['Oberfläche', 'Surface technology', 'Schutz und Funktion abstimmen', 'Specify protection and finish', 'unternehmen/step2elox'],
  ['Automation', 'Automation', 'Wiederkehrende Handgriffe automatisieren', 'Automate repetitive handling', 'unternehmen/step2automation'],
  ['Digitalisierung', 'Digitalisation', 'Bauteildaten für Angebote nutzen', 'Use part data to prepare quotes', 'unternehmen/step2calc']
];
const mainNav = ['unternehmensgruppe', 'unternehmen', 'kompetenzen', 'news'];
const sections = {
  unternehmensgruppe: groupRoutes,
  unternehmensentwicklung: developmentRoutes,
  news: ['innovation', 'technologieentwicklung'],
  karriere: ['unternehmen'],
  partnerschaften: ['kontakt'],
  kontakt: ['unternehmen']
};
const labels = {
  agb: languages.map(lang => terms.label(lang)),
  unternehmensgruppe: ['Unternehmensgruppe', 'Group'],
  unternehmen: ['Unternehmen', 'Companies'],
  kompetenzen: ['Kompetenzen', 'Capabilities'],
  news: ['News', 'News'],
  kontakt: ['Kontakt', 'Contact']
};

const translate = (lang, de, en) => lang === 'de' ? de : en;
const label = (key, lang) => labels[key]?.[languages.indexOf(lang)] ?? routes[key][lang].heading;
const textLink = (key, lang, text = label(key, lang), className = 'text-link') =>
  `<a class="${className}" href="${route(key, lang)}">${e(text)}</a>`;

function parent(key) {
  if (key.startsWith('unternehmen/')) return 'unternehmen';
  if (groupRoutes.includes(key)) return 'unternehmensgruppe';
  if (capabilityRoutes.includes(key)) return 'kompetenzen';
  if (developmentRoutes.includes(key)) return 'unternehmensentwicklung';
  return '';
}

function trail(key) {
  const keys = [key];
  while (keys[0]) keys.unshift(parent(keys[0]));
  return keys;
}

const homeLabel = lang => translate(lang, 'Startseite', 'Home');
const crumbName = (key, lang) => key ? label(key, lang) : homeLabel(lang);

function navigation(key, lang, withContact = false) {
  const active = trail(key);
  return [...mainNav, ...(withContact ? ['kontakt'] : [])].map(item =>
    `<a href="${route(item, lang)}"${item === key ? ' aria-current="page"' : active.includes(item) ? ' aria-current="location"' : ''}>${e(label(item, lang))}</a>`
  ).join('');
}

function brand(config, lang) {
  const image = config.showBrandAssets === true ? `<img src="${icon}" width="35" height="35" alt="">` : '';
  return `<a class="brand" href="${route('', lang)}">${image}<span translate="no">${e(config.companyName)}</span></a>`;
}

function header(key, lang, config) {
  const alternate = lang === 'de' ? 'en' : 'de';
  const navLabel = translate(lang, 'Hauptnavigation', 'Main navigation');
  return `<a class="skip-link" href="#main-content">${translate(lang, 'Zum Inhalt springen', 'Skip to content')}</a>
<header class="site-header"><div class="container header-inner">
  ${brand(config, lang)}
  <nav class="site-nav" aria-label="${navLabel}">${navigation(key, lang)}</nav>
  <div class="header-actions">
    ${groupUi.switcher(brandId, lang)}
    <a class="language-switch" href="${route(key, alternate)}" hreflang="${alternate}" lang="${alternate}" aria-label="${alternate === 'en' ? 'EN · Read in English' : 'DE · Auf Deutsch lesen'}">${alternate.toUpperCase()}</a>
    ${textLink('kontakt', lang, label('kontakt', lang), 'button button-primary header-contact')}
    <details class="mobile-nav" name="s2g-header"><summary class="nav-toggle">${translate(lang, 'Menü', 'Menu')}</summary><nav aria-label="${navLabel}">${navigation(key, lang, true)}</nav></details>
  </div>
</div></header>`;
}

function footer(lang, config) {
  return `<footer class="site-footer"><div class="container">
  <div class="footer-grid"><div>${brand(config, lang)}
    ${config.legalApproved && config.legalEntity ? `<p>${translate(lang, 'Website der', 'Website operated by')} ${e(config.legalEntity)}</p>` : ''}
    ${config.address ? `<p>${e(config.address)}</p>` : ''}
    ${config.contactConfirmed && config.contactEmail ? `<p><a href="mailto:${e(config.contactEmail)}">${e(config.contactEmail)}</a></p>` : ''}</div>
    <nav aria-label="${translate(lang, 'Unternehmen und Kompetenzen', 'Companies and capabilities')}">${['unternehmensgruppe', 'unternehmen', 'kompetenzen', 'unternehmensentwicklung'].map(key => textLink(key, lang)).join('')}</nav>
    <nav aria-label="${translate(lang, 'Weitere Seiten', 'More pages')}">${['news', 'karriere', 'partnerschaften', 'kontakt'].map(key => textLink(key, lang)).join('')}</nav>
  </div>
  ${groupUi.footer(brandId, lang)}
  <div class="footer-bottom"><span>${e(config.companyName)}</span><nav aria-label="${translate(lang, 'Rechtliche Informationen', 'Legal information')}">${['impressum', 'datenschutz', 'agb'].map(key => textLink(key, lang)).join('')}</nav></div>
</div></footer>`;
}

function crumbs(key, lang) {
  return `<nav class="breadcrumbs" aria-label="${translate(lang, 'Brotkrumennavigation', 'Breadcrumb')}"><ol>${trail(key).map((part, index, list) => index === list.length - 1
    ? `<li aria-current="page">${e(crumbName(part, lang))}</li>`
    : `<li>${textLink(part, lang, crumbName(part, lang))}</li>`).join('')}</ol></nav>`;
}

function card(key, lang) {
  const page = routes[key][lang];
  return `<a class="card" href="${route(key, lang)}"><h3>${e(label(key, lang))}</h3><p>${e(page.description)}</p><span class="card-more" aria-hidden="true">${translate(lang, 'Mehr erfahren', 'Explore')}</span></a>`;
}

function capabilityGrid(lang) {
  const cards = capabilityRoutes.map(key => card(key, lang)).join('');
  return section(translate(lang, 'Unsere Kompetenzfelder', 'Our capabilities'), `<div class="card-grid">${cards}</div>`, 'section-muted');
}

function websiteUrl(company, lang) {
  return groupUi.website(company.id, lang);
}

function companyLink(company, lang, className = 'brand-website') {
  const destination = websiteUrl(company, lang);
  if (!destination) return '';
  const targetLang = lang === 'en' ? company.englishTargetLanguage : 'de';
  const cta = company.cta[lang] + (targetLang !== lang ? ' (German)' : '');
  return `<a class="${className}" href="${e(destination)}" hreflang="${targetLang}">${e(cta)} <span aria-hidden="true">↗</span></a>`;
}

function brandCard(company, lang, config) {
  const logo = company.logo && config.showBrandAssets === true;
  return `<article class="brand-card brand-${company.id}">
    <div class="brand-details">
      <h3 class="brand-media" id="brand-${company.id}">${logo
        ? company.logoIsIcon
          ? `<span class="brand-with-icon" translate="no"><img src="${e(company.logo)}" alt="" width="32" height="32" loading="lazy">${e(company.name)}</span>`
          : `<img class="brand-logo" src="${e(company.logo)}" alt="${e(company.name)}" width="128" height="38" loading="lazy">`
        : groupUi.wordmark(company.id)}</h3>
      <p class="brand-status">${e(company.status[lang])}</p>
      <p>${e(company.shortDescription[lang])}</p>
      <div class="brand-actions">
        ${companyLink(company, lang)}
        <a class="brand-profile" href="${route(companyKey(company.id), lang)}" aria-labelledby="profile-${company.id} brand-${company.id}"><span id="profile-${company.id}">${translate(lang, 'Profil', 'Profile')}</span></a>
      </div>
    </div>
  </article>`;
}

function portfolio(lang, config, overview = false) {
  const t = (de, en) => translate(lang, de, en);
  const grid = entries => `<div class="brand-grid">${entries.map(company => brandCard(company, lang, config)).join('')}</div>`;
  const title = overview ? t('Fertigung und Technologie', 'Manufacturing and technology') : t('Unternehmen und Marken', 'Companies and brands');
  return section(title, grid(companies.filter(company => company.role === 'specialist')), 'portfolio') +
    section(t('Software für industrielle Arbeitsabläufe', 'Software for industrial workflows'),
      grid(companies.filter(company => company.role === 'product')), 'product-portfolio');
}

function section(heading, inner, modifier = '') {
  return `<section class="section ${modifier}"><div class="container">
    <div class="section-header"><h2>${e(heading)}</h2></div>${inner}
  </div></section>`;
}

function hero(lang, page) {
  return `<section class="hero"><div class="container hero-inner"><div class="hero-copy">
    <h1>${e(page.heading)}</h1>
    <p class="lead">${e(page.intro)}</p>
    <div class="hero-actions">
      ${textLink('unternehmen', lang, translate(lang, 'Fachbereich finden', 'Find a specialist'), 'button button-primary')}
      ${textLink('kontakt', lang, translate(lang, 'Kontakt aufnehmen', 'Get in touch'), 'button button-secondary')}
    </div>
  </div><figure class="hero-media">
    <img src="${heroImage}" width="1440" height="1080" fetchpriority="high" alt="${e(heroAlt[lang])}">
    <figcaption>${textLink('unternehmen/step2calc', lang, 'step2calc')} · ${translate(lang, 'Entwicklungsansicht mit synthetischem STEP-Testteil', 'Development view with a synthetic STEP test part')}</figcaption>
  </figure></div></section>`;
}

function home(lang, page, config) {
  const t = (de, en) => translate(lang, de, en);
  return hero(lang, page) + portfolio(lang, config) +
    section(t('Vom Entwurf zum fertigen Bauteil', 'From design to finished part'),
      `<p class="lead">${t('Ein Aluminiumteil hat zwei Bohrungen. Welche davon muss nach dem Eloxieren noch genau passen? Markieren Sie das Endmaß in der Zeichnung für step2part und klären Sie mit step2elox, welche Flächen blank bleiben sollen.', 'An aluminium part has two holes. Which one needs a precise fit after anodising? Mark the final dimension on the drawing for step2part and discuss with step2elox which surfaces should remain uncoated.')}</p>
      <ul class="value-chain" role="list">${valueChain.map(([de, en, descriptionDe, descriptionEn, key]) =>
        `<li><strong>${textLink(key, lang, t(de, en))}</strong><p>${t(descriptionDe, descriptionEn)}</p></li>`
      ).join('')}</ul>`, 'section-dark') +
    capabilityGrid(lang) +
    section(t('Unsere Vision', 'Our vision'), `<div class="split-copy"><p class="lead">${t('Eine Industrie, in der Daten und Fertigung enger zusammenarbeiten.', 'An industry where data and manufacturing work more closely together.')}</p><div>
      <p>${t('Fertigungsteams sollen Entscheidungen früher treffen können und Anlagen sich besser an wechselnde Aufgaben anpassen lassen.', 'Production teams should be able to make decisions earlier, and equipment should adapt more readily to changing tasks.')}</p>${textLink('vision', lang)}</div></div>`) +
    section(t('Innovation und Entwicklung', 'Innovation and development'), `<div class="card-grid">${['innovation', 'technologieentwicklung'].map(key => card(key, lang)).join('')}</div>`, 'section-muted') +
    section(t('Einblicke und Nachrichten', 'Insights and news'), `<div class="card-grid">${routes.news[lang].sections.map((entry, index) =>
      `<a class="card" href="${route('news', lang)}#article-${index + 1}"><h3>${e(entry.heading)}</h3><p>${e(entry.body[0])}</p></a>`
    ).join('')}</div><p class="section-more">${textLink('news', lang, t('Zum Newsbereich', 'Go to news'))}</p>`) +
    section(t('Partnerschaften entwickeln', 'Developing partnerships'), `<div class="callout"><p>${t('Wir suchen den Austausch über konkrete industrielle Aufgaben, von der digitalen Arbeitsvorbereitung bis zur Automatisierung in der Produktion.', 'We welcome conversations about specific industrial challenges, from digital production planning to automation on the shop floor.')}</p>
      ${textLink('partnerschaften', lang, t('Partnerschaft anfragen', 'Enquire about a partnership'), 'button button-primary')}</div>`, 'section-dark') +
    section(t('Kontakt', 'Contact'), `<p class="lead">${t('Finden Sie den passenden Kontakt für Ihr Anliegen.', 'Find the right contact for your enquiry.')}</p>${textLink('kontakt', lang, t('Kontaktmöglichkeiten ansehen', 'View contact options'), 'button button-primary')}`);
}

function contact(lang, config) {
  const t = (de, en) => translate(lang, de, en);
  const location = config.address ? `<p><strong>${t('Standort', 'Location')}</strong><br>${e(config.address)}</p>` : '';
  if (config.contactConfirmed !== true || !config.contactEmail) {
    return location + `<p>${t('Die Markenprofile führen zu den verfügbaren Kontakten der jeweiligen Anbieter.', 'The brand profiles direct you to the available contacts for each provider.')}</p>`;
  }
  const email = e(config.contactEmail);
  const contactName = config.projectContactName ? `<p>${e(config.projectContactName)}</p>` : '';
  const guidance = t('Beschreiben Sie in Ihrer E-Mail kurz das Vorhaben und die beteiligten Fachgebiete.',
    'In your email, briefly describe the project and the disciplines involved.');
  const phone = config.contactPhone ? `<p><a href="tel:${e(config.contactPhone.replace(/[^+\d]/g, ''))}">${e(config.contactPhone)}</a></p>` : '';
  const fields = [['company', t('Firma', 'Company'), 'text', 'organization'],
    ['name', t('Name', 'Name'), 'text', 'name'],
    ['email', t('E-Mail', 'Email'), 'email', 'email']];
  const form = config.projectIntake === true ? `<form id="project-request" data-recipient="${email}" hidden>
  <p>${t('Alle Felder sind Pflichtfelder. Das Formular öffnet einen Entwurf in Ihrem E-Mail-Programm.', 'All fields are required. The form opens a draft in your email application.')}</p>
  ${fields.map(([name, text, type, autocomplete]) => `<label for="request-${name}">${text}</label><input id="request-${name}" name="${name}" type="${type}" autocomplete="${autocomplete}" maxlength="160" required>`).join('')}
  <label for="request-message">${t('Anliegen', 'Enquiry')}</label><textarea id="request-message" name="message" rows="5" maxlength="800" required></textarea>
  <button class="button button-primary" type="submit">${t('E-Mail-Entwurf öffnen', 'Open email draft')}</button>
</form><script src="/assets/contact.js" defer></script>` : '';
  return location + contactName + `<p><a href="mailto:${email}">${email}</a></p><p>${guidance}</p>${phone}${form}`;
}

function companyContent(lang, company) {
  const t = (de, en) => translate(lang, de, en);
  const address = company.operatorLocation;
  return `<section><h2>${t('Kompetenzprofil', 'Capability profile')}</h2><ul>${company.competencies[lang].map(item => `<li>${e(item)}</li>`).join('')}</ul></section>
  <section><h2>${t('Ihre erste Anfrage', 'Your first enquiry')}</h2>
    <p>${e(company.enquiry[lang])}</p>
    ${company.contact?.email ? `<p><a href="mailto:${e(company.contact.email)}">${e(company.contact.email)}</a></p>` : ''}
  </section>
  <section><h2>${t('Marke und Anbieter', 'Brand and provider')}</h2>
    ${company.legalName ? `<p><strong>${e(company.legalName)}</strong></p>` : ''}
    <p>${e(company.status[lang])}</p>
    ${company.operator && company.operator !== company.legalName ? `<p>${t('Website-Betreiber', 'Website operator')} <strong>${e(company.operator)}</strong></p>` : ''}
    ${address ? `<p>${t('Sitz der Betreiberin', 'Operator address')}<br>${e(address)}</p>` : ''}
  </section>`;
}

function editorialLink(lang, item) {
  return textLink(item.slug, lang, item.label);
}

const legalSources = {
  'https://www.netlify.com/pdf/netlify-dpa.pdf#page=17': ['Datenschutzvereinbarung von Netlify (PDF)', 'Netlify data processing agreement (PDF)'],
  'https://www.netlify.com/trust-center/': ['Netlify Trust Center', 'Netlify Trust Center'],
  'https://www.lfd.niedersachsen.de/beschwerde': ['Beschwerde bei der Datenschutzaufsicht', 'Contact the data protection authority']
};

function legalParagraph(paragraph, lang) {
  return e(paragraph).replace(/https:\/\/[^\s]+/g, url => legalSources[url]
    ? `<a href="${url}">${legalSources[url][languages.indexOf(lang)]}</a>`
    : url).replace(/\r?\n/g, '<br>');
}

function interior(key, lang, page, config) {
  if (key === 'agb') {
    return `<div class="page-intro terms-intro"><div class="container">${crumbs(key, lang)}
      <h1>${e(page.heading)}</h1>
    </div></div><div class="container">${terms.render(lang, {})}</div>`;
  }
  const imprint = key === 'impressum' && config.legalApproved;
  const privacy = key === 'datenschutz' && config.privacyApproved;
  const legal = imprint ? config.imprintText : privacy ? config.privacyText : '';
  const localisedLegal = lang === 'en' ? (imprint ? config.imprintTextEn : privacy ? config.privacyTextEn : '') : legal;
  const hasLegal = Boolean(localisedLegal?.trim());
  const copy = hasLegal ? localisedLegal.trim().split(/\r?\n\s*\r?\n/).map(paragraph =>
    `<p>${legalParagraph(paragraph, lang)}</p>`).join('')
    : page.sections.map(({ heading, body, links = [] }, index) =>
      `<section${key === 'news' ? ` id="article-${index + 1}"` : ''}><h2>${e(heading)}</h2>${body.map(text => `<p>${e(text)}</p>`).join('')}
        ${links.length ? `<ul>${links.map(item => `<li>${editorialLink(lang, item)}</li>`).join('')}</ul>` : ''}
      </section>`).join('');
  const extraPages = sections[key] ?? [];
  const links = [...new Map([...(page.related ?? []), ...extraPages.map(slug => ({ slug, label: label(slug, lang) }))]
    .map(item => [item.slug, item])).values()];
  const external = companies.filter(company => specialists[key]?.includes(company.id) && websiteUrl(company, lang));
  const body = copy + (page.company ? companyContent(lang, page.company) : '') +
    (key === 'kontakt' ? contact(lang, config) : '');
  const related = links.map(item => editorialLink(lang, item)).concat(external.map(company => companyLink(company, lang)));
  const aside = related.length ? `<aside class="callout">
    <h2>${translate(lang, 'Weiterführende Seiten', 'Related pages')}</h2>
    <ul>${related.map(item => `<li>${item}</li>`).join('')}</ul>
  </aside>` : '';
  return `<div class="page-intro"><div class="container">${crumbs(key, lang)}
    <h1>${e(page.heading)}</h1>${hasLegal ? '' : `<p class="lead">${e(page.intro)}</p>`}
    ${page.company && websiteUrl(page.company, lang) ? `<div class="actions">${companyLink(page.company, lang, 'button')}</div>` : ''}
  </div></div>
  ${key === 'unternehmen' ? portfolio(lang, config, true) : ''}
  ${key === 'kompetenzen' ? capabilityGrid(lang) : ''}
  <div class="section${body ? '' : ' related-only'}"><div class="container">
    ${body ? `<div class="content-grid"><article class="article">${body}</article>${aside}</div>` : aside}
  </div></div>`;
}

function schema(key, lang, page, config, origin) {
  const id = origin + '/#website';
  const url = origin + route(key, lang);
  const website = { '@type': 'WebSite', '@id': id, name: config.companyName, url: origin + '/', inLanguage: languages };
  const webPage = {
    '@type': ({ unternehmensgruppe: 'AboutPage', unternehmen: 'CollectionPage', news: 'CollectionPage',
      kontakt: 'ContactPage' })[key] ?? 'WebPage',
    '@id': url + '#page', url, name: page.title, description: page.description, inLanguage: lang, isPartOf: { '@id': id }
  };
  const brand = { '@type': 'Brand', '@id': origin + '/#brand', name: brandId, url: origin + '/' };
  const graph = [website, webPage, brand];
  website.about = { '@id': brand['@id'] };
  if (!key || key === 'unternehmensgruppe') webPage.about = website.about;
  if (!key || key === 'unternehmen') {
    webPage.mainEntity = {
      '@type': 'ItemList',
      itemListElement: companies.map((company, index) => ({
        '@type': 'ListItem', position: index + 1, name: company.name,
        url: origin + route(companyKey(company.id), lang)
      }))
    };
  }
  if (config.legalEntity && config.legalApproved === true && config.structureApproved === true) {
    const publisher = config.legalEntity === groupUi.publisher.name ? groupUi.publisher :
      { '@type': 'Organization', '@id': origin + '/#operator', name: config.legalEntity, url: origin + '/' };
    graph.push({ ...publisher, ...(!publisher.address && config.address ? { address: config.address } : {}),
      ...(config.contactConfirmed && config.contactEmail ? {
        contactPoint: {
          '@type': 'ContactPoint', contactType: translate(lang, 'Projektanfragen', 'Project enquiries'),
          email: config.contactEmail, ...(config.contactPhone ? { telephone: config.contactPhone } : {})
        }
      } : {}) });
    website.publisher = { '@id': publisher['@id'] };
  }
  if (page.company) {
    const company = page.company;
    const target = websiteUrl(company, lang);
    if (company.legalName && company.legalName === config.legalEntity && website.publisher) {
      webPage.about = website.publisher;
    } else {
      const fragments = { Brand: '#brand', SoftwareApplication: '#software', Organization: '#organization' };
      const entity = { '@type': company.entityType, name: company.legalName || company.name, description: page.intro };
      if (target) {
        entity.url = target;
        entity['@id'] = new URL('/' + fragments[company.entityType], target).href;
      }
      webPage.about = entity;
    }
  }
  if (key) {
    webPage.breadcrumb = { '@id': url + '#breadcrumb' };
    graph.push({ '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: trail(key).map((part, i) => ({
      '@type': 'ListItem', position: i + 1, name: crumbName(part, lang), item: origin + route(part, lang)
    })) });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

export function renderPage(key, lang, config, origin) {
  const page = routes[key][lang];
  const url = origin + route(key, lang);
  const title = page.title + ' | ' + config.companyName;
  const robots = !origin ? 'noindex, nofollow' : key === 'agb' ? 'noindex, follow' : '';
  const data = origin ? schema(key, lang, page, config, origin) : '';
  const meta = origin ? `<link rel="canonical" href="${e(url)}">
${languages.map(locale => `<link rel="alternate" hreflang="${locale}" href="${e(origin + route(key, locale))}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${e(origin + route(key, 'de'))}">
<meta property="og:url" content="${e(url)}">
<meta property="og:image" content="${e(origin + heroImage)}">
<meta property="og:image:alt" content="${e(heroAlt[lang])}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${data}</script>` : '';
  return { data, html: `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(title)}</title>
<meta name="description" content="${e(page.description)}">
${robots ? `<meta name="robots" content="${robots}">` : ''}
<meta name="theme-color" content="#101315">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${e(config.companyName)}">
<meta property="og:title" content="${e(title)}">
<meta property="og:description" content="${e(page.description)}">
<meta property="og:locale" content="${lang === 'de' ? 'de_DE' : 'en_GB'}">
<meta property="og:locale:alternate" content="${lang === 'de' ? 'en_GB' : 'de_DE'}">
${meta}
${config.showBrandAssets === true
  ? `<link rel="icon" href="${icon}" type="image/svg+xml">`
  : '<link rel="icon" href="/assets/images/material-icon.png" type="image/png" sizes="48x48">'}
<link rel="stylesheet" href="/assets/site.css">
</head>
<body>
${header(key, lang, config)}
<main id="main-content" tabindex="-1">${key ? interior(key, lang, page, config) : home(lang, page, config)}</main>
${footer(lang, config)}
</body>
</html>
` };
}

export function renderNotFound(config, lang) {
  const t = (de, en) => translate(lang, de, en);
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${t('Seite nicht gefunden', 'Page not found')} | ${e(config.companyName)}</title><link rel="stylesheet" href="/assets/site.css"></head>
  <body>${header('', lang, config)}<main id="main-content" class="page-intro" tabindex="-1"><div class="container"><h1>${t('Seite nicht gefunden', 'Page not found')}</h1>${textLink('', lang, t('Zur Startseite', 'Go home'))}</div></main>${footer(lang, config)}</body></html>`;
}
