// New migrations must not expand the historic dependency on Supabase Auth.
// Earlier 00001–00051 migrations are immutable history; review and adapt them
// using a separate hosted track instead of rewriting their checksums.
//
// Usage: node scripts/check-new-hosted-migrations.mjs [migrations-dir]
// (the directory argument exists for tests/unit/hosted-migration-guard.test.ts).
import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve(process.argv[2] ?? 'supabase/migrations');
// The runner (scripts/migrate.mjs) applies every .sql file, so the guard reads
// every .sql file too: a misnamed one would otherwise run unchecked (GAP-029).
const files = fs
  .readdirSync(dir)
  .filter((f) => f.endsWith('.sql'))
  .sort();
const numbered = /^\d{5}_.+\.sql$/;
const forbidden = [
  /\bauth\.users\b/i,
  /\bauth\.(?:uid|jwt)\s*\(/i,
  /\b(?:CREATE|ALTER|DROP)\s+(?:TABLE|FUNCTION|SCHEMA)\s+auth\./i,
];
// A SECURITY DEFINER function runs with its owner's rights and bypasses the
// caller's row-level security, so a new one needs a stated reason on the line
// before it or in the file: `-- hosted-guard: allow security-definer <reason>`.
const securityDefiner = /\bSECURITY\s+DEFINER\b/i;
const definerAllowed = /--\s*hosted-guard:\s*allow security-definer\s+\S/i;
// Files up to this number were reviewed before the SECURITY DEFINER rule
// existed (00047 hardens RLS with one); they are immutable history.
const LAST_REVIEWED_FOR_DEFINER = 66;
// Reviewed exceptions, by exact file name. 00054 names auth.users only to
// repoint foreign keys away from it (owner-approved 2026-11-25).
const reviewed = new Set(['00054_repoint_auth_users_foreign_keys.sql']);
let violations = 0;
for (const file of files) {
  if (!numbered.test(file)) {
    console.error(`Migration file is not named NNNNN_name.sql: ${file}`);
    violations++;
    continue;
  }
  const number = Number(file.slice(0, 5));
  const sql = fs.readFileSync(path.join(dir, file), 'utf8');
  if (number > 51 && !reviewed.has(file) && forbidden.some((pattern) => pattern.test(sql))) {
    console.error(`Unreviewed platform Auth reference in new migration: ${file}`);
    violations++;
  }
  if (
    number > LAST_REVIEWED_FOR_DEFINER &&
    securityDefiner.test(sql) &&
    !definerAllowed.test(sql)
  ) {
    console.error(
      `SECURITY DEFINER without a "-- hosted-guard: allow security-definer <reason>" note: ${file}`
    );
    violations++;
  }
}
if (violations) process.exitCode = 1;
else console.log('New migration platform-Auth dependency guard passed.');
