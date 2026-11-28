import { createHash } from 'node:crypto';
import { HttpError } from '@mikaelcedergren/cx-framework/server/errors';
import {
  withImmediateTransaction,
  type SyncSqliteDatabase,
} from '@mikaelcedergren/cx-framework/server/sqlite';
import {
  isScene,
  MAX_SCENE_BYTES,
  selectedExtras,
  estimateText,
  type StudioEmail,
  type StudioReceipt,
} from './studio-contracts.js';
import {
  isStudioThumbnail,
  STUDIO_FORM_VERSION,
  type EnquiryService,
  type EnquirySubmission,
} from './enquiry-contracts.js';
import type { PackageService } from './package-contracts.js';

function reject(status: number, message: string): never {
  throw new HttpError({ status, code: 'studio_request', message });
}
const hash = (s: string) => createHash('sha256').update(s).digest('hex');
export function createStudioService(
  db: SyncSqliteDatabase,
  scope: string,
  origin: string,
  preview: boolean,
  now = Date.now,
) {
  function clean() {
    db.run('DELETE FROM studio_designs WHERE scope=? AND expires<=?', [scope, now()]);
    db.run('DELETE FROM studio_mail WHERE scope=? AND created<?', [scope, now() - 7 * 86400000]);
  }
  function handle(
    action: string,
    auth: string | undefined,
    body: Record<string, unknown>,
    enquiries: EnquiryService,
    packages: PackageService,
  ) {
    const token = auth?.match(/^Bearer ([A-Za-z0-9_-]{43})$/)?.[1];
    if (!token) reject(401, 'Open your private edit link.');
    if (!body || typeof body !== 'object') reject(400, 'Invalid studio request.');
    clean();
    const key = hash(scope + ':' + token),
      time = now(),
      expiry = new Date(time);
    expiry.setUTCFullYear(expiry.getUTCFullYear() + 3);
    const current = () =>
      db.get('SELECT scene,revision FROM studio_designs WHERE key_hash=? AND expires>?', [
        key,
        time,
      ]);
    if (action === 'open')
      return withImmediateTransaction(db, () => {
        const row = current();
        if (!row) reject(404, 'This private design is unavailable.');
        db.run('UPDATE studio_designs SET expires=? WHERE key_hash=?', [expiry.getTime(), key]);
        return { revision: Number(row['revision']), scene: JSON.parse(String(row['scene'])) };
      });
    if (action === 'delete')
      return withImmediateTransaction(db, () => {
        const row = current();
        if (row && Number(row['revision']) !== body['revision'])
          reject(409, 'This design changed on another device.');
        db.run('DELETE FROM studio_designs WHERE key_hash=?', [key]);
        return {};
      });
    if (!['update', 'save', 'consultation'].includes(action)) reject(404, 'Unknown studio action.');
    const scene = body['scene'];
    if (!isScene(scene)) reject(400, 'This garden could not be saved.');
    const json = JSON.stringify(scene);
    if (Buffer.byteLength(json) > MAX_SCENE_BYTES) reject(413, 'This garden photo is too large.');
    const store = () => {
      const row = current(),
        revision = Number(row?.['revision'] ?? 0);
      if (!row && (action === 'update' || body['revision'] !== 0))
        reject(404, 'This private design is unavailable.');
      if (revision !== body['revision'] && row?.['scene'] !== json)
        reject(409, 'This design changed on another device.');
      const count = db.get(
        'SELECT count(*) AS n,coalesce(sum(length(scene)),0) AS bytes FROM studio_designs WHERE scope=?',
        [scope],
      );
      if (
        (!row && Number(count?.['n']) >= 2000) ||
        Number(count?.['bytes']) - String(row?.['scene'] ?? '').length + json.length > 256000000
      )
        reject(503, 'Design storage is full.');
      const next = row?.['scene'] === json ? revision : revision + 1;
      db.run(
        'INSERT INTO studio_designs VALUES(?,?,?,?,?) ON CONFLICT(key_hash) DO UPDATE SET scene=excluded.scene,revision=excluded.revision,expires=excluded.expires',
        [key, scope, json, next, expiry.getTime()],
      );
      return next;
    };
    if (action === 'update') return withImmediateTransaction(db, () => ({ revision: store() }));
    const enquiry = body['enquiry'] as EnquirySubmission | undefined;
    const email = action === 'consultation' ? enquiry?.email : body['email'];
    const id = action === 'consultation' ? enquiry?.requestId : body['requestId'];
    if (
      typeof id !== 'string' ||
      !/^[a-f0-9-]{36}$/i.test(id) ||
      typeof email !== 'string' ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      email.length > 254
    )
      reject(400, 'Enter a valid email address.');
    const digest = hash(JSON.stringify([key, action, id, email, json, enquiry]));
    const existing = db.get('SELECT digest,revision FROM studio_mail WHERE id=?', [id]);
    const price = packages.read().packages.find((p) => p.id === 'summer')?.price;
    if (
      enquiry &&
      (!Array.isArray(enquiry.fields) ||
        enquiry.fields.some((f) => !f || typeof f.id !== 'string' || typeof f.value !== 'string'))
    )
      reject(400, 'A garden preview is required.');
    const thumbnail = enquiry?.fields.find(isStudioThumbnail)?.value;
    if (
      action === 'consultation' &&
      (!enquiry || enquiry.formVersion !== STUDIO_FORM_VERSION || !thumbnail)
    )
      reject(400, 'A garden preview is required.');
    const estimate = enquiry?.fields.find((f) => f.id === 'estimate')?.value;
    const mail: StudioEmail = {
      recipient: email,
      subject: action === 'save' ? 'Your private garden design' : 'Your garden consultation',
      message:
        action === 'save'
          ? 'Open your design to continue editing.'
          : 'We’ve received your garden design and will get back to you within 48 hours.',
      link: origin + '/design/#edit=' + token,
      ...(thumbnail
        ? { thumbnail, ...(estimate ? { estimate } : {}), extras: selectedExtras(scene) }
        : {}),
    };
    const receipt = (n: number): StudioReceipt => ({
      revision: n,
      ...(preview ? { preview: mail } : {}),
    });
    if (existing) {
      if (existing['digest'] !== digest) reject(409, 'This request has already been used.');
      return receipt(Number(existing['revision']));
    }
    if (action === 'consultation' && estimate !== estimateText(scene, price))
      reject(409, 'The package estimate changed. Reopen your consultation.');
    let result: StudioReceipt | undefined;
    const write = () => {
      const recipient = hash(scope + ':' + email.toLowerCase());
      db.run('DELETE FROM enquiry_windows WHERE window_started<=?', [time - 3600000]);
      for (const [window, limit] of [
        [hash(scope + ':studio-mail'), 100],
        [recipient, 5],
      ] as const) {
        if (
          Number(
            db.get('SELECT count FROM enquiry_windows WHERE key_hash=?', [window])?.['count'] ?? 0,
          ) >= limit
        )
          reject(429, 'Please wait before requesting another email.');
        db.run(
          'INSERT INTO enquiry_windows VALUES(?,?,1) ON CONFLICT(key_hash) DO UPDATE SET count=count+1',
          [window, time],
        );
      }
      const next = store();
      if (action === 'consultation') {
        if (
          Number(
            db.get('SELECT coalesce(sum(length(scene)),0) AS bytes FROM studio_submissions')?.[
              'bytes'
            ],
          ) +
            json.length >
          256000000
        )
          reject(503, 'Consultation storage is full.');
        db.run('INSERT INTO studio_submissions VALUES(?,?)', [id, json]);
      }
      db.run(
        'INSERT INTO studio_mail(id,key_hash,scope,digest,recipient_hash,kind,revision,created,state,payload,available) VALUES(?,?,?,?,?,?,?,?,?,?,?)',
        [
          id,
          key,
          scope,
          digest,
          recipient,
          action,
          next,
          time,
          preview ? 'preview' : 'queued',
          preview ? null : JSON.stringify(mail),
          time,
        ],
      );
      result = receipt(next);
    };
    if (action === 'consultation') enquiries.submit(enquiry, write);
    else withImmediateTransaction(db, write);
    if (!result) reject(409, 'This consultation reference is already in use.');
    return result;
  }
  function submitted(id: string) {
    const row = db.get('SELECT scene FROM studio_submissions WHERE enquiry_id=?', [id]);
    if (!row) reject(404, 'This older consultation has a thumbnail only.');
    return JSON.parse(String(row['scene']));
  }
  return { handle, clean, submitted };
}
