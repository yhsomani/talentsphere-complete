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
**Entry:** An invitation from her school. / Step / What the person does / What the system does / Features / Moment that matters / / --- / --- / --- / --- / --- / / 1 / Opens the invitation and ent  
**Steps:** 6 · **Release(s):** R3: steps 1, 2, 4, 5 with consent. R4: steps 3 and 6 with the school explorer.  
**Main alternative:** She is not invited by a school. She can join with guardian consent alone; the school parts are absent.  
**Failure/recovery:** The guardian does not answer. After 3 days and again after 7 days (config) the guardian gets one reminder. Meera sees 'Waiting for your guardian', can correct the contact, and can read public pages meanwhile. After 30 days (config) the unfinished account and its data are removed.  
**End state:** A private account, three saved roles, one completed lesson, one summary.  
**Success evidence:** Share of invited students who receive guardian consent; share who save at least one role in the first two sessions; adviser rating of the summary. No behavioural analytics are collected for this age g

```mermaid
flowchart TD
  A([UJ-01 start]) --> E["Entry: An invitation from her school. / Step / What the person does / What the system does / Features / Moment that matter"]
  E --> S1["Step 1: Applies the protected account type and explains in simple words what that means<br/>System: IDN-F01, IDN-F09<br/>Actor: Opens the invitation and enters her date of birth<br/>Feature(s): No feature ID stated"]
  S1 --> S2["Step 2: Sends the guardian a request; opens nothing that needs consent until it is given<br/>System: IDN-F09, PLT-F01<br/>Actor: Names her guardian<br/>Feature(s): No feature ID stated"]
  S2 --> S3["Step 3: Shows areas of work with real tasks, not a personality result<br/>System: CAM-F10<br/>Actor: Picks activities she enjoys<br/>Feature(s): No feature ID stated"]
  S3 --> S4["Step 4: Shows what people do, usual routes, and how sure the information is<br/>System: CAR-F04, SKL-F06<br/>Actor: Opens one role<br/>Feature(s): No feature ID stated"]
  S4 --> S5["Step 5: Saves progress; works on a weak connection<br/>System: LRN-F03, ASM-F04, PLT-F08<br/>Actor: Tries a short free lesson and a practice task<br/>Feature(s): No feature ID stated"]
  S5 --> S6["Step 6: Creates the page without public sharing<br/>System: CAR-F01, CAM-F10<br/>Actor: Saves three roles and prints a one-page summary fo<br/>Feature(s): No feature ID stated"]
  E -.-> ALT["Alternative entry: She is not invited by a school. She can join with guardian consent alone; the school parts are absent."]
  ALT -.-> S1
  S6 -.-> FAIL["Failure/recovery scenario: The guardian does not answer. After 3 days and again after 7 days (config) the guardian gets one reminder. Meera sees 'Waiting for your guardian', can correct the contact, and can read publi"]
  FAIL --> REC["Recovery is limited to the documented path above; unresolved timing/destination remains OPEN"]
  S6 --> Z["End state: A private account, three saved roles, one completed lesson, one summary."]
  Z --> DONE([Journey outcome])
```

### Feature-to-screen mapping

No feature IDs were stated in the journey table; retain as an open mapping rather than inventing features.

## UJ-02 — Student: campus to first job

**Person/situation:** Arjun is in his final year. Placement season starts in two months. News comes from group chats, notice boards and spreadsheets, and he fears missing a deadline.  
**Goal:** Take part in every drive he is eligible for and accept one good offer.  
**Entry:** An invitation from the placement office, tied to his student record. / Step / What the person does / What the system does / Features / Moment that matters / / --- / --- / --- / --- / --  
**Steps:** 10 · **Release(s):** R3 for the whole path. R4 adds employer relations, career fairs and alumni links.  
**Main alternative:** He finds an internship first. The internship gives a verified completion and evidence (CAM-F01, CAM-F02, CAM-F03) and may turn into an offer.  
**Failure/recovery:** A drive is moved on the same day. He gets an urgent notice by his chosen channels, a new slot offer, and an automatic clash check. If he misses a round for a reason he can show, he asks the placement officer in the drive's thread (MSG-F03).  
**End state:** One accepted offer, other drives closed correctly, institution report updated.  
**Success evidence:** Share of eligible students who take part; missed deadlines per 100 students; time from round to result; share with an accepted offer, using the institution's stated definition.

```mermaid
flowchart TD
  A([UJ-02 start]) --> E["Entry: An invitation from the placement office, tied to his student record. / Step / What the person does / What the syste"]
  E --> S1["Step 1: Links the account to the student record; lets him ask for a correction<br/>System: ORG-F07, ORG-F02<br/>Actor: Accepts the invitation and checks his record<br/>Feature(s): No feature ID stated"]
  S1 --> S2["Step 2: Offers a start from an uploaded file, for review<br/>System: PRO-F03, PRO-F02, PRO-F04<br/>Actor: Completes profile and résumé<br/>Feature(s): No feature ID stated"]
  S2 --> S3["Step 3: Shows the rules in short form, including the one-offer rule and its version<br/>System: CAM-F06, IDN-F07<br/>Actor: Reads and accepts the placement rules<br/>Feature(s): No feature ID stated"]
  S3 --> S4["Step 4: Lists eligible drives, and each drive he is not eligible for with the exact reason<br/>System: CAM-F05, CAM-F06<br/>Actor: Sees his drives<br/>Feature(s): No feature ID stated"]
  S4 --> S5["Step 5: Suggests practice for the skills named in the drive<br/>System: ASM-F04, ASM-F13<br/>Actor: Practises for the test<br/>Feature(s): No feature ID stated"]
  S5 --> S6["Step 6: Runs it with autosave and accommodations<br/>System: ASM-F06, REC-F04<br/>Actor: Takes the employer's test<br/>Feature(s): No feature ID stated"]
  S6 --> S7["Step 7: Prevents overlap with exams and other drives<br/>System: REC-F05, PLT-F11<br/>Actor: Chooses an interview slot<br/>Feature(s): No feature ID stated"]
  S7 --> S8["Step 8: Shows results in plain words as soon as they are released<br/>System: CAM-F06, JOB-F06<br/>Actor: Follows the status after each round<br/>Feature(s): No feature ID stated"]
  S8 --> S9["Step 9: Applies the placement rule to his other drives after a clear preview<br/>System: REC-F07, CAM-F05<br/>Actor: Accepts an offer<br/>Feature(s): No feature ID stated"]
  S9 --> S10["Step 10: Offers a verified employment entry; asks later how it went<br/>System: CRD-F04, CAR-F09<br/>Actor: Joins the company<br/>Feature(s): No feature ID stated"]
  E -.-> ALT["Alternative entry: He finds an internship first. The internship gives a verified completion and evidence (CAM-F01, CAM-F02, CAM-F03) and may turn into an offer."]
  ALT -.-> S1
  S10 -.-> FAIL["Failure/recovery scenario: A drive is moved on the same day. He gets an urgent notice by his chosen channels, a new slot offer, and an automatic clash check. If he misses a round for a reason he can show, he asks the "]
  FAIL --> REC["Recovery is limited to the documented path above; unresolved timing/destination remains OPEN"]
  S10 --> Z["End state: One accepted offer, other drives closed correctly, institution report updated."]
  Z --> DONE([Journey outcome])
```

### Feature-to-screen mapping

No feature IDs were stated in the journey table; retain as an open mapping rather than inventing features.

## UJ-03 — Graduate: proof to hire (the main loop)

**Person/situation:** Sana graduated nine months ago from a college that few employers know. She has applied to many jobs elsewhere and heard back from few. Her skills are real, but her résumé looks like everyone else's.  
**Goal:** A first suitable job at a company that judged what she can do.  
**Entry:** A job page found through a search engine. mermaid flowchart LR A['Job page'] --> B['Join'] --> C['Profile from résumé'] --> D['Goal'] D --> E['Gap view'] --> F['Project or test'] --> G[  
**Steps:** 11 · **Release(s):** R1: all steps except 7 in full (goal only). R2: gap view, exams, projects confirmed by others. R3: check-ins and interview preparation.  
**Main alternative:** She is not selected. The message is respectful, names the stage and includes feedback if the employer chose to share it (REC-F08). The gap view uses it only if she agrees. She can apply again to the same employer; no waiting perio  
**Failure/recovery:** The employer stops answering. After the promised response time the application shows 'Example Ltd has not replied by the date it gave'. The recruiter is reminded. She can withdraw, keep the application open, or report a suspicious post (TRS-F01). If the post is found to be fake,   
**End state:** Accepted offer; verified employment entry; evidence that stays with her.  
**Success evidence:** Time from joining to first evidence; interviews per application with and without evidence; share of applications with a final answer; accepted offers; share still in the job at the first check-in, ask

```mermaid
flowchart TD
  A([UJ-03 start]) --> E["Entry: A job page found through a search engine. mermaid flowchart LR A['Job page'] --> B['Join'] --> C['Profile from résu"]
  E --> S1["Step 1: Shows pay, skills, place, steps of the hiring process and employer verification<br/>System: JOB-F03, ORG-F05, ORG-F06<br/>Actor: Reads a job without signing in<br/>Feature(s): No feature ID stated"]
  S1 --> S2["Step 2: Creates the account in one short form and returns to the job<br/>System: IDN-F01, PRO-F01<br/>Actor: Chooses 'Apply' and joins<br/>Feature(s): No feature ID stated"]
  S2 --> S3["Step 3: Fills the profile as a draft; marks uncertain fields; saves only what she confirms<br/>System: PRO-F03, PRO-F02<br/>Actor: Uploads her résumé<br/>Feature(s): No feature ID stated"]
  S3 --> S4["Step 4: Shows what matches, what does not and what is unknown, by skill<br/>System: JOB-F03, SKL-F06, SKL-F02<br/>Actor: Looks at the fit explanation<br/>Feature(s): No feature ID stated"]
  S4 --> S5["Step 5: Records the project as supported evidence; sends a verification request<br/>System: PRJ-F01, CRD-F04, SKL-F03<br/>Actor: Adds a project and asks her college to confirm her<br/>Feature(s): No feature ID stated"]
  S5 --> S6["Step 6: Shows exactly what the employer will see, then sends one snapshot<br/>System: PRO-F04, JOB-F05<br/>Actor: Applies with a tailored résumé and two pieces of e<br/>Feature(s): No feature ID stated"]
  S6 --> S7["Step 7: Turns a pass into strong evidence with date and conditions<br/>System: CAR-F01, CAR-F02, ASM-F08, SKL-F03<br/>Actor: Sets a goal and takes a skill validation exam in t<br/>Feature(s): No feature ID stated"]
  S7 --> S8["Step 8: Shows the real stage, last action and expected next step<br/>System: JOB-F06, REC-F08<br/>Actor: Follows the application<br/>Feature(s): No feature ID stated"]
  S8 --> S9["Step 9: Offers times in her time zone, reminders, and who she will meet<br/>System: REC-F05, PLT-F11, MSG-F03<br/>Actor: Books and attends an interview<br/>Feature(s): No feature ID stated"]
  S9 --> S10["Step 10: Shows full terms and expiry; records the acceptance<br/>System: REC-F07, MSG-F03<br/>Actor: Receives an offer, asks one question, accepts<br/>Feature(s): No feature ID stated"]
  S10 --> S11["Step 11: Offers a verified employment entry and asks for a new goal after some time<br/>System: CRD-F04, CAR-F09<br/>Actor: Starts work<br/>Feature(s): No feature ID stated"]
  E -.-> ALT["Alternative entry: She is not selected. The message is respectful, names the stage and includes feedback if the employer chose to share it (REC-F08). The gap view uses it only if she agrees. She can "]
  ALT -.-> S1
  S11 -.-> FAIL["Failure/recovery scenario: The employer stops answering. After the promised response time the application shows 'Example Ltd has not replied by the date it gave'. The recruiter is reminded. She can withdraw, keep the "]
  FAIL --> REC["Recovery is limited to the documented path above; unresolved timing/destination remains OPEN"]
  S11 --> Z["End state: Accepted offer; verified employment entry; evidence that stays with her."]
  Z --> DONE([Journey outcome])
```

### Feature-to-screen mapping

No feature IDs were stated in the journey table; retain as an open mapping rather than inventing features.

## UJ-04 — Career switcher

**Person/situation:** Rohit, 34, has worked in retail operations for ten years and wants to move into data analysis. He has a family, limited evenings and a fear of starting from zero.  
**Goal:** A realistic route into a new role without losing the value of his experience.  
**Entry:** A role page: 'What does a data analyst need?' / Step / What the person does / What the system does / Features / Moment that matters / / --- / --- / --- / --- / --- / / 1 / Compares his   
**Steps:** 9 · **Release(s):** R2: steps 2 to 5, 7, 8. R3: steps 1, 6, 9.  
**Main alternative:** After two weeks he finds that he dislikes the work. He changes the goal in one step; learning and evidence remain, and the plan is rebuilt.  
**Failure/recovery:** He falls three weeks behind. The plan does not show red marks. Each step whose date passed offers four choices: move, make smaller, skip, done (CAR-F03). He can also pause the goal. Reminders stop during a pause.  
**End state:** New role, or a clear and informed decision not to change.  
**Success evidence:** Share who complete the first plan item within 14 days; share of plans still active or closed on purpose after 90 days; interviews in the target role; reported outcome.

```mermaid
flowchart TD
  A([UJ-04 start]) --> E["Entry: A role page: 'What does a data analyst need?' / Step / What the person does / What the system does / Features / Mom"]
  E --> S1["Step 1: Shows routes, shared skills and how sure the information is<br/>System: CAR-F04, SKL-F06<br/>Actor: Compares his present role with the target<br/>Feature(s): No feature ID stated"]
  S1 --> S2["Step 2: Keeps the pay limit private<br/>System: CAR-F01, PRO-F07<br/>Actor: Sets the goal, weekly hours and lowest acceptable <br/>Feature(s): No feature ID stated"]
  S2 --> S3["Step 3: Separates what is proven, what is only claimed, what is not known yet and what he could add<br/>System: CAR-F02<br/>Actor: Reviews gaps<br/>Feature(s): No feature ID stated"]
  S3 --> S4["Step 4: Spreads learning, one project and applications over the hours he has<br/>System: CAR-F03<br/>Actor: Accepts a plan<br/>Feature(s): No feature ID stated"]
  S4 --> S5["Step 5: Turns the guided project into a portfolio draft<br/>System: LRN-F03, LRN-F06, LRN-F15, PRJ-F01<br/>Actor: Learns and builds a project from his own field<br/>Feature(s): No feature ID stated"]
  S5 --> S6["Step 6: Suggests people by goal and evidence, with reasons<br/>System: MNT-F02, MNT-F03, MNT-F04<br/>Actor: Talks to a mentor who made a similar move<br/>Feature(s): No feature ID stated"]
  S6 --> S7["Step 7: Offers a variant that puts transferable skills first; drafts with AI are marked and changed by <br/>System: PRO-F04, PLT-F07<br/>Actor: Rewrites his résumé<br/>Feature(s): No feature ID stated"]
  S7 --> S8["Step 8: Finds jobs where his field is an advantage and explains why<br/>System: JOB-F02, JOB-F07, JOB-F05<br/>Actor: Applies to bridging roles<br/>Feature(s): No feature ID stated"]
  S8 --> S9["Step 9: Lays out pay, benefits, place and growth side by side<br/>System: CAR-F07<br/>Actor: Compares the offer with his present job<br/>Feature(s): No feature ID stated"]
  E -.-> ALT["Alternative entry: After two weeks he finds that he dislikes the work. He changes the goal in one step; learning and evidence remain, and the plan is rebuilt."]
  ALT -.-> S1
  S9 -.-> FAIL["Failure/recovery scenario: He falls three weeks behind. The plan does not show red marks. Each step whose date passed offers four choices: move, make smaller, skip, done (CAR-F03). He can also pause the goal. Reminder"]
  FAIL --> REC["Recovery is limited to the documented path above; unresolved timing/destination remains OPEN"]
  S9 --> Z["End state: New role, or a clear and informed decision not to change."]
  Z --> DONE([Journey outcome])
```

### Feature-to-screen mapping

No feature IDs were stated in the journey table; retain as an open mapping rather than inventing features.

## UJ-05 — Working professional grows

**Person/situation:** Farah, 31, is a mechanical engineer. She is not looking for a job, but wants to become a team lead and to be ready if something good appears. Her employer must not learn that she is open to offers.  
**Goal:** Visible growth and quiet readiness.  
**Entry:** An invitation from a former colleague to confirm a project contribution. / Step / What the person does / What the system does / Features / Moment that matters / / --- / --- / --- / ---   
**Steps:** 8 · **Release(s):** R1: steps 2, 3, 4 and part of 5. R2: steps 1, 7. R3: steps 6, 8, endorsements. R4: employer features.  
**Main alternative:** Her employer uses the platform. She sees internal roles before or together with public ones and decides what her employer may see about her skills (ORG-F09, ORG-F10).  
**Failure/recovery:** Her manager's agency finds her profile. She blocks the organization in one step (PRO-F05, TRS-F01), and the help page explains what could and could not have been seen.  
**End state:** A current, well-evidenced profile; a promotion, a move or a considered refusal.  
**Success evidence:** Evidence items added a quarter from work; accepted share of recruiter requests; share of people who change visibility and later return to change it; reports that an employer found out, which must be z

```mermaid
flowchart TD
  A([UJ-05 start]) --> E["Entry: An invitation from a former colleague to confirm a project contribution. / Step / What the person does / What the s"]
  E --> S1["Step 1: Explains what her confirmation means before she signs it<br/>System: PRJ-F04, IDN-F01<br/>Actor: Confirms the colleague's contribution and joins<br/>Feature(s): No feature ID stated"]
  S1 --> S2["Step 2: Shows a preview as 'public', 'connections', 'recruiters', 'my employer'<br/>System: PRO-F02, PRO-F05<br/>Actor: Builds her profile and sets who sees each part<br/>Feature(s): No feature ID stated"]
  S2 --> S3["Step 3: Hides them from her current employer, linked companies and their recruiters; states the limits <br/>System: PRO-F07<br/>Actor: Sets quiet work preferences<br/>Feature(s): No feature ID stated"]
  S3 --> S4["Step 4: Shows the evidence usually asked for in that role<br/>System: CAR-F01, CAR-F02<br/>Actor: Sets the goal 'team lead'<br/>Feature(s): No feature ID stated"]
  S4 --> S5["Step 5: Records source, date and strength for each<br/>System: CRD-F04, SKL-F04, PRO-F08<br/>Actor: Gathers evidence: verified employment, confirmed w<br/>Feature(s): No feature ID stated"]
  S5 --> S6["Step 6: Offers topics she chose; explains each suggestion<br/>System: SOC-F02, SOC-F06, COM-F03<br/>Actor: Reads, writes and answers in a community<br/>Feature(s): No feature ID stated"]
  S6 --> S7["Step 7: Shows who, which company, which job and why; she answers or declines in one step<br/>System: MSG-F02, REC-F10<br/>Actor: Receives a message request from a recruiter<br/>Feature(s): No feature ID stated"]
  S7 --> S8["Step 8: Marks evidence that is getting old and suggests a small action<br/>System: SKL-F05<br/>Actor: Renews old proof<br/>Feature(s): No feature ID stated"]
  E -.-> ALT["Alternative entry: Her employer uses the platform. She sees internal roles before or together with public ones and decides what her employer may see about her skills (ORG-F09, ORG-F10)."]
  ALT -.-> S1
  S8 -.-> FAIL["Failure/recovery scenario: Her manager's agency finds her profile. She blocks the organization in one step (PRO-F05, TRS-F01), and the help page explains what could and could not have been seen."]
  FAIL --> REC["Recovery is limited to the documented path above; unresolved timing/destination remains OPEN"]
  S8 --> Z["End state: A current, well-evidenced profile; a promotion, a move or a considered refusal."]
  Z --> DONE([Journey outcome])
```

### Feature-to-screen mapping

No feature IDs were stated in the journey table; retain as an open mapping rather than inventing features.

## UJ-06 — Developer proves skill

**Person/situation:** Vikram, 26, writes good code but has no well-known employer on his résumé. He dislikes long take-home tests that end in silence.  
**Goal:** Prove his level once and reuse it.  
**Entry:** A link to a practice problem. / Step / What the person does / What the system does / Features / Moment that matters / / --- / --- / --- / --- / --- / / 1 / Solves a problem without join  
**Steps:** 9 · **Release(s):** R2: steps 1 to 7. R3: step 8 and mock interviews. R4: step 9.  
**Main alternative:** He fails the exam. He sees results by topic, the date from which he may retake it, and practice for the weak parts. Failed attempts are visible to him only.  
**Failure/recovery:** An integrity signal is raised because his connection dropped and a second device appeared. A person reviews it. He is told what was seen, can explain, and can appeal (ASM-F09). No label is shown to employers while the review is open; the result simply says 'in review'.  
**End state:** Evidence at levels E2 to E4 that employers accept.  
**Success evidence:** Share of practice users who complete a validated exam; employers that accept existing evidence instead of a new test; upheld appeals per 1,000 attempts; time from submission to result.

```mermaid
flowchart TD
  A([UJ-06 start]) --> E["Entry: A link to a practice problem. / Step / What the person does / What the system does / Features / Moment that matters"]
  E --> S1["Step 1: Runs his code safely and shows clear results<br/>System: ASM-F04, ASM-F02, ASM-F03<br/>Actor: Solves a problem without joining; joins to save it<br/>Feature(s): No feature ID stated"]
  S1 --> S2["Step 2: Shows progress by topic, not one rating<br/>System: ASM-F04, ASM-F13<br/>Actor: Practises weak areas<br/>Feature(s): No feature ID stated"]
  S2 --> S3["Step 3: Lists what can be checked, such as authorship signals, and what cannot<br/>System: PRJ-F03, PRJ-F01<br/>Actor: Connects a repository<br/>Feature(s): No feature ID stated"]
  S3 --> S4["Step 4: Turns a confirmed contribution into evidence<br/>System: PRJ-F04, SKL-F03<br/>Actor: Asks a team member to confirm his part<br/>Feature(s): No feature ID stated"]
  S4 --> S5["Step 5: States duration, conditions, data collected, retake rule and appeal route before he starts<br/>System: ASM-F08, ASM-F06, CRD-F05<br/>Actor: Books a validation exam<br/>Feature(s): No feature ID stated"]
  S5 --> S6["Step 6: Issues a badge that anyone can check<br/>System: CRD-F02, CRD-F03, SKL-F03<br/>Actor: Passes<br/>Feature(s): No feature ID stated"]
  S6 --> S7["Step 7: Attaches the result to the application<br/>System: REC-F04, JOB-F05<br/>Actor: Applies to a job that accepts the badge in place o<br/>Feature(s): No feature ID stated"]
  S7 --> S8["Step 8: Ranks fairly, shows the method, and he chooses his display name<br/>System: EVT-F06, EVT-F08<br/>Actor: Joins a coding competition<br/>Feature(s): No feature ID stated"]
  S8 --> S9["Step 9: Gives a shared editor and lets him practise in it first<br/>System: ASM-F12, ASM-F11<br/>Actor: Has a live technical interview<br/>Feature(s): No feature ID stated"]
  E -.-> ALT["Alternative entry: He fails the exam. He sees results by topic, the date from which he may retake it, and practice for the weak parts. Failed attempts are visible to him only."]
  ALT -.-> S1
  S9 -.-> FAIL["Failure/recovery scenario: An integrity signal is raised because his connection dropped and a second device appeared. A person reviews it. He is told what was seen, can explain, and can appeal (ASM-F09). No label is s"]
  FAIL --> REC["Recovery is limited to the documented path above; unresolved timing/destination remains OPEN"]
  S9 --> Z["End state: Evidence at levels E2 to E4 that employers accept."]
  Z --> DONE([Journey outcome])
```

### Feature-to-screen mapping

No feature IDs were stated in the journey table; retain as an open mapping rather than inventing features.

## UJ-07 — Designer or creator builds a portfolio and audience

**Person/situation:** Leela is an interface designer who also writes about design. Her work is under several client agreements, and her images are spread over many sites.  
**Goal:** One place that shows her thinking, protects client secrets and brings work and readers.  
**Entry:** The public portfolio of a friend. / Step / What the person does / What the system does / Features / Moment that matters / / --- / --- / --- / --- / --- / / 1 / Adds three projects with   
**Steps:** 8 · **Release(s):** R1: projects. R2: steps 2 to 4 in full. R3: steps 5 and 6, without scheduled series. R4: scheduled series and step 7 in full.  
**Main alternative:** She sells a short course from her series (UJ-08) or a paid community (COM-F07).  
**Failure/recovery:** Someone copies her work. She reports it from the project, states her claim, and the copy is limited while a person reviews (TRS-F01, TRS-F02). The other person can answer and appeal.  
**End state:** A living portfolio, an audience she can reach, and enquiries.  
**Success evidence:** Portfolios with at least three complete projects; enquiries per portfolio; returning readers; share of posts with image descriptions.

```mermaid
flowchart TD
  A([UJ-07 start]) --> E["Entry: The public portfolio of a friend. / Step / What the person does / What the system does / Features / Moment that mat"]
  E --> S1["Step 1: Offers a structure that suits design work; accepts large images and video<br/>System: PRJ-F01, PLT-F06<br/>Actor: Adds three projects with problem, role, process an<br/>Feature(s): No feature ID stated"]
  S1 --> S2["Step 2: Shows only a safe summary, and asks her to confirm that she may share the rest<br/>System: PRJ-F01, PRO-F05<br/>Actor: Marks one project as confidential<br/>Feature(s): No feature ID stated"]
  S2 --> S3["Step 3: Shows confirmed credit for each person<br/>System: PRJ-F04<br/>Actor: Asks co-workers to confirm roles<br/>Feature(s): No feature ID stated"]
  S3 --> S4["Step 4: Gives a readable address and a preview on phone and desktop<br/>System: PRJ-F02, PRO-F06<br/>Actor: Arranges a portfolio page<br/>Feature(s): No feature ID stated"]
  S4 --> S5["Step 5: Collects structured comments from people she picks<br/>System: PRJ-F06<br/>Actor: Asks for critique<br/>Feature(s): No feature ID stated"]
  S5 --> S6["Step 6: Saves drafts, adds image descriptions, handles sources<br/>System: SOC-F06, SOC-F03, SOC-F10<br/>Actor: Publishes an article and a short series<br/>Feature(s): No feature ID stated"]
  S6 --> S7["Step 7: Shows audience figures in groups of at least 10; readers subscribe by choice<br/>System: SOC-F07, SOC-F10, SOC-F08<br/>Actor: Grows readers and starts a newsletter<br/>Feature(s): No feature ID stated"]
  S7 --> S8["Step 8: Opens a message request that names the project it is about<br/>System: MSG-F02, PRO-F07<br/>Actor: Gets an enquiry<br/>Feature(s): No feature ID stated"]
  E -.-> ALT["Alternative entry: She sells a short course from her series (UJ-08) or a paid community (COM-F07)."]
  ALT -.-> S1
  S8 -.-> FAIL["Failure/recovery scenario: Someone copies her work. She reports it from the project, states her claim, and the copy is limited while a person reviews (TRS-F01, TRS-F02). The other person can answer and appeal."]
  FAIL --> REC["Recovery is limited to the documented path above; unresolved timing/destination remains OPEN"]
  S8 --> Z["End state: A living portfolio, an audience she can reach, and enquiries."]
  Z --> DONE([Journey outcome])
```

### Feature-to-screen mapping

No feature IDs were stated in the journey table; retain as an open mapping rather than inventing features.

## UJ-08 — Instructor earns

**Person/situation:** Dr. Iyer taught accounting for 15 years and wants to reach learners beyond one city. Video editing is new, and earlier platforms gave little information about payment.  
**Goal:** A course that people finish and that pays predictably.  
**Entry:** 'Teach on TalentSphere' on a course page. / Step / What the person does / What the system does / Features / Moment that matters / / --- / --- / --- / --- / --- / / 1 / Adds the instruct  
**Steps:** 9 · **Release(s):** R2 for the whole path. R3 adds cohorts and live sessions.  
**Main alternative:** He runs a dated group with live classes (LRN-F08, LRN-F09), with a higher price and more contact.  
**Failure/recovery:** The payout account name does not match his identity. The payout is held, not lost. He sees the reason, what to send and when the next payout runs. If a course receives many refund requests, he sees the stated reasons before any action is taken on the course.  
**End state:** A published, reviewed course; a payout; learners with certificates.  
**Success evidence:** Time from first draft to published; completion rate; unanswered questions over 48 hours; payouts correct at first run; instructors who publish a second course.

```mermaid
flowchart TD
  A([UJ-08 start]) --> E["Entry: 'Teach on TalentSphere' on a course page. / Step / What the person does / What the system does / Features / Moment "]
  E --> S1["Step 1: Explains quality rules, commission, payout timing and rights before asking for data<br/>System: IDN-F05, LRN-F13, PAY-F06<br/>Actor: Adds the instructor capability<br/>Feature(s): No feature ID stated"]
  S1 --> S2["Step 2: Uses verified employment or education if he has it<br/>System: CRD-F05, CRD-F04<br/>Actor: Proves identity and expertise<br/>Feature(s): No feature ID stated"]
  S2 --> S3["Step 3: Asks what a learner will be able to do and links it to skills<br/>System: LRN-F11, SKL-F01<br/>Actor: Plans outcomes and structure<br/>Feature(s): No feature ID stated"]
  S3 --> S4["Step 4: Makes captions as a draft for him to correct; saves versions<br/>System: LRN-F11, PLT-F06, LRN-F04, ASM-F05<br/>Actor: Uploads videos and writes tests<br/>Feature(s): No feature ID stated"]
  S4 --> S5["Step 5: Checks against published criteria; gives each finding a place and a reason<br/>System: LRN-F12<br/>Actor: Submits for review<br/>Feature(s): No feature ID stated"]
  S5 --> S6["Step 6: Shows what he receives for each sale after commission and tax<br/>System: PAY-F01, LRN-F02<br/>Actor: Sets a price and publishes<br/>Feature(s): No feature ID stated"]
  S6 --> S7["Step 7: Puts the oldest unanswered questions first<br/>System: LRN-F10, LRN-F05, LRN-F13<br/>Actor: Answers questions and grades<br/>Feature(s): No feature ID stated"]
  S7 --> S8["Step 8: Shows where learners stop or fail, in groups of at least 10<br/>System: LRN-F16, LRN-F14<br/>Actor: Improves weak lessons<br/>Feature(s): No feature ID stated"]
  S8 --> S9["Step 9: Shows every order, deduction and tax document<br/>System: PAY-F06, PAY-F09<br/>Actor: Receives the payout<br/>Feature(s): No feature ID stated"]
  E -.-> ALT["Alternative entry: He runs a dated group with live classes (LRN-F08, LRN-F09), with a higher price and more contact."]
  ALT -.-> S1
  S9 -.-> FAIL["Failure/recovery scenario: The payout account name does not match his identity. The payout is held, not lost. He sees the reason, what to send and when the next payout runs. If a course receives many refund requests, "]
  FAIL --> REC["Recovery is limited to the documented path above; unresolved timing/destination remains OPEN"]
  S9 --> Z["End state: A published, reviewed course; a payout; learners with certificates."]
  Z --> DONE([Journey outcome])
```

### Feature-to-screen mapping

No feature IDs were stated in the journey table; retain as an open mapping rather than inventing features.

## UJ-09 — Mentor guides

**Person/situation:** Nisha is a product manager with 12 years of experience. She gives advice in private messages, for free, at odd hours, to people who do not always turn up.  
**Goal:** Help the right people within limits she sets, and be paid when she wants to be.  
**Entry:** The 'Mentor' capability in her menu. / Step / What the person does / What the system does / Features / Moment that matters / / --- / --- / --- / --- / --- / / 1 / States topics, formats  
**Steps:** 7 · **Release(s):** R3 for the whole path. R4 adds programmes and group sessions.  
**Main alternative:** She joins a programme run by a university or company, or holds group office hours (MNT-F05, MNT-F06).  
**Failure/recovery:** The mentee does not appear. After the waiting time (config, 15 minutes) she marks the absence. The published rule decides payment, and the mentee can dispute it. If a mentee behaves badly she can end the session at once and report it from the room.  
**End state:** Completed sessions within her limits, honest feedback, correct payment.  
**Success evidence:** Share of bookings held; mentees who complete at least one agreed action; mentors active after 90 days; conduct reports per 1,000 sessions and time to first action.

```mermaid
flowchart TD
  A([UJ-09 start]) --> E["Entry: The 'Mentor' capability in her menu. / Step / What the person does / What the system does / Features / Moment that "]
  E --> S1["Step 1: Connects each topic to her evidence<br/>System: MNT-F01, SKL-F03<br/>Actor: States topics, formats, limits and price, includin<br/>Feature(s): No feature ID stated"]
  S1 --> S2["Step 2: Explains why and shows the code of conduct<br/>System: CRD-F05, MNT-F07<br/>Actor: Passes identity and conduct checks<br/>Feature(s): No feature ID stated"]
  S2 --> S3["Step 3: Reads busy times from her calendar and keeps gaps and a weekly limit<br/>System: MNT-F03, PLT-F11<br/>Actor: Sets free times<br/>Feature(s): No feature ID stated"]
  S3 --> S4["Step 4: Lets her accept, suggest another time or decline without giving a private reason<br/>System: MNT-F03<br/>Actor: Receives a booking with a prepared question<br/>Feature(s): No feature ID stated"]
  S4 --> S5["Step 5: Opens the room, keeps time, offers shared notes; records only if both agree<br/>System: MNT-F04, PLT-F11<br/>Actor: Holds the session<br/>Feature(s): No feature ID stated"]
  S5 --> S6["Step 6: Sends the mentee's actions to the mentee's plan if the mentee wants it<br/>System: MNT-F04, CAR-F03<br/>Actor: Agrees actions<br/>Feature(s): No feature ID stated"]
  S6 --> S7["Step 7: Shows feedback after both sides have answered or the time is over; releases the money<br/>System: MNT-F07, PAY-F06<br/>Actor: Reads feedback and is paid<br/>Feature(s): No feature ID stated"]
  E -.-> ALT["Alternative entry: She joins a programme run by a university or company, or holds group office hours (MNT-F05, MNT-F06)."]
  ALT -.-> S1
  S7 -.-> FAIL["Failure/recovery scenario: The mentee does not appear. After the waiting time (config, 15 minutes) she marks the absence. The published rule decides payment, and the mentee can dispute it. If a mentee behaves badly sh"]
  FAIL --> REC["Recovery is limited to the documented path above; unresolved timing/destination remains OPEN"]
  S7 --> Z["End state: Completed sessions within her limits, honest feedback, correct payment."]
  Z --> DONE([Journey outcome])
```

### Feature-to-screen mapping

No feature IDs were stated in the journey table; retain as an open mapping rather than inventing features.

## UJ-10 — Mentee gets help

**Person/situation:** Karan, 23, failed two interviews and does not know why. Nobody in his family works in this field. He is nervous about asking a stranger.  
**Goal:** Clear, personal advice that he can act on this week.  
**Entry:** A suggestion in his plan: 'Practise an interview with someone who hires for this role.' / Step / What the person does / What the system does / Features / Moment that matters / / --- / -  
**Steps:** 8 · **Release(s):** R3.  
**Main alternative:** He cannot pay. He uses free mentors, peer mock interviews (ASM-F11) or a community question (COM-F03).  
**Failure/recovery:** The mentor cancels two hours before. He gets a full refund without asking, an apology in plain words, and three other mentors with a free time in the same week.  
**End state:** Actions in the plan and at least one done.  
**Success evidence:** Time from need to booked session; completed actions; next interview outcome if reported; refunds paid without a support request.

```mermaid
flowchart TD
  A([UJ-10 start]) --> E["Entry: A suggestion in his plan: 'Practise an interview with someone who hires for this role.' / Step / What the person do"]
  E --> S1["Step 1: Explains why it is made and shows free and paid options together<br/>System: MNT-F02, PLT-F04<br/>Actor: Opens the suggestion<br/>Feature(s): No feature ID stated"]
  S1 --> S2["Step 2: Shows evidence, limits and next free time for each mentor<br/>System: MNT-F02<br/>Actor: Filters by role, language, price and time<br/>Feature(s): No feature ID stated"]
  S2 --> S3["Step 3: Offers prompts such as 'What did you try?'<br/>System: MNT-F03<br/>Actor: Writes one question<br/>Feature(s): No feature ID stated"]
  S3 --> S4["Step 4: Shows full price, cancellation rule and local time before payment<br/>System: MNT-F03, PAY-F02<br/>Actor: Books and pays<br/>Feature(s): No feature ID stated"]
  S4 --> S5["Step 5: Lets him pick each item and end access after the session<br/>System: MNT-F04, PRO-F05, ASM-F11<br/>Actor: Shares his résumé and a mock interview result<br/>Feature(s): No feature ID stated"]
  S5 --> S6["Step 6: Tests sound first; works by voice only on a weak connection<br/>System: PLT-F11, PLT-F08<br/>Actor: Attends<br/>Feature(s): No feature ID stated"]
  S6 --> S7["Step 7: Puts them in his plan with dates he chooses<br/>System: MNT-F04, CAR-F03<br/>Actor: Gets three actions<br/>Feature(s): No feature ID stated"]
  S7 --> S8["Step 8: Asks about usefulness and conduct separately, conduct in private<br/>System: MNT-F07<br/>Actor: Gives feedback<br/>Feature(s): No feature ID stated"]
  E -.-> ALT["Alternative entry: He cannot pay. He uses free mentors, peer mock interviews (ASM-F11) or a community question (COM-F03)."]
  ALT -.-> S1
  S8 -.-> FAIL["Failure/recovery scenario: The mentor cancels two hours before. He gets a full refund without asking, an apology in plain words, and three other mentors with a free time in the same week."]
  FAIL --> REC["Recovery is limited to the documented path above; unresolved timing/destination remains OPEN"]
  S8 --> Z["End state: Actions in the plan and at least one done."]
  Z --> DONE([Journey outcome])
```

### Feature-to-screen mapping

No feature IDs were stated in the journey table; retain as an open mapping rather than inventing features.

## UJ-11 — Freelancer

**Person/situation:** Dev builds web shops. Twice, clients changed the scope and paid late.  
**Goal:** Good work, clear scope, certain payment.  
**Entry:** The freelancer capability, with his portfolio already on the platform. / Step / What the person does / What the system does / Features / Moment that matters / / --- / --- / --- / --- /   
**Steps:** 9 · **Release(s):** R5.  
**Main alternative:** The client is a company that buys with a purchase order; billing uses organization terms (PAY-F05).  
**Failure/recovery:** The client rejects the work without a reason. The system asks for a reason tied to the agreed criteria. If they do not agree, either side opens a dispute (FRL-F06): the money stays secured, both give evidence, and a named staff member decides by the published rule.  
**End state:** Completed contract, money received, client-confirmed evidence.  
**Success evidence:** Contracts completed without dispute; days from acceptance to payout; changes agreed in writing; repeat clients.

```mermaid
flowchart TD
  A([UJ-11 start]) --> E["Entry: The freelancer capability, with his portfolio already on the platform. / Step / What the person does / What the sys"]
  E --> S1["Step 1: Reuses projects and evidence<br/>System: FRL-F01, PRJ-F02, SKL-F03<br/>Actor: Creates two packages with scope, price and what is<br/>Feature(s): No feature ID stated"]
  S1 --> S2["Step 2: Shows the client's verification, history and whether payment is set up<br/>System: FRL-F02, MSG-F03<br/>Actor: Finds a brief and asks a question<br/>Feature(s): No feature ID stated"]
  S2 --> S3["Step 3: Gives a structure: understanding, milestones, price, dates<br/>System: FRL-F03<br/>Actor: Sends a proposal<br/>Feature(s): No feature ID stated"]
  S3 --> S4["Step 4: Shows both sides the same summary; both accept<br/>System: FRL-F04<br/>Actor: Agrees the contract<br/>Feature(s): No feature ID stated"]
  S4 --> S5["Step 5: Says clearly 'Payment secured. You can start'<br/>System: FRL-F05, PAY-F07<br/>Actor: Waits for the money to be secured<br/>Feature(s): No feature ID stated"]
  S5 --> S6["Step 6: Starts the review time (config) and reminds the client<br/>System: FRL-F04<br/>Actor: Delivers a milestone<br/>Feature(s): No feature ID stated"]
  S6 --> S7["Step 7: Turns it into a change with price and date that both accept<br/>System: FRL-F04<br/>Actor: Handles a change request<br/>Feature(s): No feature ID stated"]
  S7 --> S8["Step 8: Releases the money, issues the tax document, records evidence if the client agrees<br/>System: FRL-F05, PAY-F09, SKL-F03<br/>Actor: Is accepted and paid<br/>Feature(s): No feature ID stated"]
  S8 --> S9["Step 9: Reveals both together<br/>System: FRL-F07<br/>Actor: Exchanges reviews<br/>Feature(s): No feature ID stated"]
  E -.-> ALT["Alternative entry: The client is a company that buys with a purchase order; billing uses organization terms (PAY-F05)."]
  ALT -.-> S1
  S9 -.-> FAIL["Failure/recovery scenario: The client rejects the work without a reason. The system asks for a reason tied to the agreed criteria. If they do not agree, either side opens a dispute (FRL-F06): the money stays secured, "]
  FAIL --> REC["Recovery is limited to the documented path above; unresolved timing/destination remains OPEN"]
  S9 --> Z["End state: Completed contract, money received, client-confirmed evidence."]
  Z --> DONE([Journey outcome])
```

### Feature-to-screen mapping

No feature IDs were stated in the journey table; retain as an open mapping rather than inventing features.

## UJ-12 — Consultant or expert

**Person/situation:** Mrs. Banerjee retired from quality management and advises small factories. Her clients come from word of mouth.  
**Goal:** Be known for a narrow field, and be paid for short advice and longer projects.  
**Entry:** A question in a professional community that she can answer well. / Step / What the person does / What the system does / Features / Moment that matters / / --- / --- / --- / --- / --- /   
**Steps:** 6 · **Release(s):** R3: steps 1 to 3, 6. R5: steps 4, 5.  
**Main alternative:** A company invites her to teach its staff (ORG-F08) or to judge a competition (EVT-F05).  
**Failure/recovery:** Advice in a public answer is wrong or unsafe. Other members can mark it as disputed with a source; she can correct it with a visible edit note.  
**End state:** Regular, paid work in one field with public proof.  
**Success evidence:** Accepted answers; sessions that lead to a contract; repeat clients; corrections made openly.

```mermaid
flowchart TD
  A([UJ-12 start]) --> E["Entry: A question in a professional community that she can answer well. / Step / What the person does / What the system do"]
  E --> S1["Step 1: Shows her verified background beside the answer, if she allows it<br/>System: COM-F03, CRD-F04<br/>Actor: Answers questions<br/>Feature(s): No feature ID stated"]
  S1 --> S2["Step 2: Links both to her topic and profile<br/>System: SOC-F06, EVT-F04<br/>Actor: Publishes an article and speaks at a webinar<br/>Feature(s): No feature ID stated"]
  S2 --> S3["Step 3: Uses the mentor offering 'expert advice'<br/>System: MNT-F01, MNT-F03<br/>Actor: Offers paid advice sessions<br/>Feature(s): No feature ID stated"]
  S3 --> S4["Step 4: Creates a proposal from the session's agreed actions<br/>System: FRL-F01, FRL-F03, FRL-F04<br/>Actor: Turns a session into a project<br/>Feature(s): No feature ID stated"]
  S4 --> S5["Step 5: Manages milestones, payment and tax documents<br/>System: FRL-F05, PAY-F09<br/>Actor: Delivers and invoices<br/>Feature(s): No feature ID stated"]
  S5 --> S6["Step 6: Asks for a written recommendation with a stated relationship<br/>System: PRO-F08, FRL-F07<br/>Actor: Collects references<br/>Feature(s): No feature ID stated"]
  E -.-> ALT["Alternative entry: A company invites her to teach its staff (ORG-F08) or to judge a competition (EVT-F05)."]
  ALT -.-> S1
  S6 -.-> FAIL["Failure/recovery scenario: Advice in a public answer is wrong or unsafe. Other members can mark it as disputed with a source; she can correct it with a visible edit note."]
  FAIL --> REC["Recovery is limited to the documented path above; unresolved timing/destination remains OPEN"]
  S6 --> Z["End state: Regular, paid work in one field with public proof."]
  Z --> DONE([Journey outcome])
```

### Feature-to-screen mapping

No feature IDs were stated in the journey table; retain as an open mapping rather than inventing features.

## UJ-13 — Founder

**Person/situation:** Tanvi, 24, has an idea for repairing farm equipment through local workshops. She has sales skills and no technical partner.  
**Goal:** Learn quickly whether the idea works and find a co-founder she can trust.  
**Entry:** An incubator's event page. / Step / What the person does / What the system does / Features / Moment that matters / / --- / --- / --- / --- / --- / / 1 / Creates a private venture / Asks  
**Steps:** 8 · **Release(s):** R5.  
**Main alternative:** The test shows that the idea does not work. She closes the venture with a short record. Skills and confirmed work stay in her profile.  
**Failure/recovery:** The co-founder leaves. Access ends at once, contributions stay credited, and the workspace shows what was agreed in writing. The platform gives no legal advice and says so.  
**End state:** A tested idea with a team, or an early, cheap and well-recorded stop.  
**Success evidence:** Ventures with at least one assumption tested; trials that lead to a team; time to the first hire; closed ventures with a recorded reason.

```mermaid
flowchart TD
  A([UJ-13 start]) --> E["Entry: An incubator's event page. / Step / What the person does / What the system does / Features / Moment that matters / "]
  E --> S1["Step 1: Asks for the problem, who has it, and the riskiest assumption<br/>System: VEN-F01<br/>Actor: Creates a private venture<br/>Feature(s): No feature ID stated"]
  S1 --> S2["Step 2: Records result and decision for each<br/>System: VEN-F01<br/>Actor: Plans small tests<br/>Feature(s): No feature ID stated"]
  S2 --> S3["Step 3: Asks about time, money, place and working style; explains each suggestion<br/>System: VEN-F02<br/>Actor: States what she offers and seeks in a co-founder<br/>Feature(s): No feature ID stated"]
  S3 --> S4["Step 4: Opens threads; shares venture details in steps that she controls<br/>System: MSG-F02, VEN-F02<br/>Actor: Talks to three people<br/>Feature(s): No feature ID stated"]
  S4 --> S5["Step 5: Uses a shared project with roles and milestones<br/>System: PRJ-F05, VEN-F01<br/>Actor: Starts a 30-day trial project with one person<br/>Feature(s): No feature ID stated"]
  S5 --> S6["Step 6: Reuses venture facts in the application<br/>System: VEN-F03, MNT-F05<br/>Actor: Applies to an incubator<br/>Feature(s): No feature ID stated"]
  S6 --> S7["Step 7: Creates a verified organization and a first job<br/>System: ORG-F01, ORG-F05, JOB-F01<br/>Actor: Hires her first employee<br/>Feature(s): No feature ID stated"]
  S7 --> S8["Step 8: Shares a page with chosen people; no investment is offered or taken<br/>System: VEN-F04<br/>Actor: Shows progress to supporters<br/>Feature(s): No feature ID stated"]
  E -.-> ALT["Alternative entry: The test shows that the idea does not work. She closes the venture with a short record. Skills and confirmed work stay in her profile."]
  ALT -.-> S1
  S8 -.-> FAIL["Failure/recovery scenario: The co-founder leaves. Access ends at once, contributions stay credited, and the workspace shows what was agreed in writing. The platform gives no legal advice and says so."]
  FAIL --> REC["Recovery is limited to the documented path above; unresolved timing/destination remains OPEN"]
  S8 --> Z["End state: A tested idea with a team, or an early, cheap and well-recorded stop."]
  Z --> DONE([Journey outcome])
```

### Feature-to-screen mapping

No feature IDs were stated in the journey table; retain as an open mapping rather than inventing features.

## UJ-14 — Startup or small business hires

**Person/situation:** Mr. Shah runs a firm of 14 people. He hires twice a year and has no recruiter. The last time he received 300 applications by email.  
**Goal:** A good person within a month, with a few hours of work a week.  
**Entry:** 'Post a job' on the public page. / Step / What the person does / What the system does / Features / Moment that matters / / --- / --- / --- / --- / --- / / 1 / Writes the job / Offers a   
**Steps:** 9 · **Release(s):** R1: all steps except the test. R2: tests, candidate search, promotion.  
**Main alternative:** Too few people apply. He sees which requirement excludes most people, can search people who chose to be found (REC-F09, R2), or pays for a clearly marked promotion (JOB-F10, R2).  
**Failure/recovery:** Verification fails because a document does not match. He gets the exact reason, a way to correct it and a person to ask. If he forgets to answer candidates, reminders grow more visible to him, and candidates see that the date has passed.  
**End state:** One accepted offer; every other applicant answered; job closed.  
**Success evidence:** Time from first visit to published job; days to accepted offer; share of applicants with a final answer; employers who return for a second job.

```mermaid
flowchart TD
  A([UJ-14 start]) --> E["Entry: 'Post a job' on the public page. / Step / What the person does / What the system does / Features / Moment that matt"]
  E --> S1["Step 1: Offers a structure and skill suggestions; saves a draft before any check<br/>System: ORG-F01, JOB-F01, SKL-F06<br/>Actor: Writes the job<br/>Feature(s): No feature ID stated"]
  S1 --> S2["Step 2: Explains why it is required and what happens if he gives a reason instead<br/>System: JOB-F01<br/>Actor: Adds pay<br/>Feature(s): No feature ID stated"]
  S2 --> S3["Step 3: Asks for the least documents; says how long it takes; keeps the draft<br/>System: ORG-F05<br/>Actor: Proves that the firm is real<br/>Feature(s): No feature ID stated"]
  S3 --> S4["Step 4: Shows the post as candidates see it, and a link to share<br/>System: JOB-F01, ORG-F06<br/>Actor: Publishes<br/>Feature(s): No feature ID stated"]
  S4 --> S5["Step 5: Shows answers and evidence for each requirement; order is by date unless he picks another, and <br/>System: REC-F02, REC-F03, SKL-F03<br/>Actor: Reads applications<br/>Feature(s): No feature ID stated"]
  S5 --> S6["Step 6: Offers times; keeps the test proportionate<br/>System: REC-F05, REC-F04<br/>Actor: Invites five, sends a short test to two<br/>Feature(s): No feature ID stated"]
  S6 --> S7["Step 7: Both write a scorecard before seeing the other's<br/>System: REC-F06<br/>Actor: Interviews with a colleague<br/>Feature(s): No feature ID stated"]
  S7 --> S8["Step 8: Prepares a clear offer; he sends it in his own name<br/>System: REC-F07<br/>Actor: Makes an offer<br/>Feature(s): No feature ID stated"]
  S8 --> S9["Step 9: Suggests a respectful message for each group; he confirms<br/>System: REC-F08<br/>Actor: Answers everyone else<br/>Feature(s): No feature ID stated"]
  E -.-> ALT["Alternative entry: Too few people apply. He sees which requirement excludes most people, can search people who chose to be found (REC-F09, R2), or pays for a clearly marked promotion (JOB-F10, R2)."]
  ALT -.-> S1
  S9 -.-> FAIL["Failure/recovery scenario: Verification fails because a document does not match. He gets the exact reason, a way to correct it and a person to ask. If he forgets to answer candidates, reminders grow more visible to hi"]
  FAIL --> REC["Recovery is limited to the documented path above; unresolved timing/destination remains OPEN"]
  S9 --> Z["End state: One accepted offer; every other applicant answered; job closed."]
  Z --> DONE([Journey outcome])
```

### Feature-to-screen mapping

No feature IDs were stated in the journey table; retain as an open mapping rather than inventing features.

## UJ-15 — Enterprise hires

**Person/situation:** Ms. Fernandes leads recruiting for 6,000 employees in five countries. She answers to finance for headcount, to managers for speed and to legal for fairness.  
**Goal:** Fill approved positions quickly, with decisions that can be explained later.  
**Entry:** A procurement decision and a set-up project. / Step / What the person does / What the system does / Features / Moment that matters / / --- / --- / --- / --- / --- / / 1 / Connects compa  
**Steps:** 10 · **Release(s):** R4. A single team can start with UJ-14 in R1.  
**Main alternative:** A country has different rules. The unit uses its own policy version, questions and retention.  
**Failure/recovery:** The HR system refuses the hand-over. The hire stays 'waiting for hand-over' with the reason; the retry cannot create a second employee.  
**End state:** Position filled, record complete, access correct.  
**Success evidence:** Days from approval to accepted offer; share of decisions with complete scorecards; selection rates by group where lawful and above the group limit; failed hand-overs.

```mermaid
flowchart TD
  A([UJ-15 start]) --> E["Entry: A procurement decision and a set-up project. / Step / What the person does / What the system does / Features / Mome"]
  E --> S1["Step 1: Creates, changes and removes users from the company directory<br/>System: IDN-F10, ORG-F02, ORG-F03<br/>Actor: Connects company sign-in and people<br/>Feature(s): No feature ID stated"]
  S1 --> S2["Step 2: Applies retention, pay-range and approval rules by unit<br/>System: ORG-F03, ORG-F04, IDN-F06<br/>Actor: Sets units, roles and policies<br/>Feature(s): No feature ID stated"]
  S2 --> S3["Step 3: Routes the request to the right approvers<br/>System: REC-F01<br/>Actor: A manager asks for a position<br/>Feature(s): No feature ID stated"]
  S3 --> S4["Step 4: Fills stages, questions and scorecards for the job family<br/>System: REC-F11, JOB-F01, JOB-F12<br/>Actor: Recruiter uses a template<br/>Feature(s): No feature ID stated"]
  S4 --> S5["Step 5: Publishes to employees for the policy period<br/>System: ORG-F10<br/>Actor: Offers it internally first<br/>Feature(s): No feature ID stated"]
  S5 --> S6["Step 6: Combines applications, pools and referrals with stated source<br/>System: REC-F09, REC-F10, JOB-F11, REC-F04<br/>Actor: Finds and assesses people<br/>Feature(s): No feature ID stated"]
  S6 --> S7["Step 7: Collects independent scorecards; the live room keeps notes<br/>System: REC-F05, REC-F06, ASM-F12<br/>Actor: A panel interviews<br/>Feature(s): No feature ID stated"]
  S7 --> S8["Step 8: Records who decided, on what evidence, and when<br/>System: REC-F06, REC-F07<br/>Actor: Manager decides, approver confirms the offer<br/>Feature(s): No feature ID stated"]
  S8 --> S9["Step 9: Sends one record to the HR system<br/>System: REC-F14<br/>Actor: Hands over the hire<br/>Feature(s): No feature ID stated"]
  S9 --> S10["Step 10: Shows speed, source and fairness measures with group limits<br/>System: REC-F12, ORG-F11<br/>Actor: Reviews the process<br/>Feature(s): No feature ID stated"]
  E -.-> ALT["Alternative entry: A country has different rules. The unit uses its own policy version, questions and retention."]
  ALT -.-> S1
  S10 -.-> FAIL["Failure/recovery scenario: The HR system refuses the hand-over. The hire stays 'waiting for hand-over' with the reason; the retry cannot create a second employee."]
  FAIL --> REC["Recovery is limited to the documented path above; unresolved timing/destination remains OPEN"]
  S10 --> Z["End state: Position filled, record complete, access correct."]
  Z --> DONE([Journey outcome])
```

### Feature-to-screen mapping

No feature IDs were stated in the journey table; retain as an open mapping rather than inventing features.

## UJ-16 — Agency recruits for clients

**Person/situation:** Pooja works at a recruitment agency with nine clients. Two clients once claimed the same candidate, and a candidate was sent without being asked.  
**Goal:** Place people quickly, with clear agreement from clients and candidates.  
**Entry:** The agency's organization context. / Step / What the person does / What the system does / Features / Moment that matters / / --- / --- / --- / --- / --- / / 1 / Opens a client workspace  
**Steps:** 7 · **Release(s):** R4.  
**Main alternative:** The client uses another recruiting system. The agency works in its own workspace and shares a link with the client's reviewer.  
**Failure/recovery:** The client ends the agreement. Access ends on the agreed date; candidates are told who still holds their data; the agency keeps only what its own legal basis allows.  
**End state:** Placement made with written consent and undisputed ownership.  
**Success evidence:** Submissions with recorded consent, which must be all; ownership conflicts; time to submission; placements per role.

```mermaid
flowchart TD
  A([UJ-16 start]) --> E["Entry: The agency's organization context. / Step / What the person does / What the system does / Features / Moment that ma"]
  E --> S1["Step 1: Limits what the agency may do and until when<br/>System: REC-F13, IDN-F06, ORG-F03<br/>Actor: Opens a client workspace after the client agrees<br/>Feature(s): No feature ID stated"]
  S1 --> S2["Step 2: Works in the client's job or posts for the client, always naming that an agency is acting<br/>System: JOB-F01, REC-F13<br/>Actor: Takes a role<br/>Feature(s): No feature ID stated"]
  S2 --> S3["Step 3: Shows only people who agreed to be found by agencies<br/>System: REC-F09, PRO-F07<br/>Actor: Finds suitable people<br/>Feature(s): No feature ID stated"]
  S3 --> S4["Step 4: Records consent for this client and this role, with an end date<br/>System: REC-F13, IDN-F07, MSG-F02<br/>Actor: Asks the person before sending<br/>Feature(s): No feature ID stated"]
  S4 --> S5["Step 5: Checks for an earlier submission and applies the ownership rule<br/>System: REC-F13<br/>Actor: Submits<br/>Feature(s): No feature ID stated"]
  S5 --> S6["Step 6: Keeps candidate and client status in step<br/>System: REC-F02, REC-F08, JOB-F06<br/>Actor: Follows and informs<br/>Feature(s): No feature ID stated"]
  S6 --> S7["Step 7: Records the outcome for the agency's own reports and invoice<br/>System: REC-F12, REC-F13<br/>Actor: Closes the placement<br/>Feature(s): No feature ID stated"]
  E -.-> ALT["Alternative entry: The client uses another recruiting system. The agency works in its own workspace and shares a link with the client's reviewer."]
  ALT -.-> S1
  S7 -.-> FAIL["Failure/recovery scenario: The client ends the agreement. Access ends on the agreed date; candidates are told who still holds their data; the agency keeps only what its own legal basis allows."]
  FAIL --> REC["Recovery is limited to the documented path above; unresolved timing/destination remains OPEN"]
  S7 --> Z["End state: Placement made with written consent and undisputed ownership."]
  Z --> DONE([Journey outcome])
```

### Feature-to-screen mapping

No feature IDs were stated in the journey table; retain as an open mapping rather than inventing features.

## UJ-17 — Institution runs placement

**Person/situation:** Prof. Reddy runs placement for 1,200 students with one assistant, several spreadsheets and a phone that rings all day.  
**Goal:** A fair season with accurate figures and fewer urgent calls.  
**Entry:** The institution's organization context, before the season. / Step / What the person does / What the system does / Features / Moment that matters / / --- / --- / --- / --- / --- / / 1 /   
**Steps:** 9 · **Release(s):** R3: whole path with basic employer contacts; programme mentoring in step 8 and full employer relations in R4.  
**Main alternative:** Internships are part of the degree. He uses agreements, check-ins and evaluations (CAM-F02, CAM-F03).  
**Failure/recovery:** An employer cancels on the morning of the drive. One action informs all registered students, releases rooms and slots, and restores eligibility used by the drive.  
**End state:** Season closed, offers confirmed, report published, employers ready to return.  
**Success evidence:** Eligible students taking part; hours of staff work per drive, asked in a survey; errors found in the published report; employers returning next year.

```mermaid
flowchart TD
  A([UJ-17 start]) --> E["Entry: The institution's organization context, before the season. / Step / What the person does / What the system does / F"]
  E --> S1["Step 1: Shows each faulty row with its reason; imports the correct rows; can undo the import<br/>System: ORG-F07, ORG-F02<br/>Actor: Imports programmes, batches and students<br/>Feature(s): No feature ID stated"]
  S1 --> S2["Step 2: Turns eligibility and one-offer rules into settings with an example of their effect<br/>System: CAM-F05<br/>Actor: Writes the placement rules<br/>Feature(s): No feature ID stated"]
  S2 --> S3["Step 3: Keeps contacts, history and visit dates<br/>System: CAM-F07, MSG-F03<br/>Actor: Invites employers<br/>Feature(s): No feature ID stated"]
  S3 --> S4["Step 4: Uses the employer's own hiring steps; both see the same rounds<br/>System: CAM-F05, REC-F02<br/>Actor: Creates a drive with an employer<br/>Feature(s): No feature ID stated"]
  S4 --> S5["Step 5: Shows eligible students, those not eligible and why<br/>System: CAM-F05, CAM-F06<br/>Actor: Opens registration<br/>Feature(s): No feature ID stated"]
  S5 --> S6["Step 6: Shows rooms, slots, absences and late changes on one screen<br/>System: CAM-F05, REC-F05, PLT-F01<br/>Actor: Runs the day<br/>Feature(s): No feature ID stated"]
  S6 --> S7["Step 7: Applies the one-offer rule with a preview<br/>System: CAM-F05, REC-F07<br/>Actor: Records results and offers<br/>Feature(s): No feature ID stated"]
  S7 --> S8["Step 8: Suggests help for a group: practice, courses, mentors<br/>System: LRN-F16, MNT-F05, CAR-F02<br/>Actor: Finds students without an offer<br/>Feature(s): No feature ID stated"]
  S8 --> S9["Step 9: Uses stated definitions and hides groups under 10<br/>System: CAM-F08<br/>Actor: Publishes the report<br/>Feature(s): No feature ID stated"]
  E -.-> ALT["Alternative entry: Internships are part of the degree. He uses agreements, check-ins and evaluations (CAM-F02, CAM-F03)."]
  ALT -.-> S1
  S9 -.-> FAIL["Failure/recovery scenario: An employer cancels on the morning of the drive. One action informs all registered students, releases rooms and slots, and restores eligibility used by the drive."]
  FAIL --> REC["Recovery is limited to the documented path above; unresolved timing/destination remains OPEN"]
  S9 --> Z["End state: Season closed, offers confirmed, report published, employers ready to return."]
  Z --> DONE([Journey outcome])
```

### Feature-to-screen mapping

No feature IDs were stated in the journey table; retain as an open mapping rather than inventing features.

## UJ-18 — Training provider sells programmes

**Person/situation:** A training firm with six trainers offers a 12-week course in accounts work. Its certificates are easy to copy, and companies ask for proof of results.  
**Goal:** Full groups, certificates that can be checked, and corporate buyers.  
**Entry:** An organization context of type training provider. / Step / What the person does / What the system does / Features / Moment that matters / / --- / --- / --- / --- / --- / / 1 / Creates   
**Steps:** 10 · **Release(s):** R2: steps 1 to 5, 8, 10. R3: steps 6, 7 with groups. R4: step 9.  
**Main alternative:** A sponsor pays for places with stated criteria (LRN-F20, PAY-F03).  
**Failure/recovery:** A certificate was issued to the wrong person. The firm revokes it with a reason; the check page shows 'revoked'; the holder is informed and can dispute it.  
**End state:** Completed group, checkable certificates, repeat buyers.  
**Success evidence:** Completion rate; credential checks by employers; refunds; corporate renewals.

```mermaid
flowchart TD
  A([UJ-18 start]) --> E["Entry: An organization context of type training provider. / Step / What the person does / What the system does / Features "]
  E --> S1["Step 1: Checks that it is real and may issue credentials<br/>System: ORG-F01, ORG-F05<br/>Actor: Creates and verifies the organization<br/>Feature(s): No feature ID stated"]
  S1 --> S2["Step 2: Gives each the smallest suitable role<br/>System: ORG-F02, IDN-F06<br/>Actor: Adds trainers and authors<br/>Feature(s): No feature ID stated"]
  S2 --> S3["Step 3: Links outcomes to skills and to the credential<br/>System: LRN-F07, LRN-F11, ASM-F05<br/>Actor: Builds a path from courses, tests and a final proj<br/>Feature(s): No feature ID stated"]
  S3 --> S4["Step 4: Shows the evidence level that the assessment method gives, and why<br/>System: CRD-F02, SKL-F03<br/>Actor: Defines the certificate<br/>Feature(s): No feature ID stated"]
  S4 --> S5["Step 5: Publishes outcomes, price, refund rule, and completion figures only when large enough<br/>System: LRN-F12, LRN-F02, PAY-F01<br/>Actor: Passes the review and publishes<br/>Feature(s): No feature ID stated"]
  S5 --> S6["Step 6: Manages schedule, live classes and attendance<br/>System: LRN-F08, LRN-F09<br/>Actor: Opens a dated group<br/>Feature(s): No feature ID stated"]
  S6 --> S7["Step 7: Points out inactivity early to the trainer<br/>System: LRN-F16<br/>Actor: Helps people at risk<br/>Feature(s): No feature ID stated"]
  S7 --> S8["Step 8: Signs, sends and allows correction<br/>System: LRN-F15, CRD-F02, CRD-F06<br/>Actor: Issues certificates<br/>Feature(s): No feature ID stated"]
  S8 --> S9["Step 9: Takes a purchase order, reports progress as agreed with learners<br/>System: PAY-F05, ORG-F08<br/>Actor: Sells seats to a company<br/>Feature(s): No feature ID stated"]
  S9 --> S10["Step 10: Splits the money correctly and gives tax documents<br/>System: PAY-F06, PAY-F09<br/>Actor: Is paid<br/>Feature(s): No feature ID stated"]
  E -.-> ALT["Alternative entry: A sponsor pays for places with stated criteria (LRN-F20, PAY-F03)."]
  ALT -.-> S1
  S10 -.-> FAIL["Failure/recovery scenario: A certificate was issued to the wrong person. The firm revokes it with a reason; the check page shows 'revoked'; the holder is informed and can dispute it."]
  FAIL --> REC["Recovery is limited to the documented path above; unresolved timing/destination remains OPEN"]
  S10 --> Z["End state: Completed group, checkable certificates, repeat buyers."]
  Z --> DONE([Journey outcome])
```

### Feature-to-screen mapping

No feature IDs were stated in the journey table; retain as an open mapping rather than inventing features.

## UJ-19 — Enterprise trains and moves staff

**Person/situation:** Mr. Mathew leads learning in a logistics company. A new system will change 400 jobs within a year.  
**Goal:** Move people into new roles inside the company instead of replacing them.  
**Entry:** The company's organization context. / Step / What the person does / What the system does / Features / Moment that matters / / --- / --- / --- / --- / --- / / 1 / Describes the new roles  
**Steps:** 8 · **Release(s):** R4.  
**Main alternative:** Mandatory safety training: due dates, reminders, proof for the auditor, and an equal alternative for people who need an adjustment.  
**Failure/recovery:** An employee declines to share skills. Nothing is inferred. The company sees 'not shared', and assigned mandatory training still works.  
**End state:** Roles filled from inside; a current skill picture made with agreement.  
**Success evidence:** Internal moves into the new roles; share of employees who chose to share skills; completion before the due date; employee trust in a yearly survey.

```mermaid
flowchart TD
  A([UJ-19 start]) --> E["Entry: The company's organization context. / Step / What the person does / What the system does / Features / Moment that m"]
  E --> S1["Step 1: Lists the skills with levels<br/>System: SKL-F06, ORG-F10<br/>Actor: Describes the new roles<br/>Feature(s): No feature ID stated"]
  S1 --> S2["Step 2: Tells each person what the company sees, why, and what it may not be used for<br/>System: ORG-F09, IDN-F07<br/>Actor: Invites employees to state their skills<br/>Feature(s): No feature ID stated"]
  S2 --> S3["Step 3: Shows groups of at least 10 only<br/>System: ORG-F11, ORG-F09<br/>Actor: Looks at gaps by unit<br/>Feature(s): No feature ID stated"]
  S3 --> S4["Step 4: Sends assignments with reason, time and due date<br/>System: ORG-F08, LRN-F07, PAY-F05<br/>Actor: Assigns a programme with licences<br/>Feature(s): No feature ID stated"]
  S4 --> S5["Step 5: Records evidence that belongs to the employee<br/>System: LRN-F03, ASM-F06, SKL-F03<br/>Actor: Employees learn and prove<br/>Feature(s): No feature ID stated"]
  S5 --> S6["Step 6: Suggests roles with reasons; the employee decides whether to show interest<br/>System: ORG-F10, CAR-F04<br/>Actor: Offers internal projects and roles<br/>Feature(s): No feature ID stated"]
  S6 --> S7["Step 7: Uses the ordinary hiring steps with a named decision<br/>System: REC-F02, REC-F06, REC-F07<br/>Actor: People move<br/>Feature(s): No feature ID stated"]
  S7 --> S8["Step 8: Shows cost, completion, moves and unknowns<br/>System: ORG-F11<br/>Actor: Reports to the board<br/>Feature(s): No feature ID stated"]
  E -.-> ALT["Alternative entry: Mandatory safety training: due dates, reminders, proof for the auditor, and an equal alternative for people who need an adjustment."]
  ALT -.-> S1
  S8 -.-> FAIL["Failure/recovery scenario: An employee declines to share skills. Nothing is inferred. The company sees 'not shared', and assigned mandatory training still works."]
  FAIL --> REC["Recovery is limited to the documented path above; unresolved timing/destination remains OPEN"]
  S8 --> Z["End state: Roles filled from inside; a current skill picture made with agreement."]
  Z --> DONE([Journey outcome])
```

### Feature-to-screen mapping

No feature IDs were stated in the journey table; retain as an open mapping rather than inventing features.

## UJ-20 — Community owner

**Person/situation:** Imran leads a volunteer group of 3,000 testers on a chat app. Good answers disappear in a day, and advertising drives people away.  
**Goal:** A calm place where knowledge stays.  
**Entry:** 'Create a community.' / Step / What the person does / What the system does / Features / Moment that matters / / --- / --- / --- / --- / --- / / 1 / Writes purpose and rules / Offers a s  
**Steps:** 8 · **Release(s):** R3: steps 1 to 7. R5: step 8.  
**Main alternative:** A private community for one institution, with membership from its records (ORG-F07, COM-F06).  
**Failure/recovery:** Imran must stop. He passes ownership to a named person who accepts. If no owner answers for 60 days (config), moderators are offered ownership and then members are asked; if nobody takes over, the community becomes read-only rather than being deleted.  
**End state:** Active members, reusable answers, fair rules.  
**Success evidence:** Share of questions with an accepted answer; time to first answer; returning members; removed posts upheld on appeal.

```mermaid
flowchart TD
  A([UJ-20 start]) --> E["Entry: 'Create a community.' / Step / What the person does / What the system does / Features / Moment that matters / / ---"]
  E --> S1["Step 1: Offers a short rule set; shows the listing conditions<br/>System: COM-F01<br/>Actor: Writes purpose and rules<br/>Feature(s): No feature ID stated"]
  S1 --> S2["Step 2: Suggests a few, not many<br/>System: COM-F02<br/>Actor: Creates spaces and starting threads<br/>Feature(s): No feature ID stated"]
  S2 --> S3["Step 3: Gives an invitation link and approval options<br/>System: COM-F01, PLT-F01<br/>Actor: Invites members<br/>Feature(s): No feature ID stated"]
  S3 --> S4["Step 4: Finds similar questions before posting; marks accepted answers<br/>System: COM-F03<br/>Actor: Members ask and answer<br/>Feature(s): No feature ID stated"]
  S4 --> S5["Step 5: Gives a queue, stated reasons and a second opinion<br/>System: COM-F05, TRS-F02<br/>Actor: Names moderators<br/>Feature(s): No feature ID stated"]
  S5 --> S6["Step 6: Keeps sources and authors<br/>System: COM-F04<br/>Actor: Turns good answers into guides<br/>Feature(s): No feature ID stated"]
  S6 --> S7["Step 7: Connects the event to the community<br/>System: EVT-F01, EVT-F04<br/>Actor: Holds a monthly event<br/>Feature(s): No feature ID stated"]
  S7 --> S8["Step 8: Shows what stays free; handles payment and cancellation<br/>System: COM-F07, PAY-F04<br/>Actor: Charges for a small premium group<br/>Feature(s): No feature ID stated"]
  E -.-> ALT["Alternative entry: A private community for one institution, with membership from its records (ORG-F07, COM-F06)."]
  ALT -.-> S1
  S8 -.-> FAIL["Failure/recovery scenario: Imran must stop. He passes ownership to a named person who accepts. If no owner answers for 60 days (config), moderators are offered ownership and then members are asked; if nobody takes over, the community becomes read-only rather than being deleted"]
  FAIL --> REC["Recovery is limited to the documented path above; unresolved timing/destination remains OPEN"]
  S8 --> Z["End state: Active members, reusable answers, fair rules."]
  Z --> DONE([Journey outcome])
```

### Feature-to-screen mapping

No feature IDs were stated in the journey table; retain as an open mapping rather than inventing features.

## UJ-21 — Event organizer

**Person/situation:** Ritika runs a 36-hour student hackathon with four sponsors and 60 teams. Last year judging ended in an argument.  
**Goal:** A smooth event with results that everyone accepts.  
**Entry:** Her organization context, 'Create event'. / Step / What the person does / What the system does / Features / Moment that matters / / --- / --- / --- / --- / --- / / 1 / Creates the event  
**Steps:** 8 · **Release(s):** R3. R4 adds career fairs.  
**Main alternative:** A career fair with booths and short talks (EVT-F07, R4), a coding contest (EVT-F06) or a webinar (EVT-F04).  
**Failure/recovery:** The event is cancelled. One action informs everyone, returns ticket money and offers the new date. If the upload service fails near the deadline, the deadline moves for everybody and the log records why.  
**End state:** Accepted results, evidence issued, sponsors with permitted contacts only.  
**Success evidence:** Attendance among registrants; entries submitted; objections upheld; refunds completed in the promised time.

```mermaid
flowchart TD
  A([UJ-21 start]) --> E["Entry: Her organization context, 'Create event'. / Step / What the person does / What the system does / Features / Moment "]
  E --> S1["Step 1: Asks for time zone, access needs, conduct rules and contact<br/>System: EVT-F01<br/>Actor: Creates the event page<br/>Feature(s): No feature ID stated"]
  S1 --> S2["Step 2: Handles forms, capacity, waiting list and tickets<br/>System: EVT-F02, PAY-F02<br/>Actor: Opens registration<br/>Feature(s): No feature ID stated"]
  S2 --> S3["Step 3: Lets participants say what they offer and seek<br/>System: EVT-F05, PRJ-F05<br/>Actor: Helps people form teams<br/>Feature(s): No feature ID stated"]
  S3 --> S4["Step 4: Locks them before entries open<br/>System: EVT-F05<br/>Actor: Publishes judging criteria<br/>Feature(s): No feature ID stated"]
  S4 --> S5["Step 5: Checks people in; sends announcements; accepts entries until the deadline with a stated grace p<br/>System: EVT-F03, EVT-F05, PLT-F01<br/>Actor: Runs the event<br/>Feature(s): No feature ID stated"]
  S5 --> S6["Step 6: Gives judges independent sheets; handles conflicts of interest<br/>System: EVT-F05<br/>Actor: Judges<br/>Feature(s): No feature ID stated"]
  S6 --> S7["Step 7: Shows method and places; opens a short time for objections<br/>System: EVT-F05, EVT-F08<br/>Actor: Publishes results<br/>Feature(s): No feature ID stated"]
  S7 --> S8["Step 8: Gives attendance and result evidence at the right strength; offers entries as portfolio items<br/>System: EVT-F03, SKL-F03, PRJ-F01, SOC-F05<br/>Actor: Sends proof<br/>Feature(s): No feature ID stated"]
  E -.-> ALT["Alternative entry: A career fair with booths and short talks (EVT-F07, R4), a coding contest (EVT-F06) or a webinar (EVT-F04)."]
  ALT -.-> S1
  S8 -.-> FAIL["Failure/recovery scenario: The event is cancelled. One action informs everyone, returns ticket money and offers the new date. If the upload service fails near the deadline, the deadline moves for everybody and the log"]
  FAIL --> REC["Recovery is limited to the documented path above; unresolved timing/destination remains OPEN"]
  S8 --> Z["End state: Accepted results, evidence issued, sponsors with permitted contacts only."]
  Z --> DONE([Journey outcome])
```

### Feature-to-screen mapping

No feature IDs were stated in the journey table; retain as an open mapping rather than inventing features.

## UJ-22 — Guardian

**Person/situation:** Mrs. Kulkarni's son is 15. She does not use professional networks and is worried about strangers and costs.  
**Goal:** Let him benefit, know the limits and be able to stop it.  
**Entry:** A message: 'Aditya wants to use TalentSphere and needs your permission.' / Step / What the person does / What the system does / Features / Moment that matters / / --- / --- / --- / ---   
**Steps:** 7 · **Release(s):** R3. R4 adds the school explorer to the permissions.  
**Main alternative:** The school asks for permission. The page names the school, separates the school's uses from the platform's, and lets her refuse the second without losing the first where the law allows.  
**Failure/recovery:** She is not the guardian or the contact is wrong. 'This isn't me' closes the request, removes her contact data and tells the young person to check it.  
**End state:** Informed consent on record, or none and no data kept.  
**Success evidence:** Guardians who finish without support; permissions changed later; time from safety notice to first view; share who can state correctly, in a test, who can contact the child.

```mermaid
flowchart TD
  A([UJ-22 start]) --> E["Entry: A message: 'Aditya wants to use TalentSphere and needs your permission.' / Step / What the person does / What the s"]
  E --> S1["Step 1: Explains in her language, on one page, what it is, what it is not and what data is used<br/>System: IDN-F09, PLT-F12<br/>Actor: Opens the request<br/>Feature(s): No feature ID stated"]
  S1 --> S2["Step 2: Uses the least intrusive accepted check; keeps the result, not the document<br/>System: IDN-F09, CRD-F05<br/>Actor: Proves that she is an adult and the guardian<br/>Feature(s): No feature ID stated"]
  S2 --> S3["Step 3: Starts with everything optional turned off<br/>System: IDN-F07, IDN-F09<br/>Actor: Chooses permissions one by one<br/>Feature(s): No feature ID stated"]
  S3 --> S4["Step 4: Shows what he can do and with whom he can speak; says that private messages are not shown<br/>System: IDN-F09<br/>Actor: Sees the guardian space<br/>Feature(s): No feature ID stated"]
  S4 --> S5["Step 5: Pays from her own account for his enrolment<br/>System: PAY-F02, LRN-F02<br/>Actor: Approves a paid course<br/>Feature(s): No feature ID stated"]
  S5 --> S6["Step 6: States what happened, what was done, what she can do<br/>System: TRS-F02, PLT-F01<br/>Actor: Receives a safety notice<br/>Feature(s): No feature ID stated"]
  S6 --> S7["Step 7: Stops processing at once and shows what is deleted and when<br/>System: IDN-F07, IDN-F08<br/>Actor: Withdraws permission<br/>Feature(s): No feature ID stated"]
  E -.-> ALT["Alternative entry: The school asks for permission. The page names the school, separates the school's uses from the platform's, and lets her refuse the second without losing the first where the law al"]
  ALT -.-> S1
  S7 -.-> FAIL["Failure/recovery scenario: She is not the guardian or the contact is wrong. 'This isn't me' closes the request, removes her contact data and tells the young person to check it."]
  FAIL --> REC["Recovery is limited to the documented path above; unresolved timing/destination remains OPEN"]
  S7 --> Z["End state: Informed consent on record, or none and no data kept."]
  Z --> DONE([Journey outcome])
```

### Feature-to-screen mapping

No feature IDs were stated in the journey table; retain as an open mapping rather than inventing features.

## UJ-23 — Moderator resolves a case

**Person/situation:** Joseph handles reports. Some material is upsetting. He is measured on fairness, not only on speed.  
**Goal:** A correct, explained decision, made with only the data needed.  
**Entry:** The case queue in the staff console. / Step / What the person does / What the system does / Features / Moment that matters / / --- / --- / --- / --- / --- / / 1 / Takes the next case /   
**Steps:** 7 · **Release(s):** R1.  
**Main alternative:** A report about a job that asks applicants for money. The post is paused at once, the organization is checked, and applicants are warned (TRS-F04, ORG-F05).  
**Failure/recovery:** Immediate danger to a person. The case leaves the queue and goes to the on-call lead with the written procedure for authorities and helplines. The moderator can stop working on distressing cases without giving a reason.  
**End state:** Decision, reason, notice and audit entry; the reporter is told the outcome in general words.  
**Success evidence:** Time to first action by harm class; decisions upheld in quality checks and appeals; repeat harm by the same person; moderator wellbeing survey.

```mermaid
flowchart TD
  A([UJ-23 start]) --> E["Entry: The case queue in the staff console. / Step / What the person does / What the system does / Features / Moment that "]
  E --> S1["Step 1: Orders by harm and time limit; joins reports about the same thing<br/>System: TRS-F02, TRS-F01<br/>Actor: Takes the next case<br/>Feature(s): No feature ID stated"]
  S1 --> S2["Step 2: Blurs images and hides identities that are not needed; shows context in the original language<br/>System: TRS-F02, TRS-F06<br/>Actor: Reads the evidence<br/>Feature(s): No feature ID stated"]
  S2 --> S3["Step 3: Shows signals as hints with their source<br/>System: TRS-F04, TRS-F08<br/>Actor: Checks history and signals<br/>Feature(s): No feature ID stated"]
  S3 --> S4["Step 4: Shows the published rule and typical actions; asks a second person for severe ones<br/>System: TRS-F02<br/>Actor: Chooses rule, action and length<br/>Feature(s): No feature ID stated"]
  S4 --> S5["Step 5: Provides a text for the affected person in plain words<br/>System: TRS-F02, PLT-F01<br/>Actor: Writes the reason<br/>Feature(s): No feature ID stated"]
  S5 --> S6["Step 6: Removes or limits the content everywhere, and confirms<br/>System: TRS-F02, PLT-F03<br/>Actor: The owning domain acts<br/>Feature(s): No feature ID stated"]
  S6 --> S7["Step 7: A different person decides; if changed, everything is restored<br/>System: TRS-F03<br/>Actor: An appeal arrives<br/>Feature(s): No feature ID stated"]
  E -.-> ALT["Alternative entry: A report about a job that asks applicants for money. The post is paused at once, the organization is checked, and applicants are warned (TRS-F04, ORG-F05)."]
  ALT -.-> S1
  S7 -.-> FAIL["Failure/recovery scenario: Immediate danger to a person. The case leaves the queue and goes to the on-call lead with the written procedure for authorities and helplines. The moderator can stop working on distressing c"]
  FAIL --> REC["Recovery is limited to the documented path above; unresolved timing/destination remains OPEN"]
  S7 --> Z["End state: Decision, reason, notice and audit entry; the reporter is told the outcome in general words."]
  Z --> DONE([Journey outcome])
```

### Feature-to-screen mapping

No feature IDs were stated in the journey table; retain as an open mapping rather than inventing features.

## UJ-24 — Finance closes the month

**Person/situation:** Anita closes the books by the fifth working day. Money comes from courses, subscriptions, promotions and later held funds, in more than one currency.  
**Goal:** Books that match the payment provider and the bank, with every difference explained.  
**Entry:** The finance area of the staff console. / Step / What the person does / What the system does / Features / Moment that matters / / --- / --- / --- / --- / --- / / 1 / Opens the month / Sh  
**Steps:** 7 · **Release(s):** R2. R4 adds organization billing. R5 adds held funds.  
**Main alternative:** A price or commission change takes effect in the middle of the month. Orders keep the rule valid at purchase (PAY-F01).  
**Failure/recovery:** The provider's file is missing. The close shows exactly which day is not matched. She can close with a documented open item only with a second approval.  
**End state:** Closed period, zero unexplained difference, export delivered.  
**Success evidence:** Working days to close; unexplained difference, target zero; payouts corrected after the run.

```mermaid
flowchart TD
  A([UJ-24 start]) --> E["Entry: The finance area of the staff console. / Step / What the person does / What the system does / Features / Moment tha"]
  E --> S1["Step 1: Shows automatic daily matching and open differences<br/>System: PAY-F10<br/>Actor: Opens the month<br/>Feature(s): No feature ID stated"]
  S1 --> S2["Step 2: Shows order, payment, fee and bank line side by side with a likely cause<br/>System: PAY-F10, PAY-F08<br/>Actor: Works through differences<br/>Feature(s): No feature ID stated"]
  S2 --> S3["Step 3: Shows who approved what, and the effect on sellers<br/>System: PAY-F08, PAY-F06<br/>Actor: Reviews refunds and chargebacks<br/>Feature(s): No feature ID stated"]
  S3 --> S4["Step 4: Shows holds and reasons; a second person approves<br/>System: PAY-F06, TRS-F06<br/>Actor: Checks the payout run<br/>Feature(s): No feature ID stated"]
  S4 --> S5["Step 5: Lists missing or refused tax data by seller<br/>System: PAY-F09<br/>Actor: Checks tax documents<br/>Feature(s): No feature ID stated"]
  S5 --> S6["Step 6: Adds an opposite entry; never changes an old one<br/>System: PAY-F10<br/>Actor: Corrects<br/>Feature(s): No feature ID stated"]
  S6 --> S7["Step 7: Locks it and creates the export for the accounting system<br/>System: PAY-F10<br/>Actor: Closes the period<br/>Feature(s): No feature ID stated"]
  E -.-> ALT["Alternative entry: A price or commission change takes effect in the middle of the month. Orders keep the rule valid at purchase (PAY-F01)."]
  ALT -.-> S1
  S7 -.-> FAIL["Failure/recovery scenario: The provider's file is missing. The close shows exactly which day is not matched. She can close with a documented open item only with a second approval."]
  FAIL --> REC["Recovery is limited to the documented path above; unresolved timing/destination remains OPEN"]
  S7 --> Z["End state: Closed period, zero unexplained difference, export delivered."]
  Z --> DONE([Journey outcome])
```

### Feature-to-screen mapping

No feature IDs were stated in the journey table; retain as an open mapping rather than inventing features.

## UJ-25 — Person leaves and takes data

**Person/situation:** Neha is leaving the platform. She wants her certificates and history, and wants the rest gone.  
**Goal:** Leave completely, without a fight and without losing proof she earned.  
**Entry:** Settings, 'Your data'. / Step / What the person does / What the system does / Features / Moment that matters / / --- / --- / --- / --- / --- / / 1 / Opens 'Your data' / Explains downloa  
**Steps:** 7 · **Release(s):** R0: steps 1, 2, 4 to 7. R1: privacy operations desk. R4: step 3 with open standards; from R2 until then, a signed document with a check link.  
**Main alternative:** She only wants silence. 'Pause' hides the profile and stops messages, with nothing deleted.  
**Failure/recovery:** One domain cannot confirm the deletion. Privacy staff see it before the legal time limit, and she is told if it will be late and why. If the account was stolen, recovery (IDN-F04) has priority over deletion.  
**End state:** Data removed or anonymized, legal remains explained, proof in her hands.  
**Success evidence:** Requests completed in the promised time; support tickets per request; exports that open without error; people who return within a year.

```mermaid
flowchart TD
  A([UJ-25 start]) --> E["Entry: Settings, 'Your data'. / Step / What the person does / What the system does / Features / Moment that matters / / --"]
  E --> S1["Step 1: Explains download, pause and delete in three short sections<br/>System: IDN-F08<br/>Actor: Opens 'Your data'<br/>Feature(s): No feature ID stated"]
  S1 --> S2["Step 2: Prepares a readable and a machine-readable file; informs her when ready<br/>System: IDN-F08, PLT-F06<br/>Actor: Downloads a copy<br/>Feature(s): No feature ID stated"]
  S2 --> S3["Step 3: Gives open-standard files that can be checked elsewhere<br/>System: CRD-F07<br/>Actor: Exports credentials<br/>Feature(s): No feature ID stated"]
  S3 --> S4["Step 4: Lists running subscription, payout, contract, applications, and organizations with no other own<br/>System: IDN-F08, PAY-F04, ORG-F02<br/>Actor: Sees open matters<br/>Feature(s): No feature ID stated"]
  S4 --> S5["Step 5: Says what is deleted, what is kept, why and until when<br/>System: IDN-F03, IDN-F08<br/>Actor: Confirms with a second factor<br/>Feature(s): No feature ID stated"]
  S5 --> S6["Step 6: Hides the account at once; lets her return within 14 days (config)<br/>System: IDN-F08<br/>Actor: Waits or changes her mind<br/>Feature(s): No feature ID stated"]
  S6 --> S7["Step 7: Confirms when every domain has finished<br/>System: IDN-F08, TRS-F10<br/>Actor: Gets the final notice<br/>Feature(s): No feature ID stated"]
  E -.-> ALT["Alternative entry: She only wants silence. 'Pause' hides the profile and stops messages, with nothing deleted."]
  ALT -.-> S1
  S7 -.-> FAIL["Failure/recovery scenario: One domain cannot confirm the deletion. Privacy staff see it before the legal time limit, and she is told if it will be late and why. If the account was stolen, recovery (IDN-F04) has priori"]
  FAIL --> REC["Recovery is limited to the documented path above; unresolved timing/destination remains OPEN"]
  S7 --> Z["End state: Data removed or anonymized, legal remains explained, proof in her hands."]
  Z --> DONE([Journey outcome])
```

### Feature-to-screen mapping

No feature IDs were stated in the journey table; retain as an open mapping rather than inventing features.

## UJ-26 — Lifelong learner

**Person/situation:** Mr. Dutta, 58, wants to understand solar power for his village committee. He does not want a job or a social feed.  
**Goal:** Learn at his own speed, with large text and in Hindi.  
**Entry:** A course link from a friend. / Step / What the person does / What the system does / Features / Moment that matters / / --- / --- / --- / --- / --- / / 1 / Opens the course / Shows langu  
**Steps:** 8 · **Release(s):** R2: steps 1 to 4, 6. R3: steps 5 with communities, 7, 8.  
**Main alternative:** He watches without tests. The course works as reading and viewing; only the certificate needs the checks.  
**Failure/recovery:** He pays twice by mistake. The second order is recognised as a duplicate and refunded without a request (PAY-F08).  
**End state:** Knowledge he uses; a profile that stays private.  
**Success evidence:** Learners who reach their own stated aim, asked at the end; completion; use of captions and text size; support requests per learner.

```mermaid
flowchart TD
  A([UJ-26 start]) --> E["Entry: A course link from a friend. / Step / What the person does / What the system does / Features / Moment that matters "]
  E --> S1["Step 1: Shows language, captions, effort and price in plain words<br/>System: LRN-F02, PLT-F12<br/>Actor: Opens the course<br/>Feature(s): No feature ID stated"]
  S1 --> S2["Step 2: Leaves job and network areas out of his menu<br/>System: IDN-F01, PRO-F01<br/>Actor: Joins and says 'I want to learn'<br/>Feature(s): No feature ID stated"]
  S2 --> S3["Step 3: Keeps position, notes, speed and text size; works offline<br/>System: LRN-F03, LRN-F10, PLT-F08<br/>Actor: Learns on a tablet<br/>Feature(s): No feature ID stated"]
  S3 --> S4["Step 4: Gives feedback without a public score<br/>System: LRN-F04<br/>Actor: Checks understanding<br/>Feature(s): No feature ID stated"]
  S4 --> S5["Step 5: Shows earlier answers first<br/>System: LRN-F10, COM-F03<br/>Actor: Asks a question<br/>Feature(s): No feature ID stated"]
  S5 --> S6["Step 6: Marks completion; a certificate is offered, not pushed<br/>System: LRN-F15<br/>Actor: Finishes<br/>Feature(s): No feature ID stated"]
  S6 --> S7["Step 7: Offers short review sessions that he can turn off<br/>System: LRN-F19<br/>Actor: Keeps knowledge fresh<br/>Feature(s): No feature ID stated"]
  S7 --> S8["Step 8: Suggests with reasons<br/>System: LRN-F01, COM-F01, PLT-F04<br/>Actor: Continues with a related topic or a local group<br/>Feature(s): No feature ID stated"]
  E -.-> ALT["Alternative entry: He watches without tests. The course works as reading and viewing; only the certificate needs the checks."]
  ALT -.-> S1
  S8 -.-> FAIL["Failure/recovery scenario: He pays twice by mistake. The second order is recognised as a duplicate and refunded without a request (PAY-F08)."]
  FAIL --> REC["Recovery is limited to the documented path above; unresolved timing/destination remains OPEN"]
  S8 --> Z["End state: Knowledge he uses; a profile that stays private."]
  Z --> DONE([Journey outcome])
```

### Feature-to-screen mapping

No feature IDs were stated in the journey table; retain as an open mapping rather than inventing features.

## UJ-27 — Non-technical professional

**Person/situation:** Sunita is a hospital ward coordinator with 11 years of experience. She has no certificates for what she does best: scheduling, calm in emergencies, training new staff. Most platforms seem to be made for programmers.  
**Goal:** Show practical skill, and find a better position nearby.  
**Entry:** A job alert forwarded by a colleague, opened on an entry-level phone. / Step / What the person does / What the system does / Features / Moment that matters / / --- / --- / --- / --- / -  
**Steps:** 8 · **Release(s):** R1: steps 1 to 3, 6 to 8 and employment verification. R2: tests, contribution confirmation, offline sending. R3: written references. ---  
**Main alternative:** The organization still wants paper certificates. She can upload scans to share privately; they are marked 'claimed' until an issuer confirms them (CRD-F01).  
**Failure/recovery:** The connection drops while sending. The application stays on the phone as 'not sent yet', is sent once when the connection returns, and then confirmed (PLT-F08, JOB-F05). Before R2 the form keeps the draft and she sends it again.  
**End state:** A better job nearby; experience confirmed by people who saw it.  
**Success evidence:** Profile completion on phones; people outside technology with at least one confirmed evidence item; interviews by occupation group; application completion on weak connections.

```mermaid
flowchart TD
  A([UJ-27 start]) --> E["Entry: A job alert forwarded by a colleague, opened on an entry-level phone. / Step / What the person does / What the syst"]
  E --> S1["Step 1: Loads quickly on a weak connection; shows shift, place, pay<br/>System: JOB-F03, PLT-F12<br/>Actor: Reads the job on her phone<br/>Feature(s): No feature ID stated"]
  S1 --> S2["Step 2: Suggests skills from job titles in care work; she picks<br/>System: PRO-F01, PRO-F02, SKL-F01<br/>Actor: Builds a profile with little typing<br/>Feature(s): No feature ID stated"]
  S2 --> S3["Step 3: Uses a simple form: situation, action, result, without patient data<br/>System: PRJ-F01<br/>Actor: Describes two situations she handled<br/>Feature(s): No feature ID stated"]
  S3 --> S4["Step 4: Sends a link that takes the supervisor two minutes<br/>System: CRD-F04, PRJ-F04, PRO-F08<br/>Actor: Asks a former supervisor to confirm<br/>Feature(s): No feature ID stated"]
  S4 --> S5["Step 5: Uses realistic cases, a language of her choice and no code<br/>System: ASM-F08, ASM-F04<br/>Actor: Takes a short situational test, if she wants<br/>Feature(s): No feature ID stated"]
  S5 --> S6["Step 6: Combines the filters and saves an alert<br/>System: JOB-F02, JOB-F04<br/>Actor: Searches by distance, shift and pay<br/>Feature(s): No feature ID stated"]
  S6 --> S7["Step 7: Works without a résumé file; creates one from the profile<br/>System: JOB-F05, PRO-F04<br/>Actor: Applies from the phone<br/>Feature(s): No feature ID stated"]
  S7 --> S8["Step 8: Sends reminders by the channel she uses<br/>System: REC-F05, JOB-F06, PLT-F01<br/>Actor: Agrees an interview time and gets a clear answer<br/>Feature(s): No feature ID stated"]
  E -.-> ALT["Alternative entry: The organization still wants paper certificates. She can upload scans to share privately; they are marked 'claimed' until an issuer confirms them (CRD-F01)."]
  ALT -.-> S1
  S8 -.-> FAIL["Failure/recovery scenario: The connection drops while sending. The application stays on the phone as 'not sent yet', is sent once when the connection returns, and then confirmed (PLT-F08, JOB-F05). Before R2 the form "]
  FAIL --> REC["Recovery is limited to the documented path above; unresolved timing/destination remains OPEN"]
  S8 --> Z["End state: A better job nearby; experience confirmed by people who saw it."]
  Z --> DONE([Journey outcome])
```

### Feature-to-screen mapping

No feature IDs were stated in the journey table; retain as an open mapping rather than inventing features.

## Review gaps retained as OPEN

- Journey narrative details do not consistently identify screen-level entry IDs, notification copy/channels, exact timing, external provider return screens or every exception decision.
- Feature IDs may map to multiple screen specs; this is a traceability association, not proof that every step can use every mapped screen.
- Journeys involving minors, guardians, organization-held records, hiring outcomes, money, credential disputes and staff access require an Access Control and Business Rules review before validation.
- Journeys that span R3/R4/R5 are target-product flows gated by release and owner/legal approvals; they are not assertions of current launch availability.
