# TalentSphere — Business Requirements

**Owner:** Master Architect · **Status:** Authoritative Blueprint

## 1. Business Objectives (`BUS-XXX`)

| ID | Objective | Success Signal |
| --- | --- | --- |
| `BUS-001` | Deliver credible, assessment-backed skill learning | Course completion rate with passed assessments; zero unverified certificate issuances |
| `BUS-002` | Enable sustainable instructor & marketplace economics | Transparent commission/payout settlement; automated refund handling |
| `BUS-003` | Support B2B/institutional cohort learning | Organization seat utilization, cohort completion, and admin reporting |
| `BUS-004` | Maintain platform trust, safety, and compliance | Auditable moderation, SLA-bound support/disputes, zero unauthorized data access |

## 2. Monetization & Commercial Rules
- **Revenue Streams:**
  1. **Individual Course Purchases:** One-time purchase per course.
  2. **Learner Subscriptions (Optional/Expansion):** Periodic access to eligible catalog.
  3. **Organization Plans:** Seat-based or cohort-based licensing for teams/institutions.
- **Commission & Payouts:**
  - Platform deducts configured marketplace commission (`OD-B01`: exact % pending owner sign-off) and payment-processor fees before crediting instructor balance.
  - Payouts occur on a scheduled settlement cycle after the refund window closes.
- **Refund Policy:**
  - Eligible within a defined window (e.g., 14 days) if course completion is below the abuse threshold (e.g., <20% consumed and no certificate issued).
  - Full refund revokes enrollment and any issued credential for that enrollment.

## 3. Explicit Business Rules (`BR-XXX`)
- `BR-001` **Course Publication:** Only verified instructors (or authorized org creators) may publish; courses must pass completeness and moderation checks.
- `BR-002` **Content Ownership:** Instructors retain IP ownership of their original course content; TalentSphere receives a license to host, deliver, and market it while active.
- `BR-003` **Instructor Suspension:** Suspended instructors cannot publish or receive new enrollments; existing enrolled learners retain access unless content violates legal/safety policy.
- `BR-004` **Completion & Certificates:** Awarded only when 100% of required lessons and all required graded assessments meet passing thresholds.
- `BR-005` **Certificate Revocation:** Platform admins may revoke certificates for proven academic dishonesty, payment fraud/chargeback, or erroneous issuance; verification URLs immediately reflect `REVOKED`.
- `BR-006` **Payment-Enrollment Atomicity:** If payment succeeds but enrollment fails, an idempotent reconciliation job retries enrollment; if unrecoverable, an automatic refund is triggered and the user is notified.
- `BR-007` **Duplicate Enrollments:** A learner cannot hold two active enrollments for the same course; duplicate checkout attempts are blocked with a redirect to the existing enrollment.
- `BR-008` **Moderation Authority:** Platform admins and delegated moderators may hide/remove reviews or discussions violating conduct policy; instructors cannot delete negative reviews directly.
- `BR-009` **Organization Admin Visibility:** Org admins can view enrollment, progress, assessment scores, and certificates only for seats/cohorts owned by their organization—never personal/external courses.
