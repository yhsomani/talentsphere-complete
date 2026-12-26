# Feature Specification: [FEATURE NAME]

**Spec ID:** [NNN-feature-slug]  
**Status:** Draft | Clarification required | Ready for planning | Approved  
**Owner:** [Accountable product owner]  
**Source of truth:** [Canonical document(s)]  
**Last reviewed:** [YYYY-MM-DD]

## 1. Outcome

Describe the user problem, desired outcome, and why it matters. Do not describe implementation.

## 2. Users and actors

| Actor   | Goal   | Permissions / constraints |
| ------- | ------ | ------------------------- |
| [Actor] | [Goal] | [Constraints]             |

## 3. Scope

### In scope

- [Capability and user outcome]

### Out of scope

- [Explicit exclusions and reason]

### Dependencies

- [Feature, policy, external party, or decision]

## 4. User scenarios and testing

Write independently valuable, testable user stories in priority order.

### User Story 1 — [Title] (Priority: P1)

**Story:** As a [user], I need [capability] so that [outcome].

**Why this priority:** [Value and risk].

**Independent test:** [A scenario that can be validated without implementing unrelated stories].

**Acceptance scenarios:**

1. **Given** [initial state], **When** [action], **Then** [observable result].
2. **Given** [exceptional state], **When** [action], **Then** [safe and understandable result].

[Repeat for each story.]

## 5. Functional requirements

Use stable IDs owned by this specification or the canonical domain document. Each requirement must state one observable behaviour.

- **FR-001:** The product MUST [behaviour].
- **FR-002:** The product MUST [permission, validation, or state behaviour].

Mark unresolved facts explicitly as `[NEEDS DECISION: owner and gate]`. Do not hide ambiguity in vague prose.

## 6. Business rules and permissions

| Rule ID | Rule   | Actor / scope | Source of authority                   |
| ------- | ------ | ------------- | ------------------------------------- |
| [ID]    | [Rule] | [Scope]       | [Canonical business rule or decision] |

## 7. Lifecycle and state transitions

Define states, allowed transitions, who can trigger them, side effects, reversals, and terminal states. Include sequence or state diagrams where they clarify behaviour.

## 8. Data concepts

List conceptual entities, ownership, relationships, sensitivity, retention/deletion implications, and user-visible meaning. Physical schema belongs in the plan/data-model artifact and the owning architecture document.

## 9. Failure modes and edge cases

Cover, where relevant: invalid input, missing data, duplicate action, concurrent changes, expired permissions, cross-tenant access, provider timeout, retry/replay, partial failure, user interruption, recovery, deletion, consent withdrawal, and appeal.

## 10. User experience and accessibility

Specify entry points, navigation, responsive expectations, content, loading/empty/success/error/denied states, keyboard and screen-reader behaviour, localization, and low-bandwidth/shared-device constraints.

## 11. Security, privacy, and trust

Define data purpose, lawful-basis questions, consent, minimization, visibility, authorization, audit, threat/abuse cases, moderation, human review, retention, export, and erasure.

## 12. Integrations and notifications

State the business event, sender/receiver, data exchanged, user notice, failure/retry behaviour, idempotency expectations, and provider dependency. Contract detail belongs in the canonical API/integration owner.

## 13. Success criteria

Use measurable outcomes. Identify the event, population, time window, and source. If a numeric threshold has not been approved, state **Baseline required; threshold requires owner approval**. Do not invent targets.

| ID     | Outcome   | Measurement                  | Threshold / status                     |
| ------ | --------- | ---------------------------- | -------------------------------------- |
| SC-001 | [Outcome] | [Event, denominator, period] | [Approved target or baseline required] |

## 14. Assumptions, open decisions, and risks

| ID   | Type                         | Statement   | Evidence / owner | Needed before |
| ---- | ---------------------------- | ----------- | ---------------- | ------------- |
| [ID] | Assumption / decision / risk | [Statement] | [Reference]      | [Gate]        |

## 15. Traceability

| Business objective | Requirement | User story | Acceptance scenario | Canonical feature / rule | Test reference |
| ------------------ | ----------- | ---------- | ------------------- | ------------------------ | -------------- |
| [ID]               | [FR-ID]     | [US-ID]    | [AC-ID]             | [ID]                     | [T-ID]         |

## 16. Readiness decision

- [ ] User outcomes are clear and independently testable.
- [ ] Requirements are atomic, unambiguous, and uniquely identified.
- [ ] Main, alternative, failure, and recovery flows are specified.
- [ ] Permissions, data purpose, privacy, security, and accessibility are covered.
- [ ] Every success criterion is measurable and honest about unapproved targets.
- [ ] Dependencies and open decisions have owners and gates.
- [ ] Canonical documents and traceability links are updated.

**Specification verdict:** Draft | Needs clarification | Ready for plan | Rejected  
**Decision maker and date:** [Name / role / date]
