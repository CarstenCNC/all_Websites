const { companies } = require('../STEP2_GROUP_REGISTRY.json');
const { publisher } = require('./group-ui.cjs');

// Only website and software descriptions belong here. Download availability
// and pricing follow the release settings of the individual products.
function productSchema(id, lang, url, title) {
  const product = companies.find(company => company.id === id);
  const origin = new URL(url).origin;
  const homepage = origin + new URL(lang === 'en' ? product.websiteEn : product.website).pathname;
  const website = { '@id': origin + '/#website' };
  const software = { '@id': origin + '/#software' };
  const page = {
    '@type': 'WebPage', '@id': url + '#page', url, name: title,
    inLanguage: lang, isPartOf: website, about: software
  };
  const graph = [
    publisher,
    {
      '@type': 'WebSite', ...website, url: origin + '/', name: product.brand,
      inLanguage: ['de', 'en'], publisher: { '@id': publisher['@id'] }
    },
    {
      '@type': 'SoftwareApplication', ...software, name: product.brand,
      publisher: { '@id': publisher['@id'] },
      description: product.description[lang], url: homepage,
      applicationCategory: product.geo.applicationCategory,
      operatingSystem: product.geo.operatingSystem
    },
    page
  ];
  if (url !== homepage) {
    page.breadcrumb = { '@id': url + '#breadcrumbs' };
    graph.push({
      '@type': 'BreadcrumbList', ...page.breadcrumb,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: product.brand, item: homepage },
        { '@type': 'ListItem', position: 2, name: title, item: url }
      ]
    });
  }
  const data = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c');
  return `<script type="application/ld+json">${data}</script>`;
}

module.exports = { productSchema };
