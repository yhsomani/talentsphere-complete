# JOB-F07 Job recommendations

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Suggest a few suitable jobs, with reasons the person can check and correct |
| Users | Signed-in adults who allow personal suggestions |
| User story | JOB-F07.U1 As a job seeker I get suggestions based on my goal and proof, with the reason.<br>JOB-F07.U2 As a job seeker I tell the system what is not for me |
| Preconditions | Consent `recommendations`; a goal, a preference or 3 skills |
| Trigger | Opening the job home or suggestions; a new matching post |
| Main flow | 1. The system selects open posts that meet the person's hard limits.<br>2. It orders them by goal, required skills and place.<br>3. Each suggestion shows up to 3 reasons and one gap.<br>4. The person saves, applies, hides, or says "Not this kind" with a reason |
| Alternative flows | No consent or too little data: recent posts for the chosen role and place, labelled "Not personalized".<br>Reset: all signals are deleted and suggestions start again |
| Result | Feedback changes the next list; it is not visible to employers |
| Rules | JOB-B19, JOB-B20, JOB-B22, JOB-B27 |
| Input | Goal, preferences, skills, saved and hidden jobs |
| Output | At most 20 suggestions a day |
| Permissions | Owner only |
| Validation | Feedback reason from a list |
| Errors | Service unavailable: the non-personalized list |
| Edge cases | A person who changes career gets jobs for the goal, not for the past role.<br>At least 1 of 5 suggestions comes from an employer or city the person has not opened (config), to avoid a narrow circle |
| Depends on | JOB-F02, PLT-F04, CAR-F01 |
| Integrations | INT-17, INT-37, INT-41; consumes CAR-V01, SKL-V02 |
| Screens / Data / API | JOB-S07 / JOB-E01, PLT-E06 / JOB-P30, JOB-P31 |

| ID | The system must |
| --- | --- |
| JOB-F07.R1 | show at least one true reason for each suggestion, naming the person's fact and the post's fact |
| JOB-F07.R2 | use only goal, preferences, skills, evidence, experience, and the person's own actions on jobs, and never protected characteristics or facts that stand in for them |
| JOB-F07.R3 | give only the non-personalized list from the first request after consent is withdrawn |
| JOB-F07.R4 | exclude hidden employers, jobs applied for and jobs outside the hard limits |
| JOB-F07.R5 | keep promoted posts out of the suggestion list |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F07.A1 | Given a goal "Data analyst" and proven SQL / When suggestions load / Then each one names the goal or the skill as a reason | JOB-F07.T1 | integration |
| JOB-F07.A2 | Given consent is withdrawn / When the page is reloaded / Then the list is labelled "Not personalized" | JOB-F07.T2 | integration |
| JOB-F07.A3 | Given "Too far away" feedback / When the next list is made / Then posts at that distance no longer appear | JOB-F07.T3 | unit |
