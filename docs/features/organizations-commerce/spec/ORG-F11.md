# ORG-F11 Organization analytics

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Leaders see whether hiring, learning and placement work, without exposing individuals |
| Users | Leaders, analysts, programme leads |
| User story | **ORG-F11.U1** As a leader I want to see use and outcomes by unit. **ORG-F11.U2** As an analyst I want an export with definitions |
| Preconditions | Plan includes analytics; metric definitions published by PLT-F09 |
| Trigger | "Insights" in the workspace; scheduled report |
| Main flow | 1. User chooses a topic: people, hiring, learning, skills, placement, spend<br>2. System shows metrics with their definition, period and data time<br>3. User cuts by unit, period or programme<br>4. System suppresses small groups<br>5. User exports the table or schedules a monthly report |
| Alternative flows | **Return on learning:** spend per completion and validated skills gained are shown side by side; no money value is invented. The organization may enter its own value per outcome, labelled as its own input |
| Result | A view or file with definitions and suppression notes |
| Rules | ORG-B08, ORG-B19, ORG-B21, ORG-B23 |
| Input | Topic, period, cuts |
| Output | Charts with table view, CSV |
| Permissions | `organizations.analytics.read` in unit scope; export needs a role in the policy `export_allowed_roles` |
| Validation | Period up to 36 months; at most 2 cuts at a time |
| Errors | "Too few people to show" in place of a number |
| Edge cases | Person moves unit: counted in the unit at the time. Erased person: stays in past totals without identity. A filter that isolates one person: suppressed like any small cell |
| Depends on | PLT-F09 |
| Integrations | INT-37; reads metric results from PLT |
| Screens / Data / API | ORG-S23 / ORG-E03, ORG-E11, ORG-E12, PLT-E12 / ORG-P70, ORG-P71 |

| ID | The system must |
| --- | --- |
| ORG-F11.R1 | Suppress every cell under 10 people and enough other cells in the same row or column that it cannot be computed |
| ORG-F11.R2 | Show definition, numerator, denominator, period and time of the last update with each metric |
| ORG-F11.R3 | Offer no metric or cut that uses protected characteristics, sharing refusals or private learning, and none on internal interest under the floor |
| ORG-F11.R4 | Produce exports with the same suppression, and record who exported what |
| ORG-F11.R5 | Refresh at least once a day and show the time |
| ORG-F11.R6 | Show every scheduled report with its owner and recipients, let a permitted person stop it, and end or reassign it when the owner loses the role (GAP-470) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ORG-F11.A1 | Given units of 40 and 6 and a shown total of 46, when cut by unit, then both unit cells are suppressed | ORG-F11.T1 | unit |
| ORG-F11.A2 | Given a unit analyst, when they ask for another unit, then the answer is 404 | ORG-F11.T2 | security |
| ORG-F11.A3 | Given an export, when it is opened, then it has definitions, period and suppression notes | ORG-F11.T3 | integration |
| ORG-F11.A4 | Given a chart, when used with a screen reader, then the same numbers are in a table | ORG-F11.T4 | accessibility |
| ORG-F11.A5 | Given a schedule whose owner lost the role, when the role change is applied, then the report is not sent until a permitted owner takes it | ORG-F11.T5 | security |
