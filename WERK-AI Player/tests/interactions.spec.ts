import { expect, test, type Page } from '@playwright/test';

const networkCalls = (page: Page) => {
  const calls: string[] = [];
  page.on('request', (request) => {
    if (['xhr', 'fetch'].includes(request.resourceType()) || request.method() !== 'GET') {
      calls.push(request.url());
    }
  });
  return calls;
};

for (const language of ['de', 'en'] as const) {
  test(`prerendered controls wait for client handlers in ${language}`, async ({ page }) => {
    await page.route('**/*.js', route => route.abort());
    await page.goto(`/${language}/`);
    await expect(page.getByTestId('demo-model')).toBeDisabled();
    await expect(page.getByTestId('demo-question')).toBeDisabled();
    await page.goto(language === 'de' ? '/de/anfrage/' : '/en/inquiry/');
    await expect(page.getByTestId('inquiry-name')).toBeDisabled();
    await expect(page.getByTestId('inquiry-submit')).toBeDisabled();
    await expect(page.locator('main a[href^="mailto:"]').first()).toBeVisible();
  });

  test(`product demonstration answers from examples in ${language}`, async ({ page }) => {
    await page.goto(`/${language}/`);
    const status = page.locator('.hero-platform');
    await expect(status).toHaveAttribute('href', `/${language}/download/`);
    await expect(status).toContainText(language === 'de' ? 'Noch kein Windows-Download' : 'No Windows download yet');
    const howItWorks = page.getByRole('link', { name: /^(So funktioniert es|How it works)$/ });
    await howItWorks.click();
    await expect(page).toHaveURL(new RegExp(`/${language}/?#how$`));
    await page.getByRole('main').getByRole('link', { name: /^(WERK-AI Player entdecken|Explore WERK-AI Player)$/ }).click();
    await expect(page).toHaveURL(new RegExp(`/${language}/?#demo$`));
    const calls = networkCalls(page);
    const demo = page.locator('#demo');
    await expect(demo.getByText(/produktdemo|product demo|interaktive demo|interactive demo/i).first()).toBeVisible();
    await expect(demo.getByRole('group', { name: /Vorschauansichten|Preview views/ })).toBeVisible();
    await expect(demo.locator('.demo-note')).toContainText(language === 'de' ? 'kein KI-Modell' : 'does not run an AI model');
    const model = demo.getByTestId('demo-model');
    const send = demo.getByTestId('demo-question');
    const question = demo.locator('.user-bubble');
    const answer = demo.getByTestId('demo-answer');
    const source = demo.getByTestId('demo-source');

    await expect(model).toBeVisible();
    const models = await model.locator('option').evaluateAll((options) => options
      .map((option) => (option as HTMLOptionElement).value));
    expect(models.length).toBeGreaterThan(1);
    await expect(answer).toHaveCount(0);
    await send.click();
    await expect(answer).toBeVisible();
    const firstAnswer = await answer.innerText();
    const firstQuestion = (await question.textContent())?.trim();
    expect(firstAnswer.length).toBeGreaterThan(20);

    const sourceDetails = source.locator('xpath=ancestor::details[1]');
    await expect(sourceDetails).not.toHaveAttribute('open', '');
    await source.focus();
    await page.keyboard.press('Enter');
    await expect(sourceDetails).toHaveAttribute('open', '');

    const selectedModel = await model.inputValue();
    for (const nextModel of models.filter((value) => value !== selectedModel)) {
      await model.selectOption(nextModel);
      await expect(model).toHaveValue(nextModel);
      await expect(question).not.toHaveText(firstQuestion!);
      await send.click();
      await expect(answer).toBeVisible();
      await expect(answer).not.toHaveText(firstAnswer);
      await expect(source).toBeVisible();
    }

    const local = demo.getByTestId('demo-mode-local');
    const cloud = demo.getByTestId('demo-mode-cloud');
    await expect(local).toHaveAttribute('aria-pressed', 'true');
    await demo.getByRole('button', { name: /^(Dokumente|Documents)$/ }).click();
    await expect(demo.getByRole('heading', { name: /Beispieldokument|Sample document/ })).toBeVisible();
    await demo.getByRole('button', { name: /^(Einstellungen|Settings)$/ }).click();
    await expect(demo.getByRole('heading', { name: /Verbindungseinstellungen|Connection settings/ })).toBeVisible();
    await cloud.click();
    await expect(cloud).toHaveAttribute('aria-pressed', 'true');
    await expect(local).toHaveAttribute('aria-pressed', 'false');
    await expect(demo.getByRole('status')).toContainText('Cloud');
    await local.click();
    await expect(local).toHaveAttribute('aria-pressed', 'true');
    await expect(cloud).toHaveAttribute('aria-pressed', 'false');
    await expect(demo.getByRole('status')).toContainText(/Lokal|Local/);
    await demo.getByRole('button', { name: 'Chat', exact: true }).click();
    await expect(question).toBeVisible();
    expect(calls).toEqual([]);
  });

  test(`inquiry validates input and prepares a local email draft in ${language}`, async ({ page }) => {
    await page.goto(language === 'de' ? '/de/anfrage' : '/en/inquiry');
    const calls = networkCalls(page);
    const name = page.getByTestId('inquiry-name');
    const email = page.getByTestId('inquiry-email');
    const message = page.getByTestId('inquiry-message');
    const submit = page.getByTestId('inquiry-submit');

    await submit.click();
    await expect(name).toBeFocused();
    await expect(name).toHaveJSProperty('willValidate', true);
    expect(await name.evaluate((input: HTMLInputElement) => input.validity.valueMissing)).toBe(true);

    await name.fill('Mika Prüfer');
    await email.fill('mika');
    await message.fill('Pilotprojekt für Fertigungswissen, Rückfragen und Updates.');
    await submit.click();
    await expect(email).toBeFocused();
    expect(await email.evaluate((input: HTMLInputElement) => input.validity.typeMismatch)).toBe(true);

    await email.fill('mika@example.com');
    await name.fill('   ');
    await submit.click();
    await expect(page.getByRole('status')).toContainText(/Gib deinen Namen|Enter your name/);
    await name.fill('Mika Prüfer');
    await submit.click();
    const draftLink = page.getByRole('link', { name: /Entwurf im E-Mail-Programm öffnen|Open draft in email app/ });
    await expect(draftLink).toBeVisible();
    const draft = new URL((await draftLink.getAttribute('href'))!);
    expect(draft.protocol).toBe('mailto:');
    expect(draft.pathname).toBe('carsten@step2part.de');
    expect(draft.searchParams.get('body')).toContain('Mika Prüfer');
    expect(draft.searchParams.get('body')).toContain('mika@example.com');
    expect(draft.searchParams.get('body')).toContain('Pilotprojekt für Fertigungswissen, Rückfragen und Updates.');
    await expect(page.getByRole('status')).toContainText(/vorbereitet|ready/);
    expect(calls).toEqual([]);
  });
}

test('download routes identify the release status and offer no placeholder binaries', async ({ page }) => {
  for (const language of ['de', 'en']) {
    await page.goto(`/${language}/download`);
    const main = page.getByRole('main');
    await expect(main).toContainText(/(?:kein.{0,80}(?:veröffentlicht|verfügbar)|(?:no|not).{0,80}(?:released|published|available))/i);
    const binaryLinks = main.locator('a[href$=".exe" i], a[href$=".werkai" i], a[download]');
    await expect(binaryLinks).toHaveCount(0);
  }
});

test('both legal notices identify the provider and both privacy pages expose your rights', async ({ page }) => {
  for (const [notice, privacy] of [['/de/impressum/', '/de/datenschutzerklaerung/'], ['/en/legal-notice/', '/en/privacy-policy/']]) {
    await page.goto(notice);
    await expect(page.getByText(/step2part GmbH, Gewerbestraße 9/)).toBeVisible();
    await expect(page.getByText(/HRB 221163/)).toBeVisible();
    await page.goto(privacy);
    await expect(page.getByRole('heading', { name: /Widerspruchsrecht nach Art. 21|right to object under Article 21/ })).toBeVisible();
    await expect(page.getByRole('link', { name: 'office@step2part.de' }).first()).toHaveAttribute('href', 'mailto:office@step2part.de');
  }
});

test('help provides an expandable answer for each requested question', async ({ page }) => {
  for (const route of ['/de/hilfe', '/en/help']) {
    await page.goto(route);
    const questions = page.getByRole('main').locator('details');
    expect(await questions.count()).toBeGreaterThanOrEqual(15);
    for (const question of await questions.all()) {
      const summary = question.locator('summary');
      await summary.click();
      await expect(question).toHaveAttribute('open', '');
      const answer = question.locator(':scope > :not(summary)').first();
      await expect(answer).toBeVisible();
      expect((await answer.innerText()).trim()).toBeTruthy();
      await summary.click();
      await expect(question).not.toHaveAttribute('open', '');
    }
  }
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('the native inquiry form cannot send its contents to the site', async ({ page }) => {
    await page.goto('/de/anfrage/');
    const formRequests: string[] = [];
    const favicon = new URL('/assets/mark.svg', page.url()).href;
    await page.route('**/*', async (route) => {
      const request = route.request();
      // Chrome may request the icon after load. Keep checking every navigation, query and body.
      if (request.url() === favicon && request.method() === 'GET' &&
          !request.isNavigationRequest() && request.postData() === null) return route.continue();
      formRequests.push(request.url());
      await route.abort();
    });

    // Even if controls are re-enabled locally, native submission must stay offline.
    const form = page.locator('form.inquiry-form');
    await expect(form).toHaveAttribute('method', 'dialog');
    await expect(page.getByTestId('inquiry-submit')).toBeDisabled();
    await form.evaluate(node => {
      for (const control of node.querySelectorAll('[disabled]')) control.removeAttribute('disabled');
    });
    await page.getByTestId('inquiry-name').fill('Mika Prüfer');
    await page.getByTestId('inquiry-email').fill('mika@example.com');
    await page.getByTestId('inquiry-message').fill('Pilotprojekt für Fertigungswissen.');
    await page.getByTestId('inquiry-submit').click();

    await expect(page).toHaveURL(/\/de\/anfrage\/?$/);
    expect(formRequests).toEqual([]);
  });
});
