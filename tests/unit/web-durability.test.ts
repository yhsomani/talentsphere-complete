import { afterEach, describe, expect, it, vi } from 'vitest';
import { EPHEMERAL_RESPONSE_EVENT, reportDurability } from '../../apps/web/src/lib/durability.js';

// GAP-060: the web app reads the API's durability label on every response.
afterEach(() => vi.unstubAllGlobals());

const listen = () => {
  const target = new EventTarget();
  vi.stubGlobal('window', target);
  const seen: string[] = [];
  target.addEventListener(EPHEMERAL_RESPONSE_EVENT, (e) =>
    seen.push((e as CustomEvent<{ pathname: string }>).detail.pathname)
  );
  return seen;
};

describe('reportDurability (GAP-060)', () => {
  it('announces a successful ephemeral response with the page it came from', () => {
    const seen = listen();
    const res = new Response('{}', { headers: { 'x-talentsphere-durability': 'ephemeral' } });
    reportDurability(res, '/resumes');
    expect(seen).toEqual(['/resumes']);
  });

  it('stays silent for durable responses and for errors', () => {
    const seen = listen();
    reportDurability(new Response('{}'), '/jobs');
    reportDurability(
      new Response('{}', { status: 500, headers: { 'x-talentsphere-durability': 'ephemeral' } }),
      '/jobs'
    );
    expect(seen).toEqual([]);
  });
});
