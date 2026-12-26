# Requirements Quality Checklist: [FEATURE NAME]

**Purpose:** Review the specification as a testable statement of intent.  
**Feature:** [spec.md link]  
**Reviewer:** [Name / role]  
**Status:** Not reviewed | In review | Accepted with recorded exceptions

Mark an item complete only after a reviewer has inspected the relevant specification. A checked item does not mean implementation or testing is complete.

## User and business outcomes

- [ ] The user problem and desired outcome are explicit.
- [ ] Each actor and their permissions are defined.
- [ ] User stories are independently valuable and testable.
- [ ] Priorities reflect user value, risk, and dependencies.
- [ ] Scope and non-goals are explicit.

## Functional completeness

- [ ] Requirements are atomic, uniquely identified, and unambiguous.
- [ ] Preconditions, triggers, inputs, outputs, and side effects are defined.
- [ ] Business rules and calculations have an authoritative owner.
- [ ] State machines define allowed and forbidden transitions.
- [ ] Duplicate, concurrent, retry, and partial-failure behaviour is defined.
- [ ] Empty, loading, success, error, denied, stale, and recovery states are covered.

## Trust, security, and privacy

- [ ] Data purpose, sensitivity, access, consent, and retention are stated.
- [ ] Tenant and record ownership are explicit.
- [ ] Abuse, fraud, impersonation, moderation, appeals, and human review are addressed.
- [ ] Export, correction, revocation, and erasure behaviours are defined.
- [ ] Legal questions are assigned to counsel and not presented as settled.

## Experience and accessibility

- [ ] Primary and alternative journeys are complete.
- [ ] Keyboard, screen-reader, responsive, low-bandwidth, and localization needs are covered.
- [ ] Shared-device and interrupted-session cases are covered.
- [ ] Content is plain, truthful, and respectful.
- [ ] Destructive actions and irreversible outcomes are explained.

## Data, integration, and operations

- [ ] Entity ownership and lifecycle are defined.
- [ ] API/event/provider contracts have named canonical owners.
- [ ] Timeout, retry, idempotency, and provider outage behaviour are specified.
- [ ] Auditability, observability, backup, restore, and support responsibilities are defined.
- [ ] Dependencies and migration/compatibility risks are recorded.

## Acceptance and traceability

- [ ] Every requirement maps to one or more acceptance scenarios.
- [ ] Success measures identify numerator, denominator, population, and time window.
- [ ] Numeric targets are approved or explicitly marked proposed.
- [ ] Business objectives, features, requirements, tests, and roadmap items trace end-to-end.
- [ ] Readiness verdict and unresolved items are explicit.
