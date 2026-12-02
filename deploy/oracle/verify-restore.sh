#!/usr/bin/env bash
set -euo pipefail
[[ ($# -eq 1 || $# -eq 2) && -f "$1" ]] || {
  echo "Usage: bash deploy/oracle/verify-restore.sh BACKUP.dump[.age] [FILES.tar[.age]]" >&2; exit 2; }
# The optional second argument is the same night's files archive (GAP-209):
# every file row in the restored database must have its object in it.
# Encrypted backups (backup.sh) need the age identity, which is kept off the
# production host: run the drill where the key lives (ADR-025, GAP-101).
if [[ "$1" == *.age ]]; then
  : "${BACKUP_AGE_IDENTITY:?Set BACKUP_AGE_IDENTITY to the age private key file}"
  reader=(age -d -i "$BACKUP_AGE_IDENTITY" "$1")
else
  reader=(cat "$1")
fi
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
compose=(docker compose --env-file "$ROOT/deploy/oracle/.env" -f "$ROOT/deploy/oracle/compose.yaml")
database="ts_restore_$(date -u +%s)_$$"
cleanup() { "${compose[@]}" exec -T db dropdb --if-exists -U talentsphere "$database" >/dev/null || true; }
trap cleanup EXIT
"${compose[@]}" exec -T db createdb -U talentsphere "$database"
"${compose[@]}" exec -T db pg_restore --exit-on-error --no-owner --no-acl -U talentsphere -d "$database" < <("${reader[@]}")
"${compose[@]}" exec -T db psql -U talentsphere -d "$database" -At -v ON_ERROR_STOP=1 -c 'SELECT COUNT(*) FROM public.schema_migrations;' >/dev/null
if [[ $# -eq 2 ]]; then
  [[ -f "$2" ]] || { echo "Files archive not found: $2" >&2; exit 2; }
  if [[ "$2" == *.age ]]; then files_reader=(age -d -i "$BACKUP_AGE_IDENTITY" "$2"); else files_reader=(cat "$2"); fi
  listing="$(mktemp)"; keys="$(mktemp)"
  trap 'cleanup; rm -f "$listing" "$keys"' EXIT
  "${files_reader[@]}" | tar -tf - | sed -e 's|^\./||' | sort -u > "$listing"
  "${compose[@]}" exec -T db psql -U talentsphere -d "$database" -At -v ON_ERROR_STOP=1 \
    -c 'SELECT storage_key FROM public.files ORDER BY 1;' | sort -u > "$keys"
  missing="$(comm -23 "$keys" "$listing" | wc -l)"
  echo "File rows: $(wc -l < "$keys"); objects in archive: $(grep -vcE '(^$|/$)' "$listing" || true); rows without an object: $missing"
  [[ "$missing" -eq 0 ]] || { echo "Restore check failed: file rows without their uploaded file." >&2; exit 1; }
fi
echo "Isolated database restore succeeded. This is not a full disaster recovery rehearsal."
