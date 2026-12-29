# Governance

Adds to [AGENTS.md](../../AGENTS.md), which wins on permissions, risk, approval and merging. Values live in the linked owner; do not copy them here.

**Precedence:** owner decision > [SSOT.md](../../SSOT.md) acceptance record > [AGENTS.md](../../AGENTS.md) risk rules > topic rules > skills.

- A specification is not permission to build. Build only owner-approved scope (acceptance ID in [SSOT.md](../../SSOT.md)); everything else is `PROPOSED`.
- One subject, one owner. Link, don't restate. Change updates owner + generated indexes in one PR.
- Decisions are not silently changed. Product/business/legal decisions are escalated as numbered `OD` items; never invent approval, market data, users, revenue, or compliance.
- No fake data, reviews, metrics, testimonials, or claims. Documented ≠ implemented; say which.
- Reading budget: load [SSOT.md](../../SSOT.md) + [AGENTS.md](../../AGENTS.md) + the owning sections for the task (anchors, not whole 100 KB files). State what you did not read.
- Escalation format: decision needed / options / evidence / consequence of delay / recommendation. One brief, one branch, one PR.
- Change risk classes are `R0`…`R4` from [AGENTS.md](../../AGENTS.md#risk-and-approval), written "risk R3" so they are not read as releases `R0`–`R5`. Risk R3 and above (auth, tenant, money, minors, erasure) needs deep review + refused-case tests.
- Where documents disagree and no ladder level resolves it: build to the stricter side where a value protects people, record the conflict in [risks and open decisions](../../docs/05-project-management/RISKS_AND_OPEN_DECISIONS.md), and ask. Never silently choose.
