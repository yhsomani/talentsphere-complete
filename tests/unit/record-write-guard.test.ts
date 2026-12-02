import { describe, expect, it } from 'vitest';
import { RecordWriteGuard } from '../../apps/api/src/storage/write-guard.js';

// GAP-212: the write-through stores (résumés, skill freshness, portfolio) write
// SQL and then the in-process Map. Two overlapping writes to one record could
// interleave and leave the Map and SQL holding different versions.
const deferred = () => {
  let release!: () => void;
  const promise = new Promise<void>((resolve) => (release = resolve));
  return { promise, release };
};

describe('RecordWriteGuard', () => {
  it('returns what the write returns', async () => {
    const guard = new RecordWriteGuard();
    await expect(guard.run('a', async () => 42)).resolves.toBe(42);
  });

  it('refuses a second write to the same record while the first is in flight', async () => {
    const guard = new RecordWriteGuard();
    const gate = deferred();
    const first = guard.run('resume:1', () => gate.promise);
    await expect(guard.run('resume:1', async () => 'second')).rejects.toMatchObject({
      code: 'CONFLICT',
    });
    gate.release();
    await first;
  });

  it('lets writes to different records overlap', async () => {
    const guard = new RecordWriteGuard();
    const gate = deferred();
    const first = guard.run('resume:1', () => gate.promise);
    await expect(guard.run('resume:2', async () => 'ok')).resolves.toBe('ok');
    gate.release();
    await first;
  });

  it('releases the record after a write, so the next one runs', async () => {
    const guard = new RecordWriteGuard();
    await guard.run('a', async () => undefined);
    expect(guard.isBusy('a')).toBe(false);
    await expect(guard.run('a', async () => 'again')).resolves.toBe('again');
  });

  it('releases the record after a failed write', async () => {
    const guard = new RecordWriteGuard();
    await expect(
      guard.run('a', async () => {
        throw new Error('database down');
      })
    ).rejects.toThrow('database down');
    expect(guard.isBusy('a')).toBe(false);
    await expect(guard.run('a', async () => 'recovered')).resolves.toBe('recovered');
  });
});
