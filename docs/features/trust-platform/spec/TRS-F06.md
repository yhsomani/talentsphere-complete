# TRS-F06 Staff access and audit log

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Make every staff power narrow, checked and visible afterwards |
| Users | All staff, auditors; organization owners for their own audit view |
| User story | TRS-F06.U1 As a security lead, I give a staff member only the role they need, for a set time.<br>TRS-F06.U2 As an approver, I see exactly what will change before I agree.<br>TRS-F06.U3 As an auditor, I find who did what and can show that the log is complete. |
| Preconditions | Staff identity from the operator's own directory, a phishing-resistant second factor and a managed device |
| Trigger | Staff sign-in, a sensitive action, an audit question, or the quarterly access review |
| Main flow | 1. Staff sign in on the separate staff host.<br>2. Permissions follow the staff role; no staff role works on the public host.<br>3. A sensitive action creates an approval request with before and after values and a reason.<br>4. A second person reads and decides after step-up.<br>5. The action runs once.<br>6. Every step writes an audit entry linked by hash. |
| Alternative flows | a. **Approval expires:** the requester starts again.<br>b. **Target changed meanwhile:** the approved request fails with "changed since approval".<br>c. **Quarterly review:** managers confirm or remove each role; an unanswered role is removed after 14 days.<br>d. **Leaver:** removal in the directory ends sessions and roles within 60 seconds (config, NFR-SEC-04). |
| Result (postconditions) | Only approved actions run; the record can be verified |
| Rules (IDs) | TRS-B12, TRS-B17, TRS-B18 |
| Input | Role change, reason, decision, search filters |
| Output | Approval result, audit entries, export, verification report |
| Permissions | `identity.staff_role.manage`, `identity.access_review.run`, `trust.audit.read`, `trust.audit.export`; `trust.org_audit.read` for an organization. An approver needs the permission of the action itself |
| Validation | Reason 20 to 1,000 characters; nobody approves their own request or one that gives them a role |
| Errors (user-visible outcome) | Broken chain: a security incident opens with the first bad position, and reading stays possible |
| Edge cases | Only one approver available (named deputies are part of the staff plan); clocks differ between servers (order comes from the sequence number); an audit write fails (the action fails too) |
| Depends on | IDN-F06 |
| Integrations (INT and event IDs) | INT-48 for staff directory sign-in; INT-40 for approval requests |
| Screens / Data / API (IDs) | TRS-S14, TRS-S15, TRS-S25 / TRS-E07, TRS-E08, TRS-E14 / TRS-P40, TRS-P41, TRS-P42, TRS-P43, TRS-P44, TRS-P65, TRS-P66 |

| ID | The system must |
| --- | --- |
| TRS-F06.R1 | Write the audit entry in the same transaction as the change, and fail the change if the entry cannot be written |
| TRS-F06.R2 | Give each entry a sequence number without gaps, the previous entry's hash and its own hash, within its partition |
| TRS-F06.R3 | Copy the last hash of each day to separate write-once storage, verify the chain daily, and alert security within 15 minutes of a mismatch |
| TRS-F06.R4 | Store field names and hashes of values, never secrets, message text or documents |
| TRS-F06.R5 | Refuse an approval by the requester, by a person without the listed role, after 24 hours, or when the target has changed |
| TRS-F06.R6 | Run an approved action exactly once |
| TRS-F06.R7 | Log each read of P3 or P4 personal data by staff, with ticket or case reference |
| TRS-F06.R8 | End staff sessions after 30 minutes without activity and after 8 hours in all cases (config) |
| TRS-F06.R9 | Let an organization's owners read the audit entries about their own organization for 24 months, with staff shown only as "Platform staff" |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| TRS-F06.A1 | Given a role change by one administrator, when nobody else approves, then the role is not active and after 24 hours the request has expired | TRS-F06.T1 | integration |
| TRS-F06.A2 | Given a stored entry altered directly in storage, when the daily check runs, then the first altered position is reported | TRS-F06.T2 | security |
| TRS-F06.A3 | Given audit storage that refuses writes, when a staff member restricts an account, then the restriction does not happen | TRS-F06.T3 | integration |
| TRS-F06.A4 | Given an approval clicked twice at once, when both arrive, then the action runs once | TRS-F06.T4 | integration |
| TRS-F06.A5 | Given a staff member removed from the directory, when 60 seconds have passed, then every session has ended | TRS-F06.T5 | security |
| TRS-F06.A6 | Given an organization owner, when they open the organization's audit view, then entries of another organization never appear | TRS-F06.T6 | security |
