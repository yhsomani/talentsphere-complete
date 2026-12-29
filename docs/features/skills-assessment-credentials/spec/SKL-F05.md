# SKL-F05 Skill freshness

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Show how old a proof is and suggest an easy way to renew it, without pressure |
| Users | All individuals; readers of the profile |
| User story | SKL-F05.U1 As a professional, I want to know which proof is about to expire, so that I can renew it when it suits me |
| Preconditions | The skill has at least one evidence item or a last used year |
| Trigger | A daily job; opening the skill |
| Main flow | 1. The job computes the freshness label from the newest active evidence or last used year.<br>2. The skill shows the label and the date.<br>3. 60 days (config) before an E3 or E4 item expires, the owner gets one notice with renewal options: retake, newer project, confirmation from work.<br>4. The person acts, snoozes for 90 days or turns the notices off for that skill |
| Alternative flows | The owner updates "last used": the label changes to "Used in 2026, proof from 2023" |
| Result | Honest dates beside the level |
| Rules | SKL-B10, SKL-B11, SKL-B20 |
| Input | Evidence dates, last used year, snooze choice |
| Output | Label, notice, renewal options |
| Permissions | Readers see the label wherever they see the skill. Notices go only to the owner |
| Validation | A skill-specific period is 6 to 120 months |
| Errors | If no renewal option exists: "No renewal is offered for this skill yet. Your proof keeps its date" |
| Edge cases | Periods count calendar months, so 31 August plus 6 months is the last day of February. Many items expire in one week: one combined notice |
| Depends on | SKL-F03 |
| Integrations | INT-16, INT-40; SKL-V03, SKL-V05 |
| Screens / Data / API | SKL-S01, SKL-S02 / SKL-E04, SKL-E05 / SKL-P06, SKL-P08, SKL-P11 |

| ID | The system must |
| --- | --- |
| SKL-F05.R1 | Show "Recent", "Ageing" or "Old" with the date it is based on, and never change the proof level because of age alone |
| SKL-F05.R2 | Send at most one notice for each expiring item and at most one combined notice a month |
| SKL-F05.R3 | Offer only renewal options that exist now and state the price if there is one |
| SKL-F05.R4 | Stop notices for a skill at once when the owner turns them off |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SKL-F05.A1 | Given an E2 item from 40 months ago, when the skill is shown, then it reads E2 and "Old" with the date | SKL-F05.T1 | unit |
| SKL-F05.A2 | Given an exam expires in 60 days, when the job runs on three days in a row, then one notice is sent | SKL-F05.T2 | integration |
| SKL-F05.A3 | Given notices are off for a skill, when its proof expires, then the label changes and no notice is sent | SKL-F05.T3 | integration |
