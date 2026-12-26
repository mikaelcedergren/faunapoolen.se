import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { test, expect } from './test';

test('customer proposal uses the production shell, private metadata and printable quotation', async ({
  page,
  request,
}) => {
  const code = 'b'.repeat(32);
  const story = {
    heading: 'A place to swim',
    paragraphs: ['Stone steps lead down to the swimming area.'],
  };
  const image = { file: 'garden', width: 1440, height: 960, description: 'Garden pool' };
  const proposal = {
    heading: 'The lakeside garden',
    dedication: 'For the Andersson family',
    cover: image,
    introduction: story,
    design: { ...story, heading: 'The design', photos: [image] },
    next: { ...story, heading: 'Next steps' },
    investment: {
      currency: 'SEK',
      items: [{ name: 'Swimming pool', detail: 'Stone steps and planting', price: 450000 }],
      terms: 'Valid for 30 days.',
    },
    contact: {
      name: 'Project team',
      shortName: 'the team',
      role: 'Design',
      photo: '/assets/images/faunapoolen/team/benjamin-rehmie-400.webp',
    },
    downloadable: true,
  };
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  const shell = await request.get('/index.csr.html');
  expect(shell.ok()).toBe(true);
  await page.route('**/proposal/' + code, (route) =>
    route.continue({ url: new URL('/index.csr.html', route.request().url()).href }),
  );
  await page.route('**/_proposal/' + code + '/proposal.json', (route) =>
    route.fulfill({ json: proposal }),
  );
  const photo = await readFile(
    resolve(import.meta.dirname, '../public/assets/images/faunapoolen/evening-deck.webp'),
  );
  await page.route('**/_proposal/' + code + '/garden.webp', (route) =>
    route.fulfill({ body: photo, contentType: 'image/webp' }),
  );
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/proposal/' + code);
  await expect(page.getByRole('heading', { name: proposal.heading })).toBeVisible();
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex, nofollow');
  await expect(page.locator('link[rel=canonical]')).toHaveCount(0);
  await expect(page.locator('a[href$="proposal.pdf"]').first()).toHaveAttribute(
    'href',
    '/_proposal/' + code + '/proposal.pdf',
  );
  await expect(page.locator('#investment')).toContainText('450,000');
  await page.evaluate(() => document.fonts.ready);
  const root = resolve(import.meta.dirname, '../.run/verification');
  await mkdir(root, { recursive: true, mode: 0o700 });
  await writeFile(
    resolve(root, 'proposal-customer.png'),
    await page.screenshot({ animations: 'disabled' }),
    { mode: 0o600 },
  );
  await page.emulateMedia({ media: 'print' });
  await page.reload();
  await expect(page.locator('.paper #investment')).toContainText('450,000');
  await page.evaluate(async () => {
    document.documentElement.classList.replace('theme-aqua', 'theme-light');
    await document.fonts.ready;
    for (const image of document.images) await image.decode();
  });
  const pdf = await page.pdf({
    format: 'A4',
    margin: { top: '12mm', bottom: '12mm', left: '12mm', right: '12mm' },
  });
  expect(pdf.subarray(0, 5).toString()).toBe('%PDF-');
  expect(pdf.length).toBeGreaterThan(10000);
  await writeFile(
    resolve(root, 'proposal-print.png'),
    await page.screenshot({ animations: 'disabled' }),
    { mode: 0o600 },
  );
  await writeFile(resolve(root, 'proposal-sample.pdf'), pdf, { mode: 0o600 });
  await page.route('**/_proposal/' + code + '/proposal.pdf', (route) =>
    route.fulfill({
      body: pdf,
      contentType: 'application/pdf',
      headers: { 'content-disposition': 'attachment; filename="Faunapoolen.pdf"' },
    }),
  );
  await page.emulateMedia({ media: 'screen' });
  await page.reload();
  const download = page.waitForEvent('download');
  await page.getByRole('link', { name: 'Download PDF' }).click();
  const file = await download;
  expect(file.suggestedFilename()).toBe('Faunapoolen.pdf');
  expect((await readFile(await file.path())).equals(pdf)).toBe(true);
  expect(errors).toEqual([]);
});
