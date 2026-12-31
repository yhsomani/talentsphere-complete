# CAM-F05 Campus placement drives

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

With a verified employer, a drive wraps the employer's own posting and pipeline, so employer and institution never keep two lists. With an employer that is not on the platform, the institution runs the same drive itself and records results.

| Aspect | Specification |
| --- | --- |
| Objective | Run fair, visible drives with clear eligibility, orderly rounds and offer rules known in advance |
| Users | `placement_officer`, `institution_admin`, `recruiter`, students |
| User story | **CAM-F05.U1** As a placement officer, I want eligibility computed from our records, so that I stop filtering spreadsheets.<br>**CAM-F05.U2** As a recruiter, I want campus applicants in my normal pipeline.<br>**CAM-F05.U3** As a student, I want to know which rule stops me and how to challenge it.<br>**CAM-F05.U4** As a placement officer, I want offer rules applied the same way to everyone |
| Preconditions | A verified institution with programmes, batches and student records (ORG-F07); a published placement policy |
| Trigger | The officer chooses "New drive", or an employer accepts a campus invitation |
| Main flow | 1. The officer picks the employer and links its posting, or enters role terms.<br>2. The officer sets eligibility, deadline, rounds, places and the employer's category.<br>3. The preview counts students who are eligible, not eligible by rule, and cannot be checked.<br>4. Publishing notifies eligible students (CAM-V03).<br>5. Students register; each registration creates a JOB application with a snapshot.<br>6. The officer schedules rounds and allocates slots; students confirm.<br>7. Attendance is taken; the employer records results in REC and releases each round.<br>8. Offers are sent through REC; the policy check runs before acceptance.<br>9. The student accepts; the other campus registrations that the policy ends are listed and withdrawn on the same confirmation |
| Alternative flows | **Unregistered employer:** the officer enters role terms; students agree to share a named set of data with that employer; the officer exports the list and records results with the name of the employer's contact.<br>**Exception:** the officer admits a student by hand with a reason.<br>**Extra round or later deadline:** participants are told.<br>**Clash:** two slots within 60 minutes (config) for one student are refused.<br>**No-show:** marked absent; the penalty applies after 48 hours (config) in which the student can explain.<br>**Appeal:** against eligibility, penalty, removal or a policy result |
| Result | Participations with final states; outcomes for the season (CAM-V04) |
| Rules | CAM-B01, CAM-B14, CAM-B15, CAM-B16, CAM-B17, CAM-B18, CAM-B19, CAM-B20, CAM-B21, CAM-B27, CAM-B30, CAM-B32, CAM-B33 |
| Input | Drive, round and policy forms (CAM-S12, CAM-S13, CAM-S14); student records |
| Output | Eligibility result with one line per rule; schedule; participant list; policy result with the rule text |
| Permissions | Set-up: `campus.drive.manage`; opening: `campus.drive.publish`; exceptions: `campus.eligibility.override`; rounds, slots, attendance and removal: `campus.participation.manage`; policy: `campus.policy.manage`; appeals: `campus.appeal.decide`, not the first decider. Employer: `campus.drive.participate` and REC permissions on its posting. Student: `campus.drive.join` |
| Validation | At least one role, programme and batch; deadline at least 48 hours after publishing (config); marks with their scale; rounds in time order; policy rules without contradiction |
| Errors | "You can't register: this drive needs 60% and your record shows 58.4%. Ask for a record check" |
| Edge cases | A record changes before the deadline: the new value applies. It changes later: the registration stays and the officer decides. Offer withdrawn by the employer: the student is free again, limits caused by it end, and closed registrations reopen where the drive still accepts, with their linked applications (CAM-F05.R12). Two offers at once: both stay open until the student decides; of two acceptances within a moment the first by time stands and the second is refused with the policy as reason. Posting closed by TRS: registration stops. A waiting list is served in order of joining and a freed place is held for 48 hours (config). |
| Depends on | ORG-F07, REC-F02, JOB-F05 |
| Integrations | INT-24, INT-25; consumes JOB-V02, JOB-V03, JOB-V04, REC-V01, REC-V03, REC-V04, REC-V05, ORG-V05; produces CAM-V03, CAM-V04 |
| Screens / Data / API | CAM-S11, CAM-S12, CAM-S13, CAM-S14, CAM-S16, CAM-S17, CAM-S18, CAM-S27 / CAM-E06, CAM-E07, CAM-E08, CAM-E09, CAM-E10, CAM-E12, CAM-E13 / CAM-P24, CAM-P25, CAM-P26, CAM-P27, CAM-P28, CAM-P29, CAM-P34, CAM-P35, CAM-P37, CAM-P38, CAM-P39, CAM-P40, CAM-P41, CAM-P42, CAM-P43, CAM-P48, CAM-P49, CAM-P74, CAM-P77, CAM-P53, CAM-P56 |

**Policy engine.** A policy is a list of typed rules, evaluated in the order below. The first rule that blocks gives the answer. Every rule has a plain sentence that students read.

| Order | Rule type | Settings | Result when it applies |
| --- | --- | --- | --- |
| 1 | `season_membership` | None | Only a student who chose to take part can register |
| 2 | `attendance_penalty` | Misses that count (1 to 5), drives excluded (1 to 3) | Blocks registration for the counted drives |
| 3 | `offer_limit` | Accepted campus offers allowed (1 to 3) | At the limit, blocks registration and acceptance unless rule 4 or 5 allows it |
| 4 | `dream_offer` | Drive marked "dream", or fixed pay at least a chosen multiple (1.10 to 3.00) of the accepted offer; tries allowed (1 to 3) | Allows although the limit is reached |
| 5 | `category_step` | Ordered employer categories; an accepted offer in one allows only listed higher ones | Allows although the limit is reached |
| 6 | `internship_conversion` | Whether a job offer after an internship counts as an accepted campus offer | Adds to the count of rule 3 or not |
| 7 | `decision_time` | Days to answer (3 to 14) | Sets the earliest expiry an employer may choose for a drive offer |

Rules 4 and 5 can only widen what rule 3 forbids. If both are present, either one is enough. When a student accepts a second offer under rule 4 or 5, the page says that the first employer must be told, and the student does that in REC. No rule can cancel an offer, force an acceptance or act outside campus drives.

| ID | The system must |
| --- | --- |
| CAM-F05.R1 | compute eligibility from the student record when the drive is opened and again at registration, and answer eligible, not eligible with each failed rule, or cannot be checked with each missing fact |
| CAM-F05.R2 | refuse eligibility settings that name or stand in for a protected characteristic, and refuse free-text criteria |
| CAM-F05.R3 | create exactly one participation for each student and drive, and one linked application when the employer is registered |
| CAM-F05.R4 | store the policy version on each participation and evaluate it by CAM-B17 |
| CAM-F05.R5 | return the same policy result for the same facts and version, with the rule, its sentence and the facts used |
| CAM-F05.R6 | allocate slots by the published method without exceeding capacity or creating a clash, and let a student change once to another free slot until 12 hours (config) before the start |
| CAM-F05.R7 | show the student which registrations an acceptance will end and act only after the student confirms |
| CAM-F05.R8 | let an officer export participant data for an unregistered employer only for students with a recorded agreement for that drive, and record the export in the audit log |
| CAM-F05.R9 | accept an appeal within 7 days (config) of a decision and block the first decider from deciding it |
| CAM-F05.R10 | show round results of a registered employer from REC only, after the employer releases them; officers cannot change them |
| CAM-F05.R11 | when an employer withdraws an accepted offer before the start, free the student and reopen each registration that this acceptance closed, while the drive still accepts; list the others with the reason |
| CAM-F05.R12 | when a participation is restored after a withdrawn offer or an upheld appeal, reopen its linked application with the same content and tell the employer that the platform or the institution reopened it; a student with another active application for the post is not given a second one |
| CAM-F05.R13 | On drive cancellation set every participation to cancelled, release slots and rooms, restore eligibility and limits that the drive used, and send one notice (GAP-492) |
| CAM-F05.R14 | Give a student 48 hours (config) after a no-show to explain with files, and apply a penalty only after a named officer with `campus.participation.manage` decides, with a reason, once the explanation is in or the 48 hours have passed (GAP-497) |
| CAM-F05.R15 | Let an employer invited by the officer answer the invitation and give a contact in CAM-F05 at R3, without the R4 employer workspace (GAP-509) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAM-F05.A1 | Given a drive with a 60% rule, when students with 60%, 59.9% and no marks check, then they see eligible, not eligible with the figure, and cannot be checked | CAM-F05.T1 | unit |
| CAM-F05.A2 | Given a policy with limit 1 and a dream rule of 1.50 times, when a student with an accepted INR 600,000 offer checks an INR 900,000 drive, then registration is allowed; at INR 899,999 it is blocked with the rule sentence | CAM-F05.T2 | unit |
| CAM-F05.A3 | Given a student presses "Register" twice, when both requests arrive, then one participation and one application exist | CAM-F05.T3 | integration |
| CAM-F05.A4 | Given 40 places and 60 students taking slots at once, when allocation ends, then no slot holds more than its capacity and 20 students are on the waiting list | CAM-F05.T4 | integration |
| CAM-F05.A5 | Given a stricter policy version is published, when a student who registered earlier is checked, then the earlier version applies | CAM-F05.T5 | unit |
| CAM-F05.A6 | Given an unregistered employer, when the officer exports the list, then a student who did not agree is missing from it and the export is audited | CAM-F05.T6 | security |
| CAM-F05.A7 | Given an officer applied a penalty, when the same officer sends a decision on the appeal, then 403 is returned | CAM-F05.T7 | security |
| CAM-F05.A8 | Given two registrations ended by an acceptance, when the employer ends that offer and one drive is still open, then that registration is active again and the other is listed as closed | CAM-F05.T8 | integration |
| CAM-F05.A9 | Given a student whose participation is restored in an employer pipeline / When the employer opens the drive / Then the student is listed once, with who reopened the application | CAM-F05.T9 | integration |
| CAM-F05.A10 | Given a drive with allocated slots, when it is cancelled, then slots are free, limits are restored and each student has one notice | CAM-F05.T10 | integration |
| CAM-F05.A11 | Given a recorded no-show, when the student explains within 48 hours, then no penalty applies before the officer decides | CAM-F05.T11 | E2E |
| CAM-F05.A12 | Given a registered employer invited in R3, when it accepts, then the drive can use its posting and contact | CAM-F05.T12 | E2E |
| CAM-F05.A13 | Given a no-show, when the officer tries to apply the penalty within 48 hours without an explanation, then 409 is returned; after an explanation the decision and reason are stored and the student can appeal | CAM-F05.T13 | API |
