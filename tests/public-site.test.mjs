import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import test from 'node:test';
import { HtmlParser } from '@angular/compiler';
import {
  PUBLIC_CANONICAL_PATHS,
  PUBLIC_LANGUAGES,
  PUBLIC_PAGES,
  GUIDE_SLUGS,
  LEGACY_REDIRECTS,
  LANGUAGE_LOCALES,
  publicLanguageFromPath,
} from '../server/src/public-routes.ts';

const root = resolve(import.meta.dirname, '..');
const browserRoot = process.env.SITE_RELEASE_BROWSER_DIR
  ? resolve(process.env.SITE_RELEASE_BROWSER_DIR)
  : process.env.SITE_RELEASE_DIR
    ? resolve(process.env.SITE_RELEASE_DIR, 'browser')
    : join(root, 'dist/browser');
const parser = new HtmlParser();
function walk(nodes, predicate) {
  return nodes.flatMap((n) => [...(predicate(n) ? [n] : []), ...walk(n.children ?? [], predicate)]);
}
function attr(node, name) {
  return node?.attrs?.find((a) => a.name === name)?.value;
}
function plain(nodes) {
  return nodes
    .map((n) => (typeof n.value === 'string' ? n.value : plain(n.children ?? [])))
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
}
function read(path) {
  return parser.parse(readFileSync(join(browserRoot, path), 'utf8'), path).rootNodes;
}
function webpDimensions(file) {
  const bytes = readFileSync(file);
  assert.equal(bytes.toString('ascii', 0, 4), 'RIFF', file);
  assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', file);
  for (let offset = 12; offset + 8 <= bytes.length;) {
    const type = bytes.toString('ascii', offset, offset + 4);
    const data = offset + 8;
    if (type === 'VP8X')
      return [1 + bytes.readUIntLE(data + 4, 3), 1 + bytes.readUIntLE(data + 7, 3)];
    if (type === 'VP8 ')
      return [bytes.readUInt16LE(data + 6) & 0x3fff, bytes.readUInt16LE(data + 8) & 0x3fff];
    if (type === 'VP8L') {
      const dimensions = bytes.readUInt32LE(data + 1);
      return [1 + (dimensions & 0x3fff), 1 + ((dimensions >>> 14) & 0x3fff)];
    }
    const size = bytes.readUInt32LE(offset + 4);
    offset += 8 + size + (size % 2);
  }
  assert.fail(`No WebP dimensions: ${file}`);
}
test('every HTML document, including generated redirects, carries its release identity marker', () => {
  for (const entry of readdirSync(browserRoot, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.html')) continue;
    const file = join(entry.parentPath, entry.name);
    const nodes = parser.parse(readFileSync(file, 'utf8'), file).rootNodes;
    const heads = walk(nodes, (node) => node.name === 'head');
    assert.equal(heads.length, 1, file);
    const markers = walk(
      nodes,
      (node) => node.name === 'meta' && attr(node, 'name') === 'cx-build-id',
    );
    assert.equal(markers.length, 1, file);
    assert.ok(heads[0].children.includes(markers[0]), file);
    assert.equal(attr(markers[0], 'content'), '__CX_BUILD_ID__', file);
  }
});
test('localized builds publish unchanged shared assets once at their canonical root URLs', () => {
  const publicRoot = join(root, 'public');
  for (const entry of readdirSync(publicRoot, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const source = join(entry.parentPath, entry.name);
    const relative = source.slice(publicRoot.length + 1);
    if (relative === 'sitemap.xml') continue; // Generated from the route catalogue below.
    assert.deepEqual(readFileSync(join(browserRoot, relative)), readFileSync(source), relative);
  }
  const fonts = join(root, 'node_modules', '@mikaelcedergren', 'cx-framework', 'fonts');
  for (const name of readdirSync(fonts).filter((name) => name.endsWith('.woff2'))) {
    assert.deepEqual(
      readFileSync(join(browserRoot, 'assets', 'fonts', name)),
      readFileSync(join(fonts, name)),
      name,
    );
  }
  for (const locale of PUBLIC_LANGUAGES.filter((locale) => locale !== 'sv')) {
    assert.equal(existsSync(join(browserRoot, locale, 'assets')), false, locale);
  }
});
test('public raster images stay below the mobile delivery size ceiling', () => {
  const images = join(browserRoot, 'assets', 'images');
  for (const entry of readdirSync(images, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || !/\.(png|jpe?g|webp)$/i.test(entry.name)) continue;
    const file = join(entry.parentPath, entry.name);
    assert.ok(statSync(file).size <= 750_000, `Oversized public image: ${file}`);
  }
});
test('sitemap contains only the complete public canonical catalogue', () => {
  const xml = readFileSync(join(browserRoot, 'sitemap.xml'), 'utf8');
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual(
    [...urls].sort(),
    PUBLIC_CANONICAL_PATHS.map((path) => 'https://faunapoolen.se' + path).sort(),
  );
  assert.equal(new Set(urls).size, urls.length);
  assert.ok(!urls.some((url) => /admin|404/.test(url)));
  for (const url of urls) {
    const path = new URL(url).pathname;
    const nodes = read(path.endsWith('/') ? path.slice(1) + 'index.html' : path.slice(1));
    const graph = walk(nodes, (n) => n.name === 'script' && attr(n, 'id') === 'fp-jsonld')[0];
    const page = JSON.parse(graph.children.map((node) => node.value ?? '').join(''))['@graph'].find(
      (node) => node['@id'] === `${url}#webpage`,
    );
    const entry = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].find((match) =>
      match[1].includes(`<loc>${url}</loc>`),
    )[1];
    assert.equal(entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1], page.dateModified, url);
  }
});

const pathFile = (path) => (path.endsWith('/') ? path.slice(1) + 'index.html' : path.slice(1));
const translations = Object.fromEntries(
  PUBLIC_LANGUAGES.map((locale) => [
    locale,
    JSON.parse(readFileSync(join(root, `src/locale/messages.${locale}.json`), 'utf8')).translations,
  ]),
);
test('every canonical page is reachable from its language homepage through initial HTML links', () => {
  const origin = 'https://faunapoolen.se';
  const canonicalPaths = new Set(PUBLIC_CANONICAL_PATHS);
  const outgoing = new Map();
  for (const path of PUBLIC_CANONICAL_PATHS) {
    const body = walk(read(pathFile(path)), (node) => node.name === 'body')[0];
    assert.ok(body, path);
    const targets = new Set();
    for (const link of walk(body.children, (node) => node.name === 'a')) {
      const href = attr(link, 'href');
      if (!href || (attr(link, 'rel') ?? '').toLowerCase().split(/\s+/).includes('nofollow'))
        continue;
      const target = new URL(href, origin + path);
      if (
        target.origin === origin &&
        target.pathname !== path &&
        canonicalPaths.has(target.pathname) &&
        publicLanguageFromPath(target.pathname) === publicLanguageFromPath(path)
      )
        targets.add(target.pathname);
    }
    outgoing.set(path, targets);
  }
  for (const locale of PUBLIC_LANGUAGES) {
    const reached = new Set();
    const pending = [PUBLIC_PAGES[locale].home];
    while (pending.length) {
      const path = pending.pop();
      if (reached.has(path)) continue;
      reached.add(path);
      pending.push(...outgoing.get(path));
    }
    assert.deepEqual(
      PUBLIC_CANONICAL_PATHS.filter(
        (path) => publicLanguageFromPath(path) === locale && !reached.has(path),
      ),
      [],
      `${locale}: canonical pages need a crawlable route from the homepage, independent of sitemap and hreflang discovery`,
    );
  }
});
for (const locale of PUBLIC_LANGUAGES) {
  test(`${locale}: Water gardens is reachable from the menu and one homepage feature`, () => {
    const { home, waterscapes } = PUBLIC_PAGES[locale];
    const homepage = read(pathFile(home));
    const gardenLinks = (node) =>
      walk(node.children, (n) => n.name === 'a' && attr(n, 'href') === waterscapes);
    const menu = walk(homepage, (n) => n.name === 'cx-masthead')[0];
    const main = walk(homepage, (n) => n.name === 'main')[0];
    assert.ok(
      gardenLinks(menu).some(
        (a) => plain(a.children) === translations[locale]['site.copy.nav.waterscapes'],
      ),
    );
    assert.equal(gardenLinks(main).length, 1);
    const page = read(pathFile(waterscapes));
    const panels = walk(page, (n) => n.name === 'cx-list-item');
    const answers = ['price', 'space', 'care', 'winter', 'fish'].map(
      (key) => translations[locale][`site.waterGarden.${key}.answer`],
    );
    answers.push(translations[locale]['site.waterscapes.rainwater.body']);
    for (const answer of answers) {
      assert.ok(
        panels.some((panel) => plain(panel.children).includes(answer)),
        'FAQ answer is readable before JavaScript',
      );
    }
    assert.equal(
      plain(walk(page, (n) => n.name === 'h1')[0].children),
      translations[locale]['site.waterGarden.title'],
    );
  });
  for (const [page, path] of Object.entries(PUBLIC_PAGES[locale])) {
    test(`${locale}: ${page} uses English page slugs and localized SEO before JavaScript`, () => {
      const nodes = read(pathFile(path));
      assert.equal(
        plain(walk(nodes, (n) => n.name === 'title')[0].children),
        translations[locale][`seo.${page}.title`],
      );
      assert.equal(
        attr(
          walk(nodes, (n) => n.name === 'meta' && attr(n, 'name') === 'description')[0],
          'content',
        ),
        translations[locale][`seo.${page}.description`],
      );
      assert.equal(walk(nodes, (n) => n.name === 'h1').length, 1);
      assert.ok(plain(nodes).length > 200, 'Useful page content is prerendered');
    });
  }
  for (const [id, slug] of Object.entries(GUIDE_SLUGS)) {
    test(`${locale}: guide ${id} renders its authored translation and useful links`, () => {
      const prefix = locale === 'sv' ? '' : '/' + locale;
      const nodes = read(pathFile(prefix + '/blog/posts/' + slug));
      const body = walk(nodes, (n) => attr(n, 'id') === 'guide-body')[0];
      const authored = parser.parse(translations[locale][`blog.${id}.bodyHtml`], id).rootNodes;
      assert.equal(plain(body.children), plain(authored), 'Localized article is complete');
      assert.equal(
        plain(walk(nodes, (n) => n.name === 'h1')[0].children),
        translations[locale][`blog.${id}.title`],
      );
      assert.ok(walk(body.children, (n) => n.name === 'h2').length >= 3);
      assert.equal(
        plain(walk(nodes, (n) => attr(n, 'id') === 'guide-intro')[0].children),
        translations[locale][`blog.${id}.intro`].replace(/\s+/g, ' ').trim(),
      );
      assert.equal(
        plain(walk(nodes, (n) => n.name === 'title')[0].children),
        translations[locale][`blog.${id}.seo.title`],
      );
      assert.equal(
        attr(
          walk(nodes, (n) => n.name === 'meta' && attr(n, 'name') === 'description')[0],
          'content',
        ),
        translations[locale][`blog.${id}.seo.description`],
      );
      const links = walk(body.children, (n) => n.name === 'a').map((n) => attr(n, 'href'));
      const offerLinks = [
        ...links,
        ...walk(nodes, (n) => n.name === 'fp-contact-invitation').flatMap((invitation) =>
          walk(invitation.children, (n) => n.name === 'a').map((n) => attr(n, 'href')),
        ),
      ];
      assert.ok(
        offerLinks.some((href) => {
          if (href === 'mailto:info@faunapoolen.se') return true;
          if (!href?.startsWith('/')) return false;
          const path = new URL(href, 'https://faunapoolen.se').pathname;
          const destination = LEGACY_REDIRECTS[path.replace(/\/$/, '')] ?? path;
          return ['nature-pools', 'waterscapes', 'configure'].some((section) =>
            destination.startsWith(`${prefix}/${section}/`),
          );
        }),
        'Article or its consultation invitation has a relevant offer or support destination',
      );
      for (const href of links.filter((href) => href?.startsWith('/'))) {
        const target = new URL(href, 'https://faunapoolen.se').pathname;
        assert.ok(
          PUBLIC_CANONICAL_PATHS.includes(target) || LEGACY_REDIRECTS[target.replace(/\/$/, '')],
          `Broken internal article destination: ${href}`,
        );
      }
    });
  }
}
for (const locale of PUBLIC_LANGUAGES) {
  test(`${locale}: price guide leads to relevant pages before an enquiry`, () => {
    const prefix = locale === 'sv' ? '' : '/' + locale;
    const nodes = read(pathFile(prefix + '/blog/posts/naturpool-pris.html'));
    const article = walk(nodes, (node) => node.name === 'article')[0];
    const links = walk(article.children, (node) => node.name === 'a').map((node) =>
      attr(node, 'href'),
    );
    for (const path of ['/nature-pools/pricing/', '/nature-pools/', '/projects/gotland/']) {
      assert.ok(links.includes(prefix + path), `Useful next step: ${path}`);
    }
    assert.ok(links.every((href) => !href.includes('/configure') && !href.startsWith('http')));
    assert.equal(walk(nodes, (node) => node.name === 'fp-contact-invitation').length, 0);
    assert.equal(walk(nodes, (node) => node.name === 'fp-guide-prices').length, 1);
    const prices = walk(nodes, (node) => attr(node, 'id') === 'guide-prices')[0];
    assert.ok(prices, 'Starting-price section is readable and linked from contents');
    const priceSection = walk(
      nodes,
      (node) => node.name === 'section' && attr(node, 'aria-labelledby') === 'guide-prices',
    )[0];
    const packageItems = walk(priceSection.children, (node) => node.name === 'li');
    assert.equal(packageItems.length, 3, 'Stable package scope is available before JavaScript');
    for (const [index, id] of ['glade', 'summer', 'horizon'].entries()) {
      const text = plain(packageItems[index].children);
      assert.ok(text.includes(translations[locale][`site.packages.${id}.area`]));
      assert.ok(text.includes(translations[locale][`site.packages.${id}.description`]));
    }
    assert.ok(links.some((href) => href.endsWith('#guide-prices')));
    const invitation = walk(
      nodes,
      (node) => attr(node, 'aria-labelledby') === 'guide-explore-title',
    )[0];
    assert.equal(
      attr(walk(invitation.children, (node) => node.name === 'a')[0], 'href'),
      prefix + '/nature-pools/',
    );
    assert.ok(
      !/430[\s,]*000|1[\s,]*100[\s,]*000|4[\s,]*400[\s,]*000/.test(plain(article.children)),
      'Prerender does not freeze live catalogue prices',
    );
  });
  test(`${locale}: inline guide photographs retain their localized descriptions and loadable assets`, () => {
    const prefix = locale === 'sv' ? '' : '/' + locale;
    const images = [];
    for (const [id, slug] of Object.entries(GUIDE_SLUGS)) {
      const nodes = read(pathFile(prefix + '/blog/posts/' + slug));
      const body = walk(nodes, (node) => attr(node, 'id') === 'guide-body')[0];
      const authored = parser.parse(translations[locale][`blog.${id}.bodyHtml`], id).rootNodes;
      const describe = (image) =>
        Object.fromEntries(['src', 'alt', 'width', 'height'].map((key) => [key, attr(image, key)]));
      const renderedImages = walk(body.children, (node) => node.name === 'img').map(describe);
      assert.deepEqual(renderedImages, walk(authored, (node) => node.name === 'img').map(describe));
      for (const image of renderedImages) {
        assert.ok(image.src.startsWith('/assets/images/guides/inline/'));
        assert.ok(image.alt.length > 20, 'A useful localized description accompanies the image');
        assert.ok(Number(image.width) > 0 && Number(image.height) > 0);
        assert.ok(readFileSync(join(root, 'public', image.src)).length > 0);
        images.push(image.src);
      }
    }
    assert.equal(images.length, 10);
    assert.equal(
      new Set(images).size,
      images.length,
      'Each section has its own relevant photograph',
    );
  });
  test(`${locale}: guide cards share their destination's current copy and unique cover`, () => {
    const prefix = locale === 'sv' ? '' : '/' + locale;
    const index = read(pathFile(prefix + '/blog/'));
    const cards = walk(index, (node) => node.name === 'fp-guide-card');
    assert.equal(cards.length, Object.keys(GUIDE_SLUGS).length);
    const covers = new Set();
    const destinations = new Set();
    for (const card of cards) {
      const link = walk(card.children, (node) => node.name === 'a')[0];
      const href = attr(link, 'href');
      const id = Object.keys(GUIDE_SLUGS).find(
        (key) => href === prefix + '/blog/posts/' + GUIDE_SLUGS[key],
      );
      assert.ok(id, `Unknown guide: ${href}`);
      destinations.add(id);
      const title = translations[locale][`blog.${id}.title`];
      const summary = translations[locale][`blog.${id}.summary`];
      assert.equal(plain(walk(card.children, (node) => node.name === 'h3')[0].children), title);
      assert.equal(plain(walk(card.children, (node) => node.name === 'p')[0].children), summary);
      const image = walk(card.children, (node) => node.name === 'img')[0];
      const cover = attr(image, 'src');
      covers.add(cover);
      assert.equal(cover, `/assets/images/guides/${id}.webp`);
      assert.ok(readFileSync(join(root, 'public', cover)).length > 0);
      const guide = read(pathFile(href));
      const hero = walk(guide, (node) => node.name === 'cx-hero')[0];
      const heroImage = walk(hero.children, (node) => node.name === 'img')[0];
      assert.equal(attr(heroImage, 'src'), cover);
      assert.equal(attr(heroImage, 'alt'), translations[locale][`blog.${id}.imageAlt`]);
      assert.equal(
        attr(
          walk(guide, (node) => node.name === 'meta' && attr(node, 'property') === 'og:image')[0],
          'content',
        ),
        'https://faunapoolen.se' + cover,
      );
    }
    assert.equal(covers.size, cards.length, 'Each guide has its own photograph');
    assert.equal(destinations.size, cards.length, 'The index lists each guide once');
  });
}
for (const path of PUBLIC_CANONICAL_PATHS) {
  test(`structured data and image metadata describe the rendered page: ${path}`, () => {
    const nodes = read(pathFile(path));
    const meta = (property) =>
      attr(
        walk(nodes, (node) => node.name === 'meta' && attr(node, 'property') === property)[0],
        'content',
      );
    const scripts = walk(
      nodes,
      (node) => node.name === 'script' && attr(node, 'id') === 'fp-jsonld',
    );
    assert.equal(scripts.length, 1);
    const data = JSON.parse(scripts[0].children.map((node) => node.value ?? '').join(''));
    const canonical = 'https://faunapoolen.se' + path;
    const page = data['@graph'].find((node) => node['@id'] === `${canonical}#webpage`);
    assert.ok(page);
    assert.equal(page.url, canonical);
    assert.equal(page.inLanguage, LANGUAGE_LOCALES[publicLanguageFromPath(path)]);
    assert.equal(meta('og:url'), canonical);
    const image = new URL(meta('og:image'));
    assert.equal(image.origin, 'https://faunapoolen.se');
    assert.deepEqual(
      [Number(meta('og:image:width')), Number(meta('og:image:height'))],
      webpDimensions(join(browserRoot, image.pathname)),
      'Preview dimensions match the actual public image',
    );
    const organization = data['@graph'].find(
      (node) => node['@id'] === 'https://faunapoolen.se/#organization',
    );
    assert.deepEqual(
      organization.areaServed.map((area) => area.name),
      ['Sweden', 'Denmark', 'European Union'],
    );
    if (path.includes('/blog/posts/')) {
      assert.equal(meta('og:type'), 'article');
      assert.equal(page['@type'], 'BlogPosting');
      assert.equal(page.headline, plain(walk(nodes, (node) => node.name === 'h1')[0].children));
      assert.equal(page.mainEntityOfPage, canonical);
      assert.equal(page.image, image.href);
      assert.equal(meta('article:published_time'), page.datePublished);
      assert.equal(meta('article:modified_time'), page.dateModified);
      assert.equal(page.author['@id'], organization['@id']);
    } else {
      assert.equal(page['@type'], 'WebPage');
      assert.equal(meta('article:published_time'), undefined);
      assert.equal(meta('article:modified_time'), undefined);
    }
    const service = data['@graph'].find((node) => node['@type'] === 'Service');
    if (path.endsWith('/waterscapes/')) {
      assert.ok(service);
      assert.equal(service.url, canonical);
      assert.equal(
        service.name,
        translations[publicLanguageFromPath(path)]['site.copy.nav.waterscapes'],
      );
      assert.equal(service.image, image.href);
      assert.deepEqual(service.areaServed, organization.areaServed);
      assert.ok(page.dateModified);
    }
    if (service) {
      assert.equal(service.mainEntityOfPage['@id'], page['@id']);
      assert.equal(service.provider['@id'], organization['@id']);
      assert.equal(service.description, page.description);
    }
    if (service && /\/nature-pools\/(?:pricing\/)?$/.test(path))
      assert.deepEqual(service.areaServed, organization.areaServed);
  });
  test(`canonical identity and reciprocal alternates: ${path}`, () => {
    const nodes = read(pathFile(path));
    if (path.includes('/blog/posts/')) {
      const cards = walk(nodes, (n) => n.name === 'cx-card');
      assert.equal(cards.length, 6, 'Every guide has six recommendations');
      const destinations = cards.map((card) => {
        const links = walk(card.children, (n) => n.name === 'a' && attr(n, 'href'));
        const images = walk(card.children, (n) => n.name === 'img');
        assert.equal(links.length, 1, 'A recommendation has one whole-card destination');
        assert.equal(images.length, 1, 'A recommendation has one article photograph');
        assert.equal(walk(card.children, (n) => n.name === 'h3').length, 1);
        const href = attr(links[0], 'href');
        assert.notEqual(href, path, 'A guide never recommends itself');
        assert.ok(PUBLIC_CANONICAL_PATHS.includes(href));
        const target = read(pathFile(href));
        const targetHero = walk(target, (n) => n.name === 'cx-hero')[0];
        assert.equal(
          attr(walk(targetHero.children, (n) => n.name === 'img')[0], 'src'),
          attr(images[0], 'src'),
          'Recommendation photograph is the linked article hero',
        );
        return href;
      });
      assert.equal(new Set(destinations).size, 6, 'Recommendations are distinct');
    }
    const canonical = walk(nodes, (n) => n.name === 'link' && attr(n, 'rel') === 'canonical');
    assert.equal(canonical.length, 1);
    assert.equal(attr(canonical[0], 'href'), 'https://faunapoolen.se' + path);
    const alternates = walk(nodes, (n) => n.name === 'link' && attr(n, 'hreflang'));
    assert.deepEqual(
      alternates.map((n) => attr(n, 'hreflang')).sort(),
      [...PUBLIC_LANGUAGES, 'x-default'].sort(),
    );
    for (const alternate of alternates) {
      const target = new URL(attr(alternate, 'href')).pathname;
      assert.ok(PUBLIC_CANONICAL_PATHS.includes(target));
      const counterpart = read(pathFile(target));
      assert.ok(
        walk(
          counterpart,
          (n) =>
            n.name === 'link' &&
            attr(n, 'rel') === 'alternate' &&
            attr(n, 'href') === 'https://faunapoolen.se' + path,
        ).length,
      );
    }
    assert.equal(
      walk(
        nodes,
        (n) =>
          n.name === 'meta' &&
          attr(n, 'name') === 'robots' &&
          /noindex/.test(attr(n, 'content') ?? ''),
      ).length,
      0,
    );
  });
}

for (const locale of PUBLIC_LANGUAGES) {
  test(`${locale}: package specifications are prerendered without freezing editable offers`, () => {
    for (const page of ['home', 'nature-pools', 'pricing']) {
      const nodes = read(pathFile(PUBLIC_PAGES[locale][page]));
      const text = plain(nodes);
      // Current prices belong to the runtime catalogue, never a stale build snapshot.
      for (const value of [430_000, 1_100_000, 4_400_000]) {
        const amount = new Intl.NumberFormat(locale, {
          style: 'currency',
          currency: 'SEK',
          maximumFractionDigits: 0,
        })
          .format(value)
          .replace(/\s+/g, ' ');
        assert.ok(!text.includes(amount), `Package amount ${amount} is not frozen into HTML`);
      }
      assert.doesNotMatch(
        text,
        /8(?:[\s.,]*8){8}/,
        'Layout reservations never publish fake prices',
      );
      assert.ok(text.includes(translations[locale]['site.editorial.priceScope']));
      const comparison = walk(nodes, (node) => node.name === 'fp-package-comparison')[0];
      const cards = walk(comparison.children, (node) => node.name === 'article');
      assert.equal(cards.length, 3, 'Package scope is readable before the live prices arrive');
      for (const [index, id] of ['glade', 'summer', 'horizon'].entries()) {
        const card = cards[index];
        const text = plain(card.children);
        for (const field of ['description', 'area', 'depth', 'filtrationSize', 'materials'])
          assert.ok(
            text.includes(translations[locale][`site.packages.${id}.${field}`]),
            `${id}.${field}`,
          );
        assert.equal(walk(card.children, (node) => node.name === 'cx-metric').length, 0);
        assert.equal(walk(card.children, (node) => node.name === 'a').length, 0);
      }
    }
  });
}

test('public pages never describe a price or cost as including VAT', () => {
  for (const path of PUBLIC_CANONICAL_PATHS) {
    const text = plain(read(pathFile(path)));
    assert.doesNotMatch(
      text,
      /\b(?:incl\.?|include[sd]?|including|inclusive of)\s+VAT\b|\b(?:inkl\.?|inklusive|inkluderar|inkluderer)\s+moms\b/i,
      path,
    );
  }
});
