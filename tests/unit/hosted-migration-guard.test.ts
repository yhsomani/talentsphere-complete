import { describe, expect, it } from 'vitest';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// GAP-029: the hosted-migration guard reads every .sql file the runner applies,
// and a new SECURITY DEFINER function needs a stated reason.
const guard = path.resolve('scripts/check-new-hosted-migrations.mjs');
const run = (files: Record<string, string>) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ts-guard-'));
  for (const [name, sql] of Object.entries(files)) fs.writeFileSync(path.join(dir, name), sql);
  const result = spawnSync(process.execPath, [guard, dir], { encoding: 'utf8' });
  fs.rmSync(dir, { recursive: true, force: true });
  return { status: result.status, stderr: result.stderr };
};
const definer =
  'CREATE FUNCTION public.f() RETURNS int LANGUAGE sql SECURITY DEFINER AS $$ SELECT 1 $$;';

describe('hosted migration guard (GAP-029)', () => {
  it('passes the repository migrations', () => {
    const result = spawnSync(process.execPath, [guard], { encoding: 'utf8' });
    expect(result.stderr).toBe('');
    expect(result.status).toBe(0);
  });

  it('refuses a .sql file the numbered filter used to skip', () => {
    const result = run({ '00067-x.sql': 'SELECT 1;' });
    expect(result.status).toBe(1);
    expect(result.stderr).toContain('00067-x.sql');
  });

  it('refuses a new SECURITY DEFINER function without a reason', () => {
    const result = run({ '00067_definer.sql': definer });
    expect(result.status).toBe(1);
    expect(result.stderr).toContain('SECURITY DEFINER');
  });

  it('accepts a new SECURITY DEFINER function with a stated reason', () => {
    const result = run({
      '00067_definer.sql': `-- hosted-guard: allow security-definer reads one row for the session check\n${definer}`,
    });
    expect(result.status).toBe(0);
  });

  it('keeps grandfathered files and the platform Auth rule', () => {
    expect(run({ '00047_old.sql': definer }).status).toBe(0);
    expect(run({ '00067_auth.sql': 'SELECT * FROM auth.users;' }).status).toBe(1);
  });
});
