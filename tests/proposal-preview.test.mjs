import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  chapters,
  photoCandidates,
  photoFile,
  photoRows,
  quotation,
  scopeSummary,
} from '../src/app/site/proposal/proposal.ts';
import { previewRoute } from '../src/app/site/proposal/preview.ts';

test('one chapter order, regardless of optional photos or garden type', () => {
  const overview = { design: { photos: [] }, introduction: {} };
  const labels = (project) => chapters(project).map((chapter) => chapter.id);
  assert.deepEqual(labels(overview), ['start', 'design', 'investment', 'next']);
  assert.deepEqual(labels({ ...overview, materials: {}, water: {}, planting: {} }), [
    'start',
    'design',
    'planting',
    'materials',
    'water',
    'investment',
    'next',
  ]);
});

test('responsive pictures keep the full file for enlargement and separate portrait crops', () => {
  const photo = {
    file: 'view',
    format: 'avif',
    width: 1920,
    widths: [640, 960],
    portraitWidths: [480, 720],
  };
  assert.equal(photoFile(photo), 'view.avif');
  assert.equal(
    photoCandidates('/local/', photo),
    '/local/view-640.avif 640w, /local/view-960.avif 960w, /local/view.avif 1920w',
  );
  assert.equal(
    photoCandidates('/local/', photo, true),
    '/local/view-portrait-480.avif 480w, /local/view-portrait-720.avif 720w',
  );
  assert.equal(photoCandidates('/local/', { file: 'one' }), null);
  const blobs = new Map([
    ['view.avif', 'blob:original'],
    ['view-640.avif', 'blob:small'],
    ['view-960.avif', 'blob:large'],
    ['view-portrait-480.avif', 'blob:mobile'],
    ['view-portrait-720.avif', 'blob:tablet'],
  ]);
  assert.equal(
    photoCandidates('/_proposal/draft/', photo, false, blobs),
    'blob:small 640w, blob:large 960w, blob:original 1920w',
  );
  assert.equal(
    photoCandidates('/_proposal/draft/', photo, true, blobs),
    'blob:mobile 480w, blob:tablet 720w',
  );
  assert.equal(photoFile({ file: 'one' }), 'one.webp');
});

test('scope is opt-in and only populated groups appear above the offer', () => {
  const design = { heading: 'Design', paragraphs: [], photos: [] };
  for (const scope of [
    undefined,
    { visible: false, included: 'Private draft' },
    { visible: true, separate: '  ' },
  ]) {
    assert.deepEqual(scopeSummary(scope), []);
    assert.ok(!chapters({ design, scope }).some((c) => c.id === 'scope'));
  }
  const scope = { visible: true, included: ' Stream ', separate: 'Deck', undecided: '   ' };
  assert.deepEqual(
    scopeSummary(scope).map((g) => g.detail),
    ['Stream', 'Deck'],
  );
  assert.deepEqual(
    chapters({ design, scope })
      .slice(-3)
      .map((c) => c.id),
    ['scope', 'investment', 'next'],
  );
});

test('one currency applies to every item and the total, without conversion', () => {
  const items = [
    { name: 'Stream', price: 1350.1 },
    { name: 'Path', price: 99.9 },
  ];
  for (const currency of [undefined, 'DKK', 'EUR', 'USD']) {
    const quote = quotation({ currency, items });
    const label = currency ?? 'SEK';
    assert.equal(quote.items[0].amount, label + '\u00a01,350.1');
    assert.equal(quote.total, label + '\u00a01,450');
    assert.equal(quote.items[0].price, 1350.1);
  }
});

test('the preview only resolves a complete link on the site or loopback and keeps the record out of public metadata', async (t) => {
  const fetch = t.mock.method(globalThis, 'fetch', async () =>
    Response.json({ heading: 'Garden' }),
  );
  const code = 'a'.repeat(32);
  const local = 'http://127.0.0.1:4240/proposal/';
  for (const url of [
    'https://example.org/proposal/' + code,
    local,
    local + 'client',
    local + code + '/other',
  ]) {
    assert.equal(await previewRoute(new URL(url)), undefined);
  }
  assert.equal(fetch.mock.callCount(), 0);
  const result = await previewRoute(new URL(local + code + '#investment'));
  assert.equal(result.data.seo.private, true);
  assert.equal(result.data.proposal.heading, 'Garden');
  assert.equal(fetch.mock.calls[0].arguments[0], '/_proposal/' + code + '/proposal.json');
  assert.equal(fetch.mock.calls[0].arguments[1].cache, 'no-store');
  assert.equal(
    (await previewRoute(new URL('https://faunapoolen.se/proposal/' + code))).data.seo.private,
    true,
  );
  fetch.mock.mockImplementation(async () => new Response('<html></html>'));
  assert.equal(await previewRoute(new URL(local + code)), undefined);
});

test('direct draft previews stay on the registered dev origin and require a session', async (t) => {
  const id = '12345678-0000-4000-8000-0123456789ab';
  const path = '/proposal/draft/' + id;
  const url = new URL(path + '#vision', 'http://127.0.0.1:4240');
  const fetch = t.mock.method(globalThis, 'fetch', async () =>
    Response.json({ vision: 'After a swim', downloadable: false }),
  );
  for (const origin of ['https://faunapoolen.se', 'http://127.0.0.1:4241']) {
    assert.equal(await previewRoute(new URL(path, origin)), undefined);
  }
  assert.equal(fetch.mock.callCount(), 0);
  const route = await previewRoute(url);
  assert.equal(route.path, path.slice(1));
  assert.equal(route.data.seo.private, true);
  assert.equal(route.data.proposal.vision, 'After a swim');
  assert.equal(route.data.proposal.downloadable, false);
  assert.equal(route.data.directory, '/api/admin/faunapoolen/proposals/' + id + '/preview/');
  assert.equal(fetch.mock.calls[0].arguments[0], route.data.directory + 'proposal.json');
  fetch.mock.mockImplementation(async () => new Response(null, { status: 401 }));
  url.replace = t.mock.fn();
  assert.equal(await previewRoute(url), undefined);
  assert.equal(
    url.replace.mock.calls[0].arguments[0],
    'http://127.0.0.1:4325/admin/platforms/faunapoolen/proposals?preview=' + id + '#vision',
  );
});

test('printed galleries preserve every selected image in order, even across many rows', () => {
  for (const length of [0, 1, 2, 3, 7, 80]) {
    const photos = Array.from({ length }, (_, i) => ({ file: String(i) }));
    const rows = photoRows(photos);
    assert.deepEqual(rows.flat(), photos);
    assert.equal(rows.length, Math.ceil(length / 2));
    assert.ok(rows.every((row, index) => row.length === (!index && length % 2 ? 1 : 2)));
  }
});

test('printed planting photos fit three across without stranding a final photo', () => {
  for (const length of [0, 1, 2, 3, 4, 5, 6, 7, 80]) {
    const photos = Array.from({ length }, (_, i) => ({ file: String(i) }));
    const rows = photoRows(photos, 3);
    assert.deepEqual(rows.flat(), photos);
    assert.equal(rows.length, Math.ceil(length / 3));
    assert.ok(rows.every((row) => row.length <= 3 && (length === 1 || row.length >= 2)));
  }
});
