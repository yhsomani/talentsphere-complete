/**
 * Which failed statements mean "nobody knows whether it was stored". The real
 * lost connections are in tests/pg/lost-connection.test.ts.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import pg from 'pg';
import { watchedClient } from '../../apps/api/src/storage/watched-client.js';

const databaseError = (code: string) =>
  Object.assign(new pg.DatabaseError('refused', 7, 'error'), { code });

function open() {
  const unknown = vi.fn();
  vi.spyOn(console, 'error').mockImplementation(() => undefined);
  const client = new (watchedClient(unknown))();
  const answer = vi.spyOn(pg.Client.prototype, 'query') as unknown as ReturnType<typeof vi.fn>;
  return { client, answer, unknown };
}

describe('watchedClient', () => {
  afterEach(() => vi.restoreAllMocks());

  it.each([
    ['a connection error behind a pooler', '08P01', 1],
    ['an unknown completion', '40003', 1],
    ['a refused value', '22021', 0],
    ['a terminated backend', '57P01', 0],
  ])('%s (%s) on COMMIT: %d restart', async (_name, code, restarts) => {
    const { client, answer, unknown } = open();
    answer.mockResolvedValueOnce({});
    await client.query('BEGIN');
    answer.mockRejectedValueOnce(databaseError(code));
    await expect(client.query('COMMIT')).rejects.toThrow('refused');
    expect(unknown).toHaveBeenCalledTimes(restarts);
  });

  it.each([
    ['a write the read model mirrors', 'INSERT INTO public.career_goals (id) VALUES ($1)', 1],
    ['a job row', 'INSERT INTO public.background_jobs (kind) VALUES ($1)', 0],
    ['a read', 'SELECT * FROM public.career_goals WHERE id = $1', 0],
  ])('the connection drops during %s', async (_name, sql, restarts) => {
    const { client, answer, unknown } = open();
    answer.mockReturnValueOnce(new Promise(() => undefined));
    void client.query(sql, ['x']);
    client.emit('error', new Error('Connection terminated unexpectedly'));
    expect(unknown).toHaveBeenCalledTimes(restarts);
  });
});
