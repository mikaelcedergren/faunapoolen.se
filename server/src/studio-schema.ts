import type { SqliteMigration } from '@mikaelcedergren/cx-framework/server/sqlite';
export const STUDIO_MIGRATION: SqliteMigration = {
  version: 19,
  name: 'private_studio_designs_and_mail',
  statements: [
    `CREATE TABLE studio_designs (key_hash TEXT PRIMARY KEY, scope TEXT NOT NULL, scene TEXT NOT NULL CHECK(length(scene)<=2400000), revision INTEGER NOT NULL CHECK(revision>0), expires INTEGER NOT NULL) STRICT`,
    'CREATE INDEX studio_expiry ON studio_designs(scope,expires)',
    `CREATE TABLE studio_mail (id TEXT PRIMARY KEY, key_hash TEXT NOT NULL REFERENCES studio_designs(key_hash) ON DELETE CASCADE, scope TEXT NOT NULL, digest TEXT NOT NULL, recipient_hash TEXT NOT NULL, kind TEXT NOT NULL, revision INTEGER NOT NULL, created INTEGER NOT NULL, state TEXT NOT NULL CHECK(state IN ('preview','queued','sending','sent','failed','uncertain')), payload TEXT, attempts INTEGER NOT NULL DEFAULT 0, available INTEGER NOT NULL) STRICT`,
    'CREATE INDEX studio_mail_ready ON studio_mail(scope,state,available)',
    'CREATE INDEX studio_mail_owner ON studio_mail(key_hash)',
  ],
};
export const STUDIO_SUBMISSION_MIGRATION: SqliteMigration = {
  version: 20,
  name: 'studio_consultation_snapshots',
  statements: [
    'CREATE TABLE studio_submissions (enquiry_id TEXT PRIMARY KEY REFERENCES enquiries(id) ON DELETE CASCADE, scene TEXT NOT NULL CHECK(length(scene)<=2400000)) STRICT',
  ],
};
