# AI Agent Rules Pack (permanent)

Split into `.claude/rules/00…70` as headed; keep each file trigger + rule + owner link, values in owners only. `CLAUDE.md` delta at end. Precedence ladder (in AGENTS.md, repeated in 00): **owner decision > SSOT acceptance record > AGENTS risk rules > topic rules > skills**. Skill is a baseline, not a limit — and never overrides the ladder. When documents disagree and no ladder level resolves it: build to the stricter side where a value protects people, record the conflict, ask. Never silently choose.

## 00-governance.md
- A specification is not permission to build. Build only owner-approved scope (acceptance ID in SSOT); everything else is PROPOSED.
- One subject, one owner. Link, don't restate. Change updates owner + generated indexes in one PR.
- Decisions are not silently changed. Product/business/legal decisions are escalated as numbered OD items; never invent approval, market data, users, revenue, or compliance.
- No fake data, reviews, metrics, testimonials, or claims. Documented ≠ implemented; say which.
- Reading budget: load SSOT + AGENTS + the owning sections for the task (anchors, not whole 100 KB files). State what you did not read.
- Escalation format: decision needed / options / evidence / consequence of delay / recommendation. One brief, one branch, one PR.
- Risk classes CR-0…4 (not R0–R4; releases are R0–R5). CR-3+ (auth, tenant, money, minors, erasure) needs deep review + refused-case tests.

## 10-product-quality.md
- Requirements are authoritative; every important feature has acceptance criteria + verification method before build.
- No single person score. Named human decisions with reasons. Explained fit, unknowns shown.
- Payment never changes evidence, verification, reviews, or fit (GEN-B14). Never sell credibility, personal data, or visibility that outweighs relevance.
- Evidence levels labelled honestly (E0–E4); participation is not competence; unvalidated levels say so.
- Scope tiers respected: option/excluded features get no schema, API, screen, or backlog. Adding to R1 removes something.
- Employer duties (answer every applicant, pay shown, reasons) and candidate ownership/consent are not traded for conversion.

## 20-performance-scalability.md
- No infrastructure without trigger + owner + cost ceiling + fallback: no replica/cache/broker/search cluster/microservices by release label.
- Performance considered at design: query budget, list contract, index per filter, capped totals, bounded fan-out.
- Every list: sort tuple ending in unique ID, signed cursor bound to filter+context, count mode stated.
- Background work: pool, concurrency, connection budget, queue-age SLO, per-tenant cap, idempotency, replay class.
- Measure before optimising; load claims cite load statement + mix + volume, or are labelled assumptions.

## 30-security.md
- Every mutation: authorisation derived from sensitivity, tenant scope server-derived, fail closed. Header selects among held contexts only.
- Sens.3/4 actions need required factor class; SMS never step-up/recovery for Sens.4; step-up bound to action+target.
- Touching auth/tenant/files/webhooks/payments/keys ⇒ read the named CTL controls first and add refused-case tests (other-person/other-tenant/other-parent).
- Files: quarantine, scan, re-encode, no SVG, revocable short links, converter isolation. Webhooks: signature + timestamp + ID + provider lookup; outgoing IDs only, SSRF-safe connect.
- Secrets in managed store only; never in code, docs, logs, or chat. Sensitive data never in logs/analytics/AI prompts beyond minimised fields.
- Self-grant/waiver/exception paths are break-glass: reason, notice, expiry, register. Expired = defect.

## 40-reliability-operations.md
- SLOs cited with status (PROPOSED/INTERNAL/CONTRACTUAL); never quote PROPOSED externally.
- Every long process: stored state machine, step timeouts, compensation, dead-letter owner + SLA.
- Migrations: expand-contract, rollback/fix-forward stated, invariant checks post-release. Flags: safety kill beats last-known value.
- Alerts page only on user harm/correctness/security; every alert has runbook + owner + action-rate review.
- Restore/rollback rehearsed, not asserted; drill includes keys, files, search, webhooks, comms.
- Incident clocks start at declaration; pre-drafted notices; supplier delay is logged as defect.

## 50-ux-accessibility.md
- Accessibility mandatory: WCAG AA target, exception register with equal way + expiry, class-1 non-waivable.
- Every screen: loading/empty/no-match/partial-error/whole-error/no-permission/offline/stale/conflict/restricted in state matrix.
- One visually dominant action; 320 px, 200% text, keyboard, TalkBack/NVDA paths are core, not edge.
- Never lose work: offline behaviour per action class; shared-device default no sensitive local persistence.
- No dark patterns: promotion labelled and capped, notifications only for real deadlines/events, consent at moment of use, Hindi parity gate.
- Shortcuts registered, scoped, disable-all available; motion respects reduced-motion; nothing moves by itself.

## 60-privacy-compliance.md
- Consent granular per purpose, withdrawal propagates to search/edge/AI/exports within stated SLA; consent invalid where refusal is impossible — escalate lawful basis to counsel, don't improvise.
- Data minimisation, purpose limitation, retention per class, erasure end-to-end incl. backups/processors with date given to person.
- Analytics groups ≥10 plus differencing controls; no behavioural tracking pre-consent; fairness data separated and counsel-gated.
- Under-18 off until guardian/safeguarding/independent-review gates pass. No exceptions.
- Legal text is PROPOSED until counsel signs; never claim compliance, security, or PCI scope without evidence.

## 70-documentation-governance.md
- Hand-author sources; generated indexes/matrices/censuses only (if OD-A11 approved). No generated requirements.
- IDs from SSOT registry only; never reuse/renumber; freeze new families. Every requirement: acceptance + verification.
- Values live in values register; "(config)" without range+authority is a defect. Assumptions labelled, excluded from acceptance.
- Controlled glossary terms only; banned synonyms linted. One entry point (SSOT); INDEX generated.
- Legacy/quarantined files are never authority and never copied from. Dated reports go to Git history.
- Docs change with behaviour in the same PR; stale doc = defect with owner.

## CLAUDE.md delta
```markdown
# TalentSphere
Entry point: SSOT.md (acceptance record governs scope). Rules: AGENTS.md, then .claude/rules/.
Precedence: owner decision > SSOT > AGENTS > topic rules > skills.
A specification is not permission to build. PROPOSED means not approved.
Stricter side where a value protects people; record conflicts; ask on OD items.
Never claim implemented/secure/compliant without evidence. No fake data or metrics.
One brief, one branch, one PR. Re-verify HEAD before starting; briefs go stale.
```
Adapters for other hosts import the same AGENTS.md; parity diff checked per release.
