# MNT-F07 Feedback and safeguarding

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Learn whether mentoring helps, and act fast when someone is harmed. |
| Users | Mentees, mentors, `staff_trust_analyst`, `staff_verification`, institutions. |
| User story | MNT-F07.U1 As a mentee I want to report conduct without the mentor learning who reported.<br>MNT-F07.U2 As a mentor I want to answer an unfair review once.<br>MNT-F07.U3 As a trust analyst I want risk to a minor to stop contact before I read the whole case. |
| Preconditions | A booking for a review; none for a conduct report. |
| Trigger | End of a session, "Report", or a quality signal. |
| Main flow | 1. The mentee rates prepared, useful and respectful from 1 to 5 and may write a text.<br>2. The text is checked and published without the mentee's full name.<br>3. The mentor may answer once.<br>4. Quality signals are computed daily.<br>5. When a limit is passed, a reviewer looks at the facts and decides: no action, advice, pause, suspension. |
| Alternative flows | A. Conduct report: TRS opens a case; the reporter can block the person and get a refund.<br>B. Report about a minor: MNT-B20 and the institution's supervisor is told; sessions with minors stay blocked until a named person decides.<br>C. Mentor reports a mentee: same process.<br>D. Appeal by TRS-F03. |
| Result | Published review, or a case with a decision and notice. |
| Rules | MNT-B14, MNT-B19, MNT-B20, MNT-B21, MNT-B22 |
| Input | Ratings, text, report reason and details. |
| Output | Reviews, average from 10, mentor's own quality page, case. |
| Permissions | `mentorship.review.create`; `mentorship.mentor.review`; `mentorship.safeguarding.handle`. |
| Validation | Three ratings; text empty or 20 to 1,000 characters. |
| Errors | After 14 days: "The time for a review has ended. You can still report a problem." |
| Edge cases | Mentor offers a refund for a better review: reportable, and such reviews are removed. Review contains a private fact: held for a person. The mentor closes the account while a case is open: the case goes on. A report turns out unfounded: limits are lifted and no trace is public. |
| Depends on | MNT-F04, TRS-F02. |
| Integrations (INT and event IDs) | INT-35, INT-40; MNT-V04; consumes TRS-V01, TRS-V02; INT-29 |
| Screens / Data / API | MNT-S04, MNT-S07, MNT-S10, MNT-S11, MNT-S17 / MNT-E01, MNT-E08 / MNT-P05, MNT-P47, MNT-P48, MNT-P49, MNT-P50, MNT-P51, MNT-P52 |

| ID | The system must |
| --- | --- |
| MNT-F07.R1 | Accept one review for each completed booking, from its mentee, within 14 days. |
| MNT-F07.R2 | Show an average only from 10 reviews and always show the number. |
| MNT-F07.R3 | Never tell the reported person who reported. |
| MNT-F07.R4 | Stop new bookings and sessions with minors within 1 minute of a report in a safeguarding category, and open a case with the highest priority. While sessions with minors are blocked, nobody can join one; when one is due it is cancelled as `safety` and the named supervisor is told. |
| MNT-F07.R5 | End an automatic limit after 72 hours unless a named person has decided. The 72-hour end applies only to bookings with adults: the block on sessions with minors stays until a named person with `mentorship.safeguarding.handle` decides, and the safeguarding lead is alerted at 24 and 48 hours (config). (pending child-safety lead and counsel confirmation) |
| MNT-F07.R6 | Show mentors their own quality signals and the limits, before any review starts. |
| MNT-F07.R7 | Keep reviews by and about people under 18 out of public view. |
| MNT-F07.R8 | Cancel every future booking of a mentor with a full refund when a person decides a safety stop, or the mentor's account is restricted; the reviewer cannot switch this off. |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| MNT-F07.A1 | Given a mentee whose session was cancelled, when they send a review, then the answer is 409. | MNT-F07.T1 | API |
| MNT-F07.A2 | Given 9 reviews, then no average is in the page or the API; with the tenth it appears. | MNT-F07.T2 | unit |
| MNT-F07.A3 | Given a safeguarding report, when it is sent, then within 1 minute no session with a minor can start and a case exists. | MNT-F07.T3 | integration |
| MNT-F07.A4 | Given a reported mentor, when they read every notice and API answer, then the reporter is not identified. | MNT-F07.T4 | security |
| MNT-F07.A5 | Given a safeguarding report and no decision for 73 hours, when a session with a minor is due, then nobody can join it and the supervisor is told; the lead was alerted at 24 and 48 hours, and the limit on bookings with adults has ended. | MNT-F07.T5 | integration |
| MNT-F07.A6 | Given a mentor with three future bookings, when a safeguarding analyst suspends them on safety grounds, then all three are cancelled with `safety` and a 100% refund, and a request with `cancel_bookings` false is refused. | MNT-F07.T6 | integration |
