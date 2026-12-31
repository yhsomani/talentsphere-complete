# CAM-F03 Internship completion and evaluation

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Turn a finished internship into a fair two-way evaluation, a record that others can check, and skill evidence |
| Users | Interns, supervisors, `faculty`; future employers as readers of the record |
| User story | **CAM-F03.U1** As an intern, I want a record of what I did that employers can check, so that my work counts later.<br>**CAM-F03.U2** As a supervisor, I want to confirm the skills I saw and nothing else.<br>**CAM-F03.U3** As an institution, I want interns' experience by employer, so that I can advise next year's students |
| Preconditions | The placement is `completing` |
| Trigger | The end date passes, or the host marks the internship finished |
| Main flow | 1. Both sides get an evaluation form.<br>2. The supervisor confirms dates, hours and goals, marks skills seen, and writes feedback.<br>3. The intern evaluates learning, mentoring, workload, stipend on time and whether they would recommend it.<br>4. When both are in, or after 14 days, both are revealed.<br>5. When the facts are confirmed the placement is `completed` and CAM-V02 is published; CRD issues the record and SKL receives evidence.<br>6. The intern may add the draft experience entry to the profile |
| Alternative flows | **Supervisor has left:** another host member with `campus.placement.evaluate` takes over.<br>**Host silent for 14 days:** the institution confirms from the logs; the record names the institution as confirming party.<br>**No host answer and no institution (self-arranged):** 14 days after the end date the system completes the placement from the logs; the record is E1 "Reported by the intern, supported by logs".<br>**Error of fact:** the intern asks for a correction through CRD-F06.<br>**Conversion:** the host may open a job offer in REC; the evaluation does not depend on the answer.<br>**Ended early:** both may still evaluate; no completion record is issued |
| Result | Placement `completed`; credential; evidence; evaluations visible to the parties |
| Rules | CAM-B09, CAM-B10, CAM-B11, CAM-B26 |
| Input | Fields of CAM-S09 |
| Output | Completion record, revealed evaluations, employer summary for groups of at least 10 |
| Permissions | Each party writes only their own evaluation; the host evaluates with `campus.placement.evaluate` and confirms the facts with `campus.placement.complete`. The institution reads evaluations of its own students after reveal |
| Validation | Ratings 1 to 5 with "Not applicable"; supervisor feedback 50 to 3,000 characters; at most 10 skills, each linked to a goal or task |
| Errors | Evaluation after reveal is refused: "The evaluation period has ended" |
| Edge cases | Supervisor is the subject of a trust case: another host member evaluates and the record does not mention the case. A skill outside the taxonomy waits as a proposal and gives no evidence until mapped. The host organization closes later: the record stays valid with the note "Issuer closed" |
| Depends on | CAM-F02, CRD-F02, SKL-F03 |
| Integrations | INT-26, INT-12; produces CAM-V02 |
| Screens / Data / API | CAM-S02, CAM-S04, CAM-S09 / CAM-E02, CAM-E04 / CAM-P16, CAM-P17, CAM-P18 |

| ID | The system must |
| --- | --- |
| CAM-F03.R1 | hide the content and score of each evaluation from the other party until reveal |
| CAM-F03.R2 | reveal both in one transaction when the second arrives or 14 days (config) after the end date, whichever is first, and discard unsent drafts |
| CAM-F03.R3 | issue one completion record for each completed placement with only the facts of CAM-B10 |
| CAM-F03.R4 | send evidence with the strength of CAM-B11 and the source placement ID |
| CAM-F03.R5 | let the institution confirm facts when the host has not answered for 14 days (config) |
| CAM-F03.R6 | publish an employer's internship summary only from at least 10 revealed intern evaluations, without quotations |
| CAM-F03.R7 | add the record to the profile only after the intern chooses to |
| CAM-F03.R8 | ask the supervisor to declare a family or money tie to the intern with every evaluation. With a tie, another mentor of the host confirms the skills; with none, role, dates and skills are recorded at E1 at most |
| CAM-F03.R9 | complete a self-arranged placement that has no institution, 14 days (config) after the end date without a host confirmation, while it is `completing`, and has at least one submitted log: `facts_source` `logs_only`, role, dates and hours from the logs at E1, no skills, record labelled "Reported by the intern, supported by logs" |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAM-F03.A1 | Given only the supervisor has submitted, when the intern opens the page on day 5, then it says that an evaluation is waiting and shows no content | CAM-F03.T1 | E2E |
| CAM-F03.A2 | Given both submit in the same second, when processing ends, then one reveal happens and one record is issued | CAM-F03.T2 | integration |
| CAM-F03.A3 | Given a supervisor rating of 1, when completion is processed, then the record is issued and contains no rating | CAM-F03.T3 | integration |
| CAM-F03.A4 | Given an unverified host, when the placement completes, then the evidence is E1 | CAM-F03.T4 | unit |
| CAM-F03.A5 | Given 9 evaluations for an employer, when the summary is read, then figures are hidden with the reason | CAM-F03.T5 | API |
| CAM-F03.A6 | Given the intern's account is erased, when the institution reads the placement, then name and texts are gone and only the anonymous row remains | CAM-F03.T6 | integration |
| CAM-F03.A7 | Given a supervisor who declares a tie and a host with no other mentor, when the placement completes, then its evidence is E1 at most | CAM-F03.T7 | unit |
| CAM-F03.A8 | Given a self-arranged placement without an institution and with logs, when 14 days pass after the end date without a host confirmation, then it is `completed` once, CAM-V02 carries `logs_only` and no skill, and without any log it stays `completing` and the intern is told to add one | CAM-F03.T8 | integration |
