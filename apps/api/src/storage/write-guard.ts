import { concurrentModification } from './core-store.js';

/**
 * One write at a time per record for the write-through stores (GAP-212).
 *
 * Résumés, skill freshness and the portfolio write SQL first and then update
 * an in-process Map. Two overlapping writes to one record could interleave
 * (SQL A, SQL B, Map B, Map A) and leave the Map and SQL holding different
 * versions until the next restart. This mirrors the in-flight check in
 * `persist()` in server.ts: the later write is refused with the same 409
 * `concurrent_modification` error instead of being merged.
 *
 * Put the read of the record inside `write`, so what is derived from it is
 * what the Map held when the guard was taken.
 */
export class RecordWriteGuard {
  private readonly inFlight = new Set<string>();

  isBusy(key: string): boolean {
    return this.inFlight.has(key);
  }

  /** Runs `write`, or throws 409 when another write to `key` is in flight. */
  async run<T>(key: string, write: () => Promise<T>): Promise<T> {
    if (this.inFlight.has(key)) throw concurrentModification();
    this.inFlight.add(key);
    try {
      return await write();
    } finally {
      this.inFlight.delete(key);
    }
  }
}
