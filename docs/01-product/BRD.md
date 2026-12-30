# Business requirements

This file owns the business case for TalentSphere: why it should exist, for whom, what the business must achieve, how it will work as an organization and how we will know whether it succeeds. The product itself is defined in the [product requirements](PRD.md), market evidence in the [competitive strategy](COMPETITIVE_STRATEGY.md), prices and unit economics in the [business model](BUSINESS_MODEL.md), and risks and undecided matters in [risks and open decisions](../05-project-management/RISKS_AND_OPEN_DECISIONS.md).

Nothing described here is built. TalentSphere has no users, revenue or partners. Statements about people's problems are hypotheses until the discovery work in the [roadmap](../05-project-management/IMPLEMENTATION_ROADMAP.md) has tested them.

## 1. Executive summary

**The problem.** A person's ability is shown today by claims scattered across learning sites, coding sites, portfolios, networks and résumés. Employers cannot check them cheaply, so they filter on proxies such as the name of a college or a previous employer. Able people without the right proxies are missed. Small employers without a recruiting team read hundreds of similar résumés. Candidates often never learn what happened to their application.

**The proposal.** TalentSphere gives each person one record of proof: what they learned, built, were tested on and did at work, with the source, date and strength of each item. The person decides who sees it. Employers receive applications with relevant proof, and every candidate sees a true status.

**Where it starts.** Final-year students, graduates and early-career professionals in India, and the start-ups and small businesses that hire them. Institutions come next, then enterprises, then independent work.

**How it earns.** From employers, institutions and transactions, starting in R2. Core job search, applying and holding one's own proof stay free for individuals.

**What must be true.** Employers must change a decision because of the proof. If they do not, the rest of the plan has no foundation. This is assumption AS-B01, and it is tested before the main build.

**What we ask the owner to decide.** The entry plan, the budget for discovery, and the open decisions marked "before R1".

## 2. Vision and mission

**Vision.** People carry proof of what they can do from their first course through a whole working life, and organizations find, hire and develop people on that proof.

**Mission.** Connect learning, practice, proof and opportunity in one place, with evidence that the person owns, that others can check and that is used only with consent.

**What we will not trade for growth:** the difference between a claim and proof, the person's control over their record, human decisions about people, and the safety of minors.

## 3. Business objectives

Measures use the IDs defined in [section 14](#14-success-measures). No target numbers are set here, because no baseline exists. The owner sets a target for each measure after the first 90 days of real use in the release that starts it.

| ID | Objective | Outcome wanted | Main measures | How it is measured | Owner role |
| --- | --- | --- | --- | --- | --- |
| BO-1 | Evidence people and employers trust | Employers open the proof and rely on it, and false proof is rare and corrected | BM-02, BM-03, BM-04 | Evidence ledger, verification records, application snapshots opened by hiring teams | Chief Product Officer |
| BO-2 | People reach better opportunities | More people move into work that they chose and that pays as stated | BM-01, BM-05, BM-06 | Confirmed starts, applications, outcome check-ins | Chief Product Officer |
| BO-3 | Faster, fairer hiring for employers | A small employer fills a role with fewer unsuitable conversations, and candidates are treated correctly | BM-07, BM-08, BM-09, BM-10 | Pipeline history, scorecards, group comparison under the privacy floor | Head of Hiring Business |
| BO-4 | Learning that leads to work | Learning closes a real gap, is proved and is used in an application | BM-11, BM-12 | Enrolment, assessment and application records joined by person, reported only in aggregate | Head of Learning |
| BO-5 | Institutions improve outcomes | Colleges place more of their eligible students, with figures that can be checked | BM-13, BM-14 | Placement drives and institution-confirmed outcomes | Head of Institutions |
| BO-6 | Healthy network and communities | Members help each other and unwanted contact is rare | BM-15, BM-16 | Accepted answers, reports and case results | Head of Community |
| BO-7 | Creators, mentors and freelancers earn | People with expertise receive fair, predictable income | BM-17, BM-18 | Seller ledger and payouts | Head of Marketplace |
| BO-8 | Sustainable revenue | Income covers the cost of serving each customer type, then the fixed cost | BM-09, BM-14, BM-19, BM-20, BM-21, BM-29 | Ledger and cost records, monthly close | Head of Finance |
| BO-9 | Trust, safety, privacy and lawful operation | Harm is prevented or stopped quickly, and data is used only as agreed | BM-22, BM-23, BM-24, BM-25 | Case, appeal, incident and data-request records | Head of Trust and Safety, with the Data Protection Lead |
| BO-10 | A platform that is efficient to run and extend | The service is reliable, accessible and cheap to change | BM-26, BM-27, BM-28 | Service monitoring, accessibility checks, cost per active person | Chief Technology Officer |

**When objectives conflict:** BO-9 comes before all others, and BO-1 comes before BO-8. Income that weakens trust in proof destroys the thing being sold.

## 4. Problems to solve

| # | Problem | Who has it | What they do today | Why it persists | Objective |
| --- | --- | --- | --- | --- | --- |
| 1 | Ability is hard to show without a known college or employer | Students, graduates, switchers | List keywords, collect certificates, ask for favours | Proof is scattered and nobody checks it | BO-1, BO-2 |
| 2 | Finishing a course does not show ability | Learners, employers | Add a certificate to a résumé | Platforms are paid for enrolment or completion | BO-4 |
| 3 | Small employers cannot separate good applicants from many similar ones | Start-ups, small firms | Filter by college, use referrals, give up | Structured hiring tools are priced and designed for larger firms | BO-3 |
| 4 | Applicants get no answer | Every candidate | Apply to more posts, which makes the volume worse | No cost to the employer for silence | BO-2, BO-3 |
| 5 | Fake jobs and fake recruiters | Early-career people | Guess, ask friends, sometimes pay fraudsters | Posting is easy and checking costs money | BO-9 |
| 6 | Proof is lost when a person leaves a college or a job | Everyone | Keep screenshots and letters | Records belong to the institution's system | BO-1 |
| 7 | Placement officers run a season with spreadsheets and messages | Colleges | Extra staff hours, errors, disputes over eligibility | Tools are partial, and employers use others | BO-5 |
| 8 | Outcome figures cannot be compared | Applicants, institutions, funders | Trust advertising or word of mouth | Each party defines "placed" differently | BO-5 |
| 9 | Good guidance depends on whom you know | First-generation graduates, switchers | Free content without context | Mentors have no safe, structured and paid way to help many people | BO-7 |
| 10 | Independent workers risk not being paid | Freelancers, consultants | Ask for advances, accept losses | Contracts and payment are separate | BO-7 |
| 11 | Employers do not know what their own staff can do | Enterprises | Annual surveys that go stale | Data is self-reported and employees see no benefit | BO-5 |
| 12 | Communities hold knowledge that nobody can find or credit | Professionals | Ask again in chat | Chat tools do not keep or attribute answers | BO-6 |
| 13 | People cannot tell what an employer is like to work for or what it pays | Job seekers | Read unchecked reviews, ask contacts | Reviews and pay claims are easy to fake and employers can push back | BO-2, BO-9 |

### 4.1 From problem to answer

Evidence points to the [competitive strategy](COMPETITIVE_STRATEGY.md#10-what-the-market-shows), with its marks and limits. **Hypothesis** means that nothing has been confirmed with users; [section 17](#17-assumptions-and-how-they-are-tested) says how assumptions are tested. What each feature must do is in its specification, found through the [feature catalogue](FEATURE_CATALOG.md). No target or baseline exists yet.

| # | Evidence | Why current answers fall short | Our answer | Main abuse risk | Measures |
| --- | --- | --- | --- | --- | --- |
| 1 | Pattern 4; need 2. Hypothesis | Self-listed skills and certificates are not checked | SKL-F03, ASM-F08, CRD-F01 | Cheating and false proof | BM-02, BM-03, BM-04 |
| 2 | Patterns 2 and 4. Hypothesis | A completion certificate shows attendance more than ability | LRN-F05, ASM-F07, SKL-F03 | Copied or bought work | BM-11, BM-12 |
| 3 | Need 4. Hypothesis | Hiring tools are built and priced for larger firms | REC-F02, REC-F03, JOB-F03 | Screening rules that exclude unfairly | BM-07, BM-08, BM-10 |
| 4 | Need 3. Hypothesis | A status often stops at "applied" | JOB-F06, REC-F08 | Empty bulk replies that only clear the duty | BM-22 |
| 5 | Pattern 6 (two vendor surveys) | Checking an employer is optional or paid for | ORG-F05, TRS-F04, TRS-F01 | A real firm's name used by a fraudster | BM-06, BM-16 |
| 6 | Need 1. Hypothesis | The record stays with the college or employer | CRD-F01, CRD-F03, PLT-F06 | Forged or altered credentials | BM-02, BM-04 |
| 7 | Pattern 9; need 5. Hypothesis | Tools cover part of a season and employers use others | CAM-F05, CAM-F06 | A college steering or hiding students | BM-13, BM-14 |
| 8 | Need 6. Hypothesis | No shared definition of "placed" | CAM-F05, BM-01 and BM-13 definitions | Counting unconfirmed outcomes | BM-01, BM-13 |
| 9 | Need 7. Hypothesis | Free help is unpredictable and paid help is priced abroad | MNT-F02, MNT-F03 | Taking payment or contact off the platform | BM-17, BM-18 |
| 10 | Hypothesis | Contract and payment are handled apart | FRL-F04, FRL-F05 | Fake work, false delivery or payment disputes | BM-18, BM-29 |
| 11 | Hypothesis | Surveys go stale and staff see no benefit | SKL-F02, SKL-F05 | Using skill data against an employee | BM-02 |
| 12 | Hypothesis | Chat does not keep or credit answers | COM-F03, COM-F04 | Vote rings and spam | BM-15, BM-16 |
| 13 | Hypothesis | Ratings can be bought, filtered or suppressed | JOB-F08, JOB-F09 (R4) | Fake reviews, retaliation, identifying a reviewer | BM-24 |

## 5. Market opportunity

This is a qualitative case. **No market size is given**, because the research produced no reliable figure and an invented one would mislead. A sizing based on official Indian education and enterprise statistics is needed before any investment document.

| Force | Reported or observed | Why it creates an opening |
| --- | --- | --- |
| Trust in job offers is low | Two vendor surveys in 2026 report that most Indian respondents had met suspicious offers | Verified employers can be a visible difference |
| Claims are cheap to produce | AI writes résumés, answers and code | Checked evidence gains value as polished text loses it |
| Public digital infrastructure | India has consent-based official documents and academic credit records | Authoritative proof may be obtainable at low cost, subject to approval |
| Markets are being joined | Large groups have bought learning, test-preparation and internship platforms | Shows that others see value in the link, and that time is limited |
| Revenue is modest at early-career specialists | Reported revenue is small compared with claimed user numbers | A warning: students bring reach and not income. Employers and institutions must pay |
| Rules on automated hiring are tightening | Several countries demand notice, reasons and human review | A design that starts with people deciding avoids costly change |

Sources, confidence and contradictions are in the [competitive strategy](COMPETITIVE_STRATEGY.md).

## 6. Target market and customer segments

### 6.1 Entry segment

| Side | Who | Boundary at R1 | Why first |
| --- | --- | --- | --- |
| People | Final-year students, graduates, and people with up to three years of experience | India, 18 or older, English or Hindi, first in software, data and digital roles | Strongest need for a signal other than history; willing to do a task to be seen |
| Employers | Start-ups and small businesses with 5 to 200 staff that hire at least two early-career people a year | Verified organization in India | Decide quickly, feel the cost of a bad shortlist, seldom have a hiring system |

People outside this group may register. Product decisions, launch effort and support favour the entry segment until the R1 exit conditions are met.

### 6.2 Individuals

| Segment | Situation and need | What they value most | First served well | Journey |
| --- | --- | --- | --- | --- |
| School students, 13 to 17 | Curious about careers, need protection | Safe exploration, no pressure | R4 (guardian accounts from R3) | UJ-01 |
| College and university students | Need proof, internships and placement | A first real opportunity | R1 in the final year, R3 with the college | UJ-02 |
| Graduates and job seekers | Many applications, few answers | Being seen on ability, true status | R1 | UJ-03 |
| Career switchers | Experience does not match new roles on paper | Knowing the real gap and closing it | R2 | UJ-04 |
| Working professionals | Want to stay current and to keep their record | Progress and discretion toward the current employer | R1 basic, R3 full | UJ-05 |
| Developers | Tests are repeated for each employer | One reusable result, credit for real work | R2 | UJ-06 |
| Designers and creators | Work is visual and made in teams | A portfolio with confirmed roles, an audience | R2 portfolio, R4 creator tools | UJ-07 |
| Instructors | Can teach, lack reach and fair terms | Income, tools, learners who finish | R2 | UJ-08 |
| Mentors | Have experience and little time | Safe, bounded, paid or voluntary help | R3 | UJ-09 |
| Mentees | Need advice for their situation | The right person at a price they can afford | R3 | UJ-10 |
| Freelancers | Need work and payment | Suitable briefs, protected money | R5 | UJ-11 |
| Consultants and experts | Sell judgement | Credibility and clean contracts | R5 | UJ-12 |
| Founders | Need people and feedback before money | Complementary partners, first hires | R1 as employer, R5 as founder | UJ-13 |
| Lifelong learners | Learn without a job goal | Purpose without pressure | R2 | UJ-26 |
| Non-technical professionals in sales, finance, operations, people work and similar | Their proof is not code | Forms of evidence that suit their work | R1 basic, R3 with cases and reviews | UJ-27 |
| Guardians | Responsible for a minor | Clear control and few surprises | R3 | UJ-22 |

### 6.3 Organizations

| Segment | Buying situation | Need | First served well | Journey |
| --- | --- | --- | --- | --- |
| Start-ups and small businesses (up to 200 staff) | Founder or office manager decides, pays by card or UPI | Few, relevant, checked candidates | R1 | UJ-14 |
| Medium businesses (200 to 1,000) | A small people team with some process | Pipeline, scorecards, reporting | R2 basic, R4 full | UJ-14, UJ-15 |
| Enterprises (over 1,000) | Procurement, security review, yearly contract | Control, integration, audit, fairness records | R4 | UJ-15, UJ-19 |
| Recruitment agencies | Serve several clients | Clear ownership of candidates by client | R4 | UJ-16 |
| Universities and colleges | Yearly budget and season, placement officer leads | A calm placement season and credible outcomes | R3 | UJ-17 |
| Schools | Cautious about safety and data | Career exploration without recruitment | R4 | UJ-01, UJ-22 |
| Training providers | Sell programmes, need proof of results | Learners, delivery tools, outcomes that can be checked | R2 to R3 | UJ-18 |
| Corporate learning departments | Part of an enterprise contract | Skills applied at work, not hours watched | R4 | UJ-19 |
| Professional communities and bodies | Small teams or volunteers | A healthy space and, later, income | R3, paid membership R5 | UJ-20 |
| Event organizers | Run hackathons, webinars and fairs | Registration, fair results, lasting value | R3 | UJ-21 |
| Clients of independent professionals | Buy a defined result | Agreed work for agreed money | R5 | UJ-11, UJ-12 |
| Incubators | Run intakes of founders | Applications, mentors, follow-up | R5 | UJ-13 |
| Sponsors of learning or prizes | Companies and foundations | Reach the intended people and see use of funds | R3 | UJ-18, UJ-21 |
| Technology partners | Hiring, HR, learning and credential systems | Stable interfaces with clear consent | R4 | UJ-15 |

## 7. Stakeholders

| Stakeholder | Interest | Influence | What could turn them against us | How we involve them |
| --- | --- | --- | --- | --- |
| Founder and owner | Mission, value, survival | Very high | Loss of focus, cost without proof | Decides gates and open decisions |
| Investors, if any | Return, governance | High | Claims that do not hold | Monthly figures with the same definitions as here |
| Early-career people | Work, dignity, control of data | High as a group | Silence, fake jobs, hidden scoring, resale of data | Interviews, pilot group, public definitions |
| Hiring decision makers | Good hires in little time | High | Too few candidates, extra work | Pilot employers with a named contact |
| Recruiters and agencies | Efficiency, credit for work | Medium | Feeling replaced or watched | Tools that remove work and leave the decision with them |
| Institutions | Reputation, outcomes, control of the season | High from R3 | Publishing bad figures, going round the placement cell | Agreements, joint definitions, right to check figures first |
| Instructors, mentors, creators | Income, reputation | Medium | Changed terms, late payment | Terms fixed at sale, notice before change |
| Guardians and schools | Safety of minors | High from R3 | One serious incident | Independent safety review before opening |
| Employees of enterprise customers | Privacy, fair chances | Medium | Surveillance | See exactly what the employer sees |
| Payment partner and banks | Lawful money movement | High from R2 | Fraud, unclear roles | Due diligence, joint process for disputes |
| Issuers and certification bodies | Integrity of their name | Medium | Misuse of credentials | Revocation and dispute path |
| Regulators and public bodies | Compliance, protection of people | High | Breach, ignored orders | Named officers, records, transparency reports |
| Staff, moderators and support | Clear rules, bearable work | High | Exposure to harmful content, unclear authority | Written policy, rotation, support |
| Competitors | Market position | Medium | Direct attack on their income | Neutral stance, open standards |
| Public and press | Fairness of hiring technology | Medium | A case of bias | Publish methods and corrections |

## 8. Stakeholder requirements

Help given in person and chasing answers are pilot operations only (OD-A22). They are not a product promise and not the evidence bundle that OD-A02 excludes.

Priority: **M** is needed for the release named, **S** should be in it. The signal shows that the requirement is met in use, beyond passing tests.

| ID | Stakeholder requirement | What it means in practice | Main domains | First release | Priority | Acceptance signal |
| --- | --- | --- | --- | --- | --- | --- |
| SR-01 | An individual owns and controls identity and data | One account, private by default, audience per section, consent per purpose, export and erasure without a ticket | IDN, PRO, SKL | R0 | M | A person can state who sees each item, export everything and leave; every domain confirms erasure |
| SR-02 | A learner gains and proves skills | Goal, gap, learning, assessed proof, visible strength | LRN, ASM, SKL, CRD, CAR | R2 | M | Learners finish a gap with evidence of level E3 or E4 and use it in an application |
| SR-03 | A job seeker finds and tracks suitable work | Verified posts with pay, explained fit, one application, true status | JOB, PRO, SKL | R1 | M | Every applicant has an outcome or a dated next step; reported fake posts are rare and removed |
| SR-04 | A recruiter finds and assesses qualified people | Structured post, pipeline, evidence in context, search of consenting people | REC, JOB, ASM | R1, search R2 | M | Recruiters open evidence before shortlisting, and post again without being asked |
| SR-05 | A hiring manager decides on structured evidence | Independent scorecards before discussion, named decision, offer approval | REC, ASM | R1 | M | Decisions have at least one completed scorecard and a recorded reason |
| SR-06 | An instructor teaches and earns | Studio, review, learners, clear share, statement and payout | LRN, PAY | R2 | M | First payout matches the statement without a support ticket |
| SR-07 | A mentor guides safely and is paid | Checked profile, limits, booking, record, conduct process | MNT, PAY, TRS | R3 | M | Sessions happen as booked; reports are handled within target |
| SR-08 | A student moves from campus to work | Internship, drives, documents and results in one place; record kept after leaving | CAM, SKL, JOB | R2 internships, R3 drives | M | Students complete a season without entering the same facts twice and keep access after graduation |
| SR-09 | An institution runs programmes and placement | Student records, eligibility, drives, reports with fixed definitions | ORG, CAM, LRN | R3 | M | One institution completes a season and signs its outcome report |
| SR-10 | An enterprise develops and moves its workforce | Assigned learning, skill view by agreement, internal openings, own sign-in | ORG, LRN, JOB, IDN | R4 | M | Internal moves are made with evidence; employees see what the employer sees |
| SR-11 | A freelancer wins work and is paid | Service offer, proposal without paying to apply, milestones, secured money | FRL, PAY, PRJ | R5 | M | Accepted milestones are paid within the stated time |
| SR-12 | A client gets agreed work | Clear brief, comparison, acceptance, dispute route | FRL, PAY | R5 | M | Contracts complete as agreed or are resolved by the dispute process |
| SR-13 | A community owner runs a healthy community | Rules, roles, moderation, library | COM, TRS | R3 | M | Reports are answered by the community's own moderators within its rule |
| SR-14 | A creator reaches an audience | Posts, articles, newsletters, honest audience figures | SOC, PRJ | R3, tools R4 | S | Followers come back by choice, and figures can be explained |
| SR-15 | A founder forms a team | Workspace, matching by complement and commitment, first hires, mentors | VEN, REC, MNT | R5 | M | Teams form with recorded roles and no investment activity |
| SR-16 | A guardian protects a minor | Verifiable consent, simple view, withdrawal at any time | IDN, TRS, MSG | R3 | M | No minor is active without valid consent; independent review has no open finding |
| SR-17 | Finance staff keep correct books | Ledger, reconciliation, tax documents, two-person control | PAY | R2 | M | A month is closed from the product with a zero unexplained difference |
| SR-18 | Trust staff act fairly | Evidence, policy, notice, second reviewer, records | TRS | R1 | M | Decisions name the rule; appeals are decided by another person |
| SR-19 | The platform operator runs safely | Monitoring, restore, rollback, least privilege, configuration with approval | PLT, TRS | R0 | M | Restore and rollback are rehearsed; staff access is always traceable |
| SR-20 | Regulators and the public can hold the platform to account | Grievance route, reasons, transparency reports, audit records | TRS, IDN | R1 | M | Grievances are answered within the legal period; reports are published on schedule |
| SR-21 | A partner integrates | Documented interface, scopes tied to consent, stable versions | PLT, CRD, LRN | R4 | M | A partner completes an integration from public documents alone |

## 9. Personas

Personas are design tools built from reasoning. They are not interview results. GEN-W01 in the roadmap confirms, changes or removes each one used for R1. They are the same people as in the [user journeys](USER_JOURNEYS.md).

| ID | Persona and journey | Situation | Goals | Frustrations | Constraints | Success looks like |
| --- | --- | --- | --- | --- | --- | --- |
| PS-01 | Meera, school student (UJ-01) | 15, must choose subjects for two years | See what kinds of work are like | Pushy advertising for coaching | Needs a guardian's agreement; shared phone, one hour in the evening | Finds a few directions worth trying |
| PS-02 | Arjun, final-year student (UJ-02) | Placement season starts in two months | One good offer from drives he is eligible for | News spread over chats, boards and spreadsheets | Exams at the same time; college rules | No missed deadline; records kept after college |
| PS-03 | Sana, graduate (UJ-03) | Nine months after a degree from a little-known college | A first suitable job won on ability | Few replies; résumé looks like everyone else's | Budget phone, limited data, no money for courses | An interview because someone looked at the work |
| PS-04 | Rohit, career switcher (UJ-04) | 34, ten years in retail operations, wants data analysis | Know what already counts and what is missing | Advice that says to start from nothing | Family, few free evenings | A new role with part of the experience recognized |
| PS-05 | Farah, working professional (UJ-05) | 31, mechanical engineer who wants to lead a team | Grow, and be ready for a good opening | Proof stays with the employer | The employer must not learn of any interest in other work | Progress that is recorded and private |
| PS-06 | Vikram, developer (UJ-06) | 26, good code, no known employer on the résumé | Be judged once, fairly | Long take-home tests that end in silence | Work code is private | One assessed result used by several employers |
| PS-07 | Leela, designer and writer (UJ-07) | Work spread over many sites and clients | One portfolio and readers who matter | Polished pictures beat real work | Client agreements limit what can be shown | Colleagues have confirmed her part in each project |
| PS-08 | Dr. Iyer, instructor (UJ-08) | 15 years of teaching accounting in one city | Reach and steady income | Platforms say little about payment | New to video; simple equipment | Learners who pass, and payouts that match the statement |
| PS-09 | Nisha, mentor (UJ-09) | Product manager with 12 years of experience | Help people without losing evenings | Vague requests and no-shows | A few hours a month | Prepared mentees and clear limits |
| PS-10 | Karan, mentee (UJ-10) | 23, failed two interviews without knowing why | Personal advice to act on this week | Nobody in the family knows the field | Nervous about strangers; small budget | One change that helps in the next interview |
| PS-11 | Dev, freelancer (UJ-11) | Builds web shops | Regular work and payment on time | Clients changed scope and paid late | Irregular income, tax paperwork | Secured money and repeat clients |
| PS-12 | Mrs. Banerjee, consultant (UJ-12) | Retired from quality management, advises small factories | Clients beyond word of mouth | Contracts and payment take longer than advice | Limited hours; simple tools | Clean engagements with confirmed results |
| PS-13 | Tanvi, founder (UJ-13) | 24, idea for repairing farm equipment | A technical partner and honest feedback | Meets investors when a partner is needed | No money to hire yet | A committed partner and a tested idea |
| PS-14 | Mr. Shah, owner of a small firm (UJ-14) | 14 people, hires twice a year, no recruiter | A good person within a month | 300 applications by email last time | A few hours a week | Five relevant people to meet, everyone answered |
| PS-15 | Ms. Fernandes, recruiting lead (UJ-15) | 6,000 employees in five countries | Speed, control and fairness together | Copies data between systems; must prove the process | Existing systems, legal rules, headcount approval | Records that finance and legal accept |
| PS-16 | Pooja, agency recruiter (UJ-16) | Nine clients | Keep clients and candidates apart | Dispute over who introduced whom | Paid by result | A clean record of each introduction |
| PS-17 | Prof. Reddy, placement officer (UJ-17) | 1,200 students, one assistant | A fair season and figures that stand up | Spreadsheets, a phone that rings all day | College rules and a fixed season | Every eligible student had access; the report is accepted |
| PS-18 | Mr. Mathew, corporate learning lead (UJ-19) | A new system changes 400 jobs within a year | Move people into the new work | Hours watched mean nothing to leaders | Employee privacy, fixed HR system | Skills proved and used in new roles |
| PS-19 | Imran, community leader (UJ-20) | Volunteer group of 3,000 testers on a chat app | Keep a useful, kind group | Good answers disappear; advertising | Volunteers only | Answers are reused and moderators share the load |
| PS-20 | Mrs. Kulkarni, guardian (UJ-22) | Her son is 15 | Keep him safe and informed | Long terms, no real control | Little time, worried about strangers and costs | Gives and withdraws permission in minutes |
| PS-21 | Joseph, moderator (UJ-23) | Handles reports, some upsetting | Fair decisions under time pressure | Unclear rules | Legal time limits | Clear policy, second opinion, protected breaks |
| PS-22 | Anita, finance officer (UJ-24) | Closes the books by the fifth working day | Books that match the bank | Unexplained provider files | Tax and audit rules, several currencies | No unexplained difference on the set day |
| PS-23 | Mr. Dutta, lifelong learner (UJ-26) | 58, wants to understand solar power for his village | Learn for a purpose | Pressure to find a job or join a feed | Prefers his own language and pace | Can advise the committee |
| PS-24 | Sunita, ward coordinator (UJ-27) | 11 years in hospital operations, no certificates | Have scheduling and training skills recognized | Platforms seem made for programmers | Patient confidentiality, shift work | Confirmed evidence of what she does best |

One persona without a journey of its own matters for hiring quality: PS-25, **Kabir, hiring manager** in a mid-size firm. Situation: interviews on top of the main job. Goal: a sound decision in two hours a week. Frustration: vague feedback and pressure from the loudest voice. Success: comparable scorecards before the discussion.

## 10. Value proposition

| Audience | What they receive | How the value reaches them | What they give | Why the exchange is fair |
| --- | --- | --- | --- | --- |
| Students and graduates | A record that shows ability; verified posts; a true status | Applications carry relevant proof; the status follows the real pipeline | Time to add proof; consent for each application | Free, and they can take the record away |
| Career switchers and professionals | Existing skills translated into a new role's language; a dated plan | The gap view compares proof with real postings | Goals and history, privately | Nothing goes to the current employer |
| Developers, designers and other specialists | One result used many times; credit for team work | Reusable assessment, confirmed contributions | Effort in an assessment | They choose who sees each result |
| Learners | Learning chosen for a gap and ending in proof | Course outcomes tied to skills; graded work | Price of paid courses; feedback | Clear price, refund rule, no pressure |
| Instructors, mentors, creators | Reach to people with a stated goal, tools, dependable payout | Discovery by need and evidence; terms fixed at sale | Expertise, a share of sales, adherence to quality rules | Share is shown before each sale |
| Freelancers and consultants | Suitable briefs and secured payment | Evidence replaces missing reviews; milestones | A disclosed fee; good delivery | No payment to apply |
| Start-ups and small businesses | Fewer, better conversations; a simple process | Structured post, evidence in the application, scorecards | Company verification, pay range, an answer for every applicant; payment for further use from R2 | Free entry; pay when it saves work |
| Enterprises | Structured, recorded, explainable hiring; a skill view with consent | Pipeline, approval, audit, connectors | Yearly contract; respect for employee choice | Employees trust data that they control |
| Agencies | Separate client spaces and proof of introduction | Client engagements and ownership records | Subscription; the same duties to candidates | Fewer disputes |
| Institutions | A calmer season and credible reports | Eligibility, drives and outcomes on one record | Correct student data, answers to verification requests, a contract | Students keep their own record; the college keeps its report |
| Training providers | Learners and checkable results | Programme pages, assessment, outcome definition | A share or subscription; honest outcomes | Good providers stand out |
| Communities and organizers | Tools, moderation, lasting knowledge | Spaces, library, evidence of taking part | Volunteer care, their own rules | They own their community and can leave with content |
| Guardians and schools | Exploration without recruitment or profiling | Limited accounts, guardian view | Verified consent | Withdrawal at any time |
| Partners | Consented, structured data and events | Public interface and standards | Compliance with scopes, security review | Same rules for everyone |

## 11. Competitors in summary

Strong products exist for each separate step: Coursera with Udemy and public platforms for learning, HackerRank for tests, Naukri, Indeed and LinkedIn for jobs, Internshala, Unstop and Superset for early careers, Upwork for independent work, Workday and Darwinbox for employers. The research found no product shown to carry checked proof through all of them, but that is an absence of evidence, and nobody has shown that customers will pay for the link. The group that owns upGrad, Unacademy and most of Internshala is the most likely to build a similar path in India.

**Position:** compete on the evidence record and what directly creates or uses it. Integrate with public infrastructure, hiring systems and HR systems. Stay out of payroll, general social media and résumé databases. At launch there is no moat. Details, alternatives and sources are in the [competitive strategy](COMPETITIVE_STRATEGY.md).

## 12. Business capabilities

Differentiating capabilities get the best people and the most care. Necessary ones must be sound. Supporting ones are bought where possible.

| Capability | What the business must be able to do | Type | Domains | Needed from | Build, buy or partner |
| --- | --- | --- | --- | --- | --- |
| Evidence management | Record, grade, show, withdraw and explain proof | Differentiating | SKL, CRD | R1 | Build |
| Assessment design | Write fair items, keep them safe, judge results | Differentiating | ASM | R2 | Build, with outside subject experts |
| Verification operations | Check organizations, claims and people | Differentiating | ORG, CRD, TRS | R1 | Build the process; partner for identity checks |
| Structured hiring | Take an employer from need to accepted offer | Differentiating | JOB, REC | R1 | Build |
| Career guidance | Turn goals into plans with reasons | Differentiating | CAR, MNT | R1 basic, R2 | Build |
| Campus programme management | Run internships and placement | Differentiating | CAM, ORG | R2 to R3 | Build |
| Learning supply | Find, review and keep good courses | Necessary | LRN | R2 | Partner for content, build review |
| Marketplace management | Balance supply and demand, set terms | Necessary | JOB, LRN, MNT, FRL | R1 | Build |
| Community management | Support owners and members | Necessary | SOC, COM, EVT | R3 | Build |
| Trust and safety | Prevent, decide, inform, hear appeals | Necessary | TRS, MSG | R1 | Build; outside help for hours of cover |
| Commerce and finance | Price, charge, pay, reconcile, report | Necessary | PAY | R2 | Partner for payment, build ledger |
| Sales and customer success | Win and keep organizations | Necessary | ORG | R1 pilot, R3 | Build |
| Privacy and compliance | Notice, consent, requests, records | Necessary | IDN, TRS | R0 | Build, with counsel |
| Platform engineering | Deliver and operate safely | Necessary | PLT | R0 | Build on managed services |
| Data and measurement | Define figures once, publish with limits | Necessary | PLT, TRS | R1 | Build |
| Support | Answer people with least access | Supporting | TRS, PLT | R1 | Build small, buy tools |
| Brand and communication | Say truthfully what exists | Supporting | none | R1 | Build |
| People, legal, office finance | Run the company | Supporting | none | R0 | Buy or outside advisers |

## 13. Business processes

Periods named here without a number are configuration, and their starting values stand in the rules of the domain. General controls such as two-person approval and "nobody approves their own request" are in the [business rules](BUSINESS_RULES.md).

### BP-01 Employer onboarding and verification (R1)

| Aspect | Specification |
| --- | --- |
| Purpose | Only real organizations hire on the platform |
| Actors | `org_owner`, `staff_verification`, `staff_trust_analyst` |
| Result | A verified organization with an active owner and a page, or a refusal with a reason |
| Controls | No publishing or candidate contact before verification (GEN-B30); the reviewer has no interest in the organization; the evidence used is recorded; verification can be withdrawn |
| Exceptions | A very small firm without a domain or registration uses other documents and starts with lower limits; a disputed name is held until ownership is shown |

```mermaid
flowchart TD
  A["Owner creates the organization"] --> B["Gives legal name, website, registration data and role"]
  B --> C{"Automatic checks agree?"}
  C -->|"Yes"| D["Reviewer confirms"]
  C -->|"No or unclear"| E["Reviewer asks for more proof"]
  E --> F{"Proof is enough?"}
  F -->|"No"| G["Refusal with reason and appeal"]
  F -->|"Yes"| D
  D --> H["Organization is verified"]
  H --> I["First post passes a fairness and fraud check"]
  I --> J["Re-check on change of owner, name or risk signal"]
```

### BP-02 Job to hire (R1)

| Step | Actor | What happens | Control |
| --- | --- | --- | --- |
| 1 | Recruiter or founder | Writes the post with skills, pay range, place and process | Pay or a stated reason; discriminatory terms are stopped |
| 2 | Candidate | Sees explained fit and applies with a snapshot and chosen evidence | Consent for this employer only; no minimum profile completeness |
| 3 | Recruiter | Reviews against stated requirements, moves or rejects | Named person and reason for each rejection |
| 4 | Interviewers | Meet the candidate, complete scorecards alone | Others' scores stay hidden until one's own is submitted |
| 5 | Hiring manager | Decides after the scorecards | Reason recorded; computed fit cannot be the only reason |
| 6 | Recruiter | Sends the offer after any needed approval | Offer content is fixed when sent |
| 7 | Candidate | Accepts, declines or negotiates | Time to decide is stated |
| 8 | Recruiter | Closes the post; every other candidate gets an outcome | Post cannot close with unanswered applicants without a bulk outcome |
| 9 | Employer and hire | Confirm that work started | Source for BM-01; becomes a verified experience entry if the person agrees |

### BP-03 Course creation to payout (R2)

```mermaid
flowchart LR
  A["Instructor onboards"] --> B["Identity, tax and payout checks"]
  B --> C["Builds course with outcomes and assessed work"]
  C --> D{"Quality review"}
  D -->|"Changes needed"| C
  D -->|"Approved"| E["Published with price and share"]
  E --> F["Learner pays the partner"]
  F --> G["Refund period ends"]
  G --> H["Earnings become payable"]
  H --> I["Payout and statement"]
```

| Aspect | Specification |
| --- | --- |
| Actors | `instructor`, `content_author`, `staff_content_reviewer`, `learner`, `staff_finance`, payment partner |
| Controls | Reviewer is not the author; share fixed at sale (GEN-B41); no payout without completed checks; course completion alone gives E1 |
| Exceptions | Material change goes back to review; a withdrawn course refunds the part not delivered; a chargeback reduces later earnings with a line on the statement |
| Result | Learners with graded work; an instructor paid the amount shown on the statement |

### BP-04 Assessment life cycle (R2)

| Step | Actor | What happens | Control |
| --- | --- | --- | --- |
| 1 | Subject expert | Writes items tied to a skill and level | Second expert reviews content, bias and accessibility |
| 2 | Assessment lead | Trials the items and sets the passing standard | Decision and data are kept |
| 3 | Author | Composes and publishes a version | Published versions never change |
| 4 | Test taker | Sees rules, AI policy and adjustments, then takes the test | Consent to any integrity measure; fair handling of lost connection |
| 5 | Evaluator | Scores; a person decides where judgement counts | Blind where possible |
| 6 | Reviewer | Examines any integrity signal | A signal is never proof (GEN-B25) |
| 7 | Test taker | Gets result and reasons, may appeal | Another person decides |
| 8 | Skills service | Records evidence of level E3 or E4 | Withdrawn everywhere if voided |
| 9 | Assessment lead | Retires leaked, unfair or old items | People affected are told and may retake |

### BP-05 Credential life cycle (R2)

```mermaid
stateDiagram-v2
  [*] --> Offered: criteria met
  Offered --> Active: issued and signed
  Active --> Disputed: holder, issuer or verifier objects
  Disputed --> Active: confirmed or corrected
  Disputed --> Revoked: found wrong
  Active --> Expired: end date reached
  Expired --> Active: renewed as a new issue
  Active --> Revoked: issuer withdraws with reason
  Revoked --> [*]
```

**Actors:** issuer staff, holder, verifier, `staff_verification`. **Controls:** only verified organizations issue; each credential shows criteria and level; revocation needs a reason and tells the holder; the public page shows status and only the details that the holder shares. **Result:** anyone with a link can check who issued what, when and whether it still stands. The exact states of the entity belong to the domain specification.

### BP-06 Placement season (R3)

```mermaid
flowchart TD
  A["College signs the agreement and data terms"] --> B["Imports programmes, batches and students"]
  B --> C["Students claim accounts and check their data"]
  C --> D["College publishes placement policy"]
  D --> E["Employers are invited or apply; college approves"]
  E --> F["Drive opens with eligibility rules"]
  F --> G["Eligible students apply by choice"]
  G --> H["Rounds, interviews, offers"]
  H --> I{"Offer accepted?"}
  I -->|"Yes"| J["One-offer rule is applied"]
  I -->|"No"| F
  J --> K["Start confirmed"]
  K --> L["College checks and signs the report"]
```

**Actors:** `placement_officer`, `institution_admin`, `recruiter`, students. **Controls:** rules are published before the drive; a change of rule is recorded and announced; a student can question eligibility; no fee to students for taking part; the report uses the definitions of BM-13. **Exceptions:** employer withdraws, offer is cancelled, a student is absent for a protected reason. **Result:** outcomes that both sides confirmed, and records the student keeps.

### BP-07 Mentorship transaction (R3)

| Step | Actor | What happens | Control |
| --- | --- | --- | --- |
| 1 | Mentor | Applies with expertise, limits, format and price or free | Identity check; experience is supported by evidence |
| 2 | Mentee | States a goal and picks an offer and time | Price and cancellation rule shown before payment |
| 3 | Payment partner | Takes payment | Platform does not hold the money (GEN-B45) |
| 4 | Both | Meet and agree actions | Contact stays on the platform; recording only by consent of both |
| 5 | Both | Confirm that the session took place | No-show rule applied equally to both sides |
| 6 | Payment partner | Releases the mentor's share after the waiting period | Statement shows fee and tax |
| 7 | Mentee | Gives feedback or reports conduct | Conduct reports go to trust staff, not to the mentor |

### BP-08 Freelance contract (R5)

```mermaid
sequenceDiagram
  participant C as Client
  participant F as Freelancer
  participant P as Payment partner
  participant T as Dispute staff
  C->>F: Brief and invitation
  F->>C: Proposal with scope, evidence and price
  C->>F: Contract with milestones, both accept
  C->>P: Secures money for the first milestone
  P-->>F: Money is secured, work may start
  F->>C: Delivers
  alt Accepted, or the stated review time passes
    C->>P: Release
    P-->>F: Payment less the disclosed fee
  else Not as agreed
    C->>F: Asks for changes
    C->>T: Opens a dispute if there is no agreement
    T->>P: Release, return or split by a reasoned decision
  end
```

**Controls:** scope changes need both parties; dispute staff have no interest in the contract; both reviews are revealed together; the licensed arrangement for held money must be approved before opening. **Result:** agreed work, traceable payment and evidence that the client confirmed.

### BP-09 Moderation and appeal (R1)

| Step | Actor | What happens | Control |
| --- | --- | --- | --- |
| 1 | Anyone | Reports from the item itself | Reporter is protected and can block at once |
| 2 | System | Sets priority by type of harm and legal time limit | Temporary limits at most 72 hours without a person; except a held job post and the block on sessions with minors, which wait for a named person (GEN-B26) |
| 3 | `staff_moderator` | Reads evidence and context, applies the written policy | Least access; upsetting material is blurred |
| 4 | Second person | Agrees to severe actions | Needed for permanent removal of an account |
| 5 | System | Informs both sides with the rule and the reason | Reporter's identity is not revealed |
| 6 | Affected person | Appeals | A different reviewer decides (GEN-B24) |
| 7 | Quality lead | Samples decisions each week | Errors lead to restored content and better policy |

### BP-10 Refund and payment dispute (R2)

```mermaid
flowchart TD
  A["Buyer asks for a refund"] --> B{"Inside the published rule?"}
  B -->|"Yes"| C["Refund is approved by rule"]
  B -->|"No"| D["Staff review with reason"]
  D -->|"Accepted"| C
  D -->|"Refused"| E["Answer with reason and grievance route"]
  C --> F["Partner returns the money"]
  F --> G["Access ends, seller share is reversed, documents are corrected"]
  H["Bank opens a chargeback"] --> I["Finance gathers order, access and message records"]
  I --> J["Partner reports the result"]
  J --> G
```

**Actors:** buyer, seller, `staff_support`, `staff_finance`, payment partner. **Controls:** a refund above the limit needs a second person; never more than was paid; money returns to the original method; each step posts to the ledger. If access is restored after a chargeback is won, the entries are reversed. **Result:** the buyer, the seller's statement, the tax document and the ledger all show the same outcome.

### BP-11 Month-end close (R2)

| Step | Actor | What happens | Control |
| --- | --- | --- | --- |
| 1 | `staff_finance` | Fixes the cut-off and stops late changes to the period | Later corrections go to the next period |
| 2 | System | Compares ledger, partner report and bank statement | Each difference becomes an item with an owner |
| 3 | `staff_finance` | Explains or corrects each item | Reversing entries only (GEN-B43) |
| 4 | `staff_finance` | Checks seller liabilities, refunds, tax collected and deducted | Agreed with statements sent to sellers |
| 5 | Second finance person | Approves the close | Not the person who made the entries |
| 6 | Tax adviser | Files returns | Filing record kept |
| 7 | Head of Finance | Publishes income, cost and BM-19 to BM-21 | Same definitions every month |

### BP-12 Personal data request (R0)

```mermaid
flowchart LR
  A["Person asks in the privacy centre"] --> B["Identity is confirmed"]
  B --> C{"Type"}
  C -->|"Export"| D["Every domain supplies its part"]
  C -->|"Correction"| E["Changed, or refused with reason"]
  C -->|"Erasure"| F["Account is restricted; effects are explained"]
  F --> G{"Legal duty to keep something?"}
  G -->|"Yes"| H["Kept apart, minimal, with end date"]
  G -->|"No"| I["Every domain erases and confirms"]
  H --> I
  D --> J["Answer and record"]
  E --> J
  I --> J
```

**Actors:** the person or guardian, `staff_privacy`, organizations that hold their own records. **Controls:** no reason is demanded for leaving; a copy is delivered only to the confirmed person; other people's data is removed from exports; erasure is complete only when all domains confirm (GEN-B61). **Result:** an answer within the legal period and proof that it was done.

### BP-13 Guardian consent for a minor (R3)

| Step | Actor | What happens | Control |
| --- | --- | --- | --- |
| 1 | Minor, 13 to 17 | States a date of birth and gives a guardian's contact | Nothing except this process is available |
| 2 | Guardian | Proves adulthood and the relationship by an approved method | Least data kept; method approved by counsel |
| 3 | Guardian | Reads a short notice and agrees by purpose | No bundled consent |
| 4 | System | Opens a limited account | Private, not searchable, not recruited, not profiled |
| 5 | Guardian | Sees safety information and can withdraw | Withdrawal restricts at once |
| 6 | Person at 18 | Chooses new settings and takes full control | Guardian link ends; earlier limits stay until the person changes them |

## 14. Success measures

### 14.1 The leading measure

**BM-01 Verified career outcomes: the number of different people who reached a verified career outcome in the period.**

| Element | Definition |
| --- | --- |
| Unit | One person, counted once in a period however many outcomes they had |
| Period | Calendar month, with rolling 3 and 12 months. The date is the outcome date, not the date of confirmation |
| Qualifying outcomes | (a) A **job** found through a TalentSphere posting: the offer was accepted on the platform and the start of work is confirmed. (b) An **internship or apprenticeship** arranged on the platform and completed. (c) A **campus placement** from a drive on the platform with a confirmed start. (d) A **freelance contract** completed with at least one paid milestone. (e) An **internal move** made through an internal opening, with confirmed start |
| What "verified" means | A party other than the person confirms it: the employer or institution, or the client by accepting and paying. For a job, the person's own confirmation is also asked, and a contradiction holds the outcome back until it is settled |
| Dates | (a), (c), (e): first day of work. (b): completion date. (d): date of final acceptance |
| Not counted | Registrations, applications, interviews, accepted offers without a start, course completions, credentials, a person's own unconfirmed report, staff and test accounts, outcomes of organizations later found false |
| Shown beside it, never added | **Supported outcomes:** outcomes reached outside the platform where the person says that evidence from TalentSphere helped and the new employer or institution confirms the outcome |
| Late data | A figure is provisional for 60 days (config) and is then fixed. A later finding of fraud corrects it openly |
| Source | Operational records of REC, CAM, FRL, ORG and CRD, counted in aggregate. The start of a job is confirmed by the employer under INT-22 or by a completed verification under CRD-F04. No behavioural tracking is used |
| By release | (a) from R1, (b) and (c) from R3, (d) from R5, (e) from R4. Series are shown separately, so that a new type does not look like growth |
| Reported by | Head of Finance prepares it and the Chief Product Officer explains it, so that the figure and the interest in it are separate |

**Why this measure.** It can grow only if people, employers and trust all work. Its weakness is delay: it moves weeks after the product changes. The tree below gives earlier signs.

### 14.2 Measures tree

```mermaid
flowchart TD
  N["BM-01 Verified career outcomes"] --> A["People with useful proof<br/>BM-02, BM-03, BM-11"]
  N --> B["Real openings from verified employers<br/>BM-06, BM-07"]
  N --> C["Good meetings between them<br/>BM-05, BM-08, BM-12"]
  N --> D["Kept over time<br/>BM-09, BM-19"]
  G["Guardrails<br/>BM-04, BM-10, BM-16, BM-22, BM-24 to BM-27, BM-29"] -.limit.-> N
```

### 14.3 Definitions

"Active" means that a person or organization did something that counts in the definition, not that they opened the product. Shares for groups under 10 people are not shown.

| ID | Measure | Exact definition | Objective | From |
| --- | --- | --- | --- | --- |
| BM-01 | Verified career outcomes | See 14.1 | BO-2 | R1 |
| BM-02 | People with strong evidence | People with at least one claimed skill and at least one current evidence item at E2 or above ÷ people with at least one claimed skill, on the last day of the period | BO-1 | R1 |
| BM-03 | Evidence used in decisions | Applications where a member of the hiring team opened at least one evidence item before the first stage decision ÷ applications that had evidence and received a first decision | BO-1 | R1 |
| BM-04 | Evidence corrected | Evidence items at E2 or above revoked or lowered because they were wrong ÷ all such items issued in the previous 12 months. Normal expiry is excluded | BO-1, guardrail | R1 |
| BM-05 | Interview rate | Applications that reached a first interview ÷ applications submitted, by month of submission, measured 45 days later; shown for each highest evidence level | BO-2 | R1 |
| BM-06 | Real openings | Posts by verified employers that were open for at least one day and received at least one stage decision by a person | BO-2 | R1 |
| BM-07 | Time to first suitable meeting | Median days from publishing a post to its first completed interview | BO-3 | R1 |
| BM-08 | Fill rate | Posts closed with at least one confirmed start ÷ posts closed, by month of closing, measured 90 days later | BO-3 | R1 |
| BM-09 | Employer return | Employers that published in the 90 days after a post closed ÷ employers that closed a post in the base quarter | BO-3, BO-8 | R1 |
| BM-10 | Fair selection | For each stage, the selection rate of each volunteered demographic group ÷ the highest group rate. Reviewed by people, only with at least 10 people a group and separate consent | BO-3, guardrail | R2 |
| BM-11 | Gaps closed | Skill gaps in a career plan that ended with evidence at E3 or above ÷ gaps on which the person started an action, measured 90 days after the start | BO-4 | R2 |
| BM-12 | Learning used | People who used evidence earned through learning in an application within 180 days ÷ people who earned such evidence | BO-4 | R2 |
| BM-13 | Placement rate | Eligible students who opted in and have a confirmed start by the cut-off date ÷ eligible students who opted in. The number who did not opt in is always shown | BO-5 | R3 |
| BM-14 | Institution renewal | Institutions that renewed ÷ institutions whose contract ended in the period | BO-5, BO-8 | R3 |
| BM-15 | Helpful answers | Community questions with an accepted answer within 7 days ÷ questions asked | BO-6 | R3 |
| BM-16 | Unwanted contact | Upheld reports of harassment, spam or scam in messages ÷ 1,000 people who received a first message from a stranger | BO-6, BO-9, guardrail | R1 |
| BM-17 | Sellers who earn | Sellers with at least one settled payout in the period ÷ sellers with a published offer for at least 60 days; median payout shown beside it | BO-7 | R2 |
| BM-18 | Payout on time | Payouts settled by the promised date ÷ payouts due | BO-7 | R2 |
| BM-19 | Recurring revenue kept | Subscription revenue this month from organizations that paid 12 months earlier ÷ their revenue then | BO-8 | 12 months after R2 |
| BM-20 | Contribution by customer type | Revenue less payment, delivery, support, moderation and content cost for that type, as an amount and as a share of revenue | BO-8 | R2 |
| BM-21 | Months of cash | Cash at month end ÷ average net monthly spending of the last three months | BO-8 | R0 |
| BM-22 | Applicants left without an answer | On the last day of the month: applications that were not withdrawn, have no outcome and no dated next step, and whose last step (or submission) was more than 30 days ago (config) ÷ all applications submitted in the previous 12 months and not withdrawn | BO-9, guardrail | R1 |
| BM-23 | Cases in time | Reports decided within the target for their type ÷ reports closed; the slowest tenth shown beside it | BO-9 | R1 |
| BM-24 | Complaints upheld | Complaints, appeals and grievances decided in the person's favour, as a count and ÷ all decided | BO-9, guardrail | R1 |
| BM-25 | Consent surprise | People who withdrew an optional consent within 7 days of giving it and chose "I did not expect this" ÷ people who gave it | BO-9, guardrail | R0 |
| BM-26 | Key task availability | Successful attempts of the key tasks (sign in, apply, submit a test, pay) ÷ valid attempts | BO-10, guardrail | R0 |
| BM-27 | Open accessibility defects | Defects that stop a person from completing a main task by keyboard, screen reader or zoom, open at month end | BO-9, BO-10, guardrail | R1 |
| BM-28 | Cost to serve | Variable technology, support and moderation cost ÷ people who completed at least one key task in the month | BO-10 | R1 |
| BM-29 | Unresolved money differences | Amount and number of reconciliation items unexplained at close | BO-8, guardrail | R2 |

**Guardrail rule.** If BM-01 rises while a guardrail gets worse for two months in a row, growth work for the affected part stops until the cause is known. The owner records any exception.

**Not used as success:** registered users, time spent, page views, posts, number of applications for each person, certificates issued. They can rise while people are worse off.

## 15. Operating model

### 15.1 Principles

1. The founder holds every role until a person is named. Roles are not headcount. One person may hold several, except where duties must be apart.
2. **Duties that must be apart:** making and approving payments; making and approving a verification; a sanction and its appeal; selling to an employer and verifying it; writing and reviewing a course or test.
3. Trust and support cover grows before demand, not after it.
4. Teams own domains from design to operation.

### 15.2 Organization by release

| Release | Roles that must be filled | Why then | What may be outside |
| --- | --- | --- | --- |
| Before R0 | Founder; product and research; technical lead; legal counsel | Test assumptions, choose providers, settle legal texts | Counsel, design, research recruiting |
| R0 | Engineering for identity and platform; security responsibility; design with accessibility; Data Protection Lead | Safety base and data duties | Outside security test |
| R1 | Head of Hiring Business with founder sales; verification reviewer; moderators and support with cover for the legal time limits; grievance officer; Head of Trust and Safety; content and Hindi language | Real people and employers arrive | Night cover under our policy and training |
| R2 | Head of Learning; assessment lead and subject experts; content reviewers; Head of Finance with a second finance person; tax adviser | Tests, courses and money start | Experts by contract, bookkeeping support |
| R3 | Head of Institutions with onboarding staff; Head of Community; child-safety lead; mentor operations | Seasonal work and minors | Independent child-safety review |
| R4 | Enterprise sales and customer success; security and compliance responses; partner engineering; mobile | Procurement, connectors | Certification bodies |
| R5 | Head of Marketplace; dispute team; country leads with local counsel | Held money and new laws | Local payment, tax and moderation partners |

### 15.3 Rhythm

| Meeting | How often | Decides |
| --- | --- | --- |
| Trust and incidents | Daily while needed, else weekly | Urgent limits, staff cover |
| Measures and learning | Weekly | What to change next |
| Finance close | Monthly | Books, months of cash |
| Risk and open decisions | Monthly | Owners, dates, escalation |
| Release gate | At each release | Open, wait or stop; only the owner accepts exceptions |
| Fairness and evidence quality | Twice a year | Changes to fit, items and levels |

### 15.4 Organizational requirements

- A legal entity able to sign with payment, institution and employer partners in India.
- Named officers where law requires them, with published contact details.
- Written authority limits for refunds, payouts, sanctions, verification and configuration.
- Background checks and confidentiality for staff who can see personal data, as far as law allows.
- Training before access: privacy, security, bias in hiring, and safeguarding for work with minors.
- Protection for moderators: rotation, breaks, support, and a way to refuse some material.
- Records of who decided what, kept as the [data dictionary](../02-architecture/DATA_DICTIONARY.md) states.

### 15.5 Policies needed

| Policy | Content | Needed before | Owner role |
| --- | --- | --- | --- |
| Terms of use and privacy notice | Plain wording by purpose, English and Hindi | R0 opens to anyone outside | Data Protection Lead with counsel |
| Acceptable use and community standards | Prohibited content and conduct, with examples | R1 | Head of Trust and Safety |
| Employer code | Pay, answers to candidates, no fees, no discrimination | R1 | Head of Hiring Business |
| Evidence and verification standard | Meaning of E0 to E4, who may confirm, correction | R1 | Chief Product Officer |
| Moderation, appeal and grievance procedure | Time limits, authority, notices | R1 | Head of Trust and Safety |
| Requests from authorities | Who answers, what is checked, what is published | R1 | Counsel |
| Security, access and incident policy | Least access, reporting duties, tests | R0 | Chief Technology Officer |
| Retention and deletion schedule | Periods by data class | R0 | Data Protection Lead |
| AI use policy | Allowed uses, prohibited uses, human confirmation, supplier terms | Any AI feature, R2 | Chief Product Officer |
| Assessment integrity policy | Signals, review, adjustments, appeal | R2 | Assessment lead |
| Course quality standard | Review criteria, misleading claims, degrees | R2 | Head of Learning |
| Pricing, refund and seller terms | Share, waiting periods, notice of change | R2 | Head of Finance |
| Conflict of interest and gifts | For staff, reviewers, mentors | R1 | Founder |
| Safeguarding of minors | Contact rules, reporting, staff checks | R3 | Child-safety lead |
| Institution data agreement | Roles, purpose, return of data | R3 | Counsel |
| Outcome publication standard | Definitions, minimum groups, claims in advertising | R2 | Head of Finance |
| Partner and interface terms | Scopes, security, ending access | R4 | Chief Technology Officer |
| Freelance contract and dispute rules | Standard terms, evidence, decision periods | R5 | Head of Marketplace |

## 16. Revenue and commercial opportunities

Prices, commissions, packages, unit economics and scenarios belong to the [business model](BUSINESS_MODEL.md). This table fixes only the intent.

| Revenue model | Who pays | For what | From | Condition |
| --- | --- | --- | --- | --- |
| Employer subscription | Small and medium employers | More active posts, candidate search, analytics, team tools | R2 | Posting stays free up to a limit after verification |
| Promoted posts | Employers | Labelled visibility | R2 | Never changes fit, evidence or status |
| Assessment for employers | Employers | Tests sent to candidates | R2 | The candidate never pays, and owns the result |
| Commission on paid courses | Instructors and providers | Sale, payment, delivery | R2 | Share fixed at sale |
| Individual plan | Learners, professionals | Extra learning, practice and career tools | R2 | Applying, status, own evidence and data rights stay free |
| Institution contract | Colleges, training providers | Placement, programmes, reports | R3 | Students do not pay to take part |
| Commission on mentoring | Mentors | Booking and payment | R3 | Free mentoring carries no fee |
| Event tickets | Organizers | Fee on paid tickets | R3 | Free events are free |
| Enterprise contract | Large employers | Hiring, learning, sign-in, connectors | R4 | Yearly, with data terms |
| Freelance fee | Client | Contract, protected payment, disputes | R5 | One disclosed fee, no payment to apply |
| Paid communities | Members through owners | Share of membership | R5 | Owner sets the price |
| Partner interface use | Partners | High-volume or special connectors | R4 to R5 | Never the sale of personal data |

**R1 has no commerce in the product**, which arrives in R2. Willingness to pay is tested in R1 by invoicing pilot employers for saved work outside the product (OD-A22), not by asking for opinions.

**Never for sale:** personal data, evidence levels, verification results, rejection reasons, a place in a shortlist without a label, contact with minors.

**Further commercial opportunities, not planned:** sponsored scholarships and challenges; skill programmes paid by an employer with jobs committed; issuing for certification bodies; workforce programmes of public bodies; anonymous labour-market reports above the privacy floor. Each needs a decision and a place in the catalogue.

## 17. Assumptions and how they are tested

Tests ask for behaviour: a signed agreement, a shared post, a changed shortlist. Thresholds are our starting judgement and are fixed in writing before the test begins. "Before build" means INI-01 in the roadmap.

| ID | Assumption | If it is wrong | Test and threshold | When | Decides |
| --- | --- | --- | --- | --- | --- |
| AS-B01 | Small employers change whom they meet when they see relevant, checked evidence | The core idea fails | Manual trial (GEN-W02): 10 employers with a real opening rank the same applicants first by résumé, then with evidence. At least 6 invite someone they had passed over | Before build | Founder |
| AS-B02 | Early-career people will spend about 30 minutes creating proof before they get a result | No supply of proof | Offer 50 people a real task for a real opening. At least 25 finish | Before build | Chief Product Officer |
| AS-B03 | Institutions and employers answer verification requests | Strong evidence stays rare in R1 | GEN-W03: send 60 real requests with consent. At least half are answered within 10 working days | Before build | Chief Product Officer |
| AS-B04 | Small employers accept verification, pay display and the duty to answer | Supply of jobs too small | Ask 20 to publish a real post under these rules. At least 12 do | Before build | Head of Hiring Business |
| AS-B05 | The first cluster can be filled from both sides by direct work | Empty marketplace | Closed pilot: at least 20 real openings, each with 5 or more suitable applicants within 10 days | R1 pilot | Founder |
| AS-B06 | Employers will pay for saved work, although posting is free | No early revenue | At least 5 of the pilot employers pay an R1 invoice for saved work | R1 pilot | Head of Finance |
| AS-B07 | People prefer ownership and true status to a larger number of posts | They stay elsewhere | People who had an outcome apply again or keep the record current within 60 days: more than half | R1 | Chief Product Officer |
| AS-B08 | Evidence at E3 or above leads to more interviews than claims alone | Assessment has no market value | Compare BM-05 by level for similar roles, with a fair design approved beforehand | R2 | Chief Product Officer |
| AS-B09 | One assessment is accepted by several employers | No reuse benefit | At least a third of shared results are used by a second employer without a further test | R2 | Assessment lead |
| AS-B10 | Good instructors join before there is a large audience | Weak catalogue | 10 agree to build for a named gap with stated terms | Before R2 build ends | Head of Learning |
| AS-B11 | A licensed partner supports split settlement for every seller type we need | Payment features wait | Written terms from two partners | Before R2 build | Head of Finance |
| AS-B12 | Colleges will use a new tool beside or in place of the existing one | R3 has no institutions | 3 signed pilot agreements with a named season | During R2 | Head of Institutions |
| AS-B13 | Colleges accept that students keep their record | Conflict over data | Accepted in the same agreements | During R2 | Counsel, Head of Institutions |
| AS-B14 | Official document systems will approve our use and cover enough certificates | Verification stays manual | Written answer to a formal request | Apply before R1 opens | Data Protection Lead |
| AS-B15 | English and Hindi are enough for the entry segment | Lower completion | Compare task completion by preferred language in usability tests and the pilot | R1 | Chief Product Officer |
| AS-B16 | A phone browser is enough until R4 | Loss of users with weak devices | GEN-W04: at least 8 of 10 finish the main task on a low-cost phone | Before build | Chief Product Officer |
| AS-B17 | Mentors with real experience join on bounded terms | Weak guidance | 30 verified mentors commit hours before opening | Before R3 | Head of Community |
| AS-B18 | Human review stays affordable at volume | Cost or delay grows | Cost for each case and post in BM-20; no backlog beyond target at twice the pilot volume | R1 to R2 | Head of Trust and Safety |
| AS-B19 | Enterprises value outside evidence next to their HR data | R4 has no buyer | 3 paid design partners | Before R4 build | Head of Hiring Business |
| AS-B20 | Employees agree to share skills with their employer when they see the benefit | Empty directories | Pilot opt-in above half, without pressure | R4 pilot | Data Protection Lead |
| AS-B21 | Evidence replaces reviews for a freelancer's first contracts | No start for newcomers | Share of first contracts won without earlier reviews | R5 pilot | Head of Marketplace |

**Stop rule.** If AS-B01 fails, the build does not start. The owner chooses between a different employer group, a different form of proof, and ending the plan.

## 18. Launch and cold start

A marketplace is useful only when both sides are present in the same small place. TalentSphere therefore opens cluster by cluster. A **cluster** is one role family, one region or remote, and one language pair.

| Phase | Aim | People side | Employer side | Leave the phase when |
| --- | --- | --- | --- | --- |
| 0. By hand | Prove AS-B01 to AS-B04 without a product | 50 to 100 people found through student groups and training providers | 10 to 20 firms known to the founder or introduced | Thresholds met, owner decides |
| 1. Closed pilot, first cluster | Complete real hires | Invited; help in person to build proof | Named contact, help to write the post, we chase answers | AS-B05 met; every applicant had an outcome |
| 2. Dense cluster | Employers return | Referrals from hired people; short work samples for open roles | Second and third post without our help | BM-09 and BM-22 hold for a full quarter |
| 3. Neighbouring clusters | Repeat with less effort | Next role family that shares skills | Same employers' other roles first | Effort for each hire falls and guardrails hold |
| 4. Learning supply (R2) | Fill gaps seen in real posts | Courses for gaps with demand | Tests for roles with volume | AS-B08 shows an effect |
| 5. Institutions (R3) | Bring whole batches | Students join through college, others still welcome | Employers from phases 1 to 3 join drives | One season completed and signed |

**Which side first:** employers. Early-career people are easier to reach, and an empty job list disappoints them. No person is invited to a cluster with fewer than 10 real openings (config).

**Value before the other side arrives.** People get a résumé, a structured project record and verification of past study or work. Employers get a simple pipeline that they can use for applicants from their own sources.

**What we do not do:** copy posts without permission, invent activity, show counts that mislead, pay for registrations, import contacts, or send automatic invitations in a person's name.

**Spending rule.** No paid advertising to people before phase 2 is complete. Before that, money goes to staff time with employers and candidates.

**Keeping balance.** If applicants for each opening rise above the number that the employer can answer, the product limits promotion of that cluster to people and shows honest numbers. If openings stay without suitable people, work moves to that skill gap.

## 19. Business risks and dependencies

The full register with responses is in [risks and open decisions](../05-project-management/RISKS_AND_OPEN_DECISIONS.md). The ones that could end the business:

| Risk | Reference | What we watch |
| --- | --- | --- |
| Employers do not value the evidence | RSK-01 | BM-03, BM-05 |
| R1 has too little strong evidence, since tests come in R2 | RSK-02 | BM-02 |
| Both sides never meet in sufficient number | RSK-06 | BM-06, BM-07, BM-08 |
| The scope is too wide for the money and people available | RSK-26 | BM-21, release gates |
| A serious safety failure, above all with a minor | RSK-14 | BM-16, incidents |
| Personal data breach | RSK-17 | Security tests, incidents |
| Income arrives later than cash allows | RSK-25 | BM-19, BM-20, BM-21 |

Main dependencies: a licensed payment partner, message delivery, identity checks, hosting in an acceptable region, a skill vocabulary with a usable licence, organizations that answer requests, and counsel's answers before each gate.

## 20. Legal and regulatory considerations

This is a planning summary, not legal advice and not a compliance finding. A limited primary-source check of the DPDP Act commencement notification and Rules 2025, the 2026 IT Rules amendment, the 2026 E-Commerce Amendment Rules and CCPA dark-pattern instruments is recorded in the [security specification §12](../02-architecture/SECURITY_SPECIFICATION.md#12-legal-documents-that-the-platform-needs) and [production-readiness crosswalk §7](../04-engineering/PRODUCTION_READINESS_CROSSWALK.md#7-india-legal-source-verification-note), checked on 2026-12-26. This is issue-spotting, not an exhaustive legal review. Counsel must confirm current consolidated text, publication/commencement dates, TalentSphere's actual role and feature-specific applicability before launch. No compliance is claimed.

| Area | Planning position checked on 2026-12-26; scope subject to counsel | Business consequence | Matters from |
| --- | --- | --- | --- |
| India, personal data (DPDP Act and Rules) | Commencement is staged. Rule 4 is in the one-year tranche; Rules 3, 5–16, 22 and 23 are in the eighteen-month tranche. The Gazette issue date is 13 November 2025, while the e-Gazette identifier contains 14 November 2025; counsel must verify the operative publication date before relying on exact anniversary dates. The Act defines a child as under 18; Rule 10's verifiable-parental-consent requirement is in the eighteen-month Rules tranche. Exceptions and TalentSphere's role require counsel review | Keep the conservative 18+ product gate until the planned R3 supervised-minor release; map each statutory duty and date with counsel. The product design is not a compliance finding | R0, R3 |
| India, intermediary rules with 2026 changes | G.S.R. 120(E) took effect 2026-02-20 and adds SGI-related intermediary due-diligence, labelling and provenance requirements subject to definitions and exclusions. Rule 4(1A)'s additional user-declaration and verification duty is specific to significant social media intermediaries; it must not be generalized to every intermediary | Classify the service and each covered feature with counsel; map the applicable notices, response clocks, labels and provenance controls before public launch | R1 |
| India, incident reporting | Certain incidents within 6 hours, and logs kept in India | Prepared process and log location | R0 |
| India, consumer and e-commerce rules with 2026 changes | G.S.R. 789(E) takes effect 2027-01-01. It adds duties including sponsored-listing disclosure, non-misleading search ranking, prior-price display (including the lowest price in the preceding 30 days for the relevant discount comparison) and an annual dark-pattern self-audit/certificate; certain provisions are marketplace-specific | Counsel must classify TalentSphere and each relevant component as an e-commerce entity and/or marketplace e-commerce entity, then map applicable duties to listings, pricing, checkout, data use and grievances | R1 for listings, R2 for sales |
| India, payments | Collecting for others needs an authorized payment aggregator | Licensed partner holds and splits money; no wallet | R2 |
| India, tax | Collection and deduction duties for operators on sales by others; financial records for 8 years | Tax data at seller onboarding; adviser before the first sale | R2 |
| India, recruitment and labour | Overseas recruitment is licensed; status of platforms for gig workers is unsettled; apprenticeships have a statutory process | Overseas posts restricted at first; legal view before R5 | R1, R4, R5 |
| India, education | Degrees may be offered only by recognized institutions, and outsourcing is restricted | No degrees in our name; plain labels | R2, R4 |
| India, accessibility | Stronger mandatory standard proposed | WCAG 2.2 AA from the start | R1 |
| Outside India | EU rules treat hiring and education scoring as high risk from December 2027; US states and the UK add duties on automated decisions | Do not offer the service in a country without a completed country check | R5 |

## 21. Long-term opportunities

These follow from the asset, not from ambition alone. None is promised.

| Direction | Why the evidence record helps | What must be true first |
| --- | --- | --- |
| National and international credit and skill networks | Records already follow a common form | Portable credentials in use at R4 |
| Professional bodies that manage continuing education | Renewal and freshness of proof are built in | Trusted issuing with several bodies |
| Return to work after a break | Shows what is current and what needs renewal | Career guidance that works for switchers |
| Public employment and skilling programmes | Outcomes can be checked with one definition | A clean record of outcome figures and capacity for public procurement |
| Frontline and vocational work | Proof by task and supervisor suits work without degrees | Separate research, voice and regional languages |
| Work across borders | Evidence travels better than local reputation | Licensed partners, country packs |
| Research on skills and mobility | Consented, anonymous data with known quality | Ethics process, scale above the privacy floor |
| Proof readable by software agents | Checked facts, with consent, become more useful as agents search and hire | Clear limits: agents may read and draft; people decide |


## Screen-level and cross-role user-flow references

BRD §13 remains the single source of truth for business-process purpose, actors, controls, exceptions and completion outcomes. The flow companion visualizes those processes and links them to screen-level journeys; it does not create new business rules or approve unresolved financial, legal or operational policy.

- [Full-product user-flow index](../03-experience/flows/README.md)
- [27 role-based journey diagrams](../03-experience/flows/role-based-journeys.md)
- [13 cross-role business-process diagrams](../03-experience/flows/cross-role-business-processes.md)
- [Screen inventory and feature mapping](../03-experience/SCREEN_INVENTORY.md)
- [Flow traceability matrix](../03-experience/FLOW_TRACEABILITY_MATRIX.md)
- [Navigation tags](../03-experience/SCREEN_SPECIFICATIONS.md#destination-and-entry-tags) · [interaction contract](../03-experience/FLOW_STANDARDS.md#3-interaction-contract)
