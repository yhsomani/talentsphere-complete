#!/bin/sh
# First boot of an empty data volume only (docker-entrypoint-initdb.d).
# Creates the non-superuser role the API and worker use (GAP-003).
set -eu
: "${APP_DB_PASSWORD:?Set APP_DB_PASSWORD for the talentsphere_app role}"
psql --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" \
  -v app_password="$APP_DB_PASSWORD" -v migrator="$POSTGRES_USER" \
  -f /app-role.sql
