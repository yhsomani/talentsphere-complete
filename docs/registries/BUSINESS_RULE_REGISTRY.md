# TalentSphere business rules

## Authority

This file owns the number and the text of every business rule: BR-01 to BR-248, BR-269 to BR-281, and the migration rules MIG-01 to MIG-08. BR-249 to BR-268 are not rules: older text cites them by mistake, so they stay unused. No other document may restate a rule; it cites the number. A BR number outside this range, in older text, has no meaning.

A rule here is what the product should do. It does not say that the code does it: a matching number in a comment is not proof either. Rules that the first release does not promise are [listed below](#not-in-force-for-the-first-release).

## Rule governance

Rules are not duplicated inside feature prose. A feature references the relevant BR IDs.

## Canonical rules

| ID | Rule |
| --- | --- |
| BR-01 | Only `ROLE_RECRUITER`/`ROLE_ADMIN` may create/edit job postings |
| BR-02 | Only `ROLE_USER` may submit applications; recruiters may not apply. A member of a company, in any role, may not apply to its jobs, and nobody moves their own application through the hiring stages (owner decision 2026-12-23, GAP-302) |
| BR-03 | Candidates review own applications only; recruiters all for their companies |
| BR-04 | Only recruiters/admins create scorecards and notes |
| BR-05 | User edits own profile only; admin any |
| BR-06 | Flags, audit, settings, user mgmt, moderation are admin-only |
| BR-07 | Billing actions available to recruiters, not users/admins (open, owner: it conflicts with learners buying courses, BR-115, and with refunds by admins) |
| BR-08 | Route-level RBAC matches shared route registry |
| BR-09 | Domain-level authorization backs state-changing commands |
| BR-10 | Job publish-readiness rule server-validated |
| BR-11 | Job lifecycle: draft→pending_approval→approved→published→paused→closed→archived ([allowed moves](#state-machines-of-the-first-release)). `scheduled` was removed on 2026-12-23: no release asks for it and neither the code nor the database has it |
| BR-12 | Recruiters update/publish/archive only own-company jobs |
| BR-13 | Hidden jobs are client-preference; reversible |
| BR-14 | Saved-search digest runs as service-owned/audited scheduler |
| BR-15 | No duplicate ACTIVE application per user per job (partial UNIQUE). No waiting period: a candidate may apply again after withdrawing or being rejected (owner decision 2026-12-22, ADR-051; replaces the 90-day cooldown) |
| BR-16 | No applications to closed/unavailable jobs |
| BR-17 | Application lifecycle server-owned append-only |
| BR-18 | Application drafts are saved while typing (the page saves 800 ms after the last edit; the 30-second limit of the rule is not built, so nothing is saved while a person types without a pause); recoverable; versions retained |
| BR-19 | Candidate notes/scorecards recruiter-scoped; never candidate-visible |
| BR-20 | Status-event history append-only |
| BR-21 | Lesson completion idempotent |
| BR-22 | Lesson prerequisites gate progression |
| BR-23 | Course completion → certificate + XP bonus |
| BR-24 | Challenge language allowlist; execution limits per TD-05 (its text exists nowhere in this repository; ADR-021 chose the runner) |
| BR-25 | XP idempotent UNIQUE(user_id, reference_type, reference_id); daily cap **200 XP/day** |
| BR-26 | Resume exports append-only; artifact soft-delete |
| BR-27 | Analytics metadata whitelist-only; no raw text/tokens/secrets |
| BR-28 | Admin status distinguishes live/inferred/degraded/not-configured |
| BR-29 | Admin actions: confirmation + audit + rollback |
| BR-30 | Extension data stays in chrome.storage.local; no sync/fetch/network |
| BR-31 | Schedulers dry-run default; idempotent delivery keys |
| BR-32 | Subscription state webhook-owned |
| BR-33 | AI drafts never auto-commit to records |
| BR-34 | T&S report lifecycle pending→under_review→resolved/dismissed |
| BR-35 | SUPERSEDED — closures cited in SSOT §10.19 (ADR-029) |
| BR-036 | Jobs require approved org + verified owner |
| BR-037 | Applications require ≥70% profile (not in force for the first release: owner decision 2026-12-22, ADR-051) |
| BR-038 | Candidates may apply only to open jobs |
| BR-039 | Duplicate applications prevented (DB + app) |
| BR-040 | Recruiters access only their org's applications |
| BR-041 | Strict application state machine |
| BR-042 | Offers require completed HM-scoped scorecard review |
| BR-043 | Resumes are scanned for viruses before text extraction |
| BR-044 | Extracted resume text encrypted at rest |
| BR-045 | Rejection emails sent with configurable delay (default 24h) (not in force for the first release: owner decision 2026-12-24, GAP-311) |
| BR-046 | Course enrollments unique per (user, course) for active status |
| BR-047 | Module progress strictly sequential |
| BR-048 | Course completion requires passing final assessment (≥70%) |
| BR-049 | Challenge submissions run in isolated sandbox |
| BR-050 | Sandbox execution has hard resource limits (30s CPU, 512MB RAM, 1GB disk) |
| BR-051 | Challenge test cases split: public + hidden |
| BR-052 | Plagiarism detection runs asynchronously |
| BR-053 | Badges minted only upon verified milestone completion |
| BR-054 | Referral rewards pay out after referred candidate's first verified hire |
| BR-055 | Subscription changes apply at period boundary (or prorated) |
| BR-056 | Entitlements derive from active subscription only |
| BR-057 | Jobs auto-close after expiry (configurable, default 60 days) (not in force for the first release: owner decision 2026-12-24, GAP-311) |
| BR-058 | Applications auto-archive after 90 days in submitted (not in force for the first release: owner decision 2026-12-24, GAP-311) |
| BR-059 | Moderation flags expire after 7 days if not actioned (not in force for the first release: owner decision 2026-12-24, GAP-311) |
| BR-060 | XP transactions unique per (user, reference_type, reference_id) |
| BR-061 | Profile completeness ≥70% gate for job applications (not in force for the first release: owner decision 2026-12-22, ADR-051) |
| BR-062 | Verified organizations receive accelerated job approval |
| BR-063 | Candidates may request data export; delivered within 30 days |
| BR-064 | Recruiters see verified signals on candidate profiles |
| BR-065 | AI output presentation follows capability-specific evaluation and uncertainty policy; no universal confidence threshold is assumed (SSOT wording, ADR-029) |
| BR-066 | AI outputs that fail the capability-specific quality/evaluation gate are suppressed or routed to human/non-AI fallback (SSOT wording, ADR-029) |
| BR-067 | All admin actions are audit-logged |
| BR-068 | Account termination requires Platform Admin dual approval. Lifting a ban in the admin console does too (owner decision, 2026-12-23), and so does making somebody a platform admin (owner decision, 2026-12-25) |
| BR-069 | Interviewer inactivity auto-escalation: 7 business days → HM escalation; 14 days → auto-transition stale_withdrawn (not in force for the first release: owner decision 2026-12-24, GAP-311) |
| BR-070 | Candidate non-response auto-release: 5 business days → reminders; 8 days → candidate_unresponsive (not in force for the first release: owner decision 2026-12-24, GAP-311) |
| BR-071 | Abandoned requisition protection: >21 calendar days → review; 30 days → auto-pause + billing credit (not in force for the first release: owner decision 2026-12-24, GAP-311) |
| BR-072 | Managed learners access course only while org holds unexpired assigned seat |
| BR-073 | Seat revocation triggers 7-day grace; in-progress assessments never interrupted |
| BR-074 | Seat consumption atomic; last-seat concurrency never oversells |
| BR-075 | Revoked seat returns to pool; learner progress and certificates retained |
| BR-076 | Graduation transition retains all verified signals and severs FERPA-restricted records |
| BR-077 | Bulk imports require dry-run validation preview; no silent partial imports |
| BR-078 | Faculty/Proctor hold no org-level billing, licensing, or user-management privileges |
| BR-079 | Employer-facing student showcases require recorded, revocable consent |
| BR-080 | Every org-owned record scoped by `organization_id`; cross-tenant reads prohibited |
| BR-081 | Institutional pricing tiers configurable per course/package; never hard-coded |
| BR-082 | Course-access authorization server-side: org + learner + license + enrollment + validity |
| BR-083 | External media validated before publication; invalid/private/embed-blocked rejected |
| BR-084 | Provider embedding restrictions never bypassed; protected content never downloaded |
| BR-085 | Provider capabilities determine available playback/completion settings |
| BR-086 | Broken external provider isolated to affected content item; course remains functional |
| BR-087 | Platform stores learner progress even for externally hosted playback where trackable |
| BR-088 | Unsupported providers produce explicit errors, never silent broken embeds |
| BR-089 | Authors attest right to use external content before publication |
| BR-090 | Org provider allowlists enforced server-side |
| BR-091 | Course submission requires ≥5 lessons and ≥30 min total content |
| BR-092 | Course requires ≥1 video or text lesson (no quiz-only courses) |
| BR-093 | Structural edits to a published course require a new version |
| BR-094 | Free-preview lessons ≤20% of course content |
| BR-095 | Rating requires ≥20% course progress and verified enrolment |
| BR-096 | Category assignment required before submission |
| BR-097 | Instructor must have an approved profile before publishing |
| BR-098 | Course image ≥750×422, ≤4MB |
| BR-099 | Coupon cannot reduce price below platform minimum |
| BR-100 | Refund window 30 days from purchase (configurable), pro-rated after |
| BR-101 | Instructor earnings = 70% of net revenue after platform commission (configurable) |
| BR-102 | Course announcements limited to 1/day/course |
| BR-103 | Peer review requires ≥2 completed reviews per submission |
| BR-104 | Instructor cannot review or rate own course |
| BR-105 | Course version preserves existing student progress |
| BR-106 | Learning-path courses complete in declared order when sequenced |
| BR-107 | Quiz attempts bounded by configured max; practice quizzes unlimited |
| BR-108 | Graded quiz contributes to course grade; passing score configurable |
| BR-109 | Final exam cumulative; required for course completion when configured |
| BR-110 | Program certificate issued only when all required path courses complete |
| BR-111 | Assignment late submission flagged, graded per instructor policy |
| BR-112 | Auto-grading for code assignments reuses the challenge sandbox |
| BR-113 | Question-bank reuse preserves per-attempt snapshots (no retroactive edits) |
| BR-114 | Course archive/unpublish preserves enrolled-student access per policy |
| BR-115 | All course purchases are idempotent and webhook-owned |
| BR-116 | One reaction per user per target; changeable, never additive |
| BR-117 | One repost per user per post |
| BR-118 | Post edits retain an "edited" marker and version history |
| BR-119 | Comment authors and post authors may moderate; authors may disable comments |
| BR-120 | Mentions notify only if the recipient allows mentions |
| BR-121 | Follows unique; blocked/muted targets cannot be followed |
| BR-122 | Post visibility enforced server-side (public/connections/org/private) |
| BR-123 | Newsletter subscriptions opt-in only; one-click unsubscribe (RFC 8058) |
| BR-124 | Feed must always offer a chronological view; ranking factors disclosed on demand |
| BR-125 | UGC passes pre-publish abuse scan; post rate limits per actor |
| BR-126 | Sponsored content labelled as sponsored; never undisclosed in organic ranking |
| BR-127 | Mute hides content without unfollowing and without notifying the muted party |
| BR-128 | Minors (16+) get private-by-default profiles and restricted outreach |
| BR-129 | Outreach credit consumed on send to a non-connection; refunded on reply within 7 days |
| BR-130 | Outreach weekly caps: 20 (Pro), 50 (Team), custom (Enterprise). A limit only: no price or quota is decided here |
| BR-131 | Endorsements require an existing connection |
| BR-132 | Written recommendations display only after recipient acceptance |
| BR-133 | Profile-view logging honours the viewer's privacy mode |
| BR-134 | Identity-verification badges only via approved partners; failure never blocks core use |
| BR-135 | Salary aggregates displayed only with reports from ≥10 different people for a role/location cell ([ADR-028](../engineering/DECISIONS.md#adr-028--one-small-cell-threshold-min_cohort_k--10-distinct-people-conflict-c-8)) |
| BR-136 | Anonymous reviews hide identity from employer and public, never from Platform Admin/legal |
| BR-137 | Company responses are appended, never edit the original review |
| BR-138 | Interview questions require moderation before public display |
| BR-139 | Contest submissions locked at server-authoritative end time; clock skew never extends |
| BR-140 | Certification exam pass requires the configured score in a single attempt (retake policy configurable) |
| BR-141 | Skills taxonomy curated by Platform Admin; no user can create canonical skills |
| BR-142 | Skill relationships are directional: `prerequisite_of`, `subskill_of`, `supersedes` |
| BR-143 | Correlations (`correlates_with`) are bidirectional and computed statistically |
| BR-144 | Every course, challenge, job, and candidate skill tag MUST reference a canonical skill |
| BR-145 | Skill market signals update daily from aggregated data |
| BR-146 | Skill graph traversal depth bounded (max 5 hops) |
| BR-147 | Skill relationships must be acyclic for `prerequisite_of` (validated at write time) |
| BR-148 | Emerging skills require minimum 5 independent signals before taxonomy promotion |
| BR-149 | Credentials are append-only; revocation creates a new record with `revoked_at` |
| BR-150 | Every credential has a public verification URL (no PII exposed) |
| BR-151 | Credential evidence links are immutable once issued |
| BR-152 | Endorsement weights derive from endorser's verified reputation + relationship proximity |
| BR-153 | Anonymous endorsements are not permitted (P-01) |
| BR-154 | Appeal path exists for disputed credentials; SLA ≤7 days |
| BR-155 | Privacy-preserving proofs allow skill verification without revealing full profile |
| BR-156 | Credential issue requires underlying achievement verified by platform activity |
| BR-157 | Career outcome tracking requires explicit user opt-in |
| BR-158 | Aggregated career data requires `min_cohort_k` for display: k ≥ 10 different people by default; stricter feature values stay (career benchmarks 20, BR-160) ([ADR-028](../engineering/DECISIONS.md#adr-028--one-small-cell-threshold-min_cohort_k--10-distinct-people-conflict-c-8)) |
| BR-159 | Individual career transitions visible only to the user |
| BR-160 | Progression benchmarks by role require ≥20 data points to publish (stricter than the ADR-028 default) |
| BR-161 | Salary progression tracked separately from base salary |
| BR-162 | Career graph updates do not retroactively alter historical benchmarks |
| BR-163 | Career path recommendations must disclose data sources and confidence intervals |
| BR-164 | Reputation score is derived, never manually set |
| BR-165 | Reputation is skill-specific |
| BR-166 | Time-decay: signals older than 24 months count less |
| BR-167 | Reputation is private by default; recruiter visibility requires candidate consent or active application |
| BR-168 | Reputation signals are auditable |
| BR-169 | Interview recording requires dual consent |
| BR-170 | Recordings encrypted at rest; retention ≤90 days unless extended |
| BR-171 | AI feedback is advisory; never a hiring decision input without human review |
| BR-172 | AI analysis excludes protected attributes |
| BR-173 | Interview questions are company-scoped; not visible to candidates before assessment |
| BR-174 | Assessment scores are append-only; changes are compensating entries |
| BR-175 | Live coding environment reuses the challenge sandbox |
| BR-176 | Comparison across candidates uses structured rubrics, never free-form scores |
| BR-177 | Salary reports require verification: self-reported (0.5) or verified via employment (1.0). Employment is not checked yet, so every report counts as self-reported (GAP-343) |
| BR-178 | Aggregated salary data requires verified reports from k ≥ 10 different people per cell; a caller can raise the threshold, never lower it ([ADR-028](../engineering/DECISIONS.md#adr-028--one-small-cell-threshold-min_cohort_k--10-distinct-people-conflict-c-8)) |
| BR-179 | Salary data displayed in minor units + ISO-4217 currency |
| BR-180 | Company-specific salary data shown only if at least 10 different people at the company have reported (raised from 3 on 2026-12-22 by owner decision, ADR-028). The earlier "OR opted in" exception is not built and may not lower the minimum without an owner and counsel decision |
| BR-181 | Users may withdraw their salary submission at any time |
| BR-182 | Salary intelligence updates quarterly; historical data versioned (open: SSOT F-86 says nightly) |
| BR-183 | Equity data (F-98) separately aggregated from salary |
| BR-184 | Recommendation factors must be disclosed ("why am I seeing this?") |
| BR-185 | Recommendations never use protected attributes |
| BR-186 | Users can dismiss recommendations; dismissals train the model |
| BR-187 | Recommendations may not include promoted content without explicit "sponsored" label |
| BR-188 | Recommendation engine must be replaceable without breaking downstream features |
| BR-189 | Course outcome correlation requires ≥30 enrolled learners with measurable outcomes (stricter than the ADR-028 default) |
| BR-190 | Individual learner outcomes are never exposed without consent |
| BR-191 | Course quality scores derived from outcomes visible to instructors, not publicly ranked |
| BR-192 | Learning impact analytics do not create incentives to lower standards |
| BR-193 | Correlation is not causation — all outcome claims labelled as correlational |
| BR-194 | Peer mentorship sessions have a 30-day inactivity auto-close |
| BR-195 | Expert network calls may be paid; platform takes a transparent fee |
| BR-196 | Industry hubs must have ≥3 active contributors to display |
| BR-197 | Resume parsing never auto-applies changes without user review |
| BR-198 | Custom assessments must be approved by Platform Admin before deployment |
| BR-199 | Candidate comparison requires verified profiles only |
| BR-200 | DE&I analytics use aggregated data only; individual demographic data never stored |
| BR-201 | Post-hire analytics require employer consent and are aggregate-only |
| BR-202 | Badge marketplace prohibits paid badges; all badges earned |
| BR-203 | Mobile-first application must maintain feature parity with desktop |
| BR-204 | Accessibility is a release gate; WCAG 2.2 AA mandatory |
| BR-205 | API access requires enterprise tier; rate-limited per CON-006 |
| BR-206 | Emerging skills require platform-wide adoption before taxonomy promotion (open, owner: no test is given here, and BR-148 gives one) |
| BR-207 | Job market analytics require k ≥10 data points per geographic cell |
| BR-208 | All new AI-powered features inherit AI safety rules SSOT §15.10 (ADR-029) |
| BR-209 | Introducer consent required for each introduction |
| BR-210 | Max path depth = 4 |
| BR-211 | Max 10 intro requests/week/user |
| BR-212 | Introducer can opt out of intro services |
| BR-213 | Target can block all intro requests |
| BR-214 | Introduction messages separate from cold outreach |
| BR-215 | Paths visible only to requester |
| BR-216 | No path suggestion for blocked users |
| BR-217 | Minimum reason category required on rejection |
| BR-218 | Feedback delivered within 7 days of decision |
| BR-219 | Feedback visible only to candidate |
| BR-220 | Aggregate insights use k ≥10 |
| BR-221 | AI drafts require human review before sending |
| BR-222 | Candidate can request feedback if not provided (30-day window) |
| BR-223 | Negative feedback must include actionable element |
| BR-224 | Feedback templates org-configurable |
| BR-225 | Freshness score computed nightly, immutable per day |
| BR-226 | Decay curves per skill category, admin-configurable |
| BR-227 | Freshness <20 demotes to self-reported |
| BR-228 | Re-verification restores freshness to 100 |
| BR-229 | Self-attestation counts 0.5× |
| BR-230 | Freshness visible to candidate always; recruiter-visible only with consent |
| BR-231 | Market drift alerts opt-in |
| BR-232 | Freshness stored historically (time-series) |
| BR-233 | Max 3 referral requests per 30 days per candidate |
| BR-234 | Referrer consent required per request |
| BR-235 | Referral tag visible to recruiter (priority signal) |
| BR-236 | Referral rewards follow org policy; XP default |
| BR-237 | System verifies referrer's employment |
| BR-238 | No referral request from blocked user |
| BR-239 | Referrer max 20 referrals/quarter |
| BR-240 | Referral attribution tracked 12 months |
| BR-241 | Affiliation verified (email domain or institutional seat) |
| BR-242 | Alumni discovery respects privacy settings |
| BR-243 | Alumni group default-join, opt-out allowed |
| BR-244 | Alumni job postings must be from verified alumni |
| BR-245 | Alumni mentorship opt-in |
| BR-246 | No cross-institution data leakage |
| BR-247 | Graduated students retain alumni status |
| BR-248 | Alumni networks public or private (institution choice) |
| BR-269 | A moderation decision that warns, suspends, bans or removes something can be appealed for 14 days (owner decision 2026-12-24, GAP-271) |
| BR-270 | In a career record, an end date is not before the start date (owner decision 2026-12-24, GAP-237) |
| BR-271 | A disposable email address is refused as a work email and as the address of a referee (owner decision 2026-12-24, GAP-237) |
| BR-272 | A person must be 16 or older to make an account. Sign-up asks for the date of birth, and the date is not kept (owner decision 2026-12-24, [ADR-054](../engineering/DECISIONS.md#adr-054--owner-decisions-before-launch-age-kept-records-database-and-alerts)) |
| BR-273 | When an account is erased, what its owner wrote in a report or an appeal is cleared as soon as the case is decided and can no longer be appealed (owner decision 2026-12-24, ADR-054; appeals ADR-056) |
| BR-274 | Erasing an account keeps its invoices (owner decision 2026-12-24, ADR-054) |
| BR-275 | A role in a person's work history earns points, at most 100. A confirmed work email gives 40. The best confirmed reference gives 30 from a manager, 20 from a peer or 15 from anybody else. A second referee gives 15, an average rating of 4 or more gives 10, and two or more skills that referees endorse give 5. From 25 points the role is bronze and counts as verified, from 50 silver, from 80 gold. A reference counts only if the referee does not dispute the dates or the title, and a reference from the person's own mailbox counts for nothing. Referees state their own relationship; the product does not check it (owner decision 2026-12-24, SSOT §27.8 item 7) |
| BR-276 | A conversation can start only between connected people, or between a candidate and the hiring team of a company they applied to. The recipient's setting on who may message them applies to each new conversation and message, except while an application between the two is not rejected, withdrawn or expired (owner decision 2026-12-24, SSOT §27.8 item 10) |
| BR-277 | Each sign-in attempt whose email was checked is recorded with its outcome for 90 days. The email and the network address are stored only as keyed hashes (owner decision 2026-12-24, [ADR-056](../engineering/DECISIONS.md#adr-056--sign-in-history-how-long-records-are-kept-and-what-an-erasure-removes)) |
| BR-278 | Entries of the audit log are deleted after two years. The last status that an administrator set directly on an account stays, because an accepted appeal goes back to it (owner decision 2026-12-24, ADR-056) |
| BR-279 | What a confirmed or undone import held is deleted after 30 days. A role that it added still shows its source (owner decision 2026-12-24, ADR-056) |
| BR-280 | The words of a report and of an appeal are deleted one year after the case ended; the decision and its reason stay (owner decision 2026-12-24, ADR-056) |
| BR-281 | Events of the payment provider are deleted after 13 months; invoices stay (owner decision 2026-12-24, ADR-056) |

## Migration rules (MIG-01 to MIG-08)

| ID | Rule |
| --- | --- |
| MIG-01 | Imported data becomes project-owned; user may edit/delete/replace/export |
| MIG-02 | Migration is one-way and user-initiated; no continuous sync by default |
| MIG-03 | Migration never auto-publishes; imported posts land as drafts |
| MIG-04 | Imported skills are self-reported until natively verified |
| MIG-05 | Connection graphs are never imported; hashed-email mutual-consent discovery only, hashes TTL-bound |
| MIG-06 | Provider tokens server-side, short-lived, revocable; disconnect purges tokens + raw archive |
| MIG-07 | External provider IDs are never primary keys, auth claims, URLs, or analytics keys |
| MIG-08 | Every provider surface is feature-flagged and removable without core schema change |

## Not in force for the first release

These rules keep their numbers. The first release does not promise them, and the code does not enforce them.

| Rules | Why |
| --- | --- |
| BR-037, BR-061 | No minimum profile: the owner dropped it for this release (ADR-051) |
| BR-036, BR-062 | There is no verified state for a company. In a deployed system a platform admin creates companies instead (ADR-041) |
| BR-042 | Scorecards are parked |
| BR-045 | No rejection email is sent |
| BR-057, BR-058, BR-059, BR-069, BR-070, BR-071 | Nothing closes, archives, expires or escalates by itself. BR-059 would also let a person's report lapse unread |
| BR-217, BR-218, BR-219, BR-222 | Feedback to candidates (F-122) is parked, and BR-19 keeps the reason private |

Some rules say the same thing under two numbers: BR-15 and BR-039; BR-16 and BR-038; BR-17 and BR-041; BR-25 and BR-060; BR-037 and BR-061. Where the wording differs, follow the one with an owner decision beside it.

## State machines of the first release

Read from the code on 2026-12-23. When this table and the code differ, that is a fault to record, not a new rule. Older documents use other names for some states of an application (`under_review`, `interview`, `offer`) and of a job (`scheduled`, `rejected_by_moderation`). Those are not states of the product.

**Job** (`ALLOWED_JOB_TRANSITIONS` in `packages/domain/src/jobs.ts`)

| From | To |
| --- | --- |
| `draft` | `pending_approval`, `published`, `archived` |
| `pending_approval` | `approved`, `draft`, `archived` |
| `approved` | `published`, `draft`, `archived` |
| `published` | `paused`, `closed`, `archived` |
| `paused` | `published`, `closed`, `archived` |
| `closed` | `archived`; `paused` only when an appeal against its removal is accepted |
| `archived` | None |

A job needs no approval before it is published in the first release (decided 2026-12-23): a member who may manage jobs publishes a draft directly, and a bad job is handled afterwards by a report (F-24). The two approval states exist in the code and no screen uses them. When a job closes, each person who still waits is told once and the applications continue; the team can still move them (owner decision 2026-12-24, GAP-306).

**Application** (`ALLOWED_APPLICATION_TRANSITIONS` in `core.ts`; who may move it: `transitionApplicationState` in `applications.ts`)

| From | To |
| --- | --- |
| `draft` | `submitted`, `withdrawn` |
| `submitted` | `in_review`, `rejected`, `withdrawn` |
| `in_review` | `shortlisted`, `rejected`, `withdrawn` |
| `shortlisted` | `interviewing`, `rejected`, `withdrawn` |
| `interviewing` | `offered`, `rejected`, `withdrawn` |
| `offered` | `hired`, `rejected`, `withdrawn` |
| `hired`, `rejected`, `withdrawn` | None |

Only the candidate withdraws. The candidate may also move `offered` to `hired`, which accepts the offer (ADR-036). Every other move belongs to the hiring team of that job. A platform admin may make any other allowed move, but never withdraws for the candidate (GAP-334). `expired` exists in the types and nothing sets it (GAP-310).

**Moderation** (`transitionReportStatus`, `resolveModerationReport` and `reviewModerationAppeal` in `moderation.ts`)

| Thing | Moves |
| --- | --- |
| Report | `pending` to `under_review` or `dismissed`; a decision ends it as `resolved` or `dismissed`. Only an accepted appeal changes it after that, from `resolved` to `dismissed`. The status route (`PATCH /moderation/reports/:id/status`) also lets a moderator move `under_review` back to `pending`, or to `resolved` with no action recorded |
| Appeal | `pending` to `upheld` (the decision is undone) or `denied`. One open appeal for each report, within 14 days (BR-269). An accepted appeal about a job gives it back paused, unless another decision against it stands |

**Reference for a role** (`work-history-graph.ts`): `requested` to `submitted`, once, within 30 days.

## Proposed rules, not approved

They come from an unapproved product draft that has since been removed, and are kept because a first-release or `NEXT` feature raises the question. None has a BR number, and none may be treated as a rule until it is approved.

| For | Proposal |
| --- | --- |
| F-94 | At most two referees from one company for one role |
| F-94 | A request to an employer or a referee never asks about salary, health, family, age or a protected attribute |
| F-56, J-04 | A company always has at least one active owner. The last one cannot be removed or demoted, and hands the company over before deleting their account. Partly built: the API refuses to remove or demote the owner, but the owner can still delete their account, which closes the company's open jobs when no admin remains (ADR-024) |
| F-17 | A person is told when an admin acts on their account, unless a legal or safety reason is recorded |
| F-01 | Support and security messages never ask for a password or a code |
| All | Evidence, applying, messages, privacy controls and export stay free and equal for every candidate |

Proposals for `NEXT` features are in [FEATURE_REGISTRY](FEATURE_REGISTRY.md#what-next-features-need-first).

## Change policy

Business-rule changes must:
1. identify affected journeys/features;
2. identify data/API impact;
3. identify security/privacy impact;
4. add/update tests;
5. update the SSOT and affected documentation;
6. record the decision rationale.

## Where related topics live

| Topic | Place |
| --- | --- |
| Journeys J-01 to J-28 | [JOURNEY_REGISTRY](../experience/JOURNEY_REGISTRY.md) |
| Workflows WF-01 to WF-66, integrity traces WIT-001 to WIT-025, the credential states, and rules for every state machine | [SSOT §10](../SSOT.md#10-journeys-workflows-state-machines--business-rules) |
| Which rules a feature uses | The feature contracts in [SSOT §9](../SSOT.md) and the [acceptance criteria](FEATURE_REGISTRY.md#first-release-acceptance-criteria-21-features). Where a contract gives a number another meaning, the text in this file decides |

Numbers have two digits from BR-01 to BR-35 and three after that ([GOVERNANCE §9](../governance/GOVERNANCE.md#9-decisions-about-documentation)).
