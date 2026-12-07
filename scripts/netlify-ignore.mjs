import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' });
const inDirectory = (file, directory) => file.startsWith(directory + '/');
const commitHash = /^(?:[a-f0-9]{40}|[a-f0-9]{64})$/i;

function isDocumentation(file, directories) {
  if (!file.endsWith('.md')) return false;
  const [first, second, third] = file.split('/');
  return !second || (directories.includes(first) &&
    (!third || second === 'docs' || second === 'deployment' || second === 'deploy')) ||
    /^step2(?:part|automation)\/services\/inquiry\/README\.md$/.test(file);
}

function changedInput(website) {
  const { sites, sharedInputs } = JSON.parse(readFileSync(new URL('./site-inputs.json', import.meta.url), 'utf8'));
  const directories = Object.values(sites);
  if (!directories.includes(website)) throw new Error('Website directory is unknown');
  for (const [prefix, consumers] of Object.entries(sharedInputs)) {
    if (!prefix || !Array.isArray(consumers) || !consumers.length ||
      consumers.some(consumer => !Object.hasOwn(sites, consumer))) {
      throw new Error('Invalid shared input mapping: ' + prefix);
    }
  }

  const { CACHED_COMMIT_REF: cached, COMMIT_REF: current } = process.env;
  if (!commitHash.test(cached) || !commitHash.test(current) || cached === current) {
    throw new Error('No distinct cached and current Git commits');
  }
  // Shallow history, rewritten branches and invalid refs fall back to a build.
  git('merge-base', '--is-ancestor', cached, current);
  const files = git('diff', '--name-only', '--no-renames', '-z', cached, current, '--').split('\0').filter(Boolean);

  return files.find(file => {
    // Unlisted root paths are potentially shared build inputs.
    const shared = Object.entries(sharedInputs).filter(([input]) => file === input || (input.endsWith('/') && file.startsWith(input)));
    if (shared.length) return shared.some(([, consumers]) => consumers.some(consumer => sites[consumer] === website));
    if (isDocumentation(file, directories) || file === 'index.html' ||
      ['.idea', 'STEP2_WEBSITE_QA', '.github/workflows'].some(directory => inDirectory(file, directory))) return false;
    const owner = directories.find(directory => inDirectory(file, directory));
    return !owner || owner === website;
  });
}

try {
  const changed = changedInput(process.argv[2]);
  process.exitCode = changed ? 1 : 0;
  console.log(changed ? ('Build: ' + changed) : 'Skip: no changed build inputs');
} catch (error) {
  process.exitCode = 1;
  console.log('Build: ' + error.message);
}
