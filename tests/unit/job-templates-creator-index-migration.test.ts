import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

describe('Migration 00073', () => {
  it('only indexes the job template creator foreign key', () => {
    const sql = readFileSync(
      path.join(process.cwd(), 'supabase/migrations/00073_job_templates_creator_index.sql'),
      'utf8'
    );
    const statements = sql.replace(/^--.*$/gm, '').trim();
    expect(statements).toMatch(
      /^CREATE INDEX IF NOT EXISTS idx_job_templates_created_by\s+ON public\.job_templates \(created_by\);$/
    );
  });
});
