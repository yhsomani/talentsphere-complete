#!/usr/bin/env bash
# Nightly backup (ADR-025, GAP-101): dump PostgreSQL and, with local file
# storage, archive the uploaded files (GAP-209); encrypt both, copy them
# off-host, then report success to a dead-man's-switch check. Scheduled by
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
# With FILE_STORAGE=s3 the uploads already live in the object store; give that
# bucket versioning or replication (RECOVERY.md), they are not copied here.
# Retention (14 days daily, 28 days weekly) is a lifecycle rule on the bucket's daily/
# and weekly/ prefixes, so this host holds no delete permission.
# -E: a failure inside a function reports to the health check too.
set -Eeuo pipefail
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
partial=""
tar_log=""
trap 'rm -f "$partial" "$tar_log"' EXIT

# Copies one finished file off-host. The off-host copy is the backup; only the
# last 3 local files of each kind are kept.
copy_off_host() {
  local file="$1" kind="$2"
  [[ "${BACKUP_LOCAL_ONLY:-0}" != 1 ]] || return 0
  local endpoint=(); [[ -n "${BACKUP_S3_ENDPOINT:-}" ]] && endpoint=(--endpoint-url "$BACKUP_S3_ENDPOINT")
  aws s3 cp "${endpoint[@]}" --only-show-errors "$file" "${BACKUP_S3_URI%/}/daily/$(basename "$file")"
  # Sundays (UTC) also go to weekly/, kept 4 weeks by the bucket rule.
  if [[ "$(date -u +%u)" == 7 ]]; then
    aws s3 cp "${endpoint[@]}" --only-show-errors "$file" "${BACKUP_S3_URI%/}/weekly/$(basename "$file")"
  fi
  find "$outdir/" -maxdepth 1 -name "$kind" | sort -r | tail -n +4 | xargs -r rm -f
}

# The database goes off-host first, so that nothing that goes wrong with the
# uploaded files can cost the night its database copy (GAP-378).
out="$outdir/talentsphere-$stamp.dump.age"
partial="$out.partial"
# The dump streams straight into age: no plaintext copy touches the disk.
docker compose --env-file "$envfile" -f "$compose" exec -T db \
  pg_dump -U talentsphere -d talentsphere -Fc | age -r "$BACKUP_AGE_RECIPIENT" > "$partial"
test -s "$partial"
mv "$partial" "$out"
copy_off_host "$out" 'talentsphere-*.dump.age'
printf 'Encrypted backup: %s\n' "$out"

# tar ends with status 1 when somebody uploads or deletes a file while it reads
# the folder. That archive is good, but docker can end with 1 for a reason of
# its own, with the archive cut off. So the container reports tar's own status in
# a last line, and with status 1 every complaint of tar must be about such a file.
archive_files() {
  local status complaints finished=1
  docker compose --env-file "$envfile" -f "$compose" exec -T api sh -c \
    'LC_ALL=C tar -C /var/lib/talentsphere/files -cf - .; echo "tar ended with status $?" >&2' 2> "$tar_log" || finished=0
  cat "$tar_log" >&2
  [[ "$finished" == 1 ]] || return 1
  status="$(sed -n 's/^tar ended with status \([0-9]*\)$/\1/p' "$tar_log" | tail -n 1)"
  [[ "$status" != 0 ]] || return 0
  [[ "$status" == 1 ]] || return 1
  complaints="$(grep '^tar: ' "$tar_log" || true)"
  [[ -n "$complaints" ]] || return 1
  ! grep -qvE '^tar: .*: (file changed as we read it|File removed before we read it)$' <<< "$complaints"
}

# Uploaded files on the files_data volume (GAP-209), taken after the dump so
# every file row in it has its object; an object uploaded since is harmless. A
# file that somebody deletes between the two is missing from the archive.
if [[ "${FILE_STORAGE:-local}" != s3 ]]; then
  files_out="$outdir/talentsphere-files-$stamp.tar.age"
  partial="$files_out.partial"
  tar_log="$(mktemp)"
  archive_files | age -r "$BACKUP_AGE_RECIPIENT" > "$partial"
  test -s "$partial"
  mv "$partial" "$files_out"
  copy_off_host "$files_out" 'talentsphere-files-*.tar.age'
  printf 'Encrypted backup: %s\n' "$files_out"
fi

hc_ping ""
