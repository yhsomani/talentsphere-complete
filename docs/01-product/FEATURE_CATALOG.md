# Feature catalogue

This file owns the identity of every product domain and feature: its ID, purpose, users, release and dependencies. The behaviour of each feature is in the domain group's file under [features/](../features/README.md). Nothing here is built; every row is a proposed requirement.

## How to read it

- **ID.** `LRN-F03` is the third feature of the Learning domain. An ID is never reused or renumbered. A dropped feature keeps its row with the release `Dropped`.
- **Release.** The first release that contains a usable version. Definitions are in the [roadmap](../05-project-management/IMPLEMENTATION_ROADMAP.md).
- **Priority.** `M` must be in that release, `S` should be, `C` could be.
- **Depends on.** Features that must exist first. Every feature that needs a signed-in person also depends on IDN-F01 and IDN-F02; the table does not repeat it.

| Release | Name | What it proves |
| --- | --- | --- |
| R0 | Foundation | The platform can be operated safely: identity, tenancy, audit, delivery pipeline |
| R1 | Verified career loop | A person can show checked evidence and be hired on it |
| R2 | Learn and prove | Learning and assessment produce evidence that employers use |
| R3 | Network and campus | Institutions, communities and mentors bring people in and keep them progressing |
| R4 | Enterprise | Large employers and institutions can run hiring and learning on the platform |
| R5 | Open marketplace | Independent work, ventures, partners and further countries |

## Domains

| Code | Domain | Purpose | Specification |
| --- | --- | --- | --- |
| IDN | Identity and access | Who someone is, how they sign in, what they may do and what they agreed to | [identity-profile](../features/identity-profile/SPEC.md) |
| PRO | Professional profile | One professional identity, many controlled views of it | [identity-profile](../features/identity-profile/SPEC.md) |
| SKL | Skills and evidence | The shared skill language and the proof behind each skill | [skills-assessment-credentials](../features/skills-assessment-credentials/SPEC.md) |
| ASM | Assessment and practice | Practice, exams and evaluation, including isolated code execution | [skills-assessment-credentials](../features/skills-assessment-credentials/SPEC.md) |
| CRD | Credentials and verification | Issue, check, share and revoke claims | [skills-assessment-credentials](../features/skills-assessment-credentials/SPEC.md) |
| LRN | Learning | Courses, programmes, cohorts and teaching | [learning](../features/learning/SPEC.md) |
| SOC | Professional network | Connections, feed and publishing | [social-community-events](../features/social-community-events/SPEC.md) |
| MSG | Messaging | Private conversations with consent and safety | [social-community-events](../features/social-community-events/SPEC.md) |
| COM | Communities | Groups, forums and shared knowledge | [social-community-events](../features/social-community-events/SPEC.md) |
| EVT | Events and competitions | Webinars, fairs, hackathons and contests | [social-community-events](../features/social-community-events/SPEC.md) |
| JOB | Job marketplace | Publish, find and apply to work | [jobs-recruitment](../features/jobs-recruitment/SPEC.md) |
| REC | Recruitment | Employer hiring from requisition to accepted offer | [jobs-recruitment](../features/jobs-recruitment/SPEC.md) |
| CAM | Early careers and campus | Internships, apprenticeships and campus placement | [campus-freelance-ventures](../features/campus-freelance-ventures/SPEC.md) |
| FRL | Freelance and services | Independent work with milestones and protected payment | [campus-freelance-ventures](../features/campus-freelance-ventures/SPEC.md) |
| VEN | Ventures | Support for people who start something | [campus-freelance-ventures](../features/campus-freelance-ventures/SPEC.md) |
| PRJ | Projects and portfolio | Work that can be shown and checked | [portfolio-career-mentorship](../features/portfolio-career-mentorship/SPEC.md) |
| CAR | Career development | Goals, gaps, plans and next steps | [portfolio-career-mentorship](../features/portfolio-career-mentorship/SPEC.md) |
| MNT | Mentorship and guidance | Human help, booked and accountable | [portfolio-career-mentorship](../features/portfolio-career-mentorship/SPEC.md) |
| ORG | Organizations and institutions | Workspaces, people, departments, programmes and workforce | [organizations-commerce](../features/organizations-commerce/SPEC.md) |
| PAY | Commerce and finance | Prices, orders, subscriptions, payouts and books | [organizations-commerce](../features/organizations-commerce/SPEC.md) |
| TRS | Trust, safety and administration | Keep the platform honest and governed | [trust-platform](../features/trust-platform/SPEC.md) |
| PLT | Platform services | Notifications, search, recommendations, files, AI, analytics, integrations | [trust-platform](../features/trust-platform/SPEC.md) |

Eight domains go beyond the original brief: SKL and CRD are separated from assessment because proof must outlive the test that produced it; MSG is separated from the network because hiring and mentorship need it without a feed; FRL and VEN cover independent work and entrepreneurship; TRS and PLT hold what every domain shares; and workforce features in ORG continue the relationship after the hire.

## IDN — Identity and access

| ID | Feature | Purpose | Primary users | Release | Priority | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| IDN-F01 | Registration and age gate | Create one account by email, phone or an identity provider, and apply the right age protection | Everyone | R0 | M | — |
| IDN-F02 | Sign-in and sessions | Passwords, passkeys, one-time codes, identity providers, device list, sign-out everywhere | Everyone | R0 | M | IDN-F01 |
| IDN-F03 | Account security | Multi-factor authentication, step-up checks, security alerts, sign-in history | Everyone | R0 | M | IDN-F02 |
| IDN-F04 | Account recovery | Regain access without giving attackers a shortcut | Everyone | R0 | M | IDN-F02 |
| IDN-F05 | Capabilities and context switching | One person acts as learner, instructor, mentor, recruiter or freelancer without a second account | Everyone | R0 | M | IDN-F02 |
| IDN-F06 | Permission and delegation service | Roles as editable bundles of permissions, scoped, time-limited and delegable | Org admins, staff | R0 | M | IDN-F05 |
| IDN-F07 | Consent and preference centre | Record, show and withdraw every consent by purpose | Everyone | R0 | M | IDN-F01, TRS-F07 |
| IDN-F08 | Data export, correction and account deletion | Act on data rights without a support ticket | Everyone | R0 | M | IDN-F07, PLT-F06 |
| IDN-F09 | Guardian-linked accounts | People under 18 take part safely with verifiable guardian consent | Learners aged 13 to 17, guardians | R3 | M | IDN-F07, TRS-F02, CRD-F05 |
| IDN-F10 | Enterprise sign-in and provisioning | SAML and OpenID Connect sign-in, SCIM user sync | Enterprises, universities | R4 | M | IDN-F06, ORG-F03, ORG-F05 |

## PRO — Professional profile

| ID | Feature | Purpose | Primary users | Release | Priority | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| PRO-F01 | Guided onboarding | Turn intent into a useful first session and a started profile | New users | R1 | M | PRO-F02 |
| PRO-F02 | Profile core and sections | Headline, summary, education, experience, languages, publications, achievements, volunteering | All individuals | R1 | M | IDN-F01 |
| PRO-F03 | Résumé import | Fill the profile from a file or an export the person owns, for review before saving | Job seekers | R1 | M | PRO-F02, PLT-F06 |
| PRO-F04 | Résumé builder and variants | Build tailored résumés from profile facts and keep versions | Job seekers | R1 | M | PRO-F02 |
| PRO-F05 | Visibility and audience controls | Decide per section who sees what | All individuals | R1 | M | PRO-F02, IDN-F07 |
| PRO-F06 | Public profile page | A shareable, indexable page that shows only what the person published | All individuals | R1 | M | PRO-F05 |
| PRO-F07 | Open-to-work and work preferences | State role, pay, location and notice preferences, and hide them from the current employer | Job seekers | R1 | M | PRO-F05 |
| PRO-F08 | Recommendations and references | Written recommendations from people with a stated relationship | Professionals | R3 | S | SOC-F01, PRO-F02 |
| PRO-F09 | Profile analytics | Show who viewed, from which kind of organization, and what was opened, within privacy limits | Professionals | R3 | S | PRO-F06, PLT-F09 |
| PRO-F10 | Multilingual profile | Keep translated versions of one profile | International and regional-language users | R5 | C | PRO-F02, PLT-F12 |

## SKL — Skills and evidence

| ID | Feature | Purpose | Primary users | Release | Priority | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| SKL-F01 | Skill taxonomy | One governed vocabulary of skills, roles, levels and synonyms | All domains | R1 | M | TRS-F07 |
| SKL-F02 | Personal skill record | The skills a person claims, with level, recency and proof status | All individuals | R1 | M | SKL-F01, PRO-F02 |
| SKL-F03 | Evidence ledger | Every proof behind a skill: source, date, strength, status, revocation | All individuals, employers | R1 | M | SKL-F02 |
| SKL-F04 | Skill endorsement by qualified peers | A colleague confirms a skill in a stated context | Professionals | R3 | S | SKL-F03, SOC-F01 |
| SKL-F05 | Skill freshness | Show when proof is old and suggest how to renew it | All individuals | R3 | S | SKL-F03 |
| SKL-F06 | Role and skill requirement maps | What a role needs, from the taxonomy and live job posts | Job seekers, employers, institutions | R1 | M | SKL-F01, JOB-F01 |
| SKL-F07 | Skill demand insight | Which skills are asked for, where, and how sure the figure is | Learners, institutions, employers | R4 | S | SKL-F06, PLT-F09 |

## ASM — Assessment and practice

| ID | Feature | Purpose | Primary users | Release | Priority | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| ASM-F01 | Question bank | Versioned, reviewed items of many types with exposure control | Assessment authors | R2 | M | SKL-F01, ORG-F02 |
| ASM-F02 | Coding workspace | Edit, run and test code in the browser | Learners, candidates | R2 | M | ASM-F03 |
| ASM-F03 | Isolated code execution | Run untrusted programs and SQL without risk to people or data | ASM, LRN, EVT, REC | R2 | M | PLT-F06 |
| ASM-F04 | Practice library | Coding, SQL, aptitude and domain problems with hints and discussion | Learners, job seekers | R2 | M | ASM-F01, ASM-F02 |
| ASM-F05 | Assessment builder | Compose timed tests from the bank with sections, rules and scoring | Instructors, employers, institutions | R2 | M | ASM-F01 |
| ASM-F06 | Assessment delivery | Schedule, start, autosave, time and submit, on weak connections too | Test takers | R2 | M | ASM-F05 |
| ASM-F07 | Evaluation and grading | Automatic, rubric and blended scoring with a human decision where it matters | Graders | R2 | M | ASM-F06 |
| ASM-F08 | Skill validation exams | Platform exams that award strong evidence | All individuals | R2 | M | ASM-F06, ASM-F07, CRD-F02, CRD-F05 |
| ASM-F09 | Integrity and appeals | Proportionate integrity signals, human review and appeal | Test takers, reviewers | R2 | M | ASM-F06, TRS-F03 |
| ASM-F10 | System design and case exercises | Open-ended exercises with canvas, rubric and reviewer | Engineers, designers, business roles | R3 | S | ASM-F07 |
| ASM-F11 | Mock interviews | Practise with a peer, a mentor or a guided simulator | Job seekers | R3 | S | MNT-F03, PLT-F07 |
| ASM-F12 | Live technical interview room | Shared editor, canvas and structured notes for a real interview | Interviewers, candidates | R4 | S | ASM-F02, REC-F05 |
| ASM-F13 | Assessment history and analytics | A person's results and an author's item quality | Test takers, authors | R2 | S | ASM-F07 |

## CRD — Credentials and verification

| ID | Feature | Purpose | Primary users | Release | Priority | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| CRD-F01 | Credential wallet | Hold credentials earned here or brought from elsewhere | All individuals | R1 | M | SKL-F03 |
| CRD-F02 | Credential issuing | Issue signed certificates and badges with criteria and expiry | Instructors, institutions, employers | R2 | M | CRD-F01, ORG-F05 |
| CRD-F03 | Public verification page | Anyone can check a credential from a link or code | Employers, the public | R2 | M | CRD-F02 |
| CRD-F04 | Employment and education verification | The organization named in a claim confirms or declines it | Professionals, employers, institutions | R1 | M | PRO-F02, ORG-F05 |
| CRD-F05 | Identity verification | Confirm a real person through a provider and keep the least data | High-trust roles | R2 | M | IDN-F07 |
| CRD-F06 | Revocation, correction and dispute | Fix or withdraw a claim, and tell those who relied on it | Issuers, holders | R2 | M | CRD-F02 |
| CRD-F07 | Portable credentials | Export and accept open-standard credentials | All individuals, issuers | R4 | S | CRD-F02 |

## LRN — Learning

| ID | Feature | Purpose | Primary users | Release | Priority | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| LRN-F01 | Course catalogue and discovery | Find, compare and judge courses honestly | Learners | R2 | M | PLT-F03, SKL-F01 |
| LRN-F02 | Course page and enrolment | See outcomes, requirements, price and proof, then enrol | Learners | R2 | M | LRN-F01, PAY-F02 |
| LRN-F03 | Learning player | Video, reading, interactive and downloadable lessons with progress | Learners | R2 | M | LRN-F02, PLT-F06, PLT-F08 |
| LRN-F04 | Quizzes and knowledge checks | Low-stakes checks with feedback | Learners | R2 | M | LRN-F03, ASM-F05, ASM-F06, ASM-F07 |
| LRN-F05 | Assignments and peer review | Submit work, review peers blind, receive feedback | Learners, instructors | R2 | M | LRN-F03, ASM-F07, PLT-F06 |
| LRN-F06 | Guided projects | Step-by-step practical work that ends in a portfolio item | Learners | R2 | M | LRN-F03, PRJ-F01, ASM-F03 |
| LRN-F07 | Learning paths and specializations | Ordered programmes with prerequisites and a capstone | Learners, institutions | R2 | S | LRN-F02, CRD-F02, SKL-F03 |
| LRN-F08 | Cohort learning | Dated groups with a schedule, facilitator and shared pace | Learners, instructors | R3 | S | LRN-F02, COM-F01, PLT-F11 |
| LRN-F09 | Live sessions | Scheduled classes with attendance, chat, polls and recording by consent | Learners, instructors | R3 | S | LRN-F03, PLT-F11 |
| LRN-F10 | Course questions and notes | Questions tied to a lesson, instructor answers, private notes | Learners, instructors | R2 | S | LRN-F03, TRS-F01 |
| LRN-F11 | Course authoring studio | Build, preview, version and submit a course | Instructors | R2 | M | PLT-F06, ASM-F05, PAY-F06 |
| LRN-F12 | Course quality review and publishing | Check before publishing and after change | Reviewers, instructors | R2 | M | LRN-F11, TRS-F02 |
| LRN-F13 | Instructor profile and dashboard | Teaching reputation, learners, questions, earnings summary | Instructors | R2 | M | LRN-F11, PAY-F06, CRD-F04 |
| LRN-F14 | Course reviews | Ratings from people who did the work | Learners | R2 | S | LRN-F03, TRS-F01 |
| LRN-F15 | Completion and certificates | Clear completion rules that lead to a credential | Learners | R2 | M | LRN-F03, CRD-F02, SKL-F03 |
| LRN-F16 | Learning analytics | Progress for the learner, early warning for the teacher | Learners, instructors, institutions | R2 | S | LRN-F03, PLT-F09 |
| LRN-F17 | Academic programmes and credit | Terms, credit value, transcripts and partner recognition | Institutions | R4 | S | LRN-F07, ORG-F07, CRD-F02 |
| LRN-F18 | Learning-tool interoperability | Import, export and launch through open standards | Institutions, enterprises | R4 | S | LRN-F11, PLT-F10 |
| LRN-F19 | Review practice | Spaced practice built from what was learned | Learners | R3 | C | LRN-F04 |
| LRN-F20 | Scholarships and financial aid | Funded access with clear criteria | Learners, sponsors | R3 | S | LRN-F02, PAY-F03 |

## SOC — Professional network

| ID | Feature | Purpose | Primary users | Release | Priority | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| SOC-F01 | Connections and follows | Mutual connections, one-way follows, block and mute. Block and mute ship in R1, with messaging | All individuals | R3 | M | PRO-F06 |
| SOC-F02 | Feed | Relevant posts with a reason for each and a chronological choice | All individuals | R3 | S | SOC-F01, SOC-F03 |
| SOC-F03 | Post composer | Text, image, video, document, link, poll and audience | All individuals | R3 | M | PLT-F06, TRS-F02 |
| SOC-F04 | Reactions, comments and reposts | Respond, reply, quote and share | All individuals | R3 | M | SOC-F03 |
| SOC-F05 | Achievement publishing | Share a verified result in one step, only when the person chooses | All individuals | R3 | M | SOC-F03, CRD-F01 |
| SOC-F06 | Articles | Long-form writing with drafts and sources | Creators, experts | R3 | S | SOC-F03 |
| SOC-F07 | Newsletters | Publish to subscribers on and off the platform | Creators, organizations | R4 | S | SOC-F06, PLT-F01 |
| SOC-F08 | Topics, mentions and hashtags | Follow subjects and bring people in | All individuals | R3 | S | SOC-F03, SKL-F01 |
| SOC-F09 | Organization updates and followers | An organization's public voice, with followers | Organizations | R3 | M | ORG-F05, SOC-F03 |
| SOC-F10 | Creator tools | Scheduling, series, audience insight and earnings link | Creators | R4 | S | SOC-F06, PLT-F09 |
| SOC-F11 | Warm introductions | Ask a shared contact for an introduction | Job seekers, founders | R4 | C | SOC-F01, MSG-F01 |

## MSG — Messaging

| ID | Feature | Purpose | Primary users | Release | Priority | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| MSG-F01 | Direct conversations | One-to-one messages with delivery state, attachments and search | All individuals | R1 | M | PLT-F06 |
| MSG-F02 | Message requests and contact rules | Strangers ask first; limits apply by age and context | All individuals | R1 | M | MSG-F01, TRS-F01 |
| MSG-F03 | Context threads | Threads tied to an application, booking, contract or course | Candidates, recruiters, mentors, clients | R1 | M | MSG-F01 |
| MSG-F04 | Group conversations | Small named groups | Teams, cohorts | R3 | S | MSG-F01 |
| MSG-F05 | Message safety | Scam warnings, link checks, report from the thread | All individuals | R1 | M | MSG-F01, TRS-F02 |

## COM — Communities

| ID | Feature | Purpose | Primary users | Release | Priority | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| COM-F01 | Community creation and membership | Public, private and institution communities with rules and roles | Community owners, members | R3 | M | SOC-F03 |
| COM-F02 | Discussion spaces | Channels and threaded topics | Members | R3 | M | COM-F01 |
| COM-F03 | Questions and accepted answers | Reusable answers with voting and sources | Members, experts | R3 | M | COM-F02 |
| COM-F04 | Knowledge library | Curated guides and resources | Community owners | R3 | S | COM-F02 |
| COM-F05 | Community moderation | Roles, queues, rules and escalation | Community moderators | R3 | M | COM-F01, TRS-F02 |
| COM-F06 | Alumni communities | Graduates of an institution or programme stay connected | Alumni, institutions | R4 | S | COM-F01, ORG-F07 |
| COM-F07 | Paid memberships | Owners charge for access | Creators, professional bodies | R5 | C | COM-F01, PAY-F04, PAY-F06 |

## EVT — Events and competitions

| ID | Feature | Purpose | Primary users | Release | Priority | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| EVT-F01 | Event creation and pages | Online, in-person and mixed events with agenda and speakers | Organizers | R3 | M | ORG-F02 |
| EVT-F02 | Registration and ticketing | Forms, capacity, waiting list, free and paid tickets | Attendees, organizers | R3 | M | EVT-F01, PAY-F02 |
| EVT-F03 | Attendance and participation record | Check-in, online presence and proof of attendance | Attendees, organizers | R3 | M | EVT-F02, SKL-F03 |
| EVT-F04 | Webinars and workshops | Run a live session with questions and resources | Organizers | R3 | S | EVT-F01, PLT-F11 |
| EVT-F05 | Hackathons | Teams, submissions, judging and results | Builders, sponsors | R3 | S | EVT-F02, PRJ-F05 |
| EVT-F06 | Coding competitions | Timed contests with fair ranking | Developers, institutions | R3 | S | ASM-F06, EVT-F02 |
| EVT-F07 | Career fairs | Employer booths, queues and short meetings | Students, employers | R4 | S | EVT-F02, JOB-F01 |
| EVT-F08 | Leaderboards and recognition | Opt-in ranking that shows its method | Participants | R3 | S | EVT-F06 |

## JOB — Job marketplace

| ID | Feature | Purpose | Primary users | Release | Priority | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| JOB-F01 | Job publishing | Structured posts with pay, skills, location and fairness checks | Recruiters | R1 | M | ORG-F05, SKL-F01, TRS-F04, TRS-F07 |
| JOB-F02 | Job search and filters | Precise search by role, skill, pay, place, mode, eligibility | Job seekers | R1 | M | PLT-F03, PLT-F12, SKL-F01 |
| JOB-F03 | Job page and explained fit | The full offer, and what does and does not match | Job seekers | R1 | M | JOB-F01, SKL-F06, PRO-F07, SKL-F03 |
| JOB-F04 | Saved jobs and alerts | Keep jobs and hear about new ones at a chosen pace | Job seekers | R1 | S | JOB-F02, PLT-F01 |
| JOB-F05 | Application | Apply with a profile snapshot, résumé, evidence and answers | Job seekers | R1 | M | JOB-F01, PRO-F04, PLT-F06, SKL-F03 |
| JOB-F06 | Application tracking | See the status, next step, messages and history | Job seekers | R1 | M | JOB-F05, MSG-F03 |
| JOB-F07 | Job recommendations | Suggestions with reasons and controls | Job seekers | R2 | S | JOB-F02, PLT-F04, CAR-F01 |
| JOB-F08 | Employer reviews | Reviews of work and interviews with moderation and right of reply | Job seekers, employers | R4 | S | CRD-F04, TRS-F02, TRS-F03 |
| JOB-F09 | Pay insight | Pay ranges with source, sample size and privacy floor | Job seekers, employers | R4 | S | JOB-F01, PLT-F09, IDN-F07 |
| JOB-F10 | Job promotion | Clearly labelled paid visibility | Employers | R2 | S | JOB-F01, PAY-F02 |
| JOB-F11 | Referrals | Ask for and give a referral with accountability | Job seekers, employees | R4 | S | SOC-F01, JOB-F05, ORG-F02 |
| JOB-F12 | External job distribution and import | Send posts out and bring posts in, without duplicates | Employers | R4 | S | JOB-F01, PLT-F10 |

## REC — Recruitment

| ID | Feature | Purpose | Primary users | Release | Priority | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| REC-F01 | Requisitions and approval | Agree headcount, pay band and team before posting | Hiring managers, recruiters | R4 | S | ORG-F03 |
| REC-F02 | Hiring pipeline | Stages, moves, bulk actions and history for each job | Recruiters | R1 | M | JOB-F05 |
| REC-F03 | Screening | Questions, eligibility rules and human review | Recruiters | R1 | M | REC-F02 |
| REC-F04 | Candidate assessment | Send a relevant, proportionate test and see the result in context | Recruiters, candidates | R2 | M | REC-F02, ASM-F06 |
| REC-F05 | Interview scheduling | Propose, book, move and remind across time zones | Recruiters, interviewers, candidates | R1 | M | REC-F02, PLT-F11 |
| REC-F06 | Scorecards and hiring decision | Independent structured feedback before discussion | Interviewers, hiring managers | R1 | M | REC-F05 |
| REC-F07 | Offers and acceptance | Prepare, approve, send, negotiate and accept | Recruiters, candidates | R1 | M | REC-F06 |
| REC-F08 | Candidate communication | Templates, scheduled updates and respectful rejection | Recruiters | R1 | M | MSG-F03 |
| REC-F09 | Candidate search | Find people who chose to be found, by evidence | Recruiters | R2 | M | PRO-F07, PLT-F03, PAY-F04 |
| REC-F10 | Talent pools and outreach | Keep consenting people warm and contact them within limits | Recruiters | R2 | S | REC-F09, MSG-F02 |
| REC-F11 | Workflow configuration | Stages, rules, templates and automation per organization | Recruiting operations | R4 | S | REC-F02 |
| REC-F12 | Recruitment analytics | Speed, conversion, source and fairness measures | Recruiting leaders | R2 | S | REC-F02, PLT-F09 |
| REC-F13 | Agency recruiting | Agencies act for clients with clear ownership of candidates | Agencies, employers | R4 | S | REC-F02, IDN-F06 |
| REC-F14 | Hire handover | Send the accepted hire to onboarding and to HR systems | Recruiters, HR | R4 | S | REC-F07, ORG-F09 |

## CAM — Early careers and campus

| ID | Feature | Purpose | Primary users | Release | Priority | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| CAM-F01 | Internship marketplace | Internships with stipend, duration, mentor and learning goals | Students, employers | R2 | M | JOB-F01, JOB-F05, ORG-F05 |
| CAM-F02 | Internship agreement and tracking | Agreed goals, logs, check-ins and issues | Interns, supervisors, institutions | R3 | M | CAM-F01, MSG-F03, PLT-F01, REC-F07 |
| CAM-F03 | Internship completion and evaluation | Two-way evaluation, completion record and evidence | Interns, supervisors | R3 | M | CAM-F02, CRD-F02, SKL-F03 |
| CAM-F04 | Apprenticeships | Contracted training on the job with statutory fields | Apprentices, employers | R4 | S | CAM-F02, REC-F07 |
| CAM-F05 | Campus placement drives | Eligibility, rounds, slots, offers and one-offer rules | Placement officers, employers, students | R3 | M | ORG-F07, REC-F02, JOB-F05 |
| CAM-F06 | Student placement workspace | One place for drives, deadlines, documents and results | Students | R3 | M | CAM-F05, PLT-F11, PRO-F04 |
| CAM-F07 | Employer and campus relations | Invitations, visit calendar, agreements and history | Placement officers, employers | R4 | S | CAM-F05, ORG-F06 |
| CAM-F08 | Placement reporting | Outcome reports with clear definitions | Institutions | R3 | S | CAM-F05, PLT-F09 |
| CAM-F09 | Graduate and trainee programmes | Structured intakes with rotations | Employers, graduates | R4 | C | CAM-F01, REC-F11, CAM-F02 |
| CAM-F10 | School explorer | Career exploration for ages 13 to 17 without recruitment | School students, guardians, schools | R4 | S | IDN-F09, CAR-F01, ORG-F07 |

## FRL — Freelance and services

| ID | Feature | Purpose | Primary users | Release | Priority | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| FRL-F01 | Service profile and packages | Offer clear services with scope, price and proof | Freelancers, consultants | R5 | M | PRO-F06, PRJ-F02 |
| FRL-F02 | Project briefs | Describe work and invite or receive proposals | Clients | R5 | M | ORG-F01 |
| FRL-F03 | Proposals and selection | Compare proposals on scope, evidence and price | Freelancers, clients | R5 | M | FRL-F02 |
| FRL-F04 | Contracts and milestones | Agreed scope, changes, deliverables and acceptance | Freelancers, clients | R5 | M | FRL-F03 |
| FRL-F05 | Protected payment | Money is secured before work starts and released on acceptance | Freelancers, clients | R5 | M | FRL-F04, PAY-F07 |
| FRL-F06 | Work disputes | Structured resolution with evidence | Freelancers, clients, staff | R5 | M | FRL-F05, TRS-F05 |
| FRL-F07 | Two-way reviews | Feedback after completion, revealed together | Freelancers, clients | R5 | M | FRL-F04 |
| FRL-F08 | Teams and agencies for services | Several people deliver under one contract | Agencies | R5 | C | FRL-F04, ORG-F02 |

## VEN — Ventures

| ID | Feature | Purpose | Primary users | Release | Priority | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| VEN-F01 | Venture workspace | Shape an idea, test assumptions and track milestones | Founders, student founders | R5 | M | PRJ-F01 |
| VEN-F02 | Co-founder and early-team matching | Find people by complementary skill and commitment | Founders | R5 | M | VEN-F01, REC-F09 |
| VEN-F03 | Programmes and incubators | Run applications, cohorts and mentor hours | Incubators, universities | R5 | S | VEN-F01, EVT-F02, MNT-F04 |
| VEN-F04 | Venture showcase | Share progress with chosen people. No fundraising transactions | Founders, supporters | R5 | C | VEN-F01, PRJ-F02 |

## PRJ — Projects and portfolio

| ID | Feature | Purpose | Primary users | Release | Priority | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| PRJ-F01 | Projects | Describe work, role, skills, media, links and outcome | All individuals | R1 | M | PRO-F02, PLT-F06 |
| PRJ-F02 | Portfolio site | Arrange selected work on a shareable page | Designers, developers, creators | R2 | M | PRJ-F01, PRO-F06 |
| PRJ-F03 | Source and deployment links | Connect a repository or live site and show what can be checked | Developers | R2 | S | PRJ-F01, IDN-F07 |
| PRJ-F04 | Contribution confirmation | Collaborators confirm who did what | Teams | R1 | M | PRJ-F01, SKL-F03 |
| PRJ-F05 | Team projects and milestones | Plan shared work, roles and milestones | Teams, cohorts | R3 | S | PRJ-F01, MSG-F04 |
| PRJ-F06 | Project review and feedback | Structured critique from peers or experts | All individuals | R3 | S | PRJ-F01 |
| PRJ-F07 | Project opportunities | Find collaborators, open-source issues and volunteer work | Learners, volunteers | R4 | C | PRJ-F05, PLT-F04 |

## CAR — Career development

| ID | Feature | Purpose | Primary users | Release | Priority | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| CAR-F01 | Career goals | Choose a target role and reason, or explore first | All individuals | R1 | M | SKL-F01 |
| CAR-F02 | Skill gap view | Compare proof with what the target role needs | All individuals | R2 | M | CAR-F01, SKL-F06 |
| CAR-F03 | Career plan | A dated plan of learning, projects, people and applications | All individuals | R2 | M | CAR-F02 |
| CAR-F04 | Career path explorer | See realistic routes between roles, with uncertainty | Students, career switchers | R3 | S | SKL-F06, PLT-F09 |
| CAR-F05 | Readiness view | A dimension-by-dimension view, never one score | Job seekers | R2 | S | CAR-F02 |
| CAR-F06 | Interview preparation | Prepare for a role with practice and shared experiences | Job seekers | R3 | S | ASM-F11, JOB-F03 |
| CAR-F07 | Offer comparison | Compare offers on pay, benefits, place and growth | Candidates | R3 | S | REC-F07 |
| CAR-F08 | Career assistant | An AI helper that drafts and explains, and never decides | All individuals | R3 | S | PLT-F07, CAR-F03 |
| CAR-F09 | Outcome check-ins | Learn what happened next and adjust advice | All individuals | R3 | S | CAR-F03 |

## MNT — Mentorship and guidance

| ID | Feature | Purpose | Primary users | Release | Priority | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| MNT-F01 | Mentor profile and onboarding | State expertise, limits, formats and price, then get checked | Mentors | R3 | M | PRO-F06, CRD-F05 |
| MNT-F02 | Mentor discovery | Find someone by goal, evidence, language and time | Mentees | R3 | M | MNT-F01, PLT-F03 |
| MNT-F03 | Availability and booking | Book, pay, move and cancel with fair rules | Mentees, mentors | R3 | M | MNT-F01, PAY-F02, PLT-F11 |
| MNT-F04 | Sessions and notes | Meet, agree actions, keep a shared record | Mentees, mentors | R3 | M | MNT-F03 |
| MNT-F05 | Mentorship programmes | Longer or organization-run mentoring with matching | Institutions, enterprises | R4 | S | MNT-F04, ORG-F03 |
| MNT-F06 | Group mentoring and office hours | One mentor, several people | Mentors, mentees | R4 | S | MNT-F03 |
| MNT-F07 | Feedback and safeguarding | Reviews, conduct reports and mentor quality | Mentees, trust team | R3 | M | MNT-F04, TRS-F02 |

## ORG — Organizations and institutions

| ID | Feature | Purpose | Primary users | Release | Priority | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| ORG-F01 | Organization creation | Set up a company, institution, agency or community body | Owners | R0 | M | IDN-F02 |
| ORG-F02 | Members, invitations and roles | Invite people and give scoped roles | Owners, admins | R0 | M | ORG-F01, IDN-F06 |
| ORG-F03 | Units and workspaces | Departments, campuses, teams and clients with boundaries | Admins | R4 | M | ORG-F02 |
| ORG-F04 | Organization settings and policies | Security, branding, data, hiring and learning policies | Admins | R1 | M | ORG-F02 |
| ORG-F05 | Organization verification | Prove that an organization is real before it can hire or issue | Admins, trust team | R1 | M | ORG-F01, TRS-F02 |
| ORG-F06 | Organization page | Public facts, people, jobs and programmes | Admins, visitors | R1 | M | ORG-F05 |
| ORG-F07 | Institution administration | Programmes, batches, students and faculty, with bulk import | Institution admins | R3 | M | ORG-F02 |
| ORG-F08 | Corporate learning | Assign, licence and report learning for staff | Learning leads | R4 | M | ORG-F03, LRN-F02, PAY-F05 |
| ORG-F09 | Workforce directory and skills | Know what employees can do, with their agreement | HR, managers | R4 | S | ORG-F03, SKL-F03 |
| ORG-F10 | Internal mobility | Internal roles, projects and succession | Employees, HR | R4 | S | ORG-F09, JOB-F01 |
| ORG-F11 | Organization analytics | Use, outcomes and return, by permitted group size | Leaders | R4 | S | PLT-F09 |

## PAY — Commerce and finance

| ID | Feature | Purpose | Primary users | Release | Priority | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| PAY-F01 | Product and price catalogue | Configure products, prices, taxes and regions without a release | Finance staff | R2 | M | TRS-F07 |
| PAY-F02 | Checkout and orders | Buy once, clearly and safely | Buyers | R2 | M | PAY-F01 |
| PAY-F03 | Discounts, coupons and grants | Controlled price reductions and sponsored access | Finance, instructors, sponsors | R2 | S | PAY-F02 |
| PAY-F04 | Subscriptions and entitlements | Plans, limits, renewal, change and cancellation | Individuals, organizations | R2 | M | PAY-F01 |
| PAY-F05 | Organization billing | Seats, purchase orders, credit terms and cost centres | Billing managers | R4 | M | PAY-F04, ORG-F02 |
| PAY-F06 | Seller accounts, commissions and payouts | Pay instructors, mentors and creators correctly | Sellers, finance | R2 | M | PAY-F02, CRD-F05 |
| PAY-F07 | Held funds and milestone release | Secure and release money through a licensed partner | Clients, freelancers | R5 | M | PAY-F06 |
| PAY-F08 | Refunds, disputes and chargebacks | Return money fairly and trace every step | Buyers, finance | R2 | M | PAY-F02 |
| PAY-F09 | Invoices and tax documents | Correct documents for each buyer, seller and country | Buyers, sellers, finance | R2 | M | PAY-F02 |
| PAY-F10 | Ledger, reconciliation and reporting | Books that match the bank and the provider | Finance | R2 | M | PAY-F02 |

## TRS — Trust, safety and administration

| ID | Feature | Purpose | Primary users | Release | Priority | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| TRS-F01 | Reporting and blocking | Report anything harmful and stop contact at once | Everyone | R1 | M | IDN-F02 |
| TRS-F02 | Moderation cases | Triage, evidence, decision, notice and quality check | Moderators | R1 | M | TRS-F01, TRS-F06 |
| TRS-F03 | Appeals | A different person reviews a contested decision | Affected people, reviewers | R1 | M | TRS-F02 |
| TRS-F04 | Fraud and abuse detection | Fake jobs, fake people, payment abuse, manipulation | Trust analysts | R1 | M | TRS-F02 |
| TRS-F05 | Support desk | Tickets with limited, logged access to accounts | Support staff, everyone | R1 | M | TRS-F06 |
| TRS-F06 | Staff access and audit log | Least privilege, two-person approval, tamper-evident log | Staff, auditors | R0 | M | IDN-F06 |
| TRS-F07 | Platform configuration | Settings, taxonomies, feature flags and policy versions with approval | Platform admins | R0 | M | TRS-F06 |
| TRS-F08 | User and organization administration | Look up, restrict, restore and merge under policy | Staff | R1 | M | TRS-F06 |
| TRS-F09 | Platform health and business dashboard | Operate from trusted figures | Staff | R1 | S | PLT-F09 |
| TRS-F10 | Privacy and legal operations | Data requests, legal holds, grievances and transparency reports | Privacy and legal staff | R1 | M | IDN-F08, TRS-F06 |

## PLT — Platform services

| ID | Feature | Purpose | Primary users | Release | Priority | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| PLT-F01 | Notifications | One service for in-app, email, push, SMS and digest | Everyone | R0 | M | IDN-F07 |
| PLT-F02 | Role-aware home | The next useful action for the current context | Everyone | R1 | M | IDN-F05 |
| PLT-F03 | Search | One search across people, jobs, courses, organizations and content | Everyone | R1 | M | PRO-F05 |
| PLT-F04 | Recommendations | Suggestions with reasons, controls and no sensitive inference | Everyone | R2 | S | PLT-F03, IDN-F07 |
| PLT-F05 | Command menu and quick actions | Reach any page or action from the keyboard | Everyone | R2 | S | PLT-F02 |
| PLT-F06 | Files and media | Safe upload, scan, convert, stream and expire | All domains | R0 | M | IDN-F06 |
| PLT-F07 | AI service | One governed gateway for every AI use | All domains | R2 | M | IDN-F07, TRS-F07 |
| PLT-F08 | Offline and low-bandwidth use | Keep working on weak connections | Learners, job seekers | R2 | S | PLT-F06 |
| PLT-F09 | Analytics | Consent-aware measurement and governed metrics | Product, organizations | R1 | M | IDN-F07 |
| PLT-F10 | Connections and developer platform | OAuth apps, public API, webhooks and connectors | Partners, organizations | R4 | M | IDN-F06 |
| PLT-F11 | Calendar, scheduling and live rooms | Time zones, availability, calendar sync and meeting rooms | All scheduling domains | R1 | M | PLT-F01 |
| PLT-F12 | Localization | Languages, currencies, formats and regional rules | Everyone | R1 | M | TRS-F07 |
| PLT-F13 | Help and guidance | Searchable help, tours and contextual tips | Everyone | R1 | S | TRS-F05 |
| PLT-F14 | Mobile apps | Native capability where the web is not enough | Everyone | R4 | S | PLT-F08 |

## Deliberately excluded

| Excluded | Why |
| --- | --- |
| A single "talent score" for a person | It hides its reasons, invites misuse and creates legal exposure in hiring |
| Automatic rejection by a model | Consequential hiring decisions stay with a named person |
| Payroll, attendance and statutory HR | Established systems do it; ORG and REC-F14 integrate with them |
| Investment or securities transactions | VEN stops at showcase and introductions |
| Selling personal data or targeted advertising to people under 18 | Conflicts with the principles and the law |
| General chat or entertainment feeds | The network serves professional purposes |
| Paid placement that is not labelled, or paid credibility | Trust is the product |
