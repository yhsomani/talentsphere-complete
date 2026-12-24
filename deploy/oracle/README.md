# Oracle Always Free staging — NOT evidence of a production release

This deployment is an **unverified starting configuration** for Oracle Ampere ARM64.
Public launch is blocked until [issues #44–#50](https://github.com/yhsomani/talentsphere-complete/issues) have appropriate acceptance evidence.

## Host preparation

1. Provision an ARM64 Ubuntu instance in your Oracle home region. Ensure sufficient free RAM/disk, and install supported Docker Engine + Compose plugin from official packages.
2. Configure Oracle VCN security rules and host firewall to accept **only 22/tcp from a trusted management IP, 80/tcp and 443/tcp from intended testers** (and 443/udp only if HTTP/3 is desired). Keep ports 4000 and 5432 private. Prefer SSH keys and disable password SSH.
3. Point SITE_DOMAIN's DNS A/AAAA record to the public IP; verify it resolves before requesting TLS.
4. From repository root, copy `deploy/oracle/.env.example` to `deploy/oracle/.env`. Set a real domain/email, three different strong random secrets (`POSTGRES_PASSWORD`, `APP_DB_PASSWORD`, `TOKEN_SECRET`), and restrictive file permissions (`chmod 600 deploy/oracle/.env`). Use URL-safe PostgreSQL password characters or percent-encode them in the DATABASE_URL.
5. Review configuration and migrations before deploying. Do NOT run migrations automatically as part of a public service restart.

## Initial deployment (run from repository root)

```sh
docker compose --env-file deploy/oracle/.env -f deploy/oracle/compose.yaml build
docker compose --env-file deploy/oracle/.env -f deploy/oracle/compose.yaml up -d db
set -a; . deploy/oracle/.env; set +a   # migrations run as the schema owner, not the app role
docker compose --env-file deploy/oracle/.env -f deploy/oracle/compose.yaml run --rm --no-deps \
  -e DATABASE_URL="postgresql://talentsphere:${POSTGRES_PASSWORD}@db:5432/talentsphere" api node scripts/migrate.mjs
docker compose --env-file deploy/oracle/.env -f deploy/oracle/compose.yaml up -d
docker compose --env-file deploy/oracle/.env -f deploy/oracle/compose.yaml ps
```

**Do not treat container startup as proof of readiness.** Verify HTTPS, auth, worker heartbeat, migrations, browser journeys, tenant isolation, resource use, and outbound mail (if enabled). Provision a non-public staging account and restrict testers; this compose file does not include an access-control gateway.

## Database roles (GAP-003)

The API and worker connect as `talentsphere_app`: it can read and write rows but cannot create, alter or drop schema objects, create roles, install extensions or run server programs. It keeps `BYPASSRLS` because the API is the authorization layer and the migrations' row-level policies are written for Supabase's `authenticated` role. `talentsphere` (POSTGRES_USER) owns the schema and is used only for migrations and maintenance.

On an **empty** data volume, `initdb/10-app-role.sh` creates the role on first boot from `APP_DB_PASSWORD`. On an **existing** database, run [`app-role.sql`](app-role.sql) once as the owner before switching the services over (it is idempotent and also re-grants on every existing table):

```sh
set -a; . deploy/oracle/.env; set +a
docker compose --env-file deploy/oracle/.env -f deploy/oracle/compose.yaml exec -T db \
  psql -U talentsphere -d talentsphere -v app_password="$APP_DB_PASSWORD" -v migrator=talentsphere -f /app-role.sql
docker compose --env-file deploy/oracle/.env -f deploy/oracle/compose.yaml up -d api worker
```

Tables created by later migrations get the grants automatically (default privileges for the owner).

## Coolify variant (`deploy/coolify/`)

`deploy/coolify/compose.yaml` runs the same images and Dockerfile under Coolify: no host ports and no Caddy TLS (Coolify's Traefik terminates TLS), `TRUST_PROXY` is 2 (Traefik, then Caddy), and its `Caddyfile` sends the same security headers. In Coolify choose the Docker Compose build pack with compose path `deploy/coolify/compose.yaml`, set the domain on the `web` service (port 80), and set the same secrets as `.env.example`. Run migrations with Coolify's command runner on the `api` service, overriding `DATABASE_URL` with the `talentsphere` owner URL as above. Everything else in this README applies.

## Important limitations

- Exactly **one API instance** is supported per DB. The API uses a PostgreSQL advisory lock and caches read state. Never `--scale api` or turn on multiple replicas.
- The database is intentionally private to the Compose network. Backups are not part of Compose: `backup.sh` with the systemd timer in `systemd/` makes encrypted off-host backups once the owner completes the setup in [RECOVERY.md](RECOVERY.md). Prove a full restore into an isolated database, including migration history and jobs, before accepting real user data.
- Email verification needs provider credentials, domain verification and real deliverability testing. `EMAIL_PROVIDER=none` fails closed.
- Billing is disabled: both compose files pin `BILLING_MODE: disabled`. Stripe billing exists in the API behind `BILLING_MODE=stripe` and refuses to boot half-configured, but enabling it is an owner decision with its own launch gates; do not enable simulated billing. Interview scoring and ephemeral modules remain release-gated.
- Uploads (ADR-039): every upload is scanned by the `clamav` service (`clamav/clamav-debian:1.4`, no published port, signatures on the `clamav_db` volume). Uploads answer 503 until clamd has loaded its signatures, which takes a few minutes after start; `docker compose exec clamav clamdscan --ping 1` exits 0 once it answers. Files are stored on the `files_data` volume (`FILE_STORAGE=local`, `/var/lib/talentsphere/files`) unless `FILE_STORAGE=s3` is set with all five `S3_*` values (a partial set is refused at boot). With `FILE_STORAGE=local`, `backup.sh` also archives `files_data` (GAP-209, see [RECOVERY.md](RECOVERY.md)); that backup and its restore passed on a local machine on 2026-12-24 and have not run on a host yet, and the Coolify variant relies on Coolify's own volume backups. On a local amd64 machine clamav used about 1.1 GB, and 2 GB while it reloaded its signatures; the compose file allows 4 GB. The image is published for arm64; its run on this host is still to be checked (GAP-216).
- Health checks: `db` (`pg_isready`), `api` (`GET /ready`), `worker` (its heartbeat is under two minutes old), `web` (Caddy's own admin address) and `clamav` (the check inside its image). Before the migrations have run, `api` and `worker` are unhealthy. Compose shows an unhealthy container and does not restart it. The API waits for clamav only to start, not to be ready.
- The API and worker images hold only the built code, its production dependencies, `scripts/` and the migrations; npm is not in them. `bash scripts/check-deploy-images.sh` builds, starts and scans the images (it needs Docker, not this host); `oracle-staging.yml` runs it. Pinned image digests, memory limits for the services other than clamav (GAP-102) and deployment rollback remain necessary prior to public launch.
- Environment variable interpolation may break with reserved URL characters in POSTGRES_PASSWORD; prefer cryptographically generated URL-safe secrets.
- This config has not been executed on an Oracle VM. Review storage, ARM64 image availability and free-tier limits for the selected tenancy.
