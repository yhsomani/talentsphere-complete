/**
 * A statement that never ends used to hold its connection, and every request
 * that waits for it, without limit. Both pools now set a time limit on each new
 * connection; the server enforces it.
 */
import { afterAll, describe, expect, it } from 'vitest';
import pg from 'pg';
import { createStorage } from '../../apps/api/src/storage/index.js';
import { limitStatementTime } from '../../packages/domain/src/index.js';

const databaseUrl = process.env.TEST_DATABASE_URL;
if (!databaseUrl) {
  throw new Error('TEST_DATABASE_URL is required for the statement timeout tests.');
}

describe('statement time limit (pg)', () => {
  const storage = createStorage({ NODE_ENV: 'test', STORAGE: 'pg', DATABASE_URL: databaseUrl });
  // The pool is private; the setting is only visible on its own connections.
  const apiPool = (storage as unknown as { pool: pg.Pool }).pool;
  const pool = new pg.Pool({ connectionString: databaseUrl, onConnect: limitStatementTime });

  afterAll(async () => {
    await storage.close();
    await pool.end();
  });

  it('is set on every connection of the API', async () => {
    const clients = await Promise.all([apiPool.connect(), apiPool.connect()]);
    try {
      for (const client of clients) {
        expect((await client.query('SHOW statement_timeout')).rows).toEqual([
          { statement_timeout: '30s' },
        ]);
      }
    } finally {
      clients.forEach((client) => client.release());
    }
  });

  it('ends a statement and leaves the connection usable', async () => {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query('SET LOCAL statement_timeout = 50');
      await expect(client.query('SELECT pg_sleep(5)')).rejects.toMatchObject({ code: '57014' });
      await client.query('ROLLBACK');
      expect((await client.query('SHOW statement_timeout')).rows).toEqual([
        { statement_timeout: '30s' },
      ]);
    } finally {
      client.release();
    }
  });
});
