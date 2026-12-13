import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync, mkdtempSync, rmSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { createHash } from 'node:crypto';
import registry from '../STEP2_GROUP_REGISTRY.json' with { type: 'json' };
import text from '../legal/terms/terms.json' with { type: 'json' };
import hashes from '../legal/terms/checksums.json' with { type: 'json' };
import terms from './terms.cjs';

test('Only the confirmed operator is named and numbering is identical in both editions', () => {
  const operator = registry.companies.find(c => c.id === registry.group.websiteOperatorId);
  assert.equal(text.company, operator.legalName);
  assert.equal(text.address, operator.operatorLocation);
  assert.equal(text.email, operator.contact.email);
  const structure = lang => text[lang].topics.map(t => t.sections.map(s => [s.id, s.clauses.length]));
  assert.deepEqual(structure('de'), structure('en'));
  assert.deepEqual(structure('de').flat(1).map(s => s[0]), '1 2 3 4 5 6 7 8 9 10 11 A B C D E F'.split(' '));
  assert.match(text.de.topics[0].sections[0].clauses[0], /§ 14 BGB.*Verbrauchern sind ausgenommen/);
  assert.match(text.en.topics[0].sections[0].clauses[0], /section 14.*Consumer contracts are excluded/);
  assert.throws(() => terms.render('fr'));
});

test('Readable without scripts, local anchors and matching immutable PDF attachments', t => {
  const dest = mkdtempSync(join(tmpdir(), 'step2-agb-test-'));
  t.after(() => rmSync(dest, { recursive: true, force: true }));
  terms.writeAssets(dest);
  const assets = join(dest, 'legal/terms');
  assert.deepEqual(readdirSync(assets).sort(), terms.files);
  for (const [i, lang] of ['de', 'en'].entries()) {
    const name = terms.files[i];
    assert.equal(name, `step2part-agb-b2b-${text.version}-${lang}.pdf`);
    const pdf = readFileSync(join(assets, name));
    assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
    assert.equal(createHash('sha256').update(pdf).digest('hex'), hashes.pdf[name]);
    const html = terms.render(lang, { pageHref: 'agb.html', assetBase: '../' });
    assert.ok(html.includes(`href="../legal/terms/${name}" download`));
    assert.doesNotMatch(html, /<(?:script|iframe|form|input|h1)\b/i);
    assert.equal(html.match(/<p class="s2t-clause">/g)?.length, 45);
    const links = Array.from(html.matchAll(/href="agb\.html#([^"]+)"/g), match => match[1]);
    assert.equal(links.length, 2 * text[lang].topics.length);
    for (const id of links) assert.ok(html.includes(`id="${id}"`));
  }
});
