import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import terms from '../../scripts/terms.cjs';
import routes from '../src/app/routes.json' with { type: 'json' };
import group from '../../scripts/group-ui.cjs';
import registry from '../../STEP2_GROUP_REGISTRY.json' with { type: 'json' };

// Compile the same native HTML as the static sites into Angular's SSR and client views.
const blocks = ['switcher', 'section', 'footer'].map(part =>
  `@case ('${part}') { @if (language() === 'de') {
    ${group[part]('werk-ai-player', 'de')}
  } @else {
    ${group[part]('werk-ai-player', 'en')}
  } }`);
await writeFile(new URL('../src/app/group-panel.generated.html', import.meta.url),
  `@switch (part()) {\n${blocks.join('\n')}\n}\n`);

const links = {
  terms: Object.fromEntries(['de','en'].map(lang => [lang, {
    label: terms.label(lang), title: terms.title(lang), description: terms.description(lang)
  }])),
  overview: registry.group.overview,
  studio: { de: group.website('werk-ai-studio', 'de'), en: group.website('werk-ai-studio', 'en') }
};
await writeFile(new URL('../src/app/group-links.generated.json', import.meta.url), JSON.stringify(links));

// Keep the full contract in its lazy route. SSR and hydration compile the same local text.
const article = lang => terms.render(lang, { pageHref: `/${lang}/${routes[lang].business}/` })
  .replaceAll('@', '&#64;').replaceAll('{', '&#123;').replaceAll('}', '&#125;');
await writeFile(new URL('../src/app/terms.generated.html', import.meta.url),
  `<div class="page-hero"><div class="shell">
    <nav class="crumbs" [attr.aria-label]="t('Brotkrumennavigation', 'Breadcrumb')">
      <a [href]="url()">{{ name('home') }}</a><span aria-hidden="true">/</span><span aria-current="page">{{ name(key) }}</span>
    </nav>
    <h1>{{ copy.title }}</h1>
  </div></div>
  <div class="shell">@if (language === 'de') { ${article('de')} } @else { ${article('en')} }</div>\n`);
terms.writeAssets(fileURLToPath(new URL('../public/', import.meta.url)));
