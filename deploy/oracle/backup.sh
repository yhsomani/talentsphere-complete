#!/usr/bin/env bash
# Nightly PostgreSQL backup (ADR-025, GAP-101): dump, encrypt, copy off-host,
# then report success to a dead-man's-switch check. Scheduled by
# deploy/oracle/systemd/talentsphere-backup.timer.
#
# Settings (deploy/oracle/.env):
#   BACKUP_AGE_RECIPIENT   age public key (age1...). Required: no plaintext
#                          dump is ever kept. The private key stays off this host.
#   BACKUP_S3_URI          s3://bucket/prefix in the ADR-020 object store.
#                          Required unless BACKUP_LOCAL_ONLY=1 (drills only).
#   BACKUP_S3_ENDPOINT     S3-compatible endpoint URL (Oracle Object Storage).
#   BACKUP_HEALTHCHECK_URL healthchecks.io ping URL (ADR-030); alerts when a
#                          night is missed or this script fails.
# Retention (14 daily, 8 weekly) is a lifecycle rule on the bucket's daily/
# and weekly/ prefixes, so this host holds no delete permission.
set -euo pipefail
umask 077
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
envfile="$ROOT/deploy/oracle/.env"
compose="$ROOT/deploy/oracle/compose.yaml"
[[ -f "$envfile" ]] || { echo "Missing deployment env file" >&2; exit 1; }
set -a; . "$envfile"; set +a

hc_ping() { [[ -n "${BACKUP_HEALTHCHECK_URL:-}" ]] && curl -fsS -m 10 --retry 3 "$BACKUP_HEALTHCHECK_URL$1" >/dev/null || true; }
trap 'hc_ping /fail' ERR

: "${BACKUP_AGE_RECIPIENT:?Set BACKUP_AGE_RECIPIENT (age public key); plaintext backups are not kept}"
command -v age >/dev/null || { echo "Install age (https://age-encryption.org) on this host" >&2; exit 1; }
if [[ "${BACKUP_LOCAL_ONLY:-0}" != 1 ]]; then
  : "${BACKUP_S3_URI:?Set BACKUP_S3_URI (or BACKUP_LOCAL_ONLY=1 for a drill)}"
  command -v aws >/dev/null || { echo "Install the AWS CLI (S3-compatible upload)" >&2; exit 1; }
fi
hc_ping /start

outdir="${BACKUP_DIR:-$ROOT/private-backups}"
mkdir -p "$outdir"
stamp="$(date -u +%Y%m%dT%H%M%SZ)"
out="$outdir/talentsphere-$stamp.dump.age"
trap 'rm -f "$out.partial"' EXIT
# The dump streams straight into age: no plaintext copy touches the disk.
docker compose --env-file "$envfile" -f "$compose" exec -T db \
  pg_dump -U talentsphere -d talentsphere -Fc | age -r "$BACKUP_AGE_RECIPIENT" > "$out.partial"
test -s "$out.partial"
mv "$out.partial" "$out"
trap - EXIT

if [[ "${BACKUP_LOCAL_ONLY:-0}" != 1 ]]; then
  endpoint=(); [[ -n "${BACKUP_S3_ENDPOINT:-}" ]] && endpoint=(--endpoint-url "$BACKUP_S3_ENDPOINT")
  aws s3 cp "${endpoint[@]}" --only-show-errors "$out" "${BACKUP_S3_URI%/}/daily/$(basename "$out")"
  # Sundays (UTC) also go to weekly/, kept 8 weeks by the bucket rule.
  if [[ "$(date -u +%u)" == 7 ]]; then
    aws s3 cp "${endpoint[@]}" --only-show-errors "$out" "${BACKUP_S3_URI%/}/weekly/$(basename "$out")"
  fi
  # The off-host copy is the backup; keep only the last 3 local files.
  ls -1t "$outdir"/talentsphere-*.dump.age | tail -n +4 | xargs -r rm -f
fi

echo "Encrypted backup: $out"
hc_ping ""
