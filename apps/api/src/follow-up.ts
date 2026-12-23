import type { FastifyBaseLogger } from 'fastify';

/**
 * Work that belongs to a change but runs after it is saved, such as closing
 * the draft of a submitted application. The change stands whatever happens
 * here, so a failure must not answer that the change failed: the work is tried
 * twice and then logged. Use it only for work that is safe to repeat.
 */
export async function runFollowUp(
  log: Pick<FastifyBaseLogger, 'error'>,
  followUp: string,
  work: () => Promise<void>
): Promise<void> {
  try {
    await work().catch(work);
  } catch (err) {
    log.error({ err, followUp }, 'the change is saved, but its follow-up failed');
  }
}
