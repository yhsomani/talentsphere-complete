# VEN-F03 Programmes and incubators

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let incubators and universities run an intake, a cohort and mentor hours in one place |
| Users | `org_owner` or `event_organizer` at an incubator or university, founders, mentors |
| User story | **VEN-F03.U1** As a programme lead, I want comparable applications and clear decisions.<br>**VEN-F03.U2** As a founder, I want to know fee, equity and duties before I apply.<br>**VEN-F03.U3** As a founder in the cohort, I want sessions and mentor hours in my calendar |
| Preconditions | Verified organization |
| Trigger | The lead chooses "New programme" |
| Main flow | 1. The lead writes purpose, who it is for, dates, places, criteria, fee, equity request and duties.<br>2. It opens; ventures apply with answers and a chosen workspace summary.<br>3. Two reviewers score each application against the criteria before they see each other's scores.<br>4. A named person decides; each venture gets the result and a reason.<br>5. Accepted ventures confirm their place.<br>6. Sessions are EVT events; mentor hours are booked in MNT.<br>7. The programme closes with a summary |
| Alternative flows | **Waiting list:** a free place goes to the next by the decider's order.<br>**More time:** the closing date can move later, never earlier.<br>**Venture drops out:** the place is free until the start |
| Result | A cohort of `confirmed` ventures with sessions and mentor hours |
| Rules | VEN-B01, VEN-B08, VEN-B09, VEN-B10 |
| Input | Fields of VEN-S07 and VEN-S08 |
| Output | Application list, score sheets, cohort page, mentor hours used |
| Permissions | `ventures.programme.manage`, `ventures.application.read`, `ventures.application.decide`; ventures use `ventures.application.create` |
| Validation | 3 to 10 criteria; places 1 to 200; closing date at least 14 days after opening; a fee or equity request of zero is written as "None" |
| Errors | "Name the equity you ask for, or choose None, before you open the programme" |
| Edge cases | A reviewer is a member of an applying venture: they are excluded from it. A programme is cancelled after confirmation: ventures are told and paid fees are refunded through PAY. The venture withdraws: the programme loses access to the summary, and keeps its decision record. An accepted place is confirmed within 14 days (config) or goes to the next. |
| Depends on | VEN-F01, EVT-F02, MNT-F04 |
| Integrations | INT-45; EVT and MNT interfaces; INT-40 |
| Screens / Data / API | VEN-S01, VEN-S07, VEN-S08 / VEN-E05, VEN-E06 / VEN-P18, VEN-P19, VEN-P20, VEN-P21, VEN-P22, VEN-P23, VEN-P24, VEN-P25, VEN-P26, VEN-P33 |

| ID | The system must |
| --- | --- |
| VEN-F03.R1 | show fee, equity request and duties at the top of the programme page and again before submission |
| VEN-F03.R2 | lock the criteria when the programme opens |
| VEN-F03.R3 | hide a reviewer's scores from the others until each has submitted |
| VEN-F03.R4 | record decider and reason, and tell every applicant the result by the stated date, or remind the lead |
| VEN-F03.R5 | give the programme only the summary that the venture chose, for the time of the application or the cohort |
| VEN-F03.R6 | let a venture withdraw from `waitlisted`, and from `confirmed` before the start, offer the free place to the next venture until the start, and close every open application with a notice when a programme is cancelled |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| VEN-F03.A1 | Given an open programme, when a venture applies and is accepted, then it can confirm and sees sessions in the calendar | VEN-F03.T1 | E2E |
| VEN-F03.A2 | Given an open programme, when the lead changes a criterion, then it is refused | VEN-F03.T2 | API |
| VEN-F03.A3 | Given a reviewer without a submitted score, when they read the application, then others' scores are absent | VEN-F03.T3 | security |
| VEN-F03.A4 | Given one free place and two confirmations at once, when both arrive, then one is confirmed and the other goes to the waiting list | VEN-F03.T4 | integration |
| VEN-F03.A5 | Given a confirmed venture and a waiting list, when it withdraws before the start, then its summary is closed to the programme and the next venture is offered the place | VEN-F03.T5 | integration |
