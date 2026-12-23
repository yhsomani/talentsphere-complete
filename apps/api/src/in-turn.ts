/**
 * Runs the work of one key (such as a user id) in turn, for a handler that
 * reads a record, awaits the store and writes the whole record back: without
 * this, two requests could read the same state and the later write would undo
 * the earlier one. In this process only, which is enough while one API process
 * owns the database.
 */
export function createTurns(): <R>(key: string, work: () => Promise<R>) => Promise<R> {
  const tails = new Map<string, Promise<unknown>>();
  return async (key, work) => {
    const previous = tails.get(key) ?? Promise.resolve();
    const run = previous.then(work);
    const tail = run.catch(() => undefined);
    tails.set(key, tail);
    try {
      return await run;
    } finally {
      if (tails.get(key) === tail) tails.delete(key);
    }
  };
}
