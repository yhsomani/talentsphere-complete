# Engineering audit, 2026-12-02

> **Status.** Dated report. Measured on `main` at `3e7220a` (merge of PR #162). It follows the external static review the owner pasted on 2026-12-02 and builds on the [council audit](COUNCIL_AUDIT_2026-12-01.md) and the [gap register](../governance/GAP_REGISTER.md). It does not repeat them: a finding already in the register is cited by its ID, and only new findings get a new ID (`FA-nn` here, `GAP-217` to `GAP-224` in the register). Living state moves to the register (§2.16) and the [tracker](../governance/IMPLEMENTATION_TRACKER.md) (T-039). Labels: VERIFIED (reproduced by a run, or read in code and named by file and line), INFERRED, PROPOSED, OWNER (needs Yash's decision under the standing rules).

## 1. Summary

**Result.** Nine findings are new to the register. Four of them were reproduced by running the API in a test harness (§9). The most serious are privacy leaks on the authorization boundary: anyone can read data that candidates restricted.

| Rank | ID | Severity | New or tracked | One line |
| --- | --- | --- | --- | --- |
| 1 | FA-01 | High | Known owner decision (SSOT §27.8 item 8), **not in the register** | Anyone can sign up as a `recruiter` and then read every `recruiters_only` profile, its evidence and its unverified work history |
| 2 | FA-02 | High | **New** | Anonymous search lists the titles, links and descriptions-matches of `connections_only` and `recruiters_only` portfolio projects |
| 3 | FA-05 | High before public launch | Related to SSOT §27.8 item 7, **not in the register** | Any signed-in user can create an organization under any company name and website and post jobs as it |
| 4 | FA-03 | Medium | Noted in a test comment only, **not in the register** | Anonymous read of every endorsement a person received, with endorser ids and notes, ignoring the recipient's privacy |
| 5 | FA-04 | Medium | **New** | Talent pools accept `connections_only` candidates the recruiter cannot see and ids of people who do not exist; the stealth-mode check is dead code |
| 6 | FA-06 | Medium | Refines GAP-041 | Of the ~49 `dispatchJob` call sites, only password reset has a real consumer; its enqueue failure is swallowed after the token is stored |
| 7 | FA-07 | Low | **New** | Endorsement weighting looks up evidence by user id in a map keyed by profile id, so the specialization bonus never applies |
| 8 | FA-08 | Low | **New** | Settings accept and store `twoFactorEnabled` and a third-party `byoAiKey` that nothing uses |
| 9 | FA-09 | Info | Input to GAP-040 | 199 of 298 API routes have no caller in the web app; 20 route modules have none at all |

**What did not change.** The release verdict of the council audit stands: **NOT READY**. The blockers are still the owner operations (deploy, restore drill and file backup, live email, legal text) and GAP-041. This audit adds four privacy fixes (FA-01 to FA-04) that should land before any real candidate data is entered, including a closed beta.

## 2. Scope, baseline and method

| Item | Value |
| --- | --- |
| Baseline | `main` at `3e7220a`, clean tree, branch `claude/project-thread-7ggbzh` |
| Input | The external analysis pasted by the owner. It ran no code; its claims are checked in §3 |
| Route sweep | A script listed every route registration in `apps/api/src/*.ts` (298) and whether its handler resolves a session. Every route that answers without one (51) was read by hand |
| Deep reads | `server.ts` auth, profile, evidence, organizations, password reset, work history and job dispatch; `search-routes.ts`, `endorsement-routes.ts`, `talent-pool-routes.ts`, `portfolio-routes.ts`, `file-routes.ts`, `ai-routes.ts`; `apps/worker/src/index.ts`; `packages/domain/src/{profile,portfolio,talent-pool-intelligence,background-jobs,auth}.ts`; `deploy/oracle/` |
| Web coverage | A script matched every `/api/v1/...` string in `apps/web/src` (99 call sites) against the 298 route patterns |
| Runs | Dependencies installed and packages compiled in a scratch copy outside the repository (the AGENTS.md rule forbids writing build output in the repository). One reproduction test file, 4 tests, passed against `3e7220a` (§9). The full suites were not re-run: this change is documentation only, and the council audit's runs stand |
| Not done | Not every one of the ~24,000 API lines and 55 domain files was read line by line. Modules behind parked flags (`apps/api/src/parked.ts`) were not reviewed. Reticle is not available in cloud sessions; no screen changed, so no UI verification was needed |
| Protected files | None read for change, none changed |

## 3. Checking the external analysis

The external review is accurate at the level it worked (structure, documented limitations). Corrections:

| Claim | Check | Result |
| --- | --- | --- |
| 971 files, 67 migrations | `git ls-files`, `supabase/migrations/*.sql` | Correct |
| 283 test files (99/72/73/32/7) | `*.test.ts` and `*.spec.ts` per folder | 279 test files (98/72/71/31/7); its count included helpers |
| "Event loss after committed writes" (GAP-041) is a P1 data-loss risk | Worker registry, `apps/worker/src/index.ts:42-48` | Overstated. Every dispatched kind except three emails is recorded and then ignored by the worker. Two of the three emails already enqueue directly and fail closed. Only password reset is exposed (FA-06) |
| "Centralised AI service" is missing | `apps/api/src/ai-routes.ts` | Partly. One gateway route file exists, with quota and prompt sanitising, but it calls a local heuristic only. The "intelligence" modules (salary, segmentation, forecast and others) are deterministic rules, not AI (§7) |
| Security gaps: MFA, OAuth, idle timeout | GAP-013 | Already tracked as an accepted pilot risk |
| Authorization tests exist | `tests/security/route-authz-sweep.test.ts` | Correct. It checks that private routes refuse anonymous callers; it does not check what public routes reveal, which is where FA-02 and FA-03 sit |
| Not mentioned | — | The privacy findings FA-01 to FA-05 |

## 4. Findings

Each finding gives the evidence, how to reproduce it, the fix (PROPOSED) and an acceptance test.

### FA-01 Self-chosen recruiter role unlocks `recruiters_only` data (High, OWNER)

- **Evidence (VERIFIED).** `packages/contracts/src/index.ts:116` lets the sign-up body choose `role: 'recruiter'`; `apps/api/src/server.ts:990-1028` stores it with no check. `packages/domain/src/profile.ts:56-57` grants `recruiters_only` profiles to any session with that role. The same role check gates evidence (`server.ts:1589`, `:1639`), unverified work-history roles (`server.ts:6666-6669`) and `recruiters_only` portfolio projects (`packages/domain/src/portfolio.ts:232-238`).
- **Impact.** The `recruiters_only` setting protects nothing. A stranger reads the profile, evidence and every claimed role, verified or not, after one sign-up call.
- **Reproduction (VERIFIED, §9 test FA-01).** A candidate sets `recruiters_only`; an anonymous read gets 403; a new account registered with `role: 'recruiter'` and no organization reads the same profile with 200.
- **Status.** The October audit named it (A08-001/002) and SSOT §27.8 item 8 lists it as an owner decision. It never reached the gap register or the council audit.
- **Fix options (OWNER).** (a) Grant the recruiter view only to members of an organization with a hiring role (ADR-032's `review_candidates`), so the role alone is not enough. (b) Additionally require a verified organization (see FA-05). (c) Keep self-chosen recruiters but treat `recruiters_only` as "signed in". Option (a) is the smallest change that makes the setting mean what it says and keeps the code in `packages/domain`.
- **Acceptance.** A fresh `recruiter` account with no organization gets 403 on `GET /profile/:id`, `/evidence/subject/:id` and `/candidates/:id/work-history` for a `recruiters_only` candidate; a member with `review_candidates` gets 200; a unit test names the domain rule.

### FA-02 Anonymous search leaks restricted portfolio projects (High, new)

- **Evidence (VERIFIED).** `apps/api/src/search-routes.ts:236` skips only `private` projects and restates the visibility rule instead of calling `canViewPortfolioProject`. It never checks the owner's profile privacy either.
- **Impact.** Anyone, signed in or not, can enumerate titles, project URLs (the result subtitle) and ids of `connections_only` and `recruiters_only` projects by searching words in their title or description.
- **Reproduction (VERIFIED, §9 test FA-02).** Two restricted projects created; `GET /api/v1/search?query=Zebracorn&type=projects` with no session returns both. The direct read `GET /portfolio/projects/:id` correctly answers 403, so the two routes disagree.
- **Fix.** Replace the inline check with `canViewPortfolioProject(proj, { userId, roles, isConnected })`, using the same connection lookup as `portfolio-routes.ts:118-121`. No owner step.
- **Acceptance.** A test in `tests/integration/search.test.ts` that anonymous search returns no `connections_only` or `recruiters_only` project, a connected user sees the first, and a hiring-team member sees the second (after FA-01's rule).

### FA-05 Anyone can create an organization under any name (High before public launch, OWNER)

- **Evidence (VERIFIED).** `apps/api/src/server.ts:1933-1964`: any signed-in account, candidate or recruiter, creates an organization with any `name` and `website` and becomes its owner. No domain, email or manual check exists. The schema has no verified flag for organizations.
- **Impact.** A scammer can post jobs as a real employer and collect applications, CVs and contact details. Combined with FA-01, the same account then reads `recruiters_only` profiles. The product's promise is trust, so this is a launch blocker for public sign-up, not for a closed beta with known employers.
- **Status.** SSOT WF-15 and §27.8 item 7 mention an employer domain gate; nothing is built and nothing is in the register.
- **Fix options (OWNER).** (a) Organizations start `unverified`; jobs of unverified organizations are not listed publicly and carry a label; an admin or a domain email check verifies them. (b) For the closed beta only, restrict organization creation to platform admins. Option (b) is one domain rule and no migration.
- **Acceptance.** A candidate account gets 403 on `POST /organizations` (or the job board hides jobs of unverified organizations); a test names the rule.

### FA-03 Endorsements readable by anyone, whatever the recipient's privacy (Medium, new to the register)

- **Evidence (VERIFIED).** `apps/api/src/endorsement-routes.ts:166-190` answers without a session and returns every active endorsement with `endorserId` and `notes`. `tests/security/route-authz-sweep.test.ts:106-109` records it as a known mismatch with the route-authorization doc, which says "any signed-in".
- **Impact.** A `private` profile's endorsements, the people who gave them and their free-text notes are public. Endorsements are in memory, so the exposure is limited to the process lifetime; no web screen calls the route.
- **Reproduction (VERIFIED, §9 test FA-03).** Recipient set to `private`; anonymous `GET /skills/endorsements/recipients/:id` returns 200 with the endorser id and the note.
- **Fix.** Resolve the recipient's profile and apply `canViewProfile`; return the aggregate and omit `endorserId` and `notes` for viewers other than the recipient and admins.
- **Acceptance.** Anonymous read of a `private` recipient answers 403; a permitted viewer sees no `notes`; the sweep test's mismatch comment is removed.

### FA-04 Talent pools ignore `connections_only`, accept unknown people, and stealth mode is dead (Medium, new)

- **Evidence (VERIFIED).** `apps/api/src/talent-pool-routes.ts:201-241` builds the eligibility input with `privacyLevel` defaulting to `'public'` when no profile is found and passing `connections_only` through unchanged; `packages/domain/src/talent-pool-intelligence.ts:134-151` refuses only `private`. `isStealthMode` is read from the profile with `as any`, but no profile field, column or setting holds it (only `server.ts:4018-4020` reads a settings flag "for when it exists").
- **Impact.** A recruiter pools, and runs pool intelligence on the evidence of, a candidate whose profile they are refused (403). Pools fill with ids of people who do not exist. SSOT feature "Stealth Mode" (SSOT line 1733) is promised and not built; the check that would honour it can never fire.
- **Reproduction (VERIFIED, §9 test FA-04).** The recruiter's `GET /profile/:id` answers 403, then `POST /talent-pools/:id/members` for the same candidate answers 201; a random UUID also answers 201.
- **Fix.** Return 404 for an unknown candidate; require `canViewProfile` (or an application to the organization) before adding; record stealth mode as not built in the register rather than relying on dead code.
- **Acceptance.** Both calls above answer 403 and 404 in `tests/integration/talent-pool-intelligence.test.ts`.

### FA-06 GAP-041 is narrower than recorded; password reset is the exposed path (Medium, refines GAP-041)

- **Evidence (VERIFIED).** `apps/worker/src/index.ts:42-48` registers a no-op "recorded" handler for every kind in `DISPATCH_EVENT_KINDS` (`packages/domain/src/background-jobs.ts:171`). Real handlers exist only for three emails (`index.ts:104-128`). Work-email codes (`server.ts:6289`) and reference requests (`server.ts:6448`) call `storage.jobs.enqueue` directly and undo the change when it fails. Password reset (`server.ts:1220-1226`) stores the token and then calls `dispatchJob`, which logs and swallows a failure (`server.ts:455-470`).
- **Impact.** Losing any of the other ~48 events loses an audit-style record that nothing reads today, not user-visible work. A failed reset enqueue leaves a stored token, sends no email and still counts toward the 3-per-hour limit (`packages/domain/src/auth.ts:235`), so the person can be locked out of reset for an hour.
- **Fix (PROPOSED; the GAP-041 go-ahead stays with the owner).** Treat password reset like the two other emails: enqueue directly and delete the token record if the enqueue fails. This one change removes the user-visible loss. Moving the remaining events into the write transaction can then be scheduled on its merits (a future consumer of those events, such as notifications or search indexing, would need it).
- **Acceptance.** A test that makes `jobs.enqueue` throw on a reset request finds no stored token and a later request within the hour still sends.

### FA-07 Endorsement specialization bonus never applies (Low, new)

- **Evidence (VERIFIED by reading).** `apps/api/src/endorsement-routes.ts:114` reads `evidenceBySubjectId.get(session.userId)`; that map is keyed by profile id (`server.ts`, `GET /evidence/mine`). The result is always empty, so `hasSpecializationInSkill` is always false.
- **Impact.** Endorsements from verified specialists are under-weighted; the business rule for credibility weight is silently half-applied. The same mistake is GAP-023 at the database level.
- **Fix.** Resolve the endorser's profile id first.
- **Acceptance.** A unit or integration test where an endorser with verified evidence for the skill gets a higher weight than one without.

### FA-08 Settings store fields that do nothing (Low, new)

- **Evidence (VERIFIED).** `packages/contracts/src/index.ts:718-719` accepts `twoFactorEnabled` and `byoAiKey`; `apps/api/src/storage/account-store.ts:170-216` encrypts and stores the key. No code uses either (ARCHITECTURE §AI says "saved BYO keys are not integration"). The web app does not send them.
- **Impact.** An API client can switch "two-factor" on with no effect, and a user's third-party AI key is kept with no purpose, which conflicts with data minimisation.
- **Fix.** Reject both fields until the features exist, or drop them from the schema; keep the column.
- **Acceptance.** `PATCH /settings` with either field answers 400.

### FA-09 Most API routes have no screen (Info, input to GAP-040)

199 of 298 routes are never called by `apps/web/src`. These 20 modules have no caller at all: activity, alumni, analytics, application feedback, behavioural discovery, employer and instructor reputation, endorsements, gamification, interviews, job templates, learning impact, referrals, reputation, salaries, saved jobs, skill forecast, talent pools, talent segmentation and warm introductions. Several are already parked; the rest are API-only and in memory. GAP-040 asks for each ephemeral route to be sorted into "make durable", "keep labelled" or "retire". A route with no screen and no durable state is the natural "retire or park" candidate, and parking it also removes FA-03-style public surfaces.

## 5. Route and authorization inventory

| Measure | Count |
| --- | --- |
| Route registrations | 298 (105 in `server.ts`, 193 in 34 route modules) |
| Answer without a session | 51: health and readiness (3), auth entry points (4), Stripe webhook (1), dev-only worker queue (1, 404 outside development and test), public catalogue and verification reads, and privacy-checked reads |
| Privacy-checked public reads that hold | profile, evidence, evidence list, work history and its graph, portfolio project and showcase, profile search, autocomplete, reference by token, file content by signature |
| Public reads that leak | search projects (FA-02), endorsements (FA-03) |
| Object-level checks read in the route modules | talent pools, job templates and application feedback all call `memberMay` with the right organization; interviews use `requireInterviewParticipant` and `requireInterviewPanel` |

## 6. Persistence and data loss

- No new data-loss path was found in the durable core. `persist()` commits before the read model changes (`server.ts`, "Core read model"), and the write guards of GAP-212 cover the newer stores.
- GAP-041 is narrower than recorded (FA-06).
- In-memory modules still answering: GAP-040 and its residue. FA-09 gives the list with no screen.
- Already tracked and unchanged: GAP-209 (uploaded files not backed up), GAP-101 (no restore drill), GAP-020 and GAP-021 (migrations and hosted path), GAP-026 (retention), GAP-090 (whole-table hydration).

## 7. AI architecture

`apps/api/src/ai-routes.ts` is already one gateway: entitlement tier, daily quota, prompt sanitising and token estimate, then `generateCareerAssistantResponse`, a local heuristic. Gaps:

1. No model provider is called anywhere (VERIFIED: no HTTP client to an AI service in `apps/` or `packages/`).
2. Conversations, messages and the usage meter are in memory (GAP-040 residue: "AI meter with billing on").
3. The BYO key is stored and unused (FA-08).
4. The intelligence modules (salary, forecast, segmentation, behavioural discovery, trajectory, learning impact, reputation) are deterministic rules with no AI; four of them are parked (TPD-04).

The external review's advice, one AI service that owns providers, quota, prompts, structured output, audit and fallback, matches the existing gateway. The step that is missing is a provider adapter behind it, which needs an owner decision on cost (AGENTS.md: "never add paid AI cost to free users silently"). No code change is proposed here.

## 8. Tests compared with behaviour

- The authorization sweep proves that private routes refuse anonymous callers, but nothing checks what the 51 public routes return to a stranger. FA-02 and FA-03 sit exactly in that gap. A second sweep that seeds one restricted record of each kind and asserts that no anonymous or wrong-role read returns it would have caught both (PROPOSED, joins GAP-081).
- The search test checks `private` projects only, not the two middle visibility levels.
- The talent-pool test adds public candidates only.
- Journey coverage and the durability sweep remain as tracked (GAP-080, GAP-215).

## 9. Reproduction

Run in a scratch copy of `3e7220a` with dependencies installed and packages compiled there, never in the repository. The file is not committed, because it asserts today's faulty behaviour; each acceptance test in §4 inverts one of its assertions.

Result: `tests/integration/zz-audit-repro.test.ts`, 4 tests passed, which confirms each defect:

| Test | Observed |
| --- | --- |
| FA-01 | Anonymous 403, then 200 for a fresh `recruiter` account with no organization |
| FA-02 | Anonymous search returned `Zebracorn connections_only` and `Zebracorn recruiters_only`; direct read 403 |
| FA-03 | Anonymous 200, one endorsement, `endorserId` present, note text returned |
| FA-04 | Recruiter's profile read 403; adding that candidate 201; adding a random UUID 201 |

The essential calls, for the acceptance tests:

```ts
// FA-01
await inject('POST', '/api/v1/auth/register', { email, password, fullName, role: 'recruiter' });
await inject('GET', `/api/v1/profile/${recruitersOnlyProfileId}`, attackerToken); // 200 today, expect 403
// FA-02
await inject('POST', '/api/v1/portfolio/projects', { title: 'Zebracorn', description, visibility: 'connections_only' }, ownerToken);
await inject('GET', '/api/v1/search?query=Zebracorn&type=projects'); // listed today, expect none
// FA-03
await inject('GET', `/api/v1/skills/endorsements/recipients/${privateUserId}`); // 200 today, expect 403
// FA-04
await inject('POST', `/api/v1/recruiter/talent-pools/${poolId}/members`, { candidateId: connectionsOnlyUserId }, recruiterToken); // 201 today, expect 403
```

## 10. Recommended order

1. FA-02 and FA-03: code fixes with no owner step, one PR, with the public-read sweep test from §8.
2. FA-04 and FA-07: small code fixes, same or next PR.
3. FA-06: the password-reset change, if the owner agrees it can go ahead separately from the rest of GAP-041.
4. FA-01 and FA-05: owner decisions (pick an option in §4), then a domain rule and tests.
5. FA-08 and FA-09: with the GAP-040 triage.
6. The owner operations in the council audit §14.9 stay ahead of any public launch.

Open owner decisions that this audit did not take: GAP-041 go-ahead, BR-091 (5 or 3 lessons), FA-01 and FA-05.
