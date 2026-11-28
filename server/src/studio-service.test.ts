import assert from 'node:assert/strict';
import { randomBytes, randomUUID } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test, { type TestContext } from 'node:test';
import { openFaunapoolenDatabase } from './database.js';
import { createEnquiryService } from './enquiry-service.js';
import { createPackageService } from './package-service.js';
import { createStudioService } from './studio-service.js';
import { deliverStudioMail } from './studio-mail.js';
import { initialScene, estimateText, type Scene } from './studio-contracts.js';
function fixture(t: TestContext) {
  const root = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'fauna-studio-'));
  const db = openFaunapoolenDatabase({
    operationalRoot: root,
    databasePath: path.join(root, 'synthetic.db'),
  });
  t.after(() => {
    db.close();
    fs.rmSync(root, { recursive: true, force: true });
  });
  let date = Date.UTC(2026, 10, 27),
    now = () => date;
  const studio = createStudioService(db.sqlite, 'test', 'https://example.test', false, now);
  const enquiries = createEnquiryService({
    database: db.sqlite,
    secret: 'synthetic-studio-secret',
    executionScope: 'test',
    now,
  });
  const packages = createPackageService(db.sqlite, 'test');
  const token = randomBytes(32).toString('base64url');
  const send = (action: string, body: Record<string, unknown>) =>
    studio.handle(action, 'Bearer ' + token, body, enquiries, packages);
  const scene = initialScene(),
    email = 'test@example.test',
    save = { revision: 0, requestId: randomUUID(), email, scene };
  return {
    studio,
    db,
    token,
    send,
    scene,
    email,
    save,
    packages,
    now,
    enquiries,
    setDate: (value: number) => (date = value),
  };
}
test('private designs expire three years after their latest activity and reject stale edits', (t) => {
  const f = fixture(t);
  assert.deepEqual(f.send('save', f.save), { revision: 1 });
  assert.deepEqual(f.send('save', f.save), { revision: 1 });
  assert.equal(f.db.sqlite.get('select count(*) AS n from studio_mail')?.['n'], 1);
  f.setDate(Date.UTC(2029, 10, 26));
  f.send('open', {});
  const changed: Scene = { ...f.scene, layers: [] };
  f.send('update', { scene: changed, revision: 1 });
  assert.throws(() => f.send('update', { scene: f.scene, revision: 1 }), /another device/);
  f.setDate(Date.UTC(2032, 10, 25));
  f.studio.clean();
  assert.equal(f.db.sqlite.get('select count(*) AS n from studio_designs')?.['n'], 1);
  f.setDate(Date.UTC(2032, 10, 26));
  assert.throws(() => f.send('open', {}), /unavailable/);
  assert.equal(f.db.sqlite.get('select count(*) AS n from studio_mail')?.['n'], 0);
});
test('a consultation freezes the design and sends its own thumbnail and edit link exactly once', async (t) => {
  const f = fixture(t),
    price = f.packages.read().packages.find((p) => p.id === 'summer')!.price;
  const thumb = 'data:image/jpeg;base64,/9j/AAAA';
  const enquiry = {
    requestId: randomUUID(),
    email: f.email,
    formVersion: 'design-studio-v1',
    fields: [
      { id: 'estimate', label: 'Estimate', value: estimateText(f.scene, price) },
      { id: 'designThumbnail', label: 'Preview', value: thumb },
    ],
  };
  const request = { enquiry, scene: f.scene, revision: 0 };
  assert.deepEqual(f.send('consultation', request), { revision: 1 });
  f.send('consultation', request);
  let calls = 0;
  const fake: typeof fetch = async (url, init) => {
    calls++;
    assert.equal(url, 'https://api.brevo.com/v3/smtp/email');
    const body = JSON.parse(String(init?.body));
    assert.equal(body.to[0].email, f.email);
    assert.equal(body.attachment[0].content, thumb.split(',')[1]);
    assert.ok(body.textContent.includes('/design/#edit=' + f.token));
    return Response.json({ messageId: 'synthetic' });
  };
  for (let i = 0; i < 2; i++)
    await deliverStudioMail(
      f.db.sqlite,
      'test',
      'dummy',
      fake,
      f.now,
      new AbortController().signal,
    );
  assert.equal(calls, 1);
  assert.equal(f.db.sqlite.get('SELECT state FROM studio_mail')?.['state'], 'sent');
  assert.equal(f.db.sqlite.get('SELECT payload FROM studio_mail')?.['payload'], null);
  f.send('update', { scene: { ...f.scene, layers: [] }, revision: 1 });
  assert.deepEqual(f.studio.submitted(enquiry.requestId), f.scene);
  f.send('delete', { revision: 2 });
  assert.throws(() => f.send('open', {}), /unavailable/);
  assert.deepEqual(f.studio.submitted(enquiry.requestId), f.scene);
});
