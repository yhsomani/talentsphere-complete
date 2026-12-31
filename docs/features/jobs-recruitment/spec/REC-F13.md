# REC-F13 Agency recruiting

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Agencies work for clients with consent from candidates and no disputes on who introduced whom |
| Users | `agency_recruiter`, client `recruiter`, candidates |
| User story | REC-F13.U1 As an agency I agree an engagement with a client and work on its jobs.<br>REC-F13.U2 As a candidate I decide before my details go to a named client.<br>REC-F13.U3 As a client I see which agency introduced a person, and until when that counts |
| Preconditions | Both organizations verified; active engagement |
| Trigger | "Add client"; "Submit to client" |
| Main flow | 1. The agency proposes an engagement with jobs, period and who may see what.<br>2. The client accepts.<br>3. The agency prepares a submission: person, client, job, note.<br>4. The candidate sees the client's name, job, pay and the data, and confirms with a normal application, or declines.<br>5. The client's pipeline shows the candidate with the agency.<br>6. Ownership runs for 180 days |
| Alternative flows | Already applied directly: only the candidate is told; the agency sees "Not available for submission".<br>Second agency: refused in the same words after the first was confirmed.<br>Client not on the platform: staff check the client's written agreement; the agency runs its own pipeline and the candidate still confirms each client. The agency may send a named client contact a reviewer link for one job (REC-F13.R5).<br>Fee terms stay outside the product |
| Result | One confirmed introduction for a person, client and period |
| Rules | JOB-B04, REC-B25, REC-B01 |
| Input | Engagement terms, submission note |
| Output | Engagements, submissions, ownership end dates |
| Permissions | `recruitment.client.manage`, `recruitment.submission.create` |
| Validation | Engagement period at most 24 months; note at most 1,000 characters; the person must have agreed to work with the agency |
| Errors | "Not available for submission" without a cause |
| Edge cases | Two confirmations at once: the first recorded counts.<br>Engagement ends: running candidates stay with the client; the agency sees only status until ownership ends.<br>Candidate withdraws consent to the agency: no new submissions; existing applications continue unless withdrawn |
| Depends on | REC-F02, IDN-F06 |
| Integrations | INT-19, INT-38; consumes ORG-V02; INT-58 |
| Screens / Data / API | REC-S19, REC-S20, REC-S22 / REC-E13, REC-E14, REC-E17 / REC-P58, REC-P59, REC-P60, REC-P61, REC-P62, REC-P63, REC-P74, REC-P75, REC-P76 |

| ID | The system must |
| --- | --- |
| REC-F13.R1 | send no personal data to a client before the candidate has confirmed that client and job |
| REC-F13.R2 | allow one active ownership for each person and client, also under concurrent confirmations |
| REC-F13.R3 | limit an agency to the client's jobs in the engagement and to its own candidates in them |
| REC-F13.R4 | never tell an agency that a person already applied or was introduced by another agency |
| REC-F13.R5 | Let an agency invite a client on another system to an expiring reviewer link that shows only candidates who confirmed that client and job, with each opening logged (GAP-507). Only for a client without an account whose written agreement staff have checked; the link is bound to one email address, which receives a one-time code at each opening; it lasts 14 days by default and 30 at most (config), ends with the engagement or on revocation, shows no contact detail, and sends no résumé file or cover note, which may carry one; before confirming, the candidate is told that answers and work links are shown as written |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F13.A1 | Given an unconfirmed submission / When the client opens the job / Then nothing shows that it exists | REC-F13.T1 | security |
| REC-F13.A2 | Given two agencies and confirmations 1 second apart / When both are processed / Then one ownership exists and the second agency sees the neutral text | REC-F13.T2 | integration |
| REC-F13.A3 | Given an ended engagement / When the agency opens a client candidate / Then only the plain status is shown | REC-F13.T3 | API |
| REC-F13.A4 | Given an agency recruiter / When they request a candidate of another agency / Then the answer is 404 | REC-F13.T4 | security |
| REC-F13.A5 | Given a reviewer link, when it expires, then no candidate data is returned | REC-F13.T5 | security |
| REC-F13.A6 | Given a revoked link or a wrong code, when it is opened, then no candidate data is returned and the refused opening is logged | REC-F13.T6 | security |
| REC-F13.A7 | Given a valid link, when the client contact opens it, then only confirmed candidates of that engagement and job appear, without contact details, and the opening is logged | REC-F13.T7 | security |
