# Experience, Navigation and Context Architecture

**Document ID:** DOC-UX-ARCH-001  
**Status:** PROPOSED — greenfield experience architecture  
**Owner:** Principal UX Architecture  
**Companion:** [Master Blueprint](../../specs/002-greenfield-ecosystem-blueprint/spec.md)

## 1. Experience model

TalentSphere is one product with distinct workspaces, not a single dashboard with every feature exposed to every user. Navigation is derived from intent, capability, role, active context, subscription entitlement, lifecycle state and device constraints. The same person may enter as a learner, then act as a mentor or an organization recruiter, but these are explicit journeys and authorization contexts.

## 2. Experience surfaces

| Surface ID | Surface | Primary users | Navigation and responsibility |
|---|---|---|---|
| SUR-001 | Public web | Visitor, prospect, credential verifier | Product explanation, public learning/opportunity discovery, public credential verification, pricing, legal and support |
| SUR-002 | Personal workspace | Individual account holders | Home, career goals, skills/evidence, learning, projects/portfolio, opportunities, applications, connections, settings and data rights |
| SUR-003 | Expert workspace | Instructor, mentor, assessor, creator | Qualification, content/session creation, assignments, reviews, learner support, rights, quality and earnings |
| SUR-004 | Organization workspace | Employer, institution, provider, enterprise, community | Organization switcher, team, verification, roles, billing, programmes, jobs, candidates, learning and reports |
| SUR-005 | Hiring workspace | Recruiter, hiring manager, interviewer | Requisition, applicant pipeline, evidence packet, interview, scorecards, decisions, communications and audit |
| SUR-006 | Institution workspace | Placement, faculty and programme staff | Cohorts, course/programme mapping, student consent, employer engagement, placement and outcome reports |
| SUR-007 | Commerce workspace | Buyer, seller, finance operator | Plan, entitlement, quote, order, invoice, payment status, refund, payout and reconciliation views |
| SUR-008 | Trust and support | Reporter, subject, support, moderator, appeal reviewer | Report, case status, secure communication, evidence request, appeal and remedy |
| SUR-009 | Platform operations | Authorized staff | Restricted queues for reliability, risk, policy, content, finance and audit |
| SUR-010 | Partner/developer portal | Integration partner, customer developer | App registration, scopes, sandbox, events, versioning, logs, rotation and support |

## 3. Global navigation principles

1. **Always show context.** Clearly display whether the user acts personally or for which organization/unit and in which role.
2. **Explicit switching.** Context switch is a dedicated action with a confirmation when drafts or open workflows are affected.
3. **No privilege blending.** Switching context does not inherit permissions, saved filters or candidate access from the previous context.
4. **Task-first navigation.** Surface the next useful action for the active lifecycle; do not turn the home page into a feature catalogue.
5. **Evidence is inspectable.** Every claim or recommendation links to provenance, explanation, date, status and sharing controls.
6. **Transparent outcomes.** Status, decision owner, next step, expected time and appeal/support route are visible where appropriate.
7. **Progressive disclosure.** Advanced configuration belongs to the workspace and role that needs it.
8. **Safe exits.** Destructive actions, payment commitments, public sharing and irreversible changes require contextual explanation and undo/recovery policy.
9. **No hidden upsell gates.** Paid limits are described before the user invests work; safety and data rights are never paywalled.
10. **Consistent global patterns.** Search, notifications, help, locale, account settings, consent and context remain predictable.

## 4. Screen discovery method

Do not fix a target screen count. A screen is added when a distinct user task, decision, configuration, permission state or recovery path requires a stable experience contract. Do not inflate screen inventories by treating every responsive layout as a separate screen; document responsive variants in the owning screen.

Every screen specification must define:

- ID, owner, name, goal, user problem and related journey.
- Surface, route, navigation parent, deep-link rules and exit destinations.
- Supported roles, active context, permission and purpose checks.
- Primary/secondary actions and action identifiers.
- Data required, data owner, field-level visibility and freshness.
- Layout regions, information priority, components and content rules.
- Input type, constraints, validation timing and validation message.
- Loading, empty, partial, offline, success, failure, pending, disabled and denied state.
- Retry, resume, cancellation, correction, rollback, support and appeal routes.
- Overlay inventory: dialog, modal, drawer, popover, sheet, menu, toast, banner, tooltip and confirmation.
- Notification triggers, recipient, channel and preference.
- Analytics events, metric owner and privacy classification.
- Accessibility name/role/state, focus order, keyboard and screen-reader behaviour.
- Responsive behavior, touch targets, zoom/reflow and orientation.
- Localization: text expansion, dates, numbers, currencies, pluralization and RTL.
- Acceptance criteria, test scenarios, decision dependencies and last review.

## 5. Interaction contract

Every actionable control receives a unique ACTION-ID and records:

| Field | Required definition |
|---|---|
| Actor | Person, role or system principal |
| Context | Personal or organization, including tenant/unit/resource scope |
| Preconditions | Permission, state, consent, entitlement and data freshness |
| Trigger | Click, submit, keyboard action, gesture, webhook or timer |
| Effect | Data command, navigation, API/integration, calculation or no side effect |
| Validation | Client guidance plus authoritative server validation |
| Success | Persisted result, next state, destination and notification |
| Failure | Error code, safe message, preserved input and retry path |
| Pending | What user sees when work is asynchronous |
| Concurrency | Conflict handling, idempotency and stale-data response |
| Audit | Actor, purpose, resource, time, decision and correlation reference |
| Accessibility | Name, role, state, focus and announcement |
| Analytics | Event name and privacy-limited properties |
| Test | Positive, negative, boundary, abuse and recovery scenarios |

## 6. Global state families

- **Loading:** initial, refresh, lazy section, background save and long-running task.
- **Empty:** first use, no results, filtered-out, no permission-visible records, expired and no longer available.
- **Success:** saved, submitted, published, issued, sent, completed and reconciled.
- **Partial:** some sources unavailable, some imports failed, partial results or partial refunds.
- **Failure:** validation, network, service, provider, rate limit, conflict, timeout and unknown outcome.
- **Restricted:** authentication, permission, purpose, consent, age, account, tenant, moderation, entitlement and legal restriction.
- **Recovery:** retry, resume, refresh, reauthenticate, request access, contact support, appeal, export and cancel.
- **Terminal:** completed, rejected, withdrawn, expired, revoked, closed, deleted or legally retained.

A generic error page is not sufficient for a workflow that has money, evidence, applications, safety or external side effects.

## 7. Navigation and journey quality gates

- Every screen has at least one journey, trigger and exit destination.
- Every journey step links to a screen or an explicit non-UI actor/system action.
- Every terminal state explains why it ended and what remains possible.
- Every protected route has an authorization-denied experience that does not reveal record existence.
- Every modal/sheet/drawer has focus handling, close/escape policy and post-close focus restoration.
- Every important action has success/failure/pending feedback and no silent data loss.
- Back navigation never repeats a payment, application submit, assessment submission or irreversible action without idempotency and confirmation.
- Mobile and web share the same business outcomes but may use different presentation patterns.

## 8. Required validation

Validate the navigation with real learners, candidates, recruiters, instructors, institution administrators and assistive-technology users. A document review cannot prove findability, comprehension, cognitive load, language clarity or accessible use.
