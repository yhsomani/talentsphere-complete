# ORG-F09 Workforce directory and skills

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | An organization can find who can do what, from skills people agreed to share |
| Users | `people_admin`, managers, employees |
| User story | **ORG-F09.U1** As an HR lead I want to find colleagues with a skill for a project. **ORG-F09.U2** As an employee I want to choose which skills my employer sees and change my mind |
| Preconditions | Active membership with a workforce record; plan includes workforce |
| Trigger | "Workforce" in the workspace; "Share skills with {organization}" in the employee's settings |
| Main flow | 1. Work facts (position, unit, manager, start date) come from the directory sync, an import or a form<br>2. Employee is invited once to share skills<br>3. Employee sees each skill with its evidence level and chooses all, some or none<br>4. HR searches by skill, level and unit<br>5. Results show agreed skills with their evidence level and date |
| Alternative flows | **Withdraw:** skills leave search within 10 seconds, and exports and saved lists within 24 hours. **Correct work facts:** employee sends a correction. **Employer's confirmation:** a confirmed contribution can be offered to the employee's skill record as E2; the employee accepts or not |
| Result | Directory of work facts for all employees, and skills for those who agreed |
| Rules | ORG-B19, ORG-B20, ORG-B23, ORG-B27 |
| Input | Work facts; sharing choice per skill |
| Output | Directory, skill search, coverage by unit |
| Permissions | `organizations.workforce.read`, `organizations.workforce.manage`; the employee controls sharing |
| Validation | Manager is an active member and not the person; no loops in reporting lines; one record per membership |
| Errors | "No shared skills match. Some colleagues have not shared skills." |
| Edge cases | Fewer than 10 people in a coverage cell: suppressed. Skill revoked at source: removed on SKL-V02. Contract staff: kind `contractor`, same rules. Employee leaves: sharing ends that day, work facts are kept by the retention class |
| Depends on | ORG-F03, SKL-F03 |
| Integrations | INT-22, INT-37, INT-48; consumes SKL-V02 and REC-V04 |
| Screens / Data / API | ORG-S14, ORG-S19, ORG-S20 / ORG-E12, ORG-E14 / ORG-P58, ORG-P59, ORG-P60 |

| ID | The system must |
| --- | --- |
| ORG-F09.R1 | Keep sharing off until the employee turns it on, and record the choice as consent with purpose `workforce_skills` for that organization |
| ORG-F09.R2 | Show "Not shared" in the same way for people who refused, withdrew or never answered |
| ORG-F09.R3 | Remove withdrawn skills from search within 10 seconds, and from lists and future exports within 24 hours |
| ORG-F09.R4 | Show each skill with evidence level, date and source type, and no total score or rank for the person |
| ORG-F09.R5 | Never offer sharing status as a filter, a column in an export or a statistic by unit |
| ORG-F09.R6 | After REC-V04, prepare an invitation that opens 14 days before the start date (config), create the workforce record as `starting` when the person accepts, and set it `active` on the start date |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ORG-F09.A1 | Given an employee who shares 2 of 8 skills, when HR opens the record, then 2 skills are shown and nothing says that there are more | ORG-F09.T1 | security |
| ORG-F09.A2 | Given a withdrawal, when 24 hours pass, then a search for that skill does not return the person | ORG-F09.T2 | integration |
| ORG-F09.A3 | Given a unit of 7, when coverage is opened, then the cell says "Too few people to show" | ORG-F09.T3 | unit |
| ORG-F09.A4 | Given a manager of another unit, when they open the person's record, then the answer is 404 | ORG-F09.T4 | security |
