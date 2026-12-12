import { test, expect } from './test';
test('public read failures never show outdated prices', async ({ page }) => {
  await page.route('**/api/packages', (route) => route.fulfill({ status: 503, json: {} }));
  await page.goto('/en/nature-pools/pricing/');
  await expect(
    page.getByText('Packages could not be loaded. Try again or contact us about your pool.', {
      exact: true,
    }),
  ).toBeVisible();
  const comparison = page.locator('fp-package-comparison');
  await expect(comparison.locator('.fp-package')).toHaveCount(3);
  await expect(comparison).toContainText('Starting from 2 m × 2.5 m (5 m²)');
  await expect(comparison.locator('cx-metric')).toHaveCount(0);
  await expect(comparison.locator('a')).toHaveCount(0);
  await page
    .locator('fp-package-comparison')
    .screenshot({ path: '/tmp/fauna-packages-unavailable.png' });
  await page.goto('/en/configure/?package=glade');
  await expect(page.locator('fp-enquiry-form button[type="submit"]')).toBeDisabled();
  await expect(
    page.getByText('Packages could not be loaded. Try again or contact us about your pool.', {
      exact: true,
    }),
  ).toBeVisible();
});
