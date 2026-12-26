import assert from 'node:assert/strict';
import fs from 'node:fs';
import type { AddressInfo } from 'node:net';
import os from 'node:os';
import path from 'node:path';
import test, { type TestContext } from 'node:test';

import { assertBrowserServingForStartup } from '@mikaelcedergren/cx-framework/server/static-files';
import express from 'express';

import { createFaunapoolenBrowserServing, mountFaunapoolenBrowser } from './browser-serving.js';
import {
  PUBLIC_PAGES,
  PUBLIC_LANGUAGES,
  type PublicLanguage,
  LEGACY_REDIRECTS,
  GUIDE_SLUGS,
  PUBLIC_CANONICAL_PATHS,
} from './public-routes.js';
import type { FaunapoolenEnvironment } from './environment.js';

const sections = (locale: PublicLanguage) =>
  Object.values(PUBLIC_PAGES[locale]).map((p) =>
    p.slice(locale === 'sv' ? 1 : locale.length + 2).replace(/\/$/, ''),
  );

const PUBLIC_LITERAL_HTML_ROUTES = Object.values(GUIDE_SLUGS).map((slug) => 'blog/posts/' + slug);

function createEnvironment(root: string, browserDirectory: string): FaunapoolenEnvironment {
  return {
    execution: { executionScope: 'test', dataMode: 'isolated', scheduleOwner: false },
    appOrigin: 'http://127.0.0.1:4359',
    browserDirectory: path.join(root, 'dist', 'browser'),
    browserDirectoryOverride: browserDirectory,
    host: '127.0.0.1',
    isProduction: false,
    mutationOrigins: ['http://127.0.0.1:4359'],
    nodeEnvironment: 'test',
    operationalRoot: root,
    port: 4359,
    releaseValidation: false,
  };
}

function writeFixture(browserDirectory: string): void {
  fs.mkdirSync(path.join(browserDirectory, 'about'), { recursive: true });
  fs.mkdirSync(path.join(browserDirectory, 'assets'), { recursive: true });
  fs.writeFileSync(path.join(browserDirectory, 'index.html'), '<p>root-page</p>');
  fs.writeFileSync(path.join(browserDirectory, 'about', 'index.html'), '<p>about-page</p>');
  fs.writeFileSync(path.join(browserDirectory, 'synthetic-page.html'), '<p>literal-page</p>');
  fs.writeFileSync(path.join(browserDirectory, '404.html'), '<p>not-found-page</p>');
  fs.writeFileSync(path.join(browserDirectory, 'main-abcdef12.js'), 'hashed');
  fs.writeFileSync(path.join(browserDirectory, 'styles.css'), 'ordinary');
  fs.writeFileSync(path.join(browserDirectory, 'cx-build.json'), '{}');
}

function writeCompleteRouteFixture(browserDirectory: string): void {
  writeFixture(browserDirectory);
  for (const locale of PUBLIC_LANGUAGES.map((language) => (language === 'sv' ? '' : language))) {
    for (const route of sections(locale || 'sv')) {
      const file = path.join(browserDirectory, locale, route, 'index.html');
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, `<p>section:${locale || 'sv'}:${route || 'root'}</p>`);
    }
    for (const route of PUBLIC_LITERAL_HTML_ROUTES) {
      const file = path.join(browserDirectory, locale, route);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, `<p>literal:${locale || 'sv'}:${route}</p>`);
    }
  }
}

async function start(app: express.Express, t: TestContext): Promise<string> {
  const server = app.listen(0, '127.0.0.1');
  await new Promise<void>((resolve, reject) => {
    server.once('listening', resolve);
    server.once('error', reject);
  });
  t.after(
    () =>
      new Promise<void>((resolve, reject) => {
        server.close((error) => (error ? reject(error) : resolve()));
      }),
  );
  const address = server.address() as AddressInfo;
  return `http://127.0.0.1:${String(address.port)}`;
}

test('SSG sections, literal HTML, three cache tiers, and the real 404 stay exact', async (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'faunapoolen-browser-target-'));
  t.after(() => fs.rmSync(root, { force: true, recursive: true }));
  const browserDirectory = path.join(root, 'browser');
  writeFixture(browserDirectory);
  const app = express();
  const environment = createEnvironment(root, browserDirectory);
  mountFaunapoolenBrowser(app, environment, createFaunapoolenBrowserServing(environment));
  const baseUrl = await start(app, t);

  for (const [pathname, marker] of [
    ['/', 'root-page'],
    ['/about', 'about-page'],
    ['/about/', 'about-page'],
    ['/synthetic-page.html', 'literal-page'],
  ] as const) {
    const response = await fetch(`${baseUrl}${pathname}`);
    assert.equal(response.status, 200, pathname);
    assert.equal(response.headers.get('cache-control'), 'no-cache', pathname);
    assert.match(await response.text(), new RegExp(marker), pathname);
  }

  const literalWithSlash = await fetch(`${baseUrl}/synthetic-page.html/`);
  assert.equal(literalWithSlash.status, 404);
  assert.match(await literalWithSlash.text(), /not-found-page/);

  const unknown = await fetch(`${baseUrl}/unknown-page`);
  assert.equal(unknown.status, 404);
  assert.equal(unknown.headers.get('cache-control'), 'no-cache');
  assert.match(await unknown.text(), /not-found-page/);

  const hashed = await fetch(`${baseUrl}/main-abcdef12.js`);
  assert.equal(hashed.headers.get('cache-control'), 'public, max-age=31536000, immutable');
  const ordinary = await fetch(`${baseUrl}/styles.css`);
  assert.equal(ordinary.headers.get('cache-control'), 'public, max-age=3600');
  const build = await fetch(`${baseUrl}/cx-build.json`);
  assert.equal(build.headers.get('cache-control'), 'no-store, no-cache, must-revalidate');

  const missingAsset = await fetch(`${baseUrl}/assets/missing.js`);
  assert.equal(missingAsset.status, 404);
  assert.equal(missingAsset.headers.get('cache-control'), 'no-store');
  assert.equal(await missingAsset.text(), 'Asset not found');
});

test('all public locale outputs retain their section or literal-file URL', async (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'faunapoolen-browser-route-matrix-'));
  t.after(() => fs.rmSync(root, { force: true, recursive: true }));
  const browserDirectory = path.join(root, 'browser');
  writeCompleteRouteFixture(browserDirectory);
  const app = express();
  const environment = createEnvironment(root, browserDirectory);
  mountFaunapoolenBrowser(app, environment, createFaunapoolenBrowserServing(environment));
  const baseUrl = await start(app, t);

  let requests = 0;
  for (const locale of PUBLIC_LANGUAGES.map((language) => (language === 'sv' ? '' : language))) {
    const prefix = locale ? `/${locale}` : '';
    for (const route of sections(locale || 'sv')) {
      const pathname = `${prefix}/${route}${route ? '/' : ''}` || '/';
      const response = await fetch(`${baseUrl}${pathname}`);
      assert.equal(response.status, 200, pathname);
      assert.match(await response.text(), new RegExp(`section:${locale || 'sv'}:`), pathname);
      requests += 1;
    }
    for (const route of PUBLIC_LITERAL_HTML_ROUTES) {
      const pathname = `${prefix}/${route}`;
      const response = await fetch(`${baseUrl}${pathname}`);
      assert.equal(response.status, 200, pathname);
      assert.match(await response.text(), new RegExp(`literal:${locale || 'sv'}:`), pathname);
      requests += 1;
    }
  }
  assert.equal(requests, PUBLIC_CANONICAL_PATHS.length);
  for (const [from, to] of Object.entries(LEGACY_REDIRECTS)) {
    const response = await fetch(baseUrl + from + '?source=old-link', { redirect: 'manual' });
    assert.equal(response.status, 301, from);
    assert.equal(response.headers.get('location'), to + '?source=old-link');
    assert.equal((await fetch(baseUrl + to, { redirect: 'manual' })).status, 200, to);
  }
});

test('browser serving never catches API or non-read methods', async (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'faunapoolen-browser-order-'));
  t.after(() => fs.rmSync(root, { force: true, recursive: true }));
  const browserDirectory = path.join(root, 'browser');
  writeFixture(browserDirectory);
  const app = express();
  const environment = createEnvironment(root, browserDirectory);
  mountFaunapoolenBrowser(app, environment, createFaunapoolenBrowserServing(environment));
  app.use((request, response) => response.status(418).json({ method: request.method }));
  const baseUrl = await start(app, t);

  const api = await fetch(`${baseUrl}/api/admin/config`);
  assert.equal(api.status, 418);
  const post = await fetch(`${baseUrl}/om`, { method: 'POST' });
  assert.equal(post.status, 418);
  assert.deepEqual(await post.json(), { method: 'POST' });
});

test('an explicit browser root without index.html fails closed before application startup', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'faunapoolen-browser-missing-index-'));
  t.after(() => fs.rmSync(root, { force: true, recursive: true }));
  const browserDirectory = path.join(root, 'browser');
  fs.mkdirSync(browserDirectory, { recursive: true });
  const app = express();
  const environment = createEnvironment(root, browserDirectory);
  assert.throws(
    () => mountFaunapoolenBrowser(app, environment, createFaunapoolenBrowserServing(environment)),
    /missing .*index\.html/,
  );
});

test('ordinary production startup requires a validated browser snapshot', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'faunapoolen-browser-startup-'));
  t.after(() => fs.rmSync(root, { force: true, recursive: true }));
  const environment: FaunapoolenEnvironment = {
    ...createEnvironment(root, path.join(root, 'unused-browser-override')),
    browserDirectoryOverride: undefined,
    isProduction: true,
    nodeEnvironment: 'production',
  };
  const browserServing = createFaunapoolenBrowserServing(environment);

  assert.throws(
    () =>
      assertBrowserServingForStartup({
        browserServing,
        environment: { NODE_ENV: 'production' },
      }),
    /Browser snapshot is missing/,
  );
});

test('runtime proves browser availability before binding HTTP', () => {
  const source = fs.readFileSync(new URL('./runtime.ts', import.meta.url), 'utf8');
  const startup = source.indexOf('export async function startFaunapoolenServer');
  const browserAssertion = source.indexOf('assertBrowserServingForStartup({', startup);
  const publicApp = source.indexOf('publicApplication(', startup);
  const publicListener = source.indexOf('await listenHttpApplication(', startup);
  const publicReturn = source.indexOf('return Object.freeze(', publicListener);

  assert.ok(startup >= 0);
  assert.ok(browserAssertion > startup);
  assert.ok(publicApp > browserAssertion);
  assert.ok(publicListener > publicApp);
  assert.ok(publicReturn > publicListener);

  const browserSource = fs.readFileSync(new URL('./browser-serving.ts', import.meta.url), 'utf8');
  assert.doesNotMatch(
    browserSource,
    /Faunapoolen browser release is missing|readActiveBrowserRelease/,
  );
});

import { createSiteClient, siteConnection } from './aquahub.js';
import { publicApplication } from './app.js';
import { randomUUID } from 'node:crypto';

test('AquaHub is required in shared modes and public enquiries wait for the matching receipt', async (t) => {
  for (const scope of ['development', 'production']) assert.throws(() => siteConnection({}, scope));
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'public-hub-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const directory = path.join(root, 'dist', 'browser');
  writeFixture(directory);
  const env = createEnvironment(root, directory);
  const fixture = express();
  const seen: string[] = [];
  let valid = true;
  fixture.post('/api/sites/faunapoolen/v1/enquiries', express.json(), (req, res) => {
    if (req.headers.authorization !== 'Bearer synthetic') return res.sendStatus(401);
    seen.push(req.body.requestId);
    return res.json({ id: valid ? req.body.requestId : randomUUID() });
  });
  const listen = async (app: express.Express) => {
    const server = await new Promise<import('node:http').Server>((resolve) => {
      const s = app.listen(0, '127.0.0.1', () => resolve(s));
    });
    t.after(() => new Promise<void>((resolve) => server.close(() => resolve())));
    return (server.address() as AddressInfo).port;
  };
  const hub = createSiteClient(await listen(fixture), 'synthetic');
  const port = await listen(
    publicApplication(env, undefined, createFaunapoolenBrowserServing(env), hub),
  );
  const id = randomUUID();
  const send = (origin: string) =>
    fetch('http://127.0.0.1:' + port + '/api/enquiries', {
      method: 'POST',
      headers: { Origin: origin, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        requestId: id,
        email: 'synthetic@example.invalid',
        formVersion: 'consultation-v2',
        fields: [{ id: 'name', label: 'Name', value: 'Synthetic' }],
      }),
    });
  assert.equal((await send('https://example.invalid')).status, 403);
  assert.equal((await send(env.appOrigin)).status, 201);
  valid = false;
  assert.equal((await send(env.appOrigin)).status, 503);
  assert.deepEqual(seen, [id, id]);
});

test('only published files pass through the site API, with private headers and attachment delivery', async (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'proposal-test-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const directory = path.join(root, 'dist', 'browser');
  writeFixture(directory);
  fs.writeFileSync(path.join(directory, 'index.csr.html'), '<p>Proposal shell</p>');
  const env = createEnvironment(root, directory);
  const fixture = express();
  const code = 'c'.repeat(32);
  let published = true;
  fixture.get('/api/sites/faunapoolen/v1/proposals/:code/:file', (req, res) => {
    if (req.get('Authorization') !== 'Bearer synthetic' || req.get('cookie'))
      return res.sendStatus(401);
    if (req.params.code !== code || !published) return res.sendStatus(404);
    if (req.params.file === 'proposal.json') return res.json({ heading: 'Garden' });
    if (req.params.file === 'proposal.pdf')
      return res.attachment('Faunapoolen.pdf').send(Buffer.from('%PDF-1.7'));
    return res.sendStatus(404);
  });
  const origin = await start(fixture, t);
  const client = createSiteClient(Number(new URL(origin).port), 'synthetic');
  const site = await start(
    publicApplication(env, undefined, createFaunapoolenBrowserServing(env), client),
    t,
  );
  const get = (url: string) => fetch(site + url, { headers: { cookie: 'browser=private' } });
  const page = await get('/proposal/' + code);
  assert.equal(await page.text(), '<p>Proposal shell</p>');
  const file = '/_proposal/' + code + '/';
  const pdf = await get(file + 'proposal.pdf');
  assert.equal(await pdf.text(), '%PDF-1.7');
  assert.match(pdf.headers.get('content-disposition') ?? '', /attachment/);
  for (const response of [page, pdf, await get(file + 'proposal.json')]) {
    assert.equal(response.status, 200);
    assert.match(response.headers.get('cache-control') ?? '', /no-store/);
    assert.equal(response.headers.get('x-accel-expires'), '0');
    assert.equal(response.headers.get('x-robots-tag'), 'noindex, nofollow');
    assert.equal(response.headers.get('referrer-policy'), 'no-referrer');
  }
  assert.equal((await get(file + 'private.txt')).status, 404);
  published = false;
  for (const url of ['/proposal/' + code, file + 'proposal.json', file + 'proposal.pdf'])
    assert.equal((await get(url)).status, 404);
});
