import { writeFile } from 'node:fs/promises';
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
  overview: registry.group.overview,
  studio: { de: group.website('werk-ai-studio', 'de'), en: group.website('werk-ai-studio', 'en') }
};
await writeFile(new URL('../src/app/group-links.generated.json', import.meta.url), JSON.stringify(links));
