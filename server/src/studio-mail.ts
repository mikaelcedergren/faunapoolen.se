import type { StudioEmail } from './studio-contracts.js';
import {
  withImmediateTransaction,
  type SyncSqliteDatabase,
} from '@mikaelcedergren/cx-framework/server/sqlite';
export async function deliverStudioMail(
  db: SyncSqliteDatabase,
  scope: string,
  apiKey: string,
  fetcher: typeof fetch,
  now: () => number,
  signal: AbortSignal,
) {
  const claim = withImmediateTransaction(db, () => {
    db.run(
      "UPDATE studio_mail SET state='uncertain',payload=NULL WHERE scope=? AND state='sending' AND available<=?",
      [scope, now()],
    );
    const row = db.get(
      "SELECT m.id,m.payload,m.attempts FROM studio_mail m JOIN studio_designs d USING(key_hash) WHERE m.scope=? AND m.state='queued' AND m.available<=? AND d.expires>? ORDER BY m.available LIMIT 1",
      [scope, now(), now()],
    );
    if (row)
      db.run("UPDATE studio_mail SET state='sending',attempts=attempts+1,available=? WHERE id=?", [
        now() + 60000,
        String(row['id']),
      ]);
    return row;
  });
  if (!claim) return;
  const mail = JSON.parse(String(claim['payload'])) as StudioEmail;
  const escape = (s: string) =>
    s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
  const details = [
    mail.message,
    mail.estimate,
    ...(mail.extras?.length ? ['Quoted separately · ' + mail.extras.join(', ')] : []),
  ].filter((s): s is string => !!s);
  let state = 'uncertain',
    available = now();
  try {
    const response = await fetcher('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.any([signal, AbortSignal.timeout(20000)]),
      headers: { 'api-key': apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender: { name: 'Faunapoolen', email: 'michael@wargr.com' },
        to: [{ email: mail.recipient }],
        subject: mail.subject,
        htmlContent:
          details.map((s) => '<p>' + escape(s) + '</p>').join('') +
          '<p><a href="' +
          escape(mail.link) +
          '">Open your private design</a></p>',
        textContent: [...details, mail.link].join('\n\n'),
        ...(mail.thumbnail
          ? { attachment: [{ name: 'your-garden.jpg', content: mail.thumbnail.split(',')[1] }] }
          : {}),
        headers: { idempotencyKey: 'studio-' + String(claim['id']) },
      }),
    });
    if (response.ok) {
      if (typeof ((await response.json()) as { messageId?: unknown }).messageId === 'string')
        state = 'sent';
    } else if (response.status === 429 && Number(claim['attempts']) < 4) {
      state = 'queued';
      available += 3600000;
    } else if (response.status >= 400 && response.status < 500 && response.status !== 408) {
      state = 'failed';
    }
  } catch {
    /* Ambiguous delivery is never replayed. */
  }
  db.run(
    "UPDATE studio_mail SET state=?,available=?,payload=CASE WHEN ?='queued' THEN payload ELSE NULL END WHERE id=? AND state='sending'",
    [state, available, state, String(claim['id'])],
  );
}
