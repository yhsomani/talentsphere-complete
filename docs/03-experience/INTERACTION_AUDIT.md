# Screen Interaction Contract Audit Register

**Status:** Discovery baseline · no per-control audit passed · documentation-only.  
**Authority:** [Nine screen specification files](SCREEN_SPECIFICATIONS.md) own the control/field/action-ID inventory. The nine domain feature specifications own operation behavior and business rules. [UX Specification](UX_SPECIFICATION.md) owns shared interaction patterns; [FRD](../01-product/FRD.md) owns shared functional behavior and acceptance criteria; [Access Control](../02-architecture/ACCESS_CONTROL.md) owns the permission guards.

## 1. Source inventory

| Screen specification group | Screens | Distinct operation-ID values in this file | Distinct field-ID values in this file | Overlay keyword search hits* |
|---|---:|---:|---:|---:|
| [CAM / FRL / VEN](screens/campus-freelance-ventures.md) | 57 | 163 | 287 | 6 |
| [IDN / PRO](screens/identity-profile.md) | 40 | 129 | 154 | 21 |
| [JOB / REC](screens/jobs-recruitment.md) | 38 | 121 | 234 | 10 |
| [LRN](screens/learning.md) | 39 | 96 | 196 | 4 |
| [ORG / PAY](screens/organizations-commerce.md) | 42 | 142 | 210 | 1 |
| [PRJ / CAR / MNT](screens/portfolio-career-mentorship.md) | 41 | 150 | 208 | 8 |
| [SKL / ASM / CRD](screens/skills-assessment-credentials.md) | 46 | 143 | 151 | 10 |
| [SOC / MSG / COM / EVT](screens/social-community-events.md) | 48 | 187 | 204 | 19 |
| [TRS / PLT](screens/trust-platform.md) | 54 | 153 | 125 | 14 |
| **Total** | **405** | **1,284 file-local distinct operation-ID values** | **1,769 file-local distinct field-ID values** | **93 keyword hits** |

*Overlay keyword search looked for the words dialog, drawer, modal, wizard, confirmation and sheet. This is a discovery cue count only; it is not a count of unique interfaces and does not establish that each hit is a separate interface. Operation-ID counts are distinct within each screen document and summed; cross-file duplicate operation IDs have not been globally de-duplicated.

## 2. Interaction contract required for every control

For every button, link, menu item, form submit, tab, filter, search input, sort, pagination action, card, file action, upload/download, external link, contextual overlay and system-triggered action, record:

| Contract field | Required evidence |
|---|---|
| Unique action/interface ID | Stable action ID or UIX ID; parent screen relationship |
| Initial state | Default value, selected/enabled/visible state; empty and pre-existing data |
| Trigger | Exact user or system event |
| Entry and preconditions | Account state; context; role/grant; ownership; assignment; consent; release and policy |
| Behaviour | User-visible change and conceptual operation ID |
| Validation | Field validation and business rule, with failure message/source |
| Success | Postcondition, new state, receipt/confirmation |
| Failure | Denial, validation failure, conflict, network/provider timeout, idempotent retry/status check |
| Notification | Trigger, recipient, channel, timing and delivery failure, only where specified |
| Navigation | Exact screen ID, parent return, named external destination or terminal state |
| Recovery | Cancel/back, undo, session expiry, retry, dispute/appeal where applicable |
| Audit and privacy | Actor, purpose, consent, evidence and audit event where required |

## 3. Shared rules that apply to screen contracts

- [Screen Specifications §3–§4](SCREEN_SPECIFICATIONS.md#3-states-every-screen-has): default loading, empty, partial/page error, no permission, offline, success, unsaved and conflict states; field types and server-side revalidation.
- [UX Specification §2](UX_SPECIFICATION.md#2-interaction-patterns): PAT-01–PAT-32 for lists, filters, forms, multistep tasks, autosave, bulk actions, destructive actions, uploads, schedule, consent, step-up, payment, fit explanations, reports/blocks, acting for an organization, audience, conflict, offline and long work.
- [FRD](../01-product/FRD.md): shared functional requirements FR-01–FR-81, shared state machines, calculations and acceptance criteria.
- [Business Rules](../01-product/BUSINESS_RULES.md): GEN-B and domain rules governing consent, people, evidence, hiring, content, money, records and appeals.
- [Access Control](../02-architecture/ACCESS_CONTROL.md): authentication, active context, role/capability, resource scope, ownership, membership, consent, policy, delegation and two-person approval.

## 4. Audit status

| Audit | Status | Reason |
|---|---|---|
| Screen action/field identifier discovery | **PASS — inventory extracted** | Per-file counts above |
| Per-control initial state and trigger | **OPEN** | No 1:1 audited contract register yet |
| Preconditions and permission guards | **OPEN** | Each action must be checked against current Access Control scope and source role |
| Validation and error-message coverage | **OPEN** | Field rules are documented, but no cross-screen message/outcome audit is complete |
| Success and failure outcomes | **OPEN** | Screen flows aggregate the action row and do not yet expand every action ID into its own branch |
| Notification trigger/recipient/channel | **OPEN** | Must be resolved from PLT and relevant domain specifications; do not infer |
| Navigation and external integrations | **PARTIAL** | [NAVIGATION_AUDIT.md](NAVIGATION_AUDIT.md): every row names entries and exits; `[external]` exits still need registry entries (UXF-006) |
| Cancel/back/session/undo/retry | **PARTIAL** | Shared UX patterns exist; per-action applicability not audited |
| Nested interface census and UIX IDs | **OPEN** | 93 keyword hits need classification into unique dialogs/drawers/wizards/confirmations or ordinary states |
| State transitions and side effects | **OPEN** | 136 existing state diagrams indexed; transition guard/actor/side-effect review pending |
| Render and accessibility | **NOT RUN** | No Mermaid renderer available in this working environment; visual/focus/accessibility review remains required |

## 5. Critical reviewer rejection criteria

Reject a control contract if any of the following applies: it says only “click action”; a decision has no explicit outcomes; a protected resource can be exposed through a direct route; the system can send/publish/pay/reject/share without the required human decision; a payment or external request can be duplicated after an unknown timeout; a failure leaves an ambiguous object state; a notification has no authorized recipient or consent basis; a modal has no close/escape/back path; or the screen's success state is inconsistent with the entity lifecycle.

## 6. Completion rule

The 405 screen-level DRAFT diagrams are a structural map, not a per-control completion claim. A screen moves to VALIDATED only when each meaningful control/interface has the contract in §2, its decision branches resolve, and its governing FR/GEN-B/domain rule, acceptance criterion, screen ID and state transition are linked. The coverage register must report this separately from screen diagram counts.
