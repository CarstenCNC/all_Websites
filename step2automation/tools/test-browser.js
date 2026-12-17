const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { aliases, createRoutes } = require('./build-site');
const config = require('../site.config.json');

const { QA_MODULES, CHROME_PATH } = process.env;
if (!QA_MODULES || !CHROME_PATH) throw new Error('Set QA_MODULES to the directory containing puppeteer-core and axe-core, and CHROME_PATH to Chrome.');
const puppeteer = require(path.join(QA_MODULES, 'puppeteer-core'));
const axePath = require.resolve(path.join(QA_MODULES, 'axe-core/axe.min.js'));
const base = 'http://127.0.0.1:' + Number(process.env.PORT || 4176);
const output = path.resolve(process.env.QA_OUTPUT || '../STEP2_WEBSITE_QA');
const { routes } = createRoutes();

async function evaluateRoute(page, to) {
  const response = await page.goto(base + to, { waitUntil: 'load' });
  assert.equal(response.status(), 200, to);
  assert.match(response.headers()['x-robots-tag'], /noindex/);
}

async function accessibility(page, label) {
  await page.evaluate(await fs.readFile(axePath, 'utf8'));
  const result = await page.evaluate(async () => {
    const { violations } = await axe.run({ runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } });
    return violations.map(item => ({ id: item.id, nodes: item.nodes.map(node => node.target) }));
  });
  assert.deepEqual(result, [], label);
  return label;
}

async function testUploadInquiry(page) {
  await page.waitForFunction(() => !document.querySelector('#project-request button').disabled);
  assert.equal(await page.$eval('#project-request', form => form.checkValidity()), false);
  await page.type('[name="email"]', 'invalid');
  assert.equal(await page.$eval('[name="email"]', field => field.validity.typeMismatch), true);
  await page.evaluate(() => {
    document.querySelector('[data-include]').click();
    const fields = document.querySelector('#project-request').elements;
    fields.projectType.selectedIndex = 1;
    fields.name.value = 'Synthetic QA';
    fields.company.value = 'Test Fixture';
    fields.email.value = 'test@fixture.invalid';
    fields.machines.value = 'Test CNC';
    fields.description.value = 'Synthetic browser test';
    fields.privacy.checked = true;
    const transfer = new DataTransfer();
    transfer.items.add(new File(['not a PDF'], 'invalid.svg', { type: 'image/svg+xml' }));
    fields.attachments.files = transfer.files;
    fields.attachments.dispatchEvent(new Event('input', { bubbles: true }));
  });
  assert.equal(await page.$eval('[name="attachments"]', field => field.validity.customError), true);
  await page.evaluate(() => {
    const attachments = document.querySelector('[name="attachments"]');
    const transfer = new DataTransfer();
    transfer.items.add(new File(['not a PDF'], 'invalid.pdf', { type: 'application/pdf' }));
    attachments.files = transfer.files;
    attachments.dispatchEvent(new Event('input', { bubbles: true }));
  });
  const invalidPost = page.waitForResponse(response => response.url().endsWith('/api/project-request') && response.request().method() === 'POST');
  await page.click('#project-request button');
  assert.equal((await invalidPost).status(), 415);
  await page.waitForSelector('#request-field-error');
  assert.equal(await page.$eval('[name="attachments"]', field => field === document.activeElement), true);
  await page.evaluate(() => {
    const attachments = document.querySelector('[name="attachments"]');
    const transfer = new DataTransfer();
    transfer.items.add(new File(['%PDF-1.4\n%%EOF\n'], 'fixture.pdf', { type: 'application/pdf' }));
    attachments.files = transfer.files;
    attachments.dispatchEvent(new Event('input', { bubbles: true }));
  });
  assert.equal(await page.$eval('#project-request', form => form.checkValidity()), true);
  const post = page.waitForResponse(response => response.url().endsWith('/api/project-request') && response.request().method() === 'POST');
  await page.click('#project-request button');
  const response = await post;
  assert.equal(response.status(), 201);
  assert.match(await response.request().fetchPostData(), /name="cellLayout"/);
  const result = await response.json();
  assert.equal(result.preview, true);
  await page.waitForFunction(reference => document.querySelector('#request-status').textContent.includes(reference), {}, result.reference);
  assert.equal(await page.$eval('#project-request [name="name"]', field => field.value), '');
  return ['required and invalid email', 'file filters and inline server error', 'multipart PDF accepted by staging', 'reset and reference'];
}

async function testPlannerVariants(page) {
  const setNumber = (selector, value) => page.$eval(selector, (input, value) => {
    input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }, String(value));
  const variant = () => page.$eval('[data-variant]', el => el.textContent);
  const select = (field, value) => page.select('[data-option="' + field + '"]', value);
  await page.click('.cp-floor summary');
  await setNumber('[data-area-x]', 14);
  await setNumber('[data-area-z]', 9);
  await page.click('[data-action="resize"]');
  assert.equal(await page.$eval('[data-area-size]', el => el.textContent), '14 × 9 m');

  await page.click('[data-add="robot"]');
  await select('payload', '500');
  assert.match(await variant(), /500 kg/);
  await select('family', 'cobot');
  await select('payload', '50');
  assert.match(await variant(), /Cobot 50 kg/);
  assert.equal(await page.$eval('[data-cost]', el => el.value), '', 'Variant must have its own price');
  await setNumber('[data-cost]', 3000);
  await page.click('[data-action="transfer"]');
  assert.equal(await page.$eval('#eco-investment', el => el.valueAsNumber), 4250);

  await page.click('[data-add="machine"]');
  for (const model of ['lathe', 'press', 'injection', 'inspection']) {
    await select('model', model);
    assert.equal(await page.$eval('[data-option="model"]', el => el.value), model);
  }
  await page.click('[data-add="fence"]');
  await select('width', '1.2');
  await select('height', '2.2');
  assert.match(await variant(), /1[.,]2 × 2[.,]2 m/);
  await page.click('[data-add="gate"]');
  await select('kind', 'sliding');
  await select('width', '2.5');
  await select('lock', 'escape');
  assert.match(await variant(), /Fluchtentriegelung|escape release/i);
  await page.click('[data-add="safety"]');
  for (const device of ['curtain', 'scanner', 'estop', 'beam']) {
    await select('device', device);
    assert.equal(await page.$eval('[data-option="device"]', el => el.value), device);
  }
  await page.click('[data-add="conveyor"]');
  await setNumber('[data-option="length"]', 10.5);
  await setNumber('[data-option="width"]', 1.15);
  assert.match(await variant(), /10[.,]5 × 1[.,]15 m/);
  await setNumber('[data-area-x]', 4);
  await page.click('[data-action="resize"]');
  assert.equal(await page.$eval('[data-area-size]', el => el.textContent), '14 × 9 m', 'Long conveyor must still fit');
}

async function testBrandedModels(page) {
  const choose = value => page.click(`[data-models] input[value="${value}"]`);
  const cost = () => page.$eval('[data-cost]', el => el.value);
  const rendered = () => page.$eval('[data-detail]', async canvas => {
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const data = canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data;
    let pixels = 0;
    for (let i=3; i<data.length; i+=4) if (data[i]) pixels++;
    return pixels;
  });
  await page.click('[data-add="kuka"]');
  await page.click('.cp-costs summary');
  await page.type('[data-cost]', '1234');
  await page.click('.cp-costs summary');
  for (const [type, variants] of [
    ['kuka', [['agilus','KR AGILUS'], ['quantec','KR QUANTEC'], ['cybertech','KR CYBERTECH']]],
    ['keyence', [['reader','SR-X'], ['sensor','IV3'], ['vision','CV-X']]]
  ]) {
    if (type === 'keyence') await page.click('[data-add="keyence"]');
    const pose = await page.$eval('[data-position]', el => el.textContent);
    await page.click('[data-inspect]');
    await page.waitForSelector('dialog[open]');
    const areas = new Set();
    for (const [value,name] of variants) {
      await choose(value);
      const pixels = await rendered();
      assert.ok(pixels > 1000, name + ' visible in 3D detail');
      areas.add(pixels);
      assert.ok(await page.$eval('#cp-detail-title', el => el.textContent).then(title => title.includes(name)));
      assert.equal(await cost(), value === 'cybertech' ? '1234' : '');
    }
    assert.equal(areas.size, variants.length, 'Distinct models');
    await page.focus('[data-detail]');
    await page.keyboard.press('ArrowRight');
    assert.ok(!areas.has(await rendered()), 'Detail view turns independently');
    await page.keyboard.press('Escape');
    await page.waitForSelector('.cp-properties [data-models]');
    assert.equal(await page.$eval('[data-position]', el => el.textContent), pose);
  }
  await page.click('[data-include]');
  const summary = await page.evaluate(() => window.CellPlanner.summary());
  assert.match(summary, /KUKA.*KR CYBERTECH.*KR 20 R1810-2/);
  assert.match(summary, /KEYENCE.*CV-X/);
  await page.click('[data-include]');
}

async function testPlanner(page) {
  const count = () => page.$eval('[data-count]', el => Number(el.textContent));
  assert.ok(await count() > 0, 'Example cell is visible on first visit');
  assert.equal(await page.evaluate(() => window.CellPlanner.summary()), '');
  await testBrandedModels(page);
  for (let remaining = await count(); remaining > 0; remaining--) {
    await page.click('[data-action="remove"]');
  }
  assert.equal(await count(), 0);
  await page.evaluate(() => {
    const paletteButton = document.querySelector('[data-add="robot"]');
    const canvas = document.querySelector('[data-scene]');
    canvas.scrollIntoView({ block: 'center' });
    const rect = canvas.getBoundingClientRect();
    const data = { dataTransfer: new DataTransfer(), bubbles: true, cancelable: true,
      clientX: rect.left + rect.width / 2, clientY: rect.top + rect.height / 2 };
    paletteButton.dispatchEvent(new DragEvent('dragstart', data));
    canvas.dispatchEvent(new DragEvent('dragover', data));
    canvas.dispatchEvent(new DragEvent('drop', data));
    paletteButton.dispatchEvent(new DragEvent('dragend', data));
  });
  assert.equal(await count(), 1);
  await page.click('[data-add="robot"]');
  assert.equal(await count(), 2);
  const position = () => page.$eval('[data-position]', el => el.textContent);
  const beforeMove = await position();
  await page.focus('[data-scene]');
  await page.keyboard.press('ArrowRight');
  assert.notEqual(await position(), beforeMove);
  const beforeRotate = await position();
  await page.click('[data-action="rotate"]');
  assert.notEqual(await position(), beforeRotate);
  await page.click('[data-action="top"]');
  assert.equal(await page.$eval('[data-action="top"]', el => el.getAttribute('aria-pressed')), 'true');
  await page.click('.cp-costs summary');
  await page.type('[data-cost]', '1250');
  await page.click('[data-action="transfer"]');
  assert.equal(await page.$eval('#eco-investment', el => el.valueAsNumber), 2500);
  await page.click('[data-action="remove"]');
  await page.click('[data-action="transfer"]');
  assert.equal(await page.$eval('#eco-investment', el => el.valueAsNumber), 1250);
  await testPlannerVariants(page);
  if (config.contactConfirmed && config.contactEmail) {
    await page.click('[data-include]');
    const body = await page.$eval('[data-inquiry-email]', el => new URL(el.href).searchParams.get('body'));
    assert.equal(body.replace(/\r\n/g, '\n'), await page.evaluate(() => window.CellPlanner.summary()));
    assert.match(body, /14 × 9 m/);
    assert.match(body, /Cobot 50 kg/);
    assert.match(body, /Fluchtentriegelung|escape release/i);
    assert.match(body, /10[.,]5 × 1[.,]15 m/);
    await page.click('[data-include]');
    assert.equal(await page.$eval('[data-inquiry-email]', el => el.search), '');
  }
}

async function testInquiry(page, lang) {
  await evaluateRoute(page, routes[lang].get('inquiry'));
  await testPlanner(page);
  let checks = [];
  if (config.projectIntake) {
    checks = await testUploadInquiry(page);
  } else {
    assert.equal(await page.$('#project-request'), null);
    if (config.contactConfirmed && config.contactEmail) {
      const expected = 'mailto:' + config.contactEmail;
      assert.equal(await page.$eval('main a[href^="mailto:"]', link => link.getAttribute('href')), expected);
      await evaluateRoute(page, routes[lang].get('contact'));
      assert.equal(await page.$eval('main a[href^="mailto:"]', link => link.getAttribute('href')), expected);
      await evaluateRoute(page, routes[lang].get('inquiry'));
      checks.push('confirmed email link on contact and project pages');
    }
    assert.equal((await fetch(base + '/api/project-request')).status, 404);
    checks.push('upload form and API disabled');
  }
  await page.evaluate(() => {
    const form = document.querySelector('#economy-form');
    for (const [field, value] of Object.entries({ investment: 10000, days: 200, shifts: 1, labourHours: 2, labourCost: 25, runningCost: 5000 })) {
      form.elements[field].value = value;
    }
  });
  await page.click('#economy-form button');
  const estimate = await page.$eval('#economy-form output', element => element.value);
  assert.match(estimate, /5[.,]000/);
  assert.match(estimate, /: 2 (Jahre|years)/);
  await page.evaluate(() => { document.querySelector('#economy-form [name="runningCost"]').value = 10000; });
  await page.click('#economy-form button');
  assert.match(await page.$eval('#economy-form output', element => element.value), /Keine Amortisation|does not pay back/);
  return [lang, ...checks, 'positive and zero annual effect'];
}

async function run() {
  await fs.mkdir(output, { recursive: true });
  const browser = await puppeteer.launch({ executablePath: CHROME_PATH, headless: true });
  const evidence = { browser: await browser.version(), routes: 0, mobileRoutes: 0, redirects: 0, accessibility: [], inquiries: [], issues: [] };
  try {
    const page = await browser.newPage();
    page.on('pageerror', error => evidence.issues.push(error.message));
    page.on('console', message => {
      if (message.type() !== 'error') return;
      const url = message.location().url;
      const expectedRejection = url === base + '/api/project-request' && /\b415\b/.test(message.text());
      if (!expectedRejection) evidence.issues.push(url + ' ' + message.text());
    });
    await page.setViewport({ width: 1440, height: 1000 });
    for (const [lang, links] of Object.entries(routes)) {
      for (const to of links.values()) {
        await evaluateRoute(page, to);
        const structure = await page.evaluate(() => ({
          lang: document.documentElement.lang,
          headings: document.querySelectorAll('h1').length,
          brokenImages: [...document.images].filter(image => image.complete && !image.naturalWidth).length
        }));
        assert.deepEqual(structure, { lang, headings: 1, brokenImages: 0 }, to);
        evidence.routes += 1;
      }
    }
    for (const [source, id] of Object.entries(aliases)) {
      await evaluateRoute(page, source);
      assert.equal(new URL(page.url()).pathname, routes[source.startsWith('/en/') ? 'en' : 'de'].get(id));
      evidence.redirects += 1;
    }
    for (const [lang, links] of Object.entries(routes)) {
      await evaluateRoute(page, links.get('home'));
      const actions = await page.$$eval('.hero .actions a', links => links.map(link => link.getAttribute('href')));
      assert.deepEqual(actions, ['#inquiry-contact', '#cell-planner'].map(hash => links.get('inquiry') + hash));
      for (const id of ['robotics', 'integration', 'cnc', 'grippers', 'vision', 'solutions', 'robot-cells']) {
        await evaluateRoute(page, links.get(id));
        assert.ok(await page.$eval('.with-visual h1', async heading => {
          await document.fonts.ready;
          return heading.scrollWidth <= heading.clientWidth + 1;
        }), `${lang}/${id} heading exceeds the text column`);
      }
    }
    await evaluateRoute(page, '/');
    await page.$$eval('.cell-visual img', images => Promise.all(images.map(image => {
      image.loading = 'eager';
      return image.decode();
    })));
    await page.screenshot({ path: path.join(output, 'automation-home-desktop.png'), fullPage: true });
    evidence.accessibility.push(await accessibility(page, 'DE desktop home'));
    await evaluateRoute(page, routes.de.get('cnc'));
    await page.screenshot({ path: path.join(output, 'automation-cnc-desktop.png'), fullPage: true });
    evidence.accessibility.push(await accessibility(page, 'DE desktop CNC'));

    await page.setViewport({ width: 320, height: 844, isMobile: true, hasTouch: true });
    for (const links of Object.values(routes)) {
      for (const to of links.values()) {
        await evaluateRoute(page, to);
        const overflow = await page.evaluate(() => {
          const viewport = document.documentElement.clientWidth;
          if (document.documentElement.scrollWidth <= viewport) return [];
          const nodes = [...document.querySelectorAll('body *')].filter(node => {
            const box = node.getBoundingClientRect();
            return box.right > viewport + 1 || (node.clientWidth && box.left + node.scrollWidth > viewport + 1);
          }).map(node => node.tagName + '.' + node.className).slice(0, 10);
          return [`${document.documentElement.scrollWidth}px on a ${viewport}px viewport`, ...nodes];
        });
        assert.deepEqual(overflow, [], to);
        evidence.mobileRoutes += 1;
      }
    }

    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    await evaluateRoute(page, '/');
    await page.screenshot({ path: path.join(output, 'automation-home-mobile.png'), fullPage: true });
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.hash), '#main-content');
    await page.keyboard.press('Enter');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'main-content');
    await page.click('.mobile-nav summary');
    assert.equal(await page.$eval('.mobile-nav', details => details.open), true);
    await page.screenshot({ path: path.join(output, 'automation-menu-mobile.png') });
    await Promise.all([page.waitForNavigation(), page.click('.mobile-nav [hreflang="en"]')]);
    assert.equal(new URL(page.url()).pathname, '/en/');
    evidence.accessibility.push(await accessibility(page, 'EN mobile home'));

    for (const [lang, width] of [['de', 390], ['en', 320]]) {
      await page.setViewport({ width, height: 844, isMobile: true, hasTouch: true });
      evidence.inquiries.push(await testInquiry(page, lang));
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), true, 'Mobile inquiry overflow');
      await page.screenshot({ path: path.join(output, `automation-inquiry-${lang}-mobile.png`), fullPage: true });
      evidence.accessibility.push(await accessibility(page, `${lang} mobile inquiry`));
      await evaluateRoute(page, routes[lang].get('terms'));
      evidence.accessibility.push(await accessibility(page, `${lang} mobile terms`));
    }
    await page.setJavaScriptEnabled(false);
    await evaluateRoute(page, '/');
    assert.equal(await page.$eval('.hero h1', heading => heading.textContent.trim()), 'Roboterzellen für Ihre Fertigung');
    assert.match(await page.$eval('.hero .lead', lead => lead.textContent), /KUKA-Roboter.*KEYENCE-Kameras/);
    assert.ok(await page.$eval('.hero img', image => image.naturalWidth > 0 && image.currentSrc.includes('kuka-keyence')));
    await page.click('.mobile-nav summary');
    assert.equal(await page.$eval('.mobile-nav', details => details.open), true);
    await page.click('.mobile-nav summary');
    await Promise.all([page.waitForNavigation(), page.click(`footer a[href="${routes.de.get('terms')}"]`)]);
    assert.equal(new URL(page.url()).pathname, routes.de.get('terms'));
    await page.click('.mobile-nav summary');
    await Promise.all([page.waitForNavigation(), page.click('.mobile-nav [hreflang="en"]')]);
    assert.equal(new URL(page.url()).pathname, routes.en.get('terms'));
    const anchor = '.s2t a[href^="#"]';
    const target = await page.$eval(anchor, link => link.hash);
    await page.focus(anchor);
    await page.keyboard.press('Enter');
    assert.equal(new URL(page.url()).hash, target);
    assert.equal(await page.$eval(':target', element => '#' + element.id), target);
    evidence.noScriptTerms = true;
    assert.deepEqual(evidence.issues, []);
    evidence.noScriptNavigation = true;
    await fs.writeFile(path.join(output, 'automation-browser.json'), JSON.stringify(evidence, null, 2));
    console.log(JSON.stringify(evidence, null, 2));
  } finally {
    await browser.close();
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
