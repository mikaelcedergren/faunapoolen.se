import { FOOTBALL_LANDING_SLUGS } from '../server/src/public-routes';
import { expect, test } from './test';
import type { EnquirySubmission } from '../server/src/enquiry-contracts';

test.use({ viewport: { width: 1440, height: 1000 } });

for (const slug of FOOTBALL_LANDING_SLUGS) {
  test(`${slug} is an isolated English campaign with complete assets`, async ({ page }) => {
    const path = `/en/landing/football/${slug}/`;
    expect((await page.goto(path))?.status()).toBe(200);
    await page.getByRole('button', { name: 'Reject', exact: true }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `https://faunapoolen.se${path}`,
    );
    await expect(page.locator('link[hreflang]')).toHaveCount(0);
    await expect(page.locator('cx-language-selector')).toHaveCount(0);
    await expect(page.locator('form')).toHaveCount(1);
    const heading = await page.locator('h1').innerText();
    await expect(page).toHaveTitle(`${heading} | Faunapoolen`);
    await page.screenshot({
      path: `/tmp/faunapoolen-football-${slug}.png`,
      animations: 'disabled',
    });
    // The consent component also renders its policy link after rejection.
    // Keep every campaign link on this page and constrain that exception to the notice itself.
    const links = await page.locator('a[href]').evaluateAll((items) =>
      items.map((item) => ({
        href: item.getAttribute('href')!,
        notice: !!item.closest('cx-cookie-notice'),
      })),
    );
    for (const { href, notice } of links) {
      if (notice) expect(href).toBe('/en/cookies/');
      else expect(href.startsWith(path + '#') || /^(tel:|mailto:)/.test(href), href).toBe(true);
    }
    for (const image of await page.locator('img').all()) {
      if (!(await image.isVisible())) continue;
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0))
        .toBe(true);
    }
    await expect(page.locator('body')).not.toContainText('Image to follow');
    await page.setViewportSize({ width: 390, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    await page.getByRole('link', { name: 'Back to top ↑', exact: true }).click();
    await page.getByRole('link', { name: 'Request a discovery call', exact: true }).first().click();
    await expect(page.locator('#conversation-title')).toBeInViewport();
  });
}

test('football enquiries validate, retry safely and retain campaign context in the inbox', async ({
  page,
}) => {
  const path = '/en/landing/football/ceos/';
  await page.goto(path + '?utm_source=synthetic&package=summer');
  await page.getByRole('button', { name: 'Reject', exact: true }).click();
  const submit = page.getByRole('button', { name: 'Request a discovery call', exact: true });
  await submit.click();
  await expect(page.getByText('Enter your name.', { exact: true })).toBeVisible();
  await expect(page.getByText('Enter your email address.', { exact: true })).toBeVisible();
  await expect(page.getByText('Enter your club name.', { exact: true })).toBeVisible();
  await expect(page.getByText('Enter your town or postcode.', { exact: true })).toHaveCount(0);
  const name = 'Synthetic football enquiry ' + Date.now();
  await page.getByRole('textbox', { name: 'Name', exact: true }).fill(name);
  await page.getByRole('textbox', { name: 'Email', exact: true }).fill('football@example.test');
  await page.getByRole('textbox', { name: 'Club', exact: true }).fill('Synthetic FC');
  await page.getByRole('link', { name: 'Back to top ↑', exact: true }).click();
  await page.getByRole('link', { name: 'Request a discovery call', exact: true }).first().click();
  await expect(page.getByRole('textbox', { name: 'Club', exact: true })).toHaveValue(
    'Synthetic FC',
  );
  expect(new URL(page.url()).searchParams.get('utm_source')).toBe('synthetic');
  const requests: EnquirySubmission[] = [];
  await page.route('**/api/enquiries', async (route) => {
    requests.push(route.request().postDataJSON());
    if (requests.length === 1) {
      expect((await route.fetch()).status()).toBe(201);
      await route.abort('failed');
    } else await route.continue();
  });
  await submit.click();
  await expect(page.getByText(/We couldn’t confirm receipt/)).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Club', exact: true })).toHaveValue(
    'Synthetic FC',
  );
  await expect(page.getByRole('textbox', { name: 'Club', exact: true })).toBeDisabled();
  await page.screenshot({ path: '/tmp/faunapoolen-football-retry.png', animations: 'disabled' });
  await submit.click();
  await expect(page.getByText('Your enquiry has been received', { exact: true })).toBeInViewport();
  await expect
    .poll(() =>
      page
        .getByText('Your enquiry has been received', { exact: true })
        .evaluate((el) => el.getBoundingClientRect().top),
    )
    .toBeGreaterThan(64);
  expect(new URL(page.url()).pathname.replace(/\/$/, '')).toBe(path.replace(/\/$/, ''));
  await page.screenshot({ path: '/tmp/faunapoolen-football-received.png', animations: 'disabled' });
  expect(requests).toHaveLength(2);
  expect(requests[1]).toEqual(requests[0]);
  expect(requests[0].formVersion).toBe('football-discovery-v1');
  expect(requests[0].fields).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ id: 'club', value: 'Synthetic FC' }),
      expect.objectContaining({ id: 'audience', value: 'CEOs' }),
      expect.objectContaining({ id: 'landingPage', value: path }),
    ]),
  );
  await page.goto('/en/admin/customers');
  await page.getByRole('textbox', { name: 'Username', exact: true }).fill('faunapoolen-e2e-owner');
  await page.locator('input[name="password"]').fill('faunapoolen-e2e-owner-password');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await page.getByText(name, { exact: true }).click();
  await expect(page.getByText('Synthetic FC', { exact: true })).toBeVisible();
  await expect(page.getByText('CEOs', { exact: true })).toBeVisible();
  await expect(page.getByText(path, { exact: true })).toBeVisible();
});

test('campaigns have no sitemap entries or translated counterparts', async ({ page }) => {
  const sitemap = await page.request.get('/sitemap.xml');
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).not.toContain('/landing/football/');
  for (const prefix of ['', '/sv', '/da', '/it', '/es', '/pt', '/de', '/pl']) {
    const response = await page.request.get(`${prefix}/landing/football/ceos/`);
    expect(response.status()).toBe(404);
  }
});
