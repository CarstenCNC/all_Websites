import terms from '../../scripts/terms.cjs';
import { pages } from './pages.mjs';
import { companies } from './companies.mjs';

export const languages = ['de', 'en'];
export const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);

export const companyKey = id => 'unternehmen/' + id;
const companyPages = Object.fromEntries(companies.map(company => [
  companyKey(company.id),
  Object.fromEntries(languages.map(lang => [lang, {
    slug: pages.unternehmen[lang].slug + '/' + company.id,
    title: company.name + ' – ' + company.status[lang],
    heading: company.name,
    description: company.name + ' – ' + company.shortDescription[lang],
    intro: company.description[lang],
    company,
    sections: []
  }]))
]));

const termsPage = Object.fromEntries(languages.map(lang => [lang, {
  slug: lang === 'de' ? 'agb' : 'terms-and-conditions',
  title: terms.title(lang),
  heading: terms.title(lang),
  description: terms.description(lang)
}]));

export const routes = { ...pages, ...companyPages, agb: termsPage };

export function route(key, lang) {
  const { slug } = routes[key][lang];
  return '/' + [lang === 'en' ? 'en' : '', slug].filter(Boolean).map(part => part + '/').join('');
}

export function routeFile(url) {
  if (!/^\/(?:[a-z0-9-]+\/)*$/.test(url)) throw new Error('Invalid route: ' + url);
  return url.slice(1) + 'index.html';
}

export function validateConfig(config, production) {
  const errors = [];
  let origin = '';
  if (config.domainReady !== undefined && typeof config.domainReady !== 'boolean') errors.push('domainReady must be a boolean');
  if (config.siteUrl) {
    try {
      const url = new URL(config.siteUrl);
      if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' ||
          url.port || url.search || url.hash || !url.hostname.includes('.') ||
          /(^|\.)example\.(com|net|org)$|\.(invalid|test|localhost|example|local)$/.test(url.hostname)) {
        throw new Error('Invalid origin');
      }
      origin = url.origin;
    } catch {
      errors.push('siteUrl must be the approved public HTTPS origin');
    }
  }
  if (config.contactEmail && !/^[\w.+-]+@[a-z\d.-]+\.[a-z]{2,}$/i.test(config.contactEmail)) {
    errors.push('Invalid contactEmail');
  }
  if (config.contactPhone && !/^\+?[\d\s()/.-]*\d[\d\s()/.-]*$/.test(config.contactPhone)) {
    errors.push('Invalid contactPhone');
  }
  if (production) {
    const required = ['companyName', 'contactEmail', 'legalEntity', 'address',
      'representative', 'imprintText', 'privacyText', 'imprintTextEn', 'privacyTextEn'];
    if (config.domainReady !== false) required.push('siteUrl');
    for (const field of required) {
      if (typeof config[field] !== 'string' || !config[field].trim()) errors.push('Missing: ' + field);
    }
    for (const field of ['imprintText', 'privacyText', 'imprintTextEn', 'privacyTextEn']) {
      if (/\[\[/.test(config[field] || '')) errors.push('Unresolved legal draft marker: ' + field);
    }
    const approvals = ['brandApproved', 'contactConfirmed', 'legalApproved', 'privacyApproved',
      'structureApproved', 'portfolioApproved', 'mediaApproved', 'editorialApproved'];
    if (config.showBrandAssets === true) approvals.push('brandAssetsApproved');
    for (const field of approvals) {
      if (config[field] !== true) errors.push('Approval missing: ' + field);
    }
  }
  if (errors.length) throw new Error(errors.join('\n'));
  return origin;
}

export function securedHeaders(production, indexable = production) {
  return {
    'Content-Security-Policy': [
      "default-src 'none'",
      "script-src 'self'",
      "style-src 'self'",
      "img-src 'self'",
      "font-src 'self'",
      // Allow browser-side checks of the public robots.txt on the same origin.
      ...(indexable ? ["connect-src 'self'"] : []),
      "base-uri 'none'",
      "frame-ancestors 'none'",
      "form-action 'none'",
      ...(production ? ['upgrade-insecure-requests'] : [])
    ].join('; '),
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
    ...(production ? { 'Strict-Transport-Security': 'max-age=31536000' } : {}),
    ...(indexable ? {} : { 'X-Robots-Tag': 'noindex, nofollow' }),
    'Cache-Control': 'no-cache'
  };
}
