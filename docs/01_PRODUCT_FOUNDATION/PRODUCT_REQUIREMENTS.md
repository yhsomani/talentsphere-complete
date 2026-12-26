# TalentSphere — Product Requirements

**Owner:** Master Architect · **Status:** Authoritative Blueprint

## 1. Actionable Requirements (`TS-<DOMAIN>-XXX`)

| ID | Description | Justification | Priority | Role | Preconditions | Acceptance Criteria | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `TS-AUTH-001` | Users can register, verify email, sign in, and manage role-scoped sessions. | `BUS-001`, `BUS-004` | P0 | All | Valid email | Email verified; session token issued; unauthorized routes return 403. | None |
| `TS-AUTH-002` | RBAC enforces least-privilege access across Guest, Learner, Instructor, Org Admin, Support, Platform Admin. | `BUS-004` | P0 | All | Authenticated | Cross-role/cross-tenant mutations fail closed with 403. | `TS-AUTH-001` |
| `TS-CAT-001` | Prospective and registered learners can browse, search, and filter published courses. | `BUS-001` | P0 | Guest, Learner | Published courses exist | Search/filter returns accurate results in <500ms p95. | `TS-CRSE-001` |
| `TS-CRSE-001` | Instructors can create, structure (modules/lessons), and submit courses for publication review. | `BUS-001` | P0 | Instructor | Verified instructor | Course transitions `DRAFT` → `IN_REVIEW` → `PUBLISHED`. | `TS-AUTH-002` |
| `TS-LEARN-001` | A learner can resume an enrolled course from their last saved learning position. | `BUS-001` | P0 | Learner | Active enrollment | Reopening course restores exact lesson and video/scroll timestamp. | `TS-PAY-001` |
| `TS-ASSESS-001` | Learners can take quizzes and submit assignments; system grades objective quizzes and supports rubric grading. | `BUS-001` | P0 | Learner, Instructor | Enrolled | Scores persisted; pass/fail evaluated against course threshold. | `TS-LEARN-001` |
| `TS-CRED-001` | System issues a uniquely verifiable certificate upon meeting all completion rules. | `BUS-001` | P0 | Learner, Verifier | `BR-004` met | Public verification URL returns valid status, learner name, course, and date. | `TS-ASSESS-001` |
| `TS-PAY-001` | Learners/orgs can purchase courses/seats; payment webhooks atomically provision enrollment. | `BUS-002` | P0 | Learner, Org Admin | Valid catalog item | Payment success provisions enrollment; `BR-006`/`BR-007` enforced. | `TS-AUTH-001` |
| `TS-PAY-002` | Eligible refunds are calculated per `BR-002`/`BR-005` and instructor payouts settle post-window. | `BUS-002` | P1 | Learner, Instructor, Support | Completed order | Refund revokes access; ledger balances remain consistent. | `TS-PAY-001` |
| `TS-SOC-001` | Enrolled learners can post reviews, Q&A, and community discussions; moderators can act on reports. | `BUS-001` | P1 | Learner, Instructor, Admin | Active enrollment | Reviews/Q&A visible; `BR-008` moderation audit-logged. | `TS-LEARN-001` |
| `TS-ORG-001` | Org admins can provision teams/cohorts, assign seats, and view org-scoped progress reports. | `BUS-003` | P1 | Org Admin | Active org plan | `BR-009` enforced; CSV/dashboard export accurate. | `TS-PAY-001` |
| `TS-ADM-001` | Platform admins can manage users, moderate courses/content, and update platform config. | `BUS-004` | P0 | Platform Admin | Admin role | All admin actions audit-logged with actor, target, reason. | `TS-AUTH-002` |
| `TS-ANLYT-001` | Instructors and admins view learner outcomes, conversion, and revenue/completion analytics. | `BUS-002`, `BUS-003` | P2 | Instructor, Org Admin, Admin | Activity data | Metrics match ledger/enrollment records; no PII leaks. | `TS-LEARN-001` |
| `TS-COMM-001` | System sends transactional emails, in-app notifications, and instructor/admin announcements. | `BUS-001` | P1 | All | Valid user | Opt-out respected for non-transactional; delivery logged. | `TS-AUTH-001` |
| `TS-SUP-001` | Users can access help center, file complaints/disputes, and track support tickets. | `BUS-004` | P1 | All, Support | Authenticated | Tickets routed, SLA-tracked, and linked to orders/courses. | `TS-AUTH-001` |

## 2. End-to-End Traceability Matrix

| Business Goal | Requirement ID | Feature Domain | Primary Journey | Data Entities | Acceptance Test |
| --- | --- | --- | --- | --- | --- |
| `BUS-001` | `TS-AUTH-001`, `TS-AUTH-002` | Identity & Access | Registration & Sign-In | `User`, `RoleAssignment`, `Session` | Auth & RBAC refusal suite |
| `BUS-001` | `TS-CAT-001`, `TS-CRSE-001` | Marketplace & Creation | Discovery & Studio | `Course`, `Module`, `Lesson` | Search & publish workflow test |
| `BUS-001` | `TS-LEARN-001`, `TS-ASSESS-001`, `TS-CRED-001` | Learning, Assessments, Credentials | Learn → Assess → Certify | `Enrollment`, `Progress`, `Attempt`, `Certificate` | Resume, grading & verify-URL test |
| `BUS-002` | `TS-PAY-001`, `TS-PAY-002` | Payments | Checkout & Payouts | `Order`, `Payment`, `LedgerEntry`, `Payout` | Webhook atomicity & refund test |
| `BUS-003` | `TS-ORG-001` | Organization Learning | Cohort & Seat Admin | `Organization`, `Cohort`, `SeatAssignment` | Tenant isolation & report test |
| `BUS-004` | `TS-ADM-001`, `TS-SOC-001`, `TS-SUP-001` | Admin, Social, Support | Moderation & Disputes | `ModerationAction`, `Ticket`, `Review` | Audit log & dispute SLA test |
