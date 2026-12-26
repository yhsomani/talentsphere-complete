# Product Traceability and Coverage Framework

**Document ID:** DOC-TRACE-002  
**Status:** PROPOSED — cross-artifact contract and audit method  
**Owner:** Product Operations / Requirements Architecture  
**Related:** [Existing requirements traceability](./REQUIREMENTS_TRACEABILITY.md), [journey architecture](../01-product/ECOSYSTEM_JOURNEY_ARCHITECTURE.md)

## 1. Purpose

Establish a traceability method that links users and outcomes to implementation-independent product requirements and their verification. This file does not replace existing canonical feature matrices or declare coverage counts. It defines the additional relationships needed to make the greenfield blueprint auditable.

## 2. Required traceability chain

@@USER → PERSONA → ACCOUNT → ROLE → PERMISSION → JOURNEY → SCREEN → ACTION → FEATURE → FR/NFR → BR → DATA → INT/EVT → ANALYTIC → TC → RELEASE@@

Additional relationships include:
- DEC constrains FR, BR, NFR, capability and release.
- GAP affects one or more USER, ROLE, JOURNEY, SCREEN, ACTION, FR, BR, DATA, INT or TC records.
- SEC constrains permission, data, integration and operational workflows.
- DOC has one owner and authority level, and references other canonical docs.
- Vendor/partner and external standards are sources for INT, DATA, SEC and NFR decisions.

## 3. Relationship rules

1. Every user type has one or more lifecycle journeys.
2. Every role has a scope, permission set, purpose boundary and tests.
3. Every journey step maps to a screen or a named system/actor operation.
4. Every screen maps to at least one journey and has an explicit entry and exit.
5. Every actionable control has an ACTION-ID and expected result.
6. Every functional requirement has acceptance criteria and one or more TC references.
7. Every business rule has one canonical definition and tests at each enforcement boundary.
8. Every protected action maps to a permission and negative authorization test.
9. Every data entity has owner, sensitivity, retention, deletion and audit rules.
10. Every integration has contract, data purpose, failure/retry, security and exit behavior.
11. Every notification has event, recipient, channel, preference, privacy and delivery semantics.
12. Every metric has a definition, owner, purpose and allowed use.
13. Every critical/high gap maps to affected artifacts and a closure test.
14. Every release has go/no-go evidence and unresolved risk acceptance.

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

### 5.1 Requirement-to-test

| FR-ID | User/role | Journey | Screen/action | BR-ID | Permission | DATA/INT | Acceptance criteria | TC-ID | Status |
|---|---|---|---|---|---|---|---|---|---|

### 5.2 Screen-to-action

| SCR-ID | Journey | Entry | Permission/context | ACTION-ID | Input/data | Success | Failure/recovery | Exit | WCAG/locale | TC-ID |
|---|---|---|---|---|---|---|---|---|---|---|

### 5.3 Integration-to-operation

| INT-ID | Owner domain | External system | Data/purpose | Permission/consent | Contract/version | Failure/retry | Monitoring | Exit/data return | TC-ID |
|---|---|---|---|---|---|---|---|---|---|

### 5.4 Gap closure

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

## 7. Audit evidence

A final audit records: base and head commit; changed paths; documentation-only file classification; number of inventory rows by status; broken links and anchor check; duplicate/missing ID scan; diagram syntax/render checks; cross-document consistency findings; unowned requirements; untested critical rules; review findings; open/blocked gaps; and owner approval status.

Static text checks do not prove diagram rendering, user comprehension, accessibility conformance, legal compliance, security effectiveness or runtime implementation. Each evidence type must be labelled accurately.
