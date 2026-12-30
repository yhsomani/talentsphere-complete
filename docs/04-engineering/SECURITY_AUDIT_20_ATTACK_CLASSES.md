# Security review — 20 attack classes

This is a dated record of a code review, not a specification. It sets no requirement.

**Review date:** 2026-12-27  
**Repository baseline:** `main` at `ca18653edcf62b6b4b3b4e9a0aceb6bf5df3792a`  
**Fix branch:** `security-hardening`  
**Scope:** repository evidence and migration history. This is not a penetration test or proof of production configuration.

## Executive result

One code-level weakness was identified: the public certificate-verification view was created with PostgreSQL's default owner-rights behavior and did not explicitly apply the caller's underlying table RLS policies. This branch adds migration `00072` to set `security_invoker = true`, plus a static regression test.

The repository does not establish the actual production ingress, CDN cache rules, deployed proxy versions, or hosted database version. Those items remain operator verification tasks. The source scan is not a substitute for a complete local security review.

## Application summary

| Area | Repository evidence |
|---|---|
| Product | TalentSphere is a web platform for learning, skills, assessment, credentials, portfolios, jobs, applications, networking and hiring. See [README.md](../../README.md). |
| Language and runtime | TypeScript/JavaScript. The container build uses `node:24-bookworm-slim`; Node 24 is the documented runtime. See [Dockerfile](../../deploy/oracle/Dockerfile). |
| Package manager | pnpm 11.29.0 in the root `packageManager` declaration. |
| Frontend | React 19.3.1 and Vite 8.4.4 in the lockfile. |
| API | Fastify 5.12.10 with TypeScript. |
| Database | PostgreSQL using `pg`; Oracle and Coolify Compose files declare `postgres:16-bookworm`. |
| Authentication | Application-managed email/password accounts. Password hashing uses PBKDF2-HMAC-SHA512. Sessions use a custom HMAC-SHA256 signed payload, transported by HttpOnly cookie or Bearer header. This is not JWT. |
| RLS | SQL migrations enable PostgreSQL RLS. The migration set also contains an explicit public certificate-verification view. |
| Hosting and proxy | Repository deployment examples document Oracle + Caddy, and Coolify + Traefik + Caddy. These examples are not proof of the actual production topology. |
| CDN and live host | Unknown from repository. Confirm the active provider, cache configuration, ingress chain and deployed image versions in the hosting control panel. |
| GraphQL, WebSockets, XML | No GraphQL or WebSocket runtime/library was identified in the inspected manifests/lockfile. No XML parser dependency was identified. The upload allowlist does not accept SVG, and DOCX is stored/scanned rather than parsed by the inspected upload path. |
| Server-side templates | Email templates are fixed render functions; user values are passed as data, not compiled as template source. |

## Results

The verdicts below distinguish code evidence from provider configuration. `CANNOT TELL FROM CODE` means the evidence required is external or a complete source scan is still outstanding; it does not mean the control is necessarily vulnerable.

| # | Attack class | Verdict | Severity | Evidence / action |
|---:|---|---|---|---|
| 1 | HTTP/2 Rapid Reset (CVE-2023-44487) | CANNOT TELL FROM CODE | High | The app itself uses Fastify/Node HTTP. Caddy is declared as floating `caddy:2-alpine`; Coolify may add Traefik. Check the running versions and provider advisories. |
| 2 | bcrypt 72-byte limit | NOT APPLICABLE | N/A | No bcrypt package or bcrypt call identified. Passwords use PBKDF2-HMAC-SHA512 in [auth.ts](../../packages/domain/src/auth.ts). |
| 3 | SAML signature bypass (CVE-2024-45409) | NOT APPLICABLE | N/A | No SAML login path or SAML dependency identified in package manifests/lockfile. |
| 4 | nOAuth | NOT APPLICABLE | N/A | No Microsoft Entra/Azure AD OAuth login or account-linking path identified. Authentication routes are application-managed email/password. |
| 5 | GraphQL alias batching | NOT APPLICABLE | N/A | The inspected API is REST/Fastify; no GraphQL server/dependency identified. |
| 6 | TOTP replay | NOT APPLICABLE | N/A | No in-house TOTP verifier or TOTP library identified. Email verification codes are not RFC 6238 TOTP. |
| 7 | ReDoS | CANNOT TELL FROM CODE | Medium | No obvious nested catastrophic repetition was found in the inspected validation and AI-input files. A complete regex/input-path scan was not completed. The AI prompt sanitizer caps input at 2,000 characters in [ai-gateway.ts](../../packages/domain/src/ai-gateway.ts). |
| 8 | JWT algorithm confusion | NOT APPLICABLE | N/A | Sessions use a fixed HMAC-SHA256 format, not JWT. The verifier calculates the expected HMAC and does not trust a token header for algorithm selection. See [auth.ts](../../packages/domain/src/auth.ts). |
| 9 | HTTP request smuggling | CANNOT TELL FROM CODE | High | Actual ingress chain and request-framing behavior are not established. Test every active proxy/CDN/load-balancer hop for ambiguous Content-Length/Transfer-Encoding handling. |
| 10 | Web cache poisoning | CANNOT TELL FROM CODE | Medium | The inspected application URL construction uses configured `APP_URL`, not `X-Forwarded-Host`. CDN cache keys and cache/bypass rules are external and unknown. |
| 11 | Spoofed X-Forwarded-For | CANNOT TELL FROM CODE | Medium | Fastify proxy trust defaults to false and is configured through `TRUST_PROXY`. Oracle Compose sets `1`; Coolify Compose sets `2`. Confirm the actual chain and restrict trusted proxy IPs. See [server.ts](../../apps/api/src/server.ts), [Oracle Compose](../../deploy/oracle/compose.yaml), [Coolify Compose](../../deploy/coolify/compose.yaml). |
| 12 | Postgres views bypassing RLS | APPLIES, VULNERABLE — FIX ADDED | Medium | Migration 00021 created `public.public_certificate_verifications` without invoker rights. Migration 00069 limits course rows to published courses. Migration 00072 sets the view to `security_invoker = true`; see [migration 00072](../../supabase/migrations/00072_certificate_verification_view_security_invoker.sql). |
| 13 | Math.random() tokens | CANNOT TELL FROM CODE | Medium | Inspected session/reset/file token generators use `crypto.randomBytes` or `crypto.randomUUID`. The complete source tree was not locally searchable in this review; finish the whole-repository scan before certifying absence of unsafe IDs. |
| 14 | Timing attacks | APPLIES, ALREADY SAFE in inspected paths | Medium | Password, session HMAC, webhook digest and file signature checks use `crypto.timingSafeEqual` with length/format handling. See [auth.ts](../../packages/domain/src/auth.ts), [server.ts](../../apps/api/src/server.ts), [file-routes.ts](../../apps/api/src/file-routes.ts). |
| 15 | Padding oracle | NOT APPLICABLE | N/A | No CBC-encrypted cookie/session token path identified. Sessions are signed, not encrypted. |
| 16 | Server-side prototype pollution | CANNOT TELL FROM CODE | Medium | Fastify's dependency tree includes `secure-json-parse`; request bodies are validated with Zod contracts. A complete audit of all request-body merge sites was not completed. |
| 17 | Server-side template injection | APPLIES, ALREADY SAFE in inspected email templates | Low | Email templates are fixed functions in [templates.ts](../../apps/worker/src/email/templates.ts); user-controlled variables are rendered as data and are not compiled as source. |
| 18 | XXE | NOT APPLICABLE | N/A | No XML parser dependency or user-supplied XML parsing path identified. SVG is not an accepted upload type; DOCX uploads are not parsed by the inspected route. |
| 19 | Cross-site WebSocket hijacking | NOT APPLICABLE | N/A | No WebSocket server/library identified. Cookie-authenticated HTTP writes use CSRF header and Origin checks in [session-cookie.ts](../../apps/api/src/session-cookie.ts). |
| 20 | Unicode username normalization | CANNOT TELL FROM CODE | Medium | There is no separate username login key. Email is trimmed and lowercased in registration, login and password-reset paths, but explicit Unicode NFC/NFKC normalization and second-normalization rejection are not implemented in the inspected contract. Verify whether the active email validator accepts Unicode addresses and test normalization consistency before certifying this check. |

## Confirmed fix in this branch

Migration `00072_certificate_verification_view_security_invoker.sql`:

- Requires PostgreSQL 15+ and fails explicitly on older servers.
- Alters the existing public certificate-verification view to use `security_invoker = true`.
- Does not add broad grants, revoke existing grants, or rewrite the original view definition.
- Does not execute against any hosted database.

The Oracle and Coolify deployment examples use PostgreSQL 16. Confirm the actual target with `SHOW server_version;` before rollout.

**Privilege compatibility:** PostgreSQL invoker-rights views check the caller's privileges on underlying tables as well as their RLS policies. This migration intentionally does not grant `SELECT` on `courses` or `course_certificates`. Verify the intended role's table grants in an isolated environment before rollout. If the view is consumed by a Supabase Data API role, that role must have the required base-table privileges without widening row visibility.

## NEEDS YOU — deployment verification

1. **HTTP/2:** Inspect the actual Caddy and Traefik image versions running in the host. Check vendor advisories for CVE-2023-44487; do not infer the runtime from the floating Docker tag.
2. **HTTP request smuggling:** Identify every ingress hop (CDN, WAF, load balancer, Traefik, Caddy) and test ambiguous request framing against staging.
3. **CDN caching:** Confirm the active CDN/provider, cache-key configuration and bypass rules for authenticated HTML, cookies and API responses.
4. **Proxy trust:** Confirm the actual `TRUST_PROXY` environment value, proxy hop count and trusted source IP ranges. Do not use `true`.
5. **PostgreSQL:** Run `SHOW server_version;` on the actual target. PostgreSQL 15+ is required by migration 00072. On versions below 15, do not apply the migration; revoke client-role access to the view or move it to a schema not exposed by the Data API.
6. **View inventory and privileges:** Query `pg_views` for every exposed schema, then inspect `reloptions` and caller privileges on every view's base tables. The repository migration inventory found the certificate-verification view; this does not establish that no views were created out-of-band.
7. **Incomplete source scans:** Complete repository-wide checks for ReDoS, unsafe randomness, untrusted object merges and Unicode identity normalization using a local checkout.

No package installation, dependency upgrade, secret creation, secret printing, credential rotation, production configuration change or live database operation was performed or is requested by this PR.

## Verification status

- Static regression test added for migration 00072.
- CI is expected to run the repository's normal lint, typecheck, unit/integration/security, clean-database migration, PostgreSQL persistence and E2E checks on this PR.
- No local test run is claimed from the review session.
- A passing migration test does not replace a runtime test using the actual client roles and base-table grants.
