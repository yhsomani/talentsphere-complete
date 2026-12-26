import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Static migration regression checks only. CI's clean-database migration job
 * executes the SQL; these assertions do not prove live grants or RLS behavior.
 */
describe('certificate verification view RLS migration 00072', () => {
  const dir = path.resolve('supabase/migrations');
  const migration = fs.readFileSync(
    path.join(dir, '00072_certificate_verification_view_security_invoker.sql'),
    'utf8'
  );
  const originalView = fs.readFileSync(
    path.join(dir, '00021_certificate_verification_schema.sql'),
    'utf8'
  );
  const coursePolicy = fs.readFileSync(
    path.join(dir, '00069_identity_keys_and_company_jobs.sql'),
    'utf8'
  );

  it('targets the existing public certificate verification view', () => {
    expect(originalView).toMatch(
      /CREATE\s+OR\s+REPLACE\s+VIEW\s+public\.public_certificate_verifications/i
    );
    expect(migration).toMatch(
      /ALTER\s+VIEW\s+public\.public_certificate_verifications\s+SET\s*\(\s*security_invoker\s*=\s*true\s*\)/i
    );
  });

  it('preserves the published-course RLS boundary for callers of the view', () => {
    expect(coursePolicy).toMatch(
      /CREATE\s+POLICY\s+courses_select_policy\s+ON\s+public\.courses[\s\S]*?FOR\s+SELECT\s+USING\s*\(\s*status\s*=\s*'published'\s*\)/i
    );
    expect(migration).toMatch(/server_version_num[\s\S]*?150000/i);
  });

  it('does not widen grants or replace the existing view definition', () => {
    expect(migration).not.toMatch(/\bGRANT\b/i);
    expect(migration).not.toMatch(/\bCREATE\s+(?:OR\s+REPLACE\s+)?VIEW\b/i);
    expect(migration).not.toMatch(/\bDISABLE\s+ROW\s+LEVEL\s+SECURITY\b/i);
  });
});
