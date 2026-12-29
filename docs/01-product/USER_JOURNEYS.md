# User journeys

This file owns the end-to-end journeys that the product must support. A journey follows one person across domains, from a real situation to a result. It is the test of whether features fit together. Feature behaviour is in the [feature files](../features/README.md), screens in the [screen specifications](../03-experience/SCREEN_SPECIFICATIONS.md), and patterns in the [UX specification](../03-experience/UX_SPECIFICATION.md).

The people below are examples used for design. They are not research subjects, and no behaviour described here has been observed yet.

## How to read a journey

- **Steps.** Each step names the features it needs. IDs are from the [feature catalogue](FEATURE_CATALOG.md).
- **Moment that matters.** The point where the person decides to trust us, go on or give up. These points get the most design and test effort. A dash means the step is ordinary.
- **Releases.** The first line is the smallest release in which a useful form of the journey works. Later releases add the steps named.
- **Evidence of success.** What we measure. Targets are set after the first release gives a baseline; until then no figure is claimed.

| ID | Journey | Main person | Works from | Complete in |
| --- | --- | --- | --- | --- |
| UJ-01 | School student explores | School student, 15 | R3 | R4 |
| UJ-02 | Campus to first job | Final-year student | R3 | R4 |
| UJ-03 | Proof to hire (main loop) | Graduate or job seeker | R1 | R3 |
| UJ-04 | Changing career | Career switcher | R2 | R3 |
| UJ-05 | Growing in a career | Working professional | R1 | R4 |
| UJ-06 | Developer proves skill | Developer | R2 | R4 |
| UJ-07 | Portfolio and audience | Designer, creator | R2 | R4 |
| UJ-08 | Instructor earns | Instructor | R2 | R3 |
| UJ-09 | Mentor guides | Mentor | R3 | R4 |
| UJ-10 | Mentee gets help | Mentee | R3 | R3 |
| UJ-11 | Freelancer wins and delivers work | Freelancer | R5 | R5 |
| UJ-12 | Consultant sells expertise | Consultant, expert | R3 | R5 |
| UJ-13 | Founder builds a team | Founder | R5 | R5 |
| UJ-14 | Small business hires | Owner of a small firm | R1 | R2 |
| UJ-15 | Enterprise hires | Recruiting lead | R4 | R4 |
| UJ-16 | Agency recruits for clients | Agency recruiter | R4 | R4 |
| UJ-17 | Institution runs placement | Placement officer | R3 | R4 |
| UJ-18 | Training provider sells programmes | Training manager | R2 | R4 |
| UJ-19 | Enterprise trains and moves staff | Learning and people lead | R4 | R4 |
| UJ-20 | Community owner | Community manager | R3 | R5 |
| UJ-21 | Event organizer | Organizer | R3 | R4 |
| UJ-22 | Guardian protects a minor | Parent or guardian | R3 | R4 |
| UJ-23 | Moderator resolves a case | Moderator | R1 | R1 |
| UJ-24 | Finance closes the month | Finance officer | R2 | R5 |
| UJ-25 | Leaving with one's data | Any person | R0 | R4 |
| UJ-26 | Lifelong learner | Adult learner | R2 | R3 |
| UJ-27 | Non-technical professional | Sales, finance, care or operations worker | R1 | R3 |

## Life-cycle overviews

These diagrams show how journeys connect. A person may enter at any point and leave at any point.

### The individual

```mermaid
flowchart LR
  Join["Join and state intent"] --> Know["Know the target: goal and role needs"]
  Know --> Prove["Prove: verified history, projects, tests"]
  Know --> Learn["Learn what is missing"]
  Learn --> Prove
  Prove --> Seek["Find and apply"]
  Seek --> Decide["Interview, offer, decision"]
  Decide -->|"hired"| Grow["Grow: new evidence, network, teach, mentor"]
  Decide -->|"not hired"| Adjust["Adjust the plan with feedback"]
  Adjust --> Know
  Grow --> Know
  Grow --> Leave["Pause or leave with data"]
```

### The employer

```mermaid
flowchart LR
  Create["Create organization"] --> Verify["Prove it is real"]
  Verify --> Post["Publish a fair, clear job"]
  Post --> Receive["Receive or find candidates"]
  Receive --> Assess["Screen, test, interview"]
  Assess --> Choose["Named person decides"]
  Choose --> Hire["Offer and acceptance"]
  Choose --> Answer["Answer everyone else"]
  Hire --> Develop["Onboard, train, move internally"]
  Answer --> Pool["Keep consenting people warm"]
  Pool --> Receive
  Develop --> Post
```

### The institution

```mermaid
flowchart LR
  Set["Set up programmes and batches"] --> Invite["Invite students and faculty"]
  Invite --> Teach["Run learning and tests"]
  Teach --> Ready["See group gaps, act early"]
  Ready --> Drive["Run placement drives and internships"]
  Drive --> Report["Report outcomes with definitions"]
  Report --> Alumni["Stay connected with alumni"]
  Alumni --> Drive
  Report --> Teach
```

### The seller: instructor, mentor, freelancer

```mermaid
flowchart LR
  Open["Add a capability"] --> Check["Identity and expertise check"]
  Check --> Offer["Create an offer: course, session, service"]
  Offer --> Review["Quality review where needed"]
  Review --> Sell["Be found and bought"]
  Sell --> Deliver["Teach, guide, deliver"]
  Deliver --> Feedback["Reviews from real customers"]
  Deliver --> Paid["Payout and tax documents"]
  Feedback --> Improve["Improve the offer"]
  Improve --> Sell
```

## Which journey covers which segment

| Segment | Main journey | Also |
| --- | --- | --- |
| School students (13 to 17) | UJ-01 | UJ-22 |
| College students | UJ-02 | UJ-03, UJ-10, UJ-21 |
| University students | UJ-02 | UJ-06, UJ-10, UJ-13 |
| Graduates | UJ-03 | UJ-06, UJ-10 |
| Job seekers | UJ-03 | UJ-04, UJ-27 |
| Professionals | UJ-05 | UJ-03, UJ-09 |
| Career switchers | UJ-04 | UJ-10 |
| Freelancers | UJ-11 | UJ-07 |
| Consultants | UJ-12 | UJ-11 |
| Developers | UJ-06 | UJ-03, UJ-11, UJ-21 |
| Designers | UJ-07 | UJ-03, UJ-11 |
| Non-technical professionals | UJ-27 | UJ-05 |
| Entrepreneurs | UJ-13 | UJ-14 |
| Creators | UJ-07 | UJ-20 |
| Instructors | UJ-08 | UJ-18 |
| Mentors | UJ-09 | UJ-12 |
| Lifelong learners | UJ-26 | UJ-20 |
| Startups | UJ-14 | UJ-13 |
| Small businesses | UJ-14 | UJ-11 as client |
| Medium businesses | UJ-14 until units are needed, then UJ-15 | UJ-19 |
| Enterprises | UJ-15 | UJ-19 |
| Recruitment agencies | UJ-16 | UJ-15 as client |
| Educational institutions | UJ-17 | UJ-01, UJ-18 |
| Universities | UJ-17 | UJ-21, UJ-13 |
| Colleges | UJ-17 | UJ-02 |
| Training providers | UJ-18 | UJ-08 |
| Corporate learning teams | UJ-19 | UJ-18 as buyer |
| Hiring organizations of other kinds | UJ-14 | UJ-15 |
| Professional communities and bodies | UJ-20 | UJ-21 |
| Guardians | UJ-22 | UJ-01 |
| Platform staff | UJ-23, UJ-24 | UJ-25 |

---

## UJ-01 School student explores

**Person and situation.** Meera is 15 and must choose subjects for the next two years. Her school uses the platform. She has a shared phone and one hour in the evening.
**Goal.** Understand which kinds of work might suit her and what they ask for, without pressure to decide.
**Entry point.** An invitation from her school.

| Step | What the person does | What the system does | Features | Moment that matters |
| --- | --- | --- | --- | --- |
| 1 | Opens the invitation and enters her date of birth | Applies the protected account type and explains in simple words what that means | IDN-F01, IDN-F09 | She must not feel refused or be tempted to enter a false age |
| 2 | Names her guardian | Sends the guardian a request; opens nothing that needs consent until it is given | IDN-F09, PLT-F01 | — |
| 3 | Picks activities she enjoys | Shows areas of work with real tasks, not a personality result | CAM-F10 | "This is like me" without a label put on her |
| 4 | Opens one role | Shows what people do, usual routes, and how sure the information is | CAR-F04, SKL-F06 | — |
| 5 | Tries a short free lesson and a practice task | Saves progress; works on a weak connection | LRN-F03, ASM-F04, PLT-F08 | First success within one evening |
| 6 | Saves three roles and prints a one-page summary for her school adviser | Creates the page without public sharing | CAR-F01, CAM-F10 | A useful talk with an adult she trusts |

**Main alternative.** She is not invited by a school. She can join with guardian consent alone; the school parts are absent.
**Failure and recovery.** The guardian does not answer. After 3 days and again after 7 days (config) the guardian gets one reminder. Meera sees "Waiting for your guardian", can correct the contact, and can use only the waiting page and help meanwhile. After 14 days (config) the unfinished account and its data are removed.
**End state.** A private account, three saved roles, one completed lesson, one summary.
**Evidence of success.** Share of invited students who receive guardian consent; share who save at least one role in the first two sessions; adviser rating of the summary. No behavioural analytics are collected for this age group; counts come from operational records only.
**Releases.** R3: steps 1, 2, 4, 5 with consent. R4: steps 3 and 6 with the school explorer.

## UJ-02 Student: campus to first job

**Person and situation.** Arjun is in his final year. Placement season starts in two months. News comes from group chats, notice boards and spreadsheets, and he fears missing a deadline.
**Goal.** Take part in every drive he is eligible for and accept one good offer.
**Entry point.** An invitation from the placement office, tied to his student record.

| Step | What the person does | What the system does | Features | Moment that matters |
| --- | --- | --- | --- | --- |
| 1 | Accepts the invitation and checks his record | Links the account to the student record; lets him ask for a correction | ORG-F07, ORG-F02 | A wrong mark or subject is fixed before it costs him a drive |
| 2 | Completes profile and résumé | Offers a start from an uploaded file, for review | PRO-F03, PRO-F02, PRO-F04 | — |
| 3 | Reads and accepts the placement rules | Shows the rules in short form, including the one-offer rule and its version | CAM-F06, IDN-F07 | He understands what an offer commits him to |
| 4 | Sees his drives | Lists eligible drives, and each drive he is not eligible for with the exact reason | CAM-F05, CAM-F06 | "Not eligible" is explained and can be questioned |
| 5 | Practises for the test | Suggests practice for the skills named in the drive | ASM-F04, ASM-F13 | — |
| 6 | Takes the employer's test | Runs it with autosave and accommodations | ASM-F06, REC-F04 | A lost connection does not end the attempt |
| 7 | Chooses an interview slot | Prevents overlap with exams and other drives | REC-F05, PLT-F11 | — |
| 8 | Follows the status after each round | Shows results in plain words as soon as they are released | CAM-F06, JOB-F06 | Bad news arrives privately and early, not by a public list |
| 9 | Accepts an offer | Applies the placement rule to his other drives after a clear preview | REC-F07, CAM-F05 | He sees what he gives up before he confirms |
| 10 | Joins the company | Offers a verified employment entry; asks later how it went | CRD-F04, CAR-F09 | — |

**Main alternative.** He finds an internship first. The internship gives a verified completion and evidence (CAM-F01, CAM-F02, CAM-F03) and may turn into an offer.
**Failure and recovery.** A drive is moved on the same day. He gets an urgent notice by his chosen channels, a new slot offer, and an automatic clash check. If he misses a round for a reason he can show, he asks the placement officer in the drive's thread (MSG-F03).
**End state.** One accepted offer, other drives closed correctly, institution report updated.
**Evidence of success.** Share of eligible students who take part; missed deadlines per 100 students; time from round to result; share with an accepted offer, using the institution's stated definition.
**Releases.** R3 for the whole path. R4 adds employer relations, career fairs and alumni links.

## UJ-03 Graduate: proof to hire (the main loop)

**Person and situation.** Sana graduated nine months ago from a college that few employers know. She has applied to many jobs elsewhere and heard back from few. Her skills are real, but her résumé looks like everyone else's.
**Goal.** A first suitable job at a company that judged what she can do.
**Entry point.** A job page found through a search engine.

```mermaid
flowchart LR
  A["Job page"] --> B["Join"] --> C["Profile from résumé"] --> D["Goal"]
  D --> E["Gap view"] --> F["Project or test"] --> G["Evidence"]
  G --> H["Apply"] --> I["Interview"] --> J["Offer"]
  I -->|"no"| K["Feedback"] --> E
  H -->|"no"| K
```

| Step | What the person does | What the system does | Features | Moment that matters |
| --- | --- | --- | --- | --- |
| 1 | Reads a job without signing in | Shows pay, skills, place, steps of the hiring process and employer verification | JOB-F03, ORG-F05, ORG-F06 | Trust: is this job real and is the pay stated? |
| 2 | Chooses "Apply" and joins | Creates the account in one short form and returns to the job | IDN-F01, PRO-F01 | She is not sent through a long set-up first |
| 3 | Uploads her résumé | Fills the profile as a draft; marks uncertain fields; saves only what she confirms | PRO-F03, PRO-F02 | Nothing wrong is published in her name |
| 4 | Looks at the fit explanation | Shows what matches, what does not and what is unknown, by skill | JOB-F03, SKL-F06, SKL-F02 | Honest and useful, not discouraging. She can apply either way |
| 5 | Adds a project and asks her college to confirm her degree | Records the project as supported evidence; sends a verification request | PRJ-F01, CRD-F04, SKL-F03 | Her first evidence appears on her profile |
| 6 | Applies with a tailored résumé and two pieces of evidence | Shows exactly what the employer will see, then sends one snapshot | PRO-F04, JOB-F05 | Certainty: sent, to whom, with what |
| 7 | Sets a goal and takes a skill validation exam in the meantime | Turns a pass into strong evidence with date and conditions | CAR-F01, CAR-F02, ASM-F08, SKL-F03 | Waiting time becomes progress |
| 8 | Follows the application | Shows the real stage, last action and expected next step | JOB-F06, REC-F08 | Silence is what she fears most |
| 9 | Books and attends an interview | Offers times in her time zone, reminders, and who she will meet | REC-F05, PLT-F11, MSG-F03 | — |
| 10 | Receives an offer, asks one question, accepts | Shows full terms and expiry; records the acceptance | REC-F07, MSG-F03 | She understands the terms before deciding |
| 11 | Starts work | Offers a verified employment entry and asks for a new goal after some time | CRD-F04, CAR-F09 | The loop starts again from a better place |

**Main alternative.** She is not selected. The message is respectful, names the stage and includes feedback if the employer chose to share it (REC-F08). The gap view uses it only if she agrees. She can apply again to the same employer; no waiting period applies unless the post stated one.
**Failure and recovery.** The employer stops answering. After the promised response time the application shows "Example Ltd has not replied by the date it gave". The recruiter is reminded. She can withdraw, keep the application open, or report a suspicious post (TRS-F01). If the post is found to be fake, all applicants are told what was shared and what to do next (TRS-F04).
**End state.** Accepted offer; verified employment entry; evidence that stays with her.
**Evidence of success.** Time from joining to first evidence; interviews per application with and without evidence; share of applications with a final answer; accepted offers; share still in the job at the first check-in, asked and never assumed.
**Releases.** R1: all steps except 7 in full (goal only). R2: gap view and exams. R3: check-ins and interview preparation.

## UJ-04 Career switcher

**Person and situation.** Rohit, 34, has worked in retail operations for ten years and wants to move into data analysis. He has a family, limited evenings and a fear of starting from zero.
**Goal.** A realistic route into a new role without losing the value of his experience.
**Entry point.** A role page: "What does a data analyst need?"

| Step | What the person does | What the system does | Features | Moment that matters |
| --- | --- | --- | --- | --- |
| 1 | Compares his present role with the target | Shows routes, shared skills and how sure the information is | CAR-F04, SKL-F06 | He sees that part of his experience counts |
| 2 | Sets the goal, weekly hours and lowest acceptable pay | Keeps the pay limit private | CAR-F01, PRO-F07 | — |
| 3 | Reviews gaps | Separates what is proven, what is only claimed, what is not known yet and what he could add | CAR-F02 | The list is short enough to believe in |
| 4 | Accepts a plan | Spreads learning, one project and applications over the hours he has | CAR-F03 | The date is honest, even if it is far away |
| 5 | Learns and builds a project from his own field | Turns the guided project into a portfolio draft | LRN-F03, LRN-F06, LRN-F15, PRJ-F01 | The project joins his old and new worlds |
| 6 | Talks to a mentor who made a similar move | Suggests people by goal and evidence, with reasons | MNT-F02, MNT-F03, MNT-F04 | A person says it is possible and what to skip |
| 7 | Rewrites his résumé | Offers a variant that puts transferable skills first; drafts with AI are marked and changed by him | PRO-F04, PLT-F07 | — |
| 8 | Applies to bridging roles | Finds jobs where his field is an advantage and explains why | JOB-F02, JOB-F07, JOB-F05 | — |
| 9 | Compares the offer with his present job | Lays out pay, benefits, place and growth side by side | CAR-F07 | He decides with facts, including "stay for now" |

**Main alternative.** After two weeks he finds that he dislikes the work. He changes the goal in one step; learning and evidence remain, and the plan is rebuilt.
**Failure and recovery.** He falls three weeks behind. The plan does not show red marks. Each step whose date passed offers four choices: move, make smaller, skip, done (CAR-F03). He can also pause the goal. Reminders stop during a pause.
**End state.** New role, or a clear and informed decision not to change.
**Evidence of success.** Share who complete the first plan item within 14 days; share of plans still active or closed on purpose after 90 days; interviews in the target role; reported outcome.
**Releases.** R2: steps 2 to 5, 7, 8. R3: steps 1, 6, 9.

## UJ-05 Working professional grows

**Person and situation.** Farah, 31, is a mechanical engineer. She is not looking for a job, but wants to become a team lead and to be ready if something good appears. Her employer must not learn that she is open to offers.
**Goal.** Visible growth and quiet readiness.
**Entry point.** An invitation from a former colleague to confirm a project contribution.

| Step | What the person does | What the system does | Features | Moment that matters |
| --- | --- | --- | --- | --- |
| 1 | Confirms the colleague's contribution and joins | Explains what her confirmation means before she signs it | PRJ-F04, IDN-F01 | Her name is used only with her clear agreement |
| 2 | Builds her profile and sets who sees each part | Shows a preview as "public", "connections", "recruiters", "my employer" | PRO-F02, PRO-F05 | She believes the preview |
| 3 | Sets quiet work preferences | Hides them from her current employer, linked companies and their recruiters; states the limits of that promise | PRO-F07 | Trust can be lost once only |
| 4 | Sets the goal "team lead" | Shows the evidence usually asked for in that role | CAR-F01, CAR-F02 | — |
| 5 | Gathers evidence: verified employment, confirmed work, one endorsement with context | Records source, date and strength for each | CRD-F04, SKL-F04, PRO-F08 | Proof from work, not only from tests |
| 6 | Reads, writes and answers in a community | Offers topics she chose; explains each suggestion | SOC-F02, SOC-F06, COM-F03 | — |
| 7 | Receives a message request from a recruiter | Shows who, which company, which job and why; she answers or declines in one step | MSG-F02, REC-F10 | Relevant and rare, or she turns it off |
| 8 | Renews old proof | Marks evidence that is getting old and suggests a small action | SKL-F05 | — |

**Main alternative.** Her employer uses the platform. She sees internal roles before or together with public ones and decides what her employer may see about her skills (ORG-F09, ORG-F10).
**Failure and recovery.** Her manager's agency finds her profile. She blocks the organization in one step (PRO-F05, TRS-F01), and the help page explains what could and could not have been seen.
**End state.** A current, well-evidenced profile; a promotion, a move or a considered refusal.
**Evidence of success.** Evidence items added a quarter from work; accepted share of recruiter requests; share of people who change visibility and later return to change it; reports that an employer found out, which must be zero.
**Releases.** R1: steps 1, 2 and 3, the goal in step 4, and part of 5. R2: the gap view in step 4, and step 7. R3: steps 6 and 8, and endorsements. R4: employer features.

## UJ-06 Developer proves skill

**Person and situation.** Vikram, 26, writes good code but has no well-known employer on his résumé. He dislikes long take-home tests that end in silence.
**Goal.** Prove his level once and reuse it.
**Entry point.** A link to a practice problem.

| Step | What the person does | What the system does | Features | Moment that matters |
| --- | --- | --- | --- | --- |
| 1 | Solves a problem without joining; joins to save it | Runs his code safely and shows clear results | ASM-F04, ASM-F02, ASM-F03 | The editor feels right within a minute |
| 2 | Practises weak areas | Shows progress by topic, not one rating | ASM-F04, ASM-F13 | — |
| 3 | Connects a repository | Lists what can be checked, such as authorship signals, and what cannot | PRJ-F03, PRJ-F01 | He controls which repositories are read |
| 4 | Asks a team member to confirm his part | Turns a confirmed contribution into evidence | PRJ-F04, SKL-F03 | — |
| 5 | Books a validation exam | States duration, conditions, data collected, retake rule and appeal route before he starts | ASM-F08, ASM-F06, CRD-F05 | He knows the rules and what is watched |
| 6 | Passes | Issues a badge that anyone can check | CRD-F02, CRD-F03, SKL-F03 | Pride, and a choice to share or not |
| 7 | Applies to a job that accepts the badge in place of its own test | Attaches the result to the application | REC-F04, JOB-F05 | One proof replaces repeated tests |
| 8 | Joins a coding competition | Ranks fairly, shows the method, and he chooses his display name | EVT-F06, EVT-F08 | — |
| 9 | Has a live technical interview | Gives a shared editor and lets him practise in it first | ASM-F12, ASM-F11 | — |

**Main alternative.** He fails the exam. He sees results by topic, the date from which he may retake it, and practice for the weak parts. Failed attempts are visible to him only.
**Failure and recovery.** An integrity signal is raised because his connection dropped and a second device appeared. A person reviews it. He is told what was seen, can explain, and can appeal (ASM-F09). No label is shown to employers while the review is open; the result simply says "in review".
**End state.** Evidence at levels E2 to E4 that employers accept.
**Evidence of success.** Share of practice users who complete a validated exam; employers that accept existing evidence instead of a new test; upheld appeals per 1,000 attempts; time from submission to result.
**Releases.** R2: steps 1 to 7. R3: step 8 and mock interviews. R4: step 9.

## UJ-07 Designer or creator builds a portfolio and audience

**Person and situation.** Leela is an interface designer who also writes about design. Her work is under several client agreements, and her images are spread over many sites.
**Goal.** One place that shows her thinking, protects client secrets and brings work and readers.
**Entry point.** The public portfolio of a friend.

| Step | What the person does | What the system does | Features | Moment that matters |
| --- | --- | --- | --- | --- |
| 1 | Adds three projects with problem, role, process and result | Offers a structure that suits design work; accepts large images and video | PRJ-F01, PLT-F06 | The work looks good at once |
| 2 | Marks one project as confidential | Shows only a safe summary, and asks her to confirm that she may share the rest | PRJ-F01, PRO-F05 | She does not break a client's trust by mistake |
| 3 | Asks co-workers to confirm roles | Shows confirmed credit for each person | PRJ-F04 | — |
| 4 | Arranges a portfolio page | Gives a readable address and a preview on phone and desktop | PRJ-F02, PRO-F06 | She sends the link to someone the same day |
| 5 | Asks for critique | Collects structured comments from people she picks | PRJ-F06 | Useful critique, not applause |
| 6 | Publishes an article and a short series | Saves drafts, adds image descriptions, handles sources | SOC-F06, SOC-F03, SOC-F10 | — |
| 7 | Grows readers and starts a newsletter | Shows audience figures in groups of at least 10; readers subscribe by choice | SOC-F07, SOC-F10, SOC-F08 | People reply with substance |
| 8 | Gets an enquiry | Opens a message request that names the project it is about | MSG-F02, PRO-F07 | Attention becomes work |

**Main alternative.** She sells a short course from her series (UJ-08) or a paid community (COM-F07).
**Failure and recovery.** Someone copies her work. She reports it from the project, states her claim, and the copy is limited while a person reviews (TRS-F01, TRS-F02). The other person can answer and appeal.
**End state.** A living portfolio, an audience she can reach, and enquiries.
**Evidence of success.** Portfolios with at least three complete projects; enquiries per portfolio; returning readers; share of posts with image descriptions.
**Releases.** R1: projects. R2: steps 2 to 4 in full. R3: steps 5 and 6, without scheduled series. R4: scheduled series and step 7 in full.

## UJ-08 Instructor earns

**Person and situation.** Dr. Iyer taught accounting for 15 years and wants to reach learners beyond one city. Video editing is new, and earlier platforms gave little information about payment.
**Goal.** A course that people finish and that pays predictably.
**Entry point.** "Teach on TalentSphere" on a course page.

| Step | What the person does | What the system does | Features | Moment that matters |
| --- | --- | --- | --- | --- |
| 1 | Adds the instructor capability | Explains quality rules, commission, payout timing and rights before asking for data | IDN-F05, LRN-F13, PAY-F06 | The money question is answered first |
| 2 | Proves identity and expertise | Uses verified employment or education if he has it | CRD-F05, CRD-F04 | — |
| 3 | Plans outcomes and structure | Asks what a learner will be able to do and links it to skills | LRN-F11, SKL-F01 | He starts from outcomes, not from slides |
| 4 | Uploads videos and writes tests | Makes captions as a draft for him to correct; saves versions | LRN-F11, PLT-F06, LRN-F04, ASM-F05 | An upload that fails continues where it stopped |
| 5 | Submits for review | Checks against published criteria; gives each finding a place and a reason | LRN-F12 | The review helps; it does not only refuse |
| 6 | Sets a price and publishes | Shows what he receives for each sale after commission and tax | PAY-F01, LRN-F02 | — |
| 7 | Answers questions and grades | Puts the oldest unanswered questions first | LRN-F10, LRN-F05, LRN-F13 | Learners get an answer while they still need it |
| 8 | Improves weak lessons | Shows where learners stop or fail, in groups of at least 10 | LRN-F16, LRN-F14 | — |
| 9 | Receives the payout | Shows every order, deduction and tax document | PAY-F06, PAY-F09 | The amount is what he expected |

**Main alternative.** He runs a dated group with live classes (LRN-F08, LRN-F09), with a higher price and more contact.
**Failure and recovery.** The payout account name does not match his identity. The payout is held, not lost. He sees the reason, what to send and when the next payout runs. If a course receives many refund requests, he sees the stated reasons before any action is taken on the course.
**End state.** A published, reviewed course; a payout; learners with certificates.
**Evidence of success.** Time from first draft to published; completion rate; unanswered questions over 48 hours; payouts correct at first run; instructors who publish a second course.
**Releases.** R2 for the whole path. R3 adds cohorts and live sessions.

## UJ-09 Mentor guides

**Person and situation.** Nisha is a product manager with 12 years of experience. She gives advice in private messages, for free, at odd hours, to people who do not always turn up.
**Goal.** Help the right people within limits she sets, and be paid when she wants to be.
**Entry point.** The "Mentor" capability in her menu.

| Step | What the person does | What the system does | Features | Moment that matters |
| --- | --- | --- | --- | --- |
| 1 | States topics, formats, limits and price, including free | Connects each topic to her evidence | MNT-F01, SKL-F03 | She can say what she does not help with |
| 2 | Passes identity and conduct checks | Explains why and shows the code of conduct | CRD-F05, MNT-F07 | — |
| 3 | Sets free times | Reads busy times from her calendar and keeps gaps and a weekly limit | MNT-F03, PLT-F11 | Her calendar stays hers |
| 4 | Receives a booking with a prepared question | Lets her accept, suggest another time or decline without giving a private reason | MNT-F03 | She knows what the person needs before they meet |
| 5 | Holds the session | Opens the room, keeps time, offers shared notes; records only if both agree | MNT-F04, PLT-F11 | — |
| 6 | Agrees actions | Sends the mentee's actions to the mentee's plan if the mentee wants it | MNT-F04, CAR-F03 | The talk leads to something |
| 7 | Reads feedback and is paid | Shows feedback after both sides have answered or the time is over; releases the money | MNT-F07, PAY-F06 | — |

**Main alternative.** She joins a programme run by a university or company, or holds group office hours (MNT-F05, MNT-F06).
**Failure and recovery.** The mentee does not appear. After the waiting time (config, 15 minutes) she marks the absence. The published rule decides payment, and the mentee can dispute it. If a mentee behaves badly she can end the session at once and report it from the room.
**End state.** Completed sessions within her limits, honest feedback, correct payment.
**Evidence of success.** Share of bookings held; mentees who complete at least one agreed action; mentors active after 90 days; conduct reports per 1,000 sessions and time to first action.
**Releases.** R3 for the whole path. R4 adds programmes and group sessions.

## UJ-10 Mentee gets help

**Person and situation.** Karan, 23, failed two interviews and does not know why. Nobody in his family works in this field. He is nervous about asking a stranger.
**Goal.** Clear, personal advice that he can act on this week.
**Entry point.** A suggestion in his plan: "Practise an interview with someone who hires for this role."

| Step | What the person does | What the system does | Features | Moment that matters |
| --- | --- | --- | --- | --- |
| 1 | Opens the suggestion | Explains why it is made and shows free and paid options together | MNT-F02, PLT-F04 | Paid is not presented as the only way |
| 2 | Filters by role, language, price and time | Shows evidence, limits and next free time for each mentor | MNT-F02 | He finds someone who speaks his language |
| 3 | Writes one question | Offers prompts such as "What did you try?" | MNT-F03 | He learns how to ask |
| 4 | Books and pays | Shows full price, cancellation rule and local time before payment | MNT-F03, PAY-F02 | No surprise in price or time |
| 5 | Shares his résumé and a mock interview result | Lets him pick each item and end access after the session | MNT-F04, PRO-F05, ASM-F11 | — |
| 6 | Attends | Tests sound first; works by voice only on a weak connection | PLT-F11, PLT-F08 | — |
| 7 | Gets three actions | Puts them in his plan with dates he chooses | MNT-F04, CAR-F03 | He knows what to do on Monday |
| 8 | Gives feedback | Asks about usefulness and conduct separately, conduct in private | MNT-F07 | — |

**Main alternative.** He cannot pay. He uses free mentors, peer mock interviews (ASM-F11) or a community question (COM-F03).
**Failure and recovery.** The mentor cancels two hours before. He gets a full refund without asking, an apology in plain words, and three other mentors with a free time in the same week.
**End state.** Actions in the plan and at least one done.
**Evidence of success.** Time from need to booked session; completed actions; next interview outcome if reported; refunds paid without a support request.
**Releases.** R3.

## UJ-11 Freelancer

**Person and situation.** Dev builds web shops. Twice, clients changed the scope and paid late.
**Goal.** Good work, clear scope, certain payment.
**Entry point.** The freelancer capability, with his portfolio already on the platform.

| Step | What the person does | What the system does | Features | Moment that matters |
| --- | --- | --- | --- | --- |
| 1 | Creates two packages with scope, price and what is not included | Reuses projects and evidence | FRL-F01, PRJ-F02, SKL-F03 | He can say "not included" in writing |
| 2 | Finds a brief and asks a question | Shows the client's verification, history and whether payment is set up | FRL-F02, MSG-F03 | He can judge the client as well |
| 3 | Sends a proposal | Gives a structure: understanding, milestones, price, dates | FRL-F03 | — |
| 4 | Agrees the contract | Shows both sides the same summary; both accept | FRL-F04 | — |
| 5 | Waits for the money to be secured | Says clearly "Payment secured. You can start" | FRL-F05, PAY-F07 | He starts without fear |
| 6 | Delivers a milestone | Starts the review time (config) and reminds the client | FRL-F04 | — |
| 7 | Handles a change request | Turns it into a change with price and date that both accept | FRL-F04 | Scope changes openly |
| 8 | Is accepted and paid | Releases the money, issues the tax document, records evidence if the client agrees | FRL-F05, PAY-F09, SKL-F03 | Money arrives on the stated day |
| 9 | Exchanges reviews | Reveals both together | FRL-F07 | — |

**Main alternative.** The client is a company that buys with a purchase order; billing uses organization terms (PAY-F05).
**Failure and recovery.** The client rejects the work without a reason. The system asks for a reason tied to the agreed criteria. If they do not agree, either side opens a dispute (FRL-F06): the money stays secured, both give evidence, and a named staff member decides by the published rule.
**End state.** Completed contract, money received, client-confirmed evidence.
**Evidence of success.** Contracts completed without dispute; days from acceptance to payout; changes agreed in writing; repeat clients.
**Releases.** R5.

## UJ-12 Consultant or expert

**Person and situation.** Mrs. Banerjee retired from quality management and advises small factories. Her clients come from word of mouth.
**Goal.** Be known for a narrow field, and be paid for short advice and longer projects.
**Entry point.** A question in a professional community that she can answer well.

| Step | What the person does | What the system does | Features | Moment that matters |
| --- | --- | --- | --- | --- |
| 1 | Answers questions | Shows her verified background beside the answer, if she allows it | COM-F03, CRD-F04 | Her answer is judged with its context |
| 2 | Publishes an article and speaks at a webinar | Links both to her topic and profile | SOC-F06, EVT-F04 | — |
| 3 | Offers paid advice sessions | Uses the mentor offering "expert advice" | MNT-F01, MNT-F03 | A small first purchase lowers the risk for both |
| 4 | Turns a session into a project | Creates a proposal from the session's agreed actions | FRL-F01, FRL-F03, FRL-F04 | — |
| 5 | Delivers and invoices | Manages milestones, payment and tax documents | FRL-F05, PAY-F09 | — |
| 6 | Collects references | Asks for a written recommendation with a stated relationship | PRO-F08, FRL-F07 | — |

**Main alternative.** A company invites her to teach its staff (ORG-F08) or to judge a competition (EVT-F05).
**Failure and recovery.** Advice in a public answer is wrong or unsafe. Other members can mark it as disputed with a source; she can correct it with a visible edit note.
**End state.** Regular, paid work in one field with public proof.
**Evidence of success.** Accepted answers; sessions that lead to a contract; repeat clients; corrections made openly.
**Releases.** R3: steps 1 to 3, 6. R5: steps 4, 5.

## UJ-13 Founder

**Person and situation.** Tanvi, 24, has an idea for repairing farm equipment through local workshops. She has sales skills and no technical partner.
**Goal.** Learn quickly whether the idea works and find a co-founder she can trust.
**Entry point.** An incubator's event page.

| Step | What the person does | What the system does | Features | Moment that matters |
| --- | --- | --- | --- | --- |
| 1 | Creates a private venture | Asks for the problem, who has it, and the riskiest assumption | VEN-F01 | She writes down what could prove her wrong |
| 2 | Plans small tests | Records result and decision for each | VEN-F01 | — |
| 3 | States what she offers and seeks in a co-founder | Asks about time, money, place and working style; explains each suggestion | VEN-F02 | Commitment is discussed before enthusiasm |
| 4 | Talks to three people | Opens threads; shares venture details in steps that she controls | MSG-F02, VEN-F02 | Her idea is not exposed by default |
| 5 | Starts a 30-day trial project with one person | Uses a shared project with roles and milestones | PRJ-F05, VEN-F01 | They learn how they work together |
| 6 | Applies to an incubator | Reuses venture facts in the application | VEN-F03, MNT-F05 | — |
| 7 | Hires her first employee | Creates a verified organization and a first job | ORG-F01, ORG-F05, JOB-F01 | See UJ-14 |
| 8 | Shows progress to supporters | Shares a page with chosen people; no investment is offered or taken | VEN-F04 | — |

**Main alternative.** The test shows that the idea does not work. She closes the venture with a short record. Skills and confirmed work stay in her profile.
**Failure and recovery.** The co-founder leaves. Access ends at once, contributions stay credited, and the workspace shows what was agreed in writing. The platform gives no legal advice and says so.
**End state.** A tested idea with a team, or an early, cheap and well-recorded stop.
**Evidence of success.** Ventures with at least one assumption tested; trials that lead to a team; time to the first hire; closed ventures with a recorded reason.
**Releases.** R5.

## UJ-14 Startup or small business hires

**Person and situation.** Mr. Shah runs a firm of 14 people. He hires twice a year and has no recruiter. The last time he received 300 applications by email.
**Goal.** A good person within a month, with a few hours of work a week.
**Entry point.** "Post a job" on the public page.

| Step | What the person does | What the system does | Features | Moment that matters |
| --- | --- | --- | --- | --- |
| 1 | Writes the job | Offers a structure and skill suggestions; saves a draft before any check | ORG-F01, JOB-F01, SKL-F06 | He gets something done in the first ten minutes |
| 2 | Adds pay | Explains why it is required and what happens if he gives a reason instead | JOB-F01 | — |
| 3 | Proves that the firm is real | Asks for the least documents; says how long it takes; keeps the draft | ORG-F05 | The check feels normal, not hostile |
| 4 | Publishes | Shows the post as candidates see it, and a link to share | JOB-F01, ORG-F06 | Free within the stated limit |
| 5 | Reads applications | Shows answers and evidence for each requirement; order is by date unless he picks another, and the reason is visible | REC-F02, REC-F03, SKL-F03 | He can judge 30 people in an hour without a hidden ranking |
| 6 | Invites five, sends a short test to two | Offers times; keeps the test proportionate | REC-F05, REC-F04 | — |
| 7 | Interviews with a colleague | Both write a scorecard before seeing the other's | REC-F06 | A better decision than "I liked them" |
| 8 | Makes an offer | Prepares a clear offer; he sends it in his own name | REC-F07 | — |
| 9 | Answers everyone else | Suggests a respectful message for each group; he confirms | REC-F08 | His name stays good in a small town |

**Main alternative.** Too few people apply. He sees which requirement excludes most people, can search people who chose to be found (REC-F09, R2), or pays for a clearly marked promotion (JOB-F10, R2).
**Failure and recovery.** Verification fails because a document does not match. He gets the exact reason, a way to correct it and a person to ask. If he forgets to answer candidates, reminders grow more visible to him, and candidates see that the date has passed.
**End state.** One accepted offer; every other applicant answered; job closed.
**Evidence of success.** Time from first visit to published job; days to accepted offer; share of applicants with a final answer; employers who return for a second job.
**Releases.** R1: all steps except the test. R2: tests, candidate search, promotion.

## UJ-15 Enterprise hires

**Person and situation.** Ms. Fernandes leads recruiting for 6,000 employees in five countries. She answers to finance for headcount, to managers for speed and to legal for fairness.
**Goal.** Fill approved positions quickly, with decisions that can be explained later.
**Entry point.** A procurement decision and a set-up project.

| Step | What the person does | What the system does | Features | Moment that matters |
| --- | --- | --- | --- | --- |
| 1 | Connects company sign-in and people | Creates, changes and removes users from the company directory | IDN-F10, ORG-F02, ORG-F03 | A leaver loses access the same hour |
| 2 | Sets units, roles and policies | Applies retention, pay-range and approval rules by unit | ORG-F03, ORG-F04, IDN-F06 | — |
| 3 | A manager asks for a position | Routes the request to the right approvers | REC-F01 | The manager can see where it is |
| 4 | Recruiter uses a template | Fills stages, questions and scorecards for the job family | REC-F11, JOB-F01, JOB-F12 | — |
| 5 | Offers it internally first | Publishes to employees for the policy period | ORG-F10 | Employees hear before outsiders |
| 6 | Finds and assesses people | Combines applications, pools and referrals with stated source | REC-F09, REC-F10, JOB-F11, REC-F04 | — |
| 7 | A panel interviews | Collects independent scorecards; the live room keeps notes | REC-F05, REC-F06, ASM-F12 | — |
| 8 | Manager decides, approver confirms the offer | Records who decided, on what evidence, and when | REC-F06, REC-F07 | The decision can be explained a year later |
| 9 | Hands over the hire | Sends one record to the HR system | REC-F14 | No retyping, no duplicate employee |
| 10 | Reviews the process | Shows speed, source and fairness measures with group limits | REC-F12, ORG-F11 | A problem is found by the company before a regulator finds it |

**Main alternative.** A country has different rules. The unit uses its own policy version, questions and retention.
**Failure and recovery.** The HR system refuses the hand-over. The hire stays "waiting for hand-over" with the reason; the retry cannot create a second employee.
**End state.** Position filled, record complete, access correct.
**Evidence of success.** Days from approval to accepted offer; share of decisions with complete scorecards; selection rates by group where lawful and above the group limit; failed hand-overs.
**Releases.** R4. A single team can start with UJ-14 in R1.

## UJ-16 Agency recruits for clients

**Person and situation.** Pooja works at a recruitment agency with nine clients. Two clients once claimed the same candidate, and a candidate was sent without being asked.
**Goal.** Place people quickly, with clear agreement from clients and candidates.
**Entry point.** The agency's organization context.

| Step | What the person does | What the system does | Features | Moment that matters |
| --- | --- | --- | --- | --- |
| 1 | Opens a client workspace after the client agrees | Limits what the agency may do and until when | REC-F13, IDN-F06, ORG-F03 | Each side knows its rights |
| 2 | Takes a role | Works in the client's job or posts for the client, always naming that an agency is acting | JOB-F01, REC-F13 | Candidates know who they talk to |
| 3 | Finds suitable people | Shows only people who agreed to be found by agencies | REC-F09, PRO-F07 | — |
| 4 | Asks the person before sending | Records consent for this client and this role, with an end date | REC-F13, IDN-F07, MSG-F02 | No one is presented without knowing |
| 5 | Submits | Checks for an earlier submission and applies the ownership rule | REC-F13 | The conflict shows now, not at the invoice |
| 6 | Follows and informs | Keeps candidate and client status in step | REC-F02, REC-F08, JOB-F06 | — |
| 7 | Closes the placement | Records the outcome for the agency's own reports and invoice | REC-F12, REC-F13 | — |

**Main alternative.** The client uses another recruiting system. The agency works in its own workspace and shares a link with the client's reviewer.
**Failure and recovery.** The client ends the agreement. Access ends on the agreed date; candidates are told who still holds their data; the agency keeps only what its own legal basis allows.
**End state.** Placement made with written consent and undisputed ownership.
**Evidence of success.** Submissions with recorded consent, which must be all; ownership conflicts; time to submission; placements per role.
**Releases.** R4.

## UJ-17 Institution runs placement

**Person and situation.** Prof. Reddy runs placement for 1,200 students with one assistant, several spreadsheets and a phone that rings all day.
**Goal.** A fair season with accurate figures and fewer urgent calls.
**Entry point.** The institution's organization context, before the season.

| Step | What the person does | What the system does | Features | Moment that matters |
| --- | --- | --- | --- | --- |
| 1 | Imports programmes, batches and students | Shows each faulty row with its reason; imports the correct rows; can undo the import | ORG-F07, ORG-F02 | The first import does not destroy trust |
| 2 | Writes the placement rules | Turns eligibility and one-offer rules into settings with an example of their effect | CAM-F05 | He sees who is affected before he publishes |
| 3 | Invites employers | Keeps contacts, history and visit dates | CAM-F07, MSG-F03 | — |
| 4 | Creates a drive with an employer | Uses the employer's own hiring steps; both see the same rounds | CAM-F05, REC-F02 | No double entry |
| 5 | Opens registration | Shows eligible students, those not eligible and why | CAM-F05, CAM-F06 | Every "why not me" has an answer |
| 6 | Runs the day | Shows rooms, slots, absences and late changes on one screen | CAM-F05, REC-F05, PLT-F01 | He can solve problems from a phone |
| 7 | Records results and offers | Applies the one-offer rule with a preview | CAM-F05, REC-F07 | — |
| 8 | Finds students without an offer | Suggests help for a group: practice, courses, mentors | LRN-F16, MNT-F05, CAR-F02 | Attention goes to those who need it, with their agreement |
| 9 | Publishes the report | Uses stated definitions and hides groups under 10 | CAM-F08 | A figure that he can defend |

**Main alternative.** Internships are part of the degree. He uses agreements, check-ins and evaluations (CAM-F02, CAM-F03).
**Failure and recovery.** An employer cancels on the morning of the drive. One action informs all registered students, releases rooms and slots, and restores eligibility used by the drive.
**End state.** Season closed, offers confirmed, report published, employers ready to return.
**Evidence of success.** Eligible students taking part; hours of staff work per drive, asked in a survey; errors found in the published report; employers returning next year.
**Releases.** R3: whole path with basic employer contacts; programme mentoring in step 8 and full employer relations in R4.

## UJ-18 Training provider sells programmes

**Person and situation.** A training firm with six trainers offers a 12-week course in accounts work. Its certificates are easy to copy, and companies ask for proof of results.
**Goal.** Full groups, certificates that can be checked, and corporate buyers.
**Entry point.** An organization context of type training provider.

| Step | What the person does | What the system does | Features | Moment that matters |
| --- | --- | --- | --- | --- |
| 1 | Creates and verifies the organization | Checks that it is real and may issue credentials | ORG-F01, ORG-F05 | — |
| 2 | Adds trainers and authors | Gives each the smallest suitable role | ORG-F02, IDN-F06 | — |
| 3 | Builds a path from courses, tests and a final project | Links outcomes to skills and to the credential | LRN-F07, LRN-F11, ASM-F05 | — |
| 4 | Defines the certificate | Shows the evidence level that the assessment method gives, and why | CRD-F02, SKL-F03 | They see that attendance alone is weak proof |
| 5 | Passes the review and publishes | Publishes outcomes, price, refund rule, and completion figures only when large enough | LRN-F12, LRN-F02, PAY-F01 | — |
| 6 | Opens a dated group | Manages schedule, live classes and attendance | LRN-F08, LRN-F09 | — |
| 7 | Helps people at risk | Points out inactivity early to the trainer | LRN-F16 | A call in week 3 saves a learner |
| 8 | Issues certificates | Signs, sends and allows correction | LRN-F15, CRD-F02, CRD-F06 | An employer checks one in seconds |
| 9 | Sells seats to a company | Takes a purchase order, reports progress as agreed with learners | PAY-F05, ORG-F08 | — |
| 10 | Is paid | Splits the money correctly and gives tax documents | PAY-F06, PAY-F09 | — |

**Main alternative.** A sponsor pays for places with stated criteria (LRN-F20, PAY-F03).
**Failure and recovery.** A certificate was issued to the wrong person. The firm revokes it with a reason; the check page shows "revoked"; the holder is informed and can dispute it.
**End state.** Completed group, checkable certificates, repeat buyers.
**Evidence of success.** Completion rate; credential checks by employers; refunds; corporate renewals.
**Releases.** R2: steps 1 to 5, 8, 10. R3: steps 6, 7 with groups. R4: step 9.

## UJ-19 Enterprise trains and moves staff

**Person and situation.** Mr. Mathew leads learning in a logistics company. A new system will change 400 jobs within a year.
**Goal.** Move people into new roles inside the company instead of replacing them.
**Entry point.** The company's organization context.

| Step | What the person does | What the system does | Features | Moment that matters |
| --- | --- | --- | --- | --- |
| 1 | Describes the new roles | Lists the skills with levels | SKL-F06, ORG-F10 | — |
| 2 | Invites employees to state their skills | Tells each person what the company sees, why, and what it may not be used for | ORG-F09, IDN-F07 | Employees believe it is for them, not against them |
| 3 | Looks at gaps by unit | Shows groups of at least 10 only | ORG-F11, ORG-F09 | — |
| 4 | Assigns a programme with licences | Sends assignments with reason, time and due date | ORG-F08, LRN-F07, PAY-F05 | Working time for learning is stated |
| 5 | Employees learn and prove | Records evidence that belongs to the employee | LRN-F03, ASM-F06, SKL-F03 | Their proof stays theirs if they leave |
| 6 | Offers internal projects and roles | Suggests roles with reasons; the employee decides whether to show interest | ORG-F10, CAR-F04 | Interest is not shown to the present manager until the employee agrees |
| 7 | People move | Uses the ordinary hiring steps with a named decision | REC-F02, REC-F06, REC-F07 | — |
| 8 | Reports to the board | Shows cost, completion, moves and unknowns | ORG-F11 | — |

**Main alternative.** Mandatory safety training: due dates, reminders, proof for the auditor, and an equal alternative for people who need an adjustment.
**Failure and recovery.** An employee declines to share skills. Nothing is inferred. The company sees "not shared", and assigned mandatory training still works.
**End state.** Roles filled from inside; a current skill picture made with agreement.
**Evidence of success.** Internal moves into the new roles; share of employees who chose to share skills; completion before the due date; employee trust in a yearly survey.
**Releases.** R4.

## UJ-20 Community owner

**Person and situation.** Imran leads a volunteer group of 3,000 testers on a chat app. Good answers disappear in a day, and advertising drives people away.
**Goal.** A calm place where knowledge stays.
**Entry point.** "Create a community."

| Step | What the person does | What the system does | Features | Moment that matters |
| --- | --- | --- | --- | --- |
| 1 | Writes purpose and rules | Offers a short rule set; shows the listing conditions | COM-F01 | Rules are clear before people arrive |
| 2 | Creates spaces and starting threads | Suggests a few, not many | COM-F02 | It does not look empty |
| 3 | Invites members | Gives an invitation link and approval options | COM-F01, PLT-F01 | — |
| 4 | Members ask and answer | Finds similar questions before posting; marks accepted answers | COM-F03 | A question answered within a day |
| 5 | Names moderators | Gives a queue, stated reasons and a second opinion | COM-F05, TRS-F02 | — |
| 6 | Turns good answers into guides | Keeps sources and authors | COM-F04 | Knowledge that lasts |
| 7 | Holds a monthly event | Connects the event to the community | EVT-F01, EVT-F04 | — |
| 8 | Charges for a small premium group | Shows what stays free; handles payment and cancellation | COM-F07, PAY-F04 | Members do not feel sold |

**Main alternative.** A private community for one institution, with membership from its records (ORG-F07, COM-F06).
**Failure and recovery.** Imran must stop. He passes ownership to a named person who accepts. If no owner answers for 60 days (config), moderators are offered ownership and then members are asked; if nobody takes over, the community is archived read-only rather than being deleted (COM-B04).
**End state.** Active members, reusable answers, fair rules.
**Evidence of success.** Share of questions with an accepted answer; time to first answer; returning members; removed posts upheld on appeal.
**Releases.** R3: steps 1 to 7. R5: step 8.

## UJ-21 Event organizer

**Person and situation.** Ritika runs a 36-hour student hackathon with four sponsors and 60 teams. Last year judging ended in an argument.
**Goal.** A smooth event with results that everyone accepts.
**Entry point.** Her organization context, "Create event".

| Step | What the person does | What the system does | Features | Moment that matters |
| --- | --- | --- | --- | --- |
| 1 | Creates the event page | Asks for time zone, access needs, conduct rules and contact | EVT-F01 | — |
| 2 | Opens registration | Handles forms, capacity, waiting list and tickets | EVT-F02, PAY-F02 | People know at once whether they have a place |
| 3 | Helps people form teams | Lets participants say what they offer and seek | EVT-F05, PRJ-F05 | A person who comes alone finds a team |
| 4 | Publishes judging criteria | Locks them before entries open | EVT-F05 | Fairness is visible in advance |
| 5 | Runs the event | Checks people in; sends announcements; accepts entries until the deadline with a stated grace period | EVT-F03, EVT-F05, PLT-F01 | The last ten minutes work |
| 6 | Judges | Gives judges independent sheets; handles conflicts of interest | EVT-F05 | — |
| 7 | Publishes results | Shows method and places; opens a short time for objections | EVT-F05, EVT-F08 | — |
| 8 | Sends proof | Gives attendance and result evidence at the right strength; offers entries as portfolio items | EVT-F03, SKL-F03, PRJ-F01, SOC-F05 | The weekend becomes something a person can show |

**Main alternative.** A career fair with booths and short talks (EVT-F07, R4), a coding contest (EVT-F06) or a webinar (EVT-F04).
**Failure and recovery.** The event is cancelled. One action informs everyone, returns ticket money and offers the new date. If the upload service fails near the deadline, the deadline moves for everybody and the log records why.
**End state.** Accepted results, evidence issued, sponsors with permitted contacts only.
**Evidence of success.** Attendance among registrants; entries submitted; objections upheld; refunds completed in the promised time.
**Releases.** R3. R4 adds career fairs.

## UJ-22 Guardian

**Person and situation.** Mrs. Kulkarni's son is 15. She does not use professional networks and is worried about strangers and costs.
**Goal.** Let him benefit, know the limits and be able to stop it.
**Entry point.** A message: "Aditya wants to use TalentSphere and needs your permission."

| Step | What the person does | What the system does | Features | Moment that matters |
| --- | --- | --- | --- | --- |
| 1 | Opens the request | Explains in her language, on one page, what it is, what it is not and what data is used | IDN-F09, PLT-F12 | She understands without help |
| 2 | Proves that she is an adult and the guardian | Uses the least intrusive accepted check; keeps the result, not the document | IDN-F09, CRD-F05 | The check itself is trustworthy |
| 3 | Chooses permissions one by one | Starts with everything optional turned off | IDN-F07, IDN-F09 | A real choice |
| 4 | Sees the guardian space | Shows what he can do and with whom he can speak; says that private messages are not shown | IDN-F09 | Protection without spying |
| 5 | Approves a paid course | Pays from her own account for his enrolment | PAY-F02, LRN-F02 | No cost without her |
| 6 | Receives a safety notice | States what happened, what was done, what she can do | TRS-F02, PLT-F01 | Calm, exact and quick |
| 7 | Withdraws permission | Stops processing at once and shows what is deleted and when | IDN-F07, IDN-F08 | Stopping is as easy as starting |

**Main alternative.** The school asks for permission. The page names the school, separates the school's uses from the platform's, and lets her refuse the second without losing the first where the law allows.
**Failure and recovery.** She is not the guardian or the contact is wrong. "This isn't me" closes the request, removes her contact data and tells the young person to check it.
**End state.** Informed consent on record, or none and no data kept.
**Evidence of success.** Guardians who finish without support; permissions changed later; time from safety notice to first view; share who can state correctly, in a test, who can contact the child.
**Releases.** R3. R4 adds the school explorer to the permissions.

## UJ-23 Moderator resolves a case

**Person and situation.** Joseph handles reports. Some material is upsetting. He is measured on fairness, not only on speed.
**Goal.** A correct, explained decision, made with only the data needed.
**Entry point.** The case queue in the staff console.

| Step | What the person does | What the system does | Features | Moment that matters |
| --- | --- | --- | --- | --- |
| 1 | Takes the next case | Orders by harm and time limit; joins reports about the same thing | TRS-F02, TRS-F01 | — |
| 2 | Reads the evidence | Blurs images and hides identities that are not needed; shows context in the original language | TRS-F02, TRS-F06 | He sees enough, not everything |
| 3 | Checks history and signals | Shows signals as hints with their source | TRS-F04, TRS-F08 | A signal is not a verdict |
| 4 | Chooses rule, action and length | Shows the published rule and typical actions; asks a second person for severe ones | TRS-F02 | — |
| 5 | Writes the reason | Provides a text for the affected person in plain words | TRS-F02, PLT-F01 | The person can understand what they did |
| 6 | The owning domain acts | Removes or limits the content everywhere, and confirms | TRS-F02, PLT-F03 | It is really gone from search as well |
| 7 | An appeal arrives | A different person decides; if changed, everything is restored | TRS-F03 | Being wrong can be corrected |

**Main alternative.** A report about a job that asks applicants for money. The post is paused at once, the organization is checked, and applicants are warned (TRS-F04, ORG-F05).
**Failure and recovery.** Immediate danger to a person. The case leaves the queue and goes to the on-call lead with the written procedure for authorities and helplines. The moderator can stop working on distressing cases without giving a reason.
**End state.** Decision, reason, notice and audit entry; the reporter is told the outcome in general words.
**Evidence of success.** Time to first action by harm class; decisions upheld in quality checks and appeals; repeat harm by the same person; moderator wellbeing survey.
**Releases.** R1.

## UJ-24 Finance closes the month

**Person and situation.** Anita closes the books by the fifth working day. Money comes from courses, subscriptions, promotions and later held funds, in more than one currency.
**Goal.** Books that match the payment provider and the bank, with every difference explained.
**Entry point.** The finance area of the staff console.

| Step | What the person does | What the system does | Features | Moment that matters |
| --- | --- | --- | --- | --- |
| 1 | Opens the month | Shows automatic daily matching and open differences | PAY-F10 | Most work is already done |
| 2 | Works through differences | Shows order, payment, fee and bank line side by side with a likely cause | PAY-F10, PAY-F08 | A difference is traced in minutes |
| 3 | Reviews refunds and chargebacks | Shows who approved what, and the effect on sellers | PAY-F08, PAY-F06 | — |
| 4 | Checks the payout run | Shows holds and reasons; a second person approves | PAY-F06, TRS-F06 | No one can pay themselves |
| 5 | Checks tax documents | Lists missing or refused tax data by seller | PAY-F09 | — |
| 6 | Corrects | Adds an opposite entry; never changes an old one | PAY-F10 | — |
| 7 | Closes the period | Locks it and creates the export for the accounting system | PAY-F10 | — |

**Main alternative.** A price or commission change takes effect in the middle of the month. Orders keep the rule valid at purchase (PAY-F01).
**Failure and recovery.** The provider's file is missing. The close shows exactly which day is not matched. She can close with a documented open item only with a second approval.
**End state.** Closed period, zero unexplained difference, export delivered.
**Evidence of success.** Working days to close; unexplained difference, target zero; payouts corrected after the run.
**Releases.** R2. R4 adds organization billing. R5 adds held funds.

## UJ-25 Person leaves and takes data

**Person and situation.** Neha is leaving the platform. She wants her certificates and history, and wants the rest gone.
**Goal.** Leave completely, without a fight and without losing proof she earned.
**Entry point.** Settings, "Your data".

| Step | What the person does | What the system does | Features | Moment that matters |
| --- | --- | --- | --- | --- |
| 1 | Opens "Your data" | Explains download, pause and delete in three short sections | IDN-F08 | She finds it in under a minute |
| 2 | Downloads a copy | Prepares a readable and a machine-readable file; informs her when ready | IDN-F08, PLT-F06 | It is really hers and she can use it |
| 3 | Exports credentials | Gives open-standard files that can be checked elsewhere | CRD-F07 | Her proof outlives the account |
| 4 | Sees open matters | Lists running subscription, payout, contract, applications, and organizations with no other owner, each with one solution | IDN-F08, PAY-F04, ORG-F02 | No surprise and no dead end |
| 5 | Confirms with a second factor | Says what is deleted, what is kept, why and until when | IDN-F03, IDN-F08 | Honest about what must be kept |
| 6 | Waits or changes her mind | Hides the account at once; lets her return within 14 days (config) | IDN-F08 | — |
| 7 | Gets the final notice | Confirms when every domain has finished | IDN-F08, TRS-F10 | The end is confirmed |

**Main alternative.** She only wants silence. "Pause" hides the profile and stops messages, with nothing deleted.
**Failure and recovery.** One domain cannot confirm the deletion. Privacy staff see it before the legal time limit, and she is told if it will be late and why. If the account was stolen, recovery (IDN-F04) has priority over deletion.
**End state.** Data removed or anonymized, legal remains explained, proof in her hands.
**Evidence of success.** Requests completed in the promised time; support tickets per request; exports that open without error; people who return within a year.
**Releases.** R0: steps 1, 2, 4 to 7. R1: privacy operations desk. R4: step 3 with open standards; from R2 until then, a signed document with a check link.

## UJ-26 Lifelong learner

**Person and situation.** Mr. Dutta, 58, wants to understand solar power for his village committee. He does not want a job or a social feed.
**Goal.** Learn at his own speed, with large text and in Hindi.
**Entry point.** A course link from a friend.

| Step | What the person does | What the system does | Features | Moment that matters |
| --- | --- | --- | --- | --- |
| 1 | Opens the course | Shows language, captions, effort and price in plain words | LRN-F02, PLT-F12 | He knows that it is for him |
| 2 | Joins and says "I want to learn" | Leaves job and network areas out of his menu | IDN-F01, PRO-F01 | He is not treated as a job seeker |
| 3 | Learns on a tablet | Keeps position, notes, speed and text size; works offline | LRN-F03, LRN-F10, PLT-F08 | He can stop and return without loss |
| 4 | Checks understanding | Gives feedback without a public score | LRN-F04 | — |
| 5 | Asks a question | Shows earlier answers first | LRN-F10, COM-F03 | — |
| 6 | Finishes | Marks completion; a certificate is offered, not pushed | LRN-F15 | — |
| 7 | Keeps knowledge fresh | Offers short review sessions that he can turn off | LRN-F19 | — |
| 8 | Continues with a related topic or a local group | Suggests with reasons | LRN-F01, COM-F01, PLT-F04 | — |

**Main alternative.** He watches without tests. The course works as reading and viewing; only the certificate needs the checks.
**Failure and recovery.** He pays twice by mistake. The second order is recognised as a duplicate and refunded without a request (PAY-F08).
**End state.** Knowledge he uses; a profile that stays private.
**Evidence of success.** Learners who reach their own stated aim, asked at the end; completion; use of captions and text size; support requests per learner.
**Releases.** R2: steps 1 to 4, 6. R3: steps 5 with communities, 7, 8.

## UJ-27 Non-technical professional

**Person and situation.** Sunita is a hospital ward coordinator with 11 years of experience. She has no certificates for what she does best: scheduling, calm in emergencies, training new staff. Most platforms seem to be made for programmers.
**Goal.** Show practical skill, and find a better position nearby.
**Entry point.** A job alert forwarded by a colleague, opened on an entry-level phone.

| Step | What the person does | What the system does | Features | Moment that matters |
| --- | --- | --- | --- | --- |
| 1 | Reads the job on her phone | Loads quickly on a weak connection; shows shift, place, pay | JOB-F03, PLT-F12 | The words fit her field |
| 2 | Builds a profile with little typing | Suggests skills from job titles in care work; she picks | PRO-F01, PRO-F02, SKL-F01 | "Yes, that is what I do" |
| 3 | Describes two situations she handled | Uses a simple form: situation, action, result, without patient data | PRJ-F01 | Experience becomes something to show |
| 4 | Asks a former supervisor to confirm | Sends a link that takes the supervisor two minutes | CRD-F04, PRJ-F04, PRO-F08 | Proof from people, not only tests |
| 5 | Takes a short situational test, if she wants | Uses realistic cases, a language of her choice and no code | ASM-F08, ASM-F04 | A test that respects her work |
| 6 | Searches by distance, shift and pay | Combines the filters and saves an alert | JOB-F02, JOB-F04 | — |
| 7 | Applies from the phone | Works without a résumé file; creates one from the profile | JOB-F05, PRO-F04 | Done in one bus ride |
| 8 | Agrees an interview time and gets a clear answer | Sends reminders by the channel she uses | REC-F05, JOB-F06, PLT-F01 | — |

**Main alternative.** The organization still wants paper certificates. She can upload scans to share privately; they are marked "claimed" until an issuer confirms them (CRD-F01).
**Failure and recovery.** The connection drops while sending. The application stays on the phone as "not sent yet", is sent once when the connection returns, and then confirmed (PLT-F08, JOB-F05). Before R2 the form keeps the draft and she sends it again.
**End state.** A better job nearby; experience confirmed by people who saw it.
**Evidence of success.** Profile completion on phones; people outside technology with at least one confirmed evidence item; interviews by occupation group; application completion on weak connections.
**Releases.** R1: steps 1 to 3, 6 to 8, employment verification and contribution confirmation. R2: tests, offline sending. R3: written references.

---

## Rules shared by all journeys

1. **Leave and return.** Every journey can be interrupted at every step. The home of the context shows the next step.
2. **No dead ends.** Every refusal gives a reason, a next action and, where a decision affects a person, a way to contest it.
3. **People decide.** A named person makes hiring, grading, sanction and verification decisions. The interface shows the name or role.
4. **Money is clear before commitment.** Full price, rules and dates are on the same screen as the button.
5. **Other people's names need their agreement.** Confirmations, references, credits and submissions wait for the person named.
6. **One journey, several devices.** A step started on a phone can be finished on another device.

## Features that support journeys without a step of their own

| Feature | Journeys it serves | Part it plays |
| --- | --- | --- |
| IDN-F02 | all | Signing in between steps |
| PLT-F02, PLT-F05 | all | Next step on return; shortcuts |
| PLT-F13, TRS-F05 | all | Help at the point of failure |
| PLT-F14 | UJ-02, UJ-26, UJ-27 | Native apps from R4 |
| PLT-F09, TRS-F07, TRS-F09 | UJ-23, UJ-24 and measurement of all | Trusted figures and controlled settings |
| MSG-F01, MSG-F05 | UJ-03, UJ-05, UJ-07, UJ-10, UJ-11 | Conversation and its safety |
| MSG-F04 | UJ-13, UJ-21 | Team talk |
| SOC-F01, SOC-F04 | UJ-05, UJ-07, UJ-12 | Connections and responses |
| SOC-F09 | UJ-14, UJ-17, UJ-18 | The organization's public voice |
| SOC-F11 | UJ-03, UJ-13 | A warm way to a first contact |
| ASM-F01, ASM-F07 | UJ-02, UJ-06, UJ-18 | Questions and grading behind each test |
| ASM-F10 | UJ-06, UJ-07 | Open-ended proof of design and case skill |
| CAR-F05, CAR-F06, CAR-F08 | UJ-03, UJ-04 | Readiness, interview preparation, assistant |
| SKL-F07, JOB-F09 | UJ-04, UJ-17, UJ-19 | Demand and pay facts with sample size |
| JOB-F08 | UJ-03, UJ-14 | What people say about an employer |
| PRO-F09, PRO-F10 | UJ-05, UJ-07 | Who looked; more languages |
| PRJ-F07 | UJ-02, UJ-06 | Projects to join |
| CAM-F04, CAM-F09 | UJ-02, UJ-15 | Apprentice and trainee entry, using the drive and hiring steps |
| LRN-F17, LRN-F18 | UJ-17, UJ-18 | Academic credit and existing learning tools |
| FRL-F08 | UJ-11, UJ-12 | Several people under one contract |
| PLT-F10 | UJ-15, UJ-16, UJ-18 | Connections to other systems |

## Use in delivery

| Use | Rule |
| --- | --- |
| Release gate | A release is accepted only if its journeys pass end to end, including the failure paths written here, with the assistive technology listed in [accessibility](../03-experience/ACCESSIBILITY.md) |
| Test design | Each journey has at least one end-to-end test for the main path and one for the failure path, owned by the [testing strategy](../04-engineering/TEST_STRATEGY.md) |
| Research | Each journey is tried with at least five people from the segment before its release, following the [usability test plan](../03-experience/UX_SPECIFICATION.md#12-measurement-and-research) |
| Change | A new feature must name the journey step it improves. If there is none, the feature or the journey is missing |
