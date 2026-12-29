# Role-Based User Journeys — 27 Canonical Journeys

**Status:** DRAFT diagrams from the canonical narrative journeys · documentation-only.  
**Authority:** [USER_JOURNEYS.md](../../01-product/USER_JOURNEYS.md) owns the journey content, assumptions, evidence of success and release allocation. This file adds diagrams and traceability; it does not redefine personas or permissions.  
**Screen linkage:** Feature-to-screen mappings are derived from [SCREEN_INVENTORY.md](../SCREEN_INVENTORY.md). A screen is linked only when its canonical specification explicitly maps that feature ID.

## Coverage

- Canonical journeys: 27 / 27 identified.
- Individual journey diagrams: 27 DRAFT diagrams in this file.
- Steps represented: 221.
- Validation status: 0 journey diagrams validated at this stage.
- Note: a user journey is not a permission role. Role eligibility is controlled by [Access Control](../../02-architecture/ACCESS_CONTROL.md).

## Platform-wide journey lanes

```mermaid
flowchart LR
  P["Individual: candidate / learner / professional"] --> E["Evidence, skills, learning and career"]
  E --> O["Opportunity, employer, institution or client"]
  O --> D["Decision / delivery / outcome"]
  D --> R["Record, feedback, appeal or next goal"]
  G["Organization actors: owner/admin/recruiter/faculty/placement/billing"] --> O
  S["Staff actors: verification/trust/content review/finance/privacy/support"] --> D
  X["External actors: source issuer/payment provider/calendar/identity provider"] --> D
```

## UJ-01 — School student explores

**Person/situation:** Meera is 15 and must choose subjects for the next two years. Her school uses the platform. She has a shared phone and one hour in the evening.  
**Goal:** Understand which kinds of work might suit her and what they ask for, without pressure to decide.  
**Entry:** An invitation from her school.  
**Steps:** 6 · **Release(s):** R3: steps 1, 2, 4, 5 with consent. R4: steps 3 and 6 with the school explorer.  
**Main alternative:** She is not invited by a school. She can join with guardian consent alone; the school parts are absent.  
**Failure/recovery:** The guardian does not answer. After 3 days and again after 7 days (config) the guardian gets one reminder. Meera sees "Waiting for your guardian", can correct the contact, and can use only the waiting page and help meanwhile. After 14 days (config) the unfinished account and its data are removed.  
**End state:** A private account, three saved roles, one completed lesson, one summary.  
**Success evidence:** Share of invited students who receive guardian consent; share who save at least one role in the first two sessions; adviser rating of the summary. No behavioural analytics are collected for this age group; counts come from operational records only.

```mermaid
flowchart TD
  A([UJ-01 start]) --> E["Entry: An invitation from her school."]
  E --> S1["Step 1<br/>Person: Opens the invitation and enters her date of birth<br/>System: Applies the protected account type and explains in simple words what that means<br/>Feature(s): IDN-F01, IDN-F09"]
  S1 --> S2["Step 2<br/>Person: Names her guardian<br/>System: Sends the guardian a request; opens nothing that needs consent until it is given<br/>Feature(s): IDN-F09, PLT-F01"]
  S2 --> S3["Step 3<br/>Person: Picks activities she enjoys<br/>System: Shows areas of work with real tasks, not a personality result<br/>Feature(s): CAM-F10"]
  S3 --> S4["Step 4<br/>Person: Opens one role<br/>System: Shows what people do, usual routes, and how sure the information is<br/>Feature(s): CAR-F04, SKL-F06"]
  S4 --> S5["Step 5<br/>Person: Tries a short free lesson and a practice task<br/>System: Saves progress; works on a weak connection<br/>Feature(s): LRN-F03, ASM-F04, PLT-F08"]
  S5 --> S6["Step 6<br/>Person: Saves three roles and prints a one-page summary for her school adviser<br/>System: Creates the page without public sharing<br/>Feature(s): CAR-F01, CAM-F10"]
  S6 --> Z["End state: A private account, three saved roles, one completed lesson, one summary."]
  Z --> DONE([Journey outcome])
  E -.->|main alternative| ALT["She is not invited by a school. She can join with guardian consent alone; the school parts are absent."]
  E -.->|may occur during the journey| FAIL["Failure and recovery: The guardian does not answer. After 3 days and again after 7 days (config) the guardian gets one reminder. Meera sees 'Waiting for your guardian', can correct the contact, and can use only the waiting page and help meanwhile. After 14 days (config) the unfinished account and its data are removed."]
```

### Feature-to-screen mapping

| Step | Feature | Screens that list the feature |
|---|---|---|
| 1 | IDN-F01 | IDN-S01, IDN-S02 |
| 1 | IDN-F09 | IDN-S17, IDN-S18, IDN-S19, IDN-S20 |
| 2 | IDN-F09 | IDN-S17, IDN-S18, IDN-S19, IDN-S20 |
| 2 | PLT-F01 | PLT-S01, PLT-S02, PLT-S26, PLT-S27, PLT-S29 |
| 3 | CAM-F10 | CAM-S24, CAM-S25, CAM-S26, CAM-S28 |
| 4 | CAR-F04 | CAR-S05, CAR-S06 |
| 4 | SKL-F06 | SKL-S04, SKL-S06 |
| 5 | LRN-F03 | LRN-S06 |
| 5 | ASM-F04 | ASM-S04, ASM-S05 |
| 5 | PLT-F08 | PLT-S13, PLT-S22 |
| 6 | CAR-F01 | CAR-S01, CAR-S02 |
| 6 | CAM-F10 | CAM-S24, CAM-S25, CAM-S26, CAM-S28 |

## UJ-02 — Student: campus to first job

**Person/situation:** Arjun is in his final year. Placement season starts in two months. News comes from group chats, notice boards and spreadsheets, and he fears missing a deadline.  
**Goal:** Take part in every drive he is eligible for and accept one good offer.  
**Entry:** An invitation from the placement office, tied to his student record.  
**Steps:** 10 · **Release(s):** R3 for the whole path. R4 adds employer relations, career fairs and alumni links.  
**Main alternative:** He finds an internship first. The internship gives a verified completion and evidence (CAM-F01, CAM-F02, CAM-F03) and may turn into an offer.  
**Failure/recovery:** A drive is moved on the same day. He gets an urgent notice by his chosen channels, a new slot offer, and an automatic clash check. If he misses a round for a reason he can show, he asks the placement officer in the drive's thread (MSG-F03).  
**End state:** One accepted offer, other drives closed correctly, institution report updated.  
**Success evidence:** Share of eligible students who take part; missed deadlines per 100 students; time from round to result; share with an accepted offer, using the institution's stated definition.

```mermaid
flowchart TD
  A([UJ-02 start]) --> E["Entry: An invitation from the placement office, tied to his student record."]
  E --> S1["Step 1<br/>Person: Accepts the invitation and checks his record<br/>System: Links the account to the student record; lets him ask for a correction<br/>Feature(s): ORG-F07, ORG-F02"]
  S1 --> S2["Step 2<br/>Person: Completes profile and résumé<br/>System: Offers a start from an uploaded file, for review<br/>Feature(s): PRO-F03, PRO-F02, PRO-F04"]
  S2 --> S3["Step 3<br/>Person: Reads and accepts the placement rules<br/>System: Shows the rules in short form, including the one-offer rule and its version<br/>Feature(s): CAM-F06, IDN-F07"]
  S3 --> S4["Step 4<br/>Person: Sees his drives<br/>System: Lists eligible drives, and each drive he is not eligible for with the exact reason<br/>Feature(s): CAM-F05, CAM-F06"]
  S4 --> S5["Step 5<br/>Person: Practises for the test<br/>System: Suggests practice for the skills named in the drive<br/>Feature(s): ASM-F04, ASM-F13"]
  S5 --> S6["Step 6<br/>Person: Takes the employer's test<br/>System: Runs it with autosave and accommodations<br/>Feature(s): ASM-F06, REC-F04"]
  S6 --> S7["Step 7<br/>Person: Chooses an interview slot<br/>System: Prevents overlap with exams and other drives<br/>Feature(s): REC-F05, PLT-F11"]
  S7 --> S8["Step 8<br/>Person: Follows the status after each round<br/>System: Shows results in plain words as soon as they are released<br/>Feature(s): CAM-F06, JOB-F06"]
  S8 --> S9["Step 9<br/>Person: Accepts an offer<br/>System: Applies the placement rule to his other drives after a clear preview<br/>Feature(s): REC-F07, CAM-F05"]
  S9 --> S10["Step 10<br/>Person: Joins the company<br/>System: Offers a verified employment entry; asks later how it went<br/>Feature(s): CRD-F04, CAR-F09"]
  S10 --> Z["End state: One accepted offer, other drives closed correctly, institution report updated."]
  Z --> DONE([Journey outcome])
  E -.->|main alternative| ALT["He finds an internship first. The internship gives a verified completion and evidence (CAM-F01, CAM-F02, CAM-F03) and may turn into an offer."]
  E -.->|may occur during the journey| FAIL["Failure and recovery: A drive is moved on the same day. He gets an urgent notice by his chosen channels, a new slot offer, and an automatic clash check. If he misses a round for a reason he can show, he asks the placement officer in the drive's thread (MSG-F03)."]
```

### Feature-to-screen mapping

| Step | Feature | Screens that list the feature |
|---|---|---|
| 1 | ORG-F07 | ORG-S12, ORG-S13, ORG-S14, ORG-S15 |
| 1 | ORG-F02 | ORG-S03, ORG-S04, ORG-S05 |
| 2 | PRO-F03 | PRO-S04, PRO-S05 |
| 2 | PRO-F02 | PRO-S02, PRO-S03 |
| 2 | PRO-F04 | PRO-S06, PRO-S07 |
| 3 | CAM-F06 | CAM-S15, CAM-S16, CAM-S17, CAM-S18 |
| 3 | IDN-F07 | IDN-S14 |
| 4 | CAM-F05 | CAM-S11, CAM-S12, CAM-S13, CAM-S14, CAM-S16, CAM-S17, CAM-S18, CAM-S27 |
| 4 | CAM-F06 | CAM-S15, CAM-S16, CAM-S17, CAM-S18 |
| 5 | ASM-F04 | ASM-S04, ASM-S05 |
| 5 | ASM-F13 | ASM-S01, ASM-S20, ASM-S21 |
| 6 | ASM-F06 | ASM-S08, ASM-S09, ASM-S20, ASM-S22 |
| 6 | REC-F04 | REC-S04, REC-S06 |
| 7 | REC-F05 | JOB-S06, REC-S07, REC-S08, REC-S09 |
| 7 | PLT-F11 | PLT-S15, PLT-S19, PLT-S20, PLT-S21 |
| 8 | CAM-F06 | CAM-S15, CAM-S16, CAM-S17, CAM-S18 |
| 8 | JOB-F06 | JOB-S05, JOB-S06 |
| 9 | REC-F07 | REC-S11, REC-S12 |
| 9 | CAM-F05 | CAM-S11, CAM-S12, CAM-S13, CAM-S14, CAM-S16, CAM-S17, CAM-S18, CAM-S27 |
| 10 | CRD-F04 | CRD-S01, CRD-S08, CRD-S09, CRD-S10, CRD-S14 |
| 10 | CAR-F09 | CAR-S12 |

## UJ-03 — Graduate: proof to hire (the main loop)

**Person/situation:** Sana graduated nine months ago from a college that few employers know. She has applied to many jobs elsewhere and heard back from few. Her skills are real, but her résumé looks like everyone else's.  
**Goal:** A first suitable job at a company that judged what she can do.  
**Entry:** A job page found through a search engine.  
**Steps:** 11 · **Release(s):** R1: all steps except 7 in full (goal only). R2: gap view and exams. R3: check-ins and interview preparation.  
**Main alternative:** She is not selected. The message is respectful, names the stage and includes feedback if the employer chose to share it (REC-F08). The gap view uses it only if she agrees. She can apply again to the same employer; no waiting period applies unless the post stated one.  
**Failure/recovery:** The employer stops answering. After the promised response time the application shows "Example Ltd has not replied by the date it gave". The recruiter is reminded. She can withdraw, keep the application open, or report a suspicious post (TRS-F01). If the post is found to be fake, all applicants are told what was shared and what to do next (TRS-F04).  
**End state:** Accepted offer; verified employment entry; evidence that stays with her.  
**Success evidence:** Time from joining to first evidence; interviews per application with and without evidence; share of applications with a final answer; accepted offers; share still in the job at the first check-in, asked and never assumed.

```mermaid
flowchart TD
  A([UJ-03 start]) --> E["Entry: A job page found through a search engine."]
  E --> S1["Step 1<br/>Person: Reads a job without signing in<br/>System: Shows pay, skills, place, steps of the hiring process and employer verification<br/>Feature(s): JOB-F03, ORG-F05, ORG-F06"]
  S1 --> S2["Step 2<br/>Person: Chooses 'Apply' and joins<br/>System: Creates the account in one short form and returns to the job<br/>Feature(s): IDN-F01, PRO-F01"]
  S2 --> S3["Step 3<br/>Person: Uploads her résumé<br/>System: Fills the profile as a draft; marks uncertain fields; saves only what she confirms<br/>Feature(s): PRO-F03, PRO-F02"]
  S3 --> S4["Step 4<br/>Person: Looks at the fit explanation<br/>System: Shows what matches, what does not and what is unknown, by skill<br/>Feature(s): JOB-F03, SKL-F06, SKL-F02"]
  S4 --> S5["Step 5<br/>Person: Adds a project and asks her college to confirm her degree<br/>System: Records the project as supported evidence; sends a verification request<br/>Feature(s): PRJ-F01, CRD-F04, SKL-F03"]
  S5 --> S6["Step 6<br/>Person: Applies with a tailored résumé and two pieces of evidence<br/>System: Shows exactly what the employer will see, then sends one snapshot<br/>Feature(s): PRO-F04, JOB-F05"]
  S6 --> S7["Step 7<br/>Person: Sets a goal and takes a skill validation exam in the meantime<br/>System: Turns a pass into strong evidence with date and conditions<br/>Feature(s): CAR-F01, CAR-F02, ASM-F08, SKL-F03"]
  S7 --> S8["Step 8<br/>Person: Follows the application<br/>System: Shows the real stage, last action and expected next step<br/>Feature(s): JOB-F06, REC-F08"]
  S8 --> S9["Step 9<br/>Person: Books and attends an interview<br/>System: Offers times in her time zone, reminders, and who she will meet<br/>Feature(s): REC-F05, PLT-F11, MSG-F03"]
  S9 --> S10["Step 10<br/>Person: Receives an offer, asks one question, accepts<br/>System: Shows full terms and expiry; records the acceptance<br/>Feature(s): REC-F07, MSG-F03"]
  S10 --> S11["Step 11<br/>Person: Starts work<br/>System: Offers a verified employment entry and asks for a new goal after some time<br/>Feature(s): CRD-F04, CAR-F09"]
  S11 --> Z["End state: Accepted offer; verified employment entry; evidence that stays with her."]
  Z --> DONE([Journey outcome])
  E -.->|main alternative| ALT["She is not selected. The message is respectful, names the stage and includes feedback if the employer chose to share it (REC-F08). The gap view uses it only if she agrees. She can apply again to the same employer; no waiting period applies unless the post stated one."]
  E -.->|may occur during the journey| FAIL["Failure and recovery: The employer stops answering. After the promised response time the application shows 'Example Ltd has not replied by the date it gave'. The recruiter is reminded. She can withdraw, keep the application open, or report a suspicious post (TRS-F01). If the post is found to be fake, all applicants are told what was shared and what to do next (TRS-F04)."]
```

### Feature-to-screen mapping

| Step | Feature | Screens that list the feature |
|---|---|---|
| 1 | JOB-F03 | JOB-S02 |
| 1 | ORG-F05 | ORG-S08, ORG-S09 |
| 1 | ORG-F06 | ORG-S10, ORG-S11 |
| 2 | IDN-F01 | IDN-S01, IDN-S02 |
| 2 | PRO-F01 | PRO-S01 |
| 3 | PRO-F03 | PRO-S04, PRO-S05 |
| 3 | PRO-F02 | PRO-S02, PRO-S03 |
| 4 | JOB-F03 | JOB-S02 |
| 4 | SKL-F06 | SKL-S04, SKL-S06 |
| 4 | SKL-F02 | SKL-S01, SKL-S02 |
| 5 | PRJ-F01 | PRJ-S01, PRJ-S02, PRJ-S03 |
| 5 | CRD-F04 | CRD-S01, CRD-S08, CRD-S09, CRD-S10, CRD-S14 |
| 5 | SKL-F03 | SKL-S02 |
| 6 | PRO-F04 | PRO-S06, PRO-S07 |
| 6 | JOB-F05 | JOB-S04 |
| 7 | CAR-F01 | CAR-S01, CAR-S02 |
| 7 | CAR-F02 | CAR-S03 |
| 7 | ASM-F08 | ASM-S08, ASM-S10, ASM-S13 |
| 7 | SKL-F03 | SKL-S02 |
| 8 | JOB-F06 | JOB-S05, JOB-S06 |
| 8 | REC-F08 | REC-S01, REC-S04, REC-S13, REC-S17 |
| 9 | REC-F05 | JOB-S06, REC-S07, REC-S08, REC-S09 |
| 9 | PLT-F11 | PLT-S15, PLT-S19, PLT-S20, PLT-S21 |
| 9 | MSG-F03 | MSG-S01, MSG-S02, MSG-S06 |
| 10 | REC-F07 | REC-S11, REC-S12 |
| 10 | MSG-F03 | MSG-S01, MSG-S02, MSG-S06 |
| 11 | CRD-F04 | CRD-S01, CRD-S08, CRD-S09, CRD-S10, CRD-S14 |
| 11 | CAR-F09 | CAR-S12 |

## UJ-04 — Career switcher

**Person/situation:** Rohit, 34, has worked in retail operations for ten years and wants to move into data analysis. He has a family, limited evenings and a fear of starting from zero.  
**Goal:** A realistic route into a new role without losing the value of his experience.  
**Entry:** A role page: "What does a data analyst need?"  
**Steps:** 9 · **Release(s):** R2: steps 2 to 5, 7, 8. R3: steps 1, 6, 9.  
**Main alternative:** After two weeks he finds that he dislikes the work. He changes the goal in one step; learning and evidence remain, and the plan is rebuilt.  
**Failure/recovery:** He falls three weeks behind. The plan does not show red marks. Each step whose date passed offers four choices: move, make smaller, skip, done (CAR-F03). He can also pause the goal. Reminders stop during a pause.  
**End state:** New role, or a clear and informed decision not to change.  
**Success evidence:** Share who complete the first plan item within 14 days; share of plans still active or closed on purpose after 90 days; interviews in the target role; reported outcome.

```mermaid
flowchart TD
  A([UJ-04 start]) --> E["Entry: A role page: 'What does a data analyst need?'"]
  E --> S1["Step 1<br/>Person: Compares his present role with the target<br/>System: Shows routes, shared skills and how sure the information is<br/>Feature(s): CAR-F04, SKL-F06"]
  S1 --> S2["Step 2<br/>Person: Sets the goal, weekly hours and lowest acceptable pay<br/>System: Keeps the pay limit private<br/>Feature(s): CAR-F01, PRO-F07"]
  S2 --> S3["Step 3<br/>Person: Reviews gaps<br/>System: Separates what is proven, what is only claimed, what is not known yet and what he could add<br/>Feature(s): CAR-F02"]
  S3 --> S4["Step 4<br/>Person: Accepts a plan<br/>System: Spreads learning, one project and applications over the hours he has<br/>Feature(s): CAR-F03"]
  S4 --> S5["Step 5<br/>Person: Learns and builds a project from his own field<br/>System: Turns the guided project into a portfolio draft<br/>Feature(s): LRN-F03, LRN-F06, LRN-F15, PRJ-F01"]
  S5 --> S6["Step 6<br/>Person: Talks to a mentor who made a similar move<br/>System: Suggests people by goal and evidence, with reasons<br/>Feature(s): MNT-F02, MNT-F03, MNT-F04"]
  S6 --> S7["Step 7<br/>Person: Rewrites his résumé<br/>System: Offers a variant that puts transferable skills first; drafts with AI are marked and changed by him<br/>Feature(s): PRO-F04, PLT-F07"]
  S7 --> S8["Step 8<br/>Person: Applies to bridging roles<br/>System: Finds jobs where his field is an advantage and explains why<br/>Feature(s): JOB-F02, JOB-F07, JOB-F05"]
  S8 --> S9["Step 9<br/>Person: Compares the offer with his present job<br/>System: Lays out pay, benefits, place and growth side by side<br/>Feature(s): CAR-F07"]
  S9 --> Z["End state: New role, or a clear and informed decision not to change."]
  Z --> DONE([Journey outcome])
  E -.->|main alternative| ALT["After two weeks he finds that he dislikes the work. He changes the goal in one step; learning and evidence remain, and the plan is rebuilt."]
  E -.->|may occur during the journey| FAIL["Failure and recovery: He falls three weeks behind. The plan does not show red marks. Each step whose date passed offers four choices: move, make smaller, skip, done (CAR-F03). He can also pause the goal. Reminders stop during a pause."]
```

### Feature-to-screen mapping

| Step | Feature | Screens that list the feature |
|---|---|---|
| 1 | CAR-F04 | CAR-S05, CAR-S06 |
| 1 | SKL-F06 | SKL-S04, SKL-S06 |
| 2 | CAR-F01 | CAR-S01, CAR-S02 |
| 2 | PRO-F07 | PRO-S12 |
| 3 | CAR-F02 | CAR-S03 |
| 4 | CAR-F03 | CAR-S04 |
| 5 | LRN-F03 | LRN-S06 |
| 5 | LRN-F06 | LRN-S10, LRN-S21 |
| 5 | LRN-F15 | LRN-S30 |
| 5 | PRJ-F01 | PRJ-S01, PRJ-S02, PRJ-S03 |
| 6 | MNT-F02 | MNT-S03, MNT-S04 |
| 6 | MNT-F03 | MNT-S02, MNT-S05, MNT-S06, MNT-S07 |
| 6 | MNT-F04 | MNT-S07, MNT-S08, MNT-S09 |
| 7 | PRO-F04 | PRO-S06, PRO-S07 |
| 7 | PLT-F07 | PLT-S10, PLT-S11, PLT-S12 |
| 8 | JOB-F02 | JOB-S01 |
| 8 | JOB-F07 | JOB-S07 |
| 8 | JOB-F05 | JOB-S04 |
| 9 | CAR-F07 | CAR-S10 |

## UJ-05 — Working professional grows

**Person/situation:** Farah, 31, is a mechanical engineer. She is not looking for a job, but wants to become a team lead and to be ready if something good appears. Her employer must not learn that she is open to offers.  
**Goal:** Visible growth and quiet readiness.  
**Entry:** An invitation from a former colleague to confirm a project contribution.  
**Steps:** 8 · **Release(s):** R1: steps 2, 3, 4 and part of 5. R2: steps 1, 7. R3: steps 6, 8, endorsements. R4: employer features.  
**Main alternative:** Her employer uses the platform. She sees internal roles before or together with public ones and decides what her employer may see about her skills (ORG-F09, ORG-F10).  
**Failure/recovery:** Her manager's agency finds her profile. She blocks the organization in one step (PRO-F05, TRS-F01), and the help page explains what could and could not have been seen.  
**End state:** A current, well-evidenced profile; a promotion, a move or a considered refusal.  
**Success evidence:** Evidence items added a quarter from work; accepted share of recruiter requests; share of people who change visibility and later return to change it; reports that an employer found out, which must be zero.

```mermaid
flowchart TD
  A([UJ-05 start]) --> E["Entry: An invitation from a former colleague to confirm a project contribution."]
  E --> S1["Step 1<br/>Person: Confirms the colleague's contribution and joins<br/>System: Explains what her confirmation means before she signs it<br/>Feature(s): PRJ-F04, IDN-F01"]
  S1 --> S2["Step 2<br/>Person: Builds her profile and sets who sees each part<br/>System: Shows a preview as 'public', 'connections', 'recruiters', 'my employer'<br/>Feature(s): PRO-F02, PRO-F05"]
  S2 --> S3["Step 3<br/>Person: Sets quiet work preferences<br/>System: Hides them from her current employer, linked companies and their recruiters; states the limits of that promise<br/>Feature(s): PRO-F07"]
  S3 --> S4["Step 4<br/>Person: Sets the goal 'team lead'<br/>System: Shows the evidence usually asked for in that role<br/>Feature(s): CAR-F01, CAR-F02"]
  S4 --> S5["Step 5<br/>Person: Gathers evidence: verified employment, confirmed work, one endorsement with context<br/>System: Records source, date and strength for each<br/>Feature(s): CRD-F04, SKL-F04, PRO-F08"]
  S5 --> S6["Step 6<br/>Person: Reads, writes and answers in a community<br/>System: Offers topics she chose; explains each suggestion<br/>Feature(s): SOC-F02, SOC-F06, COM-F03"]
  S6 --> S7["Step 7<br/>Person: Receives a message request from a recruiter<br/>System: Shows who, which company, which job and why; she answers or declines in one step<br/>Feature(s): MSG-F02, REC-F10"]
  S7 --> S8["Step 8<br/>Person: Renews old proof<br/>System: Marks evidence that is getting old and suggests a small action<br/>Feature(s): SKL-F05"]
  S8 --> Z["End state: A current, well-evidenced profile; a promotion, a move or a considered refusal."]
  Z --> DONE([Journey outcome])
  E -.->|main alternative| ALT["Her employer uses the platform. She sees internal roles before or together with public ones and decides what her employer may see about her skills (ORG-F09, ORG-F10)."]
  E -.->|may occur during the journey| FAIL["Failure and recovery: Her manager's agency finds her profile. She blocks the organization in one step (PRO-F05, TRS-F01), and the help page explains what could and could not have been seen."]
```

### Feature-to-screen mapping

| Step | Feature | Screens that list the feature |
|---|---|---|
| 1 | PRJ-F04 | PRJ-S01, PRJ-S02, PRJ-S03, PRJ-S07 |
| 1 | IDN-F01 | IDN-S01, IDN-S02 |
| 2 | PRO-F02 | PRO-S02, PRO-S03 |
| 2 | PRO-F05 | PRO-S08, PRO-S09 |
| 3 | PRO-F07 | PRO-S12 |
| 4 | CAR-F01 | CAR-S01, CAR-S02 |
| 4 | CAR-F02 | CAR-S03 |
| 5 | CRD-F04 | CRD-S01, CRD-S08, CRD-S09, CRD-S10, CRD-S14 |
| 5 | SKL-F04 | SKL-S02, SKL-S05 |
| 5 | PRO-F08 | PRO-S13, PRO-S14 |
| 6 | SOC-F02 | SOC-S02, SOC-S03 |
| 6 | SOC-F06 | SOC-S07, SOC-S08 |
| 6 | COM-F03 | COM-S04, COM-S05, COM-S06 |
| 7 | MSG-F02 | MSG-S03, MSG-S04, MSG-S05 |
| 7 | REC-F10 | REC-S15, REC-S16 |
| 8 | SKL-F05 | SKL-S01, SKL-S02 |

## UJ-06 — Developer proves skill

**Person/situation:** Vikram, 26, writes good code but has no well-known employer on his résumé. He dislikes long take-home tests that end in silence.  
**Goal:** Prove his level once and reuse it.  
**Entry:** A link to a practice problem.  
**Steps:** 9 · **Release(s):** R2: steps 1 to 7. R3: step 8 and mock interviews. R4: step 9.  
**Main alternative:** He fails the exam. He sees results by topic, the date from which he may retake it, and practice for the weak parts. Failed attempts are visible to him only.  
**Failure/recovery:** An integrity signal is raised because his connection dropped and a second device appeared. A person reviews it. He is told what was seen, can explain, and can appeal (ASM-F09). No label is shown to employers while the review is open; the result simply says "in review".  
**End state:** Evidence at levels E2 to E4 that employers accept.  
**Success evidence:** Share of practice users who complete a validated exam; employers that accept existing evidence instead of a new test; upheld appeals per 1,000 attempts; time from submission to result.

```mermaid
flowchart TD
  A([UJ-06 start]) --> E["Entry: A link to a practice problem."]
  E --> S1["Step 1<br/>Person: Solves a problem without joining; joins to save it<br/>System: Runs his code safely and shows clear results<br/>Feature(s): ASM-F04, ASM-F02, ASM-F03"]
  S1 --> S2["Step 2<br/>Person: Practises weak areas<br/>System: Shows progress by topic, not one rating<br/>Feature(s): ASM-F04, ASM-F13"]
  S2 --> S3["Step 3<br/>Person: Connects a repository<br/>System: Lists what can be checked, such as authorship signals, and what cannot<br/>Feature(s): PRJ-F03, PRJ-F01"]
  S3 --> S4["Step 4<br/>Person: Asks a team member to confirm his part<br/>System: Turns a confirmed contribution into evidence<br/>Feature(s): PRJ-F04, SKL-F03"]
  S4 --> S5["Step 5<br/>Person: Books a validation exam<br/>System: States duration, conditions, data collected, retake rule and appeal route before he starts<br/>Feature(s): ASM-F08, ASM-F06, CRD-F05"]
  S5 --> S6["Step 6<br/>Person: Passes<br/>System: Issues a badge that anyone can check<br/>Feature(s): CRD-F02, CRD-F03, SKL-F03"]
  S6 --> S7["Step 7<br/>Person: Applies to a job that accepts the badge in place of its own test<br/>System: Attaches the result to the application<br/>Feature(s): REC-F04, JOB-F05"]
  S7 --> S8["Step 8<br/>Person: Joins a coding competition<br/>System: Ranks fairly, shows the method, and he chooses his display name<br/>Feature(s): EVT-F06, EVT-F08"]
  S8 --> S9["Step 9<br/>Person: Has a live technical interview<br/>System: Gives a shared editor and lets him practise in it first<br/>Feature(s): ASM-F12, ASM-F11"]
  S9 --> Z["End state: Evidence at levels E2 to E4 that employers accept."]
  Z --> DONE([Journey outcome])
  E -.->|main alternative| ALT["He fails the exam. He sees results by topic, the date from which he may retake it, and practice for the weak parts. Failed attempts are visible to him only."]
  E -.->|may occur during the journey| FAIL["Failure and recovery: An integrity signal is raised because his connection dropped and a second device appeared. A person reviews it. He is told what was seen, can explain, and can appeal (ASM-F09). No label is shown to employers while the review is open; the result simply says 'in review'."]
```

### Feature-to-screen mapping

| Step | Feature | Screens that list the feature |
|---|---|---|
| 1 | ASM-F04 | ASM-S04, ASM-S05 |
| 1 | ASM-F02 | ASM-S04, ASM-S09 |
| 1 | ASM-F03 | ASM-S04, ASM-S23 |
| 2 | ASM-F04 | ASM-S04, ASM-S05 |
| 2 | ASM-F13 | ASM-S01, ASM-S20, ASM-S21 |
| 3 | PRJ-F03 | PRJ-S02, PRJ-S03, PRJ-S06 |
| 3 | PRJ-F01 | PRJ-S01, PRJ-S02, PRJ-S03 |
| 4 | PRJ-F04 | PRJ-S01, PRJ-S02, PRJ-S03, PRJ-S07 |
| 4 | SKL-F03 | SKL-S02 |
| 5 | ASM-F08 | ASM-S08, ASM-S10, ASM-S13 |
| 5 | ASM-F06 | ASM-S08, ASM-S09, ASM-S20, ASM-S22 |
| 5 | CRD-F05 | CRD-S11, CRD-S14 |
| 6 | CRD-F02 | CRD-S02, CRD-S04, CRD-S05, CRD-S06 |
| 6 | CRD-F03 | CRD-S07 |
| 6 | SKL-F03 | SKL-S02 |
| 7 | REC-F04 | REC-S04, REC-S06 |
| 7 | JOB-F05 | JOB-S04 |
| 8 | EVT-F06 | EVT-S05, EVT-S11, EVT-S12, EVT-S13 |
| 8 | EVT-F08 | EVT-S05, EVT-S13 |
| 9 | ASM-F12 | ASM-S19 |
| 9 | ASM-F11 | ASM-S17, ASM-S18 |

## UJ-07 — Designer or creator builds a portfolio and audience

**Person/situation:** Leela is an interface designer who also writes about design. Her work is under several client agreements, and her images are spread over many sites.  
**Goal:** One place that shows her thinking, protects client secrets and brings work and readers.  
**Entry:** The public portfolio of a friend.  
**Steps:** 8 · **Release(s):** R1: projects. R2: steps 2 to 4 in full. R3: steps 5 and 6, without scheduled series. R4: scheduled series and step 7 in full.  
**Main alternative:** She sells a short course from her series (UJ-08) or a paid community (COM-F07).  
**Failure/recovery:** Someone copies her work. She reports it from the project, states her claim, and the copy is limited while a person reviews (TRS-F01, TRS-F02). The other person can answer and appeal.  
**End state:** A living portfolio, an audience she can reach, and enquiries.  
**Success evidence:** Portfolios with at least three complete projects; enquiries per portfolio; returning readers; share of posts with image descriptions.

```mermaid
flowchart TD
  A([UJ-07 start]) --> E["Entry: The public portfolio of a friend."]
  E --> S1["Step 1<br/>Person: Adds three projects with problem, role, process and result<br/>System: Offers a structure that suits design work; accepts large images and video<br/>Feature(s): PRJ-F01, PLT-F06"]
  S1 --> S2["Step 2<br/>Person: Marks one project as confidential<br/>System: Shows only a safe summary, and asks her to confirm that she may share the rest<br/>Feature(s): PRJ-F01, PRO-F05"]
  S2 --> S3["Step 3<br/>Person: Asks co-workers to confirm roles<br/>System: Shows confirmed credit for each person<br/>Feature(s): PRJ-F04"]
  S3 --> S4["Step 4<br/>Person: Arranges a portfolio page<br/>System: Gives a readable address and a preview on phone and desktop<br/>Feature(s): PRJ-F02, PRO-F06"]
  S4 --> S5["Step 5<br/>Person: Asks for critique<br/>System: Collects structured comments from people she picks<br/>Feature(s): PRJ-F06"]
  S5 --> S6["Step 6<br/>Person: Publishes an article and a short series<br/>System: Saves drafts, adds image descriptions, handles sources<br/>Feature(s): SOC-F06, SOC-F03, SOC-F10"]
  S6 --> S7["Step 7<br/>Person: Grows readers and starts a newsletter<br/>System: Shows audience figures in groups of at least 10; readers subscribe by choice<br/>Feature(s): SOC-F07, SOC-F10, SOC-F08"]
  S7 --> S8["Step 8<br/>Person: Gets an enquiry<br/>System: Opens a message request that names the project it is about<br/>Feature(s): MSG-F02, PRO-F07"]
  S8 --> Z["End state: A living portfolio, an audience she can reach, and enquiries."]
  Z --> DONE([Journey outcome])
  E -.->|main alternative| ALT["She sells a short course from her series (UJ-08) or a paid community (COM-F07)."]
  E -.->|may occur during the journey| FAIL["Failure and recovery: Someone copies her work. She reports it from the project, states her claim, and the copy is limited while a person reviews (TRS-F01, TRS-F02). The other person can answer and appeal."]
```

### Feature-to-screen mapping

| Step | Feature | Screens that list the feature |
|---|---|---|
| 1 | PRJ-F01 | PRJ-S01, PRJ-S02, PRJ-S03 |
| 1 | PLT-F06 | PLT-S08, PLT-S09 |
| 2 | PRJ-F01 | PRJ-S01, PRJ-S02, PRJ-S03 |
| 2 | PRO-F05 | PRO-S08, PRO-S09 |
| 3 | PRJ-F04 | PRJ-S01, PRJ-S02, PRJ-S03, PRJ-S07 |
| 4 | PRJ-F02 | PRJ-S01, PRJ-S04, PRJ-S05 |
| 4 | PRO-F06 | PRO-S10, PRO-S11 |
| 5 | PRJ-F06 | PRJ-S03, PRJ-S09 |
| 6 | SOC-F06 | SOC-S07, SOC-S08 |
| 6 | SOC-F03 | SOC-S04, SOC-S05 |
| 6 | SOC-F10 | SOC-S04, SOC-S07, SOC-S14 |
| 7 | SOC-F07 | SOC-S08, SOC-S09, SOC-S10 |
| 7 | SOC-F10 | SOC-S04, SOC-S07, SOC-S14 |
| 7 | SOC-F08 | SOC-S02, SOC-S04, SOC-S05, SOC-S11 |
| 8 | MSG-F02 | MSG-S03, MSG-S04, MSG-S05 |
| 8 | PRO-F07 | PRO-S12 |

## UJ-08 — Instructor earns

**Person/situation:** Dr. Iyer taught accounting for 15 years and wants to reach learners beyond one city. Video editing is new, and earlier platforms gave little information about payment.  
**Goal:** A course that people finish and that pays predictably.  
**Entry:** "Teach on TalentSphere" on a course page.  
**Steps:** 9 · **Release(s):** R2 for the whole path. R3 adds cohorts and live sessions.  
**Main alternative:** He runs a dated group with live classes (LRN-F08, LRN-F09), with a higher price and more contact.  
**Failure/recovery:** The payout account name does not match his identity. The payout is held, not lost. He sees the reason, what to send and when the next payout runs. If a course receives many refund requests, he sees the stated reasons before any action is taken on the course.  
**End state:** A published, reviewed course; a payout; learners with certificates.  
**Success evidence:** Time from first draft to published; completion rate; unanswered questions over 48 hours; payouts correct at first run; instructors who publish a second course.

```mermaid
flowchart TD
  A([UJ-08 start]) --> E["Entry: 'Teach on TalentSphere' on a course page."]
  E --> S1["Step 1<br/>Person: Adds the instructor capability<br/>System: Explains quality rules, commission, payout timing and rights before asking for data<br/>Feature(s): IDN-F05, LRN-F13, PAY-F06"]
  S1 --> S2["Step 2<br/>Person: Proves identity and expertise<br/>System: Uses verified employment or education if he has it<br/>Feature(s): CRD-F05, CRD-F04"]
  S2 --> S3["Step 3<br/>Person: Plans outcomes and structure<br/>System: Asks what a learner will be able to do and links it to skills<br/>Feature(s): LRN-F11, SKL-F01"]
  S3 --> S4["Step 4<br/>Person: Uploads videos and writes tests<br/>System: Makes captions as a draft for him to correct; saves versions<br/>Feature(s): LRN-F11, PLT-F06, LRN-F04, ASM-F05"]
  S4 --> S5["Step 5<br/>Person: Submits for review<br/>System: Checks against published criteria; gives each finding a place and a reason<br/>Feature(s): LRN-F12"]
  S5 --> S6["Step 6<br/>Person: Sets a price and publishes<br/>System: Shows what he receives for each sale after commission and tax<br/>Feature(s): PAY-F01, LRN-F02"]
  S6 --> S7["Step 7<br/>Person: Answers questions and grades<br/>System: Puts the oldest unanswered questions first<br/>Feature(s): LRN-F10, LRN-F05, LRN-F13"]
  S7 --> S8["Step 8<br/>Person: Improves weak lessons<br/>System: Shows where learners stop or fail, in groups of at least 10<br/>Feature(s): LRN-F16, LRN-F14"]
  S8 --> S9["Step 9<br/>Person: Receives the payout<br/>System: Shows every order, deduction and tax document<br/>Feature(s): PAY-F06, PAY-F09"]
  S9 --> Z["End state: A published, reviewed course; a payout; learners with certificates."]
  Z --> DONE([Journey outcome])
  E -.->|main alternative| ALT["He runs a dated group with live classes (LRN-F08, LRN-F09), with a higher price and more contact."]
  E -.->|may occur during the journey| FAIL["Failure and recovery: The payout account name does not match his identity. The payout is held, not lost. He sees the reason, what to send and when the next payout runs. If a course receives many refund requests, he sees the stated reasons before any action is taken on the course."]
```

### Feature-to-screen mapping

| Step | Feature | Screens that list the feature |
|---|---|---|
| 1 | IDN-F05 | IDN-S09 |
| 1 | LRN-F13 | LRN-S26, LRN-S27, LRN-S32 |
| 1 | PAY-F06 | PAY-S10, PAY-S11, PAY-S17 |
| 2 | CRD-F05 | CRD-S11, CRD-S14 |
| 2 | CRD-F04 | CRD-S01, CRD-S08, CRD-S09, CRD-S10, CRD-S14 |
| 3 | LRN-F11 | LRN-S19, LRN-S20, LRN-S21, LRN-S22, LRN-S23 |
| 3 | SKL-F01 | SKL-S01, SKL-S03, SKL-S08, SKL-S09 |
| 4 | LRN-F11 | LRN-S19, LRN-S20, LRN-S21, LRN-S22, LRN-S23 |
| 4 | PLT-F06 | PLT-S08, PLT-S09 |
| 4 | LRN-F04 | LRN-S07 |
| 4 | ASM-F05 | ASM-S06, ASM-S07 |
| 5 | LRN-F12 | LRN-S19, LRN-S22, LRN-S24, LRN-S25 |
| 6 | PAY-F01 | PAY-S01, PAY-S14 |
| 6 | LRN-F02 | LRN-S03, LRN-S04, LRN-S05 |
| 7 | LRN-F10 | LRN-S06, LRN-S17, LRN-S18 |
| 7 | LRN-F05 | LRN-S08, LRN-S09, LRN-S21, LRN-S28 |
| 7 | LRN-F13 | LRN-S26, LRN-S27, LRN-S32 |
| 8 | LRN-F16 | LRN-S05, LRN-S27, LRN-S31, LRN-S32 |
| 8 | LRN-F14 | LRN-S03, LRN-S29, LRN-S32 |
| 9 | PAY-F06 | PAY-S10, PAY-S11, PAY-S17 |
| 9 | PAY-F09 | PAY-S04, PAY-S08, PAY-S09, PAY-S19 |

## UJ-09 — Mentor guides

**Person/situation:** Nisha is a product manager with 12 years of experience. She gives advice in private messages, for free, at odd hours, to people who do not always turn up.  
**Goal:** Help the right people within limits she sets, and be paid when she wants to be.  
**Entry:** The "Mentor" capability in her menu.  
**Steps:** 7 · **Release(s):** R3 for the whole path. R4 adds programmes and group sessions.  
**Main alternative:** She joins a programme run by a university or company, or holds group office hours (MNT-F05, MNT-F06).  
**Failure/recovery:** The mentee does not appear. After the waiting time (config, 15 minutes) she marks the absence. The published rule decides payment, and the mentee can dispute it. If a mentee behaves badly she can end the session at once and report it from the room.  
**End state:** Completed sessions within her limits, honest feedback, correct payment.  
**Success evidence:** Share of bookings held; mentees who complete at least one agreed action; mentors active after 90 days; conduct reports per 1,000 sessions and time to first action.

```mermaid
flowchart TD
  A([UJ-09 start]) --> E["Entry: The 'Mentor' capability in her menu."]
  E --> S1["Step 1<br/>Person: States topics, formats, limits and price, including free<br/>System: Connects each topic to her evidence<br/>Feature(s): MNT-F01, SKL-F03"]
  S1 --> S2["Step 2<br/>Person: Passes identity and conduct checks<br/>System: Explains why and shows the code of conduct<br/>Feature(s): CRD-F05, MNT-F07"]
  S2 --> S3["Step 3<br/>Person: Sets free times<br/>System: Reads busy times from her calendar and keeps gaps and a weekly limit<br/>Feature(s): MNT-F03, PLT-F11"]
  S3 --> S4["Step 4<br/>Person: Receives a booking with a prepared question<br/>System: Lets her accept, suggest another time or decline without giving a private reason<br/>Feature(s): MNT-F03"]
  S4 --> S5["Step 5<br/>Person: Holds the session<br/>System: Opens the room, keeps time, offers shared notes; records only if both agree<br/>Feature(s): MNT-F04, PLT-F11"]
  S5 --> S6["Step 6<br/>Person: Agrees actions<br/>System: Sends the mentee's actions to the mentee's plan if the mentee wants it<br/>Feature(s): MNT-F04, CAR-F03"]
  S6 --> S7["Step 7<br/>Person: Reads feedback and is paid<br/>System: Shows feedback after both sides have answered or the time is over; releases the money<br/>Feature(s): MNT-F07, PAY-F06"]
  S7 --> Z["End state: Completed sessions within her limits, honest feedback, correct payment."]
  Z --> DONE([Journey outcome])
  E -.->|main alternative| ALT["She joins a programme run by a university or company, or holds group office hours (MNT-F05, MNT-F06)."]
  E -.->|may occur during the journey| FAIL["Failure and recovery: The mentee does not appear. After the waiting time (config, 15 minutes) she marks the absence. The published rule decides payment, and the mentee can dispute it. If a mentee behaves badly she can end the session at once and report it from the room."]
```

### Feature-to-screen mapping

| Step | Feature | Screens that list the feature |
|---|---|---|
| 1 | MNT-F01 | MNT-S01, MNT-S02, MNT-S10, MNT-S17 |
| 1 | SKL-F03 | SKL-S02 |
| 2 | CRD-F05 | CRD-S11, CRD-S14 |
| 2 | MNT-F07 | MNT-S04, MNT-S07, MNT-S10, MNT-S11, MNT-S17 |
| 3 | MNT-F03 | MNT-S02, MNT-S05, MNT-S06, MNT-S07 |
| 3 | PLT-F11 | PLT-S15, PLT-S19, PLT-S20, PLT-S21 |
| 4 | MNT-F03 | MNT-S02, MNT-S05, MNT-S06, MNT-S07 |
| 5 | MNT-F04 | MNT-S07, MNT-S08, MNT-S09 |
| 5 | PLT-F11 | PLT-S15, PLT-S19, PLT-S20, PLT-S21 |
| 6 | MNT-F04 | MNT-S07, MNT-S08, MNT-S09 |
| 6 | CAR-F03 | CAR-S04 |
| 7 | MNT-F07 | MNT-S04, MNT-S07, MNT-S10, MNT-S11, MNT-S17 |
| 7 | PAY-F06 | PAY-S10, PAY-S11, PAY-S17 |

## UJ-10 — Mentee gets help

**Person/situation:** Karan, 23, failed two interviews and does not know why. Nobody in his family works in this field. He is nervous about asking a stranger.  
**Goal:** Clear, personal advice that he can act on this week.  
**Entry:** A suggestion in his plan: "Practise an interview with someone who hires for this role."  
**Steps:** 8 · **Release(s):** R3.  
**Main alternative:** He cannot pay. He uses free mentors, peer mock interviews (ASM-F11) or a community question (COM-F03).  
**Failure/recovery:** The mentor cancels two hours before. He gets a full refund without asking, an apology in plain words, and three other mentors with a free time in the same week.  
**End state:** Actions in the plan and at least one done.  
**Success evidence:** Time from need to booked session; completed actions; next interview outcome if reported; refunds paid without a support request.

```mermaid
flowchart TD
  A([UJ-10 start]) --> E["Entry: A suggestion in his plan: 'Practise an interview with someone who hires for this role.'"]
  E --> S1["Step 1<br/>Person: Opens the suggestion<br/>System: Explains why it is made and shows free and paid options together<br/>Feature(s): MNT-F02, PLT-F04"]
  S1 --> S2["Step 2<br/>Person: Filters by role, language, price and time<br/>System: Shows evidence, limits and next free time for each mentor<br/>Feature(s): MNT-F02"]
  S2 --> S3["Step 3<br/>Person: Writes one question<br/>System: Offers prompts such as 'What did you try?'<br/>Feature(s): MNT-F03"]
  S3 --> S4["Step 4<br/>Person: Books and pays<br/>System: Shows full price, cancellation rule and local time before payment<br/>Feature(s): MNT-F03, PAY-F02"]
  S4 --> S5["Step 5<br/>Person: Shares his résumé and a mock interview result<br/>System: Lets him pick each item and end access after the session<br/>Feature(s): MNT-F04, PRO-F05, ASM-F11"]
  S5 --> S6["Step 6<br/>Person: Attends<br/>System: Tests sound first; works by voice only on a weak connection<br/>Feature(s): PLT-F11, PLT-F08"]
  S6 --> S7["Step 7<br/>Person: Gets three actions<br/>System: Puts them in his plan with dates he chooses<br/>Feature(s): MNT-F04, CAR-F03"]
  S7 --> S8["Step 8<br/>Person: Gives feedback<br/>System: Asks about usefulness and conduct separately, conduct in private<br/>Feature(s): MNT-F07"]
  S8 --> Z["End state: Actions in the plan and at least one done."]
  Z --> DONE([Journey outcome])
  E -.->|main alternative| ALT["He cannot pay. He uses free mentors, peer mock interviews (ASM-F11) or a community question (COM-F03)."]
  E -.->|may occur during the journey| FAIL["Failure and recovery: The mentor cancels two hours before. He gets a full refund without asking, an apology in plain words, and three other mentors with a free time in the same week."]
```

### Feature-to-screen mapping

| Step | Feature | Screens that list the feature |
|---|---|---|
| 1 | MNT-F02 | MNT-S03, MNT-S04 |
| 1 | PLT-F04 | PLT-S03, PLT-S06 |
| 2 | MNT-F02 | MNT-S03, MNT-S04 |
| 3 | MNT-F03 | MNT-S02, MNT-S05, MNT-S06, MNT-S07 |
| 4 | MNT-F03 | MNT-S02, MNT-S05, MNT-S06, MNT-S07 |
| 4 | PAY-F02 | PAY-S02, PAY-S03, PAY-S04 |
| 5 | MNT-F04 | MNT-S07, MNT-S08, MNT-S09 |
| 5 | PRO-F05 | PRO-S08, PRO-S09 |
| 5 | ASM-F11 | ASM-S17, ASM-S18 |
| 6 | PLT-F11 | PLT-S15, PLT-S19, PLT-S20, PLT-S21 |
| 6 | PLT-F08 | PLT-S13, PLT-S22 |
| 7 | MNT-F04 | MNT-S07, MNT-S08, MNT-S09 |
| 7 | CAR-F03 | CAR-S04 |
| 8 | MNT-F07 | MNT-S04, MNT-S07, MNT-S10, MNT-S11, MNT-S17 |

## UJ-11 — Freelancer

**Person/situation:** Dev builds web shops. Twice, clients changed the scope and paid late.  
**Goal:** Good work, clear scope, certain payment.  
**Entry:** The freelancer capability, with his portfolio already on the platform.  
**Steps:** 9 · **Release(s):** R5.  
**Main alternative:** The client is a company that buys with a purchase order; billing uses organization terms (PAY-F05).  
**Failure/recovery:** The client rejects the work without a reason. The system asks for a reason tied to the agreed criteria. If they do not agree, either side opens a dispute (FRL-F06): the money stays secured, both give evidence, and a named staff member decides by the published rule.  
**End state:** Completed contract, money received, client-confirmed evidence.  
**Success evidence:** Contracts completed without dispute; days from acceptance to payout; changes agreed in writing; repeat clients.

```mermaid
flowchart TD
  A([UJ-11 start]) --> E["Entry: The freelancer capability, with his portfolio already on the platform."]
  E --> S1["Step 1<br/>Person: Creates two packages with scope, price and what is not included<br/>System: Reuses projects and evidence<br/>Feature(s): FRL-F01, PRJ-F02, SKL-F03"]
  S1 --> S2["Step 2<br/>Person: Finds a brief and asks a question<br/>System: Shows the client's verification, history and whether payment is set up<br/>Feature(s): FRL-F02, MSG-F03"]
  S2 --> S3["Step 3<br/>Person: Sends a proposal<br/>System: Gives a structure: understanding, milestones, price, dates<br/>Feature(s): FRL-F03"]
  S3 --> S4["Step 4<br/>Person: Agrees the contract<br/>System: Shows both sides the same summary; both accept<br/>Feature(s): FRL-F04"]
  S4 --> S5["Step 5<br/>Person: Waits for the money to be secured<br/>System: Says clearly 'Payment secured. You can start'<br/>Feature(s): FRL-F05, PAY-F07"]
  S5 --> S6["Step 6<br/>Person: Delivers a milestone<br/>System: Starts the review time (config) and reminds the client<br/>Feature(s): FRL-F04"]
  S6 --> S7["Step 7<br/>Person: Handles a change request<br/>System: Turns it into a change with price and date that both accept<br/>Feature(s): FRL-F04"]
  S7 --> S8["Step 8<br/>Person: Is accepted and paid<br/>System: Releases the money, issues the tax document, records evidence if the client agrees<br/>Feature(s): FRL-F05, PAY-F09, SKL-F03"]
  S8 --> S9["Step 9<br/>Person: Exchanges reviews<br/>System: Reveals both together<br/>Feature(s): FRL-F07"]
  S9 --> Z["End state: Completed contract, money received, client-confirmed evidence."]
  Z --> DONE([Journey outcome])
  E -.->|main alternative| ALT["The client is a company that buys with a purchase order; billing uses organization terms (PAY-F05)."]
  E -.->|may occur during the journey| FAIL["Failure and recovery: The client rejects the work without a reason. The system asks for a reason tied to the agreed criteria. If they do not agree, either side opens a dispute (FRL-F06): the money stays secured, both give evidence, and a named staff member decides by the published rule."]
```

### Feature-to-screen mapping

| Step | Feature | Screens that list the feature |
|---|---|---|
| 1 | FRL-F01 | FRL-S01, FRL-S02, FRL-S03, FRL-S17 |
| 1 | PRJ-F02 | PRJ-S01, PRJ-S04, PRJ-S05 |
| 1 | SKL-F03 | SKL-S02 |
| 2 | FRL-F02 | FRL-S04, FRL-S05, FRL-S06, FRL-S19 |
| 2 | MSG-F03 | MSG-S01, MSG-S02, MSG-S06 |
| 3 | FRL-F03 | FRL-S06, FRL-S07, FRL-S08, FRL-S17 |
| 4 | FRL-F04 | FRL-S09, FRL-S10, FRL-S11, FRL-S12, FRL-S16, FRL-S19 |
| 5 | FRL-F05 | FRL-S10, FRL-S12, FRL-S13, FRL-S17 |
| 5 | PAY-F07 | PAY-S13, PAY-S16 |
| 6 | FRL-F04 | FRL-S09, FRL-S10, FRL-S11, FRL-S12, FRL-S16, FRL-S19 |
| 7 | FRL-F04 | FRL-S09, FRL-S10, FRL-S11, FRL-S12, FRL-S16, FRL-S19 |
| 8 | FRL-F05 | FRL-S10, FRL-S12, FRL-S13, FRL-S17 |
| 8 | PAY-F09 | PAY-S04, PAY-S08, PAY-S09, PAY-S19 |
| 8 | SKL-F03 | SKL-S02 |
| 9 | FRL-F07 | FRL-S02, FRL-S16 |

## UJ-12 — Consultant or expert

**Person/situation:** Mrs. Banerjee retired from quality management and advises small factories. Her clients come from word of mouth.  
**Goal:** Be known for a narrow field, and be paid for short advice and longer projects.  
**Entry:** A question in a professional community that she can answer well.  
**Steps:** 6 · **Release(s):** R3: steps 1 to 3, 6. R5: steps 4, 5.  
**Main alternative:** A company invites her to teach its staff (ORG-F08) or to judge a competition (EVT-F05).  
**Failure/recovery:** Advice in a public answer is wrong or unsafe. Other members can mark it as disputed with a source; she can correct it with a visible edit note.  
**End state:** Regular, paid work in one field with public proof.  
**Success evidence:** Accepted answers; sessions that lead to a contract; repeat clients; corrections made openly.

```mermaid
flowchart TD
  A([UJ-12 start]) --> E["Entry: A question in a professional community that she can answer well."]
  E --> S1["Step 1<br/>Person: Answers questions<br/>System: Shows her verified background beside the answer, if she allows it<br/>Feature(s): COM-F03, CRD-F04"]
  S1 --> S2["Step 2<br/>Person: Publishes an article and speaks at a webinar<br/>System: Links both to her topic and profile<br/>Feature(s): SOC-F06, EVT-F04"]
  S2 --> S3["Step 3<br/>Person: Offers paid advice sessions<br/>System: Uses the mentor offering 'expert advice'<br/>Feature(s): MNT-F01, MNT-F03"]
  S3 --> S4["Step 4<br/>Person: Turns a session into a project<br/>System: Creates a proposal from the session's agreed actions<br/>Feature(s): FRL-F01, FRL-F03, FRL-F04"]
  S4 --> S5["Step 5<br/>Person: Delivers and invoices<br/>System: Manages milestones, payment and tax documents<br/>Feature(s): FRL-F05, PAY-F09"]
  S5 --> S6["Step 6<br/>Person: Collects references<br/>System: Asks for a written recommendation with a stated relationship<br/>Feature(s): PRO-F08, FRL-F07"]
  S6 --> Z["End state: Regular, paid work in one field with public proof."]
  Z --> DONE([Journey outcome])
  E -.->|main alternative| ALT["A company invites her to teach its staff (ORG-F08) or to judge a competition (EVT-F05)."]
  E -.->|may occur during the journey| FAIL["Failure and recovery: Advice in a public answer is wrong or unsafe. Other members can mark it as disputed with a source; she can correct it with a visible edit note."]
```

### Feature-to-screen mapping

| Step | Feature | Screens that list the feature |
|---|---|---|
| 1 | COM-F03 | COM-S04, COM-S05, COM-S06 |
| 1 | CRD-F04 | CRD-S01, CRD-S08, CRD-S09, CRD-S10, CRD-S14 |
| 2 | SOC-F06 | SOC-S07, SOC-S08 |
| 2 | EVT-F04 | EVT-S08 |
| 3 | MNT-F01 | MNT-S01, MNT-S02, MNT-S10, MNT-S17 |
| 3 | MNT-F03 | MNT-S02, MNT-S05, MNT-S06, MNT-S07 |
| 4 | FRL-F01 | FRL-S01, FRL-S02, FRL-S03, FRL-S17 |
| 4 | FRL-F03 | FRL-S06, FRL-S07, FRL-S08, FRL-S17 |
| 4 | FRL-F04 | FRL-S09, FRL-S10, FRL-S11, FRL-S12, FRL-S16, FRL-S19 |
| 5 | FRL-F05 | FRL-S10, FRL-S12, FRL-S13, FRL-S17 |
| 5 | PAY-F09 | PAY-S04, PAY-S08, PAY-S09, PAY-S19 |
| 6 | PRO-F08 | PRO-S13, PRO-S14 |
| 6 | FRL-F07 | FRL-S02, FRL-S16 |

## UJ-13 — Founder

**Person/situation:** Tanvi, 24, has an idea for repairing farm equipment through local workshops. She has sales skills and no technical partner.  
**Goal:** Learn quickly whether the idea works and find a co-founder she can trust.  
**Entry:** An incubator's event page.  
**Steps:** 8 · **Release(s):** R5.  
**Main alternative:** The test shows that the idea does not work. She closes the venture with a short record. Skills and confirmed work stay in her profile.  
**Failure/recovery:** The co-founder leaves. Access ends at once, contributions stay credited, and the workspace shows what was agreed in writing. The platform gives no legal advice and says so.  
**End state:** A tested idea with a team, or an early, cheap and well-recorded stop.  
**Success evidence:** Ventures with at least one assumption tested; trials that lead to a team; time to the first hire; closed ventures with a recorded reason.

```mermaid
flowchart TD
  A([UJ-13 start]) --> E["Entry: An incubator's event page."]
  E --> S1["Step 1<br/>Person: Creates a private venture<br/>System: Asks for the problem, who has it, and the riskiest assumption<br/>Feature(s): VEN-F01"]
  S1 --> S2["Step 2<br/>Person: Plans small tests<br/>System: Records result and decision for each<br/>Feature(s): VEN-F01"]
  S2 --> S3["Step 3<br/>Person: States what she offers and seeks in a co-founder<br/>System: Asks about time, money, place and working style; explains each suggestion<br/>Feature(s): VEN-F02"]
  S3 --> S4["Step 4<br/>Person: Talks to three people<br/>System: Opens threads; shares venture details in steps that she controls<br/>Feature(s): MSG-F02, VEN-F02"]
  S4 --> S5["Step 5<br/>Person: Starts a 30-day trial project with one person<br/>System: Uses a shared project with roles and milestones<br/>Feature(s): PRJ-F05, VEN-F01"]
  S5 --> S6["Step 6<br/>Person: Applies to an incubator<br/>System: Reuses venture facts in the application<br/>Feature(s): VEN-F03, MNT-F05"]
  S6 --> S7["Step 7<br/>Person: Hires her first employee<br/>System: Creates a verified organization and a first job<br/>Feature(s): ORG-F01, ORG-F05, JOB-F01"]
  S7 --> S8["Step 8<br/>Person: Shows progress to supporters<br/>System: Shares a page with chosen people; no investment is offered or taken<br/>Feature(s): VEN-F04"]
  S8 --> Z["End state: A tested idea with a team, or an early, cheap and well-recorded stop."]
  Z --> DONE([Journey outcome])
  E -.->|main alternative| ALT["The test shows that the idea does not work. She closes the venture with a short record. Skills and confirmed work stay in her profile."]
  E -.->|may occur during the journey| FAIL["Failure and recovery: The co-founder leaves. Access ends at once, contributions stay credited, and the workspace shows what was agreed in writing. The platform gives no legal advice and says so."]
```

### Feature-to-screen mapping

| Step | Feature | Screens that list the feature |
|---|---|---|
| 1 | VEN-F01 | VEN-S01, VEN-S02, VEN-S03, VEN-S04 |
| 2 | VEN-F01 | VEN-S01, VEN-S02, VEN-S03, VEN-S04 |
| 3 | VEN-F02 | VEN-S05, VEN-S06 |
| 4 | MSG-F02 | MSG-S03, MSG-S04, MSG-S05 |
| 4 | VEN-F02 | VEN-S05, VEN-S06 |
| 5 | PRJ-F05 | PRJ-S08 |
| 5 | VEN-F01 | VEN-S01, VEN-S02, VEN-S03, VEN-S04 |
| 6 | VEN-F03 | VEN-S01, VEN-S07, VEN-S08 |
| 6 | MNT-F05 | MNT-S08, MNT-S12, MNT-S13, MNT-S14 |
| 7 | ORG-F01 | ORG-S01, ORG-S02 |
| 7 | ORG-F05 | ORG-S08, ORG-S09 |
| 7 | JOB-F01 | JOB-S12, JOB-S13, JOB-S14, JOB-S17 |
| 8 | VEN-F04 | VEN-S09, VEN-S10 |

## UJ-14 — Startup or small business hires

**Person/situation:** Mr. Shah runs a firm of 14 people. He hires twice a year and has no recruiter. The last time he received 300 applications by email.  
**Goal:** A good person within a month, with a few hours of work a week.  
**Entry:** "Post a job" on the public page.  
**Steps:** 9 · **Release(s):** R1: all steps except the test. R2: tests, candidate search, promotion.  
**Main alternative:** Too few people apply. He sees which requirement excludes most people, can search people who chose to be found (REC-F09, R2), or pays for a clearly marked promotion (JOB-F10, R2).  
**Failure/recovery:** Verification fails because a document does not match. He gets the exact reason, a way to correct it and a person to ask. If he forgets to answer candidates, reminders grow more visible to him, and candidates see that the date has passed.  
**End state:** One accepted offer; every other applicant answered; job closed.  
**Success evidence:** Time from first visit to published job; days to accepted offer; share of applicants with a final answer; employers who return for a second job.

```mermaid
flowchart TD
  A([UJ-14 start]) --> E["Entry: 'Post a job' on the public page."]
  E --> S1["Step 1<br/>Person: Writes the job<br/>System: Offers a structure and skill suggestions; saves a draft before any check<br/>Feature(s): ORG-F01, JOB-F01, SKL-F06"]
  S1 --> S2["Step 2<br/>Person: Adds pay<br/>System: Explains why it is required and what happens if he gives a reason instead<br/>Feature(s): JOB-F01"]
  S2 --> S3["Step 3<br/>Person: Proves that the firm is real<br/>System: Asks for the least documents; says how long it takes; keeps the draft<br/>Feature(s): ORG-F05"]
  S3 --> S4["Step 4<br/>Person: Publishes<br/>System: Shows the post as candidates see it, and a link to share<br/>Feature(s): JOB-F01, ORG-F06"]
  S4 --> S5["Step 5<br/>Person: Reads applications<br/>System: Shows answers and evidence for each requirement; order is by date unless he picks another, and the reason is visible<br/>Feature(s): REC-F02, REC-F03, SKL-F03"]
  S5 --> S6["Step 6<br/>Person: Invites five, sends a short test to two<br/>System: Offers times; keeps the test proportionate<br/>Feature(s): REC-F05, REC-F04"]
  S6 --> S7["Step 7<br/>Person: Interviews with a colleague<br/>System: Both write a scorecard before seeing the other's<br/>Feature(s): REC-F06"]
  S7 --> S8["Step 8<br/>Person: Makes an offer<br/>System: Prepares a clear offer; he sends it in his own name<br/>Feature(s): REC-F07"]
  S8 --> S9["Step 9<br/>Person: Answers everyone else<br/>System: Suggests a respectful message for each group; he confirms<br/>Feature(s): REC-F08"]
  S9 --> Z["End state: One accepted offer; every other applicant answered; job closed."]
  Z --> DONE([Journey outcome])
  E -.->|main alternative| ALT["Too few people apply. He sees which requirement excludes most people, can search people who chose to be found (REC-F09, R2), or pays for a clearly marked promotion (JOB-F10, R2)."]
  E -.->|may occur during the journey| FAIL["Failure and recovery: Verification fails because a document does not match. He gets the exact reason, a way to correct it and a person to ask. If he forgets to answer candidates, reminders grow more visible to him, and candidates see that the date has passed."]
```

### Feature-to-screen mapping

| Step | Feature | Screens that list the feature |
|---|---|---|
| 1 | ORG-F01 | ORG-S01, ORG-S02 |
| 1 | JOB-F01 | JOB-S12, JOB-S13, JOB-S14, JOB-S17 |
| 1 | SKL-F06 | SKL-S04, SKL-S06 |
| 2 | JOB-F01 | JOB-S12, JOB-S13, JOB-S14, JOB-S17 |
| 3 | ORG-F05 | ORG-S08, ORG-S09 |
| 4 | JOB-F01 | JOB-S12, JOB-S13, JOB-S14, JOB-S17 |
| 4 | ORG-F06 | ORG-S10, ORG-S11 |
| 5 | REC-F02 | REC-S01, REC-S03, REC-S04, REC-S20 |
| 5 | REC-F03 | JOB-S13, REC-S03, REC-S04, REC-S05 |
| 5 | SKL-F03 | SKL-S02 |
| 6 | REC-F05 | JOB-S06, REC-S07, REC-S08, REC-S09 |
| 6 | REC-F04 | REC-S04, REC-S06 |
| 7 | REC-F06 | REC-S09, REC-S10 |
| 8 | REC-F07 | REC-S11, REC-S12 |
| 9 | REC-F08 | REC-S01, REC-S04, REC-S13, REC-S17 |

## UJ-15 — Enterprise hires

**Person/situation:** Ms. Fernandes leads recruiting for 6,000 employees in five countries. She answers to finance for headcount, to managers for speed and to legal for fairness.  
**Goal:** Fill approved positions quickly, with decisions that can be explained later.  
**Entry:** A procurement decision and a set-up project.  
**Steps:** 10 · **Release(s):** R4. A single team can start with UJ-14 in R1.  
**Main alternative:** A country has different rules. The unit uses its own policy version, questions and retention.  
**Failure/recovery:** The HR system refuses the hand-over. The hire stays "waiting for hand-over" with the reason; the retry cannot create a second employee.  
**End state:** Position filled, record complete, access correct.  
**Success evidence:** Days from approval to accepted offer; share of decisions with complete scorecards; selection rates by group where lawful and above the group limit; failed hand-overs.

```mermaid
flowchart TD
  A([UJ-15 start]) --> E["Entry: A procurement decision and a set-up project."]
  E --> S1["Step 1<br/>Person: Connects company sign-in and people<br/>System: Creates, changes and removes users from the company directory<br/>Feature(s): IDN-F10, ORG-F02, ORG-F03"]
  S1 --> S2["Step 2<br/>Person: Sets units, roles and policies<br/>System: Applies retention, pay-range and approval rules by unit<br/>Feature(s): ORG-F03, ORG-F04, IDN-F06"]
  S2 --> S3["Step 3<br/>Person: A manager asks for a position<br/>System: Routes the request to the right approvers<br/>Feature(s): REC-F01"]
  S3 --> S4["Step 4<br/>Person: Recruiter uses a template<br/>System: Fills stages, questions and scorecards for the job family<br/>Feature(s): REC-F11, JOB-F01, JOB-F12"]
  S4 --> S5["Step 5<br/>Person: Offers it internally first<br/>System: Publishes to employees for the policy period<br/>Feature(s): ORG-F10"]
  S5 --> S6["Step 6<br/>Person: Finds and assesses people<br/>System: Combines applications, pools and referrals with stated source<br/>Feature(s): REC-F09, REC-F10, JOB-F11, REC-F04"]
  S6 --> S7["Step 7<br/>Person: A panel interviews<br/>System: Collects independent scorecards; the live room keeps notes<br/>Feature(s): REC-F05, REC-F06, ASM-F12"]
  S7 --> S8["Step 8<br/>Person: Manager decides, approver confirms the offer<br/>System: Records who decided, on what evidence, and when<br/>Feature(s): REC-F06, REC-F07"]
  S8 --> S9["Step 9<br/>Person: Hands over the hire<br/>System: Sends one record to the HR system<br/>Feature(s): REC-F14"]
  S9 --> S10["Step 10<br/>Person: Reviews the process<br/>System: Shows speed, source and fairness measures with group limits<br/>Feature(s): REC-F12, ORG-F11"]
  S10 --> Z["End state: Position filled, record complete, access correct."]
  Z --> DONE([Journey outcome])
  E -.->|main alternative| ALT["A country has different rules. The unit uses its own policy version, questions and retention."]
  E -.->|may occur during the journey| FAIL["Failure and recovery: The HR system refuses the hand-over. The hire stays 'waiting for hand-over' with the reason; the retry cannot create a second employee."]
```

### Feature-to-screen mapping

| Step | Feature | Screens that list the feature |
|---|---|---|
| 1 | IDN-F10 | IDN-S21, IDN-S22, IDN-S23 |
| 1 | ORG-F02 | ORG-S03, ORG-S04, ORG-S05 |
| 1 | ORG-F03 | ORG-S06 |
| 2 | ORG-F03 | ORG-S06 |
| 2 | ORG-F04 | ORG-S07 |
| 2 | IDN-F06 | IDN-S10, IDN-S11, IDN-S12, IDN-S13 |
| 3 | REC-F01 | REC-S02 |
| 4 | REC-F11 | REC-S17 |
| 4 | JOB-F01 | JOB-S12, JOB-S13, JOB-S14, JOB-S17 |
| 4 | JOB-F12 | JOB-S14, JOB-S16 |
| 5 | ORG-F10 | ORG-S21, ORG-S22 |
| 6 | REC-F09 | REC-S14, REC-S16 |
| 6 | REC-F10 | REC-S15, REC-S16 |
| 6 | JOB-F11 | JOB-S02, JOB-S11 |
| 6 | REC-F04 | REC-S04, REC-S06 |
| 7 | REC-F05 | JOB-S06, REC-S07, REC-S08, REC-S09 |
| 7 | REC-F06 | REC-S09, REC-S10 |
| 7 | ASM-F12 | ASM-S19 |
| 8 | REC-F06 | REC-S09, REC-S10 |
| 8 | REC-F07 | REC-S11, REC-S12 |
| 9 | REC-F14 | REC-S21 |
| 10 | REC-F12 | JOB-S06, REC-S18 |
| 10 | ORG-F11 | ORG-S23 |

## UJ-16 — Agency recruits for clients

**Person/situation:** Pooja works at a recruitment agency with nine clients. Two clients once claimed the same candidate, and a candidate was sent without being asked.  
**Goal:** Place people quickly, with clear agreement from clients and candidates.  
**Entry:** The agency's organization context.  
**Steps:** 7 · **Release(s):** R4.  
**Main alternative:** The client uses another recruiting system. The agency works in its own workspace and shares a link with the client's reviewer.  
**Failure/recovery:** The client ends the agreement. Access ends on the agreed date; candidates are told who still holds their data; the agency keeps only what its own legal basis allows.  
**End state:** Placement made with written consent and undisputed ownership.  
**Success evidence:** Submissions with recorded consent, which must be all; ownership conflicts; time to submission; placements per role.

```mermaid
flowchart TD
  A([UJ-16 start]) --> E["Entry: The agency's organization context."]
  E --> S1["Step 1<br/>Person: Opens a client workspace after the client agrees<br/>System: Limits what the agency may do and until when<br/>Feature(s): REC-F13, IDN-F06, ORG-F03"]
  S1 --> S2["Step 2<br/>Person: Takes a role<br/>System: Works in the client's job or posts for the client, always naming that an agency is acting<br/>Feature(s): JOB-F01, REC-F13"]
  S2 --> S3["Step 3<br/>Person: Finds suitable people<br/>System: Shows only people who agreed to be found by agencies<br/>Feature(s): REC-F09, PRO-F07"]
  S3 --> S4["Step 4<br/>Person: Asks the person before sending<br/>System: Records consent for this client and this role, with an end date<br/>Feature(s): REC-F13, IDN-F07, MSG-F02"]
  S4 --> S5["Step 5<br/>Person: Submits<br/>System: Checks for an earlier submission and applies the ownership rule<br/>Feature(s): REC-F13"]
  S5 --> S6["Step 6<br/>Person: Follows and informs<br/>System: Keeps candidate and client status in step<br/>Feature(s): REC-F02, REC-F08, JOB-F06"]
  S6 --> S7["Step 7<br/>Person: Closes the placement<br/>System: Records the outcome for the agency's own reports and invoice<br/>Feature(s): REC-F12, REC-F13"]
  S7 --> Z["End state: Placement made with written consent and undisputed ownership."]
  Z --> DONE([Journey outcome])
  E -.->|main alternative| ALT["The client uses another recruiting system. The agency works in its own workspace and shares a link with the client's reviewer."]
  E -.->|may occur during the journey| FAIL["Failure and recovery: The client ends the agreement. Access ends on the agreed date; candidates are told who still holds their data; the agency keeps only what its own legal basis allows."]
```

### Feature-to-screen mapping

| Step | Feature | Screens that list the feature |
|---|---|---|
| 1 | REC-F13 | REC-S19, REC-S20 |
| 1 | IDN-F06 | IDN-S10, IDN-S11, IDN-S12, IDN-S13 |
| 1 | ORG-F03 | ORG-S06 |
| 2 | JOB-F01 | JOB-S12, JOB-S13, JOB-S14, JOB-S17 |
| 2 | REC-F13 | REC-S19, REC-S20 |
| 3 | REC-F09 | REC-S14, REC-S16 |
| 3 | PRO-F07 | PRO-S12 |
| 4 | REC-F13 | REC-S19, REC-S20 |
| 4 | IDN-F07 | IDN-S14 |
| 4 | MSG-F02 | MSG-S03, MSG-S04, MSG-S05 |
| 5 | REC-F13 | REC-S19, REC-S20 |
| 6 | REC-F02 | REC-S01, REC-S03, REC-S04, REC-S20 |
| 6 | REC-F08 | REC-S01, REC-S04, REC-S13, REC-S17 |
| 6 | JOB-F06 | JOB-S05, JOB-S06 |
| 7 | REC-F12 | JOB-S06, REC-S18 |
| 7 | REC-F13 | REC-S19, REC-S20 |

## UJ-17 — Institution runs placement

**Person/situation:** Prof. Reddy runs placement for 1,200 students with one assistant, several spreadsheets and a phone that rings all day.  
**Goal:** A fair season with accurate figures and fewer urgent calls.  
**Entry:** The institution's organization context, before the season.  
**Steps:** 9 · **Release(s):** R3: whole path with basic employer contacts; programme mentoring in step 8 and full employer relations in R4.  
**Main alternative:** Internships are part of the degree. He uses agreements, check-ins and evaluations (CAM-F02, CAM-F03).  
**Failure/recovery:** An employer cancels on the morning of the drive. One action informs all registered students, releases rooms and slots, and restores eligibility used by the drive.  
**End state:** Season closed, offers confirmed, report published, employers ready to return.  
**Success evidence:** Eligible students taking part; hours of staff work per drive, asked in a survey; errors found in the published report; employers returning next year.

```mermaid
flowchart TD
  A([UJ-17 start]) --> E["Entry: The institution's organization context, before the season."]
  E --> S1["Step 1<br/>Person: Imports programmes, batches and students<br/>System: Shows each faulty row with its reason; imports the correct rows; can undo the import<br/>Feature(s): ORG-F07, ORG-F02"]
  S1 --> S2["Step 2<br/>Person: Writes the placement rules<br/>System: Turns eligibility and one-offer rules into settings with an example of their effect<br/>Feature(s): CAM-F05"]
  S2 --> S3["Step 3<br/>Person: Invites employers<br/>System: Keeps contacts, history and visit dates<br/>Feature(s): CAM-F07, MSG-F03"]
  S3 --> S4["Step 4<br/>Person: Creates a drive with an employer<br/>System: Uses the employer's own hiring steps; both see the same rounds<br/>Feature(s): CAM-F05, REC-F02"]
  S4 --> S5["Step 5<br/>Person: Opens registration<br/>System: Shows eligible students, those not eligible and why<br/>Feature(s): CAM-F05, CAM-F06"]
  S5 --> S6["Step 6<br/>Person: Runs the day<br/>System: Shows rooms, slots, absences and late changes on one screen<br/>Feature(s): CAM-F05, REC-F05, PLT-F01"]
  S6 --> S7["Step 7<br/>Person: Records results and offers<br/>System: Applies the one-offer rule with a preview<br/>Feature(s): CAM-F05, REC-F07"]
  S7 --> S8["Step 8<br/>Person: Finds students without an offer<br/>System: Suggests help for a group: practice, courses, mentors<br/>Feature(s): LRN-F16, MNT-F05, CAR-F02"]
  S8 --> S9["Step 9<br/>Person: Publishes the report<br/>System: Uses stated definitions and hides groups under 10<br/>Feature(s): CAM-F08"]
  S9 --> Z["End state: Season closed, offers confirmed, report published, employers ready to return."]
  Z --> DONE([Journey outcome])
  E -.->|main alternative| ALT["Internships are part of the degree. He uses agreements, check-ins and evaluations (CAM-F02, CAM-F03)."]
  E -.->|may occur during the journey| FAIL["Failure and recovery: An employer cancels on the morning of the drive. One action informs all registered students, releases rooms and slots, and restores eligibility used by the drive."]
```

### Feature-to-screen mapping

| Step | Feature | Screens that list the feature |
|---|---|---|
| 1 | ORG-F07 | ORG-S12, ORG-S13, ORG-S14, ORG-S15 |
| 1 | ORG-F02 | ORG-S03, ORG-S04, ORG-S05 |
| 2 | CAM-F05 | CAM-S11, CAM-S12, CAM-S13, CAM-S14, CAM-S16, CAM-S17, CAM-S18, CAM-S27 |
| 3 | CAM-F07 | CAM-S19, CAM-S20, CAM-S27 |
| 3 | MSG-F03 | MSG-S01, MSG-S02, MSG-S06 |
| 4 | CAM-F05 | CAM-S11, CAM-S12, CAM-S13, CAM-S14, CAM-S16, CAM-S17, CAM-S18, CAM-S27 |
| 4 | REC-F02 | REC-S01, REC-S03, REC-S04, REC-S20 |
| 5 | CAM-F05 | CAM-S11, CAM-S12, CAM-S13, CAM-S14, CAM-S16, CAM-S17, CAM-S18, CAM-S27 |
| 5 | CAM-F06 | CAM-S15, CAM-S16, CAM-S17, CAM-S18 |
| 6 | CAM-F05 | CAM-S11, CAM-S12, CAM-S13, CAM-S14, CAM-S16, CAM-S17, CAM-S18, CAM-S27 |
| 6 | REC-F05 | JOB-S06, REC-S07, REC-S08, REC-S09 |
| 6 | PLT-F01 | PLT-S01, PLT-S02, PLT-S26, PLT-S27, PLT-S29 |
| 7 | CAM-F05 | CAM-S11, CAM-S12, CAM-S13, CAM-S14, CAM-S16, CAM-S17, CAM-S18, CAM-S27 |
| 7 | REC-F07 | REC-S11, REC-S12 |
| 8 | LRN-F16 | LRN-S05, LRN-S27, LRN-S31, LRN-S32 |
| 8 | MNT-F05 | MNT-S08, MNT-S12, MNT-S13, MNT-S14 |
| 8 | CAR-F02 | CAR-S03 |
| 9 | CAM-F08 | CAM-S11, CAM-S21 |

## UJ-18 — Training provider sells programmes

**Person/situation:** A training firm with six trainers offers a 12-week course in accounts work. Its certificates are easy to copy, and companies ask for proof of results.  
**Goal:** Full groups, certificates that can be checked, and corporate buyers.  
**Entry:** An organization context of type training provider.  
**Steps:** 10 · **Release(s):** R2: steps 1 to 5, 8, 10. R3: steps 6, 7 with groups. R4: step 9.  
**Main alternative:** A sponsor pays for places with stated criteria (LRN-F20, PAY-F03).  
**Failure/recovery:** A certificate was issued to the wrong person. The firm revokes it with a reason; the check page shows "revoked"; the holder is informed and can dispute it.  
**End state:** Completed group, checkable certificates, repeat buyers.  
**Success evidence:** Completion rate; credential checks by employers; refunds; corporate renewals.

```mermaid
flowchart TD
  A([UJ-18 start]) --> E["Entry: An organization context of type training provider."]
  E --> S1["Step 1<br/>Person: Creates and verifies the organization<br/>System: Checks that it is real and may issue credentials<br/>Feature(s): ORG-F01, ORG-F05"]
  S1 --> S2["Step 2<br/>Person: Adds trainers and authors<br/>System: Gives each the smallest suitable role<br/>Feature(s): ORG-F02, IDN-F06"]
  S2 --> S3["Step 3<br/>Person: Builds a path from courses, tests and a final project<br/>System: Links outcomes to skills and to the credential<br/>Feature(s): LRN-F07, LRN-F11, ASM-F05"]
  S3 --> S4["Step 4<br/>Person: Defines the certificate<br/>System: Shows the evidence level that the assessment method gives, and why<br/>Feature(s): CRD-F02, SKL-F03"]
  S4 --> S5["Step 5<br/>Person: Passes the review and publishes<br/>System: Publishes outcomes, price, refund rule, and completion figures only when large enough<br/>Feature(s): LRN-F12, LRN-F02, PAY-F01"]
  S5 --> S6["Step 6<br/>Person: Opens a dated group<br/>System: Manages schedule, live classes and attendance<br/>Feature(s): LRN-F08, LRN-F09"]
  S6 --> S7["Step 7<br/>Person: Helps people at risk<br/>System: Points out inactivity early to the trainer<br/>Feature(s): LRN-F16"]
  S7 --> S8["Step 8<br/>Person: Issues certificates<br/>System: Signs, sends and allows correction<br/>Feature(s): LRN-F15, CRD-F02, CRD-F06"]
  S8 --> S9["Step 9<br/>Person: Sells seats to a company<br/>System: Takes a purchase order, reports progress as agreed with learners<br/>Feature(s): PAY-F05, ORG-F08"]
  S9 --> S10["Step 10<br/>Person: Is paid<br/>System: Splits the money correctly and gives tax documents<br/>Feature(s): PAY-F06, PAY-F09"]
  S10 --> Z["End state: Completed group, checkable certificates, repeat buyers."]
  Z --> DONE([Journey outcome])
  E -.->|main alternative| ALT["A sponsor pays for places with stated criteria (LRN-F20, PAY-F03)."]
  E -.->|may occur during the journey| FAIL["Failure and recovery: A certificate was issued to the wrong person. The firm revokes it with a reason; the check page shows 'revoked'; the holder is informed and can dispute it."]
```

### Feature-to-screen mapping

| Step | Feature | Screens that list the feature |
|---|---|---|
| 1 | ORG-F01 | ORG-S01, ORG-S02 |
| 1 | ORG-F05 | ORG-S08, ORG-S09 |
| 2 | ORG-F02 | ORG-S03, ORG-S04, ORG-S05 |
| 2 | IDN-F06 | IDN-S10, IDN-S11, IDN-S12, IDN-S13 |
| 3 | LRN-F07 | LRN-S01, LRN-S05, LRN-S11, LRN-S12 |
| 3 | LRN-F11 | LRN-S19, LRN-S20, LRN-S21, LRN-S22, LRN-S23 |
| 3 | ASM-F05 | ASM-S06, ASM-S07 |
| 4 | CRD-F02 | CRD-S02, CRD-S04, CRD-S05, CRD-S06 |
| 4 | SKL-F03 | SKL-S02 |
| 5 | LRN-F12 | LRN-S19, LRN-S22, LRN-S24, LRN-S25 |
| 5 | LRN-F02 | LRN-S03, LRN-S04, LRN-S05 |
| 5 | PAY-F01 | PAY-S01, PAY-S14 |
| 6 | LRN-F08 | LRN-S13, LRN-S14 |
| 6 | LRN-F09 | LRN-S15, LRN-S16 |
| 7 | LRN-F16 | LRN-S05, LRN-S27, LRN-S31, LRN-S32 |
| 8 | LRN-F15 | LRN-S30 |
| 8 | CRD-F02 | CRD-S02, CRD-S04, CRD-S05, CRD-S06 |
| 8 | CRD-F06 | CRD-S06, CRD-S12, CRD-S13, CRD-S14 |
| 9 | PAY-F05 | PAY-S07, PAY-S08, PAY-S09, PAY-S19 |
| 9 | ORG-F08 | ORG-S16, ORG-S17, ORG-S18 |
| 10 | PAY-F06 | PAY-S10, PAY-S11, PAY-S17 |
| 10 | PAY-F09 | PAY-S04, PAY-S08, PAY-S09, PAY-S19 |

## UJ-19 — Enterprise trains and moves staff

**Person/situation:** Mr. Mathew leads learning in a logistics company. A new system will change 400 jobs within a year.  
**Goal:** Move people into new roles inside the company instead of replacing them.  
**Entry:** The company's organization context.  
**Steps:** 8 · **Release(s):** R4.  
**Main alternative:** Mandatory safety training: due dates, reminders, proof for the auditor, and an equal alternative for people who need an adjustment.  
**Failure/recovery:** An employee declines to share skills. Nothing is inferred. The company sees "not shared", and assigned mandatory training still works.  
**End state:** Roles filled from inside; a current skill picture made with agreement.  
**Success evidence:** Internal moves into the new roles; share of employees who chose to share skills; completion before the due date; employee trust in a yearly survey.

```mermaid
flowchart TD
  A([UJ-19 start]) --> E["Entry: The company's organization context."]
  E --> S1["Step 1<br/>Person: Describes the new roles<br/>System: Lists the skills with levels<br/>Feature(s): SKL-F06, ORG-F10"]
  S1 --> S2["Step 2<br/>Person: Invites employees to state their skills<br/>System: Tells each person what the company sees, why, and what it may not be used for<br/>Feature(s): ORG-F09, IDN-F07"]
  S2 --> S3["Step 3<br/>Person: Looks at gaps by unit<br/>System: Shows groups of at least 10 only<br/>Feature(s): ORG-F11, ORG-F09"]
  S3 --> S4["Step 4<br/>Person: Assigns a programme with licences<br/>System: Sends assignments with reason, time and due date<br/>Feature(s): ORG-F08, LRN-F07, PAY-F05"]
  S4 --> S5["Step 5<br/>Person: Employees learn and prove<br/>System: Records evidence that belongs to the employee<br/>Feature(s): LRN-F03, ASM-F06, SKL-F03"]
  S5 --> S6["Step 6<br/>Person: Offers internal projects and roles<br/>System: Suggests roles with reasons; the employee decides whether to show interest<br/>Feature(s): ORG-F10, CAR-F04"]
  S6 --> S7["Step 7<br/>Person: People move<br/>System: Uses the ordinary hiring steps with a named decision<br/>Feature(s): REC-F02, REC-F06, REC-F07"]
  S7 --> S8["Step 8<br/>Person: Reports to the board<br/>System: Shows cost, completion, moves and unknowns<br/>Feature(s): ORG-F11"]
  S8 --> Z["End state: Roles filled from inside; a current skill picture made with agreement."]
  Z --> DONE([Journey outcome])
  E -.->|main alternative| ALT["Mandatory safety training: due dates, reminders, proof for the auditor, and an equal alternative for people who need an adjustment."]
  E -.->|may occur during the journey| FAIL["Failure and recovery: An employee declines to share skills. Nothing is inferred. The company sees 'not shared', and assigned mandatory training still works."]
```

### Feature-to-screen mapping

| Step | Feature | Screens that list the feature |
|---|---|---|
| 1 | SKL-F06 | SKL-S04, SKL-S06 |
| 1 | ORG-F10 | ORG-S21, ORG-S22 |
| 2 | ORG-F09 | ORG-S14, ORG-S19, ORG-S20 |
| 2 | IDN-F07 | IDN-S14 |
| 3 | ORG-F11 | ORG-S23 |
| 3 | ORG-F09 | ORG-S14, ORG-S19, ORG-S20 |
| 4 | ORG-F08 | ORG-S16, ORG-S17, ORG-S18 |
| 4 | LRN-F07 | LRN-S01, LRN-S05, LRN-S11, LRN-S12 |
| 4 | PAY-F05 | PAY-S07, PAY-S08, PAY-S09, PAY-S19 |
| 5 | LRN-F03 | LRN-S06 |
| 5 | ASM-F06 | ASM-S08, ASM-S09, ASM-S20, ASM-S22 |
| 5 | SKL-F03 | SKL-S02 |
| 6 | ORG-F10 | ORG-S21, ORG-S22 |
| 6 | CAR-F04 | CAR-S05, CAR-S06 |
| 7 | REC-F02 | REC-S01, REC-S03, REC-S04, REC-S20 |
| 7 | REC-F06 | REC-S09, REC-S10 |
| 7 | REC-F07 | REC-S11, REC-S12 |
| 8 | ORG-F11 | ORG-S23 |

## UJ-20 — Community owner

**Person/situation:** Imran leads a volunteer group of 3,000 testers on a chat app. Good answers disappear in a day, and advertising drives people away.  
**Goal:** A calm place where knowledge stays.  
**Entry:** "Create a community."  
**Steps:** 8 · **Release(s):** R3: steps 1 to 7. R5: step 8.  
**Main alternative:** A private community for one institution, with membership from its records (ORG-F07, COM-F06).  
**Failure/recovery:** Imran must stop. He passes ownership to a named person who accepts. If no owner answers for 60 days (config), moderators are offered ownership and then members are asked; if nobody takes over, the community is archived read-only rather than being deleted (COM-B04).  
**End state:** Active members, reusable answers, fair rules.  
**Success evidence:** Share of questions with an accepted answer; time to first answer; returning members; removed posts upheld on appeal.

```mermaid
flowchart TD
  A([UJ-20 start]) --> E["Entry: 'Create a community.'"]
  E --> S1["Step 1<br/>Person: Writes purpose and rules<br/>System: Offers a short rule set; shows the listing conditions<br/>Feature(s): COM-F01"]
  S1 --> S2["Step 2<br/>Person: Creates spaces and starting threads<br/>System: Suggests a few, not many<br/>Feature(s): COM-F02"]
  S2 --> S3["Step 3<br/>Person: Invites members<br/>System: Gives an invitation link and approval options<br/>Feature(s): COM-F01, PLT-F01"]
  S3 --> S4["Step 4<br/>Person: Members ask and answer<br/>System: Finds similar questions before posting; marks accepted answers<br/>Feature(s): COM-F03"]
  S4 --> S5["Step 5<br/>Person: Names moderators<br/>System: Gives a queue, stated reasons and a second opinion<br/>Feature(s): COM-F05, TRS-F02"]
  S5 --> S6["Step 6<br/>Person: Turns good answers into guides<br/>System: Keeps sources and authors<br/>Feature(s): COM-F04"]
  S6 --> S7["Step 7<br/>Person: Holds a monthly event<br/>System: Connects the event to the community<br/>Feature(s): EVT-F01, EVT-F04"]
  S7 --> S8["Step 8<br/>Person: Charges for a small premium group<br/>System: Shows what stays free; handles payment and cancellation<br/>Feature(s): COM-F07, PAY-F04"]
  S8 --> Z["End state: Active members, reusable answers, fair rules."]
  Z --> DONE([Journey outcome])
  E -.->|main alternative| ALT["A private community for one institution, with membership from its records (ORG-F07, COM-F06)."]
  E -.->|may occur during the journey| FAIL["Failure and recovery: Imran must stop. He passes ownership to a named person who accepts. If no owner answers for 60 days (config), moderators are offered ownership and then members are asked; if nobody takes over, the community is archived read-only rather than being deleted (COM-B04)."]
```

### Feature-to-screen mapping

| Step | Feature | Screens that list the feature |
|---|---|---|
| 1 | COM-F01 | COM-S01, COM-S02, COM-S03, COM-S09, COM-S10 |
| 2 | COM-F02 | COM-S03, COM-S04, COM-S05, COM-S06, COM-S09 |
| 3 | COM-F01 | COM-S01, COM-S02, COM-S03, COM-S09, COM-S10 |
| 3 | PLT-F01 | PLT-S01, PLT-S02, PLT-S26, PLT-S27, PLT-S29 |
| 4 | COM-F03 | COM-S04, COM-S05, COM-S06 |
| 5 | COM-F05 | COM-S05, COM-S08 |
| 5 | TRS-F02 | TRS-S03, TRS-S04, TRS-S05, TRS-S07 |
| 6 | COM-F04 | COM-S07 |
| 7 | EVT-F01 | EVT-S01, EVT-S02, EVT-S05, EVT-S06 |
| 7 | EVT-F04 | EVT-S08 |
| 8 | COM-F07 | COM-S09, COM-S11 |
| 8 | PAY-F04 | PAY-S01, PAY-S06, PAY-S07 |

## UJ-21 — Event organizer

**Person/situation:** Ritika runs a 36-hour student hackathon with four sponsors and 60 teams. Last year judging ended in an argument.  
**Goal:** A smooth event with results that everyone accepts.  
**Entry:** Her organization context, "Create event".  
**Steps:** 8 · **Release(s):** R3. R4 adds career fairs.  
**Main alternative:** A career fair with booths and short talks (EVT-F07, R4), a coding contest (EVT-F06) or a webinar (EVT-F04).  
**Failure/recovery:** The event is cancelled. One action informs everyone, returns ticket money and offers the new date. If the upload service fails near the deadline, the deadline moves for everybody and the log records why.  
**End state:** Accepted results, evidence issued, sponsors with permitted contacts only.  
**Success evidence:** Attendance among registrants; entries submitted; objections upheld; refunds completed in the promised time.

```mermaid
flowchart TD
  A([UJ-21 start]) --> E["Entry: Her organization context, 'Create event'."]
  E --> S1["Step 1<br/>Person: Creates the event page<br/>System: Asks for time zone, access needs, conduct rules and contact<br/>Feature(s): EVT-F01"]
  S1 --> S2["Step 2<br/>Person: Opens registration<br/>System: Handles forms, capacity, waiting list and tickets<br/>Feature(s): EVT-F02, PAY-F02"]
  S2 --> S3["Step 3<br/>Person: Helps people form teams<br/>System: Lets participants say what they offer and seek<br/>Feature(s): EVT-F05, PRJ-F05"]
  S3 --> S4["Step 4<br/>Person: Publishes judging criteria<br/>System: Locks them before entries open<br/>Feature(s): EVT-F05"]
  S4 --> S5["Step 5<br/>Person: Runs the event<br/>System: Checks people in; sends announcements; accepts entries until the deadline with a stated grace period<br/>Feature(s): EVT-F03, EVT-F05, PLT-F01"]
  S5 --> S6["Step 6<br/>Person: Judges<br/>System: Gives judges independent sheets; handles conflicts of interest<br/>Feature(s): EVT-F05"]
  S6 --> S7["Step 7<br/>Person: Publishes results<br/>System: Shows method and places; opens a short time for objections<br/>Feature(s): EVT-F05, EVT-F08"]
  S7 --> S8["Step 8<br/>Person: Sends proof<br/>System: Gives attendance and result evidence at the right strength; offers entries as portfolio items<br/>Feature(s): EVT-F03, SKL-F03, PRJ-F01, SOC-F05"]
  S8 --> Z["End state: Accepted results, evidence issued, sponsors with permitted contacts only."]
  Z --> DONE([Journey outcome])
  E -.->|main alternative| ALT["A career fair with booths and short talks (EVT-F07, R4), a coding contest (EVT-F06) or a webinar (EVT-F04)."]
  E -.->|may occur during the journey| FAIL["Failure and recovery: The event is cancelled. One action informs everyone, returns ticket money and offers the new date. If the upload service fails near the deadline, the deadline moves for everybody and the log records why."]
```

### Feature-to-screen mapping

| Step | Feature | Screens that list the feature |
|---|---|---|
| 1 | EVT-F01 | EVT-S01, EVT-S02, EVT-S05, EVT-S06 |
| 2 | EVT-F02 | EVT-S02, EVT-S03, EVT-S04, EVT-S05, EVT-S06 |
| 2 | PAY-F02 | PAY-S02, PAY-S03, PAY-S04 |
| 3 | EVT-F05 | EVT-S05, EVT-S09, EVT-S10, EVT-S11, EVT-S13 |
| 3 | PRJ-F05 | PRJ-S08 |
| 4 | EVT-F05 | EVT-S05, EVT-S09, EVT-S10, EVT-S11, EVT-S13 |
| 5 | EVT-F03 | EVT-S04, EVT-S06, EVT-S07 |
| 5 | EVT-F05 | EVT-S05, EVT-S09, EVT-S10, EVT-S11, EVT-S13 |
| 5 | PLT-F01 | PLT-S01, PLT-S02, PLT-S26, PLT-S27, PLT-S29 |
| 6 | EVT-F05 | EVT-S05, EVT-S09, EVT-S10, EVT-S11, EVT-S13 |
| 7 | EVT-F05 | EVT-S05, EVT-S09, EVT-S10, EVT-S11, EVT-S13 |
| 7 | EVT-F08 | EVT-S05, EVT-S13 |
| 8 | EVT-F03 | EVT-S04, EVT-S06, EVT-S07 |
| 8 | SKL-F03 | SKL-S02 |
| 8 | PRJ-F01 | PRJ-S01, PRJ-S02, PRJ-S03 |
| 8 | SOC-F05 | SOC-S02, SOC-S05, SOC-S06 |

## UJ-22 — Guardian

**Person/situation:** Mrs. Kulkarni's son is 15. She does not use professional networks and is worried about strangers and costs.  
**Goal:** Let him benefit, know the limits and be able to stop it.  
**Entry:** A message: "Aditya wants to use TalentSphere and needs your permission."  
**Steps:** 7 · **Release(s):** R3. R4 adds the school explorer to the permissions.  
**Main alternative:** The school asks for permission. The page names the school, separates the school's uses from the platform's, and lets her refuse the second without losing the first where the law allows.  
**Failure/recovery:** She is not the guardian or the contact is wrong. "This isn't me" closes the request, removes her contact data and tells the young person to check it.  
**End state:** Informed consent on record, or none and no data kept.  
**Success evidence:** Guardians who finish without support; permissions changed later; time from safety notice to first view; share who can state correctly, in a test, who can contact the child.

```mermaid
flowchart TD
  A([UJ-22 start]) --> E["Entry: A message: 'Aditya wants to use TalentSphere and needs your permission.'"]
  E --> S1["Step 1<br/>Person: Opens the request<br/>System: Explains in her language, on one page, what it is, what it is not and what data is used<br/>Feature(s): IDN-F09, PLT-F12"]
  S1 --> S2["Step 2<br/>Person: Proves that she is an adult and the guardian<br/>System: Uses the least intrusive accepted check; keeps the result, not the document<br/>Feature(s): IDN-F09, CRD-F05"]
  S2 --> S3["Step 3<br/>Person: Chooses permissions one by one<br/>System: Starts with everything optional turned off<br/>Feature(s): IDN-F07, IDN-F09"]
  S3 --> S4["Step 4<br/>Person: Sees the guardian space<br/>System: Shows what he can do and with whom he can speak; says that private messages are not shown<br/>Feature(s): IDN-F09"]
  S4 --> S5["Step 5<br/>Person: Approves a paid course<br/>System: Pays from her own account for his enrolment<br/>Feature(s): PAY-F02, LRN-F02"]
  S5 --> S6["Step 6<br/>Person: Receives a safety notice<br/>System: States what happened, what was done, what she can do<br/>Feature(s): TRS-F02, PLT-F01"]
  S6 --> S7["Step 7<br/>Person: Withdraws permission<br/>System: Stops processing at once and shows what is deleted and when<br/>Feature(s): IDN-F07, IDN-F08"]
  S7 --> Z["End state: Informed consent on record, or none and no data kept."]
  Z --> DONE([Journey outcome])
  E -.->|main alternative| ALT["The school asks for permission. The page names the school, separates the school's uses from the platform's, and lets her refuse the second without losing the first where the law allows."]
  E -.->|may occur during the journey| FAIL["Failure and recovery: She is not the guardian or the contact is wrong. 'This isn't me' closes the request, removes her contact data and tells the young person to check it."]
```

### Feature-to-screen mapping

| Step | Feature | Screens that list the feature |
|---|---|---|
| 1 | IDN-F09 | IDN-S17, IDN-S18, IDN-S19, IDN-S20 |
| 1 | PLT-F12 | PLT-S22, PLT-S23 |
| 2 | IDN-F09 | IDN-S17, IDN-S18, IDN-S19, IDN-S20 |
| 2 | CRD-F05 | CRD-S11, CRD-S14 |
| 3 | IDN-F07 | IDN-S14 |
| 3 | IDN-F09 | IDN-S17, IDN-S18, IDN-S19, IDN-S20 |
| 4 | IDN-F09 | IDN-S17, IDN-S18, IDN-S19, IDN-S20 |
| 5 | PAY-F02 | PAY-S02, PAY-S03, PAY-S04 |
| 5 | LRN-F02 | LRN-S03, LRN-S04, LRN-S05 |
| 6 | TRS-F02 | TRS-S03, TRS-S04, TRS-S05, TRS-S07 |
| 6 | PLT-F01 | PLT-S01, PLT-S02, PLT-S26, PLT-S27, PLT-S29 |
| 7 | IDN-F07 | IDN-S14 |
| 7 | IDN-F08 | IDN-S15, IDN-S16, IDN-S24 |

## UJ-23 — Moderator resolves a case

**Person/situation:** Joseph handles reports. Some material is upsetting. He is measured on fairness, not only on speed.  
**Goal:** A correct, explained decision, made with only the data needed.  
**Entry:** The case queue in the staff console.  
**Steps:** 7 · **Release(s):** R1.  
**Main alternative:** A report about a job that asks applicants for money. The post is paused at once, the organization is checked, and applicants are warned (TRS-F04, ORG-F05).  
**Failure/recovery:** Immediate danger to a person. The case leaves the queue and goes to the on-call lead with the written procedure for authorities and helplines. The moderator can stop working on distressing cases without giving a reason.  
**End state:** Decision, reason, notice and audit entry; the reporter is told the outcome in general words.  
**Success evidence:** Time to first action by harm class; decisions upheld in quality checks and appeals; repeat harm by the same person; moderator wellbeing survey.

```mermaid
flowchart TD
  A([UJ-23 start]) --> E["Entry: The case queue in the staff console."]
  E --> S1["Step 1<br/>Person: Takes the next case<br/>System: Orders by harm and time limit; joins reports about the same thing<br/>Feature(s): TRS-F02, TRS-F01"]
  S1 --> S2["Step 2<br/>Person: Reads the evidence<br/>System: Blurs images and hides identities that are not needed; shows context in the original language<br/>Feature(s): TRS-F02, TRS-F06"]
  S2 --> S3["Step 3<br/>Person: Checks history and signals<br/>System: Shows signals as hints with their source<br/>Feature(s): TRS-F04, TRS-F08"]
  S3 --> S4["Step 4<br/>Person: Chooses rule, action and length<br/>System: Shows the published rule and typical actions; asks a second person for severe ones<br/>Feature(s): TRS-F02"]
  S4 --> S5["Step 5<br/>Person: Writes the reason<br/>System: Provides a text for the affected person in plain words<br/>Feature(s): TRS-F02, PLT-F01"]
  S5 --> S6["Step 6<br/>Person: The owning domain acts<br/>System: Removes or limits the content everywhere, and confirms<br/>Feature(s): TRS-F02, PLT-F03"]
  S6 --> S7["Step 7<br/>Person: An appeal arrives<br/>System: A different person decides; if changed, everything is restored<br/>Feature(s): TRS-F03"]
  S7 --> Z["End state: Decision, reason, notice and audit entry; the reporter is told the outcome in general words."]
  Z --> DONE([Journey outcome])
  E -.->|main alternative| ALT["A report about a job that asks applicants for money. The post is paused at once, the organization is checked, and applicants are warned (TRS-F04, ORG-F05)."]
  E -.->|may occur during the journey| FAIL["Failure and recovery: Immediate danger to a person. The case leaves the queue and goes to the on-call lead with the written procedure for authorities and helplines. The moderator can stop working on distressing cases without giving a reason."]
```

### Feature-to-screen mapping

| Step | Feature | Screens that list the feature |
|---|---|---|
| 1 | TRS-F02 | TRS-S03, TRS-S04, TRS-S05, TRS-S07 |
| 1 | TRS-F01 | TRS-S01, TRS-S02 |
| 2 | TRS-F02 | TRS-S03, TRS-S04, TRS-S05, TRS-S07 |
| 2 | TRS-F06 | TRS-S14, TRS-S15, TRS-S25 |
| 3 | TRS-F04 | TRS-S04, TRS-S05, TRS-S08 |
| 3 | TRS-F08 | TRS-S12, TRS-S19, TRS-S20 |
| 4 | TRS-F02 | TRS-S03, TRS-S04, TRS-S05, TRS-S07 |
| 5 | TRS-F02 | TRS-S03, TRS-S04, TRS-S05, TRS-S07 |
| 5 | PLT-F01 | PLT-S01, PLT-S02, PLT-S26, PLT-S27, PLT-S29 |
| 6 | TRS-F02 | TRS-S03, TRS-S04, TRS-S05, TRS-S07 |
| 6 | PLT-F03 | PLT-S04, PLT-S05, PLT-S28 |
| 7 | TRS-F03 | TRS-S02, TRS-S03, TRS-S06 |

## UJ-24 — Finance closes the month

**Person/situation:** Anita closes the books by the fifth working day. Money comes from courses, subscriptions, promotions and later held funds, in more than one currency.  
**Goal:** Books that match the payment provider and the bank, with every difference explained.  
**Entry:** The finance area of the staff console.  
**Steps:** 7 · **Release(s):** R2. R4 adds organization billing. R5 adds held funds.  
**Main alternative:** A price or commission change takes effect in the middle of the month. Orders keep the rule valid at purchase (PAY-F01).  
**Failure/recovery:** The provider's file is missing. The close shows exactly which day is not matched. She can close with a documented open item only with a second approval.  
**End state:** Closed period, zero unexplained difference, export delivered.  
**Success evidence:** Working days to close; unexplained difference, target zero; payouts corrected after the run.

```mermaid
flowchart TD
  A([UJ-24 start]) --> E["Entry: The finance area of the staff console."]
  E --> S1["Step 1<br/>Person: Opens the month<br/>System: Shows automatic daily matching and open differences<br/>Feature(s): PAY-F10"]
  S1 --> S2["Step 2<br/>Person: Works through differences<br/>System: Shows order, payment, fee and bank line side by side with a likely cause<br/>Feature(s): PAY-F10, PAY-F08"]
  S2 --> S3["Step 3<br/>Person: Reviews refunds and chargebacks<br/>System: Shows who approved what, and the effect on sellers<br/>Feature(s): PAY-F08, PAY-F06"]
  S3 --> S4["Step 4<br/>Person: Checks the payout run<br/>System: Shows holds and reasons; a second person approves<br/>Feature(s): PAY-F06, TRS-F06"]
  S4 --> S5["Step 5<br/>Person: Checks tax documents<br/>System: Lists missing or refused tax data by seller<br/>Feature(s): PAY-F09"]
  S5 --> S6["Step 6<br/>Person: Corrects<br/>System: Adds an opposite entry; never changes an old one<br/>Feature(s): PAY-F10"]
  S6 --> S7["Step 7<br/>Person: Closes the period<br/>System: Locks it and creates the export for the accounting system<br/>Feature(s): PAY-F10"]
  S7 --> Z["End state: Closed period, zero unexplained difference, export delivered."]
  Z --> DONE([Journey outcome])
  E -.->|main alternative| ALT["A price or commission change takes effect in the middle of the month. Orders keep the rule valid at purchase (PAY-F01)."]
  E -.->|may occur during the journey| FAIL["Failure and recovery: The provider's file is missing. The close shows exactly which day is not matched. She can close with a documented open item only with a second approval."]
```

### Feature-to-screen mapping

| Step | Feature | Screens that list the feature |
|---|---|---|
| 1 | PAY-F10 | PAY-S18 |
| 2 | PAY-F10 | PAY-S18 |
| 2 | PAY-F08 | PAY-S04, PAY-S05, PAY-S16 |
| 3 | PAY-F08 | PAY-S04, PAY-S05, PAY-S16 |
| 3 | PAY-F06 | PAY-S10, PAY-S11, PAY-S17 |
| 4 | PAY-F06 | PAY-S10, PAY-S11, PAY-S17 |
| 4 | TRS-F06 | TRS-S14, TRS-S15, TRS-S25 |
| 5 | PAY-F09 | PAY-S04, PAY-S08, PAY-S09, PAY-S19 |
| 6 | PAY-F10 | PAY-S18 |
| 7 | PAY-F10 | PAY-S18 |

## UJ-25 — Person leaves and takes data

**Person/situation:** Neha is leaving the platform. She wants her certificates and history, and wants the rest gone.  
**Goal:** Leave completely, without a fight and without losing proof she earned.  
**Entry:** Settings, "Your data".  
**Steps:** 7 · **Release(s):** R0: steps 1, 2, 4 to 7. R1: privacy operations desk. R4: step 3 with open standards; from R2 until then, a signed document with a check link.  
**Main alternative:** She only wants silence. "Pause" hides the profile and stops messages, with nothing deleted.  
**Failure/recovery:** One domain cannot confirm the deletion. Privacy staff see it before the legal time limit, and she is told if it will be late and why. If the account was stolen, recovery (IDN-F04) has priority over deletion.  
**End state:** Data removed or anonymized, legal remains explained, proof in her hands.  
**Success evidence:** Requests completed in the promised time; support tickets per request; exports that open without error; people who return within a year.

```mermaid
flowchart TD
  A([UJ-25 start]) --> E["Entry: Settings, 'Your data'."]
  E --> S1["Step 1<br/>Person: Opens 'Your data'<br/>System: Explains download, pause and delete in three short sections<br/>Feature(s): IDN-F08"]
  S1 --> S2["Step 2<br/>Person: Downloads a copy<br/>System: Prepares a readable and a machine-readable file; informs her when ready<br/>Feature(s): IDN-F08, PLT-F06"]
  S2 --> S3["Step 3<br/>Person: Exports credentials<br/>System: Gives open-standard files that can be checked elsewhere<br/>Feature(s): CRD-F07"]
  S3 --> S4["Step 4<br/>Person: Sees open matters<br/>System: Lists running subscription, payout, contract, applications, and organizations with no other owner, each with one solution<br/>Feature(s): IDN-F08, PAY-F04, ORG-F02"]
  S4 --> S5["Step 5<br/>Person: Confirms with a second factor<br/>System: Says what is deleted, what is kept, why and until when<br/>Feature(s): IDN-F03, IDN-F08"]
  S5 --> S6["Step 6<br/>Person: Waits or changes her mind<br/>System: Hides the account at once; lets her return within 14 days (config)<br/>Feature(s): IDN-F08"]
  S6 --> S7["Step 7<br/>Person: Gets the final notice<br/>System: Confirms when every domain has finished<br/>Feature(s): IDN-F08, TRS-F10"]
  S7 --> Z["End state: Data removed or anonymized, legal remains explained, proof in her hands."]
  Z --> DONE([Journey outcome])
  E -.->|main alternative| ALT["She only wants silence. 'Pause' hides the profile and stops messages, with nothing deleted."]
  E -.->|may occur during the journey| FAIL["Failure and recovery: One domain cannot confirm the deletion. Privacy staff see it before the legal time limit, and she is told if it will be late and why. If the account was stolen, recovery (IDN-F04) has priority over deletion."]
```

### Feature-to-screen mapping

| Step | Feature | Screens that list the feature |
|---|---|---|
| 1 | IDN-F08 | IDN-S15, IDN-S16, IDN-S24 |
| 2 | IDN-F08 | IDN-S15, IDN-S16, IDN-S24 |
| 2 | PLT-F06 | PLT-S08, PLT-S09 |
| 3 | CRD-F07 | CRD-S02, CRD-S03 |
| 4 | IDN-F08 | IDN-S15, IDN-S16, IDN-S24 |
| 4 | PAY-F04 | PAY-S01, PAY-S06, PAY-S07 |
| 4 | ORG-F02 | ORG-S03, ORG-S04, ORG-S05 |
| 5 | IDN-F03 | IDN-S04, IDN-S06, IDN-S07, IDN-S08 |
| 5 | IDN-F08 | IDN-S15, IDN-S16, IDN-S24 |
| 6 | IDN-F08 | IDN-S15, IDN-S16, IDN-S24 |
| 7 | IDN-F08 | IDN-S15, IDN-S16, IDN-S24 |
| 7 | TRS-F10 | TRS-S22, TRS-S23, TRS-S24 |

## UJ-26 — Lifelong learner

**Person/situation:** Mr. Dutta, 58, wants to understand solar power for his village committee. He does not want a job or a social feed.  
**Goal:** Learn at his own speed, with large text and in Hindi.  
**Entry:** A course link from a friend.  
**Steps:** 8 · **Release(s):** R2: steps 1 to 4, 6. R3: steps 5 with communities, 7, 8.  
**Main alternative:** He watches without tests. The course works as reading and viewing; only the certificate needs the checks.  
**Failure/recovery:** He pays twice by mistake. The second order is recognised as a duplicate and refunded without a request (PAY-F08).  
**End state:** Knowledge he uses; a profile that stays private.  
**Success evidence:** Learners who reach their own stated aim, asked at the end; completion; use of captions and text size; support requests per learner.

```mermaid
flowchart TD
  A([UJ-26 start]) --> E["Entry: A course link from a friend."]
  E --> S1["Step 1<br/>Person: Opens the course<br/>System: Shows language, captions, effort and price in plain words<br/>Feature(s): LRN-F02, PLT-F12"]
  S1 --> S2["Step 2<br/>Person: Joins and says 'I want to learn'<br/>System: Leaves job and network areas out of his menu<br/>Feature(s): IDN-F01, PRO-F01"]
  S2 --> S3["Step 3<br/>Person: Learns on a tablet<br/>System: Keeps position, notes, speed and text size; works offline<br/>Feature(s): LRN-F03, LRN-F10, PLT-F08"]
  S3 --> S4["Step 4<br/>Person: Checks understanding<br/>System: Gives feedback without a public score<br/>Feature(s): LRN-F04"]
  S4 --> S5["Step 5<br/>Person: Asks a question<br/>System: Shows earlier answers first<br/>Feature(s): LRN-F10, COM-F03"]
  S5 --> S6["Step 6<br/>Person: Finishes<br/>System: Marks completion; a certificate is offered, not pushed<br/>Feature(s): LRN-F15"]
  S6 --> S7["Step 7<br/>Person: Keeps knowledge fresh<br/>System: Offers short review sessions that he can turn off<br/>Feature(s): LRN-F19"]
  S7 --> S8["Step 8<br/>Person: Continues with a related topic or a local group<br/>System: Suggests with reasons<br/>Feature(s): LRN-F01, COM-F01, PLT-F04"]
  S8 --> Z["End state: Knowledge he uses; a profile that stays private."]
  Z --> DONE([Journey outcome])
  E -.->|main alternative| ALT["He watches without tests. The course works as reading and viewing; only the certificate needs the checks."]
  E -.->|may occur during the journey| FAIL["Failure and recovery: He pays twice by mistake. The second order is recognised as a duplicate and refunded without a request (PAY-F08)."]
```

### Feature-to-screen mapping

| Step | Feature | Screens that list the feature |
|---|---|---|
| 1 | LRN-F02 | LRN-S03, LRN-S04, LRN-S05 |
| 1 | PLT-F12 | PLT-S22, PLT-S23 |
| 2 | IDN-F01 | IDN-S01, IDN-S02 |
| 2 | PRO-F01 | PRO-S01 |
| 3 | LRN-F03 | LRN-S06 |
| 3 | LRN-F10 | LRN-S06, LRN-S17, LRN-S18 |
| 3 | PLT-F08 | PLT-S13, PLT-S22 |
| 4 | LRN-F04 | LRN-S07 |
| 5 | LRN-F10 | LRN-S06, LRN-S17, LRN-S18 |
| 5 | COM-F03 | COM-S04, COM-S05, COM-S06 |
| 6 | LRN-F15 | LRN-S30 |
| 7 | LRN-F19 | LRN-S37 |
| 8 | LRN-F01 | LRN-S01, LRN-S02, LRN-S03 |
| 8 | COM-F01 | COM-S01, COM-S02, COM-S03, COM-S09, COM-S10 |
| 8 | PLT-F04 | PLT-S03, PLT-S06 |

## UJ-27 — Non-technical professional

**Person/situation:** Sunita is a hospital ward coordinator with 11 years of experience. She has no certificates for what she does best: scheduling, calm in emergencies, training new staff. Most platforms seem to be made for programmers.  
**Goal:** Show practical skill, and find a better position nearby.  
**Entry:** A job alert forwarded by a colleague, opened on an entry-level phone.  
**Steps:** 8 · **Release(s):** R1: steps 1 to 3, 6 to 8, employment verification and contribution confirmation. R2: tests, offline sending. R3: written references.  
**Main alternative:** The organization still wants paper certificates. She can upload scans to share privately; they are marked "claimed" until an issuer confirms them (CRD-F01).  
**Failure/recovery:** The connection drops while sending. The application stays on the phone as "not sent yet", is sent once when the connection returns, and then confirmed (PLT-F08, JOB-F05). Before R2 the form keeps the draft and she sends it again.  
**End state:** A better job nearby; experience confirmed by people who saw it.  
**Success evidence:** Profile completion on phones; people outside technology with at least one confirmed evidence item; interviews by occupation group; application completion on weak connections.

```mermaid
flowchart TD
  A([UJ-27 start]) --> E["Entry: A job alert forwarded by a colleague, opened on an entry-level phone."]
  E --> S1["Step 1<br/>Person: Reads the job on her phone<br/>System: Loads quickly on a weak connection; shows shift, place, pay<br/>Feature(s): JOB-F03, PLT-F12"]
  S1 --> S2["Step 2<br/>Person: Builds a profile with little typing<br/>System: Suggests skills from job titles in care work; she picks<br/>Feature(s): PRO-F01, PRO-F02, SKL-F01"]
  S2 --> S3["Step 3<br/>Person: Describes two situations she handled<br/>System: Uses a simple form: situation, action, result, without patient data<br/>Feature(s): PRJ-F01"]
  S3 --> S4["Step 4<br/>Person: Asks a former supervisor to confirm<br/>System: Sends a link that takes the supervisor two minutes<br/>Feature(s): CRD-F04, PRJ-F04, PRO-F08"]
  S4 --> S5["Step 5<br/>Person: Takes a short situational test, if she wants<br/>System: Uses realistic cases, a language of her choice and no code<br/>Feature(s): ASM-F08, ASM-F04"]
  S5 --> S6["Step 6<br/>Person: Searches by distance, shift and pay<br/>System: Combines the filters and saves an alert<br/>Feature(s): JOB-F02, JOB-F04"]
  S6 --> S7["Step 7<br/>Person: Applies from the phone<br/>System: Works without a résumé file; creates one from the profile<br/>Feature(s): JOB-F05, PRO-F04"]
  S7 --> S8["Step 8<br/>Person: Agrees an interview time and gets a clear answer<br/>System: Sends reminders by the channel she uses<br/>Feature(s): REC-F05, JOB-F06, PLT-F01"]
  S8 --> Z["End state: A better job nearby; experience confirmed by people who saw it."]
  Z --> DONE([Journey outcome])
  E -.->|main alternative| ALT["The organization still wants paper certificates. She can upload scans to share privately; they are marked 'claimed' until an issuer confirms them (CRD-F01)."]
  E -.->|may occur during the journey| FAIL["Failure and recovery: The connection drops while sending. The application stays on the phone as 'not sent yet', is sent once when the connection returns, and then confirmed (PLT-F08, JOB-F05). Before R2 the form keeps the draft and she sends it again."]
```

### Feature-to-screen mapping

| Step | Feature | Screens that list the feature |
|---|---|---|
| 1 | JOB-F03 | JOB-S02 |
| 1 | PLT-F12 | PLT-S22, PLT-S23 |
| 2 | PRO-F01 | PRO-S01 |
| 2 | PRO-F02 | PRO-S02, PRO-S03 |
| 2 | SKL-F01 | SKL-S01, SKL-S03, SKL-S08, SKL-S09 |
| 3 | PRJ-F01 | PRJ-S01, PRJ-S02, PRJ-S03 |
| 4 | CRD-F04 | CRD-S01, CRD-S08, CRD-S09, CRD-S10, CRD-S14 |
| 4 | PRJ-F04 | PRJ-S01, PRJ-S02, PRJ-S03, PRJ-S07 |
| 4 | PRO-F08 | PRO-S13, PRO-S14 |
| 5 | ASM-F08 | ASM-S08, ASM-S10, ASM-S13 |
| 5 | ASM-F04 | ASM-S04, ASM-S05 |
| 6 | JOB-F02 | JOB-S01 |
| 6 | JOB-F04 | JOB-S01, JOB-S03 |
| 7 | JOB-F05 | JOB-S04 |
| 7 | PRO-F04 | PRO-S06, PRO-S07 |
| 8 | REC-F05 | JOB-S06, REC-S07, REC-S08, REC-S09 |
| 8 | JOB-F06 | JOB-S05, JOB-S06 |
| 8 | PLT-F01 | PLT-S01, PLT-S02, PLT-S26, PLT-S27, PLT-S29 |

## Review gaps retained as OPEN

- Journey narrative details do not consistently identify screen-level entry IDs, notification copy/channels, exact timing, external provider return screens or every exception decision.
- Feature IDs may map to multiple screen specs; this is a traceability association, not proof that every step can use every mapped screen.
- Journeys involving minors, guardians, organization-held records, hiring outcomes, money, credential disputes and staff access require an Access Control and Business Rules review before validation.
- Journeys that span R3/R4/R5 are target-product flows gated by release and owner/legal approvals; they are not assertions of current launch availability.
