# Security

Adds to [AGENTS.md](../../AGENTS.md), which wins on permissions, risk, approval and merging. Values live in the linked owner; do not copy them here.

- Consider security in every workflow you touch; use the [controls](../../docs/02-architecture/SECURITY_SPECIFICATION.md#6-controls).
- Never trust client-side validation alone. The server checks every input, file and price.
- Every mutation checks authorization on the server. Tenant and user data stay isolated.
- Never expose secrets in code, bundles, logs, URLs or answers. Never log sensitive data.
- A change to sign-in, access, money, uploads, personal data or a webhook needs a security review and tests for the refused cases.
- Do not enable link-based password reset while CF-22 is open. If the owner approves it, implement and verify the conditional lifecycle in CTL-73; otherwise retain CTL-05 and the approved code-based recovery path.
