/**
 * GAP-225: a stopping worker waits long enough to finish the email it is
 * sending, and Docker waits longer still, so a deploy never cuts a send and
 * delivers it twice (Brevo has no idempotency key).
 */
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import {
  DEFAULT_HANDLER_TIMEOUT_MS,
  WORKER_STOP_DEADLINE_MS,
} from '../../apps/worker/src/claim.js';

const variants = ['deploy/oracle/compose.yaml', 'deploy/coolify/compose.yaml'];

/** The text of the worker service block (two-space indent) in a compose file. */
function workerBlock(source: string): string {
  const start = source.indexOf('\n  worker:\n');
  expect(start, 'worker service').toBeGreaterThan(-1);
  const rest = source.slice(start + 1);
  const next = rest.slice(1).search(/\n {2}[a-z_-]+:\n|\n[a-z_-]+:/);
  return next === -1 ? rest : rest.slice(0, next + 1);
}

describe('worker shutdown outlasts one job (GAP-225)', () => {
  it('waits longer than the handler timeout before exiting', () => {
    expect(WORKER_STOP_DEADLINE_MS).toBeGreaterThan(DEFAULT_HANDLER_TIMEOUT_MS);
  });

  it.each(variants)('%s gives the worker a longer grace period than its deadline', (file) => {
    const match = /\n {4}stop_grace_period: (\d+)s\n/.exec(
      workerBlock(fs.readFileSync(file, 'utf8'))
    );
    expect(match, 'stop_grace_period on the worker').not.toBeNull();
    expect(Number(match![1]) * 1000).toBeGreaterThan(WORKER_STOP_DEADLINE_MS);
  });
});
