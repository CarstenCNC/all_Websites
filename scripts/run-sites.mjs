import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const mode = process.argv[2];
const npm = process.env.npm_execpath;
if (!npm || !['build', 'check'].includes(mode)) throw new Error('Use npm run build or npm run check');

const { sites } = JSON.parse(readFileSync(new URL('./site-inputs.json', import.meta.url), 'utf8'));
const failures = [];

for (const [id, directory] of Object.entries(sites)) {
  console.log(`\n--- ${directory} ---`);
  const args = ['run', `${mode === 'build' ? 'build' : 'preview'}:${id}`];
  const build = spawnSync(process.execPath, [npm, ...args], { stdio: 'inherit' });
  if (build.status !== 0) {
    failures.push(`${directory} (${args[1]})`);
    continue;
  }
  if (mode === 'check') {
    const env = id === 'werk-ai-player' ? { ...process.env, PLAYWRIGHT_NETLIFY_PREVIEW: '1' } : process.env;
    const test = spawnSync(process.execPath, [npm, '--prefix', directory, 'test'], { stdio: 'inherit', env });
    if (test.status !== 0) failures.push(`${directory} (tests)`);
  }
}

if (failures.length) {
  console.error(`\nFailed: ${failures.join(', ')}`);
  process.exitCode = 1;
}
