/**
 * The record of an erasure that a database restore cannot undo (GAP-304). The
 * restore itself is tested in tests/pg/erasure-after-restore.test.ts.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { LocalDiskObjectStore } from '../../apps/api/src/file-storage/object-store.js';

const PASSWORD = 'Password123!Secure';
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ts-erasure-record-'));

class FlakyObjectStore extends LocalDiskObjectStore {
  failWrites = false;
  override async put(key: string, bytes: Buffer): Promise<void> {
    if (this.failWrites) throw new Error('object store unavailable');
    return super.put(key, bytes);
  }
}

describe('Record of an erased account (GAP-304)', () => {
  let app: FastifyInstance & { repeatRecordedErasures(): Promise<number> };
  const store = new FlakyObjectStore(dir);

  beforeAll(async () => {
    app = (await buildApp(
      { NODE_ENV: 'test', PORT: '0', LOG_LEVEL: 'fatal' },
      { objectStore: store }
    )) as typeof app;
  });
  afterAll(async () => {
    await app.close();
    fs.rmSync(dir, { recursive: true, force: true });
  });

  const register = async (email: string) => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email,
        password: PASSWORD,
        dateOfBirth: '1990-05-17',
        fullName: 'Record Person',
        role: 'candidate',
      },
    });
    expect(res.statusCode).toBe(201);
    return JSON.parse(res.body) as { token: string; user: { id: string } };
  };
  const erase = (token: string, payload?: object) =>
    app.inject({
      method: 'POST',
      url: '/api/v1/settings/erasure/execute',
      headers: { authorization: `Bearer ${token}` },
      ...(payload ? { payload } : {}),
    });
  const recordOf = (userId: string) => path.join(dir, 'erased-accounts', userId);

  it('holds the account id and the time, and nothing else about the person', async () => {
    const { token, user } = await register('record@example.com');
    expect((await erase(token, { currentPassword: PASSWORD })).statusCode).toBe(200);
    const record = JSON.parse(fs.readFileSync(recordOf(user.id), 'utf8'));
    expect(Object.keys(record)).toEqual(['erasedAt']);
    expect(Date.parse(record.erasedAt)).not.toBeNaN();
  });

  it('does not report an erasure as done before the record is written', async () => {
    const { token, user } = await register('unrecorded@example.com');
    store.failWrites = true;
    expect((await erase(token, { currentPassword: PASSWORD })).statusCode).toBeGreaterThanOrEqual(
      500
    );
    expect(fs.existsSync(recordOf(user.id))).toBe(false);
    store.failWrites = false;
    expect((await erase(token)).statusCode).toBe(200);
    expect(fs.existsSync(recordOf(user.id))).toBe(true);
  });

  it('erases an account again that has a record, once, and leaves the others alone', async () => {
    const back = await register('back@example.com');
    const other = await register('other@example.com');
    fs.mkdirSync(path.join(dir, 'erased-accounts'), { recursive: true });
    fs.writeFileSync(recordOf(back.user.id), JSON.stringify({ erasedAt: '2026-12-01T00:00:00Z' }));
    // A record of an account that this database never had.
    fs.writeFileSync(recordOf('00000000-0000-4000-a000-00000000dead'), '{}');

    expect(await app.repeatRecordedErasures()).toBe(1);
    expect(await app.repeatRecordedErasures()).toBe(0);
    const me = async (token: string) =>
      (
        await app.inject({
          method: 'GET',
          url: '/api/v1/profile/me',
          headers: { authorization: `Bearer ${token}` },
        })
      ).statusCode;
    expect(await me(back.token)).toBe(401);
    expect(await me(other.token)).toBe(200);
  });
});
