import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { test, expect } from './test';

test('customer proposal uses the production shell, private metadata and printable quotation', async ({
  page,
  request,
}) => {
  const code = 'b'.repeat(32);
  const photos = new Map<string, string>();
  function photo(
    path: string,
    description: string,
    caption = '',
    detail = '',
    [width, height] = [1536, 1024],
  ) {
    const file = path.split('/').pop()!;
    photos.set(file, path);
    return { file, width, height, description, caption, detail };
  }
  const proposal = {
    heading: 'The lakeside garden',
    dedication: 'For the Andersson family',
    cover: photo(
      'editorial/pool-garden-photo',
      'Stone steps leading into the pool',
      '',
      '',
      [1024, 1536],
    ),
    introduction: {
      label: 'Your garden',
      heading: 'A swim before breakfast',
      paragraphs: [
        'From the kitchen, a short walk across the lawn brings you to the steps. We’ve kept the water close to the house so you can take a dip in the morning and still hear the kettle.',
      ],
    },
    before: photo(
      'design/woodland',
      'A sunny lawn by the trees',
      'Today.',
      'The open lawn and birches.',
    ),
    atmosphere: photo(
      'evening-deck',
      'A family sitting by the water',
      'At dusk.',
      'A low deck faces the setting sun.',
    ),
    design: {
      heading: 'A sheltered place to sit',
      paragraphs: [
        'The deck follows the sunny bank. Broad stone steps lead into deeper water, with a shallow shelf for plants along the far side.',
      ],
      plan: photo(
        'editorial/pool-design-concept',
        'A plan of the proposed pool and deck',
        '',
        '',
        [1244, 830],
      ),
      photos: [
        photo(
          'editorial/pool-everyday-morning',
          'Sitting at the water’s edge',
          'The deck.',
          'Low enough to dip your feet in.',
          [1122, 1402],
        ),
        photo(
          'editorial/nature-pool-evening',
          'Illuminated submerged steps',
          'The steps.',
          'Small lights mark the way out.',
          [1672, 941],
        ),
      ],
    },
    planting: {
      label: 'Planting',
      heading: 'A green edge to the water',
      paragraphs: [
        'Ferns soften the shaded bank. On the sunny side, low clumps of sedge leave the view across the pool open from the deck.',
      ],
      photos: [
        photo('design/border', 'Grasses and boulders along the pool edge', '', '', [660, 213]),
      ],
      groups: [
        { name: 'Shallow shelf', plants: ['Water mint', 'Marsh marigold', 'Tufted sedge'] },
        { name: 'Shaded bank', plants: ['Lady fern', 'Wood sedge'] },
      ],
      listTitle: 'Suggested plants',
    },
    water: {
      label: 'Water',
      heading: 'A stream among the stones',
      paragraphs: [
        'Water returns to the pool over a small fall at the far end. At the deck you’ll hear a gentle ripple.',
      ],
      photo: photo('editorial/waterscape-stream', 'Water running over stones between ferns'),
    },
    scope: {
      visible: true,
      included: 'Excavation, pool construction, filtration, planting and the timber deck.',
      separate: 'Electrical connection from the house.',
      undecided: 'The finish of the deck boards.',
    },
    investment: {
      currency: 'SEK',
      items: [
        {
          name: 'Swimming pool',
          detail: 'Excavation, lining, steps and filtration',
          price: 340000,
        },
        {
          name: 'Deck and lighting',
          detail: 'Timber platform and recessed step lights',
          price: 65000,
        },
        {
          name: 'Stream and planting',
          detail: 'Stonework, marginal plants and ferns',
          price: 45000,
        },
      ],
      terms: 'Sample quotation. Prices exclude VAT. The offer is valid for 30 days.',
    },
    next: {
      heading: 'Let’s walk the garden together',
      paragraphs: [
        'On our next visit we’ll mark the waterline on the lawn and try two timber samples beside the house. You can then choose the finish and confirm the start date.',
      ],
    },
    contact: {
      name: 'Benjamin Rehmie',
      shortName: 'Ben',
      role: 'Project director',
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
  for (const [file, path] of photos) {
    const body = await readFile(
      resolve(import.meta.dirname, '../public/assets/images/faunapoolen/' + path + '.webp'),
    );
    await page.route('**/_proposal/' + code + '/' + file + '.webp', (route) =>
      route.fulfill({ body, contentType: 'image/webp' }),
    );
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/proposal/' + code);
  await expect(page.getByRole('heading', { name: proposal.heading })).toBeVisible();
  await expect(page.locator('cx-hero .dedication')).toHaveText(proposal.dedication);
  const introLink = page.getByRole('link', { name: 'Go to introduction' });
  await expect(introLink).toHaveAttribute('href', '/proposal/' + code + '#design');
  await expect(introLink).toHaveText('');
  await expect(introLink.locator('cx-icon')).toBeVisible();
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex, nofollow');
  await expect(page.locator('link[rel=canonical]')).toHaveCount(0);
  await expect(page.locator('a[href$="proposal.pdf"]').first()).toHaveAttribute(
    'href',
    '/_proposal/' + code + '/proposal.pdf',
  );
  await expect(page.locator('#investment')).toContainText('450,000');
  await page.evaluate(() => document.fonts.ready);
  const screen = await page.evaluate(() => ({
    background: getComputedStyle(document.body).backgroundColor,
    color: getComputedStyle(document.body).color,
    accent: getComputedStyle(document.querySelector('.line.total .amount')!).color,
    heading: getComputedStyle(document.querySelector('#investment-heading')!).fontFamily,
    scheme: getComputedStyle(document.documentElement).colorScheme,
  }));
  const root = resolve(import.meta.dirname, '../.run/verification');
  await mkdir(root, { recursive: true, mode: 0o700 });
  await writeFile(
    resolve(root, 'proposal-customer.png'),
    await page.screenshot({ animations: 'disabled' }),
    { mode: 0o600 },
  );
  await page.locator('#investment').scrollIntoViewIfNeeded();
  await writeFile(
    resolve(root, 'proposal-offer-web.png'),
    await page.locator('#investment').screenshot({ animations: 'disabled' }),
    { mode: 0o600 },
  );
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.emulateMedia({ media: 'print' });
  await page.reload();
  await expect(page.locator('.paper #investment')).toContainText('450,000');
  const paper = page.locator('.paper');
  await expect(paper).toHaveAttribute('data-print', 'ready');
  await expect(paper.locator('[data-photo]')).toHaveCount(photos.size);
  await expect(paper.locator('img')).toHaveCount(photos.size + 2);
  const options = { format: 'A4', printBackground: true, preferCSSPageSize: true } as const;
  const pdf = await page.pdf(options);
  expect(pdf.subarray(0, 5).toString()).toBe('%PDF-');
  // The pinned Chromium PDF writer emits a page dictionary for each sheet.
  // Check the file itself so a new blank page cannot pass a DOM-only check.
  const pageCount = (bytes: Buffer) => bytes.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length;
  expect(pageCount(pdf)).toBe(4);
  expect(pdf.length).toBeLessThan(32 * 1024 ** 2);
  expect(
    await paper
      .locator('img')
      .evaluateAll((images) =>
        images.every((image) => image instanceof HTMLImageElement && image.naturalWidth > 0),
      ),
  ).toBe(true);
  await expect(paper).toHaveCSS('background-color', screen.background);
  await expect(paper).toHaveCSS('color', screen.color);
  await expect(paper.locator('.price.sum strong')).toHaveCSS('color', screen.accent);
  await expect(paper.locator('h2').first()).toHaveCSS('font-family', screen.heading);
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme)).toBe(
    screen.scheme,
  );
  await expect(paper.locator('.title')).toHaveCSS('text-align', 'center');
  await writeFile(
    resolve(root, 'proposal-print.png'),
    await page.screenshot({ animations: 'disabled' }),
    { mode: 0o600 },
  );
  await writeFile(resolve(root, 'proposal-sample.pdf'), pdf, { mode: 0o600 });
  const extended = {
    ...proposal,
    dedication: '',
    design: {
      ...proposal.design,
      technicalPlan: { ...proposal.before, caption: 'Project plans', description: 'Site drawing' },
    },
    vision: 'A garden for three generations.',
    lifestyle: {
      heading: 'A day outside',
      parts: [{ heading: 'Morning', text: 'Breakfast by the lake.' }],
    },
    scope: {
      visible: true,
      heading: 'The works',
      introduction: 'From start to finish',
      parts: [{ heading: 'Handover', text: 'Learning to care for your pond.' }],
    },
    next: {
      ...proposal.next,
      parts: [{ heading: 'Approvals', text: 'Review the plans together.' }],
    },
  };
  await page.route('**/_proposal/' + code + '/proposal.json', (route) =>
    route.fulfill({ json: extended }),
  );
  await page.reload();
  await expect(paper).toHaveAttribute('data-print', 'ready');
  await expect(paper.locator('[data-photo]')).toHaveCount(photos.size);
  await expect(paper.getByAltText('Site drawing')).toHaveCSS('object-fit', 'contain');
  await expect(paper.locator('.title p')).toHaveCount(0);
  for (const copy of [
    extended.design.technicalPlan.caption,
    extended.vision,
    extended.lifestyle.parts[0].text,
    extended.scope.heading,
    extended.next.parts[0].text,
  ])
    await expect(paper).toContainText(copy);
  await page.emulateMedia({ media: 'screen', reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  await expect(page.locator('#vision')).toHaveText(extended.vision);
  await expect(page.locator('cx-hero .dedication')).toHaveCount(0);
  await expect(introLink).toBeVisible();
  await expect(page.locator('#lifestyle')).toContainText('Breakfast by the lake.');
  await expect(page.locator('#atmosphere')).toContainText('At dusk.');
  await expect(page.locator('#scope')).toContainText('Learning to care for your pond.');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  const block = page
    .locator('#lifestyle cx-grid cx-stack')
    .filter({ hasText: 'Breakfast by the lake.' });
  await expect(block).toHaveCSS('opacity', '0');
  await block.evaluate((el) => {
    window.scrollBy({
      top: el.getBoundingClientRect().top - innerHeight * 0.75,
      behavior: 'instant',
    });
  });
  await expect(block).toHaveCSS('animation-name', 'cx-reveal-rise');
  await expect(block).toHaveCSS('opacity', '1');
  await page.locator('#project-plan').scrollIntoViewIfNeeded();
  await expect(block).toHaveCSS('opacity', '0');
  await page.locator('#project-plan img').click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await expect(block).toHaveCSS('opacity', '1');
  await expect(block).toHaveCSS('animation-name', 'none');
  await page.setViewportSize({ width: 1280, height: 720 });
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
  await page.emulateMedia({ media: 'print' });
  const short = {
    ...proposal,
    before: undefined,
    atmosphere: undefined,
    planting: undefined,
    water: undefined,
    scope: undefined,
    design: { ...proposal.design, plan: undefined, photos: [] },
    investment: { ...proposal.investment, items: proposal.investment.items.slice(0, 1) },
  };
  await page.route('**/_proposal/' + code + '/proposal.json', (route) =>
    route.fulfill({ json: short }),
  );
  await page.reload();
  await expect(paper).toHaveAttribute('data-print', 'ready');
  await expect(paper.locator('[data-photo]')).toHaveCount(1);
  const shortPdf = await page.pdf(options);
  expect(pageCount(shortPdf)).toBe(2);
  await writeFile(resolve(root, 'proposal-short.pdf'), shortPdf, { mode: 0o600 });
  await page.route('**/_proposal/' + code + '/' + proposal.cover.file + '.webp', (route) =>
    route.fulfill({ status: 404 }),
  );
  await page.reload();
  await expect(paper).toHaveAttribute('data-print', 'failed');
  expect(errors).toEqual([]);
});
