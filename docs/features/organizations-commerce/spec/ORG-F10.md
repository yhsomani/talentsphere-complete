# ORG-F10 Internal mobility

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | People can move inside the organization without risk, and leaders can plan for key roles |
| Users | Employees, `people_admin`, hiring managers |
| User story | **ORG-F10.U1** As an employee I want to see internal roles and projects and ask in confidence. **ORG-F10.U2** As a hiring manager I want to offer work to colleagues first. **ORG-F10.U3** As an HR lead I want a succession view for key roles |
| Preconditions | Active workforce record; plan includes workforce |
| Trigger | "Opportunities at {organization}"; "New internal opportunity" |
| Main flow | 1. Manager describes a role, project, secondment or rotation, with needed skills, time and reviewers<br>2. Opens it to the whole organization or chosen units, optionally before public posting<br>3. Employee sees it with an explained fit based on their own private skill record, computed for them only<br>4. Employee sends interest, choosing which skills and note to include<br>5. Reviewers discuss with the employee<br>6. When selected, the employee confirms that the current manager may be told; start date is agreed; the workforce record changes |
| Alternative flows | **Role with a job post:** interest becomes an internal application in JOB and REC through INT-46, marked confidential. **Withdraw:** at any time. **Succession:** HR names a key role, adds people with a reason and readiness ("ready now", "in 1 to 2 years", "later") and reviews every 12 months |
| Result | Move recorded, or a private end without trace to the manager |
| Rules | ORG-B19, ORG-B20, ORG-B21, ORG-B22, ORG-B23 |
| Input | Opportunity fields; interest note; succession entries |
| Output | Internal list, interest list for reviewers, succession view |
| Permissions | Employees read and express interest; `organizations.internal_opportunity.manage`; named reviewers read interest; `organizations.succession.manage` with step-up |
| Validation | Title 5 to 120 characters; 1 to 5 reviewers; note up to 1,000 characters |
| Errors | "One of the reviewers is your current manager. You can still send your interest, or ask HR for another reviewer." |
| Edge cases | Manager is a reviewer: warning before sending, and HR can replace the reviewer. Notification on a shared screen: neutral text "You have a message about an opportunity". Reviewer leaves: loses access and HR names another. Employee leaves the organization: open interest is withdrawn |
| Depends on | ORG-F09, JOB-F01 |
| Integrations | INT-46; consumes REC-V04 |
| Screens / Data / API | ORG-S21, ORG-S22 / ORG-E13, ORG-E15, ORG-E16 / ORG-P61, ORG-P62, ORG-P63, ORG-P64, ORG-P65, ORG-P66, ORG-P67, ORG-P68, ORG-P69 |

| ID | The system must |
| --- | --- |
| ORG-F10.R1 | Show interest only to the named reviewers, not to admins, owners or the current manager |
| ORG-F10.R2 | Show the employee the reviewers' names and warn when one is their manager, before sending |
| ORG-F10.R3 | Require the employee's own confirmation before the current manager is told |
| ORG-F10.R4 | Compute fit for the employee's own eyes; reviewers get only what the employee included |
| ORG-F10.R5 | Open an internal role to employees for the set head start of 0 to 30 days before the public post goes live |
| ORG-F10.R6 | Keep each succession entry with author, job-related reason and review date, and log every view |
| ORG-F10.R7 | Let either side (the employee, or a named reviewer with a reason) withdraw an accepted internal move before its agreed start date, reopen the role, change no workforce record, and tell open applicants when the role is filled or closed (GAP-476) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ORG-F10.A1 | Given an employee's interest, when their manager opens any screen, report or notification, then nothing shows it | ORG-F10.T1 | security |
| ORG-F10.A2 | Given a selected employee who has not confirmed, when the reviewer tries to inform the manager in the system, then it is refused | ORG-F10.T2 | API |
| ORG-F10.A3 | Given a 10-day head start, when an outside visitor searches on day 5, then the role is not found | ORG-F10.T3 | integration |
| ORG-F10.A4 | Given a succession list, when an `org_owner` who is not a viewer opens it, then the answer is 404 | ORG-F10.T4 | security |
| ORG-F10.A5 | Given an accepted internal move not yet started, when the employee withdraws, then the role reopens and reviewers are told | ORG-F10.T5 | integration |
| ORG-F10.A6 | Given an accepted move whose start date has come, when either side tries to withdraw, then it is refused | ORG-F10.T6 | API |
