# Build on linux/arm64 (Oracle Ampere A1); build context is repository root.
FROM node:24-bookworm-slim AS build
WORKDIR /app
RUN corepack enable
COPY . .
RUN pnpm install --frozen-lockfile && pnpm build && node scripts/precompress-web.mjs

# Production packages of the API, the worker and the database scripts only: no
# compiler, test tool or web package reaches the images below (GAP-316).
FROM node:24-bookworm-slim AS packages
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/api/package.json apps/api/
COPY apps/worker/package.json apps/worker/
COPY packages/config/package.json packages/config/
COPY packages/contracts/package.json packages/contracts/
COPY packages/domain/package.json packages/domain/
COPY packages/observability/package.json packages/observability/
RUN pnpm install --frozen-lockfile --prod
COPY --from=build /app/apps/api/dist apps/api/dist
COPY --from=build /app/apps/worker/dist apps/worker/dist
COPY --from=build /app/packages/config/dist packages/config/dist
COPY --from=build /app/packages/contracts/dist packages/contracts/dist
COPY --from=build /app/packages/domain/dist packages/domain/dist
COPY --from=build /app/packages/observability/dist packages/observability/dist
# migrate.mjs and release-preflight.mjs run in the api image (README.md).
COPY scripts scripts
COPY supabase/migrations supabase/migrations

FROM node:24-bookworm-slim AS runtime
WORKDIR /app
# Nothing here installs packages, and npm brings its own old dependencies.
RUN rm -rf /usr/local/lib/node_modules /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack
COPY --from=packages /app /app
ENV NODE_ENV=staging
# Upload storage when FILE_STORAGE=local (GAP-054): owned by node, so a new
# named volume mounted here starts writable by the API.
RUN mkdir -p /var/lib/talentsphere/files && chown node:node /var/lib/talentsphere/files
USER node

FROM runtime AS api
CMD ["node", "apps/api/dist/index.js"]

FROM runtime AS worker
CMD ["node", "apps/worker/dist/index.js"]

FROM caddy:2-alpine AS web
# Security fixes that the base image does not have yet.
RUN apk upgrade --no-cache
COPY --from=build /app/apps/web/dist /srv
COPY deploy/oracle/Caddyfile /etc/caddy/Caddyfile
