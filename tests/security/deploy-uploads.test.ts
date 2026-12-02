/**
 * GAP-054 (ADR-020): every deployed compose variant can accept uploads. The
 * API is told where clamd is, a clamav service exists with no published
 * port (internal network, plus egress for signature updates), and uploaded files live on a named volume (or S3) so they
 * outlive a container recreate. A deployed API with no scanner answers 503,
 * so a compose file without these lines ships a broken upload feature.
 */
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';

const variants = ['deploy/oracle/compose.yaml', 'deploy/coolify/compose.yaml'];

/** The text of one top-level service block (two-space indent) in a compose file. */
function service(source: string, name: string): string {
  const start = source.indexOf(`\n  ${name}:\n`);
  expect(start, `service ${name}`).toBeGreaterThan(-1);
  const rest = source.slice(start + 1);
  const next = rest.slice(1).search(/\n {2}[a-z_-]+:\n|\n[a-z_-]+:/);
  return next === -1 ? rest : rest.slice(0, next + 1);
}

describe.each(variants)('%s accepts scanned, persistent uploads', (file) => {
  const source = fs.readFileSync(file, 'utf8');

  it('points the API at the clamav service', () => {
    const api = service(source, 'api');
    expect(api).toMatch(/CLAMAV_HOST: clamav\n/);
    expect(api).toMatch(/clamav:\n\s+condition: service_started/);
  });

  it('runs clamd with no published port, on the internal and egress networks', () => {
    const clamav = service(source, 'clamav');
    expect(clamav).toMatch(/image: clamav\/clamav-debian:\d+\.\d+/);
    expect(clamav).toMatch(/networks: \[internal, egress\]/);
    expect(clamav).not.toMatch(/ports:/);
  });

  it('keeps files on a named volume unless S3 is configured', () => {
    const api = service(source, 'api');
    expect(api).toMatch(/FILE_STORAGE: \$\{FILE_STORAGE:-local\}/);
    expect(api).toMatch(/FILE_STORAGE_DIR: \/var\/lib\/talentsphere\/files/);
    expect(api).toMatch(/- files_data:\/var\/lib\/talentsphere\/files/);
    for (const key of [
      'S3_ENDPOINT',
      'S3_REGION',
      'S3_BUCKET',
      'S3_ACCESS_KEY_ID',
      'S3_SECRET_ACCESS_KEY',
    ]) {
      expect(api).toContain(`${key}: \${${key}:-}`);
    }
    expect(source).toMatch(/\nvolumes:\n(?: {2}\w+: \{\}\n)*? {2}files_data: \{\}/);
  });
});

it('the API image owns the upload folder, so a new volume is writable', () => {
  const dockerfile = fs.readFileSync('deploy/oracle/Dockerfile', 'utf8');
  expect(dockerfile).toMatch(/chown node:node \/var\/lib\/talentsphere\/files/);
  expect(dockerfile.indexOf('chown node:node')).toBeLessThan(dockerfile.indexOf('USER node'));
});
