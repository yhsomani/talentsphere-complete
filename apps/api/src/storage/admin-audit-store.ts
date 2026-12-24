import type pg from 'pg';
import type { AdminAuditLog } from '@talentsphere/domain';

export interface AdminAuditQuery {
  actorId?: string;
  eventName?: string;
  targetId?: string;
  limit: number;
}

/**
 * True for a status that an administrator set directly, with no report of its
 * own. The newest one of an account is what the account goes back to when a
 * later decision is reversed (GAP-296), so it outlives its retention time.
 */
const setsStatusDirectly = (log: AdminAuditLog) =>
  log.eventName === 'USER_STATUS_UPDATED' && !log.metadata.reportId;

/** Trail of administrator actions, newest first on read. Only retention deletes from it. */
export interface AdminAuditStore {
  append(log: AdminAuditLog): Promise<void>;
  /** Retention (BR-278): removes entries older than `beforeIso`; returns how many. */
  purgeBefore(beforeIso: string): Promise<number>;
  list(query: AdminAuditQuery): Promise<AdminAuditLog[]>;
}

export class MemoryAdminAuditStore implements AdminAuditStore {
  private logs: AdminAuditLog[] = [];

  async append(log: AdminAuditLog): Promise<void> {
    this.logs.unshift(log);
  }

  async purgeBefore(beforeIso: string): Promise<number> {
    const before = this.logs.length;
    const seen = new Set<string | undefined>();
    // Newest first, so the first direct status entry of an account is its last one.
    this.logs = this.logs.filter((log) => {
      const inForce = setsStatusDirectly(log) && !seen.has(log.targetId);
      if (inForce) seen.add(log.targetId);
      return inForce || log.createdAt >= beforeIso;
    });
    return before - this.logs.length;
  }

  async list(query: AdminAuditQuery): Promise<AdminAuditLog[]> {
    return this.logs
      .filter((l) => !query.actorId || l.actorId === query.actorId)
      .filter((l) => !query.eventName || l.eventName === query.eventName)
      .filter((l) => !query.targetId || l.targetId === query.targetId)
      .slice(0, query.limit);
  }
}

interface AuditRow {
  id: string;
  event_name: string;
  actor_id: string;
  target_id: string | null;
  target_type: string | null;
  metadata: Record<string, unknown>;
  created_at: Date;
}

function toAuditLog(row: AuditRow): AdminAuditLog {
  return {
    id: row.id,
    eventName: row.event_name,
    actorId: row.actor_id,
    targetId: row.target_id ?? undefined,
    targetType: row.target_type ?? undefined,
    metadata: row.metadata,
    createdAt: new Date(row.created_at).toISOString(),
  };
}

/**
 * Inserts one audit row. Shared with the core store, so an admin change and
 * its audit row commit in one transaction (GAP-006).
 */
export async function insertAdminAuditLog(
  db: Pick<pg.PoolClient, 'query'>,
  log: AdminAuditLog
): Promise<void> {
  await db.query(
    `INSERT INTO public.admin_audit_logs
       (id, event_name, actor_id, target_id, target_type, metadata, created_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7)`,
    [
      log.id,
      log.eventName,
      log.actorId,
      log.targetId ?? null,
      log.targetType ?? null,
      JSON.stringify(log.metadata),
      log.createdAt,
    ]
  );
}

export class PgAdminAuditStore implements AdminAuditStore {
  constructor(private readonly pool: pg.Pool) {}

  async append(log: AdminAuditLog): Promise<void> {
    await insertAdminAuditLog(this.pool, log);
  }

  async purgeBefore(beforeIso: string): Promise<number> {
    const result = await this.pool.query(
      `DELETE FROM public.admin_audit_logs old
       WHERE old.created_at < $1
         AND (old.event_name <> 'USER_STATUS_UPDATED'
              OR old.metadata ? 'reportId'
              OR EXISTS (
                SELECT 1 FROM public.admin_audit_logs newer
                WHERE newer.event_name = 'USER_STATUS_UPDATED'
                  AND newer.target_id = old.target_id
                  AND NOT newer.metadata ? 'reportId'
                  AND (newer.created_at, newer.id) > (old.created_at, old.id)))`,
      [beforeIso]
    );
    return result.rowCount ?? 0;
  }

  async list(query: AdminAuditQuery): Promise<AdminAuditLog[]> {
    const result = await this.pool.query<AuditRow>(
      `SELECT * FROM public.admin_audit_logs
       WHERE ($1::text IS NULL OR actor_id = $1)
         AND ($2::text IS NULL OR event_name = $2)
         AND ($3::text IS NULL OR target_id = $3)
       ORDER BY created_at DESC, id DESC
       LIMIT $4`,
      [query.actorId ?? null, query.eventName ?? null, query.targetId ?? null, query.limit]
    );
    return result.rows.map(toAuditLog);
  }
}
