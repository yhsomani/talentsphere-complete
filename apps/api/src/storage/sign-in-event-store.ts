import type pg from 'pg';

/**
 * Sign-in history (migration 00070, ADR-056, GAP-005): one entry for each
 * attempt whose password was judged, with the email and the network address as
 * keyed hashes only. No route returns it: operators read it when they look into
 * a takeover. A person's own entries are in their data export.
 */
export interface SignInEvent {
  id: string;
  occurredAt: string;
  outcome: 'succeeded' | 'failed';
  /** Absent when no account has the email. */
  userId?: string;
  emailHash: string;
  addressHash: string;
  requestId?: string;
}

export interface SignInEventStore {
  record(event: SignInEvent): Promise<void>;
  /** Newest first. */
  listByUser(userId: string): Promise<SignInEvent[]>;
  /** Also removes attempts on the email from before it had an account. */
  eraseUser(userId: string, emailHash: string): Promise<void>;
  /** Retention: removes entries older than `beforeIso`; returns how many. */
  purgeBefore(beforeIso: string): Promise<number>;
}

export class MemorySignInEventStore implements SignInEventStore {
  private events: SignInEvent[] = [];

  private keep(wanted: (event: SignInEvent) => boolean): number {
    const before = this.events.length;
    this.events = this.events.filter(wanted);
    return before - this.events.length;
  }

  async record(event: SignInEvent): Promise<void> {
    this.events.unshift({ ...event });
  }

  async listByUser(userId: string): Promise<SignInEvent[]> {
    return this.events.filter((e) => e.userId === userId);
  }

  async eraseUser(userId: string, emailHash: string): Promise<void> {
    this.keep((e) => e.userId !== userId && e.emailHash !== emailHash);
  }

  async purgeBefore(beforeIso: string): Promise<number> {
    return this.keep((e) => e.occurredAt >= beforeIso);
  }
}

interface Row {
  id: string;
  occurred_at: Date;
  outcome: SignInEvent['outcome'];
  user_id: string | null;
  email_hash: string;
  address_hash: string;
  request_id: string | null;
}

export class PgSignInEventStore implements SignInEventStore {
  constructor(private readonly pool: pg.Pool) {}

  async record(e: SignInEvent): Promise<void> {
    await this.pool.query(
      `INSERT INTO public.sign_in_events
         (id, occurred_at, outcome, user_id, email_hash, address_hash, request_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [
        e.id,
        e.occurredAt,
        e.outcome,
        e.userId ?? null,
        e.emailHash,
        e.addressHash,
        e.requestId ?? null,
      ]
    );
  }

  async listByUser(userId: string): Promise<SignInEvent[]> {
    const { rows } = await this.pool.query<Row>(
      'SELECT * FROM public.sign_in_events WHERE user_id = $1 ORDER BY occurred_at DESC, id',
      [userId]
    );
    return rows.map((r) => ({
      id: r.id,
      occurredAt: new Date(r.occurred_at).toISOString(),
      outcome: r.outcome,
      userId: r.user_id ?? undefined,
      emailHash: r.email_hash,
      addressHash: r.address_hash,
      requestId: r.request_id ?? undefined,
    }));
  }

  async eraseUser(userId: string, emailHash: string): Promise<void> {
    await this.pool.query(
      'DELETE FROM public.sign_in_events WHERE user_id = $1 OR email_hash = $2',
      [userId, emailHash]
    );
  }

  async purgeBefore(beforeIso: string): Promise<number> {
    const result = await this.pool.query(
      'DELETE FROM public.sign_in_events WHERE occurred_at < $1',
      [beforeIso]
    );
    return result.rowCount ?? 0;
  }
}
