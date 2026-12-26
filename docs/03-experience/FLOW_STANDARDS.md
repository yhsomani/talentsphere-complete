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

For each independently meaningful control/action, the owning screen spec or linked action contract must identify:

| Field | Required content |
|---|---|
| Initial state | Default value/visibility/enabled state and empty/previous state |
| Trigger | Button, link, submit, selection, timer, external callback or system event |
| Preconditions | Authentication, account state, role, scope, resource relationship, consent, release and policy |
| Behaviour | User-visible effect and conceptual system operation |
| Validation | Field and business constraints; error outcome and location |
| Success | Confirmed result, notification/receipt and state transition |
| Failure | Permission, validation, conflict, timeout/provider/system, retry and recovery |
| Navigation | Valid screen ID, parent return, external destination or terminal state |

An action ID points to authoritative behavior; it is not a substitute for the interaction contract. Missing source information is OPEN, never invented.

## 4. State architecture

For stateful objects: initial state; valid and invalid transitions; trigger; preconditions; actor; postconditions; terminal states; timeout/expiry; retry and recovery. A navigation arrow does not establish a valid state transition.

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

Use `IDENTIFIED`, `DRAFT`, `REVIEWED`, `VALIDATED`, `RENDERED`, `APPROVED`, `OPEN`. A diagram in Git does not prove correctness or approval.
