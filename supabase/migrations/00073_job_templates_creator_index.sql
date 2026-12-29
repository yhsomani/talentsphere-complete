-- ============================================================================
-- Migration: 00073_job_templates_creator_index.sql
-- Description: Owner-approved 2026-12-29 (GitHub issue #48): job templates are
--              now written by the product, so created_by needs the index that
--              ADR-056 asks of every foreign key on a table in use (GAP-028).
--              No data changes.
--
-- The migration runner applies a file in one transaction, so the index is not
-- built CONCURRENTLY: writes to job_templates wait until the file is done. The
-- table is empty before this release. Code from before it works with the index.
-- Roll back with: DROP INDEX public.idx_job_templates_created_by;
-- ============================================================================

CREATE INDEX IF NOT EXISTS idx_job_templates_created_by
  ON public.job_templates (created_by);
