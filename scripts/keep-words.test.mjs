import assert from 'node:assert/strict';
import { test } from 'node:test';
import { keepWords } from './keep-words.cjs';

test('holds hyphenated words together while preserving text, spaces and punctuation', () => {
  const html = '<p>Bei der 100%-Prüfung: STEP-Modell, PD-400 und in-house bleiben lesbar.</p>';
  const result = keepWords(html);
  for (const word of ['100%-Prüfung', 'STEP-Modell', 'PD-400', 'in-house']) {
    assert.ok(result.includes('<span class="keep-word">' + word + '</span>'));
  }
  assert.equal(result.replaceAll(/<span class="keep-word">|<\/span>/g, ''), html);
  assert.equal(keepWords(result), result);
});

test('preserves metadata, attributes, code, identifiers and form values', () => {
  const html = '<head><title>CNC-Technik</title></head><!-- CI-build -->'
    + '<script>const item = "<p>A-B</p>";</script><style>.x-y { color: red }</style>'
    + '<svg><text>CNC-Tech</text></svg><code>file-name.xml</code>'
    + '<select><option>PD-400</option></select><textarea>STEP-Datei</textarea>'
    + '<p>https://test-site.de/maschinen-park john-doe@test.de CNC-Datei.pdf</p>';
  assert.equal(keepWords(html), html);
  const cta = '<a title="CNC-Technik > CAD-Modell" href="/cnc-technik/">Zur CNC-Technik <b>↗</b></a>';
  const formatted = keepWords(cta);
  assert.ok(formatted.includes('<span>Zur <span class="keep-word">CNC-Technik</span> </span><b>↗</b>'));
  assert.ok(formatted.startsWith(cta.slice(0, cta.indexOf('>Zur') + 1)));
  assert.equal(keepWords(formatted), formatted);
});
