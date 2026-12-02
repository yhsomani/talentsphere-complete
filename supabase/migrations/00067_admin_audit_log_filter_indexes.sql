-- Filter indexes for the admin audit view (GAP-210, council round 2 review GF-C-02).
-- The only index so far, (created_at DESC, id DESC) from 00050, serves the
-- unfiltered newest-first view. Every pipeline move now writes a row (ADR-038),
-- so a filter by actor or by event scanned a growing table. Additive: indexes
-- only, no data is read or changed, and re-running is safe.
CREATE INDEX IF NOT EXISTS idx_admin_audit_logs_actor_created ON public.admin_audit_logs (actor_id, created_at DESC, id DESC);
CREATE INDEX IF NOT EXISTS idx_admin_audit_logs_event_created ON public.admin_audit_logs (event_name, created_at DESC, id DESC);
