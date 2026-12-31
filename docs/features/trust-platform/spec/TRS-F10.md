# TRS-F10 Privacy and legal operations

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Meet people's data rights and legal duties on time, with proof |
| Users | Privacy and legal staff (`staff_privacy`), everyone who asks, the grievance officer named in configuration |
| User story | TRS-F10.U1 As a person, I get an answer to a data request that self-service could not finish.<br>TRS-F10.U2 As a privacy officer, I see every request with its deadline and which domain is late.<br>TRS-F10.U3 As legal staff, I hold named records and release them later.<br>TRS-F10.U4 As a member of the public, I complain to a named officer and read a transparency report. |
| Preconditions | IDN-F08 handles the ordinary self-service cases; this feature handles exceptions and oversight |
| Trigger | Data request that needs a person, grievance, legal claim, lawful demand, reporting date, suspected breach |
| Main flow | 1. The queue shows requests by deadline.<br>2. Staff check identity where TRS-B23 requires it.<br>3. The system shows the state of each domain (collected, erased, held, refused with reason).<br>4. Staff resolve exceptions, for example data about another person in a file.<br>5. The answer goes to the person with what was done, what was kept and why.<br>6. The proof of completion is stored. |
| Alternative flows | a. **Legal hold:** staff define the scope by person, organization, case or date; retention stops for those records; release resumes it.<br>b. **Grievance:** acknowledged within 24 hours and answered within 7 days (config; pending counsel confirmation: the reported Indian periods need confirmation by counsel; consumer complaints are reported to need acknowledgement in 48 hours and redress in one month).<br>c. **Lawful demand:** checked, narrowed, approved by two people, recorded and counted.<br>d. **Transparency report:** figures are drawn, checked and published. |
| Result (postconditions) | Request closed with proof; holds visible; report published |
| Rules (IDs) | TRS-B17, TRS-B23, TRS-B24, TRS-B25, TRS-B29 |
| Input | Request, identity proof result, hold scope, grievance text, demand document |
| Output | Answers, export package, hold list, published report |
| Permissions | `identity.data_request.manage`, `trust.legal_hold.manage`, `trust.grievance.handle`, `trust.transparency.publish`, `trust.incident.manage` |
| Validation | A hold needs reason, scope and review date; a refusal needs a legal ground from the approved list |
| Errors (user-visible outcome) | Domain does not answer in 5 days: alert to its owner; the person's date never changes without telling them |
| Edge cases | Erasure asked while a payout, dispute, S0 case or hold is open (the restriction applies at once; a hold or open S0 case keeps only what it names and the rest is erased; a payout or dispute is settled first, and after 30 days blocked staff decide within 5 working days (config) as in IDN-B33); request by a guardian; request for a person who has died or is incapable, by a nominee without an account (IDN-F08.R11: proof checked by two staff, only what was allowed, no sign-in, no message text); two requests at once |
| Depends on | IDN-F08, TRS-F06 |
| Integrations (INT and event IDs) | INT-36, INT-37; consumes IDN-V03, IDN-V04; produces TRS-V05; INT-60 |
| Screens / Data / API (IDs) | TRS-S22, TRS-S23, TRS-S24 / TRS-E11, TRS-E12, TRS-E13, TRS-E17, and IDN-E11 read through IDN / TRS-P56, TRS-P57, TRS-P58, TRS-P59, TRS-P60, TRS-P61, TRS-P62, TRS-P63, TRS-P64, TRS-P67, TRS-P68 |

| ID | The system must |
| --- | --- |
| TRS-F10.R1 | Show each request's deadline, state in each domain and remaining work, and warn at 50% and 80% of the time |
| TRS-F10.R2 | Stop deletion of held records in every domain within 60 seconds of an approved hold, and resume the normal rule after release |
| TRS-F10.R3 | Tell the person which data was kept, on which ground and until when |
| TRS-F10.R4 | Publish the grievance officer's name, contact and answer times without sign-in, and accept a grievance without an account |
| TRS-F10.R5 | Give a reference at once and assign a grievance to a person within 24 hours (config) |
| TRS-F10.R6 | Record each authority demand with legal basis, scope asked, scope given and approvers |
| TRS-F10.R7 | Build the transparency report from recorded cases, appeals, automated holds, demands and grievances, with small counts hidden as in TRS-B25 |
| TRS-F10.R8 | Start a breach record that lists affected data, people and reporting deadlines (TRS-E17; reported in India as 6 hours to the cyber security authority and 72 hours for the detailed report to the data protection board; to be confirmed by counsel) |
| TRS-F10.R9 | When a grievance passes its answer date without an answer, escalate it to a named privacy lead (CF-155) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| TRS-F10.A1 | Given a held application, when its owner's account is erased, then the held record stays, access is limited to privacy staff, and the person is told what was kept | TRS-F10.T1 | integration |
| TRS-F10.A2 | Given a released hold, when the retention job next runs, then the record is removed | TRS-F10.T2 | integration |
| TRS-F10.A3 | Given a visitor without an account, when they send a grievance, then they get a reference and a named contact | TRS-F10.T3 | E2E |
| TRS-F10.A4 | Given one privacy officer, when they try to start a hold alone, then it stays proposed | TRS-F10.T4 | security |
| TRS-F10.A5 | Given a category with 4 cases, when the transparency report is built, then it shows "fewer than 10" and the total cannot be used to work out the figure | TRS-F10.T5 | unit |
| TRS-F10.A6 | Given a data request from a device first seen today, when an export is ready, then no link is sent before the identity check passes | TRS-F10.T6 | security |
| TRS-F10.A7 | Given an unanswered grievance, when its answer date passes, then the named privacy lead is told | TRS-F10.T7 | integration |
| TRS-F10.A8 | Given a suspected breach, when it is recorded, then it lists the data, the people and each reporting deadline, a passed deadline is shown as overdue, and someone without `trust.incident.manage` is refused | TRS-F10.T8 | integration |
