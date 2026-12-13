import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';

const inputs = JSON.parse(readFileSync(new URL('./site-inputs.json', import.meta.url), 'utf8'));

test('Netlify ignore decisions against real Git history (local simulation)', async t => {
  const cwd = mkdtempSync(join(tmpdir(), 'step2-ignore-'));
  t.after(() => rmSync(cwd, { force: true, recursive: true }));
  const git = (...args) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
  function write(file, value = 'fixture\n') {
    const target = join(cwd, file);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, value);
  }
  function commit(...files) {
    for (const file of files) write(file);
    git('add', '-A');
    git('commit', '-qm', files.join(', ') || 'delete or rename fixture');
    return git('rev-parse', 'HEAD');
  }
  function expectBuilds(cached, current, expected) {
    for (const [site, directory] of Object.entries(inputs.sites)) {
      const { env } = process;
      const result = spawnSync(process.execPath, ['scripts/netlify-ignore.mjs', directory], {
        cwd,
        encoding: 'utf8',
        env: { ...env, CACHED_COMMIT_REF: cached ?? '', COMMIT_REF: current ?? '' }
      });
      assert.equal(result.status, Number(expected.includes(site)), `${directory}: ${result.stdout} ${result.stderr}`);
    }
  }

  git('init', '-q');
  git('config', 'user.name', 'Ignore test');
  git('config', 'user.email', 'test@example.invalid');
  git('config', 'commit.gpgsign', 'false');
  git('config', 'core.autocrlf', 'false');
  mkdirSync(join(cwd, 'scripts'));
  copyFileSync(new URL('./netlify-ignore.mjs', import.meta.url), join(cwd, 'scripts', 'netlify-ignore.mjs'));
  write('scripts/site-inputs.json', JSON.stringify({
    ...inputs,
    sharedInputs: { ...inputs.sharedInputs, 'packages/ui/': ['step2part', 'werk-core'] }
  }));
  const all = Object.keys(inputs.sites);
  const initial = commit('README.md');

  await t.test('A, B and C: single-site and cumulative multi-site changes', () => {
    const part = commit('step2part/index.html');
    const calc = commit('step2calc/templates/index.html');
    const elox = commit('step2elox/src/site.mjs');
    expectBuilds(initial, part, ['step2part']);
    expectBuilds(part, calc, ['step2calc']);
    expectBuilds(initial, calc, ['step2part', 'step2calc']);
    expectBuilds(calc, elox, ['step2elox']);
    expectBuilds(part, elox, ['step2calc', 'step2elox']);
  });
  await t.test('D: shared component rebuilds precisely its registered consumers', () => {
    const before = git('rev-parse', 'HEAD');
    expectBuilds(before, commit('packages/ui/button.js'), ['step2part', 'werk-core']);
    const sharedFileBase = git('rev-parse', 'HEAD');
    expectBuilds(sharedFileBase, commit('scripts/keep-words.cjs'), inputs.sharedInputs['scripts/keep-words.cjs']);
    const termsBase = git('rev-parse', 'HEAD');
    expectBuilds(termsBase, commit('legal/terms/terms.json'), all);
    const pdfBase = git('rev-parse', 'HEAD');
    expectBuilds(pdfBase, commit('legal/terms/output/pdf/edition.pdf'), all);
    const rendererBase = git('rev-parse', 'HEAD');
    expectBuilds(rendererBase, commit('scripts/terms.cjs'), all);
  });
  await t.test('E: central scripts and root lockfile rebuild all, local lockfile rebuilds one', () => {
    const before = git('rev-parse', 'HEAD');
    const config = commit('scripts/build-config.mjs');
    const lock = commit('package-lock.json');
    const playerLock = commit('WERK-AI Player/package-lock.json');
    expectBuilds(before, config, all);
    expectBuilds(config, lock, all);
    expectBuilds(lock, playerLock, ['werk-ai-player']);
    expectBuilds(playerLock, commit('step2elox/package.json'), ['step2elox']);
  });
  await t.test('F: documentation and local QA changes skip all', () => {
    const before = git('rev-parse', 'HEAD');
    expectBuilds(before, commit('DEPLOYMENT.md', 'step2part/docs/TEST_REPORT.md',
      'step2elox/README.md', 'step2elox/docs/TEST_REPORT.md', 'WERK-AI Studio/README.md',
      'STEP2_WEBSITE_QA/report.json', 'index.html'), []);
  });
  await t.test('rename, including deleted paths and a directory with spaces', () => {
    const before = git('rev-parse', 'HEAD');
    git('mv', 'step2part/index.html', 'WERK-AI Player/example.html');
    expectBuilds(before, commit(), ['step2part', 'werk-ai-player']);
  });
  await t.test('G: first deploy, cacheless retry, bad/missing refs and rewritten history build', () => {
    const head = git('rev-parse', 'HEAD');
    expectBuilds(undefined, head, all);
    expectBuilds(initial, undefined, all);
    expectBuilds(head, head, all);
    expectBuilds('0'.repeat(40), head, all);
    expectBuilds('--all', head, all);
    expectBuilds(head, initial, all);
  });
});
