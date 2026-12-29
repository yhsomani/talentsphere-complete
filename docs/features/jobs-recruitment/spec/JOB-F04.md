# JOB-F04 Saved jobs and alerts

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | A person keeps interesting jobs and hears about new ones without being flooded |
| Users | Signed-in adults |
| User story | JOB-F04.U1 As a job seeker I save a job with a private note and am warned before it closes.<br>JOB-F04.U2 As a job seeker I turn a search into an alert and choose its pace |
| Preconditions | Age 18 or over; notification consent for the chosen channel |
| Trigger | "Save", "Create alert" from a search, or a goal suggestion (INT-17) that the person confirms |
| Main flow | 1. The person saves a job or a search.<br>2. For an alert they choose as they appear, daily (default) or weekly, and the channel.<br>3. New matching posts are collected.<br>4. A digest arrives with at most 20 posts and a link to the rest.<br>5. The person opens, saves, or changes the alert from the message |
| Alternative flows | Nothing new: no message is sent.<br>90 days without opening a digest: the alert pauses after a notice.<br>Saved job closes in 3 days: one reminder; when it closes or changes, the entry says so |
| Result | Saved list and alerts are private to the person |
| Rules | JOB-B03, JOB-B22, JOB-B27 |
| Input | Job ID and note; search criteria, pace, channel, name |
| Output | Saved list; digests through PLT |
| Permissions | `jobs.saved_job.manage` on own records. Employers see only the number of saves, from 10 upwards |
| Validation | Note at most 500 characters; at most 20 alerts and 500 saved jobs per person (config) |
| Errors | Limit reached: unused entries are suggested for removal |
| Edge cases | One post matching several alerts is sent once.<br>A filter value removed from the taxonomy is remapped, and the person is told.<br>Promoted posts appear in a digest only if they match, and keep their label |
| Depends on | JOB-F02, PLT-F01 |
| Integrations | INT-17, INT-37, INT-40; consumes CAR-V01, JOB-V01, JOB-V02 |
| Screens / Data / API | JOB-S01, JOB-S03 / JOB-E03, JOB-E04 / JOB-P15, JOB-P16, JOB-P17, JOB-P18, JOB-P19, JOB-P20, JOB-P21 |

| ID | The system must |
| --- | --- |
| JOB-F04.R1 | save or remove a job with one action and treat a repeated save as the same entry |
| JOB-F04.R2 | send a digest only when at least one new post matches, and never send the same post to the same person twice |
| JOB-F04.R3 | respect quiet hours, channel consent and the pace set by the person, and put a working "Stop this alert" link in each message |
| JOB-F04.R4 | remind the person once, 3 days before a saved open job closes, unless they applied or turned it off |
| JOB-F04.R5 | pause an alert after 90 days without an opened digest, telling the person 7 days before |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F04.A1 | Given a daily alert and 3 new matching posts / When the digest time arrives in the person's time zone / Then one digest lists the 3 posts | JOB-F04.T1 | integration |
| JOB-F04.A2 | Given two alerts that match one post / When both run / Then the post is sent once | JOB-F04.T2 | unit |
| JOB-F04.A3 | Given consent for email is withdrawn / When the next digest is due / Then no email is sent and the alert shows why | JOB-F04.T3 | integration |
| JOB-F04.A4 | Given another signed-in person / When they request an alert by ID / Then the answer is 404 | JOB-F04.T4 | security |
