# JOB-F03 Job page and explained fit

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

Fit answers "what do I meet, what do I not meet, and what does nobody know yet?". It is a reading aid. A missing fact is "Not known", because treating it as a failure would discourage people who simply have a short profile.

| Dimension | Compared | "Not known" when |
| --- | --- | --- |
| Required skills | Each required skill and level with the person's skill record and best evidence level | The skill is not on the profile |
| Preferred skills | The same, shown separately | The skill is not on the profile |
| Experience | Stated years and field with experience entries | No entries or no dates |
| Education | Only if the post requires a level | No education entry |
| Languages | Working languages and level | Language or level missing |
| Place and mode | Work place, mode and accepted countries with preferences | No preference set |
| Pay | Range with the person's own expectation; visible to the person only | Either side is missing |
| Availability | Start date with notice period | Notice period missing |
| Right to work | Requirement text; the system never guesses it | Always, until the person answers it in the application |

| Aspect | Specification |
| --- | --- |
| Objective | A person can decide in a few minutes whether to apply |
| Users | Everyone; fit for signed-in adults only |
| User story | JOB-F03.U1 As a job seeker I read the whole offer, including pay, steps and reply time, before I spend effort.<br>JOB-F03.U2 As a job seeker I see which requirements I meet, with the proof used, and what is missing |
| Preconditions | The post is open, paused or closed. A removed post shows only that it is not available |
| Trigger | Opening a job from search, alert, link or suggestion |
| Main flow | 1. The page shows the summary: title, organization, place, pay, type, dates and "Apply".<br>2. Below are description, requirements, selection steps with the expected reply time, benefits, adjustments contact and employer facts.<br>3. For a signed-in person the fit panel lists the dimensions.<br>4. "Why" opens the compared facts and the source of each.<br>5. The person applies, saves, shares, reports or hides the employer |
| Alternative flows | Not signed in: the panel explains the feature and offers sign-in; the page is complete without it.<br>A fact is wrong: a link leads to the profile field and the fit is recalculated after saving.<br>Already applied: "Apply" is replaced by the status |
| Result | No fit result is stored or sent to the employer |
| Rules | JOB-B06, JOB-B08, JOB-B12, JOB-B18, JOB-B19, JOB-B20 |
| Input | Post ID; the person's skills, evidence, experience, preferences |
| Output | Job page; dimensions with value, reason, compared facts and one possible next step for a gap |
| Permissions | Public page. Fit only for the person themselves, with the consent `career_guidance` |
| Validation | Post ID in UUID form; a wrong slug is redirected to the correct one |
| Errors | Fit unavailable: the panel says so; applying still works |
| Edge cases | Post changed since the person last saw it: "Updated on" with the list of changes.<br>Evidence expired: counted as "Partly" with the date.<br>Conflicting facts, such as a skill claimed at a lower level than proven: the stronger proof is used and both are named |
| Depends on | JOB-F01, SKL-F06, SKL-F03, PRO-F07 |
| Integrations | INT-15, INT-41; consumes SKL-V02, PRO-V04 |
| Screens / Data / API | JOB-S02 / JOB-E01, JOB-E02 / JOB-P13, JOB-P14 |

| ID | The system must |
| --- | --- |
| JOB-F03.R1 | show on every page: pay (or "Pay not stated" on an old post), place and mode, employment type, required and preferred skills, selection steps, expected reply time, closing date, date last confirmed open, and the verified organization that hires |
| JOB-F03.R2 | show for an agency post both the agency and the client, or "Client name shared after shortlisting" |
| JOB-F03.R3 | return each fit dimension with exactly one of `meets`, `partly`, `does_not_meet`, `unknown`, a reason in words and the facts used |
| JOB-F03.R4 | never return, store or log a total, percentage, rank or sort value for fit |
| JOB-F03.R5 | use the current facts each time fit is opened, with a delay of at most 60 seconds after the person changes one |
| JOB-F03.R6 | mark the page of a closed post as closed, remove "Apply", keep it readable for its applicants, and tell search engines that it has expired |
| JOB-F03.R7 | show the share of applicants the employer answered in the stated time when at least 10 applications were due an answer in 12 months, otherwise "Not enough data" |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F03.A1 | Given a person with tested SQL at E3 and no Python entry / When the post requires both / Then SQL is "Meets" with the test named and Python is "Not known" | JOB-F03.T1 | integration |
| JOB-F03.A2 | Given any fit response / When its fields are inspected / Then it has no total, percentage or rank | JOB-F03.T2 | API |
| JOB-F03.A3 | Given a person's pay expectation above the range / When they view fit and an employer views their application / Then only the person sees the pay dimension | JOB-F03.T3 | security |
| JOB-F03.A4 | Given an employer with 6 applications / When a visitor opens the page / Then the reply record says "Not enough data" | JOB-F03.T4 | unit |
| JOB-F03.A5 | Given a closed post / When a visitor opens its link / Then the page says when it closed and offers similar open jobs | JOB-F03.T5 | UI |
