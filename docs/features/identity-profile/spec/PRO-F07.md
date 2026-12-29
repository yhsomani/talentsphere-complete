# PRO-F07 Open-to-work and work preferences

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let job seekers say what they want, and to whom, without telling their employer |
| Users | Job seekers |
| User story | PRO-F07.U1 As a job seeker I want to state pay, place and notice so that I get fitting offers.<br>PRO-F07.U2 As an employee I want to be open to recruiters but not to my company so that my job is safe |
| Preconditions | Adult account `active` |
| Trigger | Work preferences page, job search, or an accepted offer (to switch off) |
| Main flow | 1. The person enters roles, employment types, work modes, places, pay, notice and earliest start.<br>2. They turn on "Open to work" and pick the audience.<br>3. The page proposes current employers as hidden and lets them add more.<br>4. For the audience "recruiters", consent `recruiter_discovery` is asked with its effect.<br>5. The page shows what a recruiter sees and what a hidden employer sees |
| Alternative flows | Preferences without open to work: used only for the person's own search and alerts.<br>Reminder after 83 days: keep, change or stop.<br>Consent withdrawn: open to work turns off by itself.<br>New current job added: its employer is proposed as hidden and open-to-work is paused for that employer until the person answers |
| Result (postconditions) | Preferences stored; discovery state sent |
| Rules (IDs) | PRO-B07, PRO-B10, PRO-B11, PRO-B12, PRO-B13 |
| Input | See field table of PRO-S12 |
| Output | Preference record, preview |
| Permissions | `profile.open_to_work.manage`, `profile.profile.update` on own record |
| Validation | Pay is positive with currency and period. Up to 5 roles and 10 places. Notice 0 to 365 days |
| Errors (user-visible outcome) | Consent missing: "Recruiters can only find you if you agree. You can still search and apply." |
| Edge cases | Pay expectation is shown to recruiters only if the person allows it for that audience; otherwise it only compares with posts for the person. Current employer is free text: the person is told that it can't be recognised and is asked to link it. The person works at an agency: the agency is hidden for all its clients' searches. An application to a hidden employer is allowed after a clear question |
| Depends on | PRO-F05 |
| Integrations (INT and event IDs) | INT-03, INT-17, INT-37; produces PRO-V04, PRO-V02; consumes IDN-V05, REC-V04 |
| Screens / Data / API (IDs) | PRO-S12 / PRO-E08 / PRO-P35, PRO-P36, PRO-P37 |

| ID | The system must |
| --- | --- |
| PRO-F07.R1 | Keep open to work off until the person turns it on and, for recruiters, has agreed to `recruiter_discovery` |
| PRO-F07.R2 | Propose every linked current employer as hidden, already selected, before open to work can be turned on |
| PRO-F07.R3 | Leave the person out of candidate search, matches, counts, suggestions and saved searches for hidden employers, their declared group, and agencies acting for them |
| PRO-F07.R4 | Never show the open-to-work sign on the public page or in link previews |
| PRO-F07.R5 | State the two limits in PRO-B11 beside the hiding control |
| PRO-F07.R6 | Turn open to work off after 90 days without renewal, after a reminder 7 days before |
| PRO-F07.R7 | Show the pay expectation to recruiters only when the separate choice for it is on |
| PRO-F07.R8 | Turn open to work off in the same step when `recruiter_discovery` is withdrawn |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRO-F07.A1 | Given a hidden employer, when its recruiter searches with filters that fit the person, then results, counts and saved-search alerts omit the person | PRO-F07.T1 | security |
| PRO-F07.A2 | Given an agency recruiter acting for the hidden employer, when they search for that client, then the person is omitted; for another client the person appears | PRO-F07.T2 | integration |
| PRO-F07.A3 | Given open to work turned on 90 days ago without renewal, when the daily job runs, then it is `expired` and recruiter search omits the person | PRO-F07.T3 | integration |
| PRO-F07.A4 | Given pay is not shared, when a recruiter opens the profile, then no pay field or hint is present | PRO-F07.T4 | API |
| PRO-F07.A5 | Given consent is refused, when open to work for recruiters is saved, then it is refused with `consent_missing` and preferences stay | PRO-F07.T5 | API |
| PRO-F07.A6 | Given a new current job at a linked company, when it is saved, then recruiters of that company cannot find the person even before the question is answered | PRO-F07.T6 | integration |
