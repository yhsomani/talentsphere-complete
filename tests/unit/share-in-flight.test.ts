import { describe, expect, it } from 'vitest';
import { shareInFlight } from '../../apps/api/src/share-in-flight.js';

describe('shareInFlight', () => {
  it('reads once for calls made together, and again for a later call', async () => {
    let reads = 0;
    const read = shareInFlight(async () => {
      reads += 1;
      await new Promise((resolve) => setTimeout(resolve, 5));
      return reads;
    });
    expect(await Promise.all(Array.from({ length: 100 }, read))).toEqual(Array(100).fill(1));
    expect(await read()).toBe(2);
  });

  it('tells every waiting caller about a failure and does not keep it', async () => {
    let fail = true;
    const read = shareInFlight(async () => {
      if (fail) throw new Error('down');
      return 'ok';
    });
    const both = await Promise.allSettled([read(), read()]);
    expect(both.map((r) => r.status)).toEqual(['rejected', 'rejected']);
    fail = false;
    expect(await read()).toBe('ok');
  });
});
