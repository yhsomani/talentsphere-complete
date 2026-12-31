# CAM-F02 Internship agreement and tracking

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Give intern, host and institution one agreed plan, a light record of the work and a safe way to raise problems |
| Users | Interns; supervisors (members of the host); `faculty` guides; `placement_officer`; `staff_trust_analyst` |
| User story | **CAM-F02.U1** As an intern, I want my goals, dates and stipend agreed in writing, so that they cannot drift.<br>**CAM-F02.U2** As a supervisor, I want a two-minute weekly check, so that support does not become paperwork.<br>**CAM-F02.U3** As a faculty guide, I want to see who is stuck, so that I can step in early.<br>**CAM-F02.U4** As an intern, I want to report a problem without my supervisor seeing it, so that I am safe to speak |
| Preconditions | An accepted offer for an internship post, or a self-arranged internship entered by the student |
| Trigger | REC-V04 for an internship posting; the student chooses "Add an internship I arranged myself" |
| Main flow | 1. The system creates a placement in `proposed` from the offer and the terms.<br>2. The host names the supervisor and adjusts goals and dates within the offer.<br>3. The intern reads and confirms; the host confirms; the institution confirms when its programme requires it.<br>4. On the start date the placement becomes `active` and CAM-V01 is published.<br>5. Each week the intern submits a log of tasks, hours, learning, goal progress and blockers.<br>6. The supervisor acknowledges it or returns it with a question.<br>7. The supervisor does a check-in at the midpoint; the faculty guide does one every 4 weeks (config) |
| Alternative flows | **Self-arranged:** the student enters host, role, dates and the supervisor's work email; the supervisor confirms by a one-purpose link that shows only this placement; the institution approves when required.<br>**Link lost or wrong address:** the student corrects the address or sends a new link; the old link stops working.<br>**Change of plan:** any party proposes a new agreement version; the old one applies until all confirm.<br>**Pause:** agreed by intern and host, at most 8 weeks (config).<br>**Issue:** the intern picks a kind and who may see it; an ordinary kind goes to the chosen recipient; a sensitive kind goes to trust.<br>**Early end:** any party gives a last day and a reason; logs and hours are kept; the host can confirm the dates worked |
| Result | An agreed version with confirmation times; a dated log; issues with outcomes; an `active`, `completing` or `ended_early` placement |
| Rules | CAM-B04, CAM-B06, CAM-B07, CAM-B08, CAM-B10 |
| Input | Agreement, log, check-in, issue and early-end fields of CAM-S05, CAM-S06 and CAM-S07 |
| Output | Agreement with version, timeline, total hours, goal progress, open issues, next due item |
| Permissions | Intern: own placement. Supervisor: `campus.placement.supervise` and named on it. Host confirmation: `campus.agreement.sign` with step-up. Faculty and officer: `campus.placement.read` for students of their batch or unit. Issues: reporter, chosen recipient, trust |
| Validation | Dates inside the offer's range; log hours 0 to 60 a week with a warning above the agreed hours; log text 30 to 3,000 characters; early-end reason required |
| Errors | Start without all confirmations: the placement does not start and each party sees who is missing. A log for a future week: "You can log this week from Monday" |
| Edge cases | Supervisor leaves the organization: the host must name another within 5 working days (config), and the institution is told. Host restricted by TRS: the placement stays, new confirmations stop, the institution is alerted. Student leaves the institution: faculty access ends that day. Agreed hours exceeded three weeks in a row: a prompt offers the intern an issue report |
| Depends on | CAM-F01, REC-F07, MSG-F03, PLT-F01 |
| Integrations | Consumes REC-V04, ORG-V02, ORG-V03, ORG-V05, TRS-V01; produces CAM-V01, CAM-V05; sensitive issues reach TRS through INT-35; notices through INT-40 |
| Screens / Data / API | CAM-S04, CAM-S05, CAM-S06, CAM-S07, CAM-S08, CAM-S15 / CAM-E02, CAM-E03, CAM-E11 / CAM-P05, CAM-P06, CAM-P07, CAM-P08, CAM-P09, CAM-P10, CAM-P11, CAM-P12, CAM-P13, CAM-P14, CAM-P15, CAM-P19 |

| ID | The system must |
| --- | --- |
| CAM-F02.R1 | create exactly one placement for each accepted internship offer, even when the event arrives twice |
| CAM-F02.R2 | keep every agreement version with the confirming person and time, and require all confirmations on the same version |
| CAM-F02.R3 | keep a placement out of `active` until all confirmations and a named supervisor exist (for a self-arranged internship, the supervisor who confirmed by link) |
| CAM-F02.R4 | accept one log for each placement and calendar week, editable until acknowledged |
| CAM-F02.R5 | show a log older than 7 days (config) without review as "Not reviewed" and remind the supervisor at most twice |
| CAM-F02.R6 | send issue kinds harassment, discrimination and safety to TRS within 1 minute and show the reporter emergency guidance and a reference number |
| CAM-F02.R7 | hide a sensitive issue from the host in every list, export, notification and audit view available to the host |
| CAM-F02.R8 | escalate an ordinary issue to the institution, or to support when there is none, after 5 working days (config) without an answer |
| CAM-F02.R9 | end a placement early only with a last day, a reason category and a named person, and publish CAM-V05 |
| CAM-F02.R10 | limit a self-arranged supervisor's link to that one placement and expire it 30 days after the end date |
| CAM-F02.R11 | send no mail to a supervisor address that has answered "not the right person" or "do not contact me again" (CRD-B09), say who named the supervisor, why and how long the address is kept, and tell the intern only "This contact can't be used" |
| CAM-F02.R12 | let a self-arranged supervisor confirm one agreement version with a link that works once, and show that confirmation as made by email link, not by a verified account |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAM-F02.A1 | Given an accepted internship offer, when both sides confirm version 1 and the start date arrives, then the placement is `active` and CAM-V01 is published once | CAM-F02.T1 | integration |
| CAM-F02.A2 | Given the same offer event is delivered twice, when both are handled, then one placement exists | CAM-F02.T2 | integration |
| CAM-F02.A3 | Given the intern confirmed version 1 and the host confirmed version 2, when the start date arrives, then the placement does not start and both are told | CAM-F02.T3 | unit |
| CAM-F02.A4 | Given an open harassment report, when the host's admin lists issues, exports the placement or reads notifications, then nothing shows that the report exists | CAM-F02.T4 | security |
| CAM-F02.A5 | Given a faculty guide of another unit, when they open the placement, then "not found" is returned | CAM-F02.T5 | security |
| CAM-F02.A6 | Given an active placement, when the host ends it early, then the intern sees reason and last day and can ask the host to confirm the dates | CAM-F02.T6 | E2E |
| CAM-F02.A7 | Given a log form at 400% zoom with keyboard only, when the intern submits, then every step works and the result is announced | CAM-F02.T7 | accessibility |
| CAM-F02.A8 | Given a supervisor address that chose "do not contact me again", when an intern names it for a self-arranged internship, then no mail is sent and the intern sees only "This contact can't be used" | CAM-F02.T8 | security |
| CAM-F02.A9 | Given a supervisor who confirmed version 1 by link, when the same link is used again or for version 2, then it is refused | CAM-F02.T9 | security |
