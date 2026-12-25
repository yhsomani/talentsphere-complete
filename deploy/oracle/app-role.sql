-- GAP-003: the API and worker connect as talentsphere_app, not as the
-- PostgreSQL superuser that owns the schema and runs migrations.
--
-- Run as the migration owner (POSTGRES_USER) with two psql variables:
--   psql -v app_password=... -v migrator=talentsphere -f app-role.sql
-- It is idempotent: the first boot of an empty volume runs it through
-- initdb/10-app-role.sh, and an existing database runs it once by hand
-- (deploy/oracle/README.md, "Database roles").
--
-- What the role cannot do: create, alter or drop schema objects, create
-- roles or databases, read server files or run programs (COPY ... PROGRAM),
-- or install extensions. What it keeps: BYPASSRLS. The migrations' policies
-- are written for Supabase's `authenticated` role; this API is the
-- authorization layer and reads every row (it hydrates whole tables at boot).
-- Forcing RLS would need an app-specific policy set first.
\set ON_ERROR_STOP on

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'talentsphere_app') THEN
    CREATE ROLE talentsphere_app LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION BYPASSRLS;
  END IF;
END
$$;

-- The policies in a dump name Supabase's two roles. The migration runner creates
-- them, but a restore onto a new host comes before any migration (GAP-379).
-- They cannot log in, and nothing here lets the app role act as them.
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'authenticated') THEN
    CREATE ROLE authenticated NOLOGIN;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'anon') THEN
    CREATE ROLE anon NOLOGIN;
  END IF;
END
$$;

ALTER ROLE talentsphere_app WITH LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION BYPASSRLS
  PASSWORD :'app_password';

GRANT CONNECT, TEMPORARY ON DATABASE :"DBNAME" TO talentsphere_app;
REVOKE CREATE ON SCHEMA public FROM PUBLIC;

-- The migration runner creates the auth shim schema; create it here too so
-- default privileges can be set before the first migration.
CREATE SCHEMA IF NOT EXISTS auth;

GRANT USAGE ON SCHEMA public, auth TO talentsphere_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public, auth TO talentsphere_app;
GRANT USAGE, SELECT, UPDATE ON ALL SEQUENCES IN SCHEMA public, auth TO talentsphere_app;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public, auth TO talentsphere_app;

-- Objects the migration owner creates later get the same grants.
ALTER DEFAULT PRIVILEGES FOR ROLE :"migrator" IN SCHEMA public, auth
  GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO talentsphere_app;
ALTER DEFAULT PRIVILEGES FOR ROLE :"migrator" IN SCHEMA public, auth
  GRANT USAGE, SELECT, UPDATE ON SEQUENCES TO talentsphere_app;
ALTER DEFAULT PRIVILEGES FOR ROLE :"migrator" IN SCHEMA public, auth
  GRANT EXECUTE ON FUNCTIONS TO talentsphere_app;
