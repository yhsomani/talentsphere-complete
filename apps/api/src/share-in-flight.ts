/**
 * Request coalescing: calls made while one is still running get its result, so
 * a burst of identical reads costs one. Nothing is cached: the next call after
 * it settles, or fails, reads again. Only for reads that are the same for
 * everyone; the callers share one result object, so they must not change it.
 */
export function shareInFlight<T>(read: () => Promise<T>): () => Promise<T> {
  let running: Promise<T> | null = null;
  return () =>
    (running ??= read().finally(() => {
      running = null;
    }));
}
