# Competitive strategy

This file owns the market evidence for TalentSphere: what is reported about other platforms, what we infer from it, and the strategic choices that follow. The [business requirements](BRD.md) use its conclusions and do not repeat the evidence. TalentSphere itself is a plan. It has no users, revenue or partners.

## 1. Method and limits

- The market scan was collected on 2026-12-25. Most vendor, price and product facts below still come from search-result summaries because the underlying pages were not opened and products were not tested. On 2026-12-26, one material ownership fact (Coursera's combination with Udemy) was separately checked against Coursera's SEC filings and is cited to primary sources L100–L101. That targeted check does not refresh the rest of the market scan.
- No product was used or tested. There were no interviews with users, employers or institutions.
- Prices, user counts and terms change, and several sources contradict each other. Contradictions are shown, not averaged.
- User counts are company claims about registered or active accounts and cannot be compared with each other.
- **Recheck rule:** open the official page and record the date before any figure here is used in public, in a contract, in a price decision or in an investor document. No figure here may be used in comparative advertising.
- "Not verified" means that the research could not confirm it. "None found" means that no evidence appeared, which does not prove absence.

### How statements are marked

| Mark | Meaning |
| --- | --- |
| `[F Ln]`, `[F Wn]`, `[F Gn]` | **Fact (reported).** Seen in a search summary of a source in section 12. It is evidence that the source was summarized that way, not proof that the statement is true |
| `[F* …]` | Fact (reported) by a third party such as press, a blog, an aggregator or a competitor. Lower confidence |
| `[O]` | **Observation.** Our interpretation of the reported material |
| `[A]` | **Assumption.** General background knowledge that this research did not confirm |
| `[R]` | **Recommendation** for TalentSphere |

A mark covers all text in the cell before it, back to the previous mark. Release names such as R1 are written without brackets and are defined in the [feature catalogue](FEATURE_CATALOG.md).

## 2. Learning platforms

### 2.1 Who they serve and how a person uses them

| Platform | Audience | Objective | Main features | Key user journey |
| --- | --- | --- | --- | --- |
| Udemy | Self-paying adults, instructors, companies [O] | Marketplace share plus enterprise subscription [O]. Coursera completed its combination with Udemy on 2026-05-11; Udemy became Coursera's wholly owned subsidiary [F L100, L101] | Course marketplace, subscription, business catalogue, admin analytics [A] | Search, buy or subscribe, watch, get a completion certificate [A] |
| Coursera | Learners, universities, industry partners, enterprises, governments [O] | Subscriptions, enterprise licences and degrees [O] | Courses, professional certificates, degrees, team offers [F L7, L9] | Subscribe, complete graded work, earn and share a certificate [A] |
| edX | Learners, universities, enterprises [O] | Paid certificates and programmes on university content [O] | Courses, verified certificates, programmes, degrees, business catalogue [F L14, L15] | Study free, then pay for a verified certificate [F L14] |
| Udacity | People moving up in technology, enterprises [O] | Paid practical programmes, sold also through Accenture [O] | Nanodegrees, subscription, business track, accredited AI-product MBA from March 2026 [F L17, L18] | Subscribe, do project work, receive a review and a credential [A] |
| Skillshare | Creative hobbyists and freelancers, teachers, teams [O] | Subscription to creative classes [O] | Class library, team plan, teacher fund [F L20, L21] | Subscribe, watch short classes, post a class project [A] |
| Khan Academy | School students, teachers, districts [O] | Non-profit access, with district income and donations [O] | District plans and an AI tutor, Khanmigo [F L23]. Free mastery practice [A] | Practise, master units, teacher follows progress [A] |
| FutureLearn | Adult learners, universities, professional bodies [O] | Subscription and certificates [O] | Courses and an Unlimited subscription [F L27] | Try or enrol, learn, get a certificate [A] |
| NPTEL, SWAYAM and SWAYAM Plus | Indian college students, faculty, working learners [O] | Public access to quality courses; employability for SWAYAM Plus [F L29, L30] | Free enrolment, optional proctored exams, credit transfer, industry-partner courses [F L30, L31] | Enrol free, do weekly work, pay for the exam, get a certificate, sometimes transfer credit [F L29, L32] |
| Scaler | Software engineers and students who want better jobs [O] | Paid career programmes [O] | A college offering exists [F* L34]. Cohorts, mentors and placement help [A] | Entrance, programme, projects, placement support [A] |
| upGrad | Working professionals, enterprises, study-abroad and, through Unacademy, test preparation [F* L36, L37] | Education across a career, partly by acquisition [O] | Enterprise learning and study-abroad counselling [F* L37]. Degree and certificate programmes with partners [A] | Counselling, enrolment, programme, career support [A] |

### 2.2 How organizations use them and how they earn

| Platform | Organization workflow | Monetization | Differentiator | Integrations |
| --- | --- | --- | --- | --- |
| Udemy | Small teams buy online; SCIM and learning-system links sit in the enterprise plan [F L4, L5] | Instructors keep 97% on their own referral and 37% otherwise; business pool is shared by minutes watched [F L3]. Team plan USD 30 per user a month, billed yearly [F L4]. Current pool rate disputed, not verified | Breadth from open instructor supply [O] | Okta, JumpCloud, learning-system partners [F L5] |
| Coursera | Over 200 university and 175 industry partners [F* L10]. Creators paid on learner engagement from 2025 [F L8] | Plus plan USD 399 a year list or USD 59 a month, with frequent offers [F L7; F* L11]. About 23% of 2025 revenue came from the top five partners [F L12] | University and large-company names on credentials [O] | Learning-system links not verified |
| edX | Business plan with analytics and support [F L15] | Verified certificate from USD 50, typically up to USD 300 [F L14]. Business price conflicts between pages, not verified | Pay per course with a university name [O] | Not verified in detail |
| Udacity | Team and enterprise by quote [F L17] | About USD 249 a month for consumers, from review sites only [F* L19] | Projects plus the Accenture sales channel [O] | Not verified |
| Skillshare | Team plan billed yearly per user [F L21]. Teachers earn from a pool; eligibility changed 2026-07-16 [F L20] | About USD 13.99 a month billed yearly [F* L22] | Short creative classes [O] | Not verified |
| Khan Academy | Districts ask for a quote [F L23]. Rostering through Clever or ClassLink on an older page [F L24] | District price not public. Khanmigo price from a community post only, about USD 4 a month [F* L25] | Free, mastery-based, with an AI tutor [O] | Rostering tools [F L24] |
| FutureLearn | Not verified | Unlimited shown at USD 29.17 a month, billed yearly [F L27] | Professional-body content [A] | Not verified |
| NPTEL, SWAYAM and SWAYAM Plus | Each university decides on credit; nodal officers handle it [F L30, L32] | Exam fee mostly reported as INR 1,000 a course [F* L29]. The credit limit is reported differently by source, not settled [F* L32] | Government and IIT name, near-zero price, academic credit [O] | Mentions academic credit and student identity systems [F L30] |
| Scaler | Not verified | Programmes about INR 3.5 to 4 lakh with instalments [F* L34; F L35]. Its outcome reports use different definitions and are self-published or commissioned [F L35] | Intense, outcome-marketed support [O] | Not verified |
| upGrad | Enterprise unit served over 700 companies [F* L37] | FY26 gross revenue about INR 2,070 crore with a net loss of about INR 130 crore [F* L37] | Scale and a widening group: Unacademy [F* L36] and 90% of Internshala [F* W47, W48] | Not verified |

### 2.3 What this means

| Platform | Strengths | Limitations | Opportunity for TalentSphere |
| --- | --- | --- | --- |
| Udemy | Breadth and fast coverage of new topics [O] | Uneven quality; weak job signal; instructor terms have worsened [O] | Record outside completion as E1 and offer a skill check before it counts for more [R] |
| Coursera | Credential names employers recognize [O] | Depends on few partners; a certificate shows completion more than job performance [O] | Accept its certificates as evidence and connect them to real openings [R] |
| edX | Academic name [O] | Paying per course makes exploring expensive [O] | Keep learning cheap and make proof valuable, priced for India [R] |
| Udacity | Applied projects [A] | Expensive for India [O] | Reviewed project evidence at a lower price, visible to recruiters [R] |
| Skillshare | Low price, creative focus [O] | Little credential or job signal [O] | Link creative portfolios to paid work, late in the sequence [R] |
| Khan Academy | Trust and price [O] | School focus, weak link to careers [O] | Use mastery progress for job skills, in Indian languages [R] |
| FutureLearn | Professional-body content [A] | Smaller than the two leaders [A] | Nothing beyond subscription packaging [R] |
| NPTEL, SWAYAM and SWAYAM Plus | Price and legitimacy [O] | Uneven credit uptake [F* L33]; weak link to recruiters [O] | Let students bring these results as evidence with consent. Never compete on content price [R] |
| Scaler | Close mentoring and placement teams [O] | High price; outcome claims are hard to compare [O] | Publish one outcome definition and show counts that can be checked [R] |
| upGrad | Scale and assets across the career path [O] | High-priced programmes and a category under financial stress [O] | Treat it as the most likely full-loop rival in India (section 11) [R] |

## 3. Technical practice and assessment

### 3.1 Who they serve and how a person uses them

| Platform | Audience | Objective | Main features | Key user journey |
| --- | --- | --- | --- | --- |
| HackerRank | Employers, developers [O] | Technical hiring for enterprises [F* L38] | Tests, attempts, interview tools, hiring-system and calendar links [F* L39] | Invitation, timed test, result to the recruiter [A] |
| LeetCode | People preparing for coding interviews [F* L42] | Paid preparation [O] | Problem bank, contests, company-tagged questions, mock interviews [F* L41, L42; F L43] | Practise free, pay for company sets, interview [O] |
| CodeSignal | Employers, with a separate learner product [F* L45] | Hiring assessment plus learning [O] | Assessments, AI interviewers, fraud prevention, courses with an AI tutor [F* L45] | Learner takes free courses with limited AI use; candidate takes an invited test [F* L45] |
| CodeChef | Competitive programmers and students [O] | Community with a paid plan [O] | Contests, practice, courses, hints, video solutions; certificates need the paid plan [F L47, L48] | Practise free, gain a contest rating, upgrade for courses [A] |
| Exercism | Self-directed programmers [O] | Non-profit; states it is free forever [F L49] | Language tracks, exercises, volunteer mentoring [A] | Choose a track, solve, get feedback, improve [A] |
| Stack Overflow and Stack Internal | Developers, enterprises, AI firms [F* L52] | Enterprise knowledge software plus value from its archive [A] | Public questions, reputation, private knowledge base, data licensing, jobs with Indeed [F* L52; F L53] | Search, ask, answer, gain reputation [A] |
| Kaggle | Data practitioners, companies, researchers [O] | Community and hosted competitions [O] | Competitions, datasets, notebooks, community hackathons, benchmarks [F L55, L56] | Join, submit, see the ranking, earn tiers [A] |
| Codility | Employers hiring engineers [O] | Hiring software [O] | Screening tests, invitations, hiring-system links, security certifications [F L57] | Invitation, test, report [A] |

### 3.2 How organizations use them and how they earn

| Platform | Organization workflow | Monetization | Differentiator | Integrations |
| --- | --- | --- | --- | --- |
| HackerRank | Create a test, invite, review, send to the hiring system [A] | Starter USD 79 and Pro USD 419 a month on yearly billing, with yearly attempt limits [F* L39]. Other sources differ [F* L40] | Known name among recruiters [O] | Greenhouse, Lever and Ashby on Pro; more on Enterprise [F* L39] |
| LeetCode | Not verified | About USD 35 a month or USD 159 a year [F* L41] | The usual interview-preparation collection [O] | Not verified |
| CodeSignal | Buy credits, send tests, review [F* L45] | About USD 79 and USD 479 a month by tier; learner plan USD 24.99 a month [F* L45, L46] | AI on the employer and learner sides [O] | Basic links on the middle tier, more above [F* L45] |
| CodeChef | Not verified | Launch price INR 3,999 a year; 2026 price not verified [F L47] | Contest community [O] | Not verified |
| Exercism | None found | Donations and foundations [F L49, L50] | Human feedback at no cost [O] | Not verified |
| Stack Overflow and Stack Internal | Buy seats, invite staff, capture answers [A] | Listings show USD 6.50 and USD 13.50 per user a month; now possibly by quote, not verified [F* W14, L54] | Voted, searchable answers and a historical archive [O] | Jira and GitHub [F* W14]; Indeed for jobs [F L53] |
| Kaggle | Self-service community hackathons with tracks and judges [F L55] | A slide deck of unknown date lists USD 50,000 and USD 100,000 hosting fees [F L56] | Public, repeatable proof of skill [O] | Google tools [A] |
| Codility | Invite, test, report; single sign-on only on Enterprise [F L57] | Published entry prices conflict, not verified [F* L58] | Compliance and large HR systems on the top tier [F L57] | One of three hiring systems on self-service; Workday and SAP on Enterprise [F L57] |

### 3.3 What this means

| Platform | Strengths | Limitations | Opportunity for TalentSphere |
| --- | --- | --- | --- |
| HackerRank | Breadth and reach into hiring systems [O] | Attempt limits [F* L39]; the result stays with the employer [A] | One assessment owned by the candidate and reusable with many employers [R] |
| LeetCode | Habit and contests [O] | AI tools weaken puzzle tests, according to press [F* L44] | Work-sample tests that state the AI rule for each test [R] |
| CodeSignal | Could join learner and employer sides [O] | Metered credits [F* L45]; reuse of one result not verified | Reuse at the candidate's choice, without a charge for each employer [R] |
| CodeChef | Active community, free contests [F L47] | Narrow to competitive programming [O] | Accept a rating as one signal. Never rank people by puzzle rating alone [R] |
| Exercism | Feedback from people [O] | Depends on volunteers; shortages were reported in the past [F* L51] | Make reviewing a contribution that builds the reviewer's own record [R] |
| Stack Overflow and Stack Internal | Lasting, searchable form [O] | New questions fell sharply; monthly figures differ from about 300 to about 1,300 by source [F* L52, W15] | Do not build an open question site. Use questions inside courses, cohorts and communities [R] |
| Kaggle | Reputation based on performance [O] | One field; ranking skill differs from job skill [O] | Bring repeatable proof to other fields [R] |
| Codility | Compliance [O] | Single sign-on and links are held back for the top tier [O] | Passkeys/MFA are free for all; SAML/SCIM is an R4 add-on [R] |

## 4. Early careers in India and comparable markets

### 4.1 Who they serve and how a person uses them

| Platform | Audience | Objective | Main features | Key user journey |
| --- | --- | --- | --- | --- |
| Internshala | Indian students, new graduates and employers [F L59] | Internships, first jobs and paid training [F L60] | Listings and online training in many subjects [F L60] | Create a résumé, apply, be shortlisted, join, perhaps buy training [A] |
| Handshake | Students, universities and employers in the US and Europe [F* L63, L64] | Early-career hiring through universities [O] | Jobs, messages, fairs, school approval of employers, hiring-system links; a separate AI-training unit [F L65, L66, L67] | Join through the school, complete a profile, apply, attend events [O] |
| Unstop | Indian students, colleges, recruiters [F L70] | Student engagement that leads to hiring [O] | Competitions, hackathons, internships, assessments, hiring system, AI hiring agents, paid student plan [F L71, L73; F* L72] | Register, compete, build a profile, be shortlisted [O] |
| Superset | Placement cells, recruiters, students [F L74] | Run college placement [O] | Placement automation, preparation, AI mock interviews, assessments, internship management [F L74] | Join through the placement cell and apply to drives [F L75] |
| NAPS and NATS (apprenticeship portals) | Apprentices, establishments, state advisers [F L76, L77] | Government-supported apprenticeships [F L78] | Registration, vacancies, offers, online contract, stipend support [F L76, L79] | Register, apply, accept, sign the contract online [F L76] |
| Apna | Not verified | Not verified | Not verified | Not verified |

### 4.2 How organizations use them and how they earn

| Platform | Organization workflow | Monetization | Differentiator | Integrations |
| --- | --- | --- | --- | --- |
| Internshala | One free post a month, then paid options [F L59] | Premium internship post INR 2,999 and job post INR 4,999 [F L59, L60]. FY25 revenue about INR 44.1 crore with a loss [F* W47, W48] | Internship volume. Reach is reported as over 25 million [F L59] and over 34 million [F* W47], on different definitions | Not verified |
| Handshake | School approves employers, by rule or by hand; employer posts, messages and syncs [F L65, L66] | Free basic plan; Pro USD 450 a month; promoted jobs from USD 34 a day [F* L63] | Trust network of universities [O] | Greenhouse, Workday, iCIMS [F L65, L68] |
| Unstop | Attract through challenges, assess, rank, hire, export [F L71, L73] | Student plan shown at INR 999 [F L70]. Employer prices not public. FY23 revenue about INR 20.3 crore [F* W50] | Competitions as the way in [O]. User claims conflict: 20, 23, 28 and 32 million [F L71; F* W49, W50] | Hiring, HR and calendar systems claimed [F L73] |
| Superset | College runs drives; employers take part through it [F L74] | No public price found | System of record for college placement [O]. College counts on its pages conflict, 400 to 1,400 [F L74, L75] | Not verified |
| NAPS and NATS | Register the establishment, engage apprentices at 2.5% to 10% of strength, submit contracts for approval [F L76, from 2024 guidelines] | Government pays part of the stipend, under conditions that differ by source [F L78; F* L80, L81]. Continuation after 2026-03-31 not verified | Statutory route with support [O] | Aadhaar and direct benefit transfer [F L76]. Public interface not verified |
| Apna | Not verified | Not verified | Not verified | Not verified |

### 4.3 What this means

| Platform | Strengths | Limitations | Opportunity for TalentSphere |
| --- | --- | --- | --- |
| Internshala | Low-cost access for small employers [O] | Third-party guides repeatedly discuss how to tell real listings from false ones [F* L61, L62] | Verified employers, shown stipend and a true status by default [R] |
| Handshake | Universities vouch for employers [O] | US-centred; no Indian presence found | Copy the approval model for Indian placement cells, and serve students whose college is not a partner [R] |
| Unstop | Engagement with students [O] | Signal centred on contests; employer prices unclear [O] | Turn results into evidence by skill that lasts into hiring [R] |
| Superset | Built into the college's work [O] | Access depends on the college; what a graduate keeps is not verified | A record the student owns, with the college as one verifier [R] |
| NAPS and NATS | Legal frame and subsidy [O] | Heavy compliance; two portals [O] | Prepare correct data and guide the employer to the official portal. Do not replace it [R] |
| Apna | Not verified | Not verified | Research before any entry into frontline hiring [R] |

## 5. Guidance, mentoring and events

### 5.1 Who they serve and how a person uses them

| Platform | Audience | Objective | Main features | Key user journey |
| --- | --- | --- | --- | --- |
| ADPList | Mentees, notably in design and technology, and volunteer mentors [O] | Mentoring community, now with paid parts [O] | Mentor directory, booking, free and paid sessions [F L82, L83] | Find a mentor, book, meet [O] |
| Topmate | Experts who sell sessions and products, in India and abroad [O] | Share of expert sales [O] | Booking pages, sessions, courses, marketplace [F L85, L86] | Follow an expert's link, book, pay, attend [O] |
| MentorCruise | Technology professionals who want lasting mentoring, teams [O] | Share of mentoring subscriptions [O] | Subscription mentoring, single sessions, team plans [F L88, L89] | Search, apply to a mentor, subscribe, talk [A] |
| Luma | Community and event organizers [O] | Event software and ticket fee [O] | Event pages, invitations, newsletters, tickets, calendars [F L91, L92] | Find or receive an invitation, register, attend [A] |
| Eventbrite | Organizers and attendees [O] | Ticket fees [O]. Bought by Bending Spoons; closed 2026-03-10 in one report [F* L94] | Ticketing and discovery [A] | Find, buy, attend [A] |
| Devpost | Hackathon participants, companies, student organizers [O] | Hosting for hackathons [O] | Registration, teams, submissions, judging, voting; private edition for companies [F* L95, L96] | Find a hackathon, form a team, submit, be judged [O] |

### 5.2 How organizations use them and how they earn

| Platform | Organization workflow | Monetization | Differentiator | Integrations |
| --- | --- | --- | --- | --- |
| ADPList | Not verified | Conflicting: free for mentees on some pages, paid membership to book on others [F L82, L83] | Large free supply claimed [F L84] | Not verified |
| Topmate | Expert sells from own link or the marketplace; paid to bank or PayPal [F L85, L87] | 10% on own link, 20% through the marketplace, 2% transaction fee, small buyer fee in India [F L85] | Storefront for experts [O] | Not verified |
| MentorCruise | Teams buy seats; mentors are vetted, with under 5% accepted by its own claim [F L89, L90] | Average share 16.6%; coaching package USD 360 a month per seat [F L88, L89] | Vetted, long relationships [O] | Not verified |
| Luma | Publish, invite within weekly limits, sell [F L92] | 5% on paid events, or USD 59 a month billed yearly with no platform fee [F L91, L92] | Light and community-first [O] | Stripe [F L92]. UPI not verified |
| Eventbrite | Publish, sell, check in [A] | US rate 3.7% plus USD 1.79 a ticket plus 2.9% processing [F* L93]. India not verified | Broad discovery [O] | Not verified |
| Devpost | Run public or private events; company edition by quote [F* L96] | No public price; free for some student events [F* L95] | Developer hackathon audience [O] | None listed on directory sites [F* L97] |

### 5.3 What this means

| Platform | Strengths | Limitations | Opportunity for TalentSphere |
| --- | --- | --- | --- |
| ADPList | Supply of willing mentors [O] | Terms unclear and moving [O] | A stable free offer for students and a clear paid one [R] |
| Topmate | Little friction, Indian prices [O] | Quality control in the marketplace not verified | Mentoring tied to a person's goal and gaps, by checked mentors [R] |
| MentorCruise | Quality gate [O] | USD prices are high for Indian students [O] | Group and institution-paid mentoring lowers the cost per student [R] |
| Luma | Simple [O] | No layer for skills or careers [O] | Attendance and results that become evidence of the right strength [R] |
| Eventbrite | Reach [O] | Fees on small events; change of owner [O] | Career events with free tools for colleges [R] |
| Devpost | Work remains to be seen after the event [O] | Not organized by skill [O] | Submissions with each person's contribution confirmed [R] |

## 6. Networks, communities and creators

### 6.1 Who they serve and how a person uses them

| Platform | Audience | Objective | Main features | Key user journey |
| --- | --- | --- | --- | --- |
| LinkedIn (network) | Professionals, job seekers, recruiters, marketers [A] | Earn from the professional graph by hiring, advertising and subscriptions [A] | Paid plans with InMail [F W4]; newsletters for larger pages [F W5]. Profile, feed, jobs, learning [A] | Build a profile, connect, post, search, apply, subscribe [A] |
| Circle | Creators, course sellers, brands with member communities [O] | Sell branded community software [A] | Spaces, payments, workflows, AI agents [F W10] | Member joins, pays, takes part [A] |
| Discord | Interest communities, including developers and learners [A] | Engagement and subscriptions [A] | Servers, channels, voice, paid server membership [A; F* W11] | Join by invitation, choose roles, chat [A] |
| Substack | Writers and paying readers [A] | Share of subscriptions [F W12] | Newsletters, paid subscriptions, sales-tax handling from 2026-12-01 [F W12, W13] | Write free, grow a list, turn on payment [F W12] |
| Reddit | Broad interest groups [A] | Advertising and data licences [F W16] | Communities, votes, moderation [A] | Read, subscribe, post, earn karma [A] |
| Blind | Employees, strongest in US technology [O] | Advertising and recruiting to a verified audience [F W19] | Work-email check, private company channel, public channels [F W20] | Verify the work email, read, post anonymously [F W20] |
| Fishbowl | Employees by field [A] | Work community linked to Glassdoor and Indeed; 2026 status not verified [F* W23] | Group discussions [A] | Verify, join groups, post [A] |
| Doximity | US clinicians [F W24] | Sell access and tools around one verified profession [O] | Profiles, clinical work tools, AI search [F W24] | Verify as a clinician and use daily tools [A] |

### 6.2 How organizations use them and how they earn

| Platform | Organization workflow | Monetization | Differentiator | Integrations |
| --- | --- | --- | --- | --- |
| LinkedIn (network) | Create a page, publish, post jobs, buy a premium page [A] | Premium page from USD 99.99 a month [F W6]. Revenue of USD 19.8 billion in the last full year [F W2]. Individual prices conflict, not verified [F* W7] | Network, jobs and content in one identity [O]. Over 1.3 billion registered members claimed [F W2, W3] | Not verified |
| Circle | Operator sets up spaces and payment, invites, automates [A] | USD 89 to USD 419 a month plus 0.5% to 2% of sales [F W10] | Owned space with payment built in [O] | Stripe [F W10] |
| Discord | Run a server, moderate, sell tiers [A] | Creators keep about 90% of server subscriptions; reported for US creators only [F* W11] | Real-time presence [A] | Bots and apps [A] |
| Substack | A publication with writers [A] | 10% of paid subscriptions plus payment fees [F W12] | Writer owns the reader relationship [A] | Stripe [F W12] |
| Reddit | Brand presence and advertising [A] | Advertising; other revenue including data licences USD 39 million in Q1 2026 [F W16] | Open talk under pseudonyms [A] | AI data partners such as Google and OpenAI [F W16] |
| Blind | Employers advertise and recruit [F W19] | Advertising and recruiting; prices not verified | Verified but anonymous [O] | LinkedIn as a check for former employees [F W21] |
| Fishbowl | Not verified | Not verified | Discussion by profession [A] | Glassdoor and Indeed [F* W23] |
| Doximity | Drug makers and health systems buy access [O] | FY2026 revenue about USD 645 million [F W24] | Claims over 85% of US physicians [F W24] | Not verified |

### 6.3 What this means

| Platform | Strengths | Limitations | Opportunity for TalentSphere |
| --- | --- | --- | --- |
| LinkedIn (network) | Both sides of hiring are present; checks on pages and recruiters are expanding [F* W9] | Profile claims are largely self-stated [A]; outreach sits behind payment [O] | Make evidence the main object of a profile and self-description secondary. Do not try to win on size of network [R] |
| Circle | Operator control and clear fees [O] | No career record or hiring layer visible [O] | Participation that leaves modest, honest evidence [R] |
| Discord | Easy to form a group [A] | Knowledge gets lost in chat [A] | Threaded, searchable answers inside study and work groups [R] |
| Substack | Simple, open pricing [O] | No career layer; Indian payout support not verified | Expert writing tied to a verified identity, after the core loop works [R] |
| Reddit | Reach [A] | No verified professional context [O] | Allow a name hidden from peers and known to the platform on pay topics, with safeguards [R] |
| Blind | Open talk on pay and culture [A] | Anonymity rests on the company's own promise [F W20; F* W22] | Checked pay and employer feedback without a work email, after legal review [R] |
| Fishbowl | Not verified | Status unclear | No action [R] |
| Doximity | Daily tools keep a network alive [O] | Income depends on one industry, which management calls soft [F W24] | Useful tool first, network second. This supports placing the feed at R3 [R] |

## 7. Jobs and hiring systems

### 7.1 Who they serve and how a person uses them

| Platform | Audience | Objective | Main features | Key user journey |
| --- | --- | --- | --- | --- |
| Naukri.com | Indian office-job seekers and recruiters [A] | Recruiter revenue plus paid services for seekers [F* W25] | Listings, résumé database, AI tools for recruiters and seekers [F W26; F* W27] | Register, upload a résumé, be matched, apply [A] |
| Indeed | Seekers and employers of all sizes [A] | Pay-for-results hiring [F W30] | Free and sponsored posts, search, employer dashboard [F W30] | Search, apply, be screened, interview [A] |
| Glassdoor | Candidates researching employers, employer-brand teams [A] | Research layer inside Indeed since 2026-07-01 [F* W31] | Reviews, pay, interview reports [A] | Sign in with an Indeed account, read, contribute [F* W31] |
| LinkedIn Jobs and Recruiter | Recruiters from small firms to enterprises [A] | Earn from recruiters on the network [A] | Hiring agent; second version announced for November 2026 [F W34]. Verified recruiter credentials announced [F W35] | Apply or be found; recruiter screens and writes [A] |
| Wellfound | Start-ups and people who want to join them [A] | Free tools, then paid sourcing [O] | Free posts, promoted posts, AI sourcing, managed recruiting [F W37] | One profile, apply, talk to the start-up [A] |
| Greenhouse | Mid-size and large hiring teams [O] | System of record for structured hiring [O] | Structured hiring, candidate relations, voice AI, access for AI clients in beta [F W39, W40, W41] | Apply on a careers page, structured interviews, offer [A] |
| Lever | Small to mid-size hiring teams [A] | Hiring system plus candidate relations [F* W42] | Pipeline, reports, AI screening, fraud signals [F* W42] | Sourced, kept warm, interviewed, offered [A] |
| Ashby | Start-ups and growing companies [O] | All-in-one recruiting with analytics [F* W43] | Pipeline, relations, scheduling, analytics [F* W43] | One tool from sourcing to offer [A] |
| Zoho Recruit | Agencies and in-house HR that watch cost [O] | Hiring system in the Zoho suite [A] | Separate company and agency editions [F W44, W45] | Résumé read in, pipeline, client or manager review [A] |

### 7.2 How organizations use them and how they earn

| Platform | Organization workflow | Monetization | Differentiator | Integrations |
| --- | --- | --- | --- | --- |
| Naukri.com | Buy posts or database access, search, contact [A] | FY26 recruitment revenue about INR 2,256 crore [F* W25]. Post prices of INR 400 to 1,650 come from a competitor's page; official price not verified [F* W28] | Depth of the Indian résumé database, about 118 million reported [F* W25] | Owns hiring software Zwayam and DoSelect [F* W25] |
| Indeed | Post, set a budget, pay by click or started application [F W30] | Up to three free jobs a month in India, then by market price; page may be old [F W30] | Aggregated supply and pay for performance [A] | Hiring systems [A] |
| Glassdoor | Claim a profile, respond, buy branding through Indeed [F* W31] | Employer branding; price not verified | Review collection [A] | Indeed dashboard [F* W31] |
| LinkedIn Jobs and Recruiter | Seats with monthly message limits [F W36] | Recruiter Lite USD 170 a month for one seat; Indian price not verified [F W36] | Reach to people who are not looking [O] | Hiring systems [A] |
| Wellfound | Post free, source, or hand over to a managed service [F W37] | Promoted posts from USD 200; managed service USD 500 a month per role plus 10% on a hire [F W37] | Start-up focus and open terms [O] | Not verified |
| Greenhouse | Define plan, stages, scorecards, interview kits [A] | By quote only [F W39] | Process discipline and partner system [O] | Over 500 partners claimed [F W39] |
| Lever | Source, keep warm, interview, offer [A] | By quote only [F* W42] | Relationship view of candidates [O] | Not verified |
| Ashby | One tool for the whole process [A] | About USD 400 a month for up to 100 staff; other sources differ [F* W43] | Analytics with an open entry price [O] | Not verified |
| Zoho Recruit | Pipeline with client review for agencies [A] | An old page shows USD 30 to 90 per recruiter a month; INR price not verified [F W45, W46] | Low cost and wide suite [A] | Zoho apps [A] |

### 7.3 What this means

| Platform | Strengths | Limitations | Opportunity for TalentSphere |
| --- | --- | --- | --- |
| Naukri.com | Recruiter habit and a very profitable core [F* W29; O] | Search on résumé words; skills mostly self-stated [A] | Compete on small, checked shortlists for early careers, not on database size [R] |
| Indeed | Cheap to start for small firms [O] | In its own survey 93% of 1,161 Indian respondents had seen suspicious openings [F* W32] | Verified employers by default and a visible response record [R] |
| Glassdoor | Research habit [A] | Forced account linking [F* W31]; cuts across the group [F* W33] | Facts about the hiring process taken from real activity, with a privacy floor [R] |
| LinkedIn Jobs and Recruiter | Reach; its own figures claim large time savings from the agent [F W34] | Costly per seat for small Indian firms [A] | INR prices that a small firm can start with [R] |
| Wellfound | No set-up or seat fee on the free layer [F W37] | Narrow segment [A] | Test a small subscription plus a success fee with Indian start-ups [R] |
| Greenhouse | Partners; rigour [O] | Price not open; heavy for small firms [A] | Deliver evidence into it (REC-F14, PLT-F10). Do not try to replace it [R] |
| Lever | Keeps candidates warm [O] | Packages have been changing [F* W42] | As for Greenhouse [R] |
| Ashby | Fewer tools needed [A] | US price level for Indian start-ups [A] | A simple, low-cost pipeline for firms with no hiring system [R] |
| Zoho Recruit | Indian vendor with INR billing [F W46] | No candidate supply of its own [A] | Connect to it; agencies are a channel at R4 [R] |

## 8. Independent work and portfolios

### 8.1 Who they serve and how a person uses them

| Platform | Audience | Objective | Main features | Key user journey |
| --- | --- | --- | --- | --- |
| GitHub | Developers, students, organizations [A] | Developer subscriptions [A] | Sponsors and a student pack [F W54, W55]. Repositories as public record of work [A] | Verify student status, build in public, be found [F W55; A] |
| Upwork | Freelancers and clients worldwide [A] | Share of work plus client plans [F W57, W58] | Briefs, paid proposals, contracts, payments [F W59] | Profile, spend credits to propose, contract, deliver, be reviewed [F W59; A] |
| Fiverr | Buyers and sellers of packaged services [A] | Commission [O] | Packages, extras, custom offers [F W60] | Seller lists, buyer orders, delivery, review [A] |
| Contra | Independent creatives and clients [O] | Subscription and client fee instead of commission [F W62] | Portfolio, contracts, payments, search boost [F* W63] | Show work, be found or invoice, be paid [A] |
| Toptal | Companies that buy vetted senior people [O] | Managed premium service [A] | Several screening steps, matching, trial of up to two weeks [F W64, W65] | Talent is screened; client briefs, tries, engages [F W64] |
| Behance | Designers and people who hire them [A] | Paid plan and the Adobe suite [A] | Portfolio, freelance projects, asset sales [F W66] | Publish, be found, sell [A] |
| Dribbble | Product and graphic designers, clients [A] | Moving towards a marketplace [O] | Showcase, paid projects, paid plan [F W68] | Client asks, project agreed and paid on the platform [A] |

### 8.2 How organizations use them and how they earn

| Platform | Organization workflow | Monetization | Differentiator | Integrations |
| --- | --- | --- | --- | --- |
| GitHub | Organization accounts and teams [A] | No fee on personal sponsorship, up to 6% from organizations [F W54] | The work itself is the evidence [O] | Student-pack partners, which change [F W56] |
| Upwork | Post, shortlist, contract, team plan [F W58; A] | Freelancer fee 0% to 15% by contract; client fee 5% or 10% by plan, with lower rates in some cases [F W57, W58] | Scale and payment protection [A] | Not verified |
| Fiverr | Buy packages; business tier [A] | Buyer fee 5.5% plus USD 3.50 on small orders [F W60]. Seller fee of 20% reported by third parties, not verified [F* W61] | Buy from a catalogue without proposals [O] | Not verified |
| Contra | Client hires from portfolios [A] | No commission to the freelancer [F W62]; client fee and plan prices conflict between sources [F* W63] | Commission-free [F W62] | Not verified |
| Toptal | Hourly, part-time or full-time engagements [F W64] | Rates and deposit not verified | "Top 3%" is its own claim [F W64] | Not verified |
| Behance | Search and hire [A] | No platform fee if either side has the paid plan [F W66] | Portfolio first [O] | Stripe and PayPal [F W66] |
| Dribbble | Enquire, agree, pay [A] | No fee with a yearly plan [F W68]; otherwise 10%, 7%, 4% by step [F* W69] | Design focus [A] | Not verified |

### 8.3 What this means

| Platform | Strengths | Limitations | Opportunity for TalentSphere |
| --- | --- | --- | --- |
| GitHub | Strong signal for code [A] | Mostly software; authorship is harder to judge with AI help [A] | Bring in a repository as evidence, and build the same kind of record for other fields [R] |
| Upwork | Contract and payment from end to end [O] | Many fees; paying to apply is hard on newcomers [O] | No payment to apply, one disclosed fee, evidence in place of early reviews [R] |
| Fiverr | Fast to buy [A] | High combined fees; services become alike [A] | Packages offered from an evidence-backed profile [R] |
| Contra | Friendly to freelancers [A] | Depth of demand unknown here [A] | Test a flat fee paid by the client [R] |
| Toptal | Low risk for the buyer [O] | Excludes most people [A] | Graded evidence instead of one gate [R] |
| Behance | Strong visual showcase [A] | Creative fields only [A] | Project records with role and contribution confirmed [R] |
| Dribbble | Visual discovery [A] | Polish can hide the process [A] | Its stepped fee is a useful model [R] |

## 9. Workforce skills, HR systems and credentials

### 9.1 Who they serve and how a person uses them

| Platform | Audience | Objective | Main features | Key user journey |
| --- | --- | --- | --- | --- |
| Degreed | Learning teams in large companies [A] | Learning platform now presented as skills intelligence [F* W70] | Learning paths, AI helper, skill check-in with human review, access for AI clients [F* W71, W72] | Employee rates skills, gets learning, records progress [F* W72] |
| Cornerstone OnDemand | Large enterprises [A] | One platform for learning and talent [F W73] | Labour-market data and skill detection from the SkyHive purchase [F W73] | Skills map, assigned learning, review, move [A] |
| Workday | Enterprises on its HR system [O] | Keep talent work inside the HR system [A] | Skill inference, matching to roles and projects, hiring tools from Paradox [F W74, W75, W76] | Skills are inferred, employee sees openings, applies [F W74] |
| Gloat, renamed Synq | Large enterprises [A] | Renamed on 2026-11-18 as an AI-first HR system [F* W79, W80] | Agents and over 60 HR and payroll links [F* W79] | Profile, matched opening, manager approval [A] |
| Eightfold | Large employers [A] | Match people to roles [A] | Not verified in detail | Profile, match, review [A] |
| Darwinbox | Mid-size and large enterprises, India and Asia first [O] | Full HR suite [F* W82] | Core HR, payroll, talent, recruiting, internal marketplace [F* W82, W83] | Hire to retire in one system [A] |
| Keka | Indian small and mid-size firms [O] | HR and payroll software [A] | HR, payroll, engagement, self-service [F W85, W86] | Onboarding, attendance, payroll, reviews [A] |
| Credly | Certification bodies, enterprises, earners [A] | Badge platform and network [A] | Issue, share and check badges [A] | Issuer awards, earner accepts and shares, viewer checks [A] |
| Accredible | Course providers, associations [A] | Subscription by number of credentials [F* W89] | Certificates and badges [A] | Provider designs and issues, earner shares [A] |
| DigiLocker | Indian residents, issuers, organizations that request documents [F W90, W91] | Public infrastructure for digital documents [A] | Issued documents such as mark sheets and degrees, released with consent [F W91] | Person consents, issuer releases, requester receives [F W91] |
| Academic Bank of Credits and APAAR | Students and recognized institutions [F W93] | Lifelong academic ID and credit record [F W93] | 12-digit ID linked to Aadhaar and DigiLocker [F W93] | Create the ID with consent, credits collect, transfer [F* W94] |
| Open Badges 3.0 and Verifiable Credentials 2.0 | Issuers, holders, verifiers [A] | Open standards for signed credentials [F W96, W97] | Each credential is signed by its issuer [F W96] | Issuer signs, holder keeps, verifier checks [A] |

### 9.2 How organizations use them and how they earn

| Platform | Organization workflow | Monetization | Differentiator | Integrations |
| --- | --- | --- | --- | --- |
| Degreed | Bring own skill list and levels; start learning from skill data [F* W72] | Enterprise contracts [A]; price not verified | Combines many content sources [A] | Access for AI clients [F* W72]; HR and content systems [A] |
| Cornerstone OnDemand | Map jobs and skills, assign learning [A] | By quote [A] | Learning joined with outside labour data [F W73] | Not verified |
| Workday | Turn on skills, configure career hub, managers post projects [F W77, W78] | Enterprise subscription [A]; price not verified | Data from the system of record [O] | Paradox also sold to new customers [F W76] |
| Gloat, renamed Synq | Can sit on top of existing systems [F* W79] | Not verified | Matching inside the company [A] | HR and payroll systems [F* W79] |
| Eightfold | Not verified | Not verified | AI matching [A] | Not verified |
| Darwinbox | One system from hiring on [A] | Per employee [A]; not verified | Built in India; claims over 1,400 enterprises [F* W83] | Not verified |
| Keka | HR team runs payroll and reviews [A] | INR prices by company size; its own pages conflict, not verified [F W85, W86] | Open INR pricing [O] | Not verified |
| Credly | Templates, bulk issue, analytics [A] | By quote; outside estimates conflict, not verified [F* W87, W88] | Names of issuers [A] | Not verified |
| Accredible | Design, issue in bulk [A] | Tiers by volume, first 20 free [F* W89]; price not verified | Easy entry [A] | Learning systems [A] |
| DigiLocker | Register as issuer or requester for approved purposes and document types [F W91] | Public service [A]; requester fees not verified | Authority at national scale [O] | Requester interface version 2.4, September 2026 [F W91] |
| Academic Bank of Credits and APAAR | Recognized institutions register and upload credits [F W93] | Public service [A] | Official academic record [O] | Aadhaar and DigiLocker [F W93]. Access for private platforms not verified |
| Open Badges 3.0 and Verifiable Credentials 2.0 | Any issuer can adopt them [A] | Open specifications; certification fee not verified | Works between vendors [O] | Learner-record standard and trusted-credential profile [F W98, W99] |

### 9.3 What this means

| Platform | Strengths | Limitations | Opportunity for TalentSphere |
| --- | --- | --- | --- |
| Degreed | Large-company customers claimed [F* W70] | Record stays with the employer [A] | A skill record the employee owns and the employer reads with consent [R] |
| Cornerstone OnDemand | Breadth [A] | Suite complexity [A] | Produce credentials it can read. Do not build a suite [R] |
| Workday | Holds the employee record [O] | Reaches only its customers; skills are inferred [O] | A connector that brings consented outside evidence in [R] |
| Gloat, renamed Synq | Known for internal marketplaces [A] | Non-renewals were reported and partly disputed [F* W81] | A warning: internal mobility alone is a hard product. Keep it at R4 on top of the record [R] |
| Eightfold | Scale of matching [A] | A January 2026 class action argues that its candidate scores are consumer reports under US law; undecided on 2026-12-01 [F* W52, W53] | Never compute a single person score [R] |
| Darwinbox | Breadth in India [O] | Data tied to the employer [A] | Partner as the source of evidence before the hire [R] |
| Keka | Fits smaller firms [O] | No supply of candidates [A] | Hand an accepted hire over (REC-F14) [R] |
| Credly | Recognition [A] | Cost for small issuers [A] | Low-cost issuing for colleges and trainers; check badges issued elsewhere [R] |
| Accredible | Easy to start [A] | Worth depends on the issuer [A] | Import by open standard (CRD-F07) [R] |
| DigiLocker | Authoritative source; over 60 crore users reported [F W92] | Approval needed; coverage of education certificates not verified | The most valuable Indian integration. Start the application and legal review early [R] |
| Academic Bank of Credits and APAAR | National academic identity [O] | Use is described as voluntary; minors need parental consent [F* W94] | Accept by consent only. Never make it a condition [R] |
| Open Badges 3.0 and Verifiable Credentials 2.0 | Portable and signed [O] | Prove who issued, not whether the assessment was good [A] | Shape credential data to fit from the first issue at R2, even though exchange arrives at R4 [R] |

## 10. What the market shows

### 10.1 Patterns

| # | Pattern | Mark | Consequence for TalentSphere |
| --- | --- | --- | --- |
| 1 | Owners are combining: Coursera with Udemy, upGrad with Unacademy and Internshala, Indeed with Glassdoor, Workday with Paradox | [F L100, L101; F* L36, W47, W31; F W76] | Learning and hiring are being joined by purchase. Time matters, but so does a reason to exist beside a group |
| 2 | Content is losing pricing power; creator terms move to usage | [F L3, L8, L20; O] | Do not build the business on selling content |
| 3 | Every large hiring vendor ships AI agents | [F W26, W34, W40; F* L72, W42] | AI matching is expected, not a difference |
| 4 | Old skill signals weaken: puzzle tests are questioned and public question sites shrink | [F* L44, L52, W15] | Assessed work with known conditions should gain value |
| 5 | Checked identity becomes a selling point on networks | [F* W9; F W20, W35] | Checking who someone is will become normal. Checking what they can do is still open |
| 6 | Trust in Indian job offers is low in two vendor surveys | [F* W32, W51] | Verified employers must be the default and free |
| 7 | Large early-career user numbers brought modest reported revenue | [F* W47, W48, W49, W50; O] | Employers and institutions pay. Students do not carry the business |
| 8 | Safe sign-in and connectors are kept for the top price | [F L5, L57; F* L39] | Small customers are under-served; include basic versions lower down |
| 9 | Institutions control access in early careers | [F L66, L75, L76] | Partner with them, and still serve students outside them |
| 10 | India has public systems for documents and credits; the world has open credential standards | [F W91, W93, W96] | Connect to them. Do not compete |
| 11 | Automated candidate scoring attracts litigation and regulation | [F* W52, W53; F G62] | Advisory, explained and contestable from the first version |
| 12 | Platform fees range from none to a reported 20% | [F W57, W62, L85; F* W61] | One low, disclosed fee is possible; its level belongs to the [business model](BUSINESS_MODEL.md) |

### 10.2 Needs that appear poorly served

All of these are hypotheses [O]. Each is tied to an assumption that the [BRD](BRD.md#17-assumptions-and-how-they-are-tested) says how to test.

1. A record of proof that the person owns and that lasts from study through several jobs.
2. A visible difference between "says so", "confirmed", "assessed" and "verified".
3. A true, plain application status for every candidate.
4. Checked early-career shortlists at a price a ten-person company accepts.
5. Students whose college has no strong placement cell.
6. Outcome figures with one definition that a third party can check.
7. Affordable guided help between free but unpredictable and USD-priced mentoring.
8. A person's right to see, question and correct what a hiring system says about them.

## 11. Strategy

### 11.1 Capability comparison

This table shows what the research supports, not what each product may contain. "Reported" is a reported fact, "Assumed" is background knowledge, "Not verified" means unknown, and "Not its purpose" is an observation. The last row is a plan with its first release.

| Platform | Courses | Scored skill tests | Jobs or internships | Hiring pipeline | Campus placement | Mentoring | Protected freelance contract | Professional network | Proof the person carries between employers |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Coursera with Udemy | Reported | Assumed (graded work) | Not verified | Not its purpose | Not verified | Not verified | Not its purpose | Not verified | Assumed (shareable certificate) |
| SWAYAM and NPTEL | Reported | Reported (exams) | Not verified | Not its purpose | Not verified | Not verified | Not its purpose | Not verified | Assumed (certificate) |
| upGrad with Internshala | Reported | Not verified | Reported | Not verified | Not verified | Not verified | Not verified | Not verified | Not verified |
| HackerRank | Not verified | Reported | Not verified | Reported (links) | Not verified | Not verified | Not its purpose | Not verified | Not verified |
| Unstop | Not verified | Reported | Reported | Reported | Not verified | Not verified | Not verified | Not verified | Not verified |
| Superset | Not verified | Reported | Reported | Reported (drives) | Reported | Not verified | Not its purpose | Not verified | Not verified |
| Handshake | Not verified | Not verified | Reported | Reported (links) | Reported (US and Europe) | Not verified | Not its purpose | Not verified | Not verified |
| Topmate | Reported | Not verified | Not verified | Not its purpose | Not verified | Reported | Not verified | Not verified | Not verified |
| LinkedIn | Reported | Not verified | Reported | Reported | Not verified | Not verified | Not verified | Assumed | Assumed (mostly self-stated profile) |
| Naukri and Info Edge | Not verified | Assumed (owns DoSelect) | Reported | Reported (owns Zwayam) | Not verified | Not verified | Not verified | Not verified | Not verified |
| Greenhouse | Not its purpose | Not verified | Assumed | Reported | Not verified | Not its purpose | Not its purpose | Not its purpose | Not verified |
| Upwork | Not verified | Not verified | Reported (projects) | Not its purpose | Not verified | Not verified | Reported | Not verified | Assumed (reviews stay on the platform) |
| Workday | Not verified | Not verified | Reported (internal) | Reported | Not verified | Not verified | Not its purpose | Not its purpose | Not verified |
| Credly | Not its purpose | Not its purpose | Not verified | Not its purpose | Not its purpose | Not its purpose | Not its purpose | Not verified | Assumed (badges) |
| DigiLocker | Not its purpose | Not its purpose | Not its purpose | Not its purpose | Not its purpose | Not its purpose | Not its purpose | Not its purpose | Reported (official documents) |
| **TalentSphere (planned)** | R2 | R2 | R1 | R1 | R3 | R3 | R5 | R3 | R1, stronger from R2 |

**Reading it.** [O] No single capability in the last row is new. The open question is whether one consented record of proof, used at each step, is worth more to employers and people than separate tools. That is the central hypothesis of the business and it has not been tested.

### 11.2 Positioning

> For early-career people in India and the small companies that hire them, TalentSphere is the career platform where what a person can do is shown with proof they own. Unlike a résumé database, each skill shows where its proof comes from, and every candidate sees a true status.

| Principle | What it means in use | What we give up |
| --- | --- | --- |
| Proof before claims | Evidence levels E0 to E4 are visible wherever a skill appears | Profiles look less impressive at first |
| The person holds the record | Consent for each audience, export, dispute, erasure | We cannot sell personal data or trap people |
| People decide | Fit is explained; a named person rejects or offers | Slower than automatic screening |
| Honest markets | Verified employers, pay shown, promoted items labelled | Fewer posts and less advertising income |
| Open to other systems | Standards for credentials, connectors to hiring and HR systems | Easier for customers to leave |

### 11.3 Where to compete, where to integrate, where not to go

| Stance | Areas | Reason |
| --- | --- | --- |
| **Compete** | Evidence record and profile; candidate-owned assessment; verified early-career jobs and internships; simple hiring for small firms; placement tools for colleges | The pieces that create, carry and use proof. If another firm owns them, TalentSphere has no asset [R] |
| **Compete later, only on top of the record** | Course marketplace, mentoring, communities, network, events, corporate learning, freelance work | Each has strong incumbents. The record can make each one better, but it cannot start any of them [R] |
| **Integrate** | DigiLocker and academic credit systems (subject to approval), Open Badges and Verifiable Credentials, code repositories, outside course certificates, hiring systems, HR systems, calendars, video, payment provider, apprenticeship portals | They hold authority or habit that we cannot replace [R] |
| **Do not go** | Payroll and statutory HR; degrees in our own name; general question site; entertainment feed; résumé database sold by size; single talent score; securities; advertising to minors | Excluded in the [catalogue](FEATURE_CATALOG.md#deliberately-excluded), or against the principles, or without a right to win [R] |

### 11.4 Entry wedge

**Choice [R]:** final-year students, graduates and people with up to three years of experience in India, applying to start-ups and small businesses, first in software, data and digital roles, in English and Hindi. Institutions follow as the second customer.

| Option | Case for | Case against | Verdict |
| --- | --- | --- | --- |
| A. Proof-led early-career hiring with small employers | Tests the central hypothesis directly; small firms can decide in days; both sides lack a good signal; does not depend on college contracts | Two-sided cold start; low prices; strong rivals for student attention | **Chosen** |
| B. Placement software for colleges first | Colleges bring many students at once; recurring contracts | Slow yearly buying; an established vendor; the student record would belong to the college | Second step, R3 |
| C. Course marketplace first | Familiar product; early income per sale | Pricing power is falling; free public courses; proof without a hiring outcome is only another certificate | R2, as a supplier of proof |
| D. Assessment software for employers | Clear buyer and budget | Crowded; the result belongs to the employer, which is the opposite of the idea | R2, with results owned by the candidate |
| E. Professional network first | Large if it works | Direct contest with the strongest network effect in the market | R3, only as support |
| F. Freelance marketplace first | Income on each transaction | Payment and dispute risk before trust exists; global rivals | R5 |
| G. Credential infrastructure only | Low acquisition cost; standards exist | Issuers pay little; no demand side; national infrastructure is free | A capability, not the business |

**Why software, data and digital roles first.** [A] Work samples in these fields can be inspected and tested in a browser, small firms hire for them often, and the skill vocabulary is comparatively settled. The data model must not assume code: design, sales, finance and operations roles follow when the loop works.

### 11.5 Sequence

```mermaid
flowchart LR
  A["R1: prove the loop<br/>verified small employers and early-career people"] --> B["R2: make proof stronger<br/>tests, courses, credentials, first revenue"]
  B --> C["R3: widen supply<br/>institutions, mentors, communities"]
  C --> D["R4: larger buyers<br/>enterprise, agencies, connectors"]
  D --> E["R5: new work forms<br/>freelance, ventures, further countries"]
```

| Move on only when | Evidence needed |
| --- | --- |
| R1 to R2 at scale | Employers in the first cluster post again without being asked, and say in interviews that the evidence changed whom they met |
| R2 to R3 at scale | Assessed evidence changes interview rates compared with claimed skills, in a fair comparison |
| R3 to R4 at scale | Institutions renew after one full placement season |
| R4 to R5 at scale | Enterprise use does not lower the response and trust measures for individuals |

Exact measures are in the [BRD](BRD.md#14-success-measures).

### 11.6 Moats, and how weak they are at the start

| Possible moat | On day one | What could make it real | How a rival can copy it |
| --- | --- | --- | --- |
| Accumulated, consented evidence | None. No records exist | Years of proof that people would lose convenience by leaving, though never the data itself | An incumbent with many users can add checks quickly |
| Trust in evidence levels | None. The scale is only a rule we wrote | Consistent use, public definitions, fair revocation, employers who rely on it | Any firm can publish a scale; reputation takes longer |
| Links between issuers, people and employers | None | Issuers and institutions that confirm claims inside the product every season | Placement and badge vendors already have issuers |
| Outcome data | None | Verified outcomes by role and proof type, above the privacy floor | Large job sites have more data, though less of it is checked |
| Workflow habit of small employers | None | A pipeline that is good enough to be the only tool | Low. Hiring systems compete on exactly this |
| Conduct: no sale of personal data, no hidden ranking | Available at once, but unproven | Transparency reports, audits, a record of keeping to it | Costly for firms that earn from paid visibility |

**Plain assessment [O]:** at launch TalentSphere has no moat. Portability is a promise to the person and it lowers switching cost on purpose. The defence must come from being the place where proof is created, checked and accepted, not from holding data.

### 11.7 Likely moves by others and our response

| Possible move | Likelihood (judgement) | Early sign | Response |
| --- | --- | --- | --- |
| The upGrad group joins courses, Internshala and Unacademy into one learning-to-job path | High | Shared accounts or one certificate shown to Internshala employers | Stay neutral: accept proof from any course provider, including theirs. Win on checked evidence and candidate status |
| Unstop or Superset adds a record that students keep after college | Medium | "Lifetime profile" offers | Import with the student's consent; keep strength levels, dispute and employer use ahead |
| LinkedIn extends checks from identity and workplace to skills | Medium | Skill badges tied to outside issuers | Export in open standards so that our evidence can be shown there; keep focus on small Indian employers |
| Naukri sells checked shortlists for new graduates | High | DoSelect results shown in the résumé database | Compete on price clarity, response record and candidate ownership. Avoid a contest on volume |
| Incumbents make early-career posting free | High | Longer free offers | Posting is free within limits in the planned model. Charge for work saved, not for access |
| A large AI vendor lets employers screen applicants with a general assistant | High | Assistants that read any profile | Make evidence readable by machines with consent. Checked facts gain value when text is cheap to produce |
| Government systems add job matching | Medium | New services beside DigiLocker or academic credit | Connect. Position as the layer for work evidence |
| A rival claims our evidence is unreliable | Medium | Public cases of false proof | Publish definitions, error and revocation counts; correct in public |

## 12. Sources

The market scan and most cited sources below were seen as search-result summaries on **2026-12-25**. The exception is L100–L101: official SEC filings opened and checked on **2026-12-26** for the Coursera–Udemy combination. L = learning and early-career research, W = work and hiring research, G = regulation research. Numbers follow the research records, so some are missing where a source is not used here.

### Learning, assessment, early careers, guidance and events

- L1 https://www.classcentral.com/report/coursera-udemy-merger-complete/
- L3 https://support.udemy.com/hc/en-us/articles/229605008
- L4 https://business.udemy.com/team/
- L5 https://business-support.udemy.com/hc/articles/360060315253-Udemy-Business-LMS-And-LXP-Integration-Partners
- L7 https://www.coursera.org/courseraplus
- L8 https://www.sec.gov/Archives/edgar/data/1651562/000165156226000015/cour-20251231.htm
- L9 https://www.coursera.org/courseraplus/special/insite
- L10 https://www.stocktitan.net/sec-filings/COUR/10-k-coursera-inc-files-annual-report-969c44ac6bee.html
- L11 https://onlinecourseing.com/coursera-pricing/
- L12 https://materials.proxyvote.com/Approved/22266M/20260423/10K_635755.PDF
- L14 https://www.edx.org/verified-certificate
- L15 https://business.edx.org/business/edx-courses-plans
- L17 https://udacity.com/plans
- L18 https://newsroom.accenture.com/news/2026/udacity-part-of-accenture-launches-accredited-mba-to-train-the-next-generation-of-ai-product-leaders
- L19 https://skillscouter.com/udacity-nanodegree-review/
- L20 https://help.skillshare.com/hc/en-us/articles/46487542333837
- L21 https://www.skillshare.com/for-teams/pricing
- L22 https://makeheadway.com/blog/skillshare-cost/
- L23 https://www.khanacademy.org/schools/pricing
- L24 https://support.khanacademy.org/hc/da/articles/21990986024845
- L25 https://support.khanacademy.org/hc/da/community/posts/38569868648205-Bring-Khanmigo-to-Indian-Students
- L27 https://futurelearn.com/unlimited
- L29 https://www.careers360.com/exams/nptel
- L30 https://swayamplus.education.gov.in/
- L31 https://pib.gov.in/PressReleasePage.aspx?PRID=2009622
- L32 https://swayam.gov.in/about_university
- L33 https://news.careers360.com/swayam-nptel-portal-ugc-online-mooc-course-university-credit-transfer-coursera-udemy-few-takers-nta-naac-du-manav-rachna-higher-ed/amp
- L34 https://www.bootcampguide.com/institute/scaler
- L35 https://www.scaler.com/topics/is-scaler-academy-worth-it/
- L36 https://yourstory.com/2026/09/upgrad-unacademy-acquisition-usd-200-m-edtech
- L37 https://inc42.com/buzz/upgrads-gross-revenue-crosses-%e2%82%b92000-cr-in-fy26-loss-narrows-52-yoy-to-%e2%82%b9130-cr/
- L38 https://makerstack.co/reviews/hackerrank-review/
- L39 https://www.noon.ai/blog/articles/327-hackerrank-pricing-2026
- L40 https://www.capterra.com/p/143549/HackerRank/
- L41 https://prachub.com/resources/leetcode-pricing
- L42 https://www.hackerearth.com/blog/platforms-for-coding-challenges
- L43 https://leetcode.com/subscribe/
- L44 https://builtin.com/articles/leetcode-replacement
- L45 https://interviewcost.com/codesignal-cost
- L46 https://assessing.ai/blog/codesignal-pricing-cost
- L47 https://discuss.codechef.com/t/introducing-codechef-pro/102300
- L48 https://www.codechef.com/aboutus
- L49 https://exercism.org/maintaining
- L50 https://github.com/sponsors/exercism
- L51 https://users.rust-lang.org/t/exercism-desperately-needs-rust-mentors/27295?page=2
- L52 https://host0.ai/blog/stack-overflow-decline
- L53 https://stackoverflow.co/company/press/archive/indeed-partnership/
- L54 https://pricingsaas.com/companies/stackoverflow.internal/diffs/2026W48
- L55 https://blog.google/innovation-and-ai/technology/developers-tools/introducing-kaggle-community-hackathons/
- L56 https://www.kaggle.com/static/slides/meetkaggle.pdf
- L57 https://www.codility.com/pricing/
- L58 https://www.softwareadvice.com/hr/codility-profile/
- L59 https://internshala.com/hire-freshers/
- L60 https://internshala.com/products_services/
- L61 https://studojo.com/blog/internshala-internship-real-or-fake
- L62 https://pledgeasmile.com/guides/work-from-home-internship-for-students
- L63 https://www.pin.com/blog/handshake-pricing/
- L64 https://en.wikipedia.org/wiki/Handshake_(company)
- L65 https://support.joinhandshake.com/hc/en-us/articles/27605462770711-FAQs-Handshake-ATS-Integrations
- L66 https://joinhandshake.com/blog/career-centers/automation-tools-streamline-employer-and-job-approvals
- L67 https://joinhandshake.com/blog/hai/introducing-handshake-ai/
- L68 https://www.greenhouse.com/integrations/handshake
- L70 https://unstop.com/pro
- L71 https://unstop.com/employers/hiring-talent-platform
- L72 https://www.tribuneindia.com/news/business/unstop-launches-seven-ai-agents-to-automate-end-to-end-enterprise-hiring/
- L73 https://unstop.com/employers/ats-software
- L74 https://joinsuperset.com/university
- L75 https://help.joinsuperset.com/student-help-content/other/what-is-superset
- L76 https://www.msde.gov.in/static/uploads/2024/04/Guidelines-for-NAPS.pdf
- L77 https://nats.education.gov.in/establishment_register.php
- L78 https://web.umang.gov.in/landing/scheme/detail/national-apprenticeship-promotion-scheme_naps.html
- L79 https://www.apprenticeshipindia.gov.in/candidate-registration
- L80 https://gstmunshi.com/blog/national-apprenticeship-promotion-scheme-naps-employer-subsidy-guide
- L81 https://hrengage.ai/blog/hiring-apprentices-india-naps-stipend
- L82 https://adplist.org/find-a-mentor
- L83 https://adplist.org/guides/best-mentorship-platforms
- L84 https://adplist.org/blog/adplist-crossed-300-million-minutes-of-mentorship-sessions
- L85 https://topmate.io/fees
- L86 https://topmate.io/features/courses
- L87 https://topmate72420835211887570.freshdesk.com/support/solutions/articles/1070000111278-payouts
- L88 https://help.mentorcruise.com/articles/what-fees-does-mentorcruise-take/
- L89 https://mentorcruise.com/teams/
- L90 https://mentorcruise.com/blog/what-a-mentors-price-tells-you-and-what-it-doesnt/
- L91 https://luma.com/pricing
- L92 https://help.luma.com/p/luma-plus-overview
- L93 https://www.tickpick.com/blog/organizer/eventbrite-2026-fee-changes
- L94 https://www.simpletix.com/eventbrites-new-owner-just-cut-staff-what-it-means-for-event-organizers-in-2026/
- L95 https://yespress.io/devpost
- L96 https://g2.com/products/devpost-for-teams/pricing
- L97 https://sourceforge.net/software/product/Devpost/

- L100 https://www.sec.gov/Archives/edgar/data/1651562/000114036126020399/ef20072971_8k.htm
- L101 https://www.sec.gov/Archives/edgar/data/1651562/000165156226000072/cour-20260930.htm

### Networks, hiring, work, workforce and credentials

- W2 https://news.linkedin.com/2026/q4-earnings-and-business-highlights
- W3 https://news.linkedin.com/2026/Q3-Earnings-Highlights
- W4 https://premium.linkedin.com/careers/career
- W5 https://www.linkedin.com/help/linkedin/answer/a596833
- W6 https://premium.linkedin.com/small-business/company-page
- W7 https://evaboot.com/blog/linkedin-premium-cost
- W9 https://www.techradar.com/pro/linkedin-is-forcing-recruiters-and-executives-alike-to-verify-themselves
- W10 https://circle.so/llms-full.txt
- W11 https://voxbooster.com/blog/discord-server-subscription-monetization-statistics-2026
- W12 https://support.substack.com/hc/en-us/articles/360037607131-How-much-does-Substack-cost
- W13 https://substack.com/pricing
- W14 https://www.g2.com/products/stack-overflow-for-teams/pricing
- W15 https://devclass.com/ai-ml/2026/01/05/dramatic-drop-in-stack-overflow-questions-as-devs-look-elsewhere-for-help/4079575
- W16 https://s203.q4cdn.com/380862485/files/doc_financials/2026/q1/Q1-26-Shareholder-Letter.pdf
- W19 https://careers.teamblind.com/ac9068f1-ce4c-4124-ba5a-552ee879c3d6
- W20 https://us.teamblind.com/faq
- W21 https://www.teamblind.com/blog/linkedin-verification-on-blind-how-former-employees-can-stay-in-the-conversation/
- W22 https://en.wikipedia.org/wiki/Blind_(app)
- W23 https://www.fishbowlapp.com/post/has-anyone-recently-been-forced-to-re-validate-their-work-emails-to-access-their-company-bowl-trying-to-determine-if-this-ou9n-5
- W24 https://www.businesswire.com/news/home/20260513597912/en
- W25 https://yourstory.com/2026/05/info-edges-investment-bets-power-profit-surge-core-recruitment-business-holds-firm
- W26 https://www.infoedge.in/pdfs/financial_pdfs/f_Earnings/investor-concall-transcript-14aug26.pdf
- W27 https://compoundingai.in/market-news/naukri-q2-fy27-earnings-call
- W28 https://internshala.com/blog/naukri-job-posting-price/
- W29 https://www.investywise.com/info-edge-india-q3-fy2026-earnings-call-transcript/
- W30 https://in.indeed.com/hire/resources/howtohub/how-pricing-works-on-indeed
- W31 https://www.reworked.co/employee-experience/glassdoor-folds-into-indeed/
- W32 https://www.businesstoday.in/jobs/story/more-than-9-in-10-job-seekers-encounter-fake-job-offers-542006-2026-07-09
- W33 https://www.bloomberg.com/news/articles/2025-07-10/indeed-glassdoor-to-cut-1-300-jobs-in-ai-focused-consolidation
- W34 https://news.linkedin.com/2026/hiring-assistant-2
- W35 https://tcommunity.linkedin.com/product-updates/2026-linkedin-hiring-release-2275
- W36 https://www.linkedin.com/help/recruiter/answer/a1673989
- W37 https://wellfound.com/recruit/pricing
- W39 https://www.greenhouse.com/pricing
- W40 https://support.greenhouse.io/hc/en-us/articles/55680227164059-Voice-AI-ATS-integrations-overview
- W41 https://support.greenhouse.io/hc/en-us/articles/53681385010331-Release-Notes-July-2026
- W42 https://pin.com/blog/lever-pricing
- W43 https://www.pin.com/blog/ashby-pricing/
- W44 https://www.zoho.com/recruit/corporate-plan-comparison.html
- W45 https://help.zoho.com/portal/en/kb/recruit/zoho-recruit-fundamentals/zoho-recruit-editions/articles/staffing-edition-plans
- W46 https://www.zoho.com/recruit/pricing.html?zredirect=f
- W47 https://yourstory.com/2026/02/ronnie-screwvala-highlights-very-big-fit-upgrad-buys-internshala
- W48 https://www.angelone.in/news/market-updates/upgrad-acquires-90-stake-in-internshala-to-expand-career-ecosystem
- W49 https://yourstory.com/2025/12/unstopai-is-building-indias-largest-early-talent-hiring-engine
- W50 https://inc42.com/?p=489043
- W51 https://www.peoplematters.in/news/talent-management/82percent-indian-professionals-now-check-if-jobs-are-scams-before-applying-linkedin-49585
- W52 https://www.hr-brew.com/stories/2026/01/29/ai-powered-hiring-platform-eightfold-ai-faces-lawsuit-over-hiring-data-used-to-rate-candidates
- W53 https://claimmoney.com/lawsuits/eightfold-ai-hiring-reports-lawsuit/
- W54 https://docs.github.com/en/billing/concepts/third-party-payments/github-sponsors
- W55 https://github.com/education/students
- W56 https://github.com/github-education-resources/Student-Developer-Pack-Current-Partners-FAQ/blob/main/SDP-changelog.md
- W57 https://www.upwork.com/pricing/freelancer
- W58 https://www.upwork.com/pricing/client
- W59 https://www.upwork.com/resources/is-upwork-free
- W60 https://help.fiverr.com/hc/en-us/articles/360011454477-FAQs-for-buyers
- W61 https://www.lilachbullock.com/how-much-does-fiverr-take-fees-and-payouts/
- W62 https://contra.com/commission-free
- W63 https://toolradar.com/tools/contra/pricing
- W64 https://www.toptal.com/how
- W65 https://www.toptal.com/extended
- W66 https://help.behance.net/hc/en-us/articles/23737132043163-Guide-0-Platform-Fees-with-Behance-Pro
- W68 https://help.dribbble.com/en/articles/11062025-dribbble-pricing-and-payment-terms
- W69 https://www.jobbers.io/?p=172380
- W70 https://www.businesswire.com/news/home/20260303589713/en
- W71 https://trainingindustry.com/press-release/artificial-intelligence/degreed-introduces-new-solutions-for-accelerating-ai-fluency-and-leadership-transformation-at-lens-2026/
- W72 https://itbrief.news/story/degreed-unveils-ai-tools-to-close-human-readiness-gap
- W73 https://www.cornerstoneondemand.com/company/news-room/press-releases/cornerstone-accelerates-jobs-skills-transformation-skyhive-acquisition/
- W74 https://www.workday.com/en-us/products/human-resource-management/skills-cloud.html
- W75 https://en-gb.newsroom.workday.com/Workday-Talent-Marketplace-Delivers-Skills-based-Talent-Matching-to-Drive-Greater-Agility
- W76 https://newsroom.workday.com/2025-10-01-Workday-Completes-Acquisition-of-Paradox
- W77 https://doc.workday.com/admin-guide/en-us/human-capital-management/talent/career-hub/req1582045401905.html
- W78 https://www.workday.com/en-us/customer-stories/a-h/ferring-builds-company-culture-create-life-changing-medicines.html
- W79 https://techintelpro.com/news/gloat-becomes-synq-launches-ai-native-hcm-for-agentic-era
- W80 https://www.peoplematters.in/news/ai-and-emerging-tech/synq-emerges-as-gloats-new-identity-with-ai-agents-set-to-take-on-hr-work-53436
- W81 https://culturro.com/hr-software/skills-intelligence/gloat/
- W82 https://en.wikipedia.org/wiki/Darwinbox
- W83 https://www.business-standard.com/content/press-releases-ani/darwinbox-launches-cortex-its-new-ai-native-hcm-platform-126080500029_1.html
- W85 https://docs.keka.com/faq/about-keka/product-overview/
- W86 https://go.keka.com/hrms-software-india
- W87 https://certifier.io/blog/credly-pricing-is-credly-worth-it
- W88 https://www.techloy.com/top-7-softwares-to-issue-and-manage-digital-badges-in-2026.md
- W89 https://www.capterra.com/p/170975/Accredible/
- W90 https://digilocker.gov.in/resource/requester-APIs.html
- W91 https://cdn.apisetu.gov.in/portal/assets/Requester-MeriPehchaan-APISpecificationv2.4.pdf
- W92 https://www.meity.gov.in/static/uploads/2024/12/720e32c4b018041b4e361e8fa632f869.pdf
- W93 https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/jul/doc202675912501.pdf
- W94 https://www.collegesimplified.in/blogs/academic-bank-of-credits-and-apaar-id-guide-2026
- W96 https://standards.1edtech.org/open-badges/specifications/standards/v3p0
- W97 https://www.1edtech.org/standards/roadmap
- W98 https://www.1edtech.org/clr/faq
- W99 https://standards.1edtech.org/open-badges/specifications/standards/ob-trustedcredential/v1p0

### Regulation

- G62 https://ai-act-service-desk.ec.europa.eu/en/ai-act/annex-3

## 13. Market validation snapshot (desk research)

Merged from `COMPETITIVE_AND_MARKET_VALIDATION.md` on 2026-12-29; the status lines below apply to this section only.

**Document ID:** DOC-MARKET-002  
**Status:** DESK-RESEARCH SNAPSHOT — not a full market study  
**Research date:** 2026-12-26  
**Owner:** Product Strategy  
**Detailed evidence:** [Research and Evidence](../../specs/002-greenfield-ecosystem-blueprint/research.md)

### 13.1 Market framing

TalentSphere intersects several mature markets. It has no single one-to-one competitor. The competitive set changes by user job-to-be-done: learning discovery, skill development, credentials, assessment, early-career engagement, recruiting, workforce skills, professional identity, and freelance services.

The strategic mistake would be to interpret ecosystem breadth as a requirement to reproduce every competitor's product. The strategic bet is narrower: the person-controlled evidence layer and the workflows connecting capability development to opportunity.

### 13.2 Competitive and adjacent landscape

| Competitor / category | Official page observation | Capability to adopt | What TalentSphere must improve or differentiate | Proposed stance |
|---|---|---|---|---|
| Coursera — learning content and enterprise skills | Enterprise plans describe content catalogues, credentials, assessments, pathways, analytics and integrations | Structured learning, recognized partners, admin reports and interoperability | Portable evidence that is independent of any single course catalogue; show limitations of completion credentials | INTEGRATE / compete selectively |
| Udemy Business — learning marketplace and corporate development | Analytics page describes activity, skill insights and assessment-based proficiency reporting | Distinguish learning activity from assessed proficiency; make pathways useful | Better link learning to attributable work, portfolio and hiring workflows | INTEGRATE / differentiate |
| Degreed — enterprise learning and skills | FAQ describes learning, skills intelligence, AI coaching and work with an LMS | Skill context, learning orchestration, pathways, assessment and workflow integration | Person-controlled proof that survives employer changes; employer capability data remains scoped | COMPETE selectively / integrate with LMS |
| Docebo — enterprise LMS/workforce readiness | Product page describes learning management, content, roleplay, skills, analytics and integrations | Administration, compliance and multi-audience learning concepts | Do not rebuild broad LMS administration before validating the evidence loop | INTEGRATE / defer replacement |
| Handshake — early-career talent | Employer page describes sourcing, automation, employer branding and hiring measurement | Early-career employer workflows, campus relationships and campaign measurement | Source-labelled evidence, transparent candidate data sharing and local, focused outcomes | DIRECT/ADJACENT competitor |
| Forage — virtual work simulations | About page describes employer-built job simulations, learner practice and recruiting/brand use | Role previews and practical work sample pathways | Durable, portable evidence and integration into a broader learning/career history | PARTNER / compete selectively |
| Unstop — Indian student/fresher ecosystem | About and job-board pages describe jobs, internships, courses, competitions, mentorship and hiring workflow | Student engagement, competitions, early-career channels and employer workflow | Evidence provenance, candidate controls, quality and transparent outcome claims | DIRECT/ADJACENT competitor |
| Naukri — Indian recruitment marketplace | Enterprise page describes job posts, candidate database, sourcing, employer branding and talent tools | Employer acquisition and sourcing workflow understanding | Candidate-controlled evidence and fair transparent decisions; avoid copying database monetization | DIRECT/ADJACENT competitor |
| Apna — Indian hiring | Employer page describes hiring across job types, paid packages, profile reach and AI calling/interviews | Mobile-first hiring, SMB onboarding and recruiter workflow | Explicit candidate consent, human accountability, job quality and non-invasive assessments | DIRECT/ADJACENT competitor |
| LinkedIn Recruiter — professional graph and recruiter tools | Help page describes network search, filters and collaboration workflows | Professional identity and recruiter collaboration patterns | Evidence claims with provenance, portability and granular sharing controls | DIRECT/ADJACENT competitor |
| Workday Skills Cloud — HCM and skills intelligence | Product page describes skills population, verification, dashboards, job architecture and talent lifecycle integration | Workforce taxonomy and internal mobility integration | Portable individual-owned proof across employers and external opportunities | ENTERPRISE ADJACENT / integrate |
| CodeSignal — technical skills assessments | Product pages describe job-relevant assessments, IDE tasks, structured scoring and ATS integrations | Role-aligned practical assessments and assessment integrations | More inclusive multimodal evidence and skill context beyond technical hiring | COMPETE/INTEGRATE |
| HackerRank — developer hiring and assessment | Product page describes realistic code repositories, AI-assisted development assessment, interviews and integrity controls | Realistic work environments and consistent assessment criteria | Explainability, accessibility, assessment portability and non-technical roles | COMPETE/INTEGRATE |
| Moodle Workplace — enterprise LMS | Support page describes corporate learning and partner-delivered licensing | LMS integration and partner implementation model | Avoid replacing an LMS where orchestration and evidence are sufficient | INTEGRATE |
| W3C / 1EdTech standards | VC Data Model 2.0 and Open Badges 3.0 define portable credential concepts and conformance | Standards-aware exchange, issuer/holder/verifier separation | Carefully define issuer scope, revocation, status, privacy and limits of recognition | ADOPT standards where fit |

Official source links:
- [Coursera for Business](https://www.coursera.org/business/compare-plans)
- [Udemy Business analytics](https://business.udemy.com/analytics/)
- [Degreed platform FAQ](https://degreed.com/experience/our-faqs/)
- [Docebo learning platform](https://www.docebo.com/products/learning/)
- [Handshake employers](https://joinhandshake.com/employers/)
- [Forage about](https://www.theforage.com/about)
- [Unstop about](https://unstop.com/about/amp) and [Unstop job board](https://unstop.com/job-board)
- [Naukri Enterprise](https://enterprise.naukri.com/recruit/login)
- [Apna Employer](https://employer.apna.co/)
- [LinkedIn Recruiter](https://www.linkedin.com/help/linkedin/answer/a404640)
- [Workday Skills Cloud](https://www.workday.com/en-in/products/human-resource-management/skills-cloud.html)
- [CodeSignal technical hiring](https://codesignal.com/technical-hiring/)
- [HackerRank developer skills platform](https://www.hackerrank.com/products/developer-skills-platform/)
- [Moodle Workplace distinction](https://support.moodle.com/support/solutions/articles/80001074804-difference-between-moodle-workplace-and-moodle-lms)
- [W3C Verifiable Credentials Data Model 2.0](https://www.w3.org/TR/vc-data-model/)
- [Open Badges 3.0 Conformance Guide](https://www.imsglobal.org/spec/ob/v3p0/cert/)

### 13.3 Competitive decisions

#### Adopt
- Evidence provenance and structured skill taxonomies.
- Practical work samples and job-relevant assessment where validity is demonstrated.
- Cohort and learning pathways.
- Employer and institution integrations.
- Transparent analytics that distinguish activity from outcomes.
- Portable credentials and standards-aware exchange.

#### Improve
- Candidate status transparency and control over evidence sharing.
- Explanations for skill mappings, recommendation and fit signals.
- Accessibility, low-bandwidth and multilingual learner support.
- Correction, expiry, revocation and dispute for evidence and credentials.
- Cross-organization career continuity and employee-owned evidence.

#### Differentiate
- Person-controlled evidence ledger, not just a skills list.
- A single inspectable proof trail from learning to practice to opportunity.
- Employer workflow with human accountability and candidate-visible process.
- One consistent consent/context model across consumer and organization surfaces.
- No monetization of private data or purchased credibility.

#### Integrate
- Enterprise LMS/LXP, HRIS/HCM, ATS, SIS, CRM, payroll and finance systems.
- Credential standards and external issuers.
- Identity, payments, communications, video, calendars and assessment environments.
- Specialized content providers and AI model services.

#### Defer
- Mass content marketplace, broad social network, enterprise suite replacement, general freelance marketplace and high-cost platform-owned infrastructure until a validated business case exists.

#### Reject
- Pay-to-apply, pay-to-verify, hidden hiring decisions, opaque universal ranking, sale of personal evidence and fabricated employment guarantees.

### 13.4 Market and competitor risks

- Competitors may move into adjacent parts of the same loop; the evidence-led differentiation can be copied unless trusted issuer relationships, employer workflows, distribution and data portability are achieved.
- Established platforms have distribution advantages and switching costs. A new entrant cannot assume users will maintain another profile or repeat their data entry.
- Course completion and assessments may not predict job performance; validity must be role-specific and re-evaluated.
- Public competitor feature pages describe positioning, not actual adoption, customer satisfaction, accuracy or commercial performance.
- Regional competitor strengths and market access need country-specific research; a global page does not validate an India launch.
- Competitor metrics and vendor outcome claims must not be repeated in advertising or investor material without independent validation and careful context.

### 13.5 Research still required

1. Hands-on comparative tasks using representative learner, recruiter and admin workflows.
2. Interviews with users who already use two or more competing services.
3. Price/package research for employer and institution buyers in the selected segment.
4. Competitive alternatives matrix by role, geography, company size and workflow.
5. Distribution and acquisition-cost analysis.
6. Partner and integration feasibility research.
7. Longitudinal evidence of whether proof changes hiring or career outcomes.
8. Independent validation of assessment reliability, fairness and accessibility.
9. Cost and time to produce and verify an evidence bundle repeatedly.
10. Which entry segment and role, location and employer cluster gives enough supply and demand.
11. Which learning and assessment mechanisms give credible proof without excluding people with less time, equipment or bandwidth.
12. Which data-processing, recruitment, education, payment and platform rules apply at each release.

### 13.6 Confidence statement

**Confidence: Medium for the broad competitive categories; low-to-medium for comparative product quality and commercial conclusions.** The scan uses current official product pages but does not use products, interview customers, measure market shares or independently verify vendor outcome claims.

### 13.7 Rules for new external claims

Every external claim added to the [BRD](BRD.md) or this document carries:

- a primary source where one exists, with its owner and publication or effective date;
- the date it was retrieved and checked;
- the exact population, geography, period and unit;
- the method and calculation for any derived market or money figure;
- confidence, limitations and any contrary evidence;
- a named owner who rechecks it.

Vendor marketing, search snippets, secondary summaries and community posts may be leads, never the
only evidence for a business, legal or security claim that matters.

## 14. Platform profiles

Fourteen platforms, each on the same twelve points. Researched on 30 December 2026.

**Limits.** No source page could be opened. Every `[F]` and `[F*]` mark here rests on a search-result summary, so check the page before repeating a claim outside this repository. Top navigation marked `[A]` is unconfirmed. Complaints are small, self-selected samples and are allegations, not findings. "Not found" means not seen in search, not proven absent. Marks follow [section 1](#how-statements-are-marked); the source numbers begin with `P` and are listed at the end of this section.

**Across the fourteen** `[O]`**:** none that was checked keeps learning, tested skill and hiring outcomes in one record. Repeated complaints are silence after applying, stale or fake listings, billing after trials and weak ways to contest a decision.

### 14.1 LinkedIn

| Point | Finding |
|---|---|
| Core proposition | A professional network that connects professionals to make them more productive and successful. [F P100] |
| Audiences | Members (the company states over 1 billion, 200+ countries). [F P100] Recruiters, marketers and sellers are the paying groups. [F P102] |
| Major features | Profiles, verification, jobs, Recruiter with an AI Hiring Assistant, Premium, Learning. [F P103, P104, P105] |
| Main user journey | Build profile, connect, find a job, apply; recruiter sources, screens and contacts. [O] Hiring Assistant automates sourcing, screening and outreach. [F P105] |
| Information architecture | Home, My Network, Jobs, Messaging, Notifications, Me, For Business, Learning. [A] |
| Strengths | Scale and identity: more than 115 million members verified. [F P104] Integrated hiring AI; agentic hiring products passed a $450M annual run rate. [F P106] |
| Weaknesses | Job verification badges confirm limited facts and were described as a pilot (the page looks old). [F P103] Older Skill Assessments are no longer available. [F P107] |
| Reported user frustrations | 62% of professionals report seeing a suspected fraudulent job (LinkedIn's own survey, via Help Net Security). [F* P108] Some users report restrictions without explanation or useful appeal (WSB-TV; Sikayetvar posters). [F* P109, P110] |
| Business model | Talent Solutions, Marketing Solutions, Premium and Sales Solutions, reported as one revenue line. [F P102] FY26 revenue $19.8B, up 12%. [F P101] |
| Trust and safety | Says 98.7% of detected spam and scams is removed by automated defences before members see it. [F P111] Identity and workplace verification. [F P104] |
| Missing capabilities | No current first-party skill test found; skills are linked to credentials, jobs, projects or education. [F P107] Assessed, expiring skill evidence tied to hiring outcomes: not found. [O] |
| Opportunity | Show employers evidence-backed skills with method and date, not self-tags, and give applicants a status and reason. [O] |

### 14.2 Naukri.com

| Point | Finding |
|---|---|
| Core proposition | Indian job portal where seekers search and apply free and recruiters pay for reach and candidates. [F P112, P113] |
| Audiences | Job seekers and recruiters in India [F P113]; Gulf (NaukriGulf) and niche boards iimjobs and Hirist sit in the same group. [F P114] |
| Major features | Search and filters, alerts, application status, recruiter-view insights, resume database (Resdex), paid Naukri 360. [F P113, P115, P116] AmbitionBox supplies company reviews and salaries. [F P112] |
| Main user journey | Create profile, search, apply, track status, check who viewed the profile. [F P113] Recruiters post jobs or search Resdex. [F P115] |
| Information architecture | Jobs, Companies, Services, plus recruiter login and employer area. [A] |
| Strengths | Large profitable recruitment business: FY26 standalone recruitment revenue Rs 2,256 crore (+14%), 57% operating margin. [F P114] |
| Weaknesses | Paid seeker products reach only about 2.6-2.7% of monthly active users. [F P117] Revenue depends on hiring cycles, especially tech. [O] |
| Reported user frustrations | Paid FastForward buyers report refund trouble and promised calls not arriving (ConsumerComplaints.in, Voxya posters). [F* P118, P119] Trustpilot reviewers report scam calls after paying and suspect data sharing (unproven). [F* P120] |
| Business model | Recruiter subscriptions, job postings and database access; seeker services billed Rs 176 crore in FY26 (+19%). [F P114, P115] |
| Trust and safety | KYC needed to activate new recruiter subscriptions; OTP login (FAQ may be dated). [F P121] Warns that genuine recruiters do not charge for interviews or offers. [F P113] |
| Missing capabilities | Integrated learning and employer-trusted skill proof: not found in our searches (DoSelect is in the group, integration not confirmed). [O] |
| Opportunity | Verified skills that replace paid visibility boosts, with a clear rule that payment never changes ranking by fit. [O] |

### 14.3 Indeed

| Point | Finding |
|---|---|
| Core proposition | A very large job search and hiring marketplace; calls itself the top job site by Comscore visits (March 2026). [F P122] |
| Audiences | Job seekers and employers; states 665M job seeker profiles, 3.5M+ employers, 60+ countries. [F P122] |
| Major features | Search, resumes, company reviews, salaries, sponsored jobs, resume search, Career Scout and Talent Scout AI agents. [F P123, P124, P125] |
| Main user journey | Search, check company and pay, apply; Career Scout helps explore, tailor resumes and practise interviews. [F P124, P125] |
| Information architecture | Home, Company reviews, Salary guide, Messages, Profile, Employers/Post Job. [A] |
| Strengths | Reach, and free posting (up to three jobs a month, 30 days each) lowers the employer entry barrier. [F P123] |
| Weaknesses | Free posts sink as newer jobs appear; no fixed public price list. [F P123] No seeker skill verification found. [O] |
| Reported user frustrations | ConsumerAffairs and Trustpilot reviewers (2026) report ghost listings, no replies, and employers report high charges with poor applicants. [F* P126, P127] |
| Business model | Pay-per-click or per-started-application sponsorship, Premium tiers, resume search subscriptions. [F P123] |
| Trust and safety | Automated and human review and job reporting [F P128]; says it does not allow ghost jobs. [F P129] |
| Missing capabilities | Learning paths and tested skills tied to applications: not found. [O] Company-page Interviews tab was slated for removal on 10 Aug 2026. [F P130] |
| Opportunity | Require employer response and pay, and let tested skills cut through application volume. [O] |

Context: Recruit Holdings announced about 1,300 layoffs across Indeed and Glassdoor in July 2025. [F* P131]


### 14.4 Wellfound

| Point | Finding |
|---|---|
| Core proposition | Startup-focused jobs and recruiting marketplace, formerly AngelList Talent. [F P132] |
| Audiences | Startup and tech candidates; states 27,000+ hiring companies and 10M+ opted-in candidates. [F P132] |
| Major features | Free profile and one-click apply, salary/equity filters, Reach (AI sourcing), Autopilot (managed recruiting). [F P133] |
| Main user journey | Build profile, set pay/remote/role expectations, apply or be discovered. [F P133, P134] |
| Information architecture | For Job Seekers (jobs, remote, featured) and For Recruiters (Reach, Autopilot); exact menu not confirmed. [A] |
| Strengths | Pay and equity shown early [F P133]; job posting is free for employers. [F* P135] |
| Weaknesses | Its own blog sample: 62% of 10,224 company-posted listings had salary, so transparency is partial. [F P136] Narrow startup niche. [O] |
| Reported user frustrations | Reviewers report no response, and listings that vanish or look inactive (SourceForge, Capterra, Trustpilot, FlashFire blog). [F* P137, P138, P139] Samples are small; Trustpilot TrustScore 4.2 from 141 reviews. [F* P138] |
| Business model | Free jobs; Reach about $135 per seat per month; Autopilot $500 per role per month plus 10% on hire (Yespress; other listings show $250/user). [F* P135, P140] |
| Trust and safety | Says on Trustpilot it takes precautions against fake listings. [F P138] A public trust and safety policy: not found. [O] |
| Missing capabilities | Learning and skill verification: not found. [O] |
| Opportunity | Give startups short, job-specific verified work samples and give every applicant a visible outcome. [O] |

### 14.5 Glassdoor

| Point | Finding |
|---|---|
| Core proposition | Anonymous employee insight on companies, pay and interviews, plus jobs. [F P141] |
| Audiences | Job seekers, employees, employers. [F P141, P142] |
| Major features | Reviews, salaries, interviews, jobs, Community and company Bowls, employer branding. [F P141, P142, P143] |
| Main user journey | Research company, contribute to unlock full access for 12 months, apply or discuss; jobs and Community need no contribution. [F P141] |
| Information architecture | Community, Jobs, Companies, Salaries, For Employers. [A] |
| Strengths | Give-to-get supplies content [F P141]; two-step moderation (automated, sometimes human) and no paid reviews. [F P144] |
| Weaknesses | Now merged into Indeed, under Indeed terms and account login (one press report; date 1 July 2026). [F* P145] Self-reported data is hard to verify. [O] |
| Reported user frustrations | Users said real names were added to profiles without consent (TechCrunch); Blind posters allege negative posts disappear (unverified). [F* P146, P147] |
| Business model | Employer branding and job advertising sold with Indeed. [F P143] Revenue split: not found. |
| Trust and safety | One review per employer per year per type, recency limits, no identifying details [F P144]; courts have ordered some reviewer identities disclosed (Zuru case). [F* P148] |
| Missing capabilities | Verified employment behind each review and any link to learning or skills: not confirmed. [O] |
| Opportunity | Verify employment privately and publish only aggregates with minimum group sizes, so trust does not cost anonymity. [O] |

### 14.6 Internshala

| Point | Finding |
|---|---|
| Core proposition | India-focused platform for internships, entry-level jobs and paid online training [F P200][F P201]. |
| Audiences | Students, freshers and early-career people, employers, and colleges [F P201][F P202][F P206]. |
| Major features | Internship and job listings with search alerts, certification courses, placement-guarantee courses, employer screening questions, bulk college registration [F P201][F P206][F* P207]. |
| Main user journey | Register, search, apply free; optionally buy a course, including ones with conditional job or refund promises [F P201][F P203]. Refund conditions include on-time completion and at least 10 relevant applications a week [F P203]. |
| Information architecture | Internships, Jobs (by location, category, company), Certification Courses, Placement Courses [F P201]. |
| Strengths | Free applications and large India early-career supply (company claims 120K+ opportunities and courses) [F P201]. Says it authenticates employers and reviews postings [F P204]. |
| Weaknesses | Heavy reliance on training revenue (about 65% in 2022) creates a seller/marketplace tension [F* P209][O]. FY25 revenue about ₹44.1 crore with a reported loss [F* P210]. |
| Reported user frustrations | Trustpilot reviewers report refused refunds on placement-guarantee courses [F* P211]. Consumer Complaints users report fake offers with no action taken; all unverified [F* P212]. |
| Business model | Paid employer listings (one free a month; reported about ₹5,000 per listing) and paid trainings [F P205][F* P209]. upGrad bought a 90% stake by stock swap in 2026 [F* P210]. |
| Trust and safety | Employer verification and posting review; asks candidates to report any request for deposit or fee [F P204]. |
| Missing capabilities | Portable, independently verified skill evidence and a college placement-cell product were not found in search [O]. |
| Opportunity | Attach verified skill evidence to applications and keep course sales from affecting fit or visibility [O]. |

### 14.7 Handshake

| Point | Finding |
|---|---|
| Core proposition | Career network linking students and alumni, universities and employers, now also selling expert AI-training work (Handshake AI) [F P215][F* P221]. |
| Audiences | Students, alumni, career centres, employers, and paid AI "fellows" [F P215][F P214]. A company release reportedly claims 30M+ job seekers, 1M+ employers, 1,600 institutions [F* P220]. |
| Major features | Job search, events and career fairs, feed, messaging, advisor appointments, employer validation [F* P216][F P217]. |
| Main user journey | Sign in through a school-linked account, browse Explore and Jobs, apply, attend events, message employers [F* P216][A]. |
| Information architecture | Explore, Feed, Jobs, Events, Inbox, Career Center; labels vary by school [F* P216]. |
| Strengths | University distribution and institution-level control over employers [F* P216][O]. Manual validation of new employers with Persona identity checks [F P217][F P218]. |
| Weaknesses | Student value depends on employers responding [O]. The AI-work line adds contractor pay and policy risk to the brand [F* P221][O]. |
| Reported user frustrations | Student columnists report silence or form rejections [F* P222][F* P223]. Trustpilot reviewers report hard-to-cancel employer subscriptions and slow action on fraud [F* P224]; Business Insider (syndicated) reported contractors claiming about $64,000 unpaid [F* P221]. |
| Business model | Employer paid tiers (top tier "contact for pricing") and institution contracts, plus AI data labelling, which trackers describe as the main growth driver [F* P225][F* P226]. Fellows are 1099 contractors at a stated $30 to $125 an hour [F P214]. |
| Trust and safety | Persona verification, manual Trust and Safety review, ongoing monitoring, scam guidance and reporting; the older Trust Score was removed as unreliable [F P217][F P218][F P219]. |
| Missing capabilities | No integrated skill assessment or evidence layer and no published employer response duty found [O]. |
| Opportunity | Keep the campus channel, but add explained fit, verified evidence and a required answer to every applicant [O]. |

### 14.8 HackerRank

| Point | Finding |
|---|---|
| Core proposition | Coding and skills assessment for tech hiring and upskilling, with a free developer side [F P230][F P233]. |
| Audiences | Recruiters and engineering teams, developers and students, internal L&D [F P230][F P233]. |
| Major features | Screen, Interview, Engage, SkillUp, Chakra (AI pre-screen interviews); free skill certifications [F P230][F P233]. |
| Main user journey | Developer: practise, certify, apply. Candidate: get an employer test link, take a proctored test, wait for the employer [F P233][F P232][A]. |
| Information architecture | Business products as above [F P230]; developer areas such as Prepare, Certify, Compete and Jobs [A]. |
| Strengths | Broad product line and known developer brand [F P230][O]. Free certificates that are highlighted to employers on HackerRank Jobs [F P233]. |
| Weaknesses | Certificates are single-skill short tests [F P233]; weak proof of job performance [O]. |
| Reported user frustrations | Blind users report auto-rejection or ghosting, including after passing visible test cases [F* P235][F* P236]. No Reddit or independent press evidence found. |
| Business model | Employer subscriptions: Starter $199/month or $1,990/year; Pro $449/month or $4,490/year; extra attempts $20 (from HackerRank's blog, not the live pricing page) [F P234]. |
| Trust and safety | Secure Mode (full screen, copy/paste block, tab alerts), Proctor Mode (webcam analysis), AI plagiarism detection [F P231][F P232]. The claimed 93% accuracy is the vendor's own and unverified [F P237]. |
| Missing capabilities | No published false-positive rate, candidate appeal route or recording retention period found [O]. |
| Opportunity | Candidate-owned results, visible reasons, appeal of integrity flags, and a link to learning on failed skills [O]. |

### 14.9 CodeSignal

| Point | Finding |
|---|---|
| Core proposition | "Skills intelligence" platform for assessing, interviewing and training, increasingly AI-driven [F P240]. |
| Audiences | Hiring teams, AI companies, higher education, organisations upskilling staff, individual learners [F P240][F P241]. |
| Major features | Assessments, AI Interviewer and phone screens, Live Tech Interviews, Learn with Cosmo tutor, AI-assisted coding tests [F P240][F P242]. |
| Main user journey | Candidate takes a proctored assessment; an eligible verified score may be shared, with retakes limited by cooldowns [F* P245]. Learners use course paths with AI feedback [F P240]. |
| Information architecture | Exact menu not found; product groups are Assessments, Interviews, Learn, Skills and Work Intelligence [F P240]. |
| Strengths | Assessments described as expert-written and validated by I-O psychologists (company claim) [F P240]. Learning and assessment under one vendor [O]. |
| Weaknesses | Employer-controlled invitations and cooldowns limit candidate agency [F* P245][O]. Proctored tests need a laptop or desktop [F* P244]. |
| Reported user frustrations | Blind users report long or account-wide cooldowns [F* P246]. Trustpilot and AWS Marketplace reviewers report technical faults and dislike of the format; some reviews are positive [F* P247][F* P248]. |
| Business model | Build $79/month annual ($99 monthly); Grow $479/month annual with 420 credits ($599 monthly); $20 per extra credit; Enterprise custom [F P241]. Learn Cosmo+ $24.99/month [F* P244]. |
| Trust and safety | AI proctoring, ID verification, Suspicion Score for human review; company says proctoring does not change the score [F P241][F P243]. |
| Missing capabilities | No job marketplace found, and no candidate-facing appeal process found [O]. |
| Opportunity | Connect a reusable, candidate-consented score to real openings and to targeted learning [O]. |

### 14.10 LeetCode

| Point | Finding |
|---|---|
| Core proposition | Coding-interview practice with problems, contests and community [F P250]. |
| Audiences | Job-seeking developers and students; some employer services (contest sponsorship, online assessments) [F P250][F* P255]. |
| Major features | Problems, study plans (LeetCode 75, Top Interview 150), weekly and biweekly contests, Discuss, mock assessments, AI helper Ask Leet [F P250][F P251][F* P256]. |
| Main user journey | Pick a study plan or problem, submit, join contests, buy Premium for company-tagged questions before interviews [F P250][F P251][F P252]. |
| Information architecture | Problems, Contest, Discuss, Interview, Online Interview Assessment, Store, Premium, Library, Explore, Study Plan (labels change over time) [F P251]. |
| Strengths | Large free practice habit and community [F P250][O]. Low-friction Premium upsell tied to interview timing [O]. |
| Weaknesses | Practice activity is not verified job skill [O]. AI tools make its question style easier to game [F* P257]. |
| Reported user frustrations | Forum users allege contest cheating [F* P258]. BBB reviewers report unexpected auto-renewal charges and Trustpilot reviewers slow or absent support; some report refunds [F* P259][F* P260]. |
| Business model | Freemium Premium; search shows $39/month and $299/year on the subscribe page but a $159 annual price in a promo post, so current price is unconfirmed [F P252][F P253]. Refunds generally not granted, case by case [F P254]. |
| Trust and safety | Plagiarism detection with manual review, bans without warning, user reporting of violations [F P261]. |
| Missing capabilities | No identity-verified, employer-grade credential for individuals or connected hiring pipeline found [O]. |
| Opportunity | Treat practice as learning signal only, and issue labelled evidence from controlled, job-like tasks [O]. |

### 14.11 Udemy

| Point | Finding |
|---|---|
| Core proposition | Open marketplace of video courses from independent instructors, plus a curated subscription subset [F P304]. Part of Coursera since 11 May 2026 [F P302]. |
| Audiences | Individual learners, instructors, and employers through Udemy Business [F P310, P311]. |
| Major features | Courses, coding exercises, labs, certification practice tests, AI role play [F* P305, P306]; Business learning paths, limited to the Pro tier [F P311]. |
| Main user journey | Search or Explore by topic, buy a course or subscribe, watch and practise, get a completion certificate [O]. Personal Plan progress and certificate access via the course is lost on cancellation [F P307]. |
| Information architecture | Explore (category menu), Udemy Business, Teach on Udemy, Learning paths (Business only) [F P310, P311]. Full current consumer menu not found. |
| Strengths | Very broad catalogue (about 250,000 courses) with a curated plan of roughly 26,000 to 28,000 [F* P305]; hands-on practice features [F* P305, P306]. |
| Weaknesses | Open supply gives uneven quality and currency [O]. A completion certificate shows participation, not tested skill [O]. |
| Reported user frustrations | Trustpilot reviewers report refunds refused after little viewing, credit instead of cash, outdated or misdescribed courses, and no human support [F* P308]. Class Central reports instructor discontent over pay cuts [F* P312]. |
| Business model | Course sales, subscription, enterprise; organic-sale share reported as 37% and instructor-referred as 97% [F* P313]. Instructor share of subscription revenue reported cut from 25% to 15% by 2026 [F* P312, P313]; ads on free courses from July 2025 [F* P312]. |
| Trust and safety | Instructor identity verification before publishing [F P314]; course quality review and re-review, abuse reports reviewed by Trust and Safety [F P315, P316]; anti-piracy vendor monitoring [F P317]. |
| Missing capabilities | No verified-skill credential or job matching found [O]. |
| Opportunity | Turn course practice into labelled, checkable evidence that employers can inspect, without implying that watching equals competence [O]. |

### 14.12 Coursera

| Point | Finding |
|---|---|
| Core proposition | Courses and credentials from universities and industry partners, up to degrees [F P301, P320]. Now owns Udemy; the company claims 290M learners, 18,000 enterprise customers, 95,000 creators [F P302]. |
| Audiences | Individuals, enterprises, governments, campuses, and content partners [F P320, P321]. |
| Major features | Coursera Plus (10,000+ programs, with exclusions) [F P322]; AI tutor Coach [F P323]; academic integrity tools including plagiarism checks, AI grading and an AI viva [F P325]. |
| Main user journey | Browse catalogue, audit or start a trial, subscribe or enrol, complete graded work, share a verifiable certificate [F P324; F* P327]. |
| Information architecture | Catalog, Coursera Plus, Professional Certificates, Degrees, For Enterprise, For Government, For Campus, Become a Partner, About, Careers [F P320]. |
| Strengths | Recognised issuers and a ladder from short course to degree [O]; public certificate verification URLs [F P324]. |
| Weaknesses | Peer grading has had long-running cheating, delay and consistency problems [F* P328]. Audit excludes quizzes and peer-graded work [F* P327]. |
| Reported user frustrations | Trustpilot reviewers report charges after trial or cancellation, refused refunds, missing or locked certificates, and bot-led support [F* P329]. A class action alleges unlawful auto-renewal in California; status not found [F* P330]. |
| Business model | Subscriptions (Plus listed at $239 a year on a 2026 promo page) [F P322], per-program fees, degrees, enterprise and government contracts [F P301, P321]. Public company (NYSE: COUR) [F P302]. |
| Trust and safety | Identity-verified certificates (2014 post; current process not confirmed) [F P326]; verification links [F P324]; integrity tooling for universities [F P325]. |
| Missing capabilities | Nothing found showing employer hiring workflow inside the product, or employer acceptance data for its certificates [O]. |
| Opportunity | Link each credential to the assessed work behind it and to named employer requirements, with integrity level stated [O]. |

### 14.13 edX

| Point | Finding |
|---|---|
| Core proposition | University-linked courses and programs, from free audit to degrees [F P340, P341]. Owned by 2U, reported to have emerged from bankruptcy in 2024 [F* P348]. |
| Audiences | Individual learners, career changers, businesses, and university partners [F P340; F* P345]. |
| Major features | Verified certificates, MicroMasters (some carry credit), executive education, degrees, boot camps [F P341, P342, P343]. |
| Main user journey | Find a course, audit, pay for the verified track with ID check, earn a certificate, optionally stack towards a program or credit [F P341, P344]. |
| Information architecture | Homepage groups Executive Education, Professional Certificates, Online Degrees, plus subject "learn" pages (snapshot may be old) [F P340]. Current top menu not found. |
| Strengths | University brands and stackable, checkable credentials with unique IDs [F P341, P342]. |
| Weaknesses | Graded work and certificates sit behind payment [F* P346]. Some courses are dated [F* P347]. |
| Reported user frustrations | Trustpilot reviewers report a poor free experience, paid certificates not appearing, unanswered support, and a decade-old course with broken links [F* P347]. |
| Business model | Paid certificates, programs, degrees, boot camps, business plans [F P342, P343]. Third-party business prices conflict, so none quoted [F* P345]. |
| Trust and safety | Honor code and photo ID check for verified certificates [F P341, P344 (2017 page)]. |
| Missing capabilities | Job matching and employer-side hiring tools not found [O]. |
| Opportunity | Carry university assessment results into a candidate-owned, consented skills record that hiring can read [O]. |

### 14.14 Skillshare

| Point | Finding |
|---|---|
| Core proposition | Membership library of mostly creative and practical classes by independent teachers [A]; adds live and 1-on-1 sessions and digital products [F P360]. |
| Audiences | Hobbyists and creative freelancers [A]; teachers; teams [F P360, P363]. |
| Major features | On-demand classes, 100+ learning paths, projects, reviews, team analytics [F P360, P361, P364]. |
| Main user journey | Start a trial, pick a class or path, watch, post a project, review [O; review prompt at half the lessons, F P366]. |
| Information architecture | Search covers Classes, Learning Paths and 1-on-1s; For Teams and Pricing pages [F P360, P362]. Full top menu not found. |
| Strengths | Short, project-oriented creative learning under one fee [O]. |
| Weaknesses | No accredited or assessed credential found [O]. Teacher pay is a pooled share with no published rate [F P367]. |
| Reported user frustrations | Trustpilot reviewers and a Kimola summary report unexpected annual charges after trials and refused refunds [F* P369, P370]. |
| Business model | Membership (team seat listed at $159 a year) [F P360]; teachers paid from a monthly fund [F P367]. From 16 July 2026 royalties need 50 followers and watch-time thresholds (400 minutes with a recent quality class, else 650) [F P368]. |
| Trust and safety | Moderation of new classes, content guidelines, report button, review disputes, removal of weak older classes [F P363, P365, P366, P371, P372]. |
| Missing capabilities | Skills assessment, verification and hiring link not found [O]. |
| Opportunity | Treat class projects as portfolio evidence with optional expert review for freelance and creative roles [O]. |

### 14.15 Profile sources

All accessed by search on 30 December 2026.

| ID | URL | What it is |
| --- | --- | --- |
| P100 | https://about.linkedin.com/ | LinkedIn About (cached figures vary; page may be years old) |
| P101 | https://news.linkedin.com/2026/q4-earnings-and-business-highlights | LinkedIn FY26 Q4 highlights |
| P102 | https://www.microsoft.com/en-us/Investor/earnings/FY-2026-Q4/metrics | Microsoft investor metrics |
| P103 | https://www.linkedin.com/help/linkedin/answer/a1492056 | Help: job verification badge |
| P104 | https://news.linkedin.com/2026/linkedin-launches-new-verification-features-to-build-professional-trust | Verification announcement |
| P105 | https://business.linkedin.com/hire/hiring-assistant | Hiring Assistant page |
| P106 | https://news.linkedin.com/2026/Q3-Earnings-Highlights | LinkedIn Q3 highlights |
| P107 | https://www.linkedin.com/help/linkedin/answer/a507663 | Help: Skill Assessments |
| P108 | https://www.helpnetsecurity.com/2026/05/06/linkedin-job-scams-hit-hard/ | Press on job scams |
| P109 | https://www.wsbtv.com/news/local/gwinnett-county/man-relied-linkedin-find-work-it-shut-down-his-account-without-warning-or-explanation/NAQH54Z4JNDPHHEWKWZFZXK36U/ | Local TV report |
| P110 | https://www.sikayetvar.com/en/linkedin-us/linkedin-permanently-restricted-my-15-year-old-account | User complaint |
| P111 | https://news.linkedin.com/2026/LinkedIn-Job-Search-Safety-Pulse | LinkedIn safety report |
| P112 | https://www.naukri.com/ | Naukri home |
| P113 | https://company.naukri.com/landing-page/naukri_faq/new/job_seeker/apply.html | Naukri seeker FAQ (and sibling FAQs) |
| P114 | https://www.infoedge.in/pdfs/financial_pdfs/f_Earnings/investor-concall-transcript-28May2026.pdf | Info Edge Q4 FY26 call transcript |
| P115 | https://www.naukri.com/recruit/buy-resume-database-access-packages | Recruiter packages |
| P116 | https://resume.naukri.com/subscription-product?fftid=101025 | Naukri 360 Pro page |
| P117 | https://www.infoedge.in/announcements/IEIL_Transcript_Oct2026.pdf | Info Edge transcript |
| P118 | https://www.consumercomplaints.in/complaints/naukri-fastforward-paid-services-c792989.html | User complaints |
| P119 | https://voxya.com/consumer-complaints/want-refund-from-naukri-com/118173 | User complaint (2021) |
| P120 | https://www.trustpilot.com/review/naukri.com | User reviews |
| P121 | https://recruiterfaq.naukri.com/author/vridhi/ | Naukri recruiter FAQ |
| P122 | https://uk.indeed.com/about | Indeed About |
| P123 | https://www.indeed.com/hire/resources/howtohub/how-pricing-works-on-indeed | Indeed pricing |
| P124 | https://www.indeed.com/help/job-seekers/articles/33940519874317-what-is-indeed-career-scout?hl=en&co=US | Career Scout help |
| P125 | https://www.indeed.com/news/releases/indeed-introduces-new-suite-of-hiring-products-career-scout-talent-scout-premium-sponsored-jobs-and-indeed-connect | Product release (2025) |
| P126 | https://www.consumeraffairs.com/employment/indeed.html | User reviews |
| P127 | https://trustpilot.com/review/www.indeed.com?page=2 | User reviews |
| P128 | https://in.indeed.com/help/employers/articles/fraudulent-job-policy | Fraudulent job policy |
| P129 | https://www.indeed.com/news/releases/ghost-jobs-explained | Indeed on ghost jobs |
| P130 | https://support.indeed.com/hc/en-us/articles/27110153886093-What-s-New-on-Indeed | Indeed change notes (URL inferred as the source of the tab notice) |
| P131 | https://www.cbsnews.com/amp/news/indeed-glassdoor-layoffs-ai-job-search | Press on layoffs |
| P132 | https://wellfound.com/about | Wellfound About |
| P133 | https://wellfound.com/candidates/overview | Candidate page |
| P134 | https://wellfound.com/candidates/featured | Candidate discovery page |
| P135 | https://yespress.io/wellfound | Third-party profile with pricing |
| P136 | https://wellfound.com/blog/best-ai-job-search-tools-for-tech-and-startup-jobs | Wellfound blog (exact post carrying the 62% sample not pinned) |
| P137 | https://sourceforge.net/software/product/Wellfound | User reviews |
| P138 | https://ie.trustpilot.com/review/wellfound.com | User reviews and company replies |
| P139 | https://www.flashfirejobs.com/blog/wellfound-review | Competitor-adjacent blog |
| P140 | https://www.softwareadvice.com/product/240816-Wellfound/ | Software listing with price |
| P141 | https://help.glassdoor.com/s/article/Give-to-get-policy?language=en_US | Give-to-get policy |
| P142 | https://help.glassdoor.com/s/article/About-Community-on-Glassdoor?language=en_US | Community and Bowls |
| P143 | https://www.glassdoor.com/employers/solutions/employer-branding/ | Employer branding |
| P144 | https://help.glassdoor.com/s/article/Community-Guidelines?language=en_US | Community Guidelines |
| P145 | https://www.reworked.co/employee-experience/glassdoor-folds-into-indeed/ | Press on merger |
| P146 | https://techcrunch.com/?p=2681423 | Press on real-name complaints (2024) |
| P147 | https://www.teamblind.com/post/glassdoor-a-scam-onoowsox | Forum post |
| P148 | https://fortune.com/2022/07/19/glassdoor-court-order-reveal-employees-behind-anonymous-reviews/ | Press on unmasking order |
| P200 | https://internshala.com/blog/what-is-internshala/ | Company blog overview |
| P201 | https://internshala.com/ | Company home page |
| P202 | https://internshala.com/blog/employer-how-to-hire-on-internshala/ | Company employer guide |
| P203 | https://trainings.internshala.com/blog/?p=12250 | Company placement-guarantee page |
| P204 | https://internshala.com/blog/how-to-spot-fake-companies-at-internshala/ (with https://internshala.com/blog/8-things-to-take-care-of-while-applying-to-internships-and-jobs-on-internshala/) | Company safety guidance |
| P205 | https://internshala.com/blog/employer-how-to-hire-interns/ | Company posting terms |
| P206 | https://cdn.internshala.com/college_registration/associate | Company college registration |
| P207 | https://nationalskillsnetwork.in/internshala-college-registration/ | Third-party college guide |
| P209 | https://yourstory.com/2022/07/internshala-blog-profitable-intership-skilling-career-tech-startup | Press, 2022 |
| P210 | https://inc42.com/?p=550520 (and https://yourstory.com/2026/02/ronnie-screwvala-highlights-very-big-fit-upgrad-buys-internshala) | Press on upGrad deal |
| P211 | https://ca.trustpilot.com/review/www.internshala.com | User reviews |
| P212 | https://www.consumercomplaints.in/bycompany/internshala-a594279.html | User complaints |
| P214 | https://support.joinhandshake.com/hc/en-us/articles/33614619791767-Earning-on-Handshake-AI | Company help |
| P215 | https://support.joinhandshake.com/hc/en-us/articles/32264709473303 | Company FAQ for schools |
| P216 | https://career.uga.edu/handshake_guide (also https://exeter.ac.uk/careers/about/handshake) | University user guides |
| P217 | https://support.joinhandshake.com/hc/en-us/articles/8721830375063-Understanding-how-Employers-are-Validated-on-Handshake | Company help |
| P218 | https://support.joinhandshake.com/hc/en-us/articles/14526319908887-Validating-Employers-with-Persona | Company help |
| P219 | https://support.joinhandshake.com/hc/en-us/articles/34476362391831-How-to-Spot-and-Report-Scams-on-Handshake | Company help |
| P220 | https://latent.space/wiki/companies/handshake-ai/ | Third-party wiki citing a company release |
| P221 | https://www.aol.com/articles/contractors-worked-openai-projects-handshake-050101409.html | Syndicated press |
| P222 | https://dailyiowan.com/2025/12/04/opinion-handshake-is-not-actually-helping-students-find-jobs/ | Student opinion |
| P223 | https://collegian.com/articles/opinion/2024/08/category-opinion-souza-campus-job-attainability-is-inaccurately-portrayed/ | Student opinion |
| P224 | https://www.trustpilot.com/review/app.joinhandshake.com?page=2 | User reviews |
| P225 | https://www.pin.com/blog/handshake-pricing/ | Third-party pricing article |
| P226 | https://sacra.com/c/handshake/ | Analyst estimates |
| P230 | https://www.hackerrank.com/frequently-asked-questions/what-is-hackerrank-interview | Company FAQ |
| P231 | https://hackerrank-knowledge-base.help.usepylon.com/articles/1079706165 | Company help: test integrity |
| P232 | https://hackerrank-knowledge-base.help.usepylon.com/articles/5663779659-proctor-mode | Company help: Proctor Mode |
| P233 | https://www.hackerrank.com/skills-verification/faq | Company certification FAQ |
| P234 | https://www.hackerrank.com/writing/hackerrank-vs-testgorilla-technical-screening-2025-pricing-features | Company blog with prices |
| P235 | https://www.teamblind.com/post/hackerrank-technical-problem-qqdgpqez | Forum |
| P236 | https://www.teamblind.com/post/citadel-code-test-y4gskoqm | Forum |
| P237 | https://www.hackerrank.com/writing/hackerrank-proctoring-vs-competitors-ai-skills-evaluation-security | Company marketing |
| P240 | https://codesignal.com/products | Company product page |
| P241 | https://codesignal.com/pricing/ | Company pricing |
| P242 | https://codesignal.com/newsroom/press-releases/codesignal-launches-ai-assisted-coding-assessments-and-interviews-redefining-technical-hiring-in-the-ai-era/ | Company release |
| P243 | https://support.codesignal.com/hc/en-us/articles/360039872174 | Company help: proctoring |
| P244 | https://www.positioniseverything.net/tools/codesignal/ | Third-party review |
| P245 | https://prachub.com/resources/can-companies-reuse-your-codesignal-score-sharing-retakes-expiration-and-company-rules | Third-party guide, low weight |
| P246 | https://www.teamblind.com/post/does-codesignal-allow-retakes-5gahajor | Forum |
| P247 | https://ca.trustpilot.com/review/codesignal.com | User reviews |
| P248 | https://aws.amazon.com/marketplace/reviews/reviews-list/prodview-po26wk2urui7k?page=67 | User reviews |
| P250 | https://support.leetcode.com/hc/en-us/articles/360012067053-LeetCode-QuickStart-Guide | Company help |
| P251 | https://leetcode.com/studyplan/top-interview-150/ | Company page |
| P252 | https://leetcode.com/subscribe/ | Company pricing |
| P253 | https://leetcode.com/discuss/post/7363823/leetcodes-thanksgiving-sale-is-now-live-78t8b/ | Company promo post |
| P254 | https://support.leetcode.com/hc/en-us/articles/360011884834-What-is-LeetCode-s-Cancellation-Refund-and-Termination-Policy | Company policy |
| P255 | https://sourceforge.net/software/product/leetcode/ | Third-party listing |
| P256 | https://yespress.io/leetcode.md | Third-party profile |
| P257 | https://builtin.com/articles/leetcode-replacement | Trade press |
| P258 | https://leetcode.com/discuss/feedback/4812899/What-does-Leetcode-actually-do-about-cheaters/ | User forum thread |
| P259 | https://www.bbb.org/us/ca/palo-alto/profile/computer-software/leetcode-1216-1276649 | BBB profile and reviews |
| P260 | https://ie.trustpilot.com/review/leetcode.com | User reviews |
| P261 | https://leetcode.com/discuss/post/5232896/important-announcement-maintaining-fairn-mx94/ (with https://leetcode.com/discuss/post/5450505/) | Company fairness announcements |
| P301 | https://investor.coursera.com/news/news-details/2025/Coursera-to-Combine-with-Udemy-to-Empower-the-Global-Workforce-with-Skills-for-the-AI-Era/default.aspx | Coursera merger announcement |
| P302 | https://investor.coursera.com/news/news-details/2026/Coursera-Completes-Combination-with-Udemy-to-Build-the-Worlds-Most-Comprehensive-Skills-Platform/default.aspx | Coursera completion release |
| P304 | https://www.udemy.com/personal-plan/ | Udemy Personal Plan page |
| P305 | https://www.stork.ai/blog/udemy-personal-plan-vs-coursera-plus-2026.md | Third-party comparison |
| P306 | https://www.positioniseverything.net/tools/udemy/ | Third-party profile |
| P307 | https://support.udemy.com/hc/articles/1500002721401 | Udemy support article |
| P308 | https://www.trustpilot.com/review/udemy.com?page=5 | Public reviews |
| P310 | https://www.udemy.com/courses/business/ | Udemy category page |
| P311 | https://business-support.udemy.com/hc/en-us/sections/4419761940887-Learning-paths | Udemy Business help |
| P312 | https://www.classcentral.com/report/udemy-subscription-pivot/ | Press analysis |
| P313 | https://theinference.org/article/udemy-instructors-earned-168-million-in-2025-down-from-210-million-in-2023 | Press article |
| P314 | https://support.udemy.com/hc/articles/360006290314-Instructor-Identity-Verification-Process-FAQ | Udemy support |
| P315 | https://support.udemy.com/hc/articles/229232947 | Udemy support |
| P316 | https://support.udemy.com/hc/en-us/sections/206457327-Trust-Safety-general | Udemy support |
| P317 | https://support.udemy.com/hc/articles/229604108-What-Should-I-do-if-I-Find-a-Course-on-a-Pirate-Site- | Udemy support |
| P320 | https://www.coursera.org/about/how-coursera-works | Coursera page |
| P321 | https://www.coursera.org/government | Coursera page |
| P322 | https://www.coursera.org/courseraplus/special/global-spring-2026 | Coursera Plus promo |
| P323 | https://www.coursera.org/explore/coach | Coach page |
| P324 | https://blog.coursera.org/the-anatomy-of-a-verified-certificate-shareable | Coursera blog (old) |
| P325 | https://blog.coursera.org/coursera-launches-academic-integrity-features-to-help-universities-verify-learning-in-an-age-of-ai-assisted-cheating | Coursera blog |
| P326 | https://blog.coursera.org/verified-certificates-ensure-academic-integrity | Coursera blog, 2014 |
| P327 | https://e-student.org/coursera-review/ | Third-party review |
| P328 | https://www.classcentral.com/report/peer-grading-problems/ | Press analysis (about 4 years old) |
| P329 | https://www.trustpilot.com/review/coursera.org?page=10 | Public reviews |
| P330 | https://topclassactions.com/lawsuit-settlements/consumer-products/subscriptions/coursera-class-action-lawsuit-alleges-company-conducts-automatic-subscription-renewal-scheme | Lawsuit report |
| P340 | https://www.edx.org/ | edX homepage snapshot |
| P341 | https://courses.edx.org/certificates/a30f2c9b4ac4471d80b6effcbddac130 | edX certificate page |
| P342 | https://www.edx.org/executive-education | edX page |
| P343 | https://edx.org/boot-camps/about | edX page |
| P344 | https://courses.edx.org/courses/course-v1:LouvainX+Louv2x+1T2017/cb06c84be290491091bacb7566d80c7b/ | edX course page, 2017 |
| P345 | https://www.saasworthy.com/product/edx-for-business | Third-party listing |
| P346 | https://e-student.org/edx-review/ | Third-party review |
| P347 | https://www.trustpilot.com/review/www.edx.org?page=1 | Public reviews |
| P348 | https://skillscouter.com/edx-review/ | Third-party review |
| P360 | https://www.skillshare.com/en/for-teams/home | Skillshare Teams page |
| P361 | https://www.skillshare.com/en/paths | Learning paths page |
| P362 | https://help.skillshare.com/hc/en-us/articles/16267180286221-Search-FAQ | Help article |
| P363 | https://help.skillshare.com/hc/en-us/articles/205220897-Class-Quality-Guidelines | Guidelines |
| P364 | https://www.skillshare.com/en/blog/skillshare-for-teams-help-your-employees-upskill/ | Company blog |
| P365 | https://help.skillshare.com/hc/en-us/articles/360061248651-Class-Moderation | Help article |
| P366 | https://help.skillshare.com/hc/en-us/articles/4416205995789-Receive-Student-Reviews | Help article |
| P367 | https://help.skillshare.com/hc/en-us/articles/4415798406285-Earn-From-Your-Teaching | Help article |
| P368 | https://help.skillshare.com/hc/en-us/articles/41694886825229-Skillshare-Teacher-Earnings-Update-Effective-January-1-2026 | Help article; the search summary did not say which help page carries the July 2026 rule |
| P369 | https://nz.trustpilot.com/review/skillshare.com | Public reviews |
| P370 | https://kimola.com/reports/unlock-insights-skillshare-customer-feedback-report-trustpilot-en-us-150868 | Review summary, 2024 |
| P371 | https://help.skillshare.com/hc/en-us/articles/204536568-Reporting-a-Violation | Help article |
| P372 | https://help.skillshare.com/hc/en-us/articles/6509705091213-Class-Performance-Requirement-for-All-Skillshare-Classes-Updated-June-2025 | Help article |
