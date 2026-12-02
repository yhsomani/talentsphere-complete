# Specialist council review, 2026-12-02

> **Status.** Dated report. Measured on `main` at `7e524a9` (merge of PR #167). It checks a second external static review the owner pasted on 2026-12-02 (the "fresh full-codebase audit") against the code and the existing registers, using four specialist reviewers (security, release and operations, test strategy, privacy and product) that read the repository and edited nothing. It does not repeat [`ENGINEERING_AUDIT_2026-12-02.md`](ENGINEERING_AUDIT_2026-12-02.md), the [council audit of 2026-12-01](COUNCIL_AUDIT_2026-12-01.md) or the [gap register](../governance/GAP_REGISTER.md): a finding already there is cited by its ID. New findings are `GAP-227` to `GAP-234` in the register (§2.18) and tracker row T-046. The follow-up that fixed GAP-227 to GAP-230 and built the erasure ledger is §8. Labels: VERIFIED (read in code, file and line given), UNVERIFIED (reported, not confirmed), PROPOSED, OWNER (needs Yash's decision under the standing rules).

## 1. Summary

**Result.** The external review's headline ("FAIL, do not launch publicly") matches the standing verdict (NOT READY for public launch; private staging acceptable). Most of its findings were already tracked. Six items were new to the register when the review was written; §8 records what was fixed afterwards (GAP-227 to GAP-230) and two more gaps the fix found (GAP-233, GAP-234).

**Method and limits.** Four reviewers worked read-only. Nothing was installed or run (AGENTS.md treats dependency installation as a protected-file change), so no test result is claimed here. The advisory facts for pnpm and Fastify could not be confirmed offline.

## 2. The external review, checked

| Claim | Check | Result |
| --- | --- | --- |
| `packageManager` is `pnpm@11.7.0`, inside advisory GHSA-vhr2-359g-qgjm | `package.json:8` pins it | Pin correct. Advisory and range UNVERIFIED: no reviewer could read it, and one did not recognise the ID (GAP-232) |
| Lockfile resolves `fastify@5.12.5`, fixed in 5.12.6 (GHSA-389g-gv7q-r4x8) | `pnpm-lock.yaml` resolves 5.12.5; `^5.12.5` in `package.json` and `apps/api/package.json` | Pin correct. Advisory UNVERIFIED. The report itself rates it Low and shows no affected route (GAP-232) |
| The API role has `BYPASSRLS`, so RLS does not protect API queries | `deploy/oracle/app-role.sql`, `deploy/oracle/README.md` | Correct and deliberate. Already GAP-003 and recorded in [SECURITY.md](../quality/SECURITY.md) |
| No CAPTCHA | No match in `apps/` or `packages/` | Correct, and a decision, not an omission: SSOT HDN-008 says never to gate on one (§4, D6) |
| No dependency scan in CI | `.github/workflows` has none; no `dependabot.yml` | Correct. Already part of GAP-082; split out as GAP-232 so it has an owner step |
| Debug logging not enforced in production | `LOG_LEVEL` defaulted to `info` and nothing refused `debug` or `trace` | Correct. **Closed** by PR #167 (GAP-227) |
| Erasure scheduler not implemented | ADR-044 and GAP-026 | Stale: an hourly sweep is built (ADR-044). It is "built", not "operating" until observed on the staging VM |
| Several modules keep process-local state | GAP-040, ADR-042 | Stale: every module outside the beta loop is parked and answers 404 when deployed; two in-memory routes stay reachable and labelled |
| Authentication is not object-level authorization | `tests/security/route-authz-sweep.test.ts` | Correct: that sweep proves private routes refuse anonymous callers and nothing about another user's objects (GAP-231) |
| Restore procedure never executed | `deploy/oracle/RECOVERY.md` drill log is empty | Correct. Already GAP-101 and T-004 (owner operation) |

## 3. New findings

| ID | Finding | Evidence | Severity | Status |
| --- | --- | --- | --- | --- |
| GAP-227 | A deployed boot accepted `LOG_LEVEL=debug` or `trace` | `packages/config/src/env.ts` (`productionConfigProblems`); `tests/unit/production-config.test.ts` | Low | CLOSED (PR #167); the test passes 30 of 30 |
| GAP-228 | Resume routes answered `403` for another person's resume and `404` for a missing one, so resume ids could be enumerated. `file-routes.ts` already answered `404` for both | `apps/api/src/resume-routes.ts:84-88`, `:103-107`, `:144-148`, `:189-193`, `:214-218` | Low | CLOSED (ADR-045) |
| GAP-229 | A talent pool created or listed without `orgId` used the user's first membership, and a platform admin without one is mapped to the fixed organization `00000000-0000-0000-0000-000000000001`. The review missed that this path also skipped the `review_candidates` check | `apps/api/src/talent-pool-routes.ts:75-81`, `:126-132` | Low, Medium for the missing check | CLOSED (ADR-045); the admin fallback is unchanged |
| GAP-230 | Erasure deleted the file row first, then deleted the stored object and only logged a failure. The row was gone, so nothing retried and a private file could outlive the erasure. The review said no test checked removal; `tests/pg/files.test.ts:143-148` covers the success path, and the failure path was untested | `apps/api/src/file-routes.ts:193-203` | Medium | CLOSED (ADR-045) |
| GAP-231 | Test gaps behind the "tested" claims: no object-level authorization sweep (the route sweep covers anonymous callers only); no check that a new table holding a person id is classified for erasure (the migration test lists 9 of the 118 tables); Stripe and Brevo erasure untested | `tests/security/route-authz-sweep.test.ts`; `tests/unit/database-migrations.test.ts:17-30` | Medium | PARTLY CLOSED: the erasure ledger exists (§8); the ownership sweep does not |
| GAP-232 | Dependency exposure: the two reported advisories (pnpm 11.7.0, Fastify 5.12.5) are unconfirmed, and nothing scans dependencies in CI | `package.json:8`; `pnpm-lock.yaml`; `.github/workflows/ci.yml` | Medium until the advisories are read | OWNER: every fix edits a protected file |

**Reported, not new.** `GET /feedback/aggregate-insights` answers anonymously. It is listed in the route sweep's public allowlist and in the SECURITY.md accepted risks (CF-36, GAP-011, suppressed below 10, parked unless a flag is on). A reviewer called it a vulnerability; it is a recorded owner decision. The stealth-mode cast in `talent-pool-routes.ts` is GAP-220, closed. `GAP-228` and `GAP-229` were found by the security reviewer's spot check of four route files; about 28 route modules were not reviewed.

## 4. Decisions

Which decisions are the owner's, which engineering's, and what is already settled.

| # | Decision | Recommended | Decider | Driver |
| --- | --- | --- | --- | --- |
| D1 | Invoices and billing events on erasure (GAP-025: both are hard-deleted) | Keep the financial rows, strip identifying fields, keep the Stripe ids the tax record needs. Acceptable as is while `BILLING_MODE=disabled`; record an ADR before billing is enabled | Owner with a legal or accounting adviser | First live Stripe charge |
| D2 | Backups after erasure | A stated backup window (for example 30 days) and a stored list of erased user ids replayed after any restore; privacy text says so | Owner picks the window; engineering builds the replay | Privacy text, first real users |
| D3 | Audit log retention | Fixed period, actor anonymised on erasure | Owner | Real users |
| D4 | Retention for moderation records, applied imports and billing events (R-09b) | One table of periods from the owner | Owner | Real users |
| D5 | Sign-in auditing (GAP-005, R-05b) | Log failures with hashed email and IP, about 90 days; needs its own table | Owner (privacy and retention) | Before MFA or abuse response |
| D6 | CAPTCHA | Not now: rate limits and the existing limits stay. If abuse appears on registration, password reset or a public form, use a non-interactive challenge (Cloudflare Turnstile). A new subprocessor needs the owner | Engineering for the mechanism, owner for the subprocessor | First observed abuse |
| D7 | Launch gate on parked-module durability | Do not block; ADR-026 and ADR-042 already decide it. Un-parking a module requires making it durable first (R-20) | Already decided | None |

**Acceptance criteria for "erasure is complete".** All must hold, otherwise the claim is "partial". (1) A PostgreSQL test shows an execute inside the 14-day window is refused and the sweep completes a request by day 30. (2) A store inventory maps every durable table, in-memory read model, stored object, Stripe customer, mail contact and notification to delete, anonymise or retain-with-reason, and a test fails when a new user-keyed table is missing from it. (3) After erasure an export returns nothing, old sessions are refused and the Stripe customer is deleted or anonymised per D1. (4) Retained rows carry only opaque ids. (5) D2 is recorded and the restore drill replays the erased-user list. (6) A failed erasure alerts before day 30, and the sweep needs exactly one API instance (ADR-044). (7) The privacy page matches shipped behaviour; legal text stays a labelled draft (ADR-024).

## 5. Test plan (GAP-231)

**Status 2026-12-02.** The erasure inventory and completeness tests are built as one ledger plus a pg test (§8). The ownership sweep and the worker redelivery test are not: a route manifest without per-route fixtures would be labels with no proof, and the Brevo adapter does not deduplicate on the idempotency key, so a redelivery test would prove nothing the provider honours (§8). The plan below is the original proposal.

| Priority | Test | File | Notes |
| --- | --- | --- | --- |
| P0 | Object-level authorization sweep: every non-public route with an object id is classified in a manifest (owner, expected foreign status); an unclassified route or a stale manifest key fails; a foreign id and a missing id answer the same status; a foreign write leaves the record unchanged | `tests/security/route-ownership-sweep.test.ts`, route collector shared with `route-authz-sweep.test.ts` | Closes GAP-228 by test. Fixtures: two candidates, two recruiters in different organizations, an admin |
| P0 | Erasure inventory: parse the migrations for tables with a user id column and compare with a classification map; fails on an unclassified table | `tests/unit/erasure-inventory.test.ts` | No database needed |
| P0 | Erasure completeness: seed a user, erase, assert no rows remain in any user-keyed table, no canary string in any text or json column (include `background_jobs.payload`, `audit_logs`, notifications) and the stored objects are gone | `tests/pg/erasure-completeness.test.ts` | Covers GAP-230 |
| P1 | Worker redelivery: a crash after the send and before the acknowledgement re-sends with the same idempotency key; a permanent email error dead-letters without retry; a replayed Stripe webhook leaves the entitlement unchanged | `tests/integration/worker-email-redelivery.test.ts`, `tests/pg/job-claim-fencing.test.ts` | Whether Brevo honours the key is unverified in `brevo.ts` |

## 6. Release and operations

Verdict: **go with conditions for private staging; no-go for a public beta until the P0 items below are done.**

| Priority | Item | Who |
| --- | --- | --- |
| P0 | Restore drill (T-004, GAP-101): key pair, bucket and lifecycle, healthcheck, systemd timer, spare machine, first timed recovery, recorded in `RECOVERY.md`. `verify-restore.sh` checks only the migration ledger and file rows; add row-count checks and a check that `talentsphere_app` grants exist | Owner for the drill; protected files for the script |
| P0 (done, §9) | Pin `LOG_LEVEL` for `api` and `worker` in `deploy/*/compose.yaml`. The code refuses `debug` and `trace` since PR #167, so this only makes the default explicit | Owner (compose is protected) |
| P0 | The single-writer lease does not block a beta: a second instance fails closed. It means no zero-downtime deploy, so state a brief restart window in the runbook. Do not change the lease | None |
| P1 | CI dependency scan: add `.github/dependabot.yml` and a `pnpm audit --prod --audit-level=high` job; make it a required check only once the baseline is clean (GAP-232) | Owner |
| P1 | Read both advisories, then bump `packageManager` (and the version in `ci.yml`) and `fastify` (in both `package.json` files) together; review the lockfile diff and run the CI gate (GAP-232) | Owner, on a branch the owner authorizes |
| P2 | Dockerfile hardening and image scanning (GAP-102); a quarterly drill cadence | Owner |

Staging checklist: CI green with the scan job; compose validated; `.env` mode 600 with distinct secrets; `talentsphere_app` role verified; migrations run as the owner role; `smoke.sh` passes; one backup run with the object and the healthcheck ping seen; drill recorded; `docker compose up -d` after a host reboot; rollback written down.

## 7. What changed with this report

Code: PR #167 (GAP-227), and the follow-up in §8. Documents: this report, register §2.18, tracker T-046, [ADR-045](../engineering/DECISIONS.md), [SECURITY.md](../quality/SECURITY.md) (controls and accepted risks), [TESTING.md](../quality/TESTING.md), [INDEX.md](../INDEX.md). No build, deploy or CI file was touched.

## 8. Follow-up implementation (2026-12-02)

Done in a throwaway copy of `main` (dependencies installed there, not in the repository, as AGENTS.md requires) and committed as source and test changes only.

| Gap | Change | Proof |
| --- | --- | --- |
| GAP-228 | Foreign resume ids answer `404`, with the missing-id body | Updated assertions in four existing suites; a new test compares the status and body for a foreign id and a missing one |
| GAP-229 | `resolvePoolOrgId`: an explicit `orgId` needs `review_candidates`; without one, only organizations where the person holds it count (one is used, several answer `422`, none `403`) | `tests/integration/talent-pool-org-resolution.test.ts` (plain member refused, and not shadowing the organization where they can manage pools) |
| GAP-230 | Erasure deletes each object and then its row; a failure keeps the row and the resumed run retries | `tests/integration/erasure-file-failure.test.ts` fails on the old order and passes now |
| GAP-231 | Erasure ledger, `tests/helpers/erasure-inventory.ts`, checked by `tests/pg/erasure-completeness.test.ts` against the migrated schema | Removing one entry fails the test and names the table |

**What the ledger found.** 86 tables hold a person id. In the first version: 18 erased, 12 retained, 43 that no code reads or writes, and 13 the app writes but the test could not seed. Seeding seven of those through the real routes (§10) moved them to erased and added one retained table, so the current ledger is 25 erased, 13 retained (6 for a documented reason, 7 with none: GAP-233), 43 not written and 5 not exercised (GAP-234). The test seeds one generic row per table from its own column metadata, boots the API so it hydrates from the rows, erases through the API and counts what is left. Its limit: a person id stored under another name or type is not found.

**Verification.** `tsc -b` and `tsc -p tests` clean; `pnpm lint` clean; Vitest 1,784 of 1,784 (182 files); the PostgreSQL suite 105 of 105 (33 files); `node --test scripts/tests/migration-integrity.test.mjs` 5 of 5. Playwright was not run: no screen changed, the web app never calls the pool routes and the e2e pool spec passes `orgId`.

**Not done, and why.** The ownership sweep (needs real fixtures per route, so the open part of GAP-231). The worker redelivery test: Brevo receives the key only as a message header (`apps/worker/src/email/brevo.ts:44`), so a crash between a send and its acknowledgement can still send twice (GAP-225). Every protected-file item in §6, and every owner decision in §4, because AGENTS.md says a general request does not authorize them.

## 9. Protected-file follow-up (2026-12-02, owner-approved)

You approved three protected-file items in the session (the pnpm and Fastify bump, dependency scanning, the compose `LOG_LEVEL` pin), so they were changed. Everything else in §6 stays untouched.

| Change | Files | Result |
| --- | --- | --- |
| Fastify `^5.12.5` to `^5.12.8` | `package.json`, `apps/api/package.json`, `pnpm-lock.yaml` | The advisory `GHSA-389g-gv7q-r4x8` is confirmed by `pnpm audit` (affects 5.12.2 to 5.12.5, Low) and no longer reported. The lockfile also moved `find-my-way` 9.9.0 to 9.10.2 |
| pnpm 11.7.0 to 11.29.0 | `package.json`, `.github/workflows/ci.yml` (and `README.md`, `CLAUDE.md` text) | `GHSA-vhr2-359g-qgjm` is UNVERIFIED: GitHub answers 404 and no reviewer recognised the ID. The bump stays inside the 11 line, so a claimed affected range of 11.5.3 to 11.28.0 would be cleared; if the advisory is not real the bump is harmless |
| `LOG_LEVEL: ${LOG_LEVEL:-info}` for `api` and `worker` | `deploy/oracle/compose.yaml`, `compose.supabase.yaml`, `deploy/coolify/compose.yaml` | `docker compose config` resolves `info` in all three |
| Dependabot and an informational audit job | `.github/dependabot.yml`, `.github/workflows/ci.yml` | The job runs `pnpm audit --prod --audit-level=high` with `continue-on-error: true`, because the baseline is not clean (below) |

**The audit found more than the review named (GAP-235).** After the Fastify bump `pnpm audit` still reports 27 advisories: 2 critical and 3 high in test and dev tooling, 3 high in production dependencies (`zod` and `react-router`), the rest moderate or low. The `zod` one matters most, since every API route parses its input with it. None of these was bumped: they were not among the approved items, and `vitest` 3 to 4 is a major upgrade. They need their own approval.

**Verification** on the new lockfile, in a throwaway copy: `pnpm install --frozen-lockfile`, `tsc -b`, `tsc -p tests`, `pnpm lint`, Vitest 1,784 of 1,784, the PostgreSQL suite 105 of 105, the migration test 5 of 5. The new CI jobs themselves run for the first time on the pull request.

## 10. Dependency bumps, the zod 4 migration and UI verification (2026-12-02, owner-approved)

You approved all four dependency bumps in the session, so they were done as separate commits, each verified in a throwaway copy before it was committed.

| Step | Change | Result |
| --- | --- | --- |
| A | `react-router-dom` 7.18.4 to 7.18.7; the web app's `vite` 6.4.3 to 6.4.6 | Clears the two `react-router` advisories and the vite 6 path, including the one through the Reticle plugin (it takes vite as a peer). Playwright 287/287 |
| B | `zod` 3.25.76 to 4.6.7 in the contracts, config and API packages | Clears `GHSA-mrhx-c7xc-m3w5`. Needed: `errorMap` to `error`, an explicit key schema for `z.record`, `z.guid()` in place of `z.string().uuid()` (59 uses), and `partialWithoutDefaults` for the two update schemas. Playwright 287/287 |
| C | `vitest` 3.2.7 to 4.1.12, plus a lockfile refresh of `fast-uri` and `source-map-js` | Clears the critical `tinypool` advisories and the vitest and mocker ones. No config change was needed |
| D | The `Dependency audit` job loses `continue-on-error` | `pnpm audit --prod` is clean, so the job can fail a build |

**The finding that mattered.** The zod 4 bump looked like a version change plus a handful of type fixes (6 type errors). The real change was behavioural: zod 4 applies a field's default inside `.partial()`, so a PATCH that named only a title reset a private portfolio project's visibility to public and a resume's template, primary flag and evidence links. The suite caught the resume case by accident; nothing covered portfolios. Two regression tests now cover both, and they fail with plain `.partial()`: the API test shows `visibility` turning from `"private"` to `"public"`. Strict `uuid()` was the other silent change: it would have refused ids the app already uses, so it was replaced by `z.guid()` to keep zod 3's behaviour.

**What remains.** `pnpm audit` still reports one high advisory, in a `zod` 3.25.76 copy that arrives only with the Reticle dev tooling (`@reticlehq/core`, web devDependencies); it is outside the API and the shipped bundle and was not in scope. `pnpm audit --prod` reports no known vulnerabilities. Cleared later the same day: Reticle 3.11.1, in the Dependabot group update, removed that copy, and the full `pnpm audit` reports no known vulnerabilities.

**UI verification.** The existing end-to-end suite (287 tests) passed on the final tree. A new `tests/e2e/route-smoke.spec.ts` visits all 33 routes at 1280 and 390 pixels wide (6 of 6 pass) and was shown to fail when the dashboard is made to throw. Screenshots of the main screens at both widths were reviewed by hand: layouts are intact, the phone width collapses to a menu without sideways scrolling, and unfinished features keep their "preview" label. Reticle, which `CLAUDE.md` names for this, was not available here, so Playwright and screenshots stood in; the accessibility spec still covers only 9 routes (GAP-082).

**Erasure test, second pass.** Seeding evidence, a resume and its export, a password-reset token, an import, a moderation report and a connection through the real routes moved seven tables from unverified to erased. It also found that `moderation_reports` keeps the reporter's user id and the free text they wrote after erasure (GAP-233).
