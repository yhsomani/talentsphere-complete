# PRO-F09 Profile analytics

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Show useful interest in a profile without exposing visitors |
| Users | Professionals |
| User story | PRO-F09.U1 As a professional I want to know what kind of visitors open my profile so that I can improve it.<br>PRO-F09.U2 As a visitor I want to look without leaving my name so that I can research freely |
| Preconditions | Profile `published`, or visible to signed-in people |
| Trigger | Analytics page; the setting "How I appear to others" |
| Main flow | 1. The person sees total visits, trend and sources for 7, 30 or 90 days.<br>2. A list shows visitors as each chose to appear.<br>3. "What was opened" shows sections and projects.<br>4. Definitions and limits are beside each figure |
| Alternative flows | The person visits others privately: only totals are shown, with the reason.<br>Fewer than 10 visitors: groups are not shown |
| Result (postconditions) | None; reading only. Changing the setting affects future visits |
| Rules (IDs) | PRO-B13, PRO-B28, PRO-B29, PRO-B30 |
| Input | Period, appearance setting |
| Output | Figures and visitor list |
| Permissions | `profile.analytics.read` on the own profile |
| Validation | Period is one of the offered ones |
| Errors (user-visible outcome) | Figures late: "Updated up to 09:00 today" |
| Edge cases | Own visits, robots and staff do not count. Repeated visits by one person on one day count once. Visitor becomes private later: named past visits turn anonymous. Visitor's account erased: becomes anonymous. Visits by recruiters in hidden organizations: shown as "Someone from an organization you hid", so that the person knows |
| Depends on | PRO-F06, PLT-F09 |
| Integrations (INT and event IDs) | Consumes IDN-V04, IDN-V05 |
| Screens / Data / API (IDs) | PRO-S15 / PRO-E10 / PRO-P44, PRO-P45 |

| ID | The system must |
| --- | --- |
| PRO-F09.R1 | Record a visitor's identity only when their setting allows it, and by default show type of person, not name |
| PRO-F09.R2 | Show an organization's name only when it has at least 10 members |
| PRO-F09.R3 | Show only totals to a person whose own visits are private |
| PRO-F09.R4 | Turn earlier named visits anonymous within 24 hours after a visitor changes to private or is erased |
| PRO-F09.R5 | Leave out groups with fewer than 10 visitors and say that they were left out |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRO-F09.A1 | Given a visitor with setting "private", when they open the profile, then the total rises by one and no record names them | PRO-F09.T1 | integration |
| PRO-F09.A2 | Given a recruiter from a 6-person company, when they visit, then the entry shows type and size group, not the name | PRO-F09.T2 | API |
| PRO-F09.A3 | Given 7 visitors in the period, when groups are requested, then none is shown and the reason is given | PRO-F09.T3 | unit |
| PRO-F09.A4 | Given a teen visits, when records are checked, then no visit exists | PRO-F09.T4 | integration |
