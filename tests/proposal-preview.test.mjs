import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chapters, quotation } from '../src/app/site/proposal/proposal.ts';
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

test('the preview only resolves a complete local link and keeps the record out of public metadata', async (t) => {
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
  fetch.mock.mockImplementation(async () => new Response('<html></html>'));
  assert.equal(await previewRoute(new URL(local + code)), undefined);
});
