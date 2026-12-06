import { expect, test } from '@playwright/test';

const screenSizes = [
  { width: 1440, height: 900 },
  { width: 1141, height: 900 },
  { width: 1101, height: 850 },
  { width: 1024, height: 768 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
  { width: 320, height: 780 },
];

test('key layouts fit desktop, notebook, tablet, and phone widths', async ({ page }) => {
  for (const viewport of screenSizes) {
    await page.setViewportSize(viewport);
    for (const route of ['/de', '/en/features', '/de/ki-modelle', '/en/data-control', '/de/anfrage']) {
      await page.goto(route);
      await expect(page.getByRole('heading', { level: 1 }), route).toBeVisible();
      const { scrollWidth, clientWidth } = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(scrollWidth, `${route} overflows at ${viewport.width}px`).toBeLessThanOrEqual(clientWidth + 1);
    }
  }
});

test('mobile menu opens and gives access to all eight primary destinations', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/de');
  const menuToggle = page.getByTestId('menu-toggle');
  const navigation = page.locator('header nav').first();
  await expect(menuToggle).toBeVisible();

  await menuToggle.click();
  await navigation.getByRole('link').first().focus();
  await page.keyboard.press('Escape');
  await expect(menuToggle).toBeFocused();
  await expect(menuToggle).toHaveAttribute('aria-expanded', 'false');

  for (const destination of ['funktionen', 'ki-modelle', 'anwendungsbereiche', 'datenschutz', 'erste-schritte', 'download', 'hilfe', '']) {
    await expect(menuToggle).toHaveAttribute('aria-expanded', 'false');
    await menuToggle.click();
    await expect(menuToggle).toHaveAttribute('aria-expanded', 'true');
    const url = `/de${destination ? `/${destination}` : ''}`;
    const link = navigation.locator(`a[href="${url}"], a[href="${url}/"]`).first();
    await expect(link).toBeVisible();
    await link.click();
    await expect(page).toHaveURL(new RegExp(`${url}/?$`));
    await expect(link).toHaveAttribute('aria-current', 'page');
  }

  await expect(menuToggle).toHaveAttribute('aria-expanded', 'false');
});

test('keyboard users can skip navigation and reach the primary content', async ({ page }) => {
  await page.goto('/de/');
  const skipLink = page.getByRole('link', { name: 'Zum Inhalt' });
  await page.keyboard.press('Tab');
  await expect(skipLink).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
  await expect(page).toHaveURL(/\/de\/?#main$/);
});
