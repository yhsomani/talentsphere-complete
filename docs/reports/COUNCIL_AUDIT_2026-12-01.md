# Council audit and release-readiness verdict, 2026-12-01

> **Status.** Dated report. Measured on `main` at `442c50e` (merge of PR #157) plus the changes in this report's pull request (PR #158). §14 adds round 2 (PR #159, base `c880845`), which closes CA-15, T-007 and GAP-054 in code and re-issues the verdict; §1 to §13 are kept as measured. Living state moves to the canonical files it names: open problems to the [gap register](../governance/GAP_REGISTER.md), work state to the [tracker](../governance/IMPLEMENTATION_TRACKER.md) (T-037), decisions to [DECISIONS](../engineering/DECISIONS.md) (ADR-036, ADR-037), the integrated picture to [FLOWMINDMAP](../history/consolidated-2026-12/FLOWMINDMAP.md). Labels: VERIFIED (checked in code or by a run in this audit), INFERRED, PROPOSED, UNKNOWN, APPROVAL REQUIRED.

## 1. Executive verdict

**Release readiness: NOT READY — BLOCKING ISSUES.** The three wedge journeys (build a verified record, apply to hire, post to hire) now run to their end states in a real browser, every suite passes (§9), and the security baseline from PRs #156 and #157 holds. Two kinds of blocker remain. Owner steps: no environment has been deployed, no backup has been restored, live email is unproven and the legal pages are drafts. Code: the transformation plan's own P0 exit scenario still fails, because resumes are not durable (T-007), screens backed by ephemeral modules are still visible (GAP-040), uploads return 503 when deployed (GAP-054), and a committed write can lose its event (GAP-041). The author first rated this "human decisions required"; the independent final evaluator showed the code blockers, and this verdict follows that evidence (§10).

**Most important findings.**

1. VERIFIED: J-02 could not reach its own terminal state ("Offer accepted") through the candidate. Fixed (ADR-036).
2. VERIFIED: password change, reset and sign-out-others left no audit trail after a restart. Fixed for those three events (ADR-037); sign-in auditing stays open for an owner privacy decision.
3. VERIFIED: three canonical documents still described gaps closed on 2026-12-01 as open (APP_FLOW, ARCHITECTURE, SECURITY). Fixed.
4. VERIFIED: no document showed the product end to end, from persona to database to state. `docs/FLOWMINDMAP.md` now does, in 14 diagrams that parse and were checked against code.
5. VERIFIED: seven state values exist in types and the database but no code ever sets them (CA-12). Recorded, not removed (a removal needs a migration).

**Overall result: PARTIAL.** The work this report could do on its own is done and verified. The release gates that need the owner remain.

## 2. Scope, baseline and method

| Item | Value |
| --- | --- |
| Repository and branch | `yhsomani/talentsphere-complete`, branch `claude/project-thread-w5da8y` from `main` `442c50e`; clean tree at start |
| Baseline checks (VERIFIED, run at `442c50e`) | build pass, typecheck pass, Prettier lint pass, Vitest 1,714/1,714 |
| Prior work reused, not redone | [documentation audit 2026-11-30](DOCS_AUDIT_2026-11-30.md), [gap register](../governance/GAP_REGISTER.md) (GAP-001 to GAP-113), ADR-017 to ADR-035, [transformation plan](../history/consolidated-2026-12/TRANSFORMATION_PLAN.md) (TPD-01 to TPD-10, waves P0 to P3) |
| Coordination | The "Close every gap" thread confirmed no overlap on GAP-005 and GAP-050 and is waiting on the owner for GAP-041 and BR-091; neither was touched here |
| Harness | Claude Code in a managed cloud container, with a subagent tool that can choose a model per task (`haiku`, `sonnet`, `opus` aliases), no cost or token metrics exposed to the agent, no other provider |
| ECC | Not installed. The project's 20-skill `ecc-lite` zip (chosen by the owner on 2026-11-30) was unpacked and its `security-review` skill was given to a reviewer as a checklist. No ECC agent, hook, command or `/model-route` exists in this session, so none ran |
| EGM | Not installed as a plugin. The project's `egm-plugin.zip` was unpacked and its reviewer personas (`design_critic`, `zoom_out`, `structural`) and the zoom-out standard were given to fresh subagents. The full five-stage `egm-review` pipeline was not run: its interactive gates need the plugin; the stages used are named in §10 |
| Reticle | Not available in cloud sessions; user-visible changes were verified with Playwright in Chromium instead (CLAUDE.md asks for Reticle; this is a recorded deviation) |

## 3. Findings and dispositions

Findings new in this audit. Findings already in the gap register are not repeated; where this audit changed one, the register row and its §2.13 note say so.

| ID | Sev | Area | Evidence | Problem and impact | Disposition | Status |
| --- | --- | --- | --- | --- | --- | --- |
| CA-01 | MAJOR | Journeys | `packages/domain/src/applications.ts` (only the hiring team could leave `offered`); J-02 terminal "Offer accepted" in `experience/JOURNEY_REGISTRY.md` | The candidate could not accept an offer, and declining read as "withdrew". The core journey had no end for its main persona (= GAP-050) | ACCEPT AND FIX (ADR-036) | FIXED, VERIFIED |
| CA-02 | MAJOR | Security | `apps/api/src/server.ts` auth routes pushed to `auditLogs` (in memory) | No forensic trail of password and session changes after a restart (= GAP-005) | ACCEPT AND FIX for the three account events (ADR-037) | FIXED, VERIFIED |
| CA-03 | MAJOR | Testing | `tests/e2e/` had no spec reaching a hire through both screens (= GAP-080) | The wedge journeys had no browser proof of their end | ACCEPT AND FIX for J-02 and J-03 | FIXED, VERIFIED; other journeys stay open in GAP-080 |
| CA-04 | MINOR | Documentation | `experience/APP_FLOW.md` route table and "journeys as wired" | Still said `/assessments` has no entry point, four pages are palette-only, no onboarding, no draft autosave; all closed in PR #156 | ACCEPT AND FIX | FIXED |
| CA-05 | MINOR | Documentation | `ARCHITECTURE.md` §4, §12, §21 | Still said the token is returned in the body (closed by ADR-035), the API has its own redact list (GAP-044 closed) and `/ready` is not routed (GAP-100 closed) | ACCEPT AND FIX | FIXED |
| CA-06 | MINOR | Documentation | `quality/SECURITY.md` audit row | Described the old in-memory audit | ACCEPT AND FIX | FIXED |
| CA-07 | INFO | FlowMindmap | `docs/` had generated graphs (code-derived, very large) and blueprint maps (intent), but no single curated map tying personas, journeys, request path, system, data and states together | Readers had to assemble the product from five documents | ACCEPT AND FIX: new `docs/FLOWMINDMAP.md`, registered in INDEX's canonical set | FIXED |
| CA-08 | MINOR | Security | No code audits sign-in success or failure | Account-takeover attempts leave only log lines | ACCEPT AND DEFER: needs R-05b's table and a retention decision for hashed email and IP (privacy) | OPEN, APPROVAL REQUIRED |
| CA-09 | MINOR | Privacy | ADR-037: audit rows keep the account id after erasure, as admin audit rows already did | Retention of audit rows is undefined | DUPLICATE of GAP-026 (audit retention) | OPEN, APPROVAL REQUIRED |
| CA-10 | MAJOR | Release | ADR-025 open; `deploy/oracle/RECOVERY.md` drill log empty; issue #44, #45 | No deployed environment, restore drill, live email or approved legal text exists, so no beta can start | REQUIRES HUMAN APPROVAL (owner steps) | OPEN |
| CA-11 | MINOR | Frontend | `ApplicationsPage.tsx` keeps a literal `#ffffff` list background | Token drift | DUPLICATE of GAP-066 | OPEN |
| CA-12 | MINOR | Data model | Never set by any code: application `expired`; role `disputed`, `rejected`; reference `declined`, `flagged`; evidence `expired` (grep of `apps/` and `packages/`) | Readers and future code may assume expiry or dispute flows that do not exist | ACCEPT AND DEFER: documented in FLOWMINDMAP §F; removing the values needs CHECK-constraint migrations, not worth the risk now | OPEN, documented |
| CA-14 | MAJOR | Governance | `GAP_REGISTER.md` R-30 marked "**Owner**: domain transition rule" | ADR-036 was taken under the general 2026-11-26 delegation; a candidate can set the terminal `hired` | REQUIRES HUMAN APPROVAL: ratify or reverse ADR-036 | CLOSED: owner ratified 2026-12-01 |
| CA-15 | MAJOR | Security | `server.ts` transition route pushes `application.status_changed` to the in-memory `auditLogs` | Who moved an application, including a candidate-set hire, is lost on restart | ACCEPT AND DEFER: next PR, durable pipeline audit; asked with CA-14 | CLOSED in round 2 (§14, ADR-038) |
| CA-16 | MAJOR | Release | Transformation plan §15.1 P0 exit scenario | Resumes ephemeral (T-007), visible ephemeral screens (GAP-040), uploads 503 when deployed (GAP-054) | ACCEPT AND DEFER: these are the next code work before a beta | OPEN |
| CA-13 | INFO | Process | CLAUDE.md requires Reticle; cloud sessions cannot run it | Verification method differs from the project rule | ACCEPTED RISK: Playwright browser tests used and named | RECORDED |

Counts: 16 found, 7 fixed, 9 remaining (3 need owner approval or steps, 2 duplicates of open gaps, 3 deferred, 1 recorded deviation). Review findings handled in §10.

## 4. Product decisions

The product direction is the transformation plan's, which this audit re-read and did not change: evolve the monolith (TPD-01), wedge on early-career technical talent and their employers (TPD-02), nothing visible that loses data silently (TPD-03), candidates free for the core loop (TPD-10). Non-goals stay as written there: no engagement-ranked feed (TPD-07), no candidate-level predictive scoring without a governance review (TPD-04), no scraping (TPD-08).

| Feature | Decision | Release | Rationale | Status |
| --- | --- | --- | --- | --- |
| Sign up, sign in, cookie session, password change and reset (F-01) | SHIP IN MVP | P0 | Entry to every journey | CURRENT, tested |
| Profile, work history with email and reference verification, evidence (F-12) | SHIP IN MVP | P0 | The product's proof | CURRENT, tested end to end |
| Jobs, match, apply with draft, pipeline, offer answer (F-04, F-05, F-06, F-25) | SHIP IN MVP | P0 | The wedge's hiring loop | CURRENT, tested end to end (CA-01 fixed) |
| Messages, notifications (F-10, F-14) | SHIP IN MVP | P0 | The loop needs a channel | CURRENT |
| Settings, export, erasure (F-15) | SHIP IN MVP | P0 | Data rights are a launch condition (ADR-024) | CURRENT; scheduled executor T-002 PLANNED |
| Import, skill ledger, goal and gaps (ADR-033, ADR-034) | SHIP IN MVP | P1 | Fills a new record quickly | CURRENT |
| Organizations and member roles (ADR-032) | SHIP IN MVP | P0 | Recruiters work in teams | CURRENT |
| Admin console, moderation, flags (F-17, F-24, F-35) | SHIP IN MVP | P0 | Operating a beta needs them | CURRENT |
| Portfolio, courses, certificates, challenges (F-26, F-07, F-08) | SHIP IN V1 | P1 | Durable and reachable; challenges stay labelled "not executed" until the runner (ADR-021) | CURRENT |
| Resumes, people search, career readiness (F-13 and others) | REWORK | P1 | Shown with the preview notice; make durable (T-007) or hide before a public launch (TPD-03) | PREVIEW |
| Billing (F-16) | DEFER | P2 | Free-only launch (ADR-027); prices are the owner's (#50) | Off by default |
| Recruiter sourcing, scheduling, scorecards (GAP-051) | SHIP LATER | P2 | Valuable, not needed to prove the loop | Not built |
| Hiring-manager and institution screens (GAP-055) | SHIP LATER | P3 | Outside the wedge until the loop works | Not built |
| Code runner (ADR-021) | SHIP LATER | P2 | Needed before assessments are marketed | Not built |
| Behavioural scoring, segmentation, transition probability, reputation engine, XP (TPD-04) | DEFER (parked) | — | SSOT Amendment E; no governance review yet | PARKED |
| Generic social feed | OUT OF SCOPE | — | TPD-07 | Not built |
| Course minimum length (BR-091: 5 lessons vs 3 in code) | APPROVAL REQUIRED | — | Product rule; asked in the gap thread | Open |

## 5. Architecture decisions

| Decision | Evidence | Note |
| --- | --- | --- |
| ADR-036 candidate accepts an offer; accept records the hire | `candidateAcceptsOffer`, `hiringTeamApplicationUpdate` | No migration; rejected a new `offer_accepted` state as cost without a screen asking for it |
| ADR-037 account-security rows in `admin_audit_logs`, same transaction | `accountSecurityAudit`, `persist(... { kind: 'adminAudit' })` | No migration; records less than R-05b proposed |
| Keep the modular monolith, single API writer, boot-hydrated core read model (ADR-015, ADR-017, TPD-05) | `ARCHITECTURE.md` §2, §6 | Re-confirmed; the revisit trigger stays "before a second API instance" |
| Keep the PostgreSQL job queue (TPD-06) | `apps/worker/src/claim.ts` | Re-confirmed; the open defect is when jobs are enqueued (GAP-041), not the queue |
| No new services, frameworks or abstractions | — | Nothing in this audit needed one |

## 6. Documentation changes

| File | Action | Purpose | Validation |
| --- | --- | --- | --- |
| `docs/FLOWMINDMAP.md` | Created | Integrated map (sections A to G) | 14 Mermaid blocks parse (Mermaid 11.4.1); claims checked against named files; independent review §10 |
| `docs/reports/COUNCIL_AUDIT_2026-12-01.md` | Created | This report | — |
| `docs/engineering/DECISIONS.md` | ADR-036, ADR-037 added | Record the two decisions with options | — |
| `docs/governance/GAP_REGISTER.md` | GAP-005, 050, 080 relabelled; §2.13 added | Living gap state | — |
| `docs/governance/IMPLEMENTATION_TRACKER.md` | T-036 updated; T-037 added | Work state | — |
| `docs/experience/APP_FLOW.md` | Route table and wired-journey diagrams corrected | CA-04 | Its Mermaid blocks parse |
| `docs/ARCHITECTURE.md` | §4, §12, §21 corrected; cross-check line | CA-05 | Checked against `server.ts`, `session-cookie.ts`, `log-redaction.ts`, Caddyfile |
| `docs/quality/SECURITY.md` | Audit row corrected | CA-06 | — |
| `docs/INDEX.md` | FlowMindmap in canonical set and layout; report listed | One owner per subject | — |

No document was deleted or merged. Nothing unique was removed: every edit replaces a statement the code had made false.

## 7. FlowMindmap coverage

| Section | Diagrams | Covers |
| --- | --- | --- |
| A | 1 mindmap | Vision, 7 personas, identity, record, hiring, learning, connect, data rights, money, platform, integrations, each labelled CURRENT, PREVIEW, PARKED, PLANNED or DEFERRED |
| B | 4 flowcharts | J-02, J-03, J-01 (record part), account security and data rights, with decisions, failures and recovery |
| C | 1 sequence | One durable write from click to database to worker and back, with the error branch |
| D | 1 flowchart | Deployed components and boundaries |
| E | 1 flowchart and a table | Sources, validation, stores, consumers; retention and erasure per data class |
| F | 6 state diagrams | Application, job, role verification and reference, background job, erasure, evidence and import |
| G | 1 table | Journey to rule to code to test |

## 8. Implementation results

| Change | Files |
| --- | --- |
| Candidate accepts or declines an offer; team notified (GAP-050) | `packages/domain/src/applications.ts`, `packages/domain/src/notifications.ts`, `apps/api/src/server.ts` (transition route), `apps/web/src/pages/ApplicationsPage.tsx` |
| Durable audit of password change, reset, sign-out-others (GAP-005 part) | `packages/domain/src/admin.ts`, `apps/api/src/server.ts` (three auth routes) |
| Tests | `tests/unit/jobs-applications-domain.test.ts` (5 new cases), `tests/unit/notifications-domain.test.ts` (3 new cases), `tests/integration/offer-and-auth-audit.test.ts` (7 tests), `tests/pg/account-security-audit.test.ts` (1 test), `tests/e2e/offer-to-hire.spec.ts` (2 browser journeys, including focus after the answer) |
| Accessibility fix from review | `ApplicationsPage.tsx`: focus moves to the closed list after an answer, so keyboard users keep their place |

The new tests were written first and failed for the expected reason (candidate got 403, audit list empty) before the code change.

## 9. Verification

All runs on this branch's final code, in the cloud container (Node, Chromium, local PostgreSQL 16).

| Check | Command | Result |
| --- | --- | --- |
| Format | `pnpm lint` (Prettier 3.9.9) | PASSED |
| Types | `pnpm typecheck` | PASSED |
| Build | `pnpm build` | PASSED |
| Unit, integration, security | `pnpm test` | PASSED, 1,729 of 1,729 (baseline 1,714; 15 new) |
| PostgreSQL | `pnpm test:pg` | PASSED, 89 of 89 (baseline 88; 1 new) |
| Browser | `pnpm test:e2e` | PASSED, 284 of 284 (baseline 282; 2 new) |
| Mermaid | `validate-mermaid.mjs` on FLOWMINDMAP and APP_FLOW | PASSED, every block parses |
| Reticle | — | NOT RUN (not available in cloud sessions, CA-13) |
| Caddy config, deploy | — | NOT RUN (no deploy in scope) |

New tests were seen failing first: the candidate's accept returned 403 and the audit list was empty before the change. One earlier full browser run had a single failure of the skip-link test in `accessibility.spec.ts`; it passed in 5 reruns on this branch and on `main`, and no change here touches that page, so it is recorded as a flake.

## 10. Independent reviews

Three fresh subagents, each given only the artifact, the relevant files and its instructions; none saw this report's conclusions before reviewing. All ran on Anthropic models in the same harness: there was **no provider diversity**.

| Review | EGM stage and persona | Model tier | Result |
| --- | --- | --- | --- |
| GF-A code and security review of the diff | Critic review: `design_critic` (REVIEW mode) plus ECC `security-review` checklist | Tier 3 (`opus` alias) | No blocker or critical. 1 major, 4 minor, 1 info |
| GF-B FlowMindmap truth check (28 claims) | Initial zoom-out and structural: `zoom_out`, `structural`, zoom-out standard | Tier 2 (`sonnet` alias) | 21 claims confirmed. 4 major, 3 minor |
| FE final release evaluation | Implementation-readiness style, read-only | Tier 3 (`opus` alias) | Verdict NOT READY — BLOCKING ISSUES; 3 major, 3 minor, 2 info |

The comprehension stage (6) and the intermediate zoom-out (8) of the EGM five-stage review were not run.

| Finding | Disposition |
| --- | --- |
| GF-A-01 tests did not prove their names (stranger-only refusal, memory-only "durable", loose secret check, no regression or helper tests) | ACCEPT AND FIX: 2 API cases (no reject, no hire before an offer), old notices kept, exact row shape and no email, 3 helper unit tests, 1 PostgreSQL test |
| GF-A-02 account rows crowd the admin 50-row audit view | ACCEPTED RISK, documented in SECURITY.md (filter by `eventName`) |
| GF-A-03 team notice does not name the candidate | ACCEPT AND DEFER (same as the existing withdrawal notice); recorded in register §2.13 |
| GF-A-04 decline stored as withdrawal | ACCEPTED (design of ADR-036); recorded in register §2.13 |
| GF-A-05 focus lost after answering | ACCEPT AND FIX, with a browser assertion |
| GF-A-06 misleading error-state name | ACCEPT AND FIX (renamed) |
| GF-B-01 report link missing | FALSE POSITIVE (the report was being written during the review) |
| GF-B-02 `durable` header claimed | ACCEPT AND FIX (the API sends only `ephemeral`) |
| GF-B-03 staff, service and anonymous roles missing | ACCEPT AND FIX |
| GF-B-04 ARCHITECTURE §20 still said superuser and no CSP | ACCEPT AND FIX in ARCHITECTURE |
| GF-B-05 verification status can fall back | ACCEPT AND FIX (note in F3) |
| GF-B-06 evidence tagged F-12 | ACCEPT AND FIX (F-96; work history F-94) |
| GF-B-07 TPD-10 shown as decided | ACCEPT AND FIX (labelled recommended) |
| FE verdict and FE-03 P0 exit not assessed | ACCEPT: verdict changed to NOT READY — BLOCKING ISSUES; CA-16 |
| FE-01 R-30 was owner-gated | ACCEPT: CA-14, ADR-036 marked awaiting ratification, decision card to the owner |
| FE-02 pipeline moves audited only in memory | ACCEPT AND DEFER: CA-15 |
| FE-04 suites claimed before results | ACCEPT AND FIX (§9 filled from the final runs) |
| FE-05 stale ADR numbering line | ACCEPT AND FIX |
| FE-06 audit view noise | DUPLICATE of GF-A-02 |
| FE-08 nothing committed | Committed and pushed as a draft PR after this report |
| §8 test counts, GAP-041 severity, "enum" wording | ACCEPT AND FIX |

No disagreement was left unresolved: where the author and a reviewer differed (the verdict), the evidence favoured the reviewer.

## 11. Model and agent use

The harness offers model aliases per subagent (`haiku`, `sonnet`, `opus`, mapped by the harness) and exposes no per-task cost or token metrics, so usage below is the subagent token count the harness reported, nothing estimated.

| Workstream | Tier | Executor | Reason | Escalation | Outcome |
| --- | --- | --- | --- | --- | --- |
| Inventory, git state, test runs, formatting, Mermaid parsing, ID lookups, counts | 0 | Shell tools | Mechanical facts | — | Baseline and final results above |
| Discovery, findings, decisions, FlowMindmap, fixes, report | 3 | Orchestrator (the main session, configured as Opus 5.5) | Cross-module reasoning and product decisions; one session holds the project context (the "elephant") | — | This report |
| GF-A code and security review | 3 | `opus` subagent | Security and authorization of a state-machine change | — | About 111k tokens; 6 findings |
| GF-B FlowMindmap truth check | 2 | `sonnet` subagent | Claim-by-claim checking against code, well specified | — | About 116k tokens; 7 findings |
| FE final evaluation | 3 | `opus` subagent | Release decision | — | About 120k tokens; changed the verdict |

No Tier 1 subagent was used: every bounded mechanical task was done with tools, and the remaining tasks needed code reading. Council roles (CEO, CPO, architect, security, QA, documentation, critic) were played by the orchestrator plus the three reviewers above; no agent was spawned only to fill a role.

## 12. Remaining issues and owner decisions

| Item | Severity | Next action | Who |
| --- | --- | --- | --- |
| Deploy staging and record it (ADR-025, CA-10) | Blocker for beta | Follow `deploy/oracle/README.md`; set `APP_DB_PASSWORD`, run `app-role.sql` once | Owner |
| Backups: one-time setup and first restore drill (GAP-101) | Blocker for beta | Key pair, bucket, monitor, timer; log the drill in `RECOVERY.md` | Owner |
| Live email (issue #44, ADR-018) | Blocker for beta | Brevo key and verified sender; password reset and work-email checks depend on it | Owner |
| Legal text (issue #45, ADR-024) | Blocker for public launch | Counsel review of privacy and terms drafts | Owner |
| GAP-041 jobs enqueued after commit | Medium (register) | A module-by-module refactor; the gap thread asked the owner for a go-ahead because it touches about 48 call sites | Owner go-ahead |
| Durable audit of pipeline moves (CA-15) | Major | Done in round 2 (§14, ADR-038) | — |
| P0 code blockers: T-007 resumes, GAP-040, GAP-054 (CA-16) | Blocker for beta | Round 2 (§14): T-007 and GAP-054 done in code, GAP-040 partly | — |
| GAP-062 pricing copy | High only when Stripe is on | Owner payment copy | Owner |
| BR-091 course length | Low | Pick 5 or 3 lessons | Owner decision |
| Sign-in audit and audit retention (CA-08, CA-09, GAP-026) | Medium | Decide retention, then build R-05b | Owner decision |
| GAP-020, GAP-021 migrations not self-contained; hosted path behind | High for the hosted variant | R-12, R-13 | Owner (migrations) |
| GAP-040 ephemeral modules | High before public launch | T-007 and TS-03: make durable or hide | Next thread |
| GAP-080 other journeys without end-state browser specs | Medium | One spec per wedge-adjacent journey | Next thread |

## 13. Release readiness

| Dimension | Assessment | Evidence |
| --- | --- | --- |
| Product completeness | Weak | Core loop works; P0 exit scenario fails (CA-16) |
| User journeys | Adequate | J-01, J-02, J-03 end to end in the browser; 25 journeys have no screens |
| Features | Adequate | Core durable; uploads unusable when deployed (GAP-054) |
| UX | Adequate | Preview notice on ephemeral pages; token drift (GAP-066) |
| Architecture | Good | Rules in the domain; no new layers |
| Data | Adequate | Hosted path and migrations behind (GAP-020, GAP-021) |
| Security | Adequate | Baseline holds; sign-in and pipeline audit open (CA-08, CA-15) |
| Privacy | Weak | Legal drafts (ADR-024); retention undefined (GAP-026) |
| Testing | Adequate | All suites pass; 26 journeys without end-state specs |
| Reliability | Weak | Events can be lost after commit (GAP-041) |
| Operations | Blocking | No deployment, no restore drill (ADR-025, RECOVERY.md) |
| Documentation | Adequate | Canonical docs match code after this PR |
| FlowMindmap | Good | Checked claim by claim by an independent reviewer |

**Final verdict: NOT READY — BLOCKING ISSUES.** This verdict is not deployment authorization. **Assignment result: PARTIAL**: every step this audit could take alone is done and verified; the release gates in §12 remain.

## 14. Round 2: code blockers, re-review and re-issued verdict

> Measured on branch `claude/project-thread-w5da8y` (draft PR #159), base `main` `c880845` (merge of PR #158). It covers what the owner's second brief asked for: fix the §12 code blockers, review the change with fresh reviewers, and re-issue the verdict. Counts are from runs and files in this round only.

### 14.1 Executive verdict

**Release readiness: NOT READY — BLOCKING ISSUES REMAIN.** Of the code items in §1 and §12:
- **CA-15, fixed.** Pipeline moves are audited durably (ADR-038).
- **T-007, fixed.** Résumés are durable (ADR-038).
- **GAP-054, fixed in code.** The Résumés page uploads files, and both compose files run a scanner (ADR-039). Proof so far:
  - The browser suite proves the screen and the file API, but runs without a scanner.
  - `tests/integration/files.test.ts` covers the scan path with a fake scanner.
  - The compose wiring is checked as text.
  - A real clamd is unproven.
- **GAP-040, fixed in part.** The 25 screens the browser sweep opens call only routes classified durable or stateless when they load (ADR-040). That those routes keep their data is proven by `tests/pg`. Residue remains behind actions.
- **GAP-041, not touched.** §1 named it a code blocker. It waits on the owner's go-ahead (about 48 call sites).

What still blocks a controlled beta is outside this branch's reach:
- No environment is deployed (ADR-025).
- No backup has been restored, and uploaded files are now a second thing to back up (GAP-101, GAP-209).
- Live email is unproven (issue #44).
- The legal pages are drafts (issue #45).
- GAP-041 (a committed write can lose its event) waits on the owner's go-ahead.

**Overall result: PARTIAL.**

### 14.2 Audit summary

Round-2 issues are four code items from §1 and §12 (CA-15, T-007, GAP-054, GAP-040; GAP-041 waits on the owner and is not counted) plus 33 findings from the two fresh reviewers (15 code, `GF-C-01` to `GF-C-15`; 18 documentation, `GF-D-01` to `GF-D-18`; each is listed with its disposition in §14.12). "Fixed" means changed in this PR and checked by a test or by re-reading the code. "Remaining" items are in the gap register (§2.14 residue, GAP-209 to GAP-216).

| Area | Issues discovered | Fixed | Remaining |
| --- | --- | --- | --- |
| Product | 0 | 0 | 0 |
| Features | 2 (T-007, GAP-054) | 2 | 0 (GAP-054 still needs a host to prove it) |
| User journeys | 1 (GAP-040 screens on memory) | 0 in full | 1 (GAP-040 residue: people search, maintenance switch, AI usage meter with billing on, export snapshot) |
| Architecture | 2 (GF-C-01, GF-C-14) | 0 in full (compose comment corrected) | 2 (GAP-209, GAP-216) |
| Backend | 6 (GF-C-05, -06, -07, -08, -09, -10) | 4 | 2 (GAP-212) |
| Frontend | 1 (GF-C-12) | 1 | 0 |
| Database | 2 (GF-C-02, GF-C-15) | 0 | 2 (GAP-210, GAP-214) |
| Security | 3 (CA-15, GF-C-04, GF-C-13) | 2 | 1 (GAP-213) |
| Testing | 2 (GF-C-03, GF-C-11) | 0 in full (sweep tightened) | 2 (GAP-211, GAP-215) |
| Documentation | 10 (GF-D-01, -04, -05, -12 to -18) | 7 | 3 (GF-D-04 sweep scope, GAP-215; GF-D-15 clamd checks, GAP-216; part of GF-D-17, generated test catalog not regenerated) |
| FlowMindmap | 8 (GF-D-02, -03, -06 to -11) | 8 | 0 |
| **Total** | **37** | **24** | **13** |

### 14.3 Final product decisions

| Feature | Decision | Release | Rationale | Status |
| --- | --- | --- | --- | --- |
| Pipeline-move audit (CA-15) | One `application.status_changed` row per move through API-051, in the move's transaction, from and to states only | Beta | Same pattern as ADR-037; no free text about a person | DECIDED — AGENT AUTHORITY (ADR-038) |
| Withdrawals made by account erasure | Not audited | Beta | An audit row would keep the erased person's id; conservative for privacy | DECIDED — AGENT AUTHORITY (ADR-038) |
| Résumés and exports (T-007) | Write-through store to the 00009 tables | Beta | No migration; keeps synchronous ownership checks | DECIDED — AGENT AUTHORITY (ADR-038) |
| Uploads when deployed (GAP-054) | ClamAV and a files volume in both compose files; S3 optional | Beta | Upload refused without a scanner, as ADR-020 requires | DECIDED — AGENT AUTHORITY (ADR-039; protected-file edits under the owner's approval in the project thread, 2026-12-01 13:45 UTC, limited to draft PRs) |
| Résumé files screen | Upload, download, delete on `/resumes` | Beta | First user of the files service | DECIDED — AGENT AUTHORITY (ADR-039) |
| Listed skills and skill graph | Durable through write-through stores | Beta | Core to the wedge; tables exist | DECIDED — AGENT AUTHORITY (ADR-040) |
| Pricing page AI meter | Hidden while no paid plan is offered | Beta | ADR-027 free-only launch; TPD-03 real or hidden | DECIDED — AGENT AUTHORITY (ADR-040) |
| Course minimum length (BR-091) | Not touched | — | Product rule | APPROVAL REQUIRED |
| Events after commit (GAP-041) | Not touched | — | About 48 call sites; owner asked for a go-ahead | APPROVAL REQUIRED |
| Backing up uploaded files (GAP-209) | Owner chooses S3 or adding the volume to backups | Beta | Backups and the restore drill are owner operations | APPROVAL REQUIRED |

### 14.4 Major architecture decisions

- **ADR-038.** Pipeline moves are audited in `admin_audit_logs` in the same `persist()` transaction. Résumés follow the write-through store pattern already used for portfolio: SQL first, then the in-process Maps, which are rebuilt at boot.
- **ADR-039.** A `clamav` service and a `files_data` volume are added to both compose variants. The API still refuses uploads when deployed without a scanner.
- **ADR-040.** Seven more routes are durable (skills and graph), two are named stateless, the AI meter is hidden, and the residue is recorded. The skill-graph store answers a unique-key race as `CONFLICT`.
- No new layer, service or framework was added. Business rules stay in `packages/domain` (`applicationMoveAudit`, the duplicate check and the weight rounding in `createSkillRelationship`).

### 14.5 Documentation changes

| File | Action | Purpose | Validation |
| --- | --- | --- | --- |
| `engineering/DECISIONS.md` | ADR-038 to ADR-040 added; ADR-020 and ADR-026 review rows updated | Record round-2 decisions, limits and the owner checklist for clamd | Each claim re-read against code by the docs reviewer; fixes for GF-D-14 to GF-D-16 |
| `FLOWMINDMAP.md` | Stable-ID crosswalk, A2 master flow, A3 hierarchy, H failure and recovery flows; review fixes | Integrated picture with relationship labels | 80 IDs checked against the ledger by the reviewer; Mermaid blocks parse |
| `governance/GAP_REGISTER.md` | GAP-040 and GAP-054 relabelled; §2.14 closure notes; §2.15 GAP-209 to GAP-216 | Living list of what is still wrong | Rows cite files and tests |
| `governance/IMPLEMENTATION_TRACKER.md` | T-007 IMPLEMENTED, T-010 recounted, T-038 added | Work state | Counts from `durability.ts` diff (14 durable, 2 stateless) |
| `engineering/DATABASE.md` | Three new stores; unused-table list now 54 | Which tables production code uses | Matches `apps/api/src/storage/` |
| `ARCHITECTURE.md` | Files row, ClamAV in the diagram, hosting text | What is built | Matches compose files |
| `quality/OPERATIONS.md` | Upload settings now set by compose; readiness check | Operator guide | Matches compose files |
| `experience/APP_FLOW.md` | Résumés and Career readiness no longer called ephemeral | Per-screen behaviour | Matches `durability.ts` |
| `mindmap/master/ID_LEDGER.json` | TEST-269 to TEST-276 added by hand; note says so | Stable test IDs | IDs unique; `tools/enrich.py` keeps existing IDs |
| `reports/COUNCIL_AUDIT_2026-12-01.md` | This section; CA-15 and §12 rows marked | Round-2 report | — |

### 14.6 FlowMindmap coverage

`docs/FLOWMINDMAP.md` holds a master mindmap (A), a master end-to-end flowchart with labelled edges (A2), the core-wedge feature hierarchy (A3), three journeys (B1 to B3) plus account security (B4), one request end to end (C), system architecture with clamd and the files volume (D), data flow and retention (E), six state machines (F1 to F6), a traceability index from journeys to code and TEST- IDs (G), and failure and recovery flows for restart, write errors, the queue, uploads, session expiry and email (H). Status markers in use: CURRENT, PREVIEW, PARKED, PLANNED, DEFERRED, REMOVED, UNKNOWN. Journeys J-04 to J-28 have no end-to-end screen path and are not drawn.

### 14.7 Implementation results

Five commits on the branch: CA-15 audit; résumé store; skill stores, stateless routes, AI meter, résumé-file screen and deploy files; documentation; review fixes. New code files: `storage/resume-store.ts`, `storage/skill-freshness-store.ts`, `storage/skill-relationship-store.ts`, `components/ResumeFiles.tsx`. New test files: `tests/pg/resumes.test.ts`, `tests/pg/skill-freshness.test.ts`, `tests/security/deploy-uploads.test.ts`, `tests/e2e/durability-sweep.spec.ts`, `tests/unit/skill-relationship-duplicate.test.ts`. No migration was added; no data was changed.

Review fixes in code:
- the skill-graph store maps a unique-key violation to `CONFLICT` (GF-C-08);
- weights are rounded to two places (GF-C-09);
- the diagnostics note no longer lists durable modules by hand (GF-C-10);
- the résumé-file screen infers the type of an untyped `.docx`, allows 120 seconds for an upload, and guards delete against double clicks (GF-C-12);
- partly, GF-C-11 and GF-D-04: the sweep attributes each request to the screen that sent it, closes its browser contexts and opens 25 screens; it still drives page loads only (GAP-215);
- partly, GF-C-14: the compose comments and the deploy test no longer say clamd is internal-only or that the image is proven on arm64; memory limit and health check remain (GAP-216);
- the audit helper comment says which reasons are kept (GF-C-05).

### 14.8 Verification results

**PASSED**
- `pnpm typecheck`: 0 errors. `pnpm lint`: all files formatted.
- `pnpm test`: 174 files, 1,741 tests.
- `pnpm build`.
- `docker compose config` on `deploy/oracle` and `deploy/coolify`, with placeholder values for the required settings.
- Full PostgreSQL suite before the review fixes: 31 files, 93 tests. After the fixes: 31 files, 93 tests.
- Full browser suite before the review fixes: 287 tests. After the fixes: 287 tests, 0 failed.
- Mermaid: 19 of 19 blocks in `FLOWMINDMAP.md` and `APP_FLOW.md` parse with Mermaid 11.4.1.
- New tests fail without their change: checked by the author for `pg/resumes`, `pg/skill-freshness` and `security/deploy-uploads`, by running each against the code before its change; not re-checked by the evaluator.

**FAILED**: none.

**BLOCKED** (needs the owner or a host)
- clamd on the arm64 staging host.
- Upload end to end on a deployed stack.
- Restore drill.
- Live email.

**NOT RUN**
- Reticle: the app is instrumented and the CLI runs (`npx @reticlehq/server` 3.11.1), but a verdict needs a running Reticle daemon attached to a dev-mode tab. Only an MCP client starts that daemon, and this session has no Reticle tools. So by CLAUDE.md's own standard, the user-visible changes (`ResumeFiles`, the `PaidPlans` request change) are not verified with Reticle. The Playwright tests cover the résumé-file screen instead. This is one reason the result is PARTIAL.
- A test that a failed move rolls back its audit row (GAP-211).
- Regeneration of the generated mind-map catalogs.

### 14.9 Remaining problems

| ID | Issue | Severity | Reason | Next action |
| --- | --- | --- | --- | --- |
| ADR-025 | No deployed environment | Blocker | Owner operation | Deploy staging; run the ADR-039 checklist |
| GAP-101, GAP-209 | No restore drill; uploaded files not backed up | Blocker for beta | Owner operation | Set up backups, or `FILE_STORAGE=s3`; record a drill |
| Issue #44 | Live email unproven | Blocker for beta | Brevo key and sender | Owner |
| Issue #45 | Legal pages are drafts | Blocker for public launch | Counsel | Owner |
| GAP-041 | Event lost if enqueue fails after commit | Medium | About 48 call sites; owner go-ahead | Owner decision, then module-by-module PRs |
| GAP-040 residue | People search, maintenance switch, AI meter with billing on, export snapshot in memory | High before public launch | Search history needs a migration | Migration PR, then durable search |
| GAP-212 | Write-through stores lack a per-record write guard | Medium | Rare divergence of Map and SQL | Reuse the `persist()` guard |
| GAP-213 | Data export omits skill freshness and résumé exports | Medium | Privacy completeness | Add both to the export |
| GAP-210 | Audit table noisy and unindexed for filters | Medium | Additive migration | Index migration or default filter |
| GAP-216 | clamd has no memory limit or health check | Medium | Host sizing unknown | Measure on staging |
| GAP-211, GAP-214, GAP-215 | Rollback untested; stale RLS policy; sweep covers page loads only | Low | — | Tests and a policy fix |
| BR-091 | Course minimum 5 lessons (registry) or 3 (code) | Low | Product rule | Owner decision |

### 14.10 AI council results

- **Reviewers actually run in round 2:** two fresh-context subagents, each given only the files, the diff range and the standards (CLAUDE.md, AGENTS.md, the persona text), with no conclusions from the author.
  - A code reviewer used the Design Critic persona in REVIEW mode. It ran 7 test files and reported 15 findings.
  - A documentation reviewer used the Comprehension and Implementation Readiness personas. It reported 18 findings.
  - A final independent evaluator then checked this section's claims and verdict (§14.11).
- **Findings challenged:**
  - GF-C-04 offered two fixes: audit the erasure withdrawals, or narrow the claim. The claim was narrowed, because an audit row would keep the erased person's id.
  - GF-C-10 also asked to drop the readiness route's write to the in-memory security trail. It was kept and documented: the trail is bounded and write-only, and no screen reads it (A05-005).
  - GF-C-12 asked for a delete confirmation. A busy guard was added instead, to avoid a browser modal.
  - GF-D-11 offered two fixes: widen the CURRENT label or annotate the node. The node was annotated.
- **Unresolved concerns:** GAP-209 (file backups) and GAP-212 (write guards) are the most material, and neither is fixed here.

### 14.11 Final evaluator and verdict

An independent final evaluator (a fresh subagent, read-only, given the report, the diff range and the standards) re-checked this section against the code, the git history and its own runs on commit `cca9bf2`. Its runs:
- Vitest: 174 files and 1,741 tests passed.
- PostgreSQL suite: 31 files and 93 tests passed.
- The new and changed test files passed.
- Prettier is clean on the changed files.
- `docker compose config` is valid for both variants.

It confirmed:
- the 14 durable and 2 stateless routes;
- GAP-209 to GAP-216 and ADR-038 to ADR-040;
- the five commits and the new files;
- that no migration was added;
- the 25-screen sweep and the 19 Mermaid blocks.

It found ten overstatements. All are corrected in this section and in the tracker:
- "four blockers handled": GAP-040 is fixed only in part, and GAP-041 is untouched.
- The meaning of the sweep.
- The browser upload test runs without a scanner.
- GF-D-04 and GF-D-15 were counted as fixed while GAP-215 and GAP-216 hold them open. The strict count is now 37 found, 24 fixed, 13 remaining.
- The reviewer findings were not recorded in the repo. They are now in §14.12.
- The protected-file approval was not cited.
- Who checked that the new tests fail without their change.
- Why Reticle did not run.
- A compose comment claimed the image was published for arm64.
- Drift in the tracker.

It agreed with the verdict. CONTROLLED BETA is not supported because there is no deployment, no restore drill or file backup, no proven live email and no final legal text. PRODUCT DECISIONS REQUIRED is the wrong category, because the blockers are operations, not open product questions.

**Final verdict: NOT READY — BLOCKING ISSUES REMAIN.** The remaining blockers are owner operations (deploy, restore drill with file backups, email, legal) and the GAP-041 decision, which §1 named a code blocker and which is untouched. CA-15, T-007 and GAP-054 are fixed in code; GAP-040 is fixed for the 25 swept screens, and its residue sits behind actions. This verdict is not deployment authorization. **Assignment result: PARTIAL.**

### 14.12 Reviewer findings and their disposition

Short form of each finding the two fresh reviewers reported. "Fixed" means changed in PR #159; a GAP ID means it is open in the gap register.

| ID | Finding | Disposition |
| --- | --- | --- |
| GF-C-01 | `files_data` volume is not backed up | Open, GAP-209 |
| GF-C-02 | Pipeline rows in `admin_audit_logs` without filter indexes or retention | Open, GAP-210 |
| GF-C-03 | Audit-row rollback with a failed move is untested | Open, GAP-211 |
| GF-C-04 | Erasure withdrawals not audited, so "every transition" overclaimed | Fixed: claim narrowed to API-051, privacy reason recorded (ADR-038) |
| GF-C-05 | Audit helper comment wrong about where reasons are kept | Fixed |
| GF-C-06 | Refresh-all writes row by row and can race reverify | Open, GAP-212 |
| GF-C-07 | Write-through stores have no per-record write guard | Open, GAP-212 |
| GF-C-08 | Concurrent duplicate relationship gives 500, not 409 | Fixed, with a unit test |
| GF-C-09 | Weight kept with more places than the table stores | Fixed, with a unit test |
| GF-C-10 | Diagnostics note lists durable modules wrongly; readiness writes to the in-memory trail | Fixed (note); the trail write kept and documented (ADR-040) |
| GF-C-11 | Sweep covers page loads only, misattributes late requests, leaks contexts | Partly fixed; rest GAP-215 |
| GF-C-12 | Untyped .docx refused; 20 s upload timeout; delete double-click | Fixed |
| GF-C-13 | Data export omits skill freshness and résumé exports | Open, GAP-213 |
| GF-C-14 | clamd "internal only" comment wrong; no memory limit; arm64 unproven | Partly fixed (comments); rest GAP-216 |
| GF-C-15 | `skill_freshness` RLS compares a user id with a profile id | Open, GAP-214 |
| GF-D-01 | Docs cite a report §14 that did not exist | Fixed (this section) |
| GF-D-02 | Boot-failure branch in FlowMindmap H wrong | Fixed |
| GF-D-03 | Upload failure branches incomplete | Fixed |
| GF-D-04 | "Every screen" overclaims the sweep | Wording fixed; coverage gap GAP-215 |
| GF-D-05 | OPERATIONS, APP_FLOW, GAP-030 and GAP-060 contradict the new ADRs | Fixed |
| GF-D-06 | Broken APP_FLOW anchor | Fixed |
| GF-D-07 | Email fails closed only in staging and production | Fixed |
| GF-D-08 | Queue recovery misses the 7-day purge and the `failed` branch | Fixed |
| GF-D-09 | Two READS edges point the wrong way | Fixed |
| GF-D-10 | clamd network wording | Fixed |
| GF-D-11 | Résumé files marked CURRENT without deployed proof | Fixed (node annotated) |
| GF-D-12 | BR-040 cited for the wrong rule | Fixed (BR-03, BR-040, BR-041) |
| GF-D-13 | Stale route counts; no PR number | Fixed |
| GF-D-14 | ADR-040 silent on the duplicate race | Fixed (code and ADR) |
| GF-D-15 | ADR-039 not actionable for an operator | Owner checklist added; clamd checks open, GAP-216 |
| GF-D-16 | "Rows 1 and 3" ambiguous | Fixed |
| GF-D-17 | Validator command, hand-added ledger IDs, BR-091 unexplained | Fixed in part; generated test catalog not regenerated |
| GF-D-18 | GAP-030 still said 58 tables | Fixed |
