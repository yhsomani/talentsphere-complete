# CAM-F08 Placement reporting

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

Published placement rates are easy to inflate: by calling weak students "not eligible", by counting offers instead of people, or by quoting the best pay. This feature fixes the definitions and leaves the institution no switch to change them.

| Term | Exact definition |
| --- | --- |
| Cohort | Every student record of the chosen programmes and batches with status active, on leave or graduated on the cut-off date. A student who left before that date is not in it, and the number who left during the season is shown beside it. The list is frozen when the report is made |
| Opted out | Students in the cohort whose own recorded choice on the cut-off date is "opted out", split by reason |
| Seeking | Cohort minus opted out. Students who never chose are counted here |
| Eligible for at least one drive | Seeking students who met every rule of one or more published drives. Shown as information and never used as a denominator |
| Placed | Seeking students with at least one accepted job offer that stands on the cut-off date, confirmed by a platform offer or by the student. A student is counted once. Internships, apprenticeships and declined, lapsed or withdrawn offers do not count |
| Recorded by the institution | Seeking students with an offer that only the institution entered. Shown on its own line, outside "placed" |
| Unknown | Seeking students who are neither placed nor recorded by the institution, and who did not answer the outcome question in the last 60 days before the cut-off |
| Not placed | Seeking minus placed, minus recorded by the institution, minus unknown |
| Placement rate | Placed divided by seeking. "Placed divided by the whole cohort" is always beside it |
| Median pay | Median of fixed yearly pay, without variable pay, bonus, shares or benefits, over placed students with known pay. One figure per student: the accepted offer that stands. Offers in other currencies are converted at the reference rate of the acceptance date. The number of students behind it is always shown |
| Pay range | The 25th and 75th percentile. The single highest offer is never shown, because it identifies a person and misleads readers |

| Aspect | Specification |
| --- | --- |
| Objective | Produce outcome reports that students, parents, employers and regulators can rely on |
| Users | `placement_officer`, `institution_admin`, `analyst`; the public as readers |
| User story | **CAM-F08.U1** As an institution leader, I want results by programme, so that I can improve them.<br>**CAM-F08.U2** As an applicant's parent, I want to see how the rate is calculated.<br>**CAM-F08.U3** As a student, I want my outcome to be counted correctly |
| Preconditions | A season with outcomes; a cut-off date that has passed |
| Trigger | The officer chooses "Create report" |
| Main flow | 1. The officer chooses season, programmes and cut-off.<br>2. The system freezes the cohort and calculates.<br>3. The officer reviews warnings, such as many unknown outcomes.<br>4. A second person with the publish permission publishes.<br>5. The public page shows figures, counts and definitions |
| Alternative flows | **Correction:** outcomes change after publishing; a new version is made with a reason; both stay readable.<br>**Internal only:** a frozen report may stay unpublished |
| Result | A frozen, versioned report |
| Rules | CAM-B22, CAM-B23, CAM-B24, CAM-B25, CAM-B26 |
| Input | Season, programmes, cut-off, optional commentary of 1,000 characters |
| Output | Figures, pay percentiles, results by programme, definitions, version history, CSV of group figures |
| Permissions | Create: `campus.report.create`. Publish: `campus.report.publish`, not the creator. Read group figures: `campus.report.read`. Named export for a legal duty: `campus.report.export` with step-up and reason |
| Validation | Cut-off not in the future; every programme of a batch that had drives must be included in a public report or named as left out |
| Errors | "Fewer than 10 students have known pay, so median pay is hidden" |
| Edge cases | More than 20% unknown (config): the public page shows a warning beside the rate. A student erased after freezing: counts stay, the link to the person goes. Commentary with a percentage that is not in the report is refused |
| Depends on | CAM-F05, PLT-F09 |
| Integrations | Inputs are outcomes built from REC-V04 and ORG-V05; CAM-V04 feeds ORG and CAR; INT-24 |
| Screens / Data / API | CAM-S11, CAM-S21 / CAM-E13, CAM-E14 / CAM-P50, CAM-P57, CAM-P58, CAM-P59, CAM-P60, CAM-P75 |

| ID | The system must |
| --- | --- |
| CAM-F08.R1 | calculate every figure only by the definitions above and show the definition version on the report |
| CAM-F08.R2 | show placed over seeking and placed over cohort together, with all counts, in every view and export |
| CAM-F08.R3 | keep offers entered only by the institution out of "placed" until the student confirms |
| CAM-F08.R4 | hide figures below the privacy floor and any figure from which they could be calculated |
| CAM-F08.R5 | freeze cohort and inputs on creation and allow change only as a new version with a reason |
| CAM-F08.R6 | name any programme left out of a public report on its first screen |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAM-F08.A1 | Given 120 in the cohort, 20 opted out, 60 with confirmed offers and 10 recorded by the institution only, when the report is made, then it shows 60 of 100 (60.0%), 60 of 120 (50.0%) and 10 on a separate line | CAM-F08.T1 | unit |
| CAM-F08.A2 | Given a student who accepted one offer, declined it and accepted another, when counted, then the student counts once with the pay of the standing offer | CAM-F08.T2 | unit |
| CAM-F08.A3 | Given a programme with 12 placed and another with 4, when results by programme are shown, then the second is hidden and no difference reveals it | CAM-F08.T3 | security |
| CAM-F08.A4 | Given the creator of a report, when they try to publish it, then it is refused | CAM-F08.T4 | API |
| CAM-F08.A5 | Given a published version 1, when a correction is published, then both versions open and version 1 links to the reason | CAM-F08.T5 | E2E |
