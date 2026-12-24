/**
 * Erasure and stored files (GAP-230). The file row used to be deleted first and
 * the stored object second, with a failed object delete only logged. The key
 * was gone with the row, so nothing could retry and a private upload could
 * outlive the person's erasure. Now an object that cannot be deleted keeps its
 * row, the erasure reports a failure, and the next call resumes and finishes.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { LocalDiskObjectStore } from '../../apps/api/src/file-storage/object-store.js';
import type { MalwareScanner } from '../../apps/api/src/file-storage/malware-scanner.js';

const PASSWORD = 'Password123!Secure';
const pdf = Buffer.from('%PDF-1.7\n% a private resume\n');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ts-erasure-files-'));

class FlakyObjectStore extends LocalDiskObjectStore {
  failDeletes = false;
  override async delete(key: string): Promise<void> {
    if (this.failDeletes) throw new Error('object store unavailable');
    return super.delete(key);
  }
}

const scanner: MalwareScanner = { name: 'fake', scan: async () => ({ clean: true }) };

/** Uploads only: the store also keeps the record that the account was erased (GAP-304). */
const filesOnDisk = (): string[] => {
  const found: string[] = [];
  const walk = (d: string) => {
    for (const entry of fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }) : []) {
      const full = path.join(d, entry.name);
      if (entry.isDirectory()) walk(full);
      else found.push(full);
    }
  };
  walk(path.join(dir, 'files'));
  return found;
};

describe('Account erasure keeps a file until its stored object is deleted (GAP-230)', () => {
  let app: FastifyInstance;
  let store: FlakyObjectStore;
  let token: string;

  beforeAll(async () => {
    store = new FlakyObjectStore(dir);
    app = await buildApp(
      {
        NODE_ENV: 'test',
        PORT: '0',
        DATABASE_URL: 'postgresql://x@localhost/x',
        LOG_LEVEL: 'error',
      },
      { objectStore: store, malwareScanner: scanner }
    );
    await app.ready();
    const reg = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'erasure.files@example.com',
        password: PASSWORD,
        dateOfBirth: '1990-05-17',
        fullName: 'Erasure Files',
        role: 'candidate',
      },
    });
    expect(reg.statusCode).toBe(201);
    token = JSON.parse(reg.body).token;
  });

  afterAll(async () => {
    await app.close();
    fs.rmSync(dir, { recursive: true, force: true });
  });

  const execute = (currentPassword?: string) =>
    app.inject({
      method: 'POST',
      url: '/api/v1/settings/erasure/execute',
      headers: { authorization: `Bearer ${token}` },
      ...(currentPassword ? { payload: { currentPassword } } : {}),
    });

  it('fails the erasure when an object cannot be deleted, then removes it on the resumed run', async () => {
    const uploaded = await app.inject({
      method: 'POST',
      url: '/api/v1/files?purpose=resume&name=cv.pdf',
      headers: { authorization: `Bearer ${token}`, 'content-type': 'application/pdf' },
      payload: pdf,
    });
    expect(uploaded.statusCode).toBe(201);
    expect(filesOnDisk()).toHaveLength(1);

    // The object store is down when the person erases their account.
    store.failDeletes = true;
    const interrupted = await execute(PASSWORD);
    expect(interrupted.statusCode).toBeGreaterThanOrEqual(500);
    expect(filesOnDisk()).toHaveLength(1);

    // It comes back. The same person's token resumes (no password: the
    // interrupted run already destroyed the credential) and the object goes.
    store.failDeletes = false;
    const resumed = await execute();
    expect(resumed.statusCode).toBe(200);
    expect(filesOnDisk()).toHaveLength(0);
  });
});
