import pg from 'pg';

/** Statements that store nothing by themselves. */
const STORES_NOTHING = /^\s*(SELECT|SET|SHOW|BEGIN|ROLLBACK)\b/i;

/**
 * Job rows are not part of the read model: the worker and the API read them
 * from the database, and whoever enqueues one handles the failure.
 */
const NOT_IN_READ_MODEL = /\bpublic\.background_jobs\b/;

/** PostgreSQL or a pooler in front of it reports that the outcome is unknown. */
const saysUnknown = (error: unknown) => {
  const code = (error as { code?: unknown } | null)?.code;
  return (
    error instanceof pg.DatabaseError &&
    typeof code === 'string' &&
    (code.startsWith('08') || code === '40003')
  );
};

type Callback = (error: Error | null | undefined, ...rest: unknown[]) => void;

/**
 * The client class of the API's pool. It handles a connection that dies while
 * a request uses it.
 *
 * pg-pool listens for errors only while a client is idle, and an 'error' event
 * without a listener ends the process, so one dropped connection in a
 * transaction stopped the API for everyone. The request that used the
 * connection still fails: pg rejects its query.
 *
 * One case needs more. When the connection dies while a COMMIT, or a write
 * outside a transaction, waits for its answer, nobody knows whether the row
 * was stored. The read model may then differ from the database, so
 * `onOutcomeUnknown` is called. An error that PostgreSQL itself reports is an
 * answer, that write was not stored, unless the error says that the connection
 * behind it was lost (class 08) or the completion is unknown (40003).
 */
export function watchedClient(
  onOutcomeUnknown: () => void
): new (config?: string | pg.ClientConfig) => pg.Client {
  return class WatchedClient extends pg.Client {
    private inTransaction = false;
    private readonly undecided = new Set<symbol>();

    constructor(config?: string | pg.ClientConfig) {
      super(config);
      this.on('error', (error: Error) => {
        // pg rejects the queries on the next tick, so this still sees them.
        if (this.undecided.size > 0) {
          this.undecided.clear();
          this.reportUnknown(error);
          return;
        }
        console.error(`[storage] postgres connection lost: ${error.message}`);
      });
    }

    private reportUnknown(error: Error): void {
      console.error(
        `[storage] postgres connection lost before a write was answered: ${error.message}`
      );
      onOutcomeUnknown();
    }

    // pg's overloads (text, config or submittable; promise or callback) all
    // pass through unchanged.
    override query(...args: any[]): any {
      const text = String(typeof args[0] === 'string' ? args[0] : (args[0]?.text ?? ''));
      const run = super.query as (...a: any[]) => any;
      if (/^\s*BEGIN\b/i.test(text)) this.inTransaction = true;
      const ends = /^\s*(COMMIT|ROLLBACK)\b/i.test(text);
      const decides =
        !STORES_NOTHING.test(text) &&
        (ends || (!this.inTransaction && !NOT_IN_READ_MODEL.test(text)));
      if (ends) this.inTransaction = false;
      if (!decides) return run.apply(this, args);

      const write = Symbol(text.slice(0, 20));
      const settled = (error?: unknown) => {
        this.undecided.delete(write);
        if (saysUnknown(error)) this.reportUnknown(error as Error);
      };
      this.undecided.add(write);
      const last = args.length - 1;
      if (typeof args[last] === 'function') {
        const callback = args[last] as Callback;
        args[last] = (...result: Parameters<Callback>) => {
          settled(result[0]);
          callback(...result);
        };
        return run.apply(this, args);
      }
      const answer = run.apply(this, args) as Promise<unknown>;
      answer.then(() => settled(), settled);
      return answer;
    }
  } as never;
}
