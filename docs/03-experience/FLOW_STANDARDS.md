# User-Flow and Interaction Contract Standards

## 1. Single source of truth

- Scope, features and releases: PRD and Feature Catalogue.
- Roles and permissions: Access Control.
- Navigation: Information Architecture.
- Journey narratives: User Journeys.
- Business processes: BRD §13 and Business Rules.
- Screen structure, field constraints, actions, states and route behavior: nine canonical screen files.
- Flow diagrams: `docs/03-experience/flows/`; diagrams visualize the source and do not override it.

## 2. IDs

Preserve existing IDs. Each screen diagram uses `FLOW-<SCREEN-ID>`. A workflow-bearing nested interface uses `UIX-<PARENT-SCREEN-ID>-NN` only when it has independent purpose, entry/exit, permission, action lifecycle or state. Do not assign IDs to ordinary tabs, tooltips, decorative states or field errors.

## 3. Interaction contract

This is the only definition of the contract. For each independently meaningful control or action, the owning screen specification, feature specification or API part must answer:

| Field | Required content |
|---|---|
| Actor and context | Person, role or system principal; personal or organization context; unit and resource scope |
| Initial state | Default value, visibility, enabled state; empty and earlier data |
| Trigger | Button, link, submit, selection, keyboard action, timer, external callback or system event |
| Preconditions | Authentication, account state, permission, scope, ownership, consent, entitlement, release and policy |
| Behaviour | What the person sees change, and the operation ID |
| Validation | Field and business constraints, where the message appears; the server repeats every check |
| Success | Confirmed result, new state, receipt, notification |
| Pending | What is shown while work continues in the background |
| Failure | Denial, validation, conflict, rate limit, timeout or provider error; entries kept; retry is safe or first checks the status |
| Concurrency | Version check, idempotency key, answer to stale data |
| Notification | Recipient, channel and timing, only where a rule names them |
| Navigation | Screen ID or a [destination tag](SCREEN_SPECIFICATIONS.md#destination-and-entry-tags) |
| Recovery | Cancel, back, undo, session expiry, dispute or appeal, where they apply |
| Audit and privacy | Actor, purpose, consent and audit event, where required |
| Accessibility | Name, role, state, focus and announcement beyond the shared rules |
| Analytics | Event name, only with consent and without personal content |
| Test | Criterion and test ID; refused cases for protected actions |

Most fields have a shared default and are written down only when a control differs: screen states in [screen specifications §3](SCREEN_SPECIFICATIONS.md#3-states-every-screen-has), patterns PAT-01 to PAT-32 in the [UX specification](UX_SPECIFICATION.md#2-interaction-patterns), errors, rate classes and idempotency in the [API specification](../02-architecture/API_SPECIFICATION.md), decision order in [access control §5](../02-architecture/ACCESS_CONTROL.md#5-decision-order). An operation ID points to the behaviour; it does not replace a missing answer. Missing source information is OPEN, never invented.

**Reject a contract** when it says only "click action"; a decision has no named outcomes; a protected record can be reached by a direct address; the system can send, publish, pay, reject or share without the human decision that a rule requires; an unknown timeout can repeat a payment or an outside request; a failure leaves the state unclear; a notification has no permitted recipient, or no consent or other basis for sending it; an overlay has no close or back path; or the success state does not fit the life cycle of the entity.

## 4. State architecture

The nine feature specifications and [FRD §24](../01-product/FRD.md#24-shared-state-machines) own the life cycles. For each one record: the entity; the initial state; each transition with its trigger, starting and approving actor, permission, scope, consent and guard rule; the state change, side effects and notification; transitions that are refused; timeout or expiry; retry and recovery; terminal states and whether they reopen. A navigation arrow does not establish a valid state transition.

## 5. Branch completeness

Every decision has explicit outcomes. Binary choices use Yes/No; multi-outcome decisions name exact states. Each branch ends at a canonical screen ID, named external destination, parent return, documented terminal state or OPEN decision.

## 6. Diagram notation

| Shape | Meaning |
|---|---|
| Rounded rectangle | Start / end |
| Rectangle | Screen, user action or system operation |
| Diamond | Decision |
| Parallelogram | User input or output |
| Document | Notification, confirmation, generated document or receipt |
| Cylinder | Conceptual data/state store |

Use labelled arrows, stable IDs, one direction, bounded subdiagrams and readable nodes. Each screen diagram is independently understandable and links to other screen diagrams.

## 7. Shared paths

Apply only when relevant: direct navigation rechecks access; denied/not-found protected resources reveal no data; field errors stay local and preserve entries when safe; failed operations are never shown as successful; retries are safe/idempotent or first check status; session expiry returns through identity flow without auto-submitting sensitive actions; notifications exist only where business rules specify trigger, recipient, channel and timing.

## 8. Review statuses

Use `IDENTIFIED`, `DRAFT`, `REVIEWED`, `VALIDATED`, `RENDERED`, `APPROVED`, `OPEN`. They are independent: a diagram in Git, a clean render or a link check does not prove that the flow is correct or approved. Current counts are in the [coverage register](FLOW_COVERAGE_REGISTER.md).

## 9. Checks for diagrams

A diagram is `RENDERED` only after a Mermaid renderer has drawn it without an error on the commit named in the coverage register. Balanced code fences are not enough. In a sequence diagram a semicolon ends the statement, so it must not appear in message text.
