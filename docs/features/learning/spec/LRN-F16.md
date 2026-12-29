# LRN-F16 Learning analytics

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Help learners steer themselves and teachers notice who may need help, without watching people |
| Users | Learners; instructors; learning administrators; institutions |
| User story | LRN-F16.U1 As a learner, I want to see my pace against my plan, so that I can adjust it.<br>LRN-F16.U2 As an instructor, I want to see where many learners stop, so that I improve that lesson.<br>LRN-F16.U3 As an instructor, I want a short list of people who may need a message, with the reason, so that I can help in time |
| Preconditions | Enrolment; for group figures at least 10 learners |
| Trigger | Opening a progress page; the daily check for early warnings |
| Main flow | 1. The learner sets a weekly goal.<br>2. The system shows progress, dates and a realistic finish date.<br>3. A daily check finds a missed date, 14 days (config) without progress against the plan, or a required test without attempts left.<br>4. The learner gets a private suggestion and may adjust the plan, pause or ask for help.<br>5. After 48 hours without a change the teacher sees the name and the plain reason.<br>6. The teacher sends a message |
| Alternative flows | Sharing off: the teacher sees nothing. Paused: no warning. Self-paced without a goal: no early warning for inactivity |
| Result | Adjusted plan or contact; course improvement hints |
| Rules | LRN-B04, LRN-B38, LRN-B39 |
| Input | Weekly goal, pause dates, sharing choice |
| Output | Personal progress; drop-off by lesson; item results; support list |
| Permissions | Own data: the learner. Group figures and support list: `learning.analytics.read`. Named progress: `learning.learner.read`. Training report of an employer: ORG-F08 with the fields of LRN-B39 |
| Validation | Goal 15 to 2,400 minutes a week; pause up to 90 days |
| Errors | Figures are delayed: the time of the last update is shown |
| Edge cases | Groups under 10: "Too few learners to show". A filter that would isolate a smaller group is refused. Ages 13 to 17: no inactivity warnings |
| Depends on | LRN-F03; PLT-F09 |
| Integrations | INT-40, INT-27; publishes LRN-V05 |
| Screens / Data / API | LRN-S05, LRN-S27, LRN-S31, LRN-S32 / LRN-E05, LRN-E06 / LRN-P74, LRN-P75, LRN-P76, LRN-P77, LRN-P78 |

| ID | The system must |
| --- | --- |
| LRN-F16.R1 | Show the learner, on one page, everything that the teacher and an assigning organization can see about them |
| LRN-F16.R2 | Derive early warnings only from the three facts of LRN-B38, and store the fact with each |
| LRN-F16.R3 | Tell the learner first and the teacher 48 hours later (config), unless progress, a pause or a changed plan ended the reason, or sharing is off |
| LRN-F16.R4 | Show teachers the share of learners who stop at each lesson and the difficulty of graded items, for groups of at least 10 |
| LRN-F16.R5 | Tell an assigning employer only `behind_schedule` after a missed due date, and no other signal |
| LRN-F16.R6 | Delete early-warning records 90 days (config) after the enrolment ends |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F16.A1 | Given a learner with sharing off and 20 days without progress, when the check runs, then the learner gets a suggestion and no LRN-V05 is published | LRN-F16.T1 | integration |
| LRN-F16.A2 | Given 8 learners in a cohort, when the instructor opens drop-off, then no figures are shown and the API returns none | LRN-F16.T2 | API |
| LRN-F16.A3 | Given an assigned course, when an inactivity signal is published, then its event carries no employer ID and the employer's report is unchanged | LRN-F16.T3 | security |
| LRN-F16.A4 | Given a learner aged 16, when 20 days pass without progress and no date is missed, then no warning is made | LRN-F16.T4 | unit |
