# JOB-F11 Referrals

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Make personal knowledge of a candidate visible, honest and accountable |
| Users | Job seekers, and members of the hiring organization |
| User story | JOB-F11.U1 As a job seeker I ask someone I know at the company for a referral.<br>JOB-F11.U2 As an employee I refer a person and say how I know their work.<br>JOB-F11.U3 As a recruiter I see who referred whom, and why |
| Preconditions | The two people are connected; the employee is a member of the hiring organization; the employer allows referrals |
| Trigger | "Ask for a referral" on a job, or "Refer someone" by the employee |
| Main flow | 1. The candidate chooses a connection and writes a short request.<br>2. The employee sees the job and the parts of the profile the candidate shares.<br>3. They agree, state the relationship, the period and what they know from their own experience, and declare any family or financial tie.<br>4. The candidate sees the statement and applies with it.<br>5. The recruiter sees the statement beside the application |
| Alternative flows | Decline: the candidate hears "Not able to refer you" without a reason.<br>No answer in 14 days: the request expires.<br>Employee leaves the organization: the statement stays with its date and "No longer works here" |
| Result | One referral linked to one application |
| Rules | JOB-B16, JOB-B26 |
| Input | Request text; relationship, period, statement, declaration |
| Output | Referral status for both people; the outcome only as "Hired" or "Finished", if the candidate agrees |
| Permissions | `jobs.referral.request` for the candidate; `jobs.referral.create` for the member; `jobs.referral.manage` for the employer's rules |
| Validation | Statement 50 to 1,000 characters; at most 5 open requests per candidate and 10 referrals per employee in 90 days (config) |
| Errors | Limit reached: the date on which another is possible |
| Edge cases | Two employees refer the same person for one job: the candidate picks one.<br>Report of a paid referral: the referral is suspended and TRS reviews it.<br>Referrer is also the hiring manager or an interviewer: the conflict is shown to the recruiter and on that person's scorecard |
| Depends on | SOC-F01, JOB-F05, ORG-F02 |
| Integrations | INT-19, INT-35, INT-40; consumes ORG-V03, SOC-V03 |
| Screens / Data / API | JOB-S02, JOB-S11, REC-S17 / JOB-E09, JOB-E12 / JOB-P43, JOB-P44, JOB-P45, JOB-P49, JOB-P54 |

| ID | The system must |
| --- | --- |
| JOB-F11.R1 | accept a referral only from a person with an active membership of the hiring organization at that time |
| JOB-F11.R2 | show the candidate the full statement before it is attached to an application |
| JOB-F11.R3 | leave the place of a referred application in every list unchanged and show the referral as a labelled fact |
| JOB-F11.R4 | require the declaration of family or financial ties and show it to the recruiter |
| JOB-F11.R5 | suspend a referral during a trust review and tell the recruiter only that it is under review |
| JOB-F11.R6 | allow a new request or referral only while the employer has turned referrals on; the setting is off by default, and turning it off keeps referrals already given |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F11.A1 | Given an employee whose membership ended yesterday / When they give a referral / Then the answer is 422 with JOB-B26 | JOB-F11.T1 | API |
| JOB-F11.A2 | Given a referred and an earlier unreferred application / When the recruiter opens the default list / Then the earlier one is first | JOB-F11.T2 | integration |
| JOB-F11.A3 | Given a declined request / When the candidate opens it / Then no reason and no other activity of the employee is shown | JOB-F11.T3 | security |
| JOB-F11.A4 | Given an employer that never turned referrals on / When a request or a referral is sent / Then the answer is 422 and no "Ask for a referral" is shown | JOB-F11.T4 | API |
