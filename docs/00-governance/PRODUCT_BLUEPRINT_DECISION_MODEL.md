# Product Blueprint Decision Model

**Document ID:** DOC-GOV-BLUEPRINT-001  
**Status:** PROPOSED governance supplement  
**Owner:** Product Governance  
**Authority:** The canonical Decision Register remains the only formal record of project-owner decisions.

## 1. Authority levels

| Level | Artifact | Authority |
|---|---|---|
| A0 | Law, regulation, court orders and binding contract, as interpreted by qualified counsel | Binding; product owner cannot waive legal obligations |
| A1 | Formal owner decision in canonical Decision Register | Settles product scope/business choices within A0 |
| A2 | SSOT acceptance record and named canonical owner document | Accepted product blueprint within recorded decision boundaries |
| A3 | Proposed greenfield blueprint, strategy and design defaults | Recommendations only until owner acceptance |
| A4 | Research findings, user evidence, competitor facts and expert reviews | Evidence informing decisions; does not itself approve scope |
| A5 | Working notes, drafts and generated diagrams | No authority |

When two sources disagree, do not silently choose. Follow the existing project precedence policy, mark the conflict, apply stricter safety/privacy/security/accessibility constraints temporarily and escalate.

## 2. Specialist collaboration model

Use specialist review lenses for independent criticism. They are not autonomous agents unless an actual agent capability is available and its execution is recorded.

Required specialist disciplines, with no fixed count:
- Product strategy and market research.
- Business model and finance.
- User research and persona design.
- UX, navigation, accessibility and localization.
- Learning sciences, instructional design and content operations.
- Assessment validity, integrity and accommodations.
- Employer, recruiter and institution workflows.
- Data architecture, interoperability and analytics governance.
- Identity, security, privacy and threat modelling.
- AI safety, evaluation and human factors.
- Legal, compliance and regional operations.
- Customer support, trust/safety, reliability and incident response.
- Partner, procurement and vendor management.
- QA and test architecture.

Each review artifact must state: reviewer/lens, material examined, evidence considered, assumptions challenged, findings, severity, affected IDs, recommendation, dissent, dependency, owner response and verification. A Master Architect consolidates contradictions; only the project owner accepts owner-level decisions.

## 3. Review findings and conflict records

Identifier pattern: REV-YYYY-NNN for review finding and CF-YYYY-NNN for cross-document conflict. These are proposed naming conventions and require adoption.

A finding is not closed by disagreeing with it. Record one of:
- Accepted — update documents and add verification.
- Partially accepted — state the reduced scope and unresolved concern.
- Rejected — record rationale, evidence and decision-maker.
- Deferred — owner, dependency and re-open trigger.
- Blocked — missing evidence, legal advice, budget or authority.

## 4. Gap lifecycle

DISCOVERED → TRIAGED → ROOT_CAUSE_CONFIRMED → OPTIONS_REVIEWED → PROPOSED → DECIDED → SYNCHRONIZED → VERIFIED → CLOSED

A gap cannot skip SYNCHRONIZED or VERIFIED. Any new evidence that invalidates the solution reopens the gap. A proposed decision is not approved. A gap register row is not proof that all gaps have been found.

## 5. Identifier governance

Use globally unique IDs with one owning file and never recycle retired IDs.

| Prefix | Artifact | Example pattern |
|---|---|---|
| USER | User type | USER-001 |
| PERSONA | Experience persona | PERSONA-001 |
| ROLE | Role grant | ROLE-ORG-001 |
| PERM | Action permission | PERM-REC-CANDIDATE-READ |
| JRN | Journey | JRN-001 |
| SCR | Screen | SCR-PER-001 |
| ACTION | Control/operation | ACTION-PROFILE-SHARE |
| FR | Functional requirement | FR-0001 |
| BR | Business rule | BR-0001 |
| NFR | Non-functional requirement | NFR-0001 |
| DATA | Data concept/entity | DATA-001 |
| INT | Integration contract | INT-001 |
| SEC | Security/privacy control | SEC-001 |
| EVT | Domain event | EVT-001 |
| GAP | Product/documentation gap | GAP-001 |
| TC | Test scenario | TC-0001 |
| DEC | Owner decision | Existing canonical DEC/OD scheme |
| DOC | Document | DOC-ARCH-001 |
| REV | Review finding | REV-YYYY-NNN |

Existing ID namespaces remain canonical until the owner approves a migration. New identifiers in proposals must not collide with existing identifiers.

## 6. Source-of-truth rules

- One requirement has one canonical owner; all other documents link to it.
- The Decision Register owns formal owner decisions.
- SSOT owns authority, precedence and document ownership.
- PRD owns product outcomes and requirements; BRD owns business case, objectives and operating model.
- Feature/domain files own detailed feature behavior.
- Business Rules own cross-domain rules; domain rules are maintained by the domain owner.
- Domain architecture owns domain/entity/event boundaries; data dictionary owns entity fields.
- Access Control owns roles, capabilities, permissions and scope.
- Integration Specification owns cross-domain/external contracts.
- UX/screen files own screen contracts; flow files visualize approved journeys rather than create alternate product truth.
- Test Strategy and test cases own verification method and expected results.
- GAP and review registers track work; they never replace canonical requirements.

## 7. Document metadata contract

Every new canonical document carries: unique DOC-ID, title, status, version/date, owner, purpose, scope, authority level, source of truth, related documents, dependencies, requirement IDs, review state and approval record. A document without these fields is a working note, not a canonical specification.

## 8. Approval and release controls

Product owner decisions are required for launch slice, price authority, budget, age eligibility, payment custody, vendor commitment, data-processing roles, risk acceptance and public service commitments. Qualified counsel, independent security/privacy reviewers and finance specialists must approve matters within their professional remit. A product architect cannot substitute for those approvals.

