#!/usr/bin/env bash
# Static checks of the deploy compose files and shell scripts. Single source for
# CI (ci.yml, every PR) and oracle-staging.yml (deploy/** changes), so the two
# cannot drift. Needs only bash, docker compose (no daemon) and jq.
#
# Every value below is synthetic: nothing here reads or needs a real secret.
# Set any of them in the environment to override the placeholder.
set -euo pipefail

: "${SITE_DOMAIN:=staging.example.test}"
: "${ACME_EMAIL:=ci@example.test}"
: "${POSTGRES_PASSWORD:=ci-synthetic-only-not-a-secret}"
: "${APP_DB_PASSWORD:=ci-synthetic-app-role-not-a-secret}"
: "${TOKEN_SECRET:=ci-synthetic-session-secret-at-least-32-chars}"
: "${DATABASE_URL:=postgresql://ci:synthetic@db.example.test:5432/postgres}"
export SITE_DOMAIN ACME_EMAIL POSTGRES_PASSWORD APP_DB_PASSWORD TOKEN_SECRET DATABASE_URL

cd "$(dirname "${BASH_SOURCE[0]}")/.."

all_files=(deploy/oracle/compose.yaml deploy/coolify/compose.yaml deploy/oracle/compose.supabase.yaml)
app_role_files=(deploy/oracle/compose.yaml deploy/coolify/compose.yaml)

for file in "${all_files[@]}"; do
  docker compose -f "$file" config --quiet
  # The database and the API are never published on the host.
  if docker compose -f "$file" config --format json | jq -e '(.services.db.ports // []) + (.services.api.ports // []) | length > 0' >/dev/null; then
    echo "$file: PostgreSQL and the API must not publish host ports" >&2
    exit 1
  fi
done

# GAP-003: the API and worker never log in as the schema owner.
for file in "${app_role_files[@]}"; do
  if docker compose -f "$file" config --format json | jq -e '[.services.api, .services.worker] | map(.environment.DATABASE_URL | startswith("postgresql://talentsphere_app:")) | all | not' >/dev/null; then
    echo "$file: api and worker must use the talentsphere_app role" >&2
    exit 1
  fi
done

# One `bash -n` per file: `bash -n a b c` parses only `a` and passes `b` and
# `c` to it as arguments, so a syntax error in them would go unnoticed.
for script in deploy/oracle/backup.sh deploy/oracle/verify-restore.sh deploy/oracle/initdb/10-app-role.sh; do
  bash -n "$script"
done

echo "Deploy compose files and scripts passed the static checks."
