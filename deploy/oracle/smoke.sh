#!/usr/bin/env bash
# Staging smoke check (owner runs it on the host after each deploy). It only
# reads: it sends no email and changes no data. Each line prints PASS or FAIL;
# the exit code is the number of failures. Record the output in RECOVERY.md
# or the release notes, never with secrets.
#
#   bash deploy/oracle/smoke.sh
set -uo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
envfile="$ROOT/deploy/oracle/.env"
[[ -f "$envfile" ]] || { echo "Missing deployment env file" >&2; exit 1; }
set -a; . "$envfile"; set +a
compose=(docker compose --env-file "$envfile" -f "$ROOT/deploy/oracle/compose.yaml")
failures=0
check() { # check "name" command...
  local name="$1"; shift
  if "$@" >/dev/null 2>&1; then echo "PASS  $name"; else echo "FAIL  $name"; failures=$((failures + 1)); fi
}

# 1. Public HTTPS reaches the API (Caddy sends /api/*, /health and /ready to it).
check "HTTPS /api/v1/health answers 200" curl -fsS -m 10 "https://${SITE_DOMAIN}/api/v1/health"
# 2. Readiness: a live database round trip, from inside the API container.
check "API /ready (database round trip)" "${compose[@]}" exec -T api node -e \
  "fetch('http://127.0.0.1:4000/ready').then(r=>process.exit(r.ok?0:1),()=>process.exit(1))"
# 3. The worker has written its heartbeat in the last two minutes.
check "worker heartbeat under 120 s old" bash -c "test \"\$(${compose[*]} exec -T db psql -U talentsphere -d talentsphere -At -c \
  \"SELECT (now() - last_seen_at) < interval '120 seconds' FROM public.worker_health WHERE id = 1\")\" = t"
# 4. Every migration in the repository is applied.
expected="$(ls "$ROOT"/supabase/migrations/*.sql | wc -l)"
check "all $expected migrations applied" bash -c "test \"\$(${compose[*]} exec -T db psql -U talentsphere -d talentsphere -At -c \
  'SELECT COUNT(*) FROM public.schema_migrations')\" -ge $expected"
# 5. The virus scanner answers and detects the standard EICAR test string
#    (a harmless file every scanner flags; it never touches the upload path).
check "ClamAV answers ping" "${compose[@]}" exec -T clamav clamdscan --ping 1
# Built from two halves so this script itself is not flagged by scanners.
eicar='X5O!P%@AP[4\PZX54(P^)7CC)7}$EICAR-STANDARD-ANTIVIRUS'
eicar+='-TEST-FILE!$H+H*'
check "ClamAV flags the EICAR test file" bash -c \
  "printf '%s' '$eicar' | ${compose[*]} exec -T clamav clamdscan --no-summary - | grep -q FOUND"
# 6. Email configuration (sending a test is a separate, deliberate step).
if [[ "${EMAIL_PROVIDER:-none}" == brevo ]]; then
  check "Brevo key and sender set" test -n "${BREVO_API_KEY:-}" -a -n "${EMAIL_FROM:-}"
  echo "INFO  send a real test: ${compose[*]} exec worker node apps/worker/dist/email/send-test.js <your mailbox>"
else
  echo "INFO  EMAIL_PROVIDER is not brevo: verification emails are refused (503) by design"
fi
# 7. Backups: the newest encrypted dump is under 26 hours old.
latest="$(ls -1t "${BACKUP_DIR:-$ROOT/private-backups}"/talentsphere-*.dump.age 2>/dev/null | head -1)"
check "newest backup under 26 h old" bash -c "[[ -n '$latest' ]] && [[ \$(( \$(date +%s) - \$(stat -c %Y '$latest') )) -lt 93600 ]]"
# 8. Uploaded files are backed up too, unless they live in the object store (GAP-209).
if [[ "${FILE_STORAGE:-local}" != s3 ]]; then
  check "files archive beside the newest dump" bash -c \
    "ls '${BACKUP_DIR:-$ROOT/private-backups}'/talentsphere-files-*.tar.age >/dev/null"
fi

echo "$failures failure(s)"
exit "$failures"
