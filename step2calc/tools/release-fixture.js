const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const root = path.resolve(__dirname, '..');

function createFixture() {
  const workspace = fs.mkdtempSync(path.join(os.tmpdir(), 'step2calc-qa-'));
  const temp = path.join(workspace, 'step2calc');
  fs.mkdirSync(temp);
  fs.mkdirSync(path.join(workspace, 'scripts'));
  for (const file of ['scripts/keep-words.cjs', 'scripts/group-ui.cjs', 'scripts/group-ui.css', 'scripts/terms.cjs', 'STEP2_GROUP_REGISTRY.json']) {
    fs.copyFileSync(path.join(root, '..', file), path.join(workspace, file));
  }
  fs.cpSync(path.join(root, '../legal/terms'), path.join(workspace, 'legal/terms'), { recursive: true });
  for (const file of ['tools', 'content', 'site.config.json', 'assets', 'css', 'js', 'deployment']) {
    fs.cpSync(path.join(root, file), path.join(temp, file), { recursive: true });
  }
  const configPath = path.join(temp, 'site.config.json');
  const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const save = () => fs.writeFileSync(configPath, JSON.stringify(config));
  Object.assign(config, {
    siteUrl: '', contactEmail: '', contactConfirmed: false, legalApproved: false,
    privacyApproved: false, productMediaApproved: false, projectIntake: false,
    showDevelopmentMedia: false, homeScreenshotApproved: false, developmentMediaApproved: false
  });
  save();
  const approve = () => {
    Object.assign(config, {
      siteUrl: 'https://qa-fixture.net', contactEmail: 'contact@qa-fixture.net',
      domainReady: true, showDevelopmentMedia: true, logoUrl: '/assets/brand/step2calc-logo.svg',
      homeScreenshotApproved: false, developmentMediaApproved: true, logoApproved: true,
      companyName: 'step2calc QA fixture', brandApproved: true, contactConfirmed: true,
      legalEntity: 'QA fixture', address: 'QA fixture', representative: 'QA fixture',
      imprintText: 'Deutsche Impressums-Testdaten.', privacyText: 'Deutsche Datenschutz-Testdaten.',
      imprintTextEn: 'English legal test data.', privacyTextEn: 'English privacy test data.',
      legalApproved: true, privacyApproved: true, productMediaApproved: true, projectIntake: true
    });
    save();
  };
  const dispose = () => {
    if (path.basename(workspace).startsWith('step2calc-qa-') &&
        path.dirname(fs.realpathSync(workspace)) === fs.realpathSync(os.tmpdir())) fs.rmSync(workspace, { recursive: true });
  };
  return { temp, config, save, approve, dispose };
}

module.exports = { createFixture };
