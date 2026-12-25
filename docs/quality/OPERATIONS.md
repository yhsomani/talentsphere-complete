# TalentSphere operations

This file owns environments, monitoring, backups, incidents, runbooks, the launch list and how to run the current build. Security controls are in [SECURITY.md](SECURITY.md), tests in [TESTING.md](TESTING.md), and what is in the first release in [PRD §8](../product/PRD.md#approved-first-release-2026-12-22).

Rewritten on 2026-12-23. Nothing here has been run on a deployed host yet: staging does not exist (T-004). Sections 1 to 4 say what is wanted, and say so where it is not built. Section 9 says what the code needs today. The dated run records that stood here are in Git history.

## 1. Environments

```text
local → CI → staging → production
```

Each environment has its own secrets and configuration. There is no preview environment. The staging target is one Oracle host with one API process, one worker and PostgreSQL ([ADR-025](../engineering/DECISIONS.md#adr-025--staging-deployment-single-writer-backups-and-restore-issue-47), `deploy/oracle/compose.yaml`). `deploy/coolify/` is a variant of it. The hosted Supabase path (`compose.supabase.yaml`) has no backup script and is not the launch path unless the owner chooses it (launch item 2).

## 2. Observability

**Built:** structured JSON logs with secrets removed, a request ID on every response, health and readiness endpoints, a worker heartbeat, admin diagnostics, and a read-only check of the database (section 9).

**Not built:** metrics, traces, dashboards and a log service (GAP-091). [ADR-030](../engineering/DECISIONS.md#adr-030--free-tier-services-for-the-pilot-free-for-developers-list) keeps logs on the host for the pilot. A request can be followed from the log line to the error through its request ID, and no further.

## 3. SLOs

No service level is agreed. Set them after a baseline is measured on staging. Until then report numbers as measurements, not as passed targets.

## 4. Alerts

**Nothing alerts a person today** (GAP-104). The backup script is ready to report to healthchecks.io, and UptimeRobot is to watch the site and `/ready`. The owner confirmed both on 2026-12-24 (ADR-054) and has to make the accounts, name who gets the alert, and test one.

First alerts to have, all of them possible with what is built:

- the site or `/ready` does not answer;
- the nightly backup did not report;
- a log line at level `error`;
- `node scripts/release-preflight.mjs --mode=operational` fails: heartbeat older than 45 seconds, jobs overdue by five minutes, or jobs failed in the last hour;
- `scheduled erasure failed; will retry`, `restored account not erased again; will retry` or `record of erased accounts not read; will retry` in the API log;
- a jump in refused sign-ins.

Alerts on payments, AI cost and assessment integrity belong to features that are not in the first release. A cost alert for the host is for the owner to decide.

## 5. Backups/DR

Built for the Oracle staging host (ADR-025, GAP-101): `deploy/oracle/backup.sh` makes a nightly `age`-encrypted dump, copies it to the object store (`daily/`, and `weekly/` on Sundays; retention by bucket lifecycle, 14 days and 4 weeks) and reports to a healthchecks.io check; `deploy/oracle/systemd/` holds the timer. Targets: RPO 24 hours, RTO 4 hours. With local file storage the same run archives the uploaded files (GAP-209); with `FILE_STORAGE=s3` the bucket needs versioning. Setup steps, the monthly drill (`verify-restore.sh` also checks every file row against the files archive), the full host-loss procedure and the drill log are in [RECOVERY.md](../../deploy/oracle/RECOVERY.md); none has run on the host yet.

There is no point-in-time recovery: up to 24 hours of changes can be lost. An account erased after the dump comes back with a restore. The API erases it again when it starts, from the records in file storage, and logs `erased accounts were erased again after a restore` with the number (ADR-024). With `FILE_STORAGE=local`, losing the host also loses the records made since the last backup.

### Staging go-live checklist (owner, in order)

Each step needs an account or a secret only the owner holds; the scripts are ready.

1. **Host and secrets.** Oracle VM, DNS, `deploy/oracle/.env` from `.env.example` (`POSTGRES_PASSWORD`, `APP_DB_PASSWORD`, `TOKEN_SECRET`, `SITE_DOMAIN`), README "Initial deployment", `app-role.sql`.
2. **Smoke check.** `bash deploy/oracle/smoke.sh` after every deploy: HTTPS health, readiness, worker heartbeat, migration count, ClamAV ping and EICAR detection, email settings, backup age. It reads only.
3. **Virus scanner.** First start takes minutes while signatures load; uploads answer 503 until the smoke check's two ClamAV lines pass. Then upload one real PDF through Résumés and confirm it downloads.
4. **Email.** Authenticate the sender domain in Brevo (SPF, DKIM, DMARC), set `EMAIL_PROVIDER=brevo`, `BREVO_API_KEY`, `EMAIL_FROM`, then `docker compose ... exec worker node apps/worker/dist/email/send-test.js <your mailbox>` and confirm every message arrives outside spam. Then run a real work-email verification, a reference request and a password reset between two staging accounts. Record dates, not message contents.
5. **Backups.** RECOVERY.md one-time setup (age key off the host, bucket with lifecycle rules, healthchecks.io), run the service once, then the monthly drill with both archives.
6. **Restore drill.** The full host-loss procedure in RECOVERY.md on a spare VM; record the time against the 4-hour RTO.
7. **Privacy sweep.** After the first day, check the API log has no `scheduled erasure failed` lines (ADR-044).

## 6. Incident lifecycle

```text
detect → contain → assess → recover → communicate → learn
```

No on-call rota, response time or status page exists. Naming the person who runs operations is launch item 21; until then the owner decides everything below.

### How serious is it

When in doubt, choose the higher level and lower it later.

| Level | Any one of these | What to do |
| --- | --- | --- |
| 1 | Personal data reached someone who should not see it, or may have. Data lost or damaged. An admin account or a secret in other hands. The whole site down | Act at once, at any hour. Tell the owner. Follow "Personal data exposed" where data is involved |
| 2 | A main function fails for many people: sign-in, applying, the applicants screen, uploads, or email codes. A backup failed | Act the same day. Tell the owner |
| 3 | One function is slow or broken and there is a way around it. Moderation reports pile up | Next working day |
| 4 | A small defect that harms nobody | Ordinary work |

### Agent and operator handling

1. Stop the affected automated write/retry path; do not retry blindly or widen the blast radius.
2. Preserve the exact commit, environment, timestamps, correlation/request IDs and relevant redacted logs. Never copy credentials or full personal-data payloads into tickets or chat.
3. Establish scope and impact with read-only evidence first. Treat suspected auth/RLS/tenant-isolation, privacy, payment, credential or production incidents as owner-escalation events.
4. Do not access production data, rotate credentials, disable security controls, communicate externally or mutate production state without the specific owner authorization required by AGENTS.md.
5. Recover only through the applicable runbook and authorized operational procedure. Verify service health, data integrity and affected user flows after recovery.
6. Record cause, impact, timeline, containment, recovery evidence and prevention work. Add regression coverage and update the owning runbook, gap register and tracker.

### Personal data exposed

This covers one person or company seeing another's data, a stolen account, and a leaked secret. It is always level 1.

1. **Save the evidence first:** container logs, the deployed commit, `admin_audit_logs`, and the time window. Do this before any restart. Logs live only on the host.
2. **Contain.** Turn on maintenance mode, which stops writes but **not reads**. If data is still readable, stop the `web` container, or suspend the account involved. If `TOKEN_SECRET` may be known, change it: everyone is signed out.
3. **Find the extent.** Which route, which people, which records, from when to when. Separate "could be read" from "was read". Request logs hold the time, the path and the address, but not who was signed in, so say what cannot be known.
4. **Fix it with a failing test first**, then open the site again.
5. **Decide who is told, and by when, with counsel.** The deadline depends on the law that applies; SSOT §15.9.1 notes 72 hours for the GDPR. Start this step on the first day, not after the fix.
6. **Tell people what counsel approves.** A notice says what happened, which data, when, what was done, what the person can do, and whom to contact. It does not guess at causes.

### A request from an authority

A court, regulator or police force may ask for data. No contact or deadline is known, and counsel must approve this procedure.

1. Whoever receives it passes it to the owner. Nobody answers, confirms that an account exists, or exports data.
2. Check that it is real through a contact found independently, never one given in the request.
3. Counsel decides whether it is valid, how much must be given, and whether the person may be told.
4. If data is given, one person prepares the least that is needed and a second person checks it. Record what was sent, to whom and why.

## 7. Runbooks

First versions, written from the code on 2026-12-23. **None has been tried on a host.** Commands are short forms; the full `docker compose` prefix is in the [deployment README](../../deploy/oracle/README.md).

### The site is down

1. Open `https://<domain>/ready`. `503` means the database or the writer lease is lost, or a write got no answer from the database; no answer means the proxy or the host.
2. On the host: `docker compose ... ps`, then the last lines of `docker compose ... logs api`.
3. The API stops by itself when it loses the writer lease or when a write gets no answer (log line `postgres connection lost before a write was answered`), and refuses to start while another API holds it. Make sure only one API process uses the database, then start it again.
4. A configuration error at boot names the setting in the log. Correct `.env`; do not switch the check off.
5. When it answers again, run `bash deploy/oracle/smoke.sh`. Every line must say PASS.

### A deployment went wrong

1. If data may be damaged, turn on maintenance mode (`POST /api/v1/admin/maintenance`, platform admin). Reading keeps working.
2. Did the deployment apply a migration? `schema_migrations` lists them. If not: check out the previous commit, build, `up -d`, run the smoke check.
3. If it did, do not run old code against the new schema without checking that it fits, and never edit or delete an applied migration. Correct it with a new release. Restoring a backup loses everything written since the dump and is the last resort.
4. Turn maintenance mode off. Record both commits and the cause.

Images are built on the host and earlier ones are not kept by name, so going back means building again.

### Email does not arrive

1. Is Brevo working, and is the account within its daily limit?
2. `GET /api/v1/admin/health-diagnostics` shows whether the worker is alive and how many jobs wait.
3. In `background_jobs`, look at the state and error of the email jobs. While Brevo is down, a work-email code is tried up to 10 times (about 6 minutes), a password reset 12 times (15 minutes) and a reference request 16 times (9 hours). A send without a clear answer is tried at most 5 times, because it may have arrived. After that the job is `dead`. Do not copy payloads: they can hold a code.
4. "Accepted" in the worker log means that Brevo took the message, not that it arrived. Check bounces in Brevo.
5. Codes and links expire (15 minutes for a work-email code, 30 minutes for a password reset). After the fix, people ask for a new one; do not send old jobs again.

Our mail never asks for a password or a code in reply, and support never asks for one either. Say so when someone reports a suspicious message.

### A privacy request

| Request | How it is done today |
| --- | --- |
| A copy of my data | The person uses "Download my data" on the Profile page (`POST /api/v1/settings/export`) |
| Delete my account | The person uses the Profile page: it happens at once, after the password, and cannot be undone. A request with 14 days to change one's mind exists only through the API. The hourly sweep then completes it |
| A deletion does not finish | Look for `scheduled erasure failed; will retry` in the API log. A request still `grace_period` or `processing` a day after its window is an incident |
| Correct, restrict or object | No function. A person handles it by email |
| Someone without an account, such as a referee | Confirm who they are with a code sent to the address we hold for them. Never send personal data as an attachment. Referees' answers are deleted with the candidate's role or account |

Record the date, the kind of request and the outcome, not the data itself. The deadline for an answer is a question for counsel ([SECURITY §14](SECURITY.md#14-privacy)).

### Set up an employer

In a deployed system only a platform admin can create a company, and only part of this has a screen. The rest is done through the API by a signed-in platform admin.

1. The employer's people sign up themselves with the recruiter role.
2. Create the company on the Hiring page or with `POST /api/v1/organizations` (`name`, `slug`, `website`). **The website matters:** a work-email check accepts only addresses at that domain. Confirm that the company and the domain are real first, because the product does not check it.
3. Find each person's ID with `GET /api/v1/admin/users`, and add them with `POST /api/v1/organizations/:id/members` (`userId`, and `role`: `admin`, `recruiter`, `hiring_manager` or `member`). What each role may do is in [ADR-032](../engineering/DECISIONS.md#adr-032--organization-roles-decide-what-a-member-may-do-cf-14-cf-45-plan-ts-04) and `ORG_ROLE_POLICY`.
4. Ask one of them to open the Hiring page and create a draft job.

**Limits.** The platform admin who creates the company stays its owner: ownership cannot be passed on.

**When someone leaves the company,** remove them the same day: `GET /api/v1/organizations/:id/members` lists the members with their IDs, and `DELETE /api/v1/organizations/:id/members/:userId` ends the access at once. `PATCH` on the same address with a `role` changes what they may do. An owner or admin of the company can do this too, but no page offers it yet. If this was the company's last active admin, its published jobs are paused by themselves, also after a suspension or a ban (GAP-376); give the role to somebody else before they are published again, because a recruiter of the company can publish them too. An API that stops between the two steps leaves the jobs open, so look at them once. If the API log says `jobs of a company without an admin could not be paused`, pause them by hand. The person keeps their own account, and the conversations they took part in.

**When the last owner or admin of a company deletes their account,** its published and paused jobs close by themselves. The platform admin who created the company stays its owner but does not count (GAP-333), so anyone else who runs it must have an account without the platform admin role. The company and its other members stay. A platform admin can add a new admin with `POST /api/v1/organizations/:id/members`.

### Not written

Row-level security failure, storage failure, a stuck queue beyond email, payments, AI provider and assessment integrity. The last three belong to features outside the first release.

## 8. Release

A release candidate names the exact commit, the environment and the approved scope in [PRD §8](../product/PRD.md#approved-first-release-2026-12-22). A green CI run proves only the commit it ran on. **No candidate has been accepted, and launch is not approved.**

### Launch list

One list for everything that must be true before real people use the product. It replaces the 12 gates of 2026-12-20, the owner-action table and `STABILIZATION_WORK_PACKAGES.md`. "Owner" means that only the owner can supply it. The state of each item is in the record it names, not here.

| # | Must be true before launch | Who | Record |
| --- | --- | --- | --- |
| 1 | The features, the journey and the acceptance criteria of the first release are approved | Owner; the owner's delegate for the criteria | PRD §8, ADR-051 |
| 2 | The launch database is confirmed: PostgreSQL on the Oracle host | Done 2026-12-24 | ADR-054 |
| 3 | The Main ruleset is active with the four required checks and an approval rule that can be met ("Main ruleset" below) | Partly done 2026-12-25; the rest: Owner | T-085, GAP-263 |
| 4 | CI is green and an independent review is clean on the exact release commit, with no open critical or high security finding | Team | [CODE_REVIEW_SPEC](../engineering/CODE_REVIEW_SPEC.md) |
| 5 | Host, DNS and secrets exist, staging runs, and the smoke check passes | Owner | T-004 |
| 6 | The virus scanner runs on the real host and a real PDF uploads | Owner | GAP-216 |
| 7 | The email account and sender domain work, shown with real mailboxes for all three messages | Owner | T-001 |
| 8 | The first backup and a full restore drill are done and timed | Owner | T-004, RECOVERY.md |
| 9 | An account erased after a backup stays erased after a restore. Built 2026-12-23. To hold after the loss of the host too, set `FILE_STORAGE=s3` | Owner sets it; team tries it in the restore drill | ADR-024 |
| 10 | Counsel has answered the questions in [SECURITY §14](SECURITY.md#14-privacy) and approved the legal text. The text is published, and the privacy, security and support addresses are read by a person | Owner | T-002 |
| 11 | Retention is decided for audit, moderation, billing and backup data. Decided 2026-12-24: invoices stay (ADR-054); audit entries 2 years, sign-ins 90 days, words of a case 1 year, finished imports 30 days, payment events 13 months, weekly backups 4 weeks (ADR-056). Open: how long invoices stay, and the rule on the backup bucket | Owner | GAP-026 |
| 12 | An outside monitor and an alert reach a named person | Owner | GAP-104 |
| 13 | J-02 is walked from sign-up to hire on staging with release settings, including an API restart, and the result is recorded | Team, after 5 | [JOURNEY_REGISTRY §16.2](../experience/JOURNEY_REGISTRY.md#162-j-02-apply--track--hire-detailed) |
| 14 | Admin and moderation work is checked on staging with real accounts. At least two platform admins are active: a permanent ban needs two, and so does lifting one from the admin console. One platform admin who did not decide the case can lift it by accepting an appeal | Team, after 5 | F-17, F-24 |
| 15 | Every route has a recorded access rule | Done 2026-12-24; `tests/security/route-access-rules.test.ts` must pass on the release commit | [API_CONTRACTS](../engineering/API_CONTRACTS.md#who-may-call-a-route), GAP-261 |
| 16 | What the 21 features say on screen is true in a deployed system | Team | Corrected (T-109); confirm on staging in step 13 |
| 17 | A person walks J-02 with a screen reader | Team | TESTING, "Known limits" |
| 18 | Speed and load are measured on staging, or the owner accepts the unknown in writing | Team, owner | Section 3 |
| 19 | The runbooks in section 7 and the breach steps in section 6 are tried once | Team | Sections 6 and 7 |
| 20 | Each open risk below is accepted in writing or fixed: no email check at sign-up, no second factor and no idle timeout (GAP-013), no editing of a published job (T-104), and the [open residuals](SECURITY.md#open-residuals-2026-12-22) | Owner | The rows named |
| 21 | A named person owns operations and signs the release | Owner | ADR to be written |
| 22 | The operator can set up an employer, add a member and end a member's access | Built 2026-12-23; try it once on staging | "Set up an employer" above |
| 23 | Nobody can decide their own application | Done 2026-12-23 | GAP-302, `tests/integration/org-roles.test.ts` |
| 24 | These rules are confirmed: how work history is ranked, and who may message whom | Done: both confirmed 2026-12-24 (BR-275, BR-276). Decided earlier: who records a hire (2026-12-01, ADR-036) and what closing a job does (2026-12-24, GAP-306) | [Business rules](../registries/BUSINESS_RULE_REGISTRY.md), ADR-036, [SSOT §27.8](../SSOT.md#278-decisions-that-require-the-owner) |
| 25 | An admin has loaded the skills that the launch jobs use; four are built in | Team | F-84 |

If an existing database with data in it is used, rehearse migration 00043 first (T-003, "Rehearsing migration 00043" below). The code runner (T-013) and Stripe (ADR-027) are not needed for this scope.

The early go-live gates (former SSOT §22.6 and §23.3, now in the [history copy](../history/consolidated-2026-12/SSOT_MOVED_SECTIONS.md#from-ssotmd-id-lists-2026-12-23)) also ask for an outside penetration test, load at twice the expected use, and five green staging deployments in a row. Nobody has approved or dropped them. The owner decides whether they apply to a pilot.

### Main ruleset

Settings for launch item 3. The owner switched on the ruleset "Protect main" (30487480) on 2026-12-25. The older ruleset "Main" (25351558) is off and has no effect.

| Setting | Value for launch | Read on 2026-12-25 |
| --- | --- | --- |
| Enforcement | Active | Done |
| Applies to | The default branch, `main` | Done |
| Changes | Through a pull request; force pushes and deletion blocked | Done |
| Required checks | `Verify (lint, types, tests, build, E2E)`, `Dependency audit`, `Agent review gate`, and the check of `agent-governance.yml` (`validate`). These are check-run names, not workflow names; pick them from GitHub's list | Done |
| Bypass | Nobody for ordinary changes | Done |
| Conversations | All resolved | **Open** |
| Branch | Up to date with `main` before merging | **Open** |
| Deployments | "Require deployments to succeed" off, because no environment is chosen | **Open**: on, with an empty list |
| Approval | At least one from someone other than the author, dismissed by a new push. Agents never approve, and CODEOWNERS names one account, so nobody can approve that account's own pull requests. The owner names a second person or writes down another procedure first | **Open**: none asked for |

Tested on 2026-12-25 with PR #508: `Verify` failed on purpose, GitHub reported the pull request as blocked, and it was closed without merging. Not tested: a refused direct or force push. When approvals are switched on, test that no approval blocks and that a new push makes the old review stale. After a change to the ruleset, read it back and update this table. `Agent review gate` on a push to `main` is not a review of a pull request.

### Rehearsing migration 00043

Only on a restored, isolated copy, with the owner's permission, never on production. Record: the backup's date and PostgreSQL version; row counts and emails that differ only by case; the migration's checksum and commit; constraints, indexes, foreign keys, grants and row-level security before and after; rows changed, with values removed; a second run that changes nothing; how to go back or forward if it fails; a smoke check; who ran it and when. Stop if the backup, the rule for duplicates or the way back is unclear. The preflight commands are in section 9.

## 9. Operating the current build

This section is what the code in this repository requires today.

### Processes and topology

- **API** (`apps/api`, `node dist/index.js`) — run **exactly one process per database**.
  The API keeps a read model of the core loop in memory, hydrated from Postgres at boot
  (ADR-015, [`docs/engineering/DECISIONS.md`](../engineering/DECISIONS.md#adr-015--persist-the-core-career-loop-keep-the-apis-maps-as-a-read-model)). A second replica
  would serve state that diverges from the first. Scaling out requires the ADR-015 exit
  path (core reads in SQL) first.
- **Worker** (`apps/worker`) — claims `background_jobs` with `FOR UPDATE SKIP LOCKED`.
  A cycle claims only as many jobs as fit in one lease, and completing or failing a job is
  fenced by its attempts counter, so a worker whose job was re-claimed cannot finish it
  (`apps/worker/src/claim.ts`, `runClaimCycle`; this closed the batch-lease part of audit
  D-02). A handler that overruns its lease can still have its side effects repeated, so this
  is not exactly-once execution.
- **Web** (`apps/web/dist`) — static bundle; contact variables `VITE_SUPPORT_EMAIL`, `VITE_PRIVACY_EMAIL` and `VITE_SECURITY_EMAIL` are baked in at build time where used.

### Required configuration

| Variable | Production rule |
| --- | --- |
| `TOKEN_SECRET` | Required, ≥ 32 random characters. Rotating it signs everyone out. |
| `DATABASE_URL` | Required; not the local default. |
| `STORAGE` | `pg` (default). `memory` is refused in production and staging. |
| `PORT`, `HOST` | Listen port (default 4000) and bind address (default `0.0.0.0`) of the API (`apps/api/src/index.ts`). |
| `APP_VERSION` | Version string returned by the health endpoints (default `0.1.0`); set it per release if you want it to be meaningful. |
| (no variable) | The API needs outbound HTTPS to `api.pwnedpasswords.com` to refuse breached passwords (ADR-031). Without it every sign-up and password change waits up to 2 seconds, then goes through, and "Breached-password check failed" is logged. |
| `PASSWORD_PBKDF2_ITERATIONS` | Optional. PBKDF2-SHA512 work factor; unset uses the 210,000 default (`packages/domain/src/auth.ts`). The schema rejects values under 1000, and deployed boot refuses any value under 210,000. |
| `CORS_ALLOWED_ORIGINS` | The web origin(s); localhost is refused in production. |
| `BILLING_MODE` | `disabled` (default), `simulated` (no payment; refused in production), or `stripe` (configured provider). |
| `ORGANIZATION_CREATION` | `admins_only` or `self_serve`. Unset: `admins_only` in staging and production, `self_serve` in development and test (ADR-041). Under `admins_only` a platform admin creates each employer's organization and adds its people. |
| `BILLING_WEBHOOK_SECRET` | Unset ⇒ the billing webhook answers 503 to everything. |
| `AUTH_RATE_LIMIT_MAX_REQUESTS` | Login attempts per IP+email per 15 minutes (default 10). An IPv6 address counts by its /64 in this and in every other limit. Sign-ups per IP are allowed twice this (default 20). Unsuccessful sign-ins from one IP, whatever the email, are capped at twice this (default 20 per 15 minutes, GAP-007); successful ones do not count. |
| `AUTH_ACCOUNT_FAILURE_MAX` | Failed sign-ins per account (any address) per 15 minutes before 429 (default 50). |
| `RATE_LIMIT_MAX_REQUESTS` / `RATE_LIMIT_WINDOW_MS` | Global limiter per signed-in account (per address when anonymous); default 300 per minute. |
| `TRUST_PROXY` | **Required behind a load balancer** (e.g. `1`): otherwise every anonymous client shares the proxy's address and one rate-limit bucket. |
| `LOG_LEVEL` | `info` (default). `debug` and `trace` are refused in production and staging (GAP-227): verbose logs can carry personal data. The compose files set it to `info` unless `LOG_LEVEL` is exported (GAP-227). |

`apps/api/src/index.ts` refuses to start in a deployed environment when a **checked**
rule is broken and prints which ones (`productionConfigProblems()` in
`packages/config/src/env.ts`). Checked at boot: `TOKEN_SECRET` (present, at least 32
characters, not a published test secret), `DATABASE_URL` (not the local default, not the
transaction pooler, Supabase project ref and `sslmode=verify-full` when hosted), `STORAGE`
(not `memory`), the PBKDF2 iteration floor, HTTPS `APP_URL` when email or Stripe is on, `LOG_LEVEL`
(not `debug` or `trace`) and, in production only, localhost CORS and `BILLING_MODE=simulated`. Staging may simulate
billing and allow a localhost origin. Deployed boot also refuses an unset `TRUST_PROXY`
(set the proxy hop count, or `false` when clients connect directly), and every environment
refuses a zero or negative `AUTH_RATE_LIMIT_MAX_REQUESTS` or `RATE_LIMIT_*` value (GAP-072).
Also checked: `EMAIL_PROVIDER=brevo` needs `BREVO_API_KEY` and `EMAIL_FROM`; `BILLING_MODE=stripe` needs `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` and at least one `STRIPE_PRICE_*` id, all distinct (`stripeConfigProblems()`, which `apps/api/src/server.ts` also runs outside deployed environments), and in production a test-mode (`sk_test_`/`rk_test_`) key is refused; a `BILLING_WEBHOOK_SECRET` that is the published test secret is refused. **Not checked at boot:** that `BILLING_WEBHOOK_SECRET` is set at all (unset means the billing webhook answers 503); set it deliberately.

**Server timeouts** (GAP-070, fixed in code): a connection silent for 10 s is closed, a whole
request must arrive within 60 s (a 5 MB upload at about 1 Mbit/s), and idle keep-alive
sockets close after 5 s.

### File storage and scanning

| Variable | Rule |
| --- | --- |
| `FILE_STORAGE` | `local` (default) or `s3`. It also holds the records of erased accounts, so use `s3` where losing the host must not lose them (ADR-024). The key needs the right to list the bucket |
| `FILE_STORAGE_DIR` | Local folder; defaults to a folder in the OS temp directory, which is lost when a container is recreated. Set it to a mounted volume |
| `S3_ENDPOINT`, `S3_REGION`, `S3_BUCKET`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` | Required together when `FILE_STORAGE=s3` (Oracle Object Storage per ADR-020); a half-configured set is refused |
| `CLAMAV_HOST`, `CLAMAV_PORT` (default 3310) | ClamAV daemon. Unset: deployed environments refuse every upload with 503; development and tests store files marked `not_scanned` |
| (no setting) | Size limits are per purpose in `FILE_PURPOSE_RULES` (`packages/domain/src/files.ts`); the route body limit is the largest of them |

The Oracle and Coolify compose files set these: a `clamav` service (`clamav/clamav-debian:1.4`, no published port, `internal` and `egress` networks so it can fetch signatures), `CLAMAV_HOST=clamav`, and `FILE_STORAGE_DIR=/var/lib/talentsphere/files` on the `files_data` volume. `FILE_STORAGE` defaults to `local`; set it and the five `S3_*` values to use object storage (ADR-039). clamd takes a few minutes to load its signatures on first start, and uploads answer 503 until it does; check with `docker compose exec clamav clamdscan --ping 1` (the image ships `clamdscan`; not run here). Proven only on a running staging host (ADR-025, GAP-054).

### Settings declared but not read

`APP_NAME`, `API_URL`, `LOG_FORMAT`, `DIRECT_URL`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`,
`SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_JWKS_URL`, the `SUPABASE_BUCKET_*` names and the
`AI_*` flags (`AI_ENABLED`, `AI_FREE_USER_PAID_INFERENCE`, `AI_CLOUD_FALLBACK_ENABLED`, `AI_REQUEST_TIMEOUT_MS`) are in the schema but no code reads them (16 names, searched again on 2026-12-24). `SUPABASE_SERVICE_ROLE_KEY` is mentioned only by the client-secret scan (`scripts/check-client-secrets.mjs`) and CI, never as configuration. Setting them has no
effect; in particular `AI_ENABLED=false` does not disable AI routes (GAP-071).

### Database

- The API holds a PostgreSQL session advisory lock for its entire
  lifetime (`pg_try_advisory_lock(718201, 1)`). A second API process against
  the same database refuses to boot, rather than serving a stale read model.
  If the lock session is lost, API traffic answers 503 and the process shuts
  down with exit code 1, so that its supervisor restarts it (`lifecycle.ts`).
  This is a **single-writer enforcement**, not horizontal scaling support.
- The worker checks `public.worker_health.last_seen_at` between claim cycles and writes a heartbeat when ten seconds have elapsed; long batches can delay the write.
  Admin health diagnostics mark the queue degraded if the last heartbeat
  is more than 45 seconds old, missing, or unavailable. Monitor stale
  heartbeats and `background_jobs` retry/dead records. An API health liveness
  response alone does not establish worker processing. The container's own health check
  (`apps/worker/src/health.ts`) allows two minutes; Compose shows an unhealthy container
  but does not restart it.
- For ordinary local PostgreSQL, apply migrations with `pnpm db:migrate` (`scripts/migrate.mjs`: one transaction per
  file, `schema_migrations` ledger, re-running is a no-op). CI applies all migrations to
  an empty database and re-runs the runner on every push. Hosted Supabase must use the separate [migration gate](../engineering/HOSTED_SUPABASE.md#hosted-supabase-migration-gate-and-dependency-audit); the local runner refuses it.
- Migration `00043` builds a case-insensitive unique index on `users.email`; on a database
  that already holds two emails differing only by case it fails — de-duplicate first.
- **Rows changed directly in SQL are seen by the API only after a restart** (the read
  model is hydrated at boot).
- Bootstrapping the first platform admin: no API route can create one (sign-up offers
  candidate and recruiter only; role changes need an existing admin). Add the role in SQL
  — `UPDATE public.users SET roles = array_append(roles, 'platform_admin') WHERE lower(email) = lower($1);`
  — then restart the API. Do the same for the second one: the API gives the role only when
  two platform admins agree (BR-068, GAP-375), so one admin alone cannot add another.
- Background-job retention: terminal jobs older than 7 days are purged opportunistically;
  one-time codes and reference tokens are stripped from a job's payload when it finishes.

### What survives a restart

The core loop — accounts, profiles, organizations and members, skills, jobs,
applications, evidence, work history, references, open email challenges,
notifications and notification preferences, and messaging — and background jobs. Dedicated SQL stores also persist account metadata, erasure requests, saved searches/jobs, application drafts, job alerts, professional connections, admin audit, flags and billing (see the store list in [`DATABASE.md`](../engineering/DATABASE.md)). Remaining ephemeral routes keep state in process memory and are labelled with
the response header `x-talentsphere-durability: ephemeral` (registry:
`apps/api/src/durability.ts`; admin health diagnostics report the split).

**Erasure requests** are stored in `data_erasure_requests`
(`apps/api/src/storage/erasure-store.ts`), and a lock on the account's row puts
requests made at the same moment in order. The person's own "erase now" call is a
separate route. The clocks are
decided ([ADR-024](../engineering/DECISIONS.md#adr-024--erasure-clocks-and-legal-text-issue-45-ssot-dor-017)):
a request can be cancelled for 14 days (`GDPR_GRACE_PERIOD_DAYS`) and must be
complete within 30 days of the request (`ERASURE_COMPLETION_DAYS`, returned as
`completeBy`). Since ADR-044 an hourly sweep inside the API process carries
out every request whose window has ended and finishes interrupted runs; a
failure is logged as `scheduled erasure failed; will retry`. The same sweep
deletes records that are past their time ([DATABASE](../engineering/DATABASE.md#data-lifecycle-and-privacy)).
Watch the API log for that message; a request still `grace_period` or
`processing` more than a day after its window is an incident. The sweep runs
only while the API runs, and not with `NODE_ENV=test`.

### Transactional email (opt-in)

Brevo is the only provider. Set `EMAIL_PROVIDER=brevo`, `BREVO_API_KEY`
(server/worker secret), `EMAIL_FROM` (a sender authenticated in Brevo), optional
`EMAIL_FROM_NAME` / `EMAIL_REPLY_TO`, and an HTTPS `APP_URL` in both the API
and worker environments. An unrecognised `EMAIL_PROVIDER` is a startup error,
never a silent fallback. **Configured does not mean delivered:** the API reports
durable enqueue; the worker records only that Brevo *accepted* the message
(`messageId` logged). Delivery, bounce and block events are not consumed yet
(no webhook route or table), and Brevo has no idempotency key, so a retry after
a timeout or a lost answer can send a duplicate (at most five attempts then). When Brevo is down, the
worker tries for about 6 minutes (work-email code), 15 minutes (password reset)
or 9 hours (reference request); after that the job is `dead` and the person has
to ask again. The provider response can still be rejected,
delayed or bounced. Validate sender
DNS, delivery and bounce monitoring in staging before claiming issue #44 closed.
With no configuration, deployed creation endpoints fail closed with 503.

### Account metadata and secret handling

User settings and export requests are stored in `user_settings` and
`data_export_requests`. AI keys can no longer be saved,
and the hourly sweep deletes any that were (ADR-056). `BYO_AI_KEY_ENCRYPTION_KEY`
is not read any more and can be removed from a deployment.
What an account erasure deletes and what it keeps is in
[DATABASE](../engineering/DATABASE.md#data-lifecycle-and-privacy).

### Data export

`POST /api/v1/settings/export` returns a JSON snapshot inline. Evidence
and applications are selected by the candidate **profile** ID; no fabricated
user/profile fallback is emitted. The snapshot includes skill freshness
records and every résumé export of the person's résumés, including deleted
ones, and since ADR-043 a section for every other durable store that erasure
clears (saved jobs and searches, alerts, career goal, connections, uploaded
file metadata, drafts, enrolments and certificates, assessments, imports,
organization memberships, billing, erasure requests, sign-in attempts, and the
safety reports and appeals the person wrote, without who decided or the moderator's note), so an access request
answers what erasure would remove (GAP-213;
`tests/integration/data-export-coverage.test.ts`). CSV is refused with 503 until genuinely
implemented; no dead `downloadUrl` is returned. This is a partial snapshot:
data in non-durable modules is not a complete statutory export. Full export
coverage, retention and downloadable archive policy remain release gates.
The JSON metadata deliberately makes **no statutory compliance claim** while
the archive contains only a subset of personal data.

### Transactional email operational gate

The Brevo adapter is present and **opt-in**, not proof of mailbox delivery.
Before enabling public verification, authenticate the sender domain in Brevo
(SPF, DKIM, DMARC records at the DNS host), install
`EMAIL_PROVIDER=brevo`, `BREVO_API_KEY`, `EMAIL_FROM`, and `APP_URL` in the
API and worker secrets, send both code and referee-link emails to real staging
mailboxes, and record delivery, bounce and failure evidence. For a first check
with the same configuration, build the worker and run
`node apps/worker/dist/email/send-test.js <your mailbox>`: it sends one message
of each template with placeholder values and prints only Brevo's acceptance.
The deploy compose files pass the email variables to both services. Never put sample
one-time tokens or provider credentials in GitHub evidence. Pending delivery is
not successful delivery. Without approved provider configuration, deployed
verification creation refuses requests; do not relabel that as delivered.

### Target database preflight (read-only)

Run from the repository root with `DATABASE_URL` pointing **only** at the
intended target. Output contains check identifiers and counts, not personal
records or secrets; nonzero exit status blocks promotion.

```sh
# Before applying migration 00043 on an EXISTING populated database:
node scripts/release-preflight.mjs --mode=pre-00043
# After applying all migrations; also run in CI against clean Postgres:
node scripts/release-preflight.mjs --mode=schema
# On staging/production, from an external monitor after the worker is running:
node scripts/release-preflight.mjs --mode=operational
```

The pre-00043 run detects case-folded email duplicates, active-application
collisions and candidate IDs with no corresponding user record. Resolve conflicts
under an approved backfill plan, **not by deleting rows automatically**. The
schema run detects changed applied SQL, missing 00043/00049, required indexes,
foreign-key targets, and sensitive-table RLS enablement. The operational run
also fails on stale worker heartbeat (45 seconds), queued jobs overdue by five
minutes, or terminal job failures within the past hour. Wire the nonzero exit
status to an external monitoring/alerting service; running the script once
creates no ongoing alerts. It checks RLS is enabled, **not** that hosted roles,
grants and all policies prove cross-tenant isolation.

Never point the script at a database the owner has not approved, and record the
environment, mode, commit and result without the connection string.

These checks do **not** demonstrate an actual populated-database upgrade,
backup/point-in-time restore, load or cold-boot performance, HTTPS reverse
proxy, multi-replica admission, rolling deploy or incident response. Capture
separate staging evidence and operator approval before closing #46 or #47.

### Logs and alerting

- Pino JSON logs with redaction of credentials and tokens.
- Refused requests (4xx) log at `info` as `API request rejected` with status and code;
  server faults (5xx) log at `error` as `API request failed` with the stack. **Alert on
  error-level logs**: they now mean something is broken.
- Every response carries `x-request-id`; error bodies carry the same id as `request_id`.

### Health

- `/health` — liveness. `/api/v1/health` — adds environment. Both are exempt from the rate limiter, so a load balancer's polling can never throttle the API into looking dead.
- `/ready` — readiness: a live database round trip (2 s budget, result cached 1 s), answering ready or not ready; 503 when the writer lease is lost or a write got no answer. The worker is not a dependency. Both Caddyfiles (`deploy/oracle/Caddyfile`, `deploy/coolify/Caddyfile`) proxy `/health` and `/ready` to the API, so an uptime monitor on `https://<domain>/ready` sees the API's answer (GAP-100, closed).
- `GET /api/v1/admin/health-diagnostics` (platform admin) — storage mode, database
  reachability (a live round-trip), queue status and active job count, and how many routes
  are durable. Worker liveness uses the database heartbeat and flags an absent or stale worker.
  Also monitor overdue queued and failed/dead jobs; health is not a delivery receipt.


### Stripe configuration and troubleshooting

`BILLING_MODE=stripe` requires `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` and
at least one distinct configured `STRIPE_PRICE_*` ID. The six optional catalog
keys cover candidate pro, recruiter starter and recruiter enterprise, monthly
or yearly. Deployed return links require HTTPS `APP_URL`; production refuses
Stripe test-mode keys. The server chooses prices and checks plan role eligibility.
Provider price amounts/currency are external configuration and must be reconciled
with the domain catalog before release.

Register the callback path `/api/v1/billing/stripe-webhook` for the events handled
by `normalizeEvent`: checkout completion, subscription created/updated/deleted,
invoice paid/payment_failed and charge refunded. The generic `/billing/webhook`
uses a different signature. Portal setup is external. A checkout redirect alone
is not subscription confirmation; inspect persisted subscription/events and
provider logs. Watch superseded subscriptions, webhook throttling and failed
post-commit event enqueue. Disputes and voided invoices remain unsupported.

### Common local failures

| Symptom | Check |
| --- | --- |
| Missing workspace export or stale behavior | API/worker import existing `dist`; operator rebuild required after source changes |
| Database boot failure | `DATABASE_URL`, schema/ledger and storage mode; no automatic memory fallback |
| Second API refuses boot | Existing session advisory writer lease; do not launch another writer |
| Sessions expire after every restart | Stable private `TOKEN_SECRET`; do not use published test keys |
| Queue degraded despite API liveness | Heartbeat age, long claim batch, database reachability, retry/dead records |
| Email route returns 503 | Deployed provider configuration and durable enqueue; sender/delivery require separate evidence |
| Checkout unavailable | Billing mode, server catalog IDs, secrets and account role; never supply a client-controlled price |
| Changes made directly in SQL do not appear | Restart/re-hydrate the API for core read-model records |

The AI flags are parsed by a strict true/false parser (`envBoolean` in
`packages/config/src/env.ts`), but no code reads them (see "Settings declared but not
read"). The flags do not establish a connected paid model provider.

## 10. Project maintenance tooling

`clean-reinstall.bat` starts `clean-reinstall.ps1`, a Windows script that finds the projects in a folder, cleans their dependency and output folders, and installs or builds them again. It is a local convenience, not a way to run the product. `powershell.exe -NoProfile -File .\clean-reinstall.ps1 -Help` lists its options.

- `-DryRun` cleans and installs nothing, but it still writes a log file.
- A run with an operation option does not ask for confirmation; only a run without any does.
- The batch file starts PowerShell with the execution policy bypassed for that process.
- Its log hides some secret patterns, not all private data.
- Its tests are `tests/run-tests.ps1`. They create and delete files, and CI does not run them.
