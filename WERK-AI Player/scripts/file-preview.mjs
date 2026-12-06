import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { posix } from 'node:path';

const source = new URL('../dist/werk-ai-player/browser/', import.meta.url);
const output = new URL('../dist/.file-preview/', import.meta.url);
const manifest = new URL('../prerendered-routes.json', source);
const { routes } = JSON.parse(await readFile(manifest, 'utf8'));

function renderPreview(markup, target, route) {
  const english = route.startsWith('/en');
  const currentDir = new URL('.', target).pathname;
  const relative = url => posix.relative(currentDir, url.pathname);
  const translate = (german, englishText) => english ? englishText : german;
  const previewNote = translate(
    'Lokaler Vorschau-Build. Demo und Anfrageformular sind in der Entwicklungsansicht verfügbar.',
    'Local preview build. The developer view includes the interactive demo and inquiry form.',
  );
  const developerView = translate('Entwicklungsansicht öffnen', 'Open developer view');
  const previewControls = `
<p class="shell" style="padding-block: 1rem">${previewNote} <a href="http://127.0.0.1:4200${route}/">${developerView}</a></p>
<script>
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('primary-nav');
  toggle.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', nav.classList.toggle('is-open'));
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
  });
</script>`;

  return markup
    .replace(/<base\b[^>]*>/i, '<meta name="robots" content="noindex">')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/(\s(?:href|src)=")([^"]+)"/g, (original, attribute, value) => {
      if (value.startsWith('/') && !value.startsWith('//')) {
        const [path, suffix] = value.match(/^[^?#]*|[?#].*$/g);
        const localPath = path.slice(1);
        const file = path.endsWith('/')
          ? new URL(localPath + 'index.html', output)
          : new URL(localPath, source);
        return attribute + relative(file) + (suffix ?? '') + '"';
      }
      if (/^styles-[\w-]+\.css$/.test(value)) {
        return attribute + relative(new URL(value, source)) + '"';
      }
      return original;
    })
    .replace('</body>', previewControls + '</body>');
}

for (const route of Object.keys(routes)) {
  const file = route.slice(1) + '/index.html';
  const target = new URL(file, output);
  await mkdir(new URL('.', target), { recursive: true });
  const markup = await readFile(new URL(file, source), 'utf8');
  await writeFile(target, renderPreview(markup, target, route));
}

await writeFile(new URL('open.js', output), 'location.replace(new URL("./de/index.html", document.currentScript.src));\n');
console.log('Dateivorschau erstellt. Öffne index.html im Projektordner.');
