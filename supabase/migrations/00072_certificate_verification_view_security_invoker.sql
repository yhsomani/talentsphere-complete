-- TalentSphere — Migration 00072: certificate verification view RLS
-- The view was created in 00021 with PostgreSQL's default owner-rights
-- behavior. Migration 00069 narrows course visibility to published courses.
-- Invoker rights make queries through this view apply the caller's privileges
-- and the RLS policies of both underlying tables.
--
-- PostgreSQL 15+ is required for the security_invoker view option. The
-- repository's Oracle and Coolify Compose configurations use PostgreSQL 16.

DO $$
BEGIN
  IF current_setting('server_version_num')::integer < 150000 THEN
    RAISE EXCEPTION
      'Migration 00072 requires PostgreSQL 15+ for security_invoker views. On older PostgreSQL, revoke client-role access to the view or move it to an unexposed schema.';
  END IF;
END;
$$;

ALTER VIEW public.public_certificate_verifications
  SET (security_invoker = true);
