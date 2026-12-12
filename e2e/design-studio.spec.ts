import { expect, test } from './test';
import type { EnquirySubmission } from '../server/src/enquiry-contracts';

test.use({ viewport: { width: 1440, height: 900 } });
test.beforeEach(async ({ page }) => {
  let scene: unknown;
  let revision = 0;
  await page.route('**/api/studio/*', async (route) => {
    const req = route.request(),
      action = req.url().split('/').pop();
    if (action === 'open')
      return scene ? route.fulfill({ json: { scene, revision } }) : route.fulfill({ status: 404 });
    if (action === 'delete') {
      scene = undefined;
      return route.fulfill({ json: {} });
    }
    const body = req.postDataJSON();
    scene = body.scene;
    const preview = {
      link: new URL('/design/#edit=' + req.headers()['authorization'].slice(7), req.url()).href,
      recipient: body.email || body.enquiry?.email,
      subject: 'Synthetic preview',
      message: 'Test',
      thumbnail: body.enquiry?.fields.find(
        (field: { id: string }) => field.id === 'designThumbnail',
      )?.value,
    };
    return route.fulfill({ json: { revision: ++revision, preview } });
  });
});
test('edit a layered garden on the canvas and submit the displayed design', async ({ page }) => {
  await page.goto('/design/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  const canvas = page.getByRole('group', { name: 'Design canvas' });
  const rail = page.getByRole('complementary', { name: 'Design tools' });
  const layers = page.locator('.object');
  await button('Try a sample garden').click();
  await button('Start with Orchard').click();
  const price = await page.locator('.estimate strong').innerText();
  await button('Estimate details').click();
  await expect(page.getByText(/VAT and shipping are excluded/)).toBeVisible();
  await button('Done').click();
  const rect = (await canvas.boundingBox())!;
  await button('Add Stone fountain').dragTo(canvas, {
    targetPosition: { x: rect.width * 0.43, y: rect.height * 0.59 },
  });
  const fountain = page.locator('.object[data-kind="fountain"]');
  await expect(fountain).toBeVisible();
  const original = await fountain.getAttribute('style');
  async function dragHandle(selector: string, dx: number, dy: number) {
    const r = (await page.locator(selector).boundingBox())!;
    const x = r.x + r.width / 2,
      y = r.y + r.height / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + dx, y + dy, { steps: 8 });
    await page.mouse.up();
  }
  await dragHandle('.selection .se', 32, 28);
  await expect(fountain).not.toHaveAttribute('style', original!);
  await button('Left').click();
  await expect(fountain.locator('img')).toHaveAttribute('src', /fountain-left/);
  await expect(page.locator('.rotation')).toHaveCount(0);
  await button('Duplicate').click();
  await expect(rail.getByRole('button', { name: 'Stone fountain 2', exact: true })).toBeVisible();
  await button('Remove object').click();
  await rail.getByRole('button', { name: 'Stone fountain', exact: true }).click();
  await expect(page.locator('.estimate strong')).toHaveText(price);
  await button('Backward').click();
  await expect(layers.first()).toHaveAttribute('data-kind', 'fountain');

  await button('Add Sedge planting').click();
  await expect(layers).toHaveCount(3);
  await button('Remove object').click();
  await expect(layers).toHaveCount(2);
  await button('Undo').click();
  await expect(layers).toHaveCount(3);
  await button('Redo').click();
  await expect(layers).toHaveCount(2);
  await button('Backgrounds').click();
  await button('Use Woodland background').dragTo(canvas);
  await expect(canvas.locator('.garden-photo')).toHaveAttribute('alt', 'Woodland');
  await page.getByRole('slider').focus();
  await page.getByRole('slider').press('ArrowRight');
  await expect(canvas.locator('.garden-photo')).toHaveAttribute('style', /width: 101%/);
  await page.reload();
  await expect(fountain).toBeVisible();
  await expect(canvas.locator('.garden-photo')).toHaveAttribute('alt', 'Woodland');
  await rail.getByRole('button', { name: 'Stone fountain', exact: true }).click();
  const inputs = rail.locator('cx-number-field input');
  await inputs.first().fill('125');
  await inputs.first().press('Tab');
  await expect(fountain).toHaveAttribute('style', /width: 12.5%/);
  await button('Add Stepping stones').click();
  const stones = page.locator('.object[data-kind="stones"]');
  const beforeRotate = await stones.getAttribute('style');
  await dragHandle('.rotation', 35, 10);
  await expect(stones).not.toHaveAttribute('style', beforeRotate!);
  await button('Original').click();
  await expect(layers).toHaveCount(0);
  await button('Design').click();
  await expect(layers).toHaveCount(3);
  const file = page.waitForEvent('download');
  await button('Export image').click();
  expect((await file).suggestedFilename()).toBe('faunapoolen-woodland.png');
  await button('Request consultation').click();
  await page.getByLabel('Name', { exact: true }).fill('Studio review');
  await page.getByLabel('Email', { exact: true }).fill('studio-review@example.test');
  await page.getByLabel('Town or postcode', { exact: true }).fill('Lund');
  const submitted = page.waitForRequest(
    (r) => r.url().endsWith('/api/studio/consultation') && r.method() === 'POST',
  );
  await button('Send request').click();
  const data = (await submitted).postDataJSON().enquiry as EnquirySubmission;
  expect(data.fields.find((f) => f.id === 'layers')?.value).toContain('view left');
  expect(data.fields.find((f) => f.id === 'designThumbnail')?.value).toMatch(
    /^data:image\/jpeg;base64,/,
  );
  expect(data.fields.find((f) => f.id === 'estimate')?.value).toContain(
    'excluding VAT and shipping',
  );
  await expect(page.getByText(/will get back to you within 48 hours/).first()).toBeVisible();
  await page.getByText('Preview confirmation email', { exact: true }).click();
  await expect(page.getByRole('img', { name: 'Submitted garden thumbnail' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Open your private design' })).toBeVisible();
  await button('Back to the canvas').click();
  await expect(fountain).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.getByText(/Open the design studio on a larger screen/)).toBeVisible();
  await expect(canvas).toBeHidden();
});

test('upload a photo, crop it, then switch to a blank canvas without losing objects', async ({
  page,
}) => {
  await page.goto('/design/');
  await page.locator('input[type=file]').setInputFiles({
    name: 'garden.png',
    mimeType: 'image/png',
    buffer: Buffer.from(
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jh1sAAAAASUVORK5CYII=',
      'base64',
    ),
  });
  const photo = page.locator('.garden-photo');
  await expect(photo).toHaveAttribute('alt', 'Your photo');
  await page.getByRole('slider').press('End');
  await expect(photo).toHaveAttribute('style', /width: 300%/);
  await page.getByRole('button', { name: 'Add Nature pool', exact: true }).click();
  await page.getByRole('button', { name: 'Backgrounds', exact: true }).click();
  await page.getByRole('button', { name: 'Remove background', exact: true }).click();
  await expect(photo).toHaveCount(0);
  await expect(page.locator('.object')).toHaveCount(1);
  await page.getByRole('button', { name: 'Undo', exact: true }).click();
  await expect(photo).toHaveAttribute('alt', 'Your photo');
});

test('start blank, email a private link, reopen in a fresh session and delete it', async ({
  page,
  context,
}) => {
  await page.goto('/design/');
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  await button('Start blank').click();
  await expect(page.locator('.object')).toHaveCount(0);
  await button('Add Oak deck').click();
  await button('Email my private edit link').click();
  await page.getByLabel('Email', { exact: true }).fill('private-studio@example.test');
  await button('Email my link').click();
  const link = await page
    .getByRole('link', { name: 'Open your private design' })
    .getAttribute('href');
  expect(link).toContain('/design/#edit=');
  await button('Done').click();
  const updated = page.waitForResponse((r) => r.url().endsWith('/api/studio/update'));
  await button('Add Shoreline planting').click();
  await expect(page.locator('.object')).toHaveCount(2);
  expect((await updated).ok()).toBeTruthy();
  await expect(page.getByText('Private design saved', { exact: true })).toBeVisible();
  await page.evaluate(() => localStorage.clear());
  await context.clearCookies();
  await page.goto('/design/');
  await expect(button('Start blank')).toBeVisible();
  await page.goto('about:blank');
  const opened = page.waitForResponse((r) => r.url().endsWith('/api/studio/open'));
  await page.goto(link!);
  const saved = await (await opened).json();
  expect(saved.scene.layers.map((l: { kind: string }) => l.kind)).toEqual(['deck', 'border']);
  await expect(page.locator('.object')).toHaveCount(2);
  await button('Delete design').click();
  await page
    .getByRole('alertdialog')
    .getByRole('button', { name: 'Delete design', exact: true })
    .click();
  await expect(button('Start blank')).toBeVisible();
  await page.goto('about:blank');
  await page.goto(link!);
  await expect(
    page.getByText('This private design has expired or was deleted.', { exact: false }),
  ).toBeVisible();
});
