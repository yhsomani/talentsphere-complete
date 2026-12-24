/**
 * GAP-304: an account erased after the last backup came back when that backup
 * was restored, and nobody was told. The restore here is a real copy of the
 * database taken before the erasure; file storage is not part of it.
 *
 * Requires TEST_DATABASE_URL. Run: pnpm test:pg.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { FastifyInstance } from 'fastify';
import pg from 'pg';
import { buildApp } from '../../apps/api/src/server.js';
import { LocalDiskObjectStore } from '../../apps/api/src/file-storage/object-store.js';
import { dropTestDatabase } from './test-db.js';

const baseUrl = process.env.TEST_DATABASE_URL;
if (!baseUrl) throw new Error('TEST_DATABASE_URL is required for the pg suite');

const suffix = crypto.randomBytes(4).toString('hex');
const live = `ts_live_${suffix}`;
const backup = `ts_backup_${suffix}`;
const withDb = (name: string) => {
  const target = new URL(baseUrl);
  target.pathname = `/${name}`;
  return target.toString();
};
const PASSWORD = 'restore-pg-password-1';
const files = fs.mkdtempSync(path.join(os.tmpdir(), 'ts-restore-files-'));

describe('A restored backup does not bring erased accounts back (GAP-304)', () => {
  const logs: string[] = [];
  let app: FastifyInstance | undefined;

  // NODE_ENV=development runs the start-up work that NODE_ENV=test leaves out.
  const boot = async (database: string) => {
    app = await buildApp(
      {
        NODE_ENV: 'development',
        STORAGE: 'pg',
        DATABASE_URL: withDb(database),
        LOG_LEVEL: 'warn',
      } as never,
      {
        objectStore: new LocalDiskObjectStore(files),
        logStream: { write: (line: string) => void logs.push(line) },
      }
    );
    await app.ready();
  };
  const stop = async () => {
    await app?.close();
    app = undefined;
  };
  const admin = async <T>(run: (client: pg.Client) => Promise<T>, database = 'postgres') => {
    const client = new pg.Client({ connectionString: withDb(database) });
    await client.connect();
    try {
      return await run(client);
    } finally {
      await client.end();
    }
  };
  const post = async (url: string, payload: object, token?: string) => {
    const res = await app!.inject({
      method: 'POST',
      url: `/api/v1${url}`,
      headers: token ? { authorization: `Bearer ${token}` } : {},
      payload,
    });
    return { status: res.statusCode, body: JSON.parse(res.body) };
  };
  const emailOf = (who: string) => `${who}@restore.example`;
  const signIn = (who: string) => post('/auth/login', { email: emailOf(who), password: PASSWORD });

  beforeAll(async () => {
    await admin((c) => c.query(`CREATE DATABASE ${live}`));
    execFileSync('node', ['scripts/migrate.mjs'], {
      env: { ...process.env, DATABASE_URL: withDb(live) },
      stdio: 'pipe',
    });
  }, 120_000);
  afterAll(async () => {
    await stop();
    for (const name of [live, backup]) await dropTestDatabase(withDb('postgres'), name);
    fs.rmSync(files, { recursive: true, force: true });
  });

  it('erases the account again before the API takes traffic, and says so', async () => {
    await boot(live);
    const ids: Record<string, string> = {};
    for (const who of ['leaver', 'stayer']) {
      const res = await post('/auth/register', {
        email: emailOf(who),
        password: PASSWORD,
        dateOfBirth: '1990-05-17',
        fullName: `Person ${who}`,
        role: 'candidate',
      });
      expect(res.status).toBe(201);
      ids[who] = res.body.user.id;
    }
    await stop();

    // pg closes its sockets a moment after the pool reports that it ended.
    await admin(async (c) => {
      await expect
        .poll(
          async () =>
            (
              await c.query('SELECT count(*)::int AS n FROM pg_stat_activity WHERE datname = $1', [
                live,
              ])
            ).rows[0].n,
          { timeout: 10_000 }
        )
        .toBe(0);
      await c.query(`CREATE DATABASE ${backup} TEMPLATE ${live}`);
    });

    await boot(live);
    const token = (await signIn('leaver')).body.token;
    expect(
      (await post('/settings/erasure/execute', { currentPassword: PASSWORD }, token)).status
    ).toBe(200);
    await stop();

    logs.length = 0;
    await boot(backup);
    expect((await signIn('leaver')).status).toBe(401);
    expect((await signIn('stayer')).status).toBe(200);
    const warning = logs.find((line) => line.includes('erased again after a restore'));
    expect(JSON.parse(warning!)).toMatchObject({ count: 1 });
    await stop();

    await admin(async (c) => {
      const user = await c.query('SELECT email, status FROM public.users WHERE id = $1', [
        ids.leaver,
      ]);
      expect(user.rows[0].status).toBe('deactivated');
      expect(user.rows[0].email).not.toBe(emailOf('leaver'));
      const profile = await c.query('SELECT full_name FROM public.profiles WHERE user_id = $1', [
        ids.leaver,
      ]);
      expect(profile.rows[0].full_name).not.toContain('leaver');
      const request = await c.query(
        'SELECT status FROM public.data_erasure_requests WHERE user_id = $1',
        [ids.leaver]
      );
      expect(request.rows).toEqual([{ status: 'completed' }]);
    }, backup);

    // The next start finds nothing left to do.
    logs.length = 0;
    await boot(backup);
    expect(logs.some((line) => line.includes('erased again after a restore'))).toBe(false);
  }, 60_000);
});
