# SOC-F10 Creator tools

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Help creators publish on a steady plan and learn from it |
| Users | `creator` capability; organization editors |
| User story | SOC-F10.U1 As a creator I schedule posts and group articles in a series. <br>SOC-F10.U2 As a creator I see who my work reaches, in groups. <br>SOC-F10.U3 As a creator I find my earnings |
| Preconditions | Creator capability active |
| Trigger | Opening the creator studio |
| Main flow | 1. The creator prepares a post or article. <br>2. They choose date, time and time zone. <br>3. The system publishes at that time. <br>4. The studio shows reach, useful responses, follows and subscriptions by content and period |
| Alternative flows | Move or cancel a schedule. Order a series. Open earnings, which leads to PAY-F06 |
| Result | Published content and an honest picture of its use |
| Rules | SOC-B10, SOC-B15, SOC-B30 |
| Input | Schedule, series, period |
| Output | List of planned content, insight figures with definitions |
| Permissions | `social.series.manage`, `social.audience.read` |
| Validation | Schedule 10 minutes to 180 days ahead; at most 50 scheduled items (config) |
| Errors | "Choose a time at least 10 minutes from now" |
| Edge cases | At the publishing time the account is restricted or the attached credential is revoked: the item goes back to draft with a notice. A clock change: the local time holds |
| Depends on | SOC-F06, PLT-F09 |
| Integrations | INT-40; reads metrics from PLT and links to PAY for earnings |
| Screens / Data / API | SOC-S04, SOC-S07, SOC-S14 / SOC-E04, SOC-E09, SOC-E10 / SOC-P49, SOC-P50, SOC-P51 |

| ID | The system must |
| --- | --- |
| SOC-F10.R1 | Publish a scheduled item once, within 60 seconds of its time, after checking permission and content again |
| SOC-F10.R2 | Show each insight with its definition and period, and "Not enough people yet" for groups under 10 |
| SOC-F10.R3 | Order articles in a series and link the previous and next one |
| SOC-F10.R4 | Never show or imply who viewed an item |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SOC-F10.A1 | Given an item scheduled for 09:00 in Asia/Kolkata, when the time comes, then it is published once within 60 seconds | SOC-F10.T1 | integration |
| SOC-F10.A2 | Given a scheduled item and an account restricted before its time, when the time comes, then it is not published and returns to draft | SOC-F10.T2 | integration |
| SOC-F10.A3 | Given 7 readers from one industry, when the creator opens the split by industry, then that group is not shown | SOC-F10.T3 | API |
