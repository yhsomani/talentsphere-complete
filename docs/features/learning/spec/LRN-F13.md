# LRN-F13 Instructor profile and dashboard

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Give learners a fair basis to trust a teacher, and give teachers one place for today's work |
| Users | Instructors; learners and visitors |
| User story | LRN-F13.U1 As an instructor, I want to see what needs me today, so that learners do not wait.<br>LRN-F13.U2 As a learner, I want to see an instructor's checked background and answer habits, so that I can judge them.<br>LRN-F13.U3 As an instructor, I want earnings beside the courses that produced them, so that I can plan |
| Preconditions | Instructor capability |
| Trigger | Opening the teaching home or a public instructor page |
| Main flow | 1. The dashboard lists work by due time: grading, questions, review points, sessions.<br>2. It shows course figures and the earnings summary from PAY.<br>3. The instructor edits the public profile and chooses which verified facts appear.<br>4. The page is published |
| Alternative flows | Teaching for an organization: the same list follows the active context, without personal earnings. No seller account: earnings show the missing steps |
| Result | Current work list; public page |
| Rules | LRN-B04, LRN-B34, LRN-B37 |
| Input | Teaching summary, subjects, languages, links, chosen facts |
| Output | Work list, figures, public page |
| Permissions | The instructor. Earnings: each seller sees only their own |
| Validation | Summary 50 to 1,500 characters; 1 to 10 subjects |
| Errors | PAY not available: the earnings card says so; the rest works |
| Edge cases | A restricted instructor: the page is hidden, learners keep access, and a co-author or the organization takes over support; if nobody can for 14 days, the course is withdrawn under LRN-B45. A verified claim is revoked: it leaves the page within 60 seconds |
| Depends on | LRN-F11; PAY-F06; CRD-F04 |
| Integrations | PAY interface for the earnings summary; consumes CRD-V02, CRD-V03, PAY-V04; INT-41 |
| Screens / Data / API | LRN-S26, LRN-S27, LRN-S32, LRN-S05 / LRN-E24, LRN-E26 / LRN-P04, LRN-P21, LRN-P44, LRN-P51, LRN-P69, LRN-P78, LRN-P104, LRN-P105 |

| ID | The system must |
| --- | --- |
| LRN-F13.R1 | Order the work list by due time and show the count of grading, unanswered questions, review points and sessions in the next 7 days |
| LRN-F13.R2 | Mark each background fact on the public page as verified (with the verifier) or stated by the instructor |
| LRN-F13.R3 | Show learners taught, average rating and median answer time only from 10 people or items, with definitions |
| LRN-F13.R4 | Show each author only their own share of earnings, with gross, commission, refunds and net as reported by PAY |
| LRN-F13.R5 | Keep courses, learners and money of different organizations and the personal context apart |
| LRN-F13.R6 | Let learners switch off and report course announcements, let the author edit or retract one with a visible mark, and send none to people under 18 that promote a purchase (GAP-487) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F13.A1 | Given a co-author with 30%, when they open earnings, then they see their amounts and no amount of others | LRN-F13.T1 | security |
| LRN-F13.A2 | Given an unverified degree, when the public page is shown, then it says "Stated by the instructor" | LRN-F13.T2 | UI |
| LRN-F13.A3 | Given a submission due in 1 day and a question due in 2 days, when the list opens, then the submission comes first | LRN-F13.T3 | unit |
| LRN-F13.A4 | Given PAY does not answer, when the dashboard opens, then all other parts load and the earnings card offers "Try again" | LRN-F13.T4 | integration |
| LRN-F13.A5 | Given a course announcement, when the author retracts it, then learners see that it was retracted | LRN-F13.T5 | security |
| LRN-F13.A6 | Given a learner under 18 and one who switched announcements off, when an announcement that promotes a purchase is sent, then neither receives it | LRN-F13.T6 | security |
