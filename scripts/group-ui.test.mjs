import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import registry from '../STEP2_GROUP_REGISTRY.json' with { type: 'json' };
import inputs from './site-inputs.json' with { type: 'json' };
import ui from './group-ui.cjs';

const { companies, group } = registry;
const publicSites = companies.filter(c => c.publicationStatus === 'public-website');
const key = c => c.id === 'step2industries' ? 'step2industrie' : c.id;
const hrefs = html => [...html.matchAll(/ href="([^"]+)"/g)].map(m => m[1]).sort();

test('registry, published projects, build dependencies and publisher agree', () => {
  const sites = Object.keys(inputs.sites).sort();
  assert.equal(new Set(companies.map(c => c.id)).size, companies.length);
  assert.deepEqual(publicSites.map(key).sort(), sites);
  for (const file of ['STEP2_GROUP_REGISTRY.json', 'scripts/group-ui.cjs', 'scripts/group-ui.css', 'scripts/terms.cjs', 'legal/terms/']) {
    assert.deepEqual(inputs.sharedInputs[file].toSorted(), sites);
  }
  const umbrella = publicSites.find(c => c.role === 'umbrella');
  assert.equal(umbrella.brand, group.brand);
  assert.equal(umbrella.website, group.website);
  const operator = companies.find(c => c.id === group.websiteOperatorId);
  assert.equal(ui.publisher.name, operator.legalName);
  assert.equal(ui.publisher.address, operator.operatorLocation);
  assert.equal(ui.publisher.email, operator.contact.email);
  assert.equal(ui.publisher.telephone, operator.contact.phone);
  assert.ok(publicSites.every(c => c.operatorLocation === ui.publisher.address));
  assert.equal(ui.publisher['@id'], operator.website + '#organization');
  for (const c of publicSites) {
    assert.equal(c.operator, ui.publisher.name, c.id);
    assert.equal(c.parentOrganization, null, c.id);
    assert.ok(c.contact.email && c.evidence.length && c.geo.entityType, c.id);
    for (const file of [...c.evidence, c.logo].filter(Boolean)) {
      assert.ok(existsSync(new URL('../' + file, import.meta.url)), file);
    }
  }
});

for (const lang of ['de', 'en']) {
  test(`all navigation, footer and card targets match published ${lang} routes`, () => {
    const url = c => lang === 'de' ? c.website : c.websiteEn;
    for (const c of publicSites) {
      assert.equal(ui.website(c.id, lang), url(c));
      for (const field of ['category', 'description', 'detail', 'cta']) {
        assert.ok(c[field][lang].trim(), c.id + ' ' + field);
      }
      const peers = publicSites.filter(item => item !== c);
      for (const html of [ui.switcher(c.id, lang), ui.footer(c.id, lang)]) {
        assert.deepEqual(hrefs(html), peers.map(url).sort());
        assert.equal(html.match(/aria-current="true"/g)?.length, 1);
      }
      if (c.role !== 'umbrella') {
        assert.deepEqual(hrefs(ui.section(c.id, lang)), peers.filter(p => p.role !== 'product').map(url).sort());
      }
    }
  });
}

test('unpublished, missing and cross-origin translation URLs fail closed', () => {
  const c = publicSites.find(item => item.role === 'specialist');
  const { publicationStatus, websiteEn } = c;
  try {
    c.publicationStatus = 'planned';
    assert.equal(ui.website(c.id, 'de'), null);
    assert.ok(!hrefs(ui.switcher(group.brand, 'de')).includes(c.website));
    c.publicationStatus = publicationStatus;
    c.websiteEn = null;
    assert.equal(ui.website(c.id, 'en'), null);
    c.websiteEn = 'https://other.invalid/en/';
    assert.throws(() => ui.website(c.id, 'en'), /Invalid public STEP2 URL/);
  } finally {
    Object.assign(c, { publicationStatus, websiteEn });
  }
});
