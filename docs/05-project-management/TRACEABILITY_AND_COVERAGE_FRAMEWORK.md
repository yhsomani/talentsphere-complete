# Product Traceability and Coverage Framework

**Document ID:** DOC-TRACE-002  
**Status:** PROPOSED — cross-artifact contract and audit method  
**Owner:** Product Operations / Requirements Architecture  
**Related:** [Existing requirements traceability](./REQUIREMENTS_TRACEABILITY.md), [journey architecture](../01-product/ECOSYSTEM_JOURNEY_ARCHITECTURE.md)

## 1. Purpose

Establish a traceability method that links users and outcomes to implementation-independent product requirements and their verification. This file does not replace existing canonical feature matrices or declare coverage counts. It defines the additional relationships needed to make the greenfield blueprint auditable.

## 2. Required traceability chain

The mandatory goal-to-verification path is:

`Business objective (BO) → stakeholder requirement (SR) → product feature/functional requirement (domain-Fxx.Rx / FR) → user type and role (USER/ROLE) → user journey (UJ) → screen (domain-Sxx) → user/system action or operation (explicit action record / domain-Pxx) → business rule (GEN-Bxx or domain-Bxx) and permission → acceptance criterion (domain-Fxx.Ax) → test case (domain-Fxx.Tx / E2E / TSP) → release gate`.

A requirement may connect to multiple journeys, screens, rules and tests. A screen may serve multiple journeys. Preserve these explicit edges; do not flatten them into one feature-level claim. Where a requirement is system-only or has no human screen, map it to the initiating system/partner actor, event/operation, operational queue or observable outcome instead of inventing a screen.

For every requirement, the minimum trace record is:

| Field | Required evidence |
| --- | --- |
| Requirement ID and owner | Stable canonical ID, one accountable owner, source and status |
| Business reason | BO and SR IDs, or a documented reason the requirement is operational/legal/security-only |
| Actor and context | USER/ROLE/SYS actor, organization context, permission and scope where relevant |
| Journey | UJ ID and step, or named system/operational flow |
| Interface/action | Screen ID plus action/operation ID; explicit system operation for headless work |
| Policy constraints | Canonical GEN-B/domain-B rule, permission and DEC/SEC/NFR constraints; use none only with a reason |
| Acceptance | One or more observable, testable Given/When/Then acceptance IDs |
| Verification | Test ID(s), test level, positive/negative/failure-path coverage and release gate |
| Dependencies/status | DATA/INT/EVT references and NOT DISCOVERED / DISCOVERED / SPECIFIED / SYNCHRONIZED / REVIEWED / VERIFIED / BLOCKED / DEFERRED / REJECTED status |

**Completeness rule:** a requirement is not complete for delivery when its acceptance criterion or test reference is missing. A feature row that names a generic test range does not prove every requirement is tested. Each criterion must point to a real test identifier and each test must identify what criterion it verifies. Record unresolved paths as gaps and block the affected release gate where material.

Additional relationships include:
- DEC constrains FR, BR, NFR, capability and release.
- GAP affects one or more USER, ROLE, JOURNEY, SCREEN, ACTION, FR, BR, DATA, INT or TC records.
- SEC constrains permission, data, integration and operational workflows.
- DOC has one owner and authority level, and references other canonical docs.
- Vendor/partner and external standards are sources for INT, DATA, SEC and NFR decisions.

## 3. Relationship rules

1. Every business objective has one or more stakeholder requirements or an explicit explanation for why it is not decomposed.
2. Every product requirement has a reason to exist, one accountable owner, a status and acceptance criteria.
3. Every product requirement traces to a business objective and stakeholder requirement, or names its mandatory operational, legal, security or quality source.
4. Every user type has one or more lifecycle journeys.
5. Every role has a scope, permission set, purpose boundary and tests.
6. Every journey step maps to a screen or a named system/actor operation.
7. Every screen maps to at least one journey and has an explicit entry and exit.
8. Every actionable control has a stable action/operation reference and an expected result; do not invent an unregistered ID family.
9. Every functional requirement has acceptance criteria and one or more TC references; each criterion resolves to a real test.
10. Every business rule has one canonical definition and tests at each relevant enforcement boundary. Exact duplicate IDs are errors; identical/similar prose is a human-review candidate, not an auto-merge.
11. Every protected action maps to a permission and negative authorization test.
12. Every data entity has owner, sensitivity, retention, deletion and audit rules.
13. Every integration has contract, data purpose, failure/retry, security and exit behavior.
14. Every notification has event, recipient, channel, preference, privacy and delivery semantics.
15. Every metric has a definition, owner, purpose and allowed use.
16. Every critical/high gap maps to affected artifacts and a closure test.
17. Every release has go/no-go evidence and unresolved risk acceptance.

## 4. Coverage status vocabulary

- **NOT DISCOVERED:** no evidence that the artifact has been scoped.
- **DISCOVERED:** inventory entry exists; detail is incomplete.
- **SPECIFIED:** fields and expected behavior are documented.
- **SYNCHRONIZED:** all affected canonical documents agree.
- **REVIEWED:** relevant specialist lens has recorded review.
- **VERIFIED:** acceptance evidence or independent review supports closure.
- **BLOCKED:** needs decision, research, professional approval, vendor input or operating resource.
- **DEFERRED:** explicitly out of current approved release scope with revisit trigger.
- **REJECTED:** documented decision with rationale.

A count of screens, features, journeys or diagrams is not a coverage percentage. Do not report a percentage unless the denominator is explicitly defined, all rows are reconciled and the evidence supports each status.

## 5. Matrix templates

### 5.1 Goal-to-requirement-to-test

| BO-ID | SR-ID | Requirement ID | Owner / status | USER/ROLE/SYS | UJ-ID / step | SCR-ID / action | BR-ID / permission | AC-ID | TC-ID / level | Release gate |
|---|---|---|---|---|---|---|---|---|---|---|

### 5.2 Requirement-to-test

| FR-ID | User/role | Journey | Screen/action | BR-ID | Permission | DATA/INT | Acceptance criteria | TC-ID | Status |
|---|---|---|---|---|---|---|---|---|---|

### 5.3 Screen-to-action

| SCR-ID | Journey | Entry | Permission/context | ACTION-ID | Input/data | Success | Failure/recovery | Exit | WCAG/locale | TC-ID |
|---|---|---|---|---|---|---|---|---|---|---|

### 5.4 Integration-to-operation

| INT-ID | Owner domain | External system | Data/purpose | Permission/consent | Contract/version | Failure/retry | Monitoring | Exit/data return | TC-ID |
|---|---|---|---|---|---|---|---|---|---|

### 5.5 Gap closure

| GAP-ID | Severity | Affected IDs | Root cause | Decision | Canonical docs synchronized | Reviewer | Acceptance/test evidence | Status |
|---|---|---|---|---|---|---|---|---|

## 6. Baseline reconciliation required

Before the greenfield inventory can be called complete, reconcile:
- Existing UJ-01 through UJ-27 with proposed JRN-001 through JRN-050; avoid duplicates and retain one canonical ID per journey.
- Existing screen IDs with journeys and proposed new screens; do not infer that all future screens are already present.
- Existing feature IDs and new capability IDs; maintain a crosswalk or record retirement.
- Existing business rules and new policy decisions; do not duplicate canonical rule definitions.
- Existing 136 indexed state diagrams and source state machines; validate transitions against each owning feature specification.
- Existing operation/field/action identifiers with the proposed ACTION-ID namespace.
- Notifications, overlays, responsive variants, permission-denied states, and terminal/recovery routes against every approved screen.
- Existing integrations and event contracts with the proposed logical domains.
- Requirement-to-test and release acceptance references.

## 7. Automated and human validation

The documentation validator must fail on broken local links/anchors in strict mode, unindexed canonical documents, duplicate identifiers in owned registries, missing feature-to-specification/traceability joins, unknown or cyclic dependencies and malformed core trace rows. It reports, and does not automatically rewrite, exact duplicate business-rule wording, repeated glossary labels and incomplete requirement/acceptance/test structures. Semantic duplicates, contradictory policy, terminology use in context and requirement sufficiency require an accountable human reviewer.

A requirement completeness review checks whether each requirement has an objective/source, actor, journey or system flow, applicable screen/action or headless operation, rule/permission, acceptance criterion, test and release status. It also checks branch coverage for invalid input, unauthorized access, external failure, retry/recovery and terminal outcomes where relevant. A static row-presence check is a screening aid, not evidence that a test passed.

## 8. Audit evidence

A final audit records: base and head commit; changed paths; documentation-only file classification; number of inventory rows by status; broken links and anchor check; duplicate/missing ID scan; diagram syntax/render checks; cross-document consistency findings; unowned requirements; untested critical rules; review findings; open/blocked gaps; and owner approval status.

Static text checks do not prove diagram rendering, user comprehension, accessibility conformance, legal compliance, security effectiveness or runtime implementation. Each evidence type must be labelled accurately.
