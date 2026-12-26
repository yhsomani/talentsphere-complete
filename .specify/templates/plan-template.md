# Plan: [FEATURE NAME]

**Feature:** [spec.md link]  
**Status:** Draft | Reviewed | Approved for implementation  
**Owner:** [Accountable owner]  
**Related canonical documents:** [Links]

## 1. Summary

Summarize the chosen approach and how it satisfies the accepted user outcomes. Do not restate the full specification.

## 2. Constraints and decisions

| Decision | Selected approach | Alternatives considered | Authority / status          |
| -------- | ----------------- | ----------------------- | --------------------------- |
| [ID]     | [Approach]        | [Alternatives]          | [Owner decision / proposed] |

## 3. Domain and system boundaries

Describe responsibilities, source-of-truth ownership, trust boundaries, integrations, and failure isolation. Avoid adding deployable services without a measurable requirement.

## 4. Data and lifecycle design

Link the conceptual data model. Define ownership, invariants, consistency, retention, deletion, migration constraints, and state transitions.

## 5. API, events, and external contracts

Link canonical contracts. Define operation purpose, authorization, validation, versioning, idempotency, error semantics, event ownership, replay, and provider failure behaviour.

## 6. Security, privacy, and safety design

Map each applicable requirement to controls and verification evidence. Unresolved counsel/assessor questions remain blockers for affected releases.

## 7. Experience and accessibility design

Link screens, journeys, design-system components, responsive behaviour, content, accessibility expectations, and non-happy states.

## 8. Quality and operational design

Define verification levels, observability, capacity assumptions, resilience, backup/restore, incident response, support ownership, and release gates. Mark unratified numeric targets as proposed.

## 9. Risks and mitigations

| Risk | Impact   | Mitigation | Owner  | Gate                 |
| ---- | -------- | ---------- | ------ | -------------------- |
| [ID] | [Impact] | [Action]   | [Role] | [Release / decision] |

## 10. Delivery slices and dependencies

Describe independently valuable slices in dependency order. Link each to user stories and acceptance criteria. No implementation task is authorized merely by appearing in this plan.

## 11. Constitution check

| Principle                             | Plan alignment   | Evidence / exception |
| ------------------------------------- | ---------------- | -------------------- |
| Product intent before implementation  | [Pass / concern] | [Reference]          |
| Single source of truth                | [Pass / concern] | [Reference]          |
| Evidence, human decision, privacy     | [Pass / concern] | [Reference]          |
| Accessibility and quality             | [Pass / concern] | [Reference]          |
| Simplicity and accountable operations | [Pass / concern] | [Reference]          |

## 12. Readiness

- [ ] Every selected design traces to an accepted requirement.
- [ ] All material alternatives and trade-offs are recorded.
- [ ] No unapproved assumption is presented as a decision.
- [ ] Contracts, data, screens, operations, and security owners agree.
- [ ] Open decisions have an explicit release gate.
- [ ] Implementation approval is recorded separately.

**Plan verdict:** Draft | Needs revision | Ready for tasks | Not approved
