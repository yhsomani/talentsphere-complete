#!/usr/bin/env bash
# Builds the three deploy images and checks that they work and what they hold:
# migrations, API and worker run against an empty PostgreSQL, no development
# package is inside (GAP-316), and no known serious vulnerability with a fix is
# in our images (GAP-103). Needs a Docker daemon and network. It uses only
# containers it creates, and removes them.
set -euo pipefail

: "${DOCKERFILE:=deploy/oracle/Dockerfile}"
: "${BUILD_FLAGS:=}"
TRIVY=aquasec/trivy:0.77.0@sha256:6c905f47039ccead7e05e9c452b9a880e02d5a410d7eb6b70fa71fd9f7f54a36

cd "$(dirname "${BASH_SOURCE[0]}")/.."
run="ts-image-check-$$"
work="$(mktemp -d)"
cleanup() {
  docker rm -f "$run-db" "$run-api" "$run-worker" >/dev/null 2>&1 || true
  docker network rm "$run" >/dev/null 2>&1 || true
  docker volume rm "$run-trivy" >/dev/null 2>&1 || true
  rm -rf "$work"
}
trap cleanup EXIT

for target in api worker web; do
  # shellcheck disable=SC2086 # BUILD_FLAGS is a list of flags
  docker build $BUILD_FLAGS --quiet -f "$DOCKERFILE" --target "$target" -t "ts-check-$target" .
done

for target in api worker; do
  held="$(docker run --rm "ts-check-$target" sh -c 'ls /app/node_modules/.pnpm; ls /usr/local/bin /app')"
  if grep -E '^(typescript|vitest|@?playwright|prettier|vite|react)@|^(npm|tests|docs)$' <<<"$held"; then
    echo "The $target image holds development packages or files (above)." >&2
    exit 1
  fi
done

docker network create "$run" >/dev/null
docker run -d --name "$run-db" --network "$run" -e POSTGRES_PASSWORD=synthetic postgres:16-bookworm >/dev/null
db="postgresql://postgres:synthetic@$run-db:5432/postgres"
# Over TCP: the server that initdb starts first listens on its socket only.
for _ in $(seq 60); do
  docker exec "$run-db" pg_isready -q -h 127.0.0.1 -U postgres && break
  sleep 1
done
docker run --rm --network "$run" -e DATABASE_URL="$db" ts-check-api node scripts/migrate.mjs | tail -1
docker run --rm --network "$run" -e DATABASE_URL="$db" ts-check-api node scripts/release-preflight.mjs --mode=schema | tail -2

common=(--network "$run" -e STORAGE=pg -e DATABASE_URL="$db" -e APP_URL=https://staging.example.test
  -e EMAIL_PROVIDER=none)
docker run -d --name "$run-api" "${common[@]}" -e HOST=0.0.0.0 -e PORT=4000 -e TRUST_PROXY=1 \
  -e BILLING_MODE=disabled -e CORS_ALLOWED_ORIGINS=https://staging.example.test \
  -e TOKEN_SECRET="$(openssl rand -hex 32)" ts-check-api >/dev/null
docker run -d --name "$run-worker" "${common[@]}" ts-check-worker >/dev/null
ready="fetch('http://127.0.0.1:4000/ready').then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))"
for attempt in $(seq 30); do
  docker exec "$run-api" node -e "$ready" 2>/dev/null && break
  if [ "$attempt" = 30 ]; then
    docker logs "$run-api" 2>&1 | tail -20
    echo "The API image did not become ready." >&2
    exit 1
  fi
  sleep 1
done
# The worker writes its heartbeat only when it claims jobs from the database.
for attempt in $(seq 30); do
  seen="$(docker exec "$run-db" psql -U postgres -tAc "SELECT count(*) FROM worker_health WHERE last_seen_at > now() - interval '1 minute'")"
  [ "$seen" = 1 ] && break
  if [ "$attempt" = 30 ]; then
    docker logs "$run-worker" 2>&1 | tail -20
    echo "The worker image wrote no heartbeat." >&2
    exit 1
  fi
  sleep 1
done
# The command that the compose files use as the health check of the worker.
docker exec "$run-worker" node apps/worker/dist/health.js
echo "The API is ready and the worker runs."

# Everything in our own images; in the web image the packages of its system.
# The Caddy program is built elsewhere: its libraries are fixed by a new image.
scan() {
  docker save "ts-check-$1" -o "$work/$1.tar"
  docker run --rm -v "$work:/scan:ro" -v "$run-trivy:/cache" "$TRIVY" image --quiet \
    --cache-dir /cache --scanners vuln --pkg-types "$2" --ignore-unfixed \
    --severity HIGH,CRITICAL --exit-code 1 --input "/scan/$1.tar"
}
if [ "${SKIP_SCAN:-}" != 1 ]; then
  scan api os,library
  scan worker os,library
  scan web os
fi
echo "Deploy images passed."
