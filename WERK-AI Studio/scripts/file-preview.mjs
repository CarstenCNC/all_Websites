import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { posix } from 'node:path';
import { routes } from '../src/site.mjs';
import { href, t } from '../src/util.mjs';

const source = new URL('../dist/', import.meta.url);
const output = new URL('../.file-preview/', import.meta.url);

await mkdir(output, { recursive: true });
await cp(new URL('assets/', source), new URL('assets/', output), { recursive: true });
await cp(new URL('legal/', source), new URL('legal/', output), { recursive: true });

function renderPreview(markup, target, lang, route) {
  const currentDir = new URL('.', target).pathname;
  const script = '<script type="module" src="/assets/interactions.js"></script>';
  const previewNote = t(lang,
    'Lokaler Vorschau-Build. Die Kontaktfunktion benötigt die Servervorschau.',
    'Local preview build. The contact form requires the preview server.',
  );
  const serverView = t(lang, 'Servervorschau öffnen', 'Open server preview');

  return markup
    .replace(script, markup.includes('data-widget="contact"') ? '' : '<script defer src="/assets/interactions.js"></script>')
    .replace(/(\s(?:href|src)=")\/(?!\/)([^"]*)"/g, (_original, attribute, value) => {
      const [path] = value.split(/[?#]/, 1);
      const suffix = value.slice(path.length);
      const file = !path || path.endsWith('/')
        ? new URL(path + 'index.html', output)
        : new URL(path, /^(assets|legal)\//.test(path) ? output : source);
      return attribute + posix.relative(currentDir, file.pathname) + suffix + '"';
    })
    .replace('</body>', `<p class="frame" style="padding-block: 1rem">${previewNote} <a href="http://127.0.0.1:4173${route}">${serverView}</a></p></body>`);
}

for (const lang of ['de', 'en']) {
  for (const slug of routes) {
    const route = href(lang, slug);
    const filename = route.slice(1) + 'index.html';
    const target = new URL(filename, output);
    await mkdir(new URL('.', target), { recursive: true });
    const markup = await readFile(new URL(filename, source), 'utf8');
    await writeFile(target, renderPreview(markup, target, lang, route));
  }
}

await writeFile(new URL('open.js', output), 'location.replace(new URL("./index.html", document.currentScript.src));\n');
console.log('Dateivorschau erstellt. Öffne index.html im Projektordner.');
