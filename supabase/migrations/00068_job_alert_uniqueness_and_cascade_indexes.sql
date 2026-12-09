-- One alert per saved search and job, plus the missing cascade index (GAP-028).
-- A job that is paused and published again matches the same saved search a
-- second time, and job_alerts had no guard, so the candidate got an alert for
-- every publish. Repeats are removed first (the earliest alert is kept, so a
-- read flag the candidate already set on it survives), then the pair is made
-- unique. Deleting a job cascades to job_alerts by job_id, which had no index
-- (the unique index below already serves saved_search_id deletes). Re-running
-- is safe: nothing is left to delete and both indexes use IF NOT EXISTS.
DELETE FROM public.job_alerts a
USING public.job_alerts b
WHERE a.saved_search_id = b.saved_search_id
  AND a.job_id = b.job_id
  AND (a.created_at, a.id) > (b.created_at, b.id);

CREATE UNIQUE INDEX IF NOT EXISTS uq_job_alerts_search_job ON public.job_alerts (saved_search_id, job_id);
CREATE INDEX IF NOT EXISTS idx_job_alerts_job_id ON public.job_alerts (job_id);
