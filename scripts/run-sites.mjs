import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const mode = process.argv[2];
const npm = process.env.npm_execpath;
if (!npm || !['build', 'check'].includes(mode)) throw new Error('Use npm run build or npm run check');

const { sites } = JSON.parse(readFileSync(new URL('./site-inputs.json', import.meta.url), 'utf8'));
const { companies } = JSON.parse(readFileSync(new URL('../STEP2_GROUP_REGISTRY.json', import.meta.url), 'utf8'));
const failures = [];

// The aggregate command runs in one shell, Netlify builds run per project.
// In particular, CORE and Player interpret SITE_URL as their own origin.
function environment(id) {
  const env = { ...process.env };
  delete env.SITE_URL;
  delete env.SITE_ORIGIN;
  const variable = { 'werk-ai-player': 'SITE_URL', 'werk-ai-studio': 'SITE_ORIGIN' }[id];
  if (mode === 'build' && variable) {
    const config = readFileSync(new URL('../' + sites[id] + '/netlify.toml', import.meta.url), 'utf8');
    const production = config.split('[context.production.environment]')[1]?.split('[')[0];
    const origin = production?.match(new RegExp('^\\s*' + variable + '\\s*=\\s*"([^"]+)"', 'm'))?.[1];
    const company = companies.find(c => c.id === id && c.publicationStatus === 'public-website');
    if (!company || origin !== new URL(company.website).origin) {
      throw new Error(`${id}: check ${variable} in netlify.toml and the network registry`);
    }
    env[variable] = origin;
  }
  return env;
}

for (const [id, directory] of Object.entries(sites)) {
  console.log(`\n--- ${directory} ---`);
  const args = ['run', `${mode === 'build' ? 'build' : 'preview'}:${id}`];
  const env = environment(id);
  const build = spawnSync(process.execPath, [npm, ...args], { stdio: 'inherit', env });
  if (build.status !== 0) {
    failures.push(`${directory} (${args[1]})`);
    continue;
  }
  if (mode === 'check') {
    if (id === 'werk-ai-player') env.PLAYWRIGHT_NETLIFY_PREVIEW = '1';
    const test = spawnSync(process.execPath, [npm, '--prefix', directory, 'test'], { stdio: 'inherit', env });
    if (test.status !== 0) failures.push(`${directory} (tests)`);
  }
}

if (failures.length) {
  console.error(`\nFailed: ${failures.join(', ')}`);
  process.exitCode = 1;
}
