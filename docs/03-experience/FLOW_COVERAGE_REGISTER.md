# TalentSphere — User-Flow Coverage Register

**Status:** Discovery baseline and batch tracking · no completion claim. Updated from `main` `32c0b5ef` (26 December 2026).

## 1. Baseline coverage

| Measure | Identified | Existing / drafted | Validated | Render-checked | Approved |
|---|---:|---:|---:|---:|---:|
| Product domains | 22 | 22 in catalogue | 0 end-to-end audits | 0 | 0 |
| Features | 214 | 214 catalogued | 0 fully flow-traced | 0 | 0 |
| First-class screens | 405 | 405 screen specs | 0 screen-by-screen flow audits | 0 | 0 |
| Unique screen IDs | 405 | 405 | 405 unique at discovery | n/a | n/a |
| User journeys | 27 | 27 narrative journeys | 0 role-diagram audits | 0 | 0 |
| Business processes | 13 | 13 BRD process definitions | 0 consolidated diagram audits | 0 | 0 |
| Formal roles/capabilities | 35 | 35 in Access Control | 0 full role-to-screen audits | n/a | 0 |
| Workflow-bearing nested interfaces | Not counted | Embedded in parent specs | 0 | 0 | 0 |
| Individual screen-flow diagrams | 405 expected | 0 at discovery baseline | 0 | 0 | 0 |
| Role-journey diagrams | 27 expected | 5 diagrams in proposed wedge flow set only | 0 | 0 | 0 |
| Cross-role business-process diagrams | 13 expected | No full-product consolidated set | 0 | 0 | 0 |
| State-transition models | To derive from domain specs | 2 proposed wedge state tables only | 0 full-product audits | 0 | 0 |

## 2. Feature and screen baseline

| Domain | Features | Screen specifications |
|---|---:|---:|
| ASM | 13 | 23 |
| CAM | 10 | 28 |
| CAR | 9 | 12 |
| COM | 7 | 11 |
| CRD | 7 | 14 |
| EVT | 8 | 15 |
| FRL | 8 | 19 |
| IDN | 10 | 24 |
| JOB | 12 | 17 |
| LRN | 20 | 39 |
| MNT | 7 | 17 |
| MSG | 5 | 7 |
| ORG | 11 | 23 |
| PAY | 10 | 19 |
| PLT | 14 | 29 |
| PRJ | 7 | 12 |
| PRO | 10 | 16 |
| REC | 14 | 21 |
| SKL | 7 | 9 |
| SOC | 11 | 15 |
| TRS | 10 | 25 |
| VEN | 4 | 10 |
| **Total** | **214** | **405** |

Release distribution: R0 14 · R1 50 · R2 51 · R3 50 · R4 34 · R5 15.

## 3. Known gaps and next work

- The wedge flow set is PROPOSED and does not override OD-A01 full-product scope. Launch slice and ICP details remain open under OD-A04/05/06.
- R3 access for people aged 13–17 is gated by OD-A14 and legal/guardian/safeguarding review.
- Auth/recovery, launch languages, vendor use, consent and payment custody use canonical Decision Register/Risks IDs; proposed `OD-UF-` notes are not owner approvals.
- Features without a dedicated screen must be checked against IA §2.7 and feature specs before creating a screen.
- Existing screen specs contain field/action/access/state/route information, but this does not prove that every action has an audited interaction contract.
- Nested dialogs, drawers, tab views, confirmations and wizards have not yet been separately inventoried.
- Every flow destination must resolve to a screen ID, named external destination, parent return or explicit OPEN decision.
- No diagram is validated until branches, permission and state transitions, linked business rules, handoffs and render are checked.

## 4. Validation gate

A row is **VALIDATED** only when entry and direct-access checks, allowed/denied role-scope checks, every action's trigger/precondition/validation/success/failure/navigation, applicable loading/empty/error/timeout/cancel/back/session paths, state transitions, destinations, business-rule references, cross-role notifications and diagram syntax/render have been checked. Inventory count or existence of a chart alone is insufficient.
