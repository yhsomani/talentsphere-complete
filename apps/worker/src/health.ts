/**
 * The container health check of the worker (GAP-102): exit 0 when the worker
 * wrote its heartbeat in the last two minutes, 1 otherwise. The worker answers
 * no HTTP, so the heartbeat in worker_health is the only sign that it still
 * takes jobs; it stops when the loop hangs or the database is out of reach.
 */
import pg from 'pg';

const client = new pg.Client({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 5000,
  query_timeout: 5000,
});
try {
  await client.connect();
  const { rows } = await client.query(
    "SELECT 1 FROM public.worker_health WHERE id = 1 AND last_seen_at > now() - interval '2 minutes'"
  );
  process.exitCode = rows.length === 1 ? 0 : 1;
} catch {
  process.exitCode = 1;
} finally {
  await client.end().catch(() => undefined);
}
