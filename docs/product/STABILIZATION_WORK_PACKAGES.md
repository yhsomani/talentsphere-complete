# Stabilization work-package packet: WP-01 and release-scope reconciliation

> **Status:** Proposed implementation/control packet, not founder approval, except §3.5: the owner approved that release list on 2026-12-22 and PRD §8 records it.
> **Latest repository baseline:** `main` at `dd1a8cb9c84b5f411b0fed4879617fe42a18b99d` (2026-12-21, after PR #400: request-log fix and documentation; no change to the work packages, the ruleset or release scope). Previous baseline: `2ad1143bb934a65b482263ab1faca51738b447d6` (after PR #397). Earlier application-source checkpoints remain dated source reviews; the current workflow evidence is summarized in §1.4.
> **Authority:** PRD §8 owns release membership; FEATURE_REGISTRY owns feature IDs; JOURNEY_REGISTRY owns journey identities and contracts; IMPLEMENTATION_TRACKER owns task status; OPERATIONS §8 owns release acceptance evidence; GitHub ruleset settings determine actual merge enforcement.

## 1. Purpose and non-goals

This packet coordinates the first implementation increment requested in the 2026-12-20 owner assessment. It does not create a parallel backlog, invent identifiers, ratify scope, mark a journey complete, change an approved business rule, run a production migration, or enable production services.

The existing work items remain authoritative:

| Work package | Existing owner | Tracker / issue | This packet's contribution |
| --- | --- | --- | --- |
| WP-01 Repository protection | Founder | T-085 / GAP-263 | Exact Main ruleset configuration and post-save verification procedure |
| WP-02 Release scope | Founder / Product | PRD §8 / T-100 | Evidence-based candidate feature/journey map and founder decision record |
| WP-03 Database and recovery | Engineering + Founder for staging | T-003 / T-004 / issues #46 / #47 | Safe rehearsal evidence checklist; no target database touched |
| WP-04 Core journeys | Product + QA | T-010 / T-100 / J-02, J-03, J-04, J-27 | Candidate acceptance matrix and traceability contract |
| WP-05 Operations/legal | Founder + Operations | T-001 / T-002 / T-004, issues #44, #45, #47 | Owner-action register and evidence standards |

## 1.1 Earlier implementation checkpoint (main `d2a191f`, 2026-12-20)

A targeted source recheck was performed against this exact main revision. These are implementation facts, not release acceptance:

| Area | Current source evidence | What remains unproven or owner-gated |
| --- | --- | --- |
| Scheduled privacy sweep | `apps/api/src/server.ts` exposes due-erasure and retention-purge operations and schedules the sweep outside tests; `tests/integration/privacy-sweep.test.ts` covers the cancellation window, cancelled requests and retention purge. | Counsel approval, published terms, monitored privacy/security contacts, backup-retention boundaries and production lifecycle evidence remain open under T-002 / issue #45. |
| Worker liveness and queue handling | `apps/worker/src/index.ts` writes the PostgreSQL `worker_health` heartbeat; `apps/worker/src/loop.ts` refreshes it while idle or processing; `apps/worker/src/claim.ts` contains bounded leases, handler timeouts, retry/backoff and dead-letter handling. | Staging detection, alert delivery, real worker outage/recovery evidence, load/soak and backup/restore remain owner/operations gates under T-004 / issue #47. |
| Transactional email | Brevo is the selected provider (ADR-018); worker email handlers and provider adapter/configuration exist. | Owner-provisioned account, authenticated sender DNS, API/worker secrets and real staging mailbox delivery remain open under T-001 / issue #44. Provider acceptance is not mailbox-delivery proof. |
| Core persistence architecture | ADR-017 records ratification of the Fastify/PostgreSQL architecture and ADR-015 core-persistence direction. | T-003 / issue #46 remains open for a populated-database rehearsal of migration 00043, including data collision, backfill, permissions and recovery evidence. |
| Challenge evaluation | `packages/domain/src/assessment.ts` explicitly records submissions as unexecuted, unverified evidence with score 0 and no XP. | Keep this fail-closed behavior. A real executor, sandbox review and approved scoring/provenance policy are not established by the current implementation (T-013 / issue #49). |

The exact main CI run [50617792631](https://github.com/yhsomani/talentsphere-complete/actions/runs/50617792631) completed successfully on `d2a191f`, including both the Verify job and production dependency audit. That is repository CI evidence only: it does not prove staging, live provider delivery, populated-database migration, legal approval, restore, or an independent PR review.


## 1.2 Latest main and PR #392 verification evidence

The current repository head is `05997f2a5980b37cdaa1c755dc0c3e8b1fe7e7f3`. PR #392 (`f5183098ed20539ba97d3b4f9dd81f4310dd4612`) merged at 2026-12-20 17:05:57 UTC. Its PR CI [50652875512](https://github.com/yhsomani/talentsphere-complete/actions/runs/50652875512) passed Verify and Dependency audit; docs governance [50652875508](https://github.com/yhsomani/talentsphere-complete/actions/runs/50652875508) passed. Post-merge main CI [50654405380](https://github.com/yhsomani/talentsphere-complete/actions/runs/50654405380) passed Verify and Dependency audit; agent governance [50654405365](https://github.com/yhsomani/talentsphere-complete/actions/runs/50654405365) and docs governance [50654405349](https://github.com/yhsomani/talentsphere-complete/actions/runs/50654405349) passed.

These workflow results do not close external release gates. GitHub reports no submitted review records for PR #392; its PR-specific Agent review gate concluded neutral after the PR closed, and the successful Codex review-request workflow is not proof of a completed review. The push-triggered review-gate workflow on main is not PR review evidence. The main branch remains unprotected (`protected: false`; issue #388 remains open). The populated-database rehearsal, staging/restore drill, Brevo mailbox verification, legal/privacy approval and exact release-scope ratification remain outstanding.

This section refreshes repository evidence only. It does not change the proposed status of this packet, ratify release membership, or mark any owner-gated task complete.

## 1.3 Latest main and PR #393 review/CI evidence

The latest main commit at this snapshot is `d63153653c4861bfe6d985731455b3f611c03cea`, merged from PR #393 at 2026-12-20 18:16:06 UTC. Main CI [50661928396](https://github.com/yhsomani/talentsphere-complete/actions/runs/50661928396) was in progress when checked: Dependency audit passed; Verify had reached its End-to-end, accessibility and performance step. Agent governance [50661928351](https://github.com/yhsomani/talentsphere-complete/actions/runs/50661928351) and documentation governance [50661928310](https://github.com/yhsomani/talentsphere-complete/actions/runs/50661928310) passed on the same SHA.

PR #393 has no submitted GitHub review records. The Codex review attempt failed because the review usage limit was reached; this is not an independent review. The repository's Main ruleset remains disabled and `main` reports `protected: false` (issue [#388](https://github.com/yhsomani/talentsphere-complete/issues/388)). The AI Gateway fallback remains blocked by the missing owner-configured `AI_GATEWAY_MODEL` variable (issue [#390](https://github.com/yhsomani/talentsphere-complete/issues/390)). These are separate from the proposed WP-01 settings procedure and owner action.

This evidence refresh does not ratify release membership, complete a review, change work-item statuses or prove staging/production acceptance.

## 1.4 Latest main after PR #397 (2026-12-21)

Main advanced to `2ad1143bb934a65b482263ab1faca51738b447d6` through the documentation-only merge of PR #397. This supersedes the repository-baseline metadata in §1.3; the earlier source checkpoints and PR #393 evidence remain dated historical records.

- The documentation governance workflow completed successfully on this SHA: [run 50667812620](https://github.com/yhsomani/talentsphere-complete/actions/runs/50667812620).
- Agent governance validation completed successfully on this SHA: [run 50667812603](https://github.com/yhsomani/talentsphere-complete/actions/runs/50667812603).
- Main CI [run 50667812511](https://github.com/yhsomani/talentsphere-complete/actions/runs/50667812511) was still `in_progress` when queried. Do not report this baseline as a full CI pass.
- The GitHub branch API still reports `main` as `protected: false`. WP-01 remains blocked until the owner/admin configures and verifies the Main ruleset.
- The tracked documentation tree contains 223 files under `docs/` (205 Markdown/MDX) and 242 Markdown/MDX files repository-wide; the exact method is in [DOCUMENTATION_INVENTORY.md](../history/consolidated-2026-12/DOCUMENTATION_INVENTORY.md).

This refresh changes no approved feature/journey scope, business rules, database migrations, production configuration or deployment state. PRD §8 remains in stabilization mode; the exact owner-approved GA F-ID/J-ID list had not been recorded at that time (it was approved on 2026-12-22, §3.5). CI and documentation checks do not close the owner-controlled staging, legal, database-rehearsal, provider-delivery, restore or independent-review gates.


## 1.5 Latest main after PR #400 (2026-12-21)

Main advanced to `dd1a8cb9c84b5f411b0fed4879617fe42a18b99d` through PR #400 (request-log fix, deploy README and test evidence). This supersedes the repository-baseline metadata in §1.4, which stays as a dated record.

- Main CI [50730490377](https://github.com/yhsomani/talentsphere-complete/actions/runs/50730490377), documentation governance [50730490447](https://github.com/yhsomani/talentsphere-complete/actions/runs/50730490447) and agent governance [50730490392](https://github.com/yhsomani/talentsphere-complete/actions/runs/50730490392) completed successfully on this SHA (read 2026-12-21).
- PR #400 had no independent review: Codex reported its usage limit, and the PR's Agent review gate failed ("Independent review incomplete"). The owner merged it.
- `main` still reports `protected: false` and ruleset 25351558 is `disabled`; WP-01 remains blocked on the owner/admin.
- A full local run of that commit (Vitest 1,880, PostgreSQL 118, Playwright 361, all passed) is recorded in [TESTING.md](../quality/TESTING.md). It is not staging or release evidence.

## 2. WP-01 — Main ruleset configuration specification

### 2.1 Current inspected state

Rechecked at main `d2a191f` on 2026-12-20, the repository API reports `protected: false`. Ruleset `25351558` ("Main") has `enforcement: disabled`, no included refs, and only two configured rules: `deletion` and `non_fast_forward`. There are no bypass actors.

This is configuration evidence from the GitHub API at the source baseline above. It is not evidence that the ruleset is effective. The successful push CI run on `d2a191f` does not replace active branch protection or PR-specific review enforcement.

### 2.2 Target configuration

Configure the existing Main ruleset as follows. Use the UI/API's exact equivalent options; do not guess check names.

| Setting | Required value | Verification |
| --- | --- | --- |
| Target | Branch | Ruleset target shows Branch |
| Enforcement | Active | Ruleset reports `active`, not disabled/evaluate |
| Include refs | `refs/heads/main` | Ruleset ref condition includes only main |
| Pull requests | Required | Direct pushes to main rejected; PR required |
| Required approvals | At least 1 independent approval | A non-author reviewer can approve; author/automation cannot self-satisfy |
| Stale approvals | Dismiss or require approval after latest push | Push after approval invalidates that approval |
| Conversation resolution | Required | Unresolved review threads prevent merge |
| Required checks | Exact check-run names below | Each check is seen on a test PR head and required by the ruleset |
| Up-to-date | Require branch up to date before merge | Base advance triggers revalidation |
| Force push | Blocked | Force-push attempt rejected |
| Deletion | Blocked | Main cannot be deleted |
| Admin bypass | None for ordinary changes; any emergency bypass must be explicit, narrow and audited | Effective bypass actors listed and reviewed |

### 2.3 Required check-run names

Configure these exact names after confirming them in GitHub's required-status-check picker for a current test PR:

1. `Verify (lint, types, tests, build, E2E)` — CI verify job.
2. `Dependency audit` — CI production dependency audit job.
3. `Agent review gate` — separate check published by the trusted default-branch `.github/workflows/agent-review-gate.yml` after a PR CI `workflow_run`.

Do not configure workflow names (`CI`, `Agent review gate`) where GitHub expects check-run names unless the picker presents exactly that name. The internal CI job keys are `verify` and `audit`; the emitted check names are the two values above. The trusted review-gate check is named `Agent review gate`, not `Publish trusted exact-head review check` (that latter is a job display name).

The `Agent review gate` check is PR-event-specific. A push-triggered run on main does not represent a PR review: the `verify` job is skipped on push. Do not use a green push-run as evidence that a PR was independently reviewed.

### 2.4 Enablement sequence

1. Open the repository's Main ruleset (link in T-085).
2. Restrict its ref condition to `refs/heads/main`.
3. Set enforcement to Active.
4. Configure PR, independent approval, stale-review dismissal, conversation resolution, up-to-date and force-push/deletion protections.
5. Add the exact check-run names from §2.3 as required checks.
6. Save.
7. Re-read the ruleset via GitHub and record its JSON evidence (enforcement, ref include, rules, bypass actors, required checks).
8. Verify `GET /branches/main` reports `protected: true`.
9. Open a disposable test PR and demonstrate: each check is attached to the exact head; a stale head/base invalidates the review gate; missing/failing checks block merge; no approval blocks merge; a subsequent independent approval plus green checks permits merge; force push and deletion remain blocked.
10. Remove the test PR without merging it to main; record the test artifact/run and final effective configuration.

**Owner gate:** this GitHub connection can read the ruleset but has no ruleset-write operation. No settings have been changed by this PR. T-085 must stay BLOCKED until the founder or an administrator performs and verifies the above steps.

## 3. WP-02 — Candidate release-scope reconciliation proposal

### 3.1 Authority and decision status

The owner approved the first release list in §3.5 on 2026-12-22, and [PRD §8](PRD.md#approved-first-release-2026-12-22) records it. The map in §3.2 to §3.4 is the earlier, wider candidate set and is kept as background. The 173 feature entries and 28 journeys are inventories/contracts, not a release commitment. The table below is that *candidate set*, not GA, NEXT or approved scope.

### 3.2 Candidate capability-to-ID map

Existing IDs only. Mapping is provisional and must be checked against the detailed feature contracts, current code, business rules, parked flags, durability declaration and tests before ratification.

| Capability | Candidate existing feature IDs | Journey linkage | Current evidence / caution |
| --- | --- | --- | --- |
| Identity and account lifecycle | F-01, F-12, F-15, F-21 | J-02, J-03, J-04 | Auth/account baseline exists; account recovery delivery depends on owner-provisioned Brevo setup (T-001). |
| Candidate career record | F-12, F-13, F-26, F-52, F-94, F-96 | J-01, J-02, J-26 | Profile, résumé, portfolio, work-history and evidence pieces exist with mixed lifecycle; do not claim one integrated verified profile without evidence linking. F-52 is certificate proof, not a universal skill-verified badge. |
| Candidate skills and practice | F-07, F-08, F-84, F-91 | J-01, J-26 | Learning/challenge capability exists; code submissions are not executed as real interview assessments; no external AI provider is implied. |
| Jobs and job detail | F-04, F-25 | J-02, J-03 | Job browse/detail paths are present; discovery/match explanation must be evidenced at the UI and API boundary. |
| Recruiter organization and job authoring | F-05, F-06, F-37 | J-03, J-04, J-27 | Basic org/job creation and pipeline exist. Team invitation/member management and full hiring-manager journey remain incomplete. |
| Application lifecycle | F-36 and the application behavior under F-04/F-06 | J-02, J-27 | Draft and transition behavior exists, but J-02 contract gaps include profile-completeness policy, draft race/failure recovery, reapplication policy and job closure. |
| Communication and notices | F-10, F-14 | J-02, J-03, J-04 | In-app messaging/notification paths exist; real transactional email requires Brevo account/DNS/secrets and staging mailbox proof. |
| Admin safety and trust | F-17, F-24 | J-03, J-04 | Selected admin/moderation APIs exist; complete role/tenant route matrix remains an open security requirement. |
| Platform settings and privacy | F-15, F-17, F-21 | All included journeys | Settings and data lifecycle must meet legal/owner decisions; legal text and contacts remain owner-gated (T-002). |

**Do not include automatically:** F-16 billing (ADR-027 is free-only launch); F-64/65 LinkedIn import unless the specific source format is implemented and approved; F-88/93/102 interview/screening features until the selected Judge0 executor and scoring/trust decisions are actually available (ADR-021); reputation/social/institution/creator commerce families; or API-only/parked modules simply because endpoints exist.

### 3.3 Journey release candidate

| Journey | Target terminal outcome | Current registry status | Candidate release disposition |
| --- | --- | --- | --- |
| J-01 Learn → Prove → Showcase | Portfolio with verified signals | Partial | Defer as a complete journey until project/evidence integration is reachable and tested |
| J-02 Apply → Track → Hire | Offer accepted / hire recorded | Partial | Primary candidate for the first candidate-to-recruiter loop; do not call complete until all acceptance criteria pass |
| J-03 Post → Source → Hire | Offer extended | Partial | Primary recruiter-side candidate; sourcing/talent pools and complete recruiter UI remain gaps |
| J-04 Org Setup → Team → Launch | First hire | Partial | Include only if org membership/invites and owner/admin controls are proven; currently partial |
| J-27 Hiring Manager → Assess → Hire → Track | Post-hire outcome | Partial | Keep deferred from the initial core loop unless dedicated hiring-manager flows and real assessment are approved |
| J-26 Career Switcher | Role transition confirmed | Partial | Differentiating follow-on; transition plan and completion record are not fully built |

### 3.4 Founder decision required

The founder should record exactly one release choice per mapped item in PRD §8: `GA`, `NEXT`, `LATER`, `DEFERRED` or `OUT_OF_SCOPE`, plus named release, rationale, date, approver, dependencies and accepted limitations. The scope must reference the precise existing feature and journey IDs, not labels alone. Any mapping dispute or missing capability returns to Product/Engineering for evidence; it must not be resolved by identifier invention or inferred priority.

### 3.5 First-release list (approved 2026-12-22)

> **Approved by the owner on 2026-12-22**, all five recommendations, and recorded in [PRD §8](PRD.md#approved-first-release-2026-12-22) and [ADR-051](../engineering/DECISIONS.md#adr-051--first-release-scope-and-two-application-rules). The text below is the proposal as it was approved. The list is built on one path: a candidate applies, a recruiter reviews, and the candidate is hired. It narrows the wider candidate map in §3.2. Status facts come from [FEATURE_REGISTRY, Implementation status](../registries/FEATURE_REGISTRY.md#implementation-status-2026-12-22) and the "as built" table for J-02 in [JOURNEY_REGISTRY](../experience/JOURNEY_REGISTRY.md).

**The promise of the release:** a person signs up, shows checked work history, and applies for a job; a recruiter posts the job, reviews the application, talks to the person and makes an offer; the person accepts and the hire is recorded.

**Journey in GA:** J-02 only. J-03 and J-04 supply its recruiter side but are not promised as whole journeys: sourcing has no screen, and no screen adds a team member.

**Features in GA (21):**

| Part of the path | Feature IDs | What still has to be finished or accepted |
| --- | --- | --- |
| Account and shell | F-01, F-02, F-03, F-15, F-21 | Real email delivery for password reset (T-001); approved legal text (T-002). Sign-up does not check the email address (GAP-013) |
| Profile and proof | F-12, F-13, F-60, F-84, F-94, F-96 | Real email for work-email codes and referee links (T-001); a résumé cannot be edited in the web app (built since, T-104) |
| Find and apply | F-04, F-25, F-36 | The newest draft edit can be lost in one case (GAP-267); decisions 2 and 3 below |
| Post and review | F-05, F-06, F-56 | A published job cannot be edited on a screen; interviews are a status only, with no scheduling |
| Talk and be told | F-10, F-14 | In-app only, no email notices |
| Safety | F-17, F-24 | Screens to report and moderate exist since 2026-12-22 (T-103). Moderators can suspend the sender of a reported message, and an accepted appeal undoes only the decision appealed. The privacy notice does not mention this access yet (T-002) |

**NEXT:** F-07, F-08, F-09, F-26, F-32, F-52, F-91, F-102 and F-112, with journeys J-01, J-03, J-04 and J-26. F-08 also waits for a real code runner (T-013, ADR-021).

**DEFERRED:** F-16 (ADR-027: the launch is free) and every feature that is parked behind a flag in `parked.ts`. J-27 waits with them, because its interview and assessment steps are parked.

**All other features and journeys:** no decision was made. Under PRD §8 they are not in the release.

**The five decisions, each answered yes to the recommendation:**

| # | Question | Recommendation and reason (approved) |
| --- | --- | --- |
| 1 | Approve the 21 features and J-02 as GA, and the NEXT and DEFERRED groups? | Yes. It is the shortest complete path that already works on screens, apart from moderation |
| 2 | BR-061 requires a profile to be 70% complete before applying. No code enforces it. Build it, or drop it for this release? | Drop it for this release. It adds a barrier, and no rule defines how the 70% is measured in the code today |
| 3 | BR-15 sets a 90-day wait before applying again. No code enforces it (GAP-290). Build it, or change the rule? | Change the rule to match the product: a person can apply again after withdrawing or being rejected. `DECISIONS.md` already records this for withdrawal |
| 4 | Is a report button and a basic moderation screen required before launch? | Yes. Applicants and hiring teams message each other, and today a person can report abuse only through the API |
| 5 | NEXT features such as learning, challenges, portfolio and connections are already on screens. Leave them visible, or hide them until accepted? | Hide them from the menus. Whatever users can see has to meet the release checks. `connections_only` profiles depend on F-09, so that option would be hidden with it |

**What follows:** T-102 hides the NEXT features from the menus, T-103 adds the report button and moderation screen, T-104 covers the two editing gaps in the table, and T-105 tests J-02 against the contract in §5. T-001 (email) and T-002 (legal text) stay with the owner; GAP-013 and GAP-267 stay in the gap register.

## 4. WP-03 — Populated database rehearsal (T-003)

No migration or live database was executed by this change. Use a restored, isolated copy of the intended target database only after the owner confirms its provenance and authorizes the rehearsal.

Record:
- source backup identifier/time, environment, PostgreSQL version and restore verification;
- row counts and case-folded duplicate email preflight for `users.email`;
- migration `00043` exact checksum and Git commit;
- pre/post schema, constraints, unique indexes, foreign keys, grants and RLS state;
- rows affected/backfilled/deduplicated, with all sensitive values redacted;
- migration execution and idempotency;
- rollback feasibility or explicit forward-recovery procedure;
- application smoke and representative referential-integrity checks;
- operator, approver, timestamps and raw log retention location.

Stop without running the migration if the source backup, duplicate-resolution policy, destructive effects or recovery route is unclear. Never rehearse on production.

## 5. WP-04 — Core journey acceptance contract

A launch-candidate journey is accepted only when each included feature has a traceable contract across:

`PRD scope → F-ID → J-ID → user story/use case → BR-ID → preconditions → screen/action → API contract → authorization → state transition → persistence/durability → notification/audit → negative/retry/recovery cases → automated assertions → exact CI/source evidence`.

For J-02, J-03 and J-04 specifically, the candidate acceptance plan must cover:

- identity, role and organization membership preconditions;
- ownership/tenant authorization for every read and write;
- validation, loading, empty, error and offline/network failure states;
- duplicate requests, concurrent transitions and idempotent retry;
- persisted state after API/worker restart and multiple-user isolation;
- job pause/close during application;
- application draft save ordering, recovery and submission race;
- status transition guard and candidate/recruiter visibility;
- message/in-app notice delivery and email dependency honestly represented;
- responsive keyboard and screen-reader operation;
- explicit terminal outcome and exact tests supporting it.

Do not add a new journey ID or claim a terminal outcome based on a route smoke test. JOURNEY_REGISTRY remains the canonical journey contract.

## 6. WP-05 — Owner/external action register

| Existing task | Owner action | Evidence required |
| --- | --- | --- |
| T-001 / issue #44 | Provision Brevo account, authenticate sender DNS, configure secrets in API and worker | Successful staging test mailbox delivery for both verification and referee templates; retry/expiry/redaction evidence |
| T-002 / issue #45 | Counsel review, publish approved privacy/terms and provide monitored privacy/security contacts | Signed approval, published URL/version, real monitored inbox test, approved erasure/retention policy |
| T-003 / issue #46 | Approve and run migration 00043 rehearsal on a restored populated copy | Completed rehearsal report described in §4 |
| T-004 / issue #47 | Provision Oracle staging, one API replica, worker and backup target; perform first restore drill | Staging smoke, heartbeat/queue monitoring, backup inventory and timed database+file restore |
| WP-01 / T-085 | Enable and verify Main ruleset | Effective ruleset JSON plus test-PR evidence described in §2 |

Do not convert these tasks to IMPLEMENTED or VERIFIED because the code/configuration to support them exists.

## 7. Completion rule

No feature is complete for release merely because code or a route exists. The feature's complete user journey must be implemented, authorized, persisted according to its declared durability, tested for negative and recovery paths, and operationally verifiable. The owner-approved release scope controls which features are required; this rule does not silently promote the whole portfolio into GA.
