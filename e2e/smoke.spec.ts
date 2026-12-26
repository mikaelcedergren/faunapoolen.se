import { PUBLIC_LANGUAGES } from '../server/src/public-routes';
import { expect, test } from './test';

const TEST_ORIGIN = process.env['CX_E2E_BASE_URL'];
if (!TEST_ORIGIN) throw new Error('Faunapoolen E2E requires its wrapper-owned origin.');
const OWNED_E2E_PORT = Number(new URL(TEST_ORIGIN).port);
const OTHER_E2E_ORIGIN = `http://127.0.0.1:${OWNED_E2E_PORT === 49_152 ? 49_153 : 49_152}`;

const unexpectedExternalRequests = new WeakMap<object, string[]>();

test.beforeEach(async ({ context }) => {
  const unexpected: string[] = [];
  unexpectedExternalRequests.set(context, unexpected);
  await context.route('**/*', async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin === TEST_ORIGIN) {
      await route.continue();
      return;
    }

    unexpected.push(`${request.method()} ${url.href}`);
    await route.abort('blockedbyclient');
  });
});

test.afterEach(async ({ context }) => {
  expect(unexpectedExternalRequests.get(context) ?? []).toEqual([]);
});

test('the browser records and blocks every origin except its exact E2E server', async ({
  context,
  page,
}) => {
  const blockedUrls = [
    'http://127.0.0.1:3040/healthz',
    `${OTHER_E2E_ORIGIN}/healthz`,
    'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,200,0,0&unexpected=1',
    'https://cx-network-isolation.invalid/probe',
  ];
  for (const blockedUrl of blockedUrls) {
    const failedRequest = page.waitForEvent(
      'requestfailed',
      (request) => request.url() === blockedUrl,
    );
    await page.goto(blockedUrl).catch(() => undefined);
    expect((await failedRequest).failure()?.errorText).toBe('net::ERR_BLOCKED_BY_CLIENT');
  }
  const recorded = unexpectedExternalRequests.get(context);
  expect(recorded).toEqual(blockedUrls.map((url) => `GET ${url}`));
  recorded?.splice(0);
});

test('browser launch transport sends production through the owned proxy', async ({
  context,
  page,
}) => {
  await context.unroute('**/*');
  const response = await page.goto('http://127.0.0.1:3040/cx-e2e-launch-proxy-proof');
  expect(response?.status()).toBe(403);
  expect(await response?.text()).toContain('E2E proxy denied this origin.');
});

test('API and test-process transports cannot reach another origin', async ({ request }) => {
  for (const url of [
    'http://127.0.0.1:3040/healthz',
    `${OTHER_E2E_ORIGIN}/healthz`,
    'http://cx-network-isolation.invalid/probe',
    'https://cx-network-isolation.invalid/probe',
  ]) {
    const response = await request.get(url, {
      failOnStatusCode: false,
      maxRedirects: 0,
    });
    expect(response.url()).toBe(url);
    expect(response.status()).toBe(403);
  }
  await expect(fetch('http://127.0.0.1:3040/healthz')).rejects.toThrow(
    'E2E network isolation blocked',
  );
});

test('home renders the real Faunapoolen site', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Faunapoolen/i);
  const masthead = page.getByRole('banner');
  await expect(masthead).toBeInViewport({ ratio: 1 });
  await expect(masthead.getByRole('link', { name: 'Faunapoolen', exact: true })).toBeVisible();
});

test('a product page (.html) loads', async ({ page }) => {
  const res = await page.goto('/koi-pond-series.html');
  expect(res?.status()).toBe(200);
});

test('a blog post loads', async ({ page }) => {
  const res = await page.goto('/blog/posts/build-your-own-nature-pool.html');
  expect(res?.status()).toBe(200);
});

test('English footer retains primary navigation and adds useful information links', async ({
  page,
}) => {
  const res = await page.goto('/en/');
  expect(res?.status()).toBe(200);
  await expect(page.locator('html')).toHaveAttribute('lang', /en/);
  const headerLinks = await page
    .locator('cx-masthead .cx-masthead__nav a')
    .evaluateAll((links) =>
      links.map((link) => ({ href: link.getAttribute('href'), text: link.textContent?.trim() })),
    );
  const footerLinks = await page
    .locator('footer nav a')
    .evaluateAll((links) =>
      links.map((link) => ({ href: link.getAttribute('href'), text: link.textContent?.trim() })),
    );
  expect(headerLinks.map((link) => link.href)).toEqual([
    '/en/',
    '/en/nature-pools/',
    '/en/waterscapes/',
    '/en/nature-pools/pricing/',
    '/en/blog/',
    '/en/about/',
  ]);
  expect(footerLinks).toEqual(expect.arrayContaining(headerLinks));
  expect(footerLinks).toEqual(
    expect.arrayContaining([
      { href: '/en/faq/', text: 'Questions and answers' },
      { href: '/en/cookies/', text: 'About cookies' },
    ]),
  );
  expect(footerLinks).toHaveLength(headerLinks.length + 2);
  const footer = page.locator('footer');
  await expect(
    footer.getByRole('link', { name: 'Faunapoolen Certified Aquascape Contractor', exact: true }),
  ).toHaveAttribute('href', '/en/');
  await expect(footer.locator('a[href="mailto:info@faunapoolen.se"]')).toBeVisible();
  await expect(footer.locator('.fp-footer-brand img')).toBeVisible();
  await expect(
    footer.getByRole('link', { name: 'Request a consultation', exact: true }),
  ).toHaveAttribute('href', '/en/configure/');
  await expect(footer.locator('a[href^="tel:"]')).toHaveAttribute('href', 'tel:+46735406757');
  await expect(footer.locator('a[href^="tel:"]')).toHaveText('+46 73 540 67 57');
  await expect(
    footer.getByRole('button', { name: 'Language: English', exact: true }),
  ).toBeVisible();
  const invitation = page.locator('section[aria-labelledby="contact-invitation-title"]');
  await invitation.getByRole('link', { name: 'Request a consultation', exact: true }).click();
  await expect(page).toHaveURL(/\/en\/configure\/$/);
  await expect(page.getByRole('textbox', { name: 'Name', exact: true })).toBeVisible();
});

test('proposal links carry noindex and stay out of public discovery', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('Allow: /proposal/');
  expect(robots).toContain('Disallow: /_proposal/');
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const path of ['/proposal/', '/_proposal/']) {
    expect(sitemap).not.toContain(path);
    const response = await request.get(path + 'a'.repeat(32), { maxRedirects: 0 });
    expect(response.headers()['x-robots-tag']).toBe('noindex, nofollow');
  }
});

test('the admin is excluded from search and every public page stays indexable', async ({
  request,
}) => {
  const rules = await (await request.get('/robots.txt')).text();
  expect(rules).toContain('Allow: /');
  const privatePaths = PUBLIC_LANGUAGES.map(
    (language) => `${language === 'sv' ? '' : '/' + language}/admin/`,
  );
  for (const path of privatePaths) expect(rules).toContain('Disallow: ' + path.slice(0, -1));
  expect(await (await request.get('/sitemap.xml')).text()).not.toContain('/admin');
  for (const path of privatePaths) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status()).toBe(302);
    expect(response.headers()['x-robots-tag']).toBe('noindex, nofollow');
    expect(response.headers()['location']).toBe(
      'https://aquahub.me/admin/platforms/faunapoolen/campaigns',
    );
  }
  const publicPage = await request.get('/koi-pond-series.html');
  expect(publicPage.headers()['x-robots-tag']).toBeUndefined();
  const publicHtml = await publicPage.text();
  expect(publicHtml).not.toContain('name="robots"');
  expect(publicHtml).toContain('rel="canonical"');
  expect(publicHtml).toContain('application/ld+json');
});

test('unknown route returns 404', async ({ page }) => {
  const res = await page.goto('/nope');
  expect(res?.status()).toBe(404);
});

test('old bookmarks leave the site and the local admin API is gone', async ({ request }) => {
  const response = await request.get('/admin', { maxRedirects: 0 });
  expect(response.status()).toBe(302);
  expect(response.headers()['location']).toBe(
    'https://aquahub.me/admin/platforms/faunapoolen/campaigns',
  );
  expect((await request.get('/api/admin/session')).status()).toBe(404);
  expect((await request.post('/api/admin/login', { data: {} })).status()).toBe(404);
  expect((await request.get('/admin/unknown')).status()).toBe(410);
});
