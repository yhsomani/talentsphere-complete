# TalentSphere — Domain and Data Model

**Owner:** Master Architect · **Status:** Authoritative Blueprint

## 1. Bounded Contexts

```mermaid
flowchart LR
  IAM["Identity & Access"] --> CAT["Catalog & Courses"]
  IAM --> ORG["Organization Learning"]
  CAT --> LRN["Learning & Progress"]
  LRN --> ASM["Assessments"]
  ASM --> CRD["Credentials"]
  IAM --> PAY["Payments & Ledger"]
  PAY --> LRN
  LRN --> SOC["Social & Support"]
  IAM --> ADM["Admin & Audit"]
```

## 2. Core Entities & Relationships

| Entity | Key Attributes | Relationships |
| --- | --- | --- |
| `User` | `id`, `email`, `password_hash`, `status`, `created_at` | Has many `RoleAssignment`, `Session`, `Enrollment`, `SupportTicket` |
| `Organization` | `id`, `name`, `plan_id`, `status` | Has many `Cohort`, `SeatAssignment` |
| `Course` | `id`, `instructor_id`, `title`, `status`, `price_cents`, `currency` | Has many `Module`, `Enrollment`, `Review` |
| `Module` / `Lesson` | `id`, `course_id`, `order_index`, `content_type`, `media_ref` | Belongs to `Course`; tracks `LessonProgress` |
| `Enrollment` | `id`, `user_id`, `course_id`, `org_id?`, `status`, `last_lesson_id`, `last_position_sec` | Links `User` & `Course`; has many `Attempt`, `Certificate` |
| `Assessment` / `Attempt` | `id`, `course_id`, `type`, `pass_threshold`, `score`, `status` | Belongs to `Course` / `Enrollment` |
| `Certificate` | `id`, `enrollment_id`, `verification_code`, `status`, `issued_at`, `revoked_at?` | Belongs to `Enrollment` |
| `Order` / `LedgerEntry` | `id`, `buyer_id`, `amount_cents`, `commission_cents`, `status`, `idempotency_key` | Provisions `Enrollment`; settles `Payout` |
| `AuditLog` | `id`, `actor_id`, `action`, `target_type`, `target_id`, `reason`, `created_at` | Immutable record of admin/moderation/revocation actions |

## 3. Critical State Transitions
- **Course:** `DRAFT` → `IN_REVIEW` → `PUBLISHED` → `ARCHIVED`
- **Enrollment:** `ACTIVE` → `COMPLETED` (when `BR-004` met) | `REVOKED` (on refund/fraud)
- **Certificate:** `ISSUED` → `REVOKED` (`BR-005`)
- **Order:** `PENDING` → `PAID` → `REFUNDED` | `FAILED`
