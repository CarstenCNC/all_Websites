const homeScreenshot = 'assets/visuals/feature-tree-light.png';

function showsHomeScreenshot(config) {
  return config.homeScreenshotApproved === true || config.showDevelopmentMedia === true;
}

function publicFiles(config) {
  const files = ['assets/fonts/inter-latin.woff2', 'assets/fonts/OFL-Inter.txt',
    'css/style.css', 'css/group.css', 'js/main.js', 'js/machine-rate.js'];
  if (config.logoUrl) files.push('assets/brand/step2calc-icon.svg', 'assets/brand/step2calc-logo.svg');
  else files.push('assets/icons/step-model.svg');
  if (showsHomeScreenshot(config)) files.push(homeScreenshot);
  if (config.showDevelopmentMedia === true) files.push('assets/visuals/mixed-holes.png');
  return files;
}

module.exports = { homeScreenshot, showsHomeScreenshot, publicFiles };
