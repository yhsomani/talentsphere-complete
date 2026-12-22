# TalentSphere — Product Transformation Plan

> **Status.** Proposed plan, written 2026-11-26 against `main` at `cc2b806`. It is the decision and sequencing layer on top of the documents that already exist: it audits what the code does, challenges earlier decisions with evidence, picks among open options, and orders the work. It does **not** restate the feature specifications, rules, metrics or registers that already have an owner; it links to them.
>
> **Authority.** Code and [`ARCHITECTURE.md`](../ARCHITECTURE.md) say what exists. [`SSOT.md`](../SSOT.md) stays the intent of record. This plan proposes changes to that intent; a proposal becomes intent only when the owner ratifies it (see [§16](#16-decisions-this-plan-records-and-what-needs-the-owner)). Work items live in the [implementation tracker](../governance/IMPLEMENTATION_TRACKER.md) (rows T-021 to T-033).
>
> **Labels used throughout.**
>
> | Label | Meaning |
> | --- | --- |
> | **EXISTS** | In the code on `main`, with the evidence named. Durability is stated separately: `durable` (PostgreSQL) or `ephemeral` (process memory, lost on restart). |
> | **PARTIAL** | In the code but incomplete, simulated, or without a web screen. The gap is named. |
> | **PROPOSED** | Not built. A recommendation of this plan. |
> | **NEEDS OWNER** | Proposed, but it touches an approved business rule, payments, a production deploy, a destructive migration, new infrastructure (INVARIANT-011) or a protected build file, so the owner must approve it first. |
> | **PARKED** | Exists or is specified, and this plan recommends switching it off or not building it now, with the reason. |
>
> When the plan was written nothing in it was implemented. Sections 1 to 14 still describe the code of 2026-11-26 (`cc2b806`) unless a line says otherwise, and much of it has been built since: the slice table in [§15.3](#153-first-implementation-slices) has the state of each slice, and the [feature status](../registries/FEATURE_REGISTRY.md#implementation-status-2026-12-22) has the state of each feature.

> **What this file holds since 2026-12-22.** The parts other documents and code comments cite as current: the park list (§4.3), the import rules (§10), the roadmap and slice states (§15) and the recorded decisions (§16). Section numbers are unchanged. The full plan, with §1 to §3, §4.1, §4.2, §4.4, §5 to §9, §11 to §14, §17 and §18, is preserved unchanged at [`history/consolidated-2026-12/TRANSFORMATION_PLAN.md`](../history/consolidated-2026-12/TRANSFORMATION_PLAN.md) (dated evidence; its relative links are as written from this folder). Mentions of those sections below refer to that copy.

## 4. Module and feature hierarchy

### 4.3 What to park, and why

| Item | Evidence | Reason | What happens |
| --- | --- | --- | --- |
| Behavioral talent discovery, talent segmentation, transition probability | `behavioral-talent-discovery.ts`, `talent-segmentation.ts`; 8 recruiter and career endpoints, ephemeral, no screen | Candidate-level predictive scoring for hiring; SSOT Amendment E excludes it from GA without a governance, fairness and legal review | Feature flag off in deployed environments (TPD-04). Code stays; tests stay |
| Reputation engine, XP, activity scores, leaderboard | 26 ephemeral endpoints, no screen | Counts activity, not proof (SSOT principle 11); leaderboards add comparison pressure without user value | Parked. Badges for completed, verified outcomes can return inside SKG |
| Insights from seed data (salary benchmarks, skill forecasts, learning impact) | Ephemeral, no screen | Shows numbers not computed from real data | Hidden until computed from real data with `min_cohort_k` (C-8) |
| Generic social feed (posts, likes, reach) | Not built | SSOT §4.2 non-goal ("social-media clone"); engagement-ranked feeds conflict with "value without compulsion" | Replaced by the proof feed in COM ([TPD-07](#16-decisions-this-plan-records-and-what-needs-the-owner)) |

## 10. Data import, migration and integrations

### 10.1 Rules (all sources)

These extend blueprint rules `BR-PRF-016` (nothing written before the user confirms) and `BR-PRF-032` (no scraping, no logging in to other sites as the user); they are not restated there.

1. **Authorized paths only:** a file the user exported themselves, an official API the user authorized with OAuth, or an open verification standard the issuer publishes. Never scraping, never storing another site's password, never automated browsing of a logged-in session.
2. **Show before write:** every import ends in a review screen; the user can edit, skip or accept each item.
3. **Claims, not truth:** imported items are claims with provenance `imported:<source>`. Only an issuer verification or a TalentSphere verification raises the rung.
4. **Deduplicate:** positions match on normalized company, title and start month; education on institution, degree and start year; skills on canonical id after alias mapping; credentials on issuer and credential id. Matches default to "skip".
5. **Minimize:** read only the files and fields the import needs; ignore the rest of an archive; delete raw files on a schedule (blueprint `BR-PRF-017`).
6. **No third-party personal data by default:** contacts and connections lists in exports are ignored (they hold other people's data, who did not consent). A later "find people you know who are already here" feature needs its own consent design and counsel review.
7. **Undo:** a committed batch can be undone inside a window.
8. **Honesty about verification:** a credential link that could not be checked shows "link provided", not "verified".

### 10.2 Per-platform strategy

Third-party capabilities below reflect public developer documentation as known on 2026-11-26. **Re-check each provider's current terms and API access before building its adapter**; the build slice for each source includes that check as its first acceptance step.

| Platform | Authorized path | What can come in | Verification possible | Phase |
| --- | --- | --- | --- | --- |
| Any (resume) | Upload PDF or DOCX | Positions, education, skills, certifications, projects, links | None (claims) | P1 |
| LinkedIn | Member's own data export (Settings, "Get a copy of your data", ZIP of CSV files); "Sign In with LinkedIn" (OpenID Connect) for name, email and photo only. Full profile APIs are restricted to approved partners; an EU member data portability API exists for eligible members and apps | Profile, positions, education, skills, certifications, languages, projects from the CSV files; contacts ignored (rule 6) | None from the export | P1 (export); sign-in P2 |
| GitHub | OAuth app or GitHub App, read-only scopes, official REST and GraphQL APIs | Public (and, if granted, private) repositories, languages, contribution history, README text | Ownership of the account (OAuth); repository facts are API-backed, so projects can be artifact-backed | P1 |
| HackerRank | No public candidate profile API known; certificates have public certificate pages | Certificate name and link the user pastes; resume or manual entry for the rest | "Link provided" unless HackerRank offers a verification method the terms permit | P2 |
| Coursera | No general learner API for individuals; shareable certificate verification links; organization APIs for enterprise customers | Course and certificate entries the user pastes or that appear in their resume or LinkedIn export | Through issuer verification link only where terms permit; otherwise "link provided" | P2 |
| Udemy | No public learner API for individuals; certificate links; business APIs for organizations | Same as Coursera | Same | P2 |
| Naukri | No public candidate API known | Upload the resume downloaded from Naukri | None | P1 (via resume) |
| Internshala | No public API known; certificate verification pages for its trainings | Resume upload; internship entries; certificate links | "Link provided" by default | P1 (via resume); links P2 |
| Credly and other Open Badges issuers | Open Badges 2.0 and 3.0 assertions (JSON-LD, hosted or signed); W3C Verifiable Credentials | Badge name, issuer, date, skills, criteria | **Yes**, cryptographic or hosted verification per the standard | P2 |
| JSON Resume, Europass | File upload of the open format | Everything the format holds | None | P1 |
| TalentSphere CSV templates | Download template, fill, upload | Positions, education, skills, certifications (one CSV per kind) | None | P1 |
| Job application history | Only from the user's own export where a platform offers one; otherwise manual | Company, role, date, outcome (private tracker) | None | P3 |

### 10.3 Intermediate model

All parsers produce the same model so normalization, deduplication and review are written once:

| Kind | Fields |
| --- | --- |
| identity | name, headline, location, links |
| position | company, title, employment type, start, end, description, skills mentioned |
| education | institution, degree, field, start, end, grade |
| skill | name as written, source text, canonical id (after mapping), confidence |
| certification | name, issuer, issued, expires, credential id, verification url, verification result |
| project | name, url, description, repository facts (GitHub), skills |
| language | name, proficiency |

### 10.4 Acceptance criteria for import (P1 exit)

1. A user uploads a two-page PDF resume and reaches the review screen with positions, education and skills populated; nothing is on the profile until confirm.
2. Re-importing the same file proposes no duplicates (all items default to skip).
3. A LinkedIn export ZIP with `Connections.csv` imports profile data and stores no connection rows.
4. A 600-file or over-limit ZIP is rejected with a clear message and nothing imported (blueprint `FR-PRF-019` case 2).
5. Undo removes every item and signal from the batch.
6. GitHub import lists repositories; selected ones become projects with language skills as artifact-backed signals.
7. Each committed item shows its source on the profile.
8. Raw files are gone after the retention window (PostgreSQL test with a controlled clock).

### 10.5 Outbound integrations and export

Existing data export (`POST /api/v1/settings/export`, called from `ProfilePage.tsx`; the export request record is durable) extends to JSON Resume and an evidence bundle, so users can leave with their record. Calendar, ATS, HRIS and LTI integrations remain as specified in blueprint `PLT` and are phase P3 or later.

---

## 15. Roadmap, priorities and dependencies

Phases have exit scenarios instead of dates. They replace nothing in the blueprint's R0 to R6 tier plan; they are the as-built path to it: P0 and P1 together deliver what blueprint R0 and R1 describe, starting from the code that exists rather than from new foundations.

### 15.1 Phases

```mermaid
flowchart LR
    P0[P0 Honest and safe] --> P1[P1 Connected record]
    P1 --> P2[P2 Proof and hiring]
    P2 --> P3[P3 Ecosystem]
```

| Phase | Goal | Contents | Exit scenario (observable) | Gating decisions |
| --- | --- | --- | --- | --- |
| **P0 Honest and safe** | No user meets a feature that loses data or pretends | Issues #44 to #47; T-007 resumes; T-009 service worker; ephemeral modules flagged off or made durable (TS-03); park list (TPD-04, done in PR #101); file storage (TS-06) | In a staging deploy, a user registers, resets a password by email, edits profile and resume, applies to a job, restarts the API, and finds everything intact; no deployed response carries `x-talentsphere-durability: ephemeral` on a visible screen; a restore drill is recorded | Email provider (#44), privacy text (#45), ADR-015 (#46), staging (#47), file storage vendor |
| **P1 Connected record** | A new user reaches a populated, explained record and real matches in one session | Skill-signal ledger and projector; import (resume, LinkedIn export, JSON Resume, CSV, GitHub); goals and gaps; explained matching from the profile; experience band and internship filters; evidence snapshot on apply; durable moderation | A fresher imports a resume and GitHub, confirms, sets a goal, sees gaps, and gets internship matches whose explanations name their own evidence; applying shares only the chosen items | `OD-PRD-01` north star, `OD-PRD-09` pilot scope, OAuth security change, AI provider for parse assist (optional) |
| **P2 Proof and hiring** | Proof is executed or verified, and employers hire on it | Isolated code runner; executed challenges; course final assessments; credential verification (Open Badges, VC); interview preparation; recruiter seats, scorecards, consent-gated search; billing policy | A candidate passes an executed challenge, their match rises with a named reason, a recruiter in a multi-member organization finds them through consent-gated search, interviews and records a decision, and the candidate is notified | Issue #49 runner, issue #50 billing, organization roles, AI funding (`OD-PRD-21`) |
| **P3 Ecosystem** | The record grows from people, programs and content | Communities and proof feed; mentorship; events and hackathons on the runner; instructor studio; institutions; market insights on real data | Each admitted module writes completed outcomes as signals | `OD-PRD-02` per module, `OD-PRD-04`, `OD-PRD-07`, `OD-PRD-11`, C-8 |

### 15.2 Priorities (what happens first and why)

1. **P0 before anything new.** Every later feature depends on email, files, durable storage and honest labels; and an ephemeral feature in front of a user costs trust that new features cannot buy back.
2. **Ledger before features that read skills.** Matching, gaps, preparation and the feed all read the profile; building them first would recreate the coupling.
3. **Import before AI.** Import produces data AI needs; rule-based parsing works without a provider decision.
4. **Runner before assessments are marketed.** Until code runs, practice stays labelled "not executed".

### 15.3 First implementation slices

Each slice is one small pull request with tests, record-level authorization and a Reticle verdict for anything visible. Rows are added to the [tracker](../governance/IMPLEMENTATION_TRACKER.md).

| Slice | What | Depends on | Acceptance | Tracker | Status |
| --- | --- | --- | --- | --- | --- |
| TS-01 | Merge durable resumes (T-007) and the service worker (T-009) already built | — | Existing tests plus restart test | T-007, T-009 | IMPLEMENTED (résumés: ADR-038; service worker: `apps/web/public/sw.js`) |
| TS-02 | Park list: one feature flag per parked module, off by default in deployed environments, screens hidden | Feature flags (durable, 00051) | Flagged routes return 404 in staging config; tests updated, not deleted | T-022 | IMPLEMENTED (PR #101) |
| TS-03 | Durability sweep for visible ephemeral modules: portfolio, moderation, courses and lessons progress, challenge submissions — one PR each, using the existing tables | — | Restart test per module; routes added to `DURABLE_ROUTES` | T-010 | IMPLEMENTED: portfolio (`portfolio-store.ts`), courses with progress and certificates (`lms-store.ts`, 00062), challenges with sessions and submissions (`challenge-store.ts`, 00063), and moderation reports and appeals (`moderation-store.ts`, 00064) |
| TS-04 | Organization-role policy in `packages/domain` and route checks | — | Cross-role tests in the PostgreSQL suite | T-023 | IMPLEMENTED ([ADR-032](../engineering/DECISIONS.md#adr-032--organization-roles-decide-what-a-member-may-do-cf-14-cf-45-plan-ts-04)) |
| TS-05 | Worker claim fencing (completion checks the claim token) | — | Already in place: fenced by the attempts counter (`tests/pg/job-claim-fencing.test.ts`) | T-024 | EXISTS (found 2026-11-26; no work needed) |
| TS-06 | File service: storage adapter (local disk in development), scan hook, `files` table, `POST /api/v1/files` | Vendor choice | Upload limits and type tests; files private; expiry job | T-025 | IMPLEMENTED (ADR-020); the ClamAV container and the résumé-file screen followed (ADR-039). No expiry job for files was found in the worker (checked 2026-12-22) |
| TS-07 | Skill-signal ledger: table, `recordSkillSignal`, projector, `GET /skills/profile/me`; evidence writes emit signals | — | The three acceptance cases in §7.2 | T-026 | IMPLEMENTED for evidence (migration 00060; see §7.2 for what differs) |
| TS-08 | Import v1: JSON Resume and CSV templates, review screen, commit and undo | TS-06, TS-07 | §10.4 cases 2, 5, 7 | T-027 | IMPLEMENTED (ADR-033: JSON Resume and CSV text parsed in the API, review, confirm, undo; `imports.ts`, 00065; `/import` screen) |
| TS-09 | Experience band on jobs; job-type and band filters on the jobs screen | — | Contract and e2e tests | T-028 | IMPLEMENTED (migration 00061; `tests/e2e/job-filters.spec.ts`) |
| TS-10 | Session cookie and password reset | Issue #44 | Token not readable by page script; reset e2e | T-029 | IMPLEMENTED (ADR-019; reset emails reach people once live email is set up) |
| TS-11 | Import v2: resume PDF and DOCX parser, LinkedIn export ZIP, GitHub OAuth | TS-08, TS-10 | §10.4 cases 1, 3, 4, 6, 8 | T-030 | PROPOSED |
| TS-12 | Split `server.ts` into module plugins, no behavior change | — | All suites pass unchanged | T-031 | Decided ([ADR-022](../engineering/DECISIONS.md#adr-022--split-appsapisrcserverts-into-per-module-plugins-plan-ts-12)): one module per PR; IN_PROGRESS: `apps/api/src/skill-routes.ts`, `apps/api/src/import-routes.ts`, `apps/api/src/saved-job-routes.ts`, `apps/api/src/portfolio-routes.ts`, `apps/api/src/resume-routes.ts`, `apps/api/src/notification-routes.ts`, `apps/api/src/challenge-routes.ts`, `apps/api/src/salary-routes.ts`, `apps/api/src/gamification-routes.ts`, `apps/api/src/activity-routes.ts`, `apps/api/src/analytics-routes.ts`, `apps/api/src/referral-routes.ts`, `apps/api/src/warm-intro-routes.ts`, `apps/api/src/endorsement-routes.ts`, `apps/api/src/skill-forecast-routes.ts`, `apps/api/src/career-trajectory-routes.ts`, `apps/api/src/learning-impact-routes.ts`, `apps/api/src/talent-pool-routes.ts`, `apps/api/src/behavioral-discovery-routes.ts`, `apps/api/src/talent-segmentation-routes.ts`, `apps/api/src/alumni-routes.ts`, `apps/api/src/application-draft-routes.ts`, `apps/api/src/skill-freshness-routes.ts`, `apps/api/src/employer-reputation-routes.ts`, `apps/api/src/instructor-reputation-routes.ts`, `apps/api/src/reputation-routes.ts`, `apps/api/src/application-feedback-routes.ts`, `apps/api/src/interview-routes.ts`, `apps/api/src/job-template-routes.ts`, `apps/api/src/ai-routes.ts`, `apps/api/src/connection-routes.ts`, `apps/api/src/search-routes.ts` |
| TS-13 | Goals, gaps and explained matching from the profile | TS-07 | §6.5 flow e2e; explanation names signals | T-032 | IMPLEMENTED: explained job match (`GET /api/v1/jobs/:id/match`, job page) and career goal with gaps and next steps ([ADR-034](../engineering/DECISIONS.md#adr-034--career-goal-v1-a-target-role-whose-skills-come-from-live-postings-plan-ts-13), 00066, `/goal` screen); editing the plan is not built |
| TS-14 | Isolated code runner and executed challenges | Issue #49 | §6.3 flow; sandbox escape tests | T-013 | Decided (ADR-021: self-hosted Judge0 CE), not built; the owner provides the host first |

On 2026-12-22 three slices are not finished: TS-11 (not started), TS-12 (in progress) and TS-14 (waits for the runner host).

---

## 16. Decisions this plan records, and what needs the owner

The owner gave product-owner authority for reversible product decisions. These are recorded here with their reasoning; each can be reversed by editing this table and the tracker. Approved business rules, payments, production deploys, destructive migrations, new infrastructure and build files are not decided here.

| ID | Decision | Reasoning | Reversible? | Status |
| --- | --- | --- | --- | --- |
| TPD-01 | Evolve the existing monolith; do not rewrite and do not build the blueprint breadth-first | All suites pass; the durable core loop works; blueprint R0 assumes new foundations that would discard tested code without user benefit | Yes | Decided (product owner) |
| TPD-02 | Wedge: early-career technical talent and the teams that hire them | Evidence matters most with thin track records; demand shown by internship and coding-test platforms; smallest market where the full loop can be proven | Yes | Decided, to be validated by user research (`OD-PRD-25`) |
| TPD-03 | Real or hidden: no visible screen may depend on an ephemeral endpoint in deployed environments | SSOT Amendment H; trust | Yes | Decided |
| TPD-04 | Park behavioral scoring, segmentation, transition probability, reputation engine, XP and seed-data insights behind off flags | Amendment E, principle 11, no screens, ephemeral | Yes (flags) | Decided; code kept |
| TPD-05 | New modules read from SQL; core reads move to SQL before a second API instance | ADR-015's own revisit note; avoids growing the boot-hydrated model | Yes | Decided for new modules; core move follows ADR-015 ratification (#46) |
| TPD-06 | Keep the PostgreSQL job queue rather than Supabase Queues | Works and is tested; no new vendor | Yes | Decided; SSOT A.3 text change needs the owner |
| TPD-07 | No generic engagement-ranked feed; build a consented proof feed and communities later | SSOT §4.2 non-goal; value without compulsion | Yes | Decided |
| TPD-08 | Import only through user exports, official OAuth APIs and open verification standards; ignore contacts | Terms of service, privacy, SSOT §3.3 | Yes | Decided |
| TPD-09 | One skill-signal ledger is the only way modules share what a person can do | Decoupling; makes the brief's cross-module examples true | Yes | Decided |
| TPD-10 | Candidates free for the core loop; employers pay first | Marketplace balance; blueprint `BR-XCT-027` | Yes | Recommended; prices and launch policy stay with the owner (#50) |
| TPD-11 | Keep the modular monolith; use layered and hexagonal boundaries, durable async processing, and selective CQRS; defer microservices | Confirms ADR-001/015/017 and TPD-01/05/06 while avoiding premature distributed-system costs | Yes, by a later owner-approved ADR | Decided 2026-12-14; ADR-049. Direction only; implementation gaps remain |

**Decided on 2026-11-26 under the owner's delegated authority.** Each item has a full record (options, pros and cons, decision, and the steps only the owner can run) in [`engineering/DECISIONS.md`](../engineering/DECISIONS.md#owner-delegated-decisions-2026-11-26):

| Item | Decision | Record |
| --- | --- | --- |
| Email provider and live delivery (#44) | Brevo through the existing adapter | ADR-018 |
| Privacy and deletion policy (#45) | 14-day cancel window, erasure within 30 days; legal text stays a labelled draft until counsel signs off | ADR-024 |
| ADR-015 ratification (#46) | Ratified; core reads move to SQL before a second replica | ADR-017 |
| Staging deploy and restore proof (#47) | Oracle staging, one replica, nightly backups, monthly restore drill | ADR-025 |
| Beta durability scope (#48) | Only modules with a screen | ADR-026 |
| Code runner and trust rules (#49) | Self-hosted Judge0 CE on an isolated host; PR #43 endorsement rule ratified | ADR-021 |
| Launch billing policy (#50) | Free-only launch | ADR-027 |
| `min_cohort_k` (C-8) | 10 distinct people | ADR-028 |
| Rule text drift (C-22) | SSOT wording | ADR-029 |
| Course completion rung (P-02) | Completion stays unverified; certificate is a completion record | ADR-023 |
| Session cookie and password reset (TS-10) | httpOnly cookie with CSRF header; reset by hashed single-use email token | ADR-019 |
| File storage and scanning (TS-06) | S3-compatible adapter (Oracle Object Storage), ClamAV | ADR-020 |
| `server.ts` split (TS-12) | One module per PR, no behaviour change | ADR-022 |

**Architecture decision (2026-12-14):** The owner selected the modular-monolith composition recorded in ADR-049: layered and hexagonal boundaries, durable asynchronous processing, selective CQRS, and microservices deferred. This is architecture direction; it does not mean all target boundaries or reliability properties are implemented.

**Still open:** the AI provider, funding and quotas (`OD-PRD-21`, ADR-007), which matter only once an AI feature is built (P1 or later); the OpenAPI generator dependency (A-08; since 2026-12-21 it may not be used to generate documentation); and ratifying this plan's vision wording and wedge into `SSOT.md` (T-021).

---

