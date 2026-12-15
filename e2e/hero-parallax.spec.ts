import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { expect, test, type Locator } from './test';

test('hero navigation starts at the final crop and scrolling never changes its scale', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.addInitScript(() => {
    const recorded = new WeakSet<Element>();
    const observeHeroes = () => {
      for (const image of document.querySelectorAll<HTMLElement>('cx-hero .cx-hero__media')) {
        if (recorded.has(image)) continue;
        recorded.add(image);
        const samples: {
          scale: string;
          shift: number;
          height: number;
          imageTop: number;
          imageHeight: number;
        }[] = [];
        const sample = () => {
          if (!image.isConnected) return;
          const frame = image.parentElement!.getBoundingClientRect();
          const media = image.getBoundingClientRect();
          samples.push({
            scale: getComputedStyle(image).transform,
            height: frame.height,
            imageTop: media.top - frame.top,
            imageHeight: media.height,
            // Remove the fixed centred enlargement; only startup movement remains.
            shift: media.top - frame.top + (media.height - frame.height) / 2,
          });
          if (samples.length < 30) requestAnimationFrame(sample);
          else image.setAttribute('data-startup-frames', JSON.stringify(samples));
        };
        requestAnimationFrame(sample);
      }
    };
    new MutationObserver(observeHeroes).observe(document, { childList: true, subtree: true });
    observeHeroes();
  });
  await page.goto('/en/');
  const media = page.locator('cx-hero .cx-hero__media');
  const crop = 'matrix(1.18, 0, 0, 1.18, 0, 0)';
  const expectStableStartup = async () => {
    await expect(media).toHaveAttribute('data-startup-frames', /.+/);
    const frames = JSON.parse((await media.getAttribute('data-startup-frames'))!) as {
      scale: string;
      shift: number;
      height: number;
      imageTop: number;
      imageHeight: number;
    }[];
    expect(frames).toHaveLength(30);
    expect(frames.every((frame) => frame.scale === crop)).toBe(true);
    expect(Math.max(...frames.map((frame) => Math.abs(frame.shift)))).toBeLessThan(0.01);
    for (const key of ['height', 'imageTop', 'imageHeight'] as const) {
      const values = frames.map((frame) => frame[key]);
      expect(Math.max(...values) - Math.min(...values), key).toBeLessThan(0.01);
    }
    await expect(media).toHaveCSS('translate', '0px 0%');
  };
  await expectStableStartup();
  const reject = page.getByRole('button', { name: 'Reject all', exact: true });
  if (await reject.isVisible()) await reject.click();

  for (const name of [
    'Nature pools',
    'Prices',
    'Water gardens',
    'About',
    'Start',
    'Nature pools',
  ]) {
    const previousHeading = await page.locator('cx-hero h1').textContent();
    // Navigation also needs to start cleanly after the outgoing hero has moved.
    await page.evaluate(() => window.scrollTo(0, 180));
    await page.locator('cx-masthead').getByRole('link', { name, exact: true }).click();
    await expect(page.locator('cx-hero h1')).not.toHaveText(previousHeading!);
    await expectStableStartup();
    await expect(media).toHaveCSS('transform', crop);
    await expect(media).not.toHaveCSS('translate', 'none');
  }

  const translation = await media.evaluate((element) => getComputedStyle(element).translate);
  await page.evaluate(() => window.scrollBy(0, 180));
  await expect
    .poll(() => media.evaluate((element) => getComputedStyle(element).translate))
    .not.toBe(translation);
  await expect(media).toHaveCSS('transform', crop);
  const coverage = await media.evaluate((element) => {
    const image = element.getBoundingClientRect();
    const frame = element.parentElement!.getBoundingClientRect();
    return image.top <= frame.top && image.bottom >= frame.bottom;
  });
  expect(coverage).toBe(true);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(media).toHaveCSS('translate', 'none');
  await expect(media).toHaveCSS('transform', crop);
});

test.describe('prerendered hero', () => {
  test.use({ javaScriptEnabled: false });

  test('parallax starts at rest and scrolls before application JavaScript runs', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/en/');
    const media = page.locator('cx-hero .cx-hero__media');
    await expect(media).toHaveCSS('transform', 'matrix(1.18, 0, 0, 1.18, 0, 0)');
    await expect(media).toHaveCSS('translate', '0px 0%');
    await page.evaluate(() => window.scrollBy(0, 180));
    await expect(media).not.toHaveCSS('translate', '0px 0%');
    await expect(media).not.toHaveCSS('translate', 'none');
  });
});

for (const width of [1440, 390]) {
  for (const outcome of ['success', 'failure'] as const) {
    test(`pricing reserves the full hero crop during delayed ${outcome} at ${width}px`, async ({
      page,
    }, testInfo) => {
      await page.setViewportSize({ width, height: 900 });
      let release!: () => void;
      const gate = new Promise<void>((resolve) => {
        release = resolve;
      });
      await page.route('**/api/packages', async (route) => {
        await gate;
        if (outcome === 'failure') await route.fulfill({ status: 503, body: '{}' });
        else await route.fallback();
      });
      await page.goto('/en/nature-pools/pricing/');
      await page.evaluate(() => document.fonts.ready);
      const hero = page.locator('cx-hero');
      const loader = hero.locator('cx-skeleton-loader');
      await expect(loader).toHaveAttribute('aria-busy', 'true');
      const comparison = page.locator('fp-package-comparison');
      const evidenceDirectory = resolve(import.meta.dirname, '../.run/verification/release-review');
      await mkdir(evidenceDirectory, { recursive: true, mode: 0o700 });
      const capture = async (locator: Locator, surface: string, state: string) => {
        const filename = `en-pricing-${surface}-${outcome}-${state}-${width}.png`;
        const image = await locator.screenshot({
          path: testInfo.outputPath(filename),
          animations: 'disabled',
        });
        // The hermetic runtime is removed after the test; retain review evidence with the other captures.
        await writeFile(resolve(evidenceDirectory, filename), image, { mode: 0o600 });
      };
      if (outcome === 'success') {
        await capture(hero, 'hero', 'pending');
        for (const image of await comparison.locator('img').all()) {
          await image.scrollIntoViewIfNeeded();
          await expect
            .poll(() =>
              image.evaluate(
                (element: HTMLImageElement) => element.complete && element.naturalWidth > 0,
              ),
            )
            .toBe(true);
        }
        await capture(comparison, 'packages', 'pending');
        await page.evaluate(
          () =>
            new Promise<void>((resolve) => {
              scrollTo({ top: 0, left: 0, behavior: 'instant' });
              requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
            }),
        );
        await expect(loader).toHaveAttribute('aria-busy', 'true');
      }
      const geometry = () =>
        hero.evaluate((element) => {
          const bounds = (selector: string) => {
            const rect = element.querySelector(selector)!.getBoundingClientRect();
            return { top: rect.top, left: rect.left, width: rect.width, height: rect.height };
          };
          return {
            frame: bounds('.cx-hero'),
            image: bounds('.cx-hero__media img'),
            heading: bounds('h1'),
            body: bounds('p[body]'),
            actions: bounds('.cx-hero__actions'),
          };
        });
      const before = await geometry();
      release();
      await expect(loader).toHaveAttribute('aria-busy', 'false');
      if (outcome === 'failure') await expect(loader).toContainText('Price unavailable');
      else await expect(loader).toContainText('SEK');
      const after = await geometry();
      for (const key of Object.keys(before) as (keyof typeof before)[]) {
        for (const axis of ['top', 'left', 'width', 'height'] as const) {
          expect(Math.abs(after[key][axis] - before[key][axis]), `${key}.${axis}`).toBeLessThan(
            0.01,
          );
        }
      }
      await capture(hero, 'hero', 'settled');
      await capture(comparison, 'packages', 'settled');
    });
  }
}
