# Security

Adds to [AGENTS.md](../../AGENTS.md). Owner: [Security Specification](../../docs/02-architecture/SECURITY_SPECIFICATION.md), [Access Control](../../docs/02-architecture/ACCESS_CONTROL.md).

- Every mutation: authorisation derived from sensitivity, tenant scope server-derived, fail closed. Header selects among held contexts only.
- `Sens.3`/`4` actions need required factor class; SMS never step-up/recovery for `Sens.4`; step-up bound to action+target.
- Touching auth/tenant/files/webhooks/payments/keys ⇒ read the named `CTL` controls first and add refused-case tests (other-person/other-tenant/other-parent).
- Files: quarantine, scan, re-encode, no SVG, revocable short links, converter isolation. Webhooks: signature + timestamp + ID + provider lookup; outgoing IDs only, SSRF-safe connect.
- Secrets in managed store only; never in code, docs, logs, or chat. Sensitive data never in logs/analytics/AI prompts beyond minimised fields.
- Self-grant/waiver/exception paths are break-glass: reason, notice, expiry, register. Expired = defect.
