# TRS-F08 User and organization administration

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Help and protect people and organizations with actions that follow policy, not database edits |
| Users | Support staff, trust analysts, privacy staff |
| User story | TRS-F08.U1 As a support agent, I find the right account without seeing more than I need.<br>TRS-F08.U2 As a trust analyst, I restrict an organization and keep its candidates safe.<br>TRS-F08.U3 As a person with two accounts, I join them and keep my evidence. |
| Preconditions | Ticket or case reference; permission for the action |
| Trigger | Ticket, case, verification failure, request to merge |
| Main flow | 1. Staff search by exact email, phone or account ID, or by name with a second detail.<br>2. The result shows status, creation date, country, roles and open cases; contact details are masked.<br>3. Staff choose an action allowed by policy: restrict, restore, end sessions, start recovery, or merge.<br>4. They give a reason linked to a ticket or case.<br>5. The owning domain applies it, and the person is told. |
| Alternative flows | a. **Merge:** 1) the person proves control of both accounts by signing in to each with step-up within 10 minutes, under a support ticket; 2) they choose which account stays and settle conflicts field by field; 3) a preview lists what moves; 4) a second staff member approves; 5) every domain moves its records to the account that stays, and the other becomes a redirect; 6) for 30 days the merge can be undone.<br>b. **Merge not allowed:** either account is suspended, is under an open S0 or S1 case or a legal hold, has an unfinished payout, or belongs to a person under 18 with a different guardian.<br>c. **Organization whose only owner is lost:** (dead, incapable or unable to recover the account) two staff members check the evidence, then ORG-B03 applies; without an `org_admin`, staff appoint an owner only after organization verification is repeated and a second staff member approves (ORG-P32). |
| Result (postconditions) | Action applied, recorded and announced |
| Rules (IDs) | TRS-B07, TRS-B17, TRS-B22, TRS-B26 |
| Input | Search term, action, reason, reference, merge choices |
| Output | Changed status, notice, audit entry |
| Permissions | `identity.account.read`, `identity.account.read_contact`, `identity.account.restrict`, `identity.account.restore`, `identity.account.merge`, `identity.session.revoke`, `identity.security_event.read`, `organizations.organization.read`, `organizations.organization.restrict`, `organizations.organization.restore` |
| Validation | Reason and reference required; a search by name alone is refused; more than 50 searches an hour by one person raises an alert (config) |
| Errors (user-visible outcome) | Merge stops half way: finished domains stay consistent through the redirect, the work resumes, and staff see which domain waits |
| Edge cases | Both accounts applied to the same job (the earlier application stays active and the other is marked as a duplicate, both visible to the candidate); both reviewed the same course (the person picks one); both have subscriptions (PAY keeps the longer one and refunds the rest) |
| Depends on | TRS-F06 |
| Integrations (INT and event IDs) | INT-35, INT-36, INT-38; produces TRS-V01, TRS-V02, TRS-V04; consumes IDN-V02, ORG-V02; INT-61 |
| Screens / Data / API (IDs) | TRS-S12, TRS-S19, TRS-S20 / TRS-E03, TRS-E08, TRS-E14, TRS-E15 / TRS-P30, TRS-P31, TRS-P32, TRS-P33, TRS-P34, TRS-P35, TRS-P36, TRS-P37, TRS-P38, TRS-P39 |

| ID | The system must |
| --- | --- |
| TRS-F08.R1 | Show masked contact details, and reveal one only with a reason that is written to the audit log |
| TRS-F08.R2 | Apply a restriction in every domain within 10 seconds and list any domain that has not confirmed |
| TRS-F08.R3 | Keep applications, paid learning, verification of issued credentials and data export working when an organization is restricted |
| TRS-F08.R4 | Require proof of control of both accounts within the same 10 minutes, a support ticket and a second staff member's approval before any merge, empty accounts included |
| TRS-F08.R5 | Move records without changing evidence levels, dates or issuers, and keep both original account IDs resolvable |
| TRS-F08.R6 | Undo a merge within 30 days; records created since the merge stay on the account that stayed |
| TRS-F08.R7 | Give staff no operation that edits profile text, scores, evidence, applications or reviews |
| TRS-F08.R8 | Show the security events of one account to a holder of `identity.security_event.read` only with an open ticket, case or incident for that account, with device and city and never a full network address, and log each read |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| TRS-F08.A1 | Given a restricted employer, when a candidate opens an application, then status, documents and withdrawal still work and the employer cannot open it | TRS-F08.T1 | E2E |
| TRS-F08.A2 | Given a person who controls only one of two accounts, when a merge is requested, then it is refused after the proof step | TRS-F08.T2 | security |
| TRS-F08.A3 | Given a completed merge, when either old profile link is opened, then the account that stayed is shown under the visibility rules in force | TRS-F08.T3 | integration |
| TRS-F08.A4 | Given one domain fails during a merge, when it recovers, then the merge completes without duplicate records | TRS-F08.T4 | integration |
| TRS-F08.A5 | Given a support agent, when they search by name only, then the search is refused and says which second detail is needed | TRS-F08.T5 | API |
| TRS-F08.A6 | Given any staff role, when the list of staff operations is checked against TRS-F08.R7, then none can change an evidence level or score | TRS-F08.T6 | security |
| TRS-F08.A7 | Given a trust analyst with the permission and no open ticket, case or incident for the account, when the events are requested, then the answer is 403; with one, each read is logged and no full network address is returned | TRS-F08.T7 | security |
