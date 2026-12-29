# REC-F10 Talent pools and outreach

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Stay in touch with people who agreed, and contact others rarely and well |
| Users | `recruiter`, `agency_recruiter`, professionals |
| User story | REC-F10.U1 As a recruiter I invite people to a pool and write when a suitable job opens.<br>REC-F10.U2 As a professional I see which employers hold me in a pool and leave in one step.<br>REC-F10.U3 As a professional I answer a first message with "Interested" or "No, thanks" |
| Preconditions | Person found under REC-F09, or a past candidate who agreed |
| Trigger | "Invite to pool", "Write" |
| Main flow | 1. The recruiter chooses a person, names the job and writes.<br>2. The system checks limits, consent and blocks.<br>3. The person sees organization, recruiter, job, pay and why they were chosen.<br>4. They answer; "Interested" opens a thread and lets them share details or apply |
| Alternative flows | "No, thanks": no more contact for 12 months, no reason needed.<br>No answer: one follow-up is possible after 5 working days.<br>Consent near its end: the person is asked once to renew |
| Result | A recorded answer; pool membership only with consent |
| Rules | REC-B22, REC-B23, REC-B24 |
| Input | Text, job, pool |
| Output | Outreach list with states; pool list |
| Permissions | `recruitment.pool.manage`, `recruitment.outreach.send` |
| Validation | Text 50 to 1,500 characters; an open job with pay or a stated purpose; no attachments in the first message |
| Errors | "This person cannot be contacted now." without the cause |
| Edge cases | Two recruiters of one organization: the limit is shared.<br>Person joins the organization: leaves pools at once.<br>Job closes before the answer: the page says so and offers the pool |
| Depends on | REC-F09, MSG-F02 |
| Integrations | INT-37, INT-40; MSG-F02; consumes IDN-V05, PRO-V02, SOC-V03 |
| Screens / Data / API | REC-S15, REC-S16 / REC-E10, REC-E11, REC-E12 / REC-P44, REC-P45, REC-P46, REC-P47, REC-P48, REC-P49, REC-P50, REC-P51, REC-P68 |

| ID | The system must |
| --- | --- |
| REC-F10.R1 | apply the limits of REC-B23 across all recruiters of an organization and under concurrent sending |
| REC-F10.R2 | show each person all pools and messages with the organization, date and consent end, and end membership in one action |
| REC-F10.R3 | give a refused contact the same neutral answer for block, limit, consent and refusal |
| REC-F10.R4 | remove pool data within 24 hours after consent ends or is withdrawn |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F10.A1 | Given a message 30 days ago / When a colleague writes to the same person / Then the answer is 422 with the neutral text | REC-F10.T1 | API |
| REC-F10.A2 | Given two sends at the same moment / When both are processed / Then one is sent | REC-F10.T2 | integration |
| REC-F10.A3 | Given a person leaves a pool / When the recruiter opens it / Then the entry shows "Left" without personal data | REC-F10.T3 | integration |
| REC-F10.A4 | Given an invitation / When it is unanswered / Then the person is not listed as a member | REC-F10.T4 | unit |
