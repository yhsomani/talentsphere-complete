# COM-F06 Alumni communities

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Keep graduates in touch with their institution and each other, by choice |
| Users | Alumni, `institution_admin`, `placement_officer`, `community_manager` |
| User story | COM-F06.U1 As a graduate I accept an invitation and choose what others see. <br>COM-F06.U2 As an institution I invite graduates and offer mentoring, jobs and events |
| Preconditions | An institution community of the alumni kind; student records with a graduated status |
| Trigger | ORG-V05 reports graduation, or a bulk invitation |
| Main flow | 1. Graduation is recorded. <br>2. The graduate gets one invitation and one reminder. <br>3. They accept and choose directory fields. <br>4. They are placed in the spaces of their programme and year |
| Alternative flows | A graduate from before the platform asks to join; the institution confirms, or a verified education entry is accepted. A decline ends all invitations |
| Result | An active alumni membership with a chosen directory entry |
| Rules | COM-B01, COM-B20 |
| Input | Batches to invite; directory choices |
| Output | Directory, membership figures |
| Permissions | `community.member.manage` in the institution's context to invite; members read the directory |
| Validation | At most 2 messages per graduate for one invitation |
| Errors | "We could not confirm this degree. Ask the institution, or add a verified education entry" |
| Edge cases | Graduation is corrected: an unused invitation is cancelled and an accepted membership goes to the institution for review. A person graduates twice: one membership with two programmes |
| Depends on | COM-F01, ORG-F07 |
| Integrations | INT-40; consumes ORG-V05, CRD-V03 |
| Screens / Data / API | COM-S09, COM-S10 / COM-E01, COM-E02 / COM-P34, COM-P35, COM-P36 |

| ID | The system must |
| --- | --- |
| COM-F06.R1 | Invite and never enrol a graduate automatically |
| COM-F06.R2 | Show in the directory only name, programme and the fields the person switched on; the others are off at first |
| COM-F06.R3 | Stop all invitations of that institution after a decline |
| COM-F06.R4 | Show the institution figures only for groups of 10 or more |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| COM-F06.A1 | Given a recorded graduation, when the event arrives twice, then one invitation is sent | COM-F06.T1 | integration |
| COM-F06.A2 | Given a member who switched on only "city", when another member opens the directory, then employer and contact are absent | COM-F06.T2 | security |
| COM-F06.A3 | Given a graduate declined, when the institution sends a bulk invitation, then they are left out and counted as "declined" | COM-F06.T3 | API |
| COM-F06.A4 | Given an alumni programme with 9 members, when the institution opens the figures, then that group is suppressed and cannot be worked out from the total | COM-F06.T4 | security |
