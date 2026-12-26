# TalentSphere — Security, Privacy, and Non-Functional Requirements

**Owner:** Master Architect · **Status:** Authoritative Blueprint

## 1. Security Controls (`SEC-XXX`)
- `SEC-001` **Access Control:** Every mutation and non-public read enforces server-side RBAC and tenant/ownership checks; fail closed (`403`).
- `SEC-002` **Step-Up Auth:** `Sens.4` actions (admin suspensions, certificate revocations, payout changes) require non-SMS MFA.
- `SEC-003` **File & Media Security:** All uploads quarantined, malware-scanned, and re-encoded; SVG uploads blocked; served via short-lived signed URLs.
- `SEC-004` **Webhook & Payment Security:** Payment webhooks require HMAC signature + timestamp window + idempotency key. Zero raw card storage (PCI-DSS delegated to payment gateway).
- `SEC-005` **Secrets & Logging:** Secrets in managed vault only; structured logs redact tokens, passwords, and PII.

## 2. Privacy & Data Protection (`PRIV-XXX`)
- `PRIV-001` **Tenant & Org Isolation:** Org Admins see only org-owned seats/cohorts (`BR-009`).
- `PRIV-002` **Analytics Privacy:** Cohort/analytics views suppress breakdowns with `<10` learners to prevent re-identification.
- `PRIV-003` **Data Retention & Erasure:** User erasure requests anonymize/delete PII across primary DB and scheduled backup/processor windows, while preserving immutable financial/audit ledgers as legally required (`PROPOSED` — requires legal counsel sign-off).

## 3. Performance, Availability & Recovery (`PERF-XXX`, `REL-XXX`)
- `PERF-001` **API Latency:** Catalog search & core reads `<500ms` p95; authenticated mutations `<800ms` p95.
- `REL-001` **Availability Target:** `99.9%` monthly uptime (`PROPOSED` SLO).
- `REL-002` **Backup & Recovery:** Daily automated encrypted backups + point-in-time recovery; target `RPO ≤ 1 hour`, `RTO ≤ 4 hours` (`PROPOSED`), verified via quarterly restore drills.
