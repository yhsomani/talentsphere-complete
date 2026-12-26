# TalentSphere — Solution Architecture

**Owner:** Master Architect · **Status:** Authoritative Blueprint · **Approach:** Implementation-independent design from zero.

## 1. System Boundaries & Modular Architecture

```mermaid
flowchart TB
  Client["Web / Mobile Browser"] --> Gateway["API Gateway & Auth/RBAC"]
  Gateway --> Core["Modular Monolith (Domain Modules)"]
  Core --> DB[("Primary Relational DB")]
  Core --> Obj[("Object Storage: Media & Docs")]
  Core --> Worker["Background Workers (Jobs/Webhooks)"]
  Worker --> Email["Email / Notification Provider"]
  Worker --> Media["Media Transcoder & Malware Scanner"]
  Gateway <--> Pay["Hosted Payment Gateway"]
```

- **Modular Monolith First:** Single deployable application with strict internal module boundaries (`iam`, `catalog`, `learning`, `assessments`, `credentials`, `payments`, `organizations`, `admin`, `support`). Avoids premature microservices, distributed transactions, and operational overhead.
- **Background Workers:** Separate worker process/pool for async media transcoding, malware scanning, email delivery, and payment-enrollment reconciliation (`BR-006`).

## 2. Authentication, Authorization & API Contracts
- **Auth:** Short-lived signed session/JWT + refresh rotation; step-up MFA for `Sens.3`/`4` actions (admin mutations, payouts, password/email changes).
- **Authorization:** Server-side RBAC + tenant-scoped ownership checks on every mutation and sensitive read.
- **API Conventions:** Versioned REST/JSON (`/api/v1/...`), cursor-based pagination for lists, `Idempotency-Key` header on all payment/order/enrollment mutations, and standardized error envelopes (`code`, `message`, `request_id`) with zero raw DB/stack leaks.

## 3. Payment, Media & Caching Strategy
- **Payments:** Hosted checkout/tokenization (no raw card data). Webhooks verified via HMAC signature + timestamp + idempotency key; double-entry ledger records gross, commission, and net instructor balance.
- **Media & Files:** Direct-to-object-storage presigned uploads → quarantine bucket → malware scan + re-encode → served via short-lived signed URLs.
- **Caching:** HTTP cache headers for public catalog; in-process or relational-backed caching only where measured bottlenecks exist—no mandatory Redis/search cluster until load triggers are breached.

## 4. Scalability, Availability & Deployment
- **Stateless API tier:** Horizontally scalable behind load balancer.
- **Environments:** `local` → `staging` → `production` with expand-contract database migrations and automated rollback/fix-forward runbooks.
