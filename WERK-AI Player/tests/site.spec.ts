import { expect, test } from '@playwright/test';

const routePairs = [
  ['/de', '/en'],
  ['/de/funktionen', '/en/features'],
  ['/de/ki-modelle', '/en/ai-models'],
  ['/de/modellpakete', '/en/model-packages'],
  ['/de/anwendungsbereiche', '/en/use-cases'],
  ['/de/datenschutz', '/en/data-control'],
  ['/de/erste-schritte', '/en/getting-started'],
  ['/de/download', '/en/download'],
  ['/de/hilfe', '/en/help'],
  ['/de/anfrage', '/en/inquiry'],
  ['/de/impressum', '/en/legal-notice'],
  ['/de/datenschutzerklaerung', '/en/privacy-policy'],
  ['/de/lizenzen', '/en/licensing'],
  ['/de/nutzungsbedingungen', '/en/terms'],
  ['/de/agb', '/en/terms-and-conditions'],
] as const;

const routes = routePairs.flat();
const normalizePath = (path: string) => path.replace(/\/$/, '');
const netlifyPreview = process.env.PLAYWRIGHT_NETLIFY_PREVIEW === '1';

test('public pages are prerendered with localized metadata and the expected indexing controls', async ({ request }) => {
  const knownTitles = new Set<string>();
  for (const [de, en] of routePairs) {
    for (const [language, route] of [['de', de], ['en', en]] as const) {
      const response = await request.get(route);
      expect(response.status(), route).toBe(200);
      const html = await response.text();
      expect(html).toMatch(new RegExp(`<html[^>]+lang="${language}"`));
      expect(html).toMatch(/<h1(?:\s[^>]*)?>[\s\S]+?<\/h1>/);

      const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
      expect(title, route).toBeTruthy();
      const localizedTitle = `${language}:${title}`;
      expect(knownTitles.has(localizedTitle)).toBe(false);
      knownTitles.add(localizedTitle);

      expect(html).toMatch(/<meta[^>]*name="description"[^>]*content="[^"]+"/);
      expect(html).toMatch(/<meta[^>]*property="og:title"[^>]*content="[^"]+"/);
      const canonical = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/)?.[1];
      const alternates = html.match(/<link[^>]*rel="alternate"[^>]*>/g) ?? [];
      if (netlifyPreview) {
        expect(canonical, route).toBeUndefined();
        expect(alternates, route).toEqual([]);
        expect(html, route).toMatch(/<meta[^>]*name="robots"[^>]*content="noindex, nofollow"/);
        continue;
      }
      expect(canonical, route).toBeTruthy();
      expect(normalizePath(new URL(canonical!).pathname)).toBe(route);

      for (const [alternateLanguage, alternateRoute] of [['de', de], ['en', en]] as const) {
        const link = alternates.find((item) => item.includes(`hreflang="${alternateLanguage}"`));
        const href = link?.match(/href="([^"]+)"/)?.[1];
        expect(href, `${route} has an alternate for ${alternateLanguage}`).toBeTruthy();
        expect(normalizePath(new URL(href!).pathname)).toBe(alternateRoute);
      }
    }
  }
});

test('navigation and footer links reach all public pages without browser errors', async ({ page, request, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  const errors: string[] = [];
  const externalRequests: string[] = [];
  const internalLinks = new Map<string, Set<string>>();
  const visited = new Map<string, string[]>();
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (url.protocol.startsWith('http') && url.origin !== origin) externalRequests.push(url.href);
  });

  for (const route of routes) {
    await page.goto(route);
    const heading = page.getByRole('heading', { level: 1 });
    await expect(heading, route).toBeVisible();
    const german = route.startsWith('/de');
    const groupLink = page.getByRole('contentinfo').getByRole('link', {
      name: german ? 'STEP2 Industries Unternehmensgruppe' : 'STEP2 Industries Group',
      exact: true,
    });
    await expect(groupLink).toBeVisible();
    await expect(groupLink).toHaveAttribute('href', german
      ? 'https://step2industries.de/unternehmensgruppe/'
      : 'https://step2industries.de/en/group/');
    const anchors = await page.locator('a[href]').evaluateAll((links) => links.map((link) => {
      const anchor = link as HTMLAnchorElement;
      return { href: anchor.getAttribute('href')!, url: anchor.href };
    }));
    for (const anchor of anchors) {
      expect(anchor.href.trim(), `Empty link on ${route}`).toBeTruthy();
      const link = new URL(anchor.url);
      if (link.origin !== origin) {
        expect(['https:', 'mailto:', 'tel:'], `${route}: ${link.href}`).toContain(link.protocol);
        continue;
      }

      const path = normalizePath(link.pathname) || '/';
      const fragments = internalLinks.get(path) ?? new Set<string>();
      if (link.hash) fragments.add(decodeURIComponent(link.hash.slice(1)));
      internalLinks.set(path, fragments);
    }

    const ids = await page.locator('[id]').evaluateAll((elements) => elements.map((element) => element.id));
    visited.set(route, ids);
  }

  for (const route of routes) {
    expect(internalLinks.has(route), `${route} is reachable from another page`).toBe(true);
  }
  for (const [path, fragments] of internalLinks) {
    const destination = visited.get(path);
    if (!destination) {
      expect((await request.get(path)).ok(), path).toBe(true);
    }
    for (const fragment of fragments) {
      expect(destination, `${path}#${fragment}`).toContain(fragment);
    }
  }
  expect(errors).toEqual([]);
  expect(externalRequests).toEqual([]);
});

test('language switching keeps the equivalent page in both directions', async ({ page }) => {
  for (const [de, en] of routePairs) {
    await page.goto(de);
    const switchLanguage = page.getByTestId('language-switch');
    await expect(switchLanguage).toHaveAccessibleName('EN English');
    await switchLanguage.click();
    await expect(page).toHaveURL(new RegExp(`${en}/?$`));
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(switchLanguage).toHaveAccessibleName('DE Deutsch');
    await switchLanguage.click();
    await expect(page).toHaveURL(new RegExp(`${de}/?$`));
    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  }
});

test('English initial load and client-side history navigation keep the document language in sync', async ({ page, request }) => {
  const english = await request.get('/en/inquiry/');
  expect(english.ok()).toBe(true);
  expect(await english.text()).toMatch(/<html[^>]*\blang="en"/);
  const german = await request.get('/de/anfrage/');
  expect(german.ok()).toBe(true);
  expect(await german.text()).toMatch(/<html[^>]*\blang="de"/);

  const transientGerman: string[] = [];
  await page.exposeFunction('reportWrongDocumentLanguage', (language: string) => transientGerman.push(language));
  await page.addInitScript(() => {
    const report = (window as Window & { reportWrongDocumentLanguage?: (language: string) => void }).reportWrongDocumentLanguage;
    new MutationObserver(records => {
      if (window.location.pathname.startsWith('/en/')) {
        for (const record of records) {
          if (record.target === document.documentElement && record.oldValue === 'de') report?.('de');
        }
        if (document.documentElement?.lang === 'de') report?.('de');
      }
    }).observe(document, { attributes: true, attributeOldValue: true, attributeFilter: ['lang'], subtree: true });
  });
  await page.goto('/en/inquiry/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Request a custom AI solution');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  expect(transientGerman).toEqual([]);
  await page.evaluate(() => {
    document.body.dataset['clientNavigation'] = 'true';
    history.pushState(null, '', '/de/anfrage/');
    window.dispatchEvent(new PopStateEvent('popstate'));
  });
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Individuelle KI-Lösung anfragen');
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  await expect(page.locator('body')).toHaveAttribute('data-client-navigation', 'true');
  await page.goBack();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Request a custom AI solution');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('body')).toHaveAttribute('data-client-navigation', 'true');
});

test('health, discovery files, and localized error pages return appropriate responses', async ({ page, request }) => {
  expect((await request.get('/')).ok()).toBe(true);
  expect((await request.get('/healthz')).status()).toBe(200);
  const sitemap = await request.get('/sitemap.xml');
  const robots = await request.get('/robots.txt');
  expect(robots.status()).toBe(200);
  const robotsText = await robots.text();
  if (netlifyPreview) {
    expect(sitemap.status()).toBe(404);
    expect(robotsText).toMatch(/^Disallow:\s+\/$/m);
    expect(robotsText).not.toMatch(/^Sitemap:/mi);
  } else {
    expect(sitemap.status()).toBe(200);
    const sitemapPaths = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)]
      .map((match) => normalizePath(new URL(match[1]).pathname));
    for (const route of routePairs.slice(0, 9).flat()) {
      expect(sitemapPaths).toContain(route);
    }
    expect(sitemapPaths.some((path) => path.endsWith('/404'))).toBe(false);
    expect(sitemapPaths).not.toContain('/de/agb');
    expect(sitemapPaths).not.toContain('/en/terms-and-conditions');
    expect(robotsText).toMatch(/Sitemap:\s+https?:\/\/[^\s]+\/sitemap\.xml/i);
  }

  const home = await request.get('/de/');
  const socialImage = (await home.text()).match(/<meta[^>]*property="og:image"[^>]*content="([^"]+)"/)?.[1];
  if (netlifyPreview) {
    expect(socialImage).toBeUndefined();
  } else {
    expect(socialImage).toBeTruthy();
  }
  const preview = await request.get(socialImage ? new URL(socialImage).pathname : '/assets/social.png');
  expect(preview.status()).toBe(200);
  expect(preview.headers()['content-type']).toMatch(/^image\//);

  expect(home.headers()['x-content-type-options']).toBe('nosniff');
  const policy = home.headers()['content-security-policy'];
  expect(policy).toContain("script-src 'self'");
  expect(policy).toContain("form-action 'none'");
  expect(policy).toContain("frame-ancestors 'none'");
  expect((await request.get('/index.csr.html')).status()).toBe(404);

  for (const language of ['de', 'en']) {
    const response = await page.goto(`/${language}/unknown-preview-page`);
    expect(response?.status()).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('lang', language);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await expect(page.locator('link[rel="canonical"], link[hreflang]')).toHaveCount(0);
    await expect(page.locator(`main a[href="/${language}"], main a[href="/${language}/"]`).first()).toBeVisible();
  }
});
