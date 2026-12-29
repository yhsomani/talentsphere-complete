# Jobs and recruitment

This group covers the path from an employer's need to an accepted offer. The job marketplace (JOB) publishes work, helps people find it and carries their applications. Recruitment (REC) is the employer's side: it turns each application into a fair, recorded process that ends with an answer from a named person. Identity, organizations, tests, messages, money and moderation belong to other groups and are used here through their interfaces.

Entities are in the [data part](../../02-architecture/data/jobs-recruitment.md), operations and events in the [API part](../../02-architecture/api/jobs-recruitment.md), screens in the [screen part](../../03-experience/screens/jobs-recruitment.md) and work packages in the [backlog part](../../05-project-management/backlog/jobs-recruitment.md). Permission names and the roles that hold them are in [access control](../../02-architecture/ACCESS_CONTROL.md).

**Access that applies to both domains.** A permission counts only in the active organization. Seeing a candidate also needs a place in the hiring team of that requisition (REC-E02); an interviewer sees only the people assigned to them. Owners and administrators do not see candidates unless they also hold a hiring role and join the team, and joining is recorded and visible to the team.

Behaviour that a review proposes but the owner has not accepted is not in this file. It is listed in the [gap register](../GAP_REGISTER.md#5-proposed-product-behaviour).

## JOB: Job marketplace

The marketplace gives a job seeker work that is real, complete and current, and lets them apply with proof they choose. It gives an employer a post that is checked before the public sees it. JOB decides what is published, what search may show and whether an application was submitted. It does not decide pipeline stages (REC), internship terms (CAM), whether an organization is real (ORG), or sanctions (TRS).

### JOB business rules

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| JOB-B01 | Only an organization with a current verification (ORG-F05) can publish. Drafts are allowed before verification | Fake employers are the main harm in this market; GEN-B30 |
| JOB-B02 | An organization may have 3 open posts free of charge (config). Its plan may raise the limit | Shared decision; the number is a starting assumption |
| JOB-B03 | Every post states a pay range, or a reason from a list. A post without pay is labelled "Pay not given" in search, on the page and in alerts. The upper bound may be at most 2 times the lower bound (config) | Pay openness; a very wide range informs nobody |
| JOB-B04 | A post that asks a candidate to pay, deposit, buy equipment or training, or send bank or identity documents to be considered is not published | No candidate pays to be considered, for work at home or abroad |
| JOB-B05 | Wording that prefers or excludes people by sex, age, religion, caste, race, nationality beyond the right to work, marital or family status, pregnancy, disability, sexual orientation, gender identity or appearance is not published. A genuine legal exception needs a stated basis and a staff decision | Fair access; the list is configuration per country and needs counsel's confirmation |
| JOB-B06 | A post for work outside India that accepts applicants in India needs a recruiting agent registration number, or a foreign employer's permit reference, checked by staff before publishing and shown on the page. Until counsel has answered [OD-11](../../05-project-management/RISKS_AND_OPEN_DECISIONS.md), the country setting blocks these posts | Reported Indian rule on overseas recruitment. That it applies to a job platform is an assumption for counsel |
| JOB-B07 | The first 3 posts (config) of an organization, and every post with a "hold" finding, wait for a staff decision. The target is 1 working day (config) | Risk is highest at the start; the time is an operating assumption |
| JOB-B08 | A published post is never overwritten. Each change creates a numbered version, and each application keeps the version it answered | Candidates must be able to see what they applied to |
| JOB-B09 | After the first submitted application these are locked: hiring organization or client, role, employment type, work country, a reduction of either pay bound, screening questions, education requirement, and a longer waiting period. To change them, close the post and publish a new one | A change here makes it another job |
| JOB-B10 | After the first submitted application these may change, and every active applicant is told what changed: higher pay, city, work mode, working hours, required skills, experience range, selection steps, earlier closing date | People may want to withdraw |
| JOB-B11 | A post closes on its closing date: 30 days after publishing by default, 90 at most, and 180 in total with extensions (config) | Old posts waste applicants' time |
| JOB-B12 | An employer confirms every 30 days (config) that the job is still open. Seven days without an answer pauses the post | Prevents posts for jobs that no longer exist |
| JOB-B13 | A person has at most one draft or active application for a post. A draft set aside because an earlier application was reopened does not count while that application is active (REC-F02.R10) | Prevents duplicates |
| JOB-B14 | A person may apply again after withdrawal or a negative decision. Only a waiting period stated on the post prevents it; default none, 180 days at most (config) | Shared decision |
| JOB-B15 | Profile completeness never prevents an application | Shared decision |
| JOB-B16 | An application is submitted only by the candidate, after a preview of exactly what the employer will receive | Informed consent; GEN-B51 |
| JOB-B17 | A submitted application holds a snapshot. Later profile edits do not change it, except that evidence revoked at its source is marked as revoked | A stable record that does not keep false proof alive; GEN-B13 |
| JOB-B18 | The candidate chooses which evidence and profile sections to send. A required item that is not sent is shown to the employer as "Not provided", never as a failure | Control stays with the person |
| JOB-B19 | Fit is shown by dimension as "Meets", "Partly", "Does not meet" or "Not known", each with its reason. No total, percentage, rank or order is calculated or stored | Hidden scores invite misuse |
| JOB-B20 | Pay expectation and protected characteristics are never sent to the employer by the fit view and never used in search order | Prevents pay anchoring and discrimination |
| JOB-B21 | Closing a post never rejects anyone. Undecided candidates keep their status until a named person answers. After 30 days (config) without an answer the status becomes "Closed without a decision" and counts in the employer's reply record | A person must get a true state, not a rejection nobody made |
| JOB-B22 | Promoted posts carry the label "Promoted", take at most 1 of any 5 consecutive results (config), must match every filter, and never change fit, evidence or reviews | Paid placement must stay honest and useful |
| JOB-B23 | An employer review needs a confirmed employment record for that organization, or an application on the platform that reached an interview, in the last 5 years (config). One review per person, organization and type in 12 months | Reviews must come from people who were there |
| JOB-B24 | The employer never receives a reviewer's identity. It may publish one reply per review and may report a review. It cannot pay to hide, remove or reorder reviews | Protects reviewers and trust |
| JOB-B25 | A pay figure is shown only from at least 10 people and at least 3 employers, with source, sample size and date range. Otherwise the wider group is offered, or nothing | Privacy floor; three employers stop one from being identified |
| JOB-B26 | A referral is made by a current member of the hiring organization who states the relationship under their own name. It is information for the reader, not a place in the queue. Asking for or paying a fee for a referral is forbidden | Accountability; prevents the sale of referrals |
| JOB-B27 | People under 18 cannot apply or receive job alerts | Shared age decision; GEN-B07 |
| JOB-B28 | Imported posts obey the same rules as native posts and name their source. A post whose employer is not verified on the platform is not imported | One standard for every post |

### JOB life cycles

Job posting:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> closed: discarded by employer
  draft --> in_review: publish asked, hold finding or new employer
  draft --> open: publish asked, checks pass
  draft --> scheduled: publish date in the future, checks pass
  in_review --> needs_changes: staff ask for a correction
  needs_changes --> in_review: resubmitted
  in_review --> open: staff approve
  in_review --> scheduled: staff approve, date in the future
  in_review --> removed: staff refuse
  in_review --> closed: withdrawn by employer
  needs_changes --> closed: withdrawn by employer
  scheduled --> open: publish time reached
  scheduled --> draft: cancelled by employer
  open --> paused: employer, no confirmation or organization restricted
  paused --> open: employer confirms and checks pass
  open --> closed: employer or closing date
  paused --> closed: employer or closing date
  open --> removed: trust action
  paused --> removed: trust action
  removed --> paused: action reversed
  closed --> [*]
```

A closed post is not reopened. It can be duplicated into a new draft, so that applicants always know which opening they answered.

Application:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> submitted: candidate confirms preview
  draft --> [*]: deleted, or 30 days unused
  submitted --> withdrawn: candidate
  submitted --> concluded: hired, not selected, offer closed or no decision
  concluded --> submitted: employer reopens, candidate told
  withdrawn --> submitted: campus participation restored, employer told who reopened it
  withdrawn --> [*]
  concluded --> [*]
```

Employer review:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> in_review: submitted
  in_review --> published: approved
  in_review --> changes_requested: text breaks a rule
  changes_requested --> in_review: corrected
  in_review --> refused: not allowed
  published --> suspended: eligibility disputed
  suspended --> published: confirmed
  suspended --> removed: not confirmed
  published --> removed: trust action
  removed --> published: action reversed
  published --> withdrawn: author
  changes_requested --> withdrawn: author
```

Referral:

```mermaid
stateDiagram-v2
  [*] --> requested: candidate asks
  [*] --> given: employee offers first
  requested --> given: employee agrees and states relationship
  requested --> declined: employee
  requested --> expired: 14 days
  given --> used: candidate applies with it
  given --> expired: 30 days or post closed
  given --> withdrawn: either person before application
  used --> suspended: trust review
  suspended --> used: cleared
```

Promotion campaign:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> awaiting_payment: ordered
  awaiting_payment --> active: order paid
  awaiting_payment --> cancelled: 24 hours unpaid
  active --> paused: post not open
  paused --> active: post open again
  active --> completed: days used
  active --> stopped: employer or trust action
  paused --> stopped: post closed or removed
```

External posting:

```mermaid
stateDiagram-v2
  [*] --> pending
  pending --> live: channel accepted
  pending --> failed: refused, or retries used
  failed --> pending: retried
  live --> removing: post paused, closed or removed
  removing --> removed: channel confirmed
  removing --> failed: retries used
```

### Candidate status wording

REC sends one of these values with every change (INT-20). The candidate sees the wording below, never the employer's internal stage name.

| Value | Set when | Candidate sees | Explanation shown |
| --- | --- | --- | --- |
| `received` | Submitted, and no team member has opened it | Received | The employer has your application. Nobody has opened it yet |
| `in_review` | A team member opened it, or it is in a screening stage | Being reviewed | Someone in the hiring team has opened your application |
| `assessment` | A test was sent | Test sent | Before: You have a test to complete by the date shown. After: The employer is looking at your result |
| `interview` | Interview times were proposed or booked | Interview | The next step: choose a time, or the booked time |
| `decision_pending` | Decision stage, or a decision is recorded but not yet sent | Decision being made | The employer is deciding |
| `on_hold` | A person put the candidate on hold | On hold | The employer has paused your application and expects to update you by the date shown |
| `offer` | An offer was sent | Offer received | Read the offer and answer by the date shown |
| `hired` | The candidate accepted | Offer accepted | You accepted this offer |
| `not_selected` | A rejection was sent | Not selected | The employer's message and reason |
| `offer_closed` | Offer declined, expired, withdrawn, or cancelled after acceptance | Offer closed | Who ended the offer and when |
| `withdrawn` | Candidate withdrew | Withdrawn | You withdrew on the date shown |
| `closed` | The post closed and 30 days passed without an answer | Closed without a decision | The job closed and the employer did not send a decision |

### JOB-F01 Job publishing

The checks run before publishing because a scam post does its damage in the first hours. Findings are of three kinds: "advice" (can be ignored), "fix" (must be corrected) and "hold" (a trust analyst decides). A finding always quotes the wording that caused it.

| Aspect | Specification |
| --- | --- |
| Objective | An employer publishes a complete, lawful and honest post in one sitting |
| Users | `recruiter`, `hiring_manager`, `agency_recruiter`; trust analysts for held posts |
| User story | JOB-F01.U1 As a recruiter I publish a structured post so that suitable people understand the job and apply.<br>JOB-F01.U2 As a recruiter I change a live post without misleading people who already applied.<br>JOB-F01.U3 As a job seeker I can trust that a post is real, current and free of charges.<br>JOB-F01.U4 As a trust analyst I decide on held posts with the findings in front of me |
| Preconditions | Active organization context with the permission; verified organization to publish |
| Trigger | "Post a job", "Duplicate", an approved requisition, or an edit of an existing post |
| Main flow | 1. The recruiter starts blank, from a previous post or from a requisition.<br>2. They complete the sections: role, place and mode, pay, requirements, selection process, questions, closing date.<br>3. The draft saves itself. Advice appears beside each field.<br>4. They open the preview as a candidate sees it.<br>5. They choose "Publish". All checks run.<br>6. With no "fix" or "hold" finding the post opens, linked to its hiring record and pipeline (REC-E01).<br>7. The post enters search and alerts |
| Alternative flows | "Fix" finding: publishing stops and focus goes to the field.<br>"Hold" finding or new employer: state `in_review`; the author sees the reason and expected time.<br>Staff ask for a change: state `needs_changes` with the text and the rule.<br>Edit after applications: locked fields are read-only with the reason; a change under JOB-B10 shows the notice that applicants will receive before it is saved.<br>Closing: the recruiter sees how many people have no answer, and chooses to keep deciding or to answer them now |
| Result | A numbered version is public, or the draft waits with a clear reason. All decisions are in the history |
| Rules | JOB-B01, JOB-B02, JOB-B03, JOB-B04, JOB-B05, JOB-B06, JOB-B07, JOB-B08, JOB-B09, JOB-B10, JOB-B11, JOB-B12, JOB-B21 |
| Input | The fields of form JOB-S13; for overseas work the registration number and document |
| Output | Public job page, search entry, structured data for search engines, post history |
| Permissions | `jobs.posting.create`, `jobs.posting.update`, `jobs.posting.publish`, `jobs.posting.close`; staff `jobs.posting.review` for held posts |
| Validation | Field limits in JOB-S13. At least 1 required skill and at most 10; at most 10 screening questions; closing date 1 to 90 days ahead |
| Errors | Not verified: "Your organization must be verified before this post can go live. Your draft is saved."<br>Limit used: number of open posts, and the choice to close one or change plan.<br>Changed by a colleague: both versions side by side |
| Edge cases | Organization loses verification or is restricted: open posts pause and applicants are told.<br>Two recruiters publish the same draft: the second gets the published state.<br>Same text published by another organization: "hold" as a possible copy.<br>Closing date passes while in review: the author is asked for a new date.<br>Role changed in the taxonomy: the post keeps its text and is remapped (INT-43) |
| Depends on | ORG-F05, SKL-F01, TRS-F04, TRS-F07 |
| Integrations | INT-35, INT-39, INT-40, INT-41, INT-43; publishes JOB-V01, JOB-V02, JOB-V05; consumes ORG-V01, ORG-V02, SKL-V04, TRS-V01, TRS-V02 |
| Screens / Data / API | JOB-S12, JOB-S13, JOB-S14, JOB-S17 / JOB-E01, JOB-E02, REC-E01 / JOB-P01, JOB-P02, JOB-P03, JOB-P04, JOB-P05, JOB-P06, JOB-P07, JOB-P08, JOB-P09, JOB-P10, JOB-P11, JOB-P51 |

| ID | The system must |
| --- | --- |
| JOB-F01.R1 | save a draft with only a title, and list every missing item when publishing is asked |
| JOB-F01.R2 | refuse to publish for an organization that is unverified, restricted or at its limit of open posts, and keep the draft |
| JOB-F01.R3 | require a pay range with currency and period, or one of these reasons: "Set by a public pay scale", "Commission only", "Client does not permit it"; and label the post "Pay not given" when one of these reasons is used. An unpaid internship is instead labelled "Unpaid" with its reason and publishes only after the check of CAM-B02 and CAM-B03 |
| JOB-F01.R4 | check every text field for requests for payment, documents or contact outside the platform, copied text, link domains that do not match the organization, and pay more than 3 times the upper quartile for the role and city (config), and return each finding with its kind and the quoted text |
| JOB-F01.R5 | check wording against the discrimination list for the work country and post language, suggest neutral wording, and allow an exception only with a legal basis and a staff decision |
| JOB-F01.R6 | refuse a post covered by JOB-B06 while the country setting blocks work abroad; once allowed, require and display the registration or permit reference for a post covered by JOB-B06, and hold it until staff have confirmed the reference |
| JOB-F01.R7 | create a new immutable version for every change to a published post, refuse changes to locked fields, and notify active applicants of changes under JOB-B10 within 15 minutes |
| JOB-F01.R8 | ask for confirmation that the job is open every 30 days, pause the post 7 days after an unanswered request, and show "Confirmed open on" with the date on the public page |
| JOB-F01.R9 | close the post at the end of the closing date in the time zone of the first work location, remove it from search within 10 seconds, and mark its page as closed |
| JOB-F01.R10 | show the number of undecided candidates before closing, and never change their status because of the closing itself |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F01.A1 | Given a verified employer with more than 3 earlier posts and no findings / When the recruiter publishes / Then the post is open, appears in search within 60 seconds and version 1 is stored | JOB-F01.T1 | E2E |
| JOB-F01.A2 | Given a draft with "registration fee of INR 500" / When it is published / Then it is held, the sentence is quoted and nothing is public | JOB-F01.T2 | integration |
| JOB-F01.A3 | Given a post with one submitted application / When the lower pay bound is reduced / Then the change is refused with JOB-B09; and when the upper bound is raised a new version is stored and the applicant is notified | JOB-F01.T3 | API |
| JOB-F01.A4 | Given work abroad is allowed by configuration and a post in Dubai open to applicants in India without a registration number / When it is published / Then publishing stops at that field | JOB-F01.T4 | API |
| JOB-F01.A5 | Given a member without `jobs.posting.publish` / When they call publish / Then the answer is 403 and the draft is unchanged | JOB-F01.T5 | security |
| JOB-F01.A6 | Given two recruiters editing one draft / When the second saves with an old version / Then the answer is 412 and both texts are shown | JOB-F01.T6 | integration |
| JOB-F01.A7 | Given 12 undecided candidates / When the post reaches its closing date / Then it closes, all 12 keep their status and the recruiter receives the list of open answers | JOB-F01.T7 | integration |

### JOB-F02 Job search and filters

| Aspect | Specification |
| --- | --- |
| Objective | A person finds the posts that match hard needs, and knows why the list looks as it does |
| Users | Everyone, signed in or not |
| User story | JOB-F02.U1 As a job seeker I filter by role, pay, place and mode so that I only read jobs I could take.<br>JOB-F02.U2 As a visitor I search without an account.<br>JOB-F02.U3 As a person returning to work I exclude requirements I cannot meet |
| Preconditions | None. Personal options need sign-in |
| Trigger | Opening "Jobs", a query, a shared link, a filter change |
| Main flow | 1. The person types a role, skill or company, and a place.<br>2. Results appear with the active filters written out.<br>3. They add filters; the count updates.<br>4. They open a job in the preview or on its page.<br>5. They return to the same place in the list |
| Alternative flows | No result: the system names the filter that removes most posts and offers to relax it.<br>Unknown term: suggestions from the taxonomy; the original term stays available.<br>Signed-in person: filters may be pre-filled from work preferences, shown as removable chips, never applied silently |
| Result | A shareable address holds the query and filters, without personal data |
| Rules | JOB-B03, JOB-B19, JOB-B20, JOB-B22 |
| Input | Query and the filters in the table below |
| Output | Job cards: title, organization with verification mark, place and mode, pay or "Pay not given", employment type, published and confirmed dates, closing date, "Promoted" where paid |
| Permissions | Public. Hidden employers and applied jobs need the signed-in person |
| Validation | Query at most 200 characters; radius 0 to 200 km; at most 20 values per filter |
| Errors | Search service down: a plain list of recent posts with a notice that search is limited |
| Edge cases | Pay in other periods is compared as a yearly amount, with the original shown.<br>Remote jobs respect the countries they accept.<br>A post closed after indexing shows "Closed" and is gone on the next load.<br>Imported and native copies of one job appear once |
| Depends on | PLT-F03, PLT-F12, SKL-F01 |
| Integrations | INT-41, INT-43; PLT indexes from JOB-V01, JOB-V02, JOB-V05 |
| Screens / Data / API | JOB-S01 / JOB-E01, JOB-E02, JOB-E10 / JOB-P12 |

| Filter | Values | Default |
| --- | --- | --- |
| Text | Role, skill, organization or words | Empty |
| Country and place | Country, city or region, radius | The visitor's chosen country; radius 25 km when a city is given |
| Work mode | On site, hybrid, remote | All |
| Role family and skill | Taxonomy terms; any or all skills | Any |
| Employment type | Permanent, fixed term, part time, contract, temporary, internship, apprenticeship | All |
| Pay at least | Amount, currency, period | Not set |
| Include "Pay not given" | Yes or no | Yes |
| Experience | Years the person has; matches posts whose minimum is not above it | Not set |
| Education | "No degree required" or a level | Not set |
| Hours and shift | Day, night, rotating, flexible, weekend | All |
| Working language | Language | All |
| Published within | 1, 3, 7, 14, 30 days or any | Any |
| Closing within | 3, 7, 14 days or any | Any |
| No experience needed | Yes or no | No |
| Applied jobs and hidden employers | Show or hide | Hidden for signed-in people |

| ID | The system must |
| --- | --- |
| JOB-F02.R1 | offer every filter in the table, combine different filters with "and" and values inside one filter with "or", except skills, where the person may choose "all" |
| JOB-F02.R2 | return only posts in state `open` whose closing date has not passed |
| JOB-F02.R3 | sort by relevance when a query is given and by newest otherwise, offer newest, highest pay and closing soon, and explain relevance as text match, role match, place match and freshness only |
| JOB-F02.R4 | show each active filter as a removable chip, including those pre-filled from preferences |
| JOB-F02.R5 | return the first page within 500 ms at the 95th percentile at the planned load (target) |
| JOB-F02.R6 | name the single filter whose removal adds most results when nothing matches |
| JOB-F02.R7 | place promoted posts only under JOB-B22 and label them in text, not by colour alone |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F02.A1 | Given open posts in Pune and Mumbai / When a visitor searches "data analyst" within 25 km of Pune / Then only posts inside the radius, or remote for India, appear | JOB-F02.T1 | API |
| JOB-F02.A2 | Given a post without pay / When "Pay at least" is set and "Include Pay not given" is no / Then the post is not returned | JOB-F02.T2 | unit |
| JOB-F02.A3 | Given a post is closed / When 10 seconds have passed / Then no search, alert or suggestion returns it | JOB-F02.T3 | integration |
| JOB-F02.A4 | Given filters with no match / When results load / Then the page names the most limiting filter and removing it shows results | JOB-F02.T4 | UI |
| JOB-F02.A5 | Given a screen reader user / When they change a filter / Then the new count is announced and focus stays on the filter | JOB-F02.T5 | accessibility |
| JOB-F02.A6 | Given the planned load / When searches run for 10 minutes / Then the 95th percentile meets JOB-F02.R5 | JOB-F02.T6 | performance |

### JOB-F03 Job page and explained fit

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
| JOB-F03.R1 | show on every page: pay or its reason, place and mode, employment type, required and preferred skills, selection steps, expected reply time, closing date, date last confirmed open, and the verified organization that hires |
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

### JOB-F04 Saved jobs and alerts

| Aspect | Specification |
| --- | --- |
| Objective | A person keeps interesting jobs and hears about new ones without being flooded |
| Users | Signed-in adults |
| User story | JOB-F04.U1 As a job seeker I save a job with a private note and am warned before it closes.<br>JOB-F04.U2 As a job seeker I turn a search into an alert and choose its pace |
| Preconditions | Age 18 or over; notification consent for the chosen channel |
| Trigger | "Save", "Create alert" from a search, or a goal suggestion (INT-17) that the person confirms |
| Main flow | 1. The person saves a job or a search.<br>2. For an alert they choose as they appear, daily (default) or weekly, and the channel.<br>3. New matching posts are collected.<br>4. A digest arrives with at most 20 posts and a link to the rest.<br>5. The person opens, saves, or changes the alert from the message |
| Alternative flows | Nothing new: no message is sent.<br>90 days without opening a digest: the alert pauses after a notice.<br>Saved job closes in 3 days: one reminder; when it closes or changes, the entry says so |
| Result | Saved list and alerts are private to the person |
| Rules | JOB-B03, JOB-B22, JOB-B27 |
| Input | Job ID and note; search criteria, pace, channel, name |
| Output | Saved list; digests through PLT |
| Permissions | `jobs.saved_job.manage` on own records. Employers see only the number of saves, from 10 upwards |
| Validation | Note at most 500 characters; at most 20 alerts and 500 saved jobs per person (config) |
| Errors | Limit reached: unused entries are suggested for removal |
| Edge cases | One post matching several alerts is sent once.<br>A filter value removed from the taxonomy is remapped, and the person is told.<br>Promoted posts appear in a digest only if they match, and keep their label |
| Depends on | JOB-F02, PLT-F01 |
| Integrations | INT-17, INT-37, INT-40; consumes CAR-V01, JOB-V01, JOB-V02 |
| Screens / Data / API | JOB-S01, JOB-S03 / JOB-E03, JOB-E04 / JOB-P15, JOB-P16, JOB-P17, JOB-P18, JOB-P19, JOB-P20, JOB-P21 |

| ID | The system must |
| --- | --- |
| JOB-F04.R1 | save or remove a job with one action and treat a repeated save as the same entry |
| JOB-F04.R2 | send a digest only when at least one new post matches, and never send the same post to the same person twice |
| JOB-F04.R3 | respect quiet hours, channel consent and the pace set by the person, and put a working "Stop this alert" link in each message |
| JOB-F04.R4 | remind the person once, 3 days before a saved open job closes, unless they applied or turned it off |
| JOB-F04.R5 | pause an alert after 90 days without an opened digest, telling the person 7 days before |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F04.A1 | Given a daily alert and 3 new matching posts / When the digest time arrives in the person's time zone / Then one digest lists the 3 posts | JOB-F04.T1 | integration |
| JOB-F04.A2 | Given two alerts that match one post / When both run / Then the post is sent once | JOB-F04.T2 | unit |
| JOB-F04.A3 | Given consent for email is withdrawn / When the next digest is due / Then no email is sent and the alert shows why | JOB-F04.T3 | integration |
| JOB-F04.A4 | Given another signed-in person / When they request an alert by ID / Then the answer is 404 | JOB-F04.T4 | security |

### JOB-F05 Application

| Aspect | Specification |
| --- | --- |
| Objective | A person applies once, with proof they chose, and knows exactly what was sent |
| Users | Signed-in people aged 18 or over |
| User story | JOB-F05.U1 As a job seeker I apply with a résumé, selected evidence and answers in a few minutes.<br>JOB-F05.U2 As a job seeker I stop and continue later on another device.<br>JOB-F05.U3 As a job seeker I apply again when something has changed |
| Preconditions | Post is open; no active application for it; no waiting period running |
| Trigger | "Apply" on a job, a referral, an accepted outreach or a confirmed agency submission |
| Main flow | 1. The form opens with contact details, preferred résumé version and the post's questions.<br>2. The person picks the résumé and profile sections.<br>3. Evidence that relates to the required skills is suggested, not selected. The person chooses up to 10 items.<br>4. They answer the questions. Knock-out questions say that a person will check the answer.<br>5. The preview shows exactly what the employer receives.<br>6. They confirm the sharing notice and submit.<br>7. The page shows what happens next and by when, and how to ask for adjustments |
| Alternative flows | Leaving early: the draft stays for 30 days.<br>Post closes while drafting: submission is refused with the reason, and the draft can be used for a similar job.<br>Post changed since the draft began: the changes are shown before the preview.<br>Applying again: earlier answers are offered as a start, and the employer sees that there was an earlier application, with its date |
| Result | One submitted application, one snapshot, one consent record; the pipeline receives it once |
| Rules | JOB-B08, JOB-B13, JOB-B14, JOB-B15, JOB-B16, JOB-B17, JOB-B18, JOB-B27 |
| Input | Fields of form JOB-S04 |
| Output | Confirmation with time and reference; notification; copy of the sent content |
| Permissions | `jobs.application.submit` on own records. The hiring team gets the snapshot (`jobs.application.read`), never access to the live profile through the application |
| Validation | Required answers present; files scanned clean; at least one contact channel; confirmed sharing notice |
| Errors | Duplicate: "You already applied on 12 January. Open your application."<br>Waiting period: the first date on which a new application is possible.<br>File not safe: the file is refused, other content is kept |
| Edge cases | Double click or lost connection: the idempotency key returns the first result.<br>Evidence revoked between preview and submit: the person confirms again without it.<br>Account restricted: drafts stay, submission is blocked with the appeal link.<br>Employer blocked by the person: a warning that applying shares their data with that employer |
| Depends on | JOB-F01, PRO-F04, SKL-F03, PLT-F06 |
| Integrations | INT-19, INT-37; publishes JOB-V03; consumes SKL-V02, PLT-V01 |
| Screens / Data / API | JOB-S04 / JOB-E05, JOB-E06 / JOB-P22, JOB-P25, JOB-P26, JOB-P27, JOB-P29 |

The snapshot contains: name and chosen contact channels, chosen profile sections as text, the résumé version and its file hash, chosen evidence with level, status and date, answers with the question text, the post version, the accepted notice version, and the time. The form never asks for, and the snapshot never adds, sex, date of birth, photo, religion, caste, marital status, pay expectation, private notes, fit results or activity on the platform. If a person puts such details in a résumé file, the file is sent unchanged and the preview says that they are not needed.

| ID | The system must |
| --- | --- |
| JOB-F05.R1 | keep one draft per person and post, save it 2 seconds after typing stops, and delete it 30 days after the last change |
| JOB-F05.R2 | show a preview equal to the content the employer will receive, and refuse to submit without the confirmed notice |
| JOB-F05.R3 | select no evidence and no optional profile section in advance |
| JOB-F05.R4 | write application, snapshot, consent reference and event in one transaction |
| JOB-F05.R5 | refuse a second active application for the same post under concurrent requests, and return the existing one |
| JOB-F05.R6 | allow a new application after a withdrawal or conclusion unless a waiting period stated on the post at the time of the earlier application is still running |
| JOB-F05.R7 | let a person without a résumé file apply with profile sections only, unless the post says that a file is needed |
| JOB-F05.R8 | mark evidence in the snapshot as revoked within 5 minutes of SKL-V02, and keep the original entry visible with that mark |
| JOB-F05.R9 | ask no question about protected characteristics or current pay in the application form |
| JOB-F05.R10 | say in the submission preview, before "Submit", that a later withdrawal stops the employer's access but cannot undo what was already read, and which parts stay in the employer's record after withdrawal: that the person applied, the dates, and the team's notes, scorecards and decisions until REC-B27 ends them (wording pending counsel confirmation) |
| JOB-F05.R11 | remind the person, where a file is added as proof, to remove personal data of other people before sending it |
| JOB-F05.R12 | Let the applicant replace one attached file once, only before anyone in the employer organization has opened the application, keeping the first version in the record (GAP-466) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F05.A1 | Given an open post / When a person selects two evidence items, answers and submits / Then the employer sees exactly those items and the preview content | JOB-F05.T1 | E2E |
| JOB-F05.A2 | Given two submissions of one draft at the same moment / When both arrive / Then one application exists and both callers receive it | JOB-F05.T2 | integration |
| JOB-F05.A3 | Given a submitted application / When the person edits the profile / Then the snapshot is unchanged | JOB-F05.T3 | integration |
| JOB-F05.A4 | Given a waiting period of 90 days on the post / When the person applies again after 30 days / Then the answer is 422 with JOB-B14 and the first possible date | JOB-F05.T4 | API |
| JOB-F05.A5 | Given an account aged 17 / When it calls submit / Then the answer is 403 and nothing is stored | JOB-F05.T5 | security |
| JOB-F05.A6 | Given a recruiter of another organization / When they request the snapshot / Then the answer is 404 | JOB-F05.T6 | security |
| JOB-F05.A7 | Given 400% zoom and keyboard only / When a person completes the form / Then every step, error and preview can be used | JOB-F05.T7 | accessibility |
| JOB-F05.A8 | Given the submission preview / When it opens / Then both sentences of JOB-F05.R10 are shown before "Submit" | JOB-F05.T8 | UI |
| JOB-F05.A9 | Given an application form / When the person adds a file as proof / Then the reminder about other people's data is shown before it is sent | JOB-F05.T9 | UI |
| JOB-F05.A10 | Given a submitted application nobody has opened, when the person replaces the file, then the employer sees the new file only | JOB-F05.T10 | security |

### JOB-F06 Application tracking

| Aspect | Specification |
| --- | --- |
| Objective | A candidate always knows the true state, the next step and who has to act |
| Users | Candidates |
| User story | JOB-F06.U1 As a candidate I see my real status in plain words and when to expect an answer.<br>JOB-F06.U2 As a candidate I withdraw without having to explain.<br>JOB-F06.U3 As a candidate I ask the employer to delete my application data |
| Preconditions | At least one draft or application |
| Trigger | Opening "Applications", or a status notification |
| Main flow | 1. The list groups applications: "Needs your action", "With the employer", "Finished", "Drafts".<br>2. The person opens one.<br>3. The page shows status, explanation, next step, reply date, history, messages, sent content and the post version.<br>4. They act: choose a time, take a test, answer an offer, write, withdraw |
| Alternative flows | Reply date passed: the page says so, and offers one polite reminder to the employer after 3 days.<br>Withdraw: optional reason; a separate choice to join the employer's talent pool (default no).<br>Finished: feedback if given, "Apply again" when possible, and "Ask to delete my application data" |
| Result | Status equals the last one sent by REC; every change is in the history with its time |
| Rules | JOB-B14, JOB-B17, JOB-B21, REC-B05, REC-B06 |
| Input | Withdrawal reason; reminder; deletion request |
| Output | List, detail, notifications, downloadable copy of the application |
| Permissions | `jobs.application.submit` on own records |
| Validation | Withdrawal is allowed while the application is `submitted`; one reminder per application in 14 days |
| Errors | Status service delayed: last known status with its time |
| Edge cases | Withdrawal and offer at the same moment: the first recorded change wins and the other party is told.<br>Job removed for fraud: the candidate is told what was shared, and gets safety advice.<br>Employer permanently banned after the appeal time, closed as insolvent, or its post removed for 30 days (config): JOB-F06.R10, with status `closed`, and the copy stays with the candidate.<br>Organization restricted: the application is paused (JOB-F06.R9).<br>Candidate account restricted: JOB-F06.R11. After permanent closure the neutral withdrawal of access control §3.2 applies |
| Depends on | JOB-F05, MSG-F03 |
| Integrations | INT-20, INT-36, INT-40; consumes IDN-V03, REC-V01, REC-V03, REC-V04, REC-V05, REC-V06; publishes JOB-V04 |
| Screens / Data / API | JOB-S05, JOB-S06 / JOB-E05, JOB-E06 / JOB-P23, JOB-P24, JOB-P28, JOB-P52, JOB-P53 |

| ID | The system must |
| --- | --- |
| JOB-F06.R1 | show only the values and wording in the candidate status table, and show a change within 60 seconds of its event |
| JOB-F06.R2 | show "Received" until a member of the hiring team opens the application, and never show "Being reviewed" for work done only by the system |
| JOB-F06.R3 | show the expected reply date from the post and mark it as passed when it is |
| JOB-F06.R4 | withdraw with at most two actions, close the open interviews, tests and offers of that application, inform the team, and stop the team from opening the résumé and contact details |
| JOB-F06.R5 | ignore an event that is older than the stored status |
| JOB-F06.R6 | keep the candidate's copy available after the employer's copy is deleted, until the candidate deletes it |
| JOB-F06.R7 | carry a deletion request for one finished application to the employer's records and confirm the result to the person within 30 days |
| JOB-F06.R8 | mark open applications "Paused by the candidate" when the person asks for account deletion; when the person cancels, remove the mark so that applications are as before (IDN-V03) |
| JOB-F06.R9 | pause every running application of a restricted organization: its members cannot open it or its résumé, contact the candidate, move, book, test, offer, decide or export; the candidate sees "This employer is under review", keeps status, sent content and messages, can withdraw or decline an offer, and cannot accept one until the restriction ends; booked interviews are cancelled, no new test starts (a running attempt may be finished), and reply, test and offer dates move by the paused days (REC-B06) |
| JOB-F06.R10 | conclude undecided applications as `no_decision` with status `closed` when the organization is permanently banned and the appeal time has ended, when it is closed as insolvent, or when its post has stayed removed for 30 days (config); cancel open interviews, tests and unanswered offers, keep accepted offers and the candidate's copy, and tell the candidate in neutral words within 24 hours |
| JOB-F06.R11 | let a candidate whose account is restricted answer an open offer or interview (access control §3.1), keep submitted applications, and show nothing about the restriction to the employer |
| JOB-F06.R12 | while an account deletion waits, stop reply, test and offer timers, refuse decisions and messages on the application, and move the open dates by the paused days when the person cancels |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F06.A1 | Given a new application nobody opened / When 5 days pass / Then the status is still "Received" | JOB-F06.T1 | integration |
| JOB-F06.A2 | Given an internal screening stage named "Keep warm" / When the candidate opens the page / Then they see "Being reviewed" and not the stage name | JOB-F06.T2 | API |
| JOB-F06.A3 | Given two status events arriving in the wrong order / When both are processed / Then the newer fact is shown | JOB-F06.T3 | integration |
| JOB-F06.A4 | Given a booked interview / When the candidate withdraws / Then the interview is cancelled, attendees are told and the pipeline shows "Withdrawn" | JOB-F06.T4 | E2E |
| JOB-F06.A5 | Given a deletion request for a finished application / When it is completed / Then the employer's copy has no personal data and the person has a confirmation | JOB-F06.T5 | integration |
| JOB-F06.A6 | Given an open application / When deletion is asked for and cancelled after 6 days / Then the mark is gone and stage and status are as before | JOB-F06.T6 | integration |
| JOB-F06.A7 | Given a restricted employer with a submitted application and an open offer / When a recruiter opens the application and the candidate accepts / Then both are refused, withdrawal still works, and after 6 days and a lifted restriction the answer date is 6 days later | JOB-F06.T7 | E2E |
| JOB-F06.A8 | Given a banned employer with a submitted application and a booked interview / When the ban becomes final / Then the interview is cancelled, the status is `closed`, the candidate keeps the copy and is told within 24 hours | JOB-F06.T8 | integration |
| JOB-F06.A9 | Given a suspended candidate with an open offer / When they accept with step-up / Then the acceptance is stored and nothing sent to the employer names the suspension | JOB-F06.T9 | security |
| JOB-F06.A10 | Given an application with a reply date / When account deletion is asked for and cancelled after 6 days / Then decisions and messages were refused meanwhile and the reply date is 6 days later | JOB-F06.T10 | integration |

### JOB-F07 Job recommendations

| Aspect | Specification |
| --- | --- |
| Objective | Suggest a few suitable jobs, with reasons the person can check and correct |
| Users | Signed-in adults who allow personal suggestions |
| User story | JOB-F07.U1 As a job seeker I get suggestions based on my goal and proof, with the reason.<br>JOB-F07.U2 As a job seeker I tell the system what is not for me |
| Preconditions | Consent `recommendations`; a goal, a preference or 3 skills |
| Trigger | Opening the job home or suggestions; a new matching post |
| Main flow | 1. The system selects open posts that meet the person's hard limits.<br>2. It orders them by goal, required skills and place.<br>3. Each suggestion shows up to 3 reasons and one gap.<br>4. The person saves, applies, hides, or says "Not this kind" with a reason |
| Alternative flows | No consent or too little data: recent posts for the chosen role and place, labelled "Not personalized".<br>Reset: all signals are deleted and suggestions start again |
| Result | Feedback changes the next list; it is not visible to employers |
| Rules | JOB-B19, JOB-B20, JOB-B22, JOB-B27 |
| Input | Goal, preferences, skills, saved and hidden jobs |
| Output | At most 20 suggestions a day |
| Permissions | Owner only |
| Validation | Feedback reason from a list |
| Errors | Service unavailable: the non-personalized list |
| Edge cases | A person who changes career gets jobs for the goal, not for the past role.<br>At least 1 of 5 suggestions comes from an employer or city the person has not opened (config), to avoid a narrow circle |
| Depends on | JOB-F02, PLT-F04, CAR-F01 |
| Integrations | INT-17, INT-37, INT-41; consumes CAR-V01, SKL-V02 |
| Screens / Data / API | JOB-S07 / JOB-E01, PLT-E06 / JOB-P30, JOB-P31 |

| ID | The system must |
| --- | --- |
| JOB-F07.R1 | show at least one true reason for each suggestion, naming the person's fact and the post's fact |
| JOB-F07.R2 | use only goal, preferences, skills, evidence, experience, and the person's own actions on jobs, and never protected characteristics or facts that stand in for them |
| JOB-F07.R3 | give only the non-personalized list from the first request after consent is withdrawn |
| JOB-F07.R4 | exclude hidden employers, jobs applied for and jobs outside the hard limits |
| JOB-F07.R5 | keep promoted posts out of the suggestion list |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F07.A1 | Given a goal "Data analyst" and proven SQL / When suggestions load / Then each one names the goal or the skill as a reason | JOB-F07.T1 | integration |
| JOB-F07.A2 | Given consent is withdrawn / When the page is reloaded / Then the list is labelled "Not personalized" | JOB-F07.T2 | integration |
| JOB-F07.A3 | Given "Too far away" feedback / When the next list is made / Then posts at that distance no longer appear | JOB-F07.T3 | unit |

### JOB-F08 Employer reviews

| Aspect | Specification |
| --- | --- |
| Objective | People learn what work and interviews are like from those who were there |
| Users | Eligible reviewers, readers, employers, moderators |
| User story | JOB-F08.U1 As a former employee I describe my work without being exposed.<br>JOB-F08.U2 As a job seeker I read fair, recent reviews.<br>JOB-F08.U3 As an employer I answer a review and report one that breaks a rule |
| Preconditions | Eligibility under JOB-B23 |
| Trigger | "Write a review" on an organization page, or a prompt 30 days after an interview process ends |
| Main flow | 1. The person picks work or interview review.<br>2. The system checks eligibility without telling the employer.<br>3. They rate fixed topics and write what was good and what should improve.<br>4. The system points out text that may identify them or others.<br>5. A moderator decides, with a target of 3 working days (config).<br>6. The review is published in the next weekly batch with role family, city group and year only |
| Alternative flows | Not eligible: the reason and how to verify employment.<br>Changes asked: the text returns with the quoted passage.<br>Employer reply: one reply, moderated, shown below the review.<br>Report by the employer: the review stays online during the check, unless it exposes a person |
| Result | Published review marked "Confirmed employee" or "Confirmed candidate" |
| Rules | JOB-B23, JOB-B24, JOB-B25 |
| Input | Form JOB-S09 |
| Output | Reviews, topic averages from 10 reviews upwards, employer replies |
| Permissions | `jobs.employer_review.create` for the author; `jobs.employer_review.respond` for the reply; staff moderate through TRS-F02 |
| Validation | Each text 50 to 3,000 characters; no names of private persons, contact details or confidential figures |
| Errors | Second review inside 12 months: link to edit the existing one |
| Edge cases | Small employer: with fewer than 10 confirmed members the author is warned that they may be recognized, and can delay publication by up to 90 days.<br>Employment later disputed: the review is suspended until CRD decides.<br>Author deletes the account: the review stays as "Former member" unless they withdraw it first |
| Depends on | CRD-F04, TRS-F02, TRS-F03 |
| Integrations | INT-35; consumes CRD-V03, REC-V02, TRS-V01, TRS-V02 |
| Screens / Data / API | JOB-S08, JOB-S09 / JOB-E07 / JOB-P32, JOB-P33, JOB-P34, JOB-P35, JOB-P36 |

| ID | The system must |
| --- | --- |
| JOB-F08.R1 | verify eligibility from CRD or REC records and store only the result, the type and the year |
| JOB-F08.R2 | keep the author's identity out of every response, export and notification that the employer can receive |
| JOB-F08.R3 | publish averages only from at least 10 published reviews, and show the count and period |
| JOB-F08.R4 | show reviews newest first and state the order; no paid option may change it |
| JOB-F08.R5 | inform author and employer of a removal decision with the rule, and offer an appeal to both |
| JOB-F08.R6 | Keep the published version of an employer review visible while an edit is reviewed, and let an employer edit and resubmit a refused reply (GAP-475) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F08.A1 | Given a person without a confirmed link to the employer / When they submit / Then the answer is 422 with JOB-B23 | JOB-F08.T1 | API |
| JOB-F08.A2 | Given a published review / When an organization owner reads it through any interface / Then no field identifies the author | JOB-F08.T2 | security |
| JOB-F08.A3 | Given 9 published reviews / When a visitor opens the page / Then reviews are readable and no average is shown | JOB-F08.T3 | unit |
| JOB-F08.A4 | Given a removed review and a successful appeal / When the action is reversed / Then the review is visible again with its original date | JOB-F08.T4 | integration |
| JOB-F08.A5 | Given a published review with a pending edit, when a visitor opens it, then the published version is shown | JOB-F08.T5 | integration |

### JOB-F09 Pay insight

| Aspect | Specification |
| --- | --- |
| Objective | Show what a role pays, how sure the figure is, and where it comes from |
| Users | Job seekers, employers |
| User story | JOB-F09.U1 As a job seeker I compare an offer with the market.<br>JOB-F09.U2 As an employer I set a fair range before posting |
| Preconditions | Enough data under JOB-B25 |
| Trigger | Opening "Pay", a link from a job, the post editor or an offer comparison |
| Main flow | 1. The person chooses role, place and experience band.<br>2. The system shows lower quartile, median and upper quartile, per source.<br>3. It shows sample size, date range and method.<br>4. The person may add their own pay in private |
| Alternative flows | Too little data: the next wider group (state, then country; then role family) is offered and named.<br>Contributor withdraws: the report leaves the next calculation |
| Result | Figures change once a week, so that single additions cannot be traced |
| Rules | JOB-B20, JOB-B25 |
| Input | Role, place, experience; own report: pay, period, role, city, employer, year |
| Output | Figures for "Ranges in job posts" and "Reported by people", never mixed into one |
| Permissions | `jobs.pay_insight.read`; `jobs.pay_report.create` for own reports |
| Validation | Amount between limits per country (config); one report per job and year |
| Errors | "We cannot show a figure for this group because too few people contributed" |
| Edge cases | Outliers are excluded by a published method and stay visible to their author.<br>One employer supplies more than half of a group: the group is widened.<br>Groups are never mixed across currencies |
| Depends on | JOB-F01, PLT-F09, IDN-F07 |
| Integrations | INT-37, INT-43; consumes JOB-V01 |
| Screens / Data / API | JOB-S10 / JOB-E08, JOB-E02 / JOB-P37, JOB-P38, JOB-P39 |

For "Ranges in job posts" the floor counts posts instead of people: at least 10 posts from at least 3 employers.

| ID | The system must |
| --- | --- |
| JOB-F09.R1 | apply the floor of JOB-B25 to every figure, every combination of filters and every download |
| JOB-F09.R2 | show source, count rounded down to the nearest 5, period and method beside each figure |
| JOB-F09.R3 | use an accepted offer's pay only with the candidate's separate consent |
| JOB-F09.R4 | recalculate weekly and leave out withdrawn reports in the next run |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F09.A1 | Given 9 reports for a role in a city / When it is requested / Then no figure is returned and the wider group is offered | JOB-F09.T1 | unit |
| JOB-F09.A2 | Given 12 reports from 2 employers / When it is requested / Then no figure is returned | JOB-F09.T2 | unit |
| JOB-F09.A3 | Given two groups that differ by one person / When both are requested / Then one is suppressed, so the difference reveals nobody | JOB-F09.T3 | security |
| JOB-F09.A4 | Given a withdrawn report / When the weekly run ends / Then the figure no longer includes it | JOB-F09.T4 | integration |

### JOB-F10 Job promotion

| Aspect | Specification |
| --- | --- |
| Objective | An employer can buy visibility without harming the quality of search |
| Users | `recruiter`, `billing_manager` |
| User story | JOB-F10.U1 As a recruiter I promote an urgent job for a fixed price and see the result.<br>JOB-F10.U2 As a job seeker I can tell which results are paid |
| Preconditions | Post is open |
| Trigger | "Promote" on a post |
| Main flow | 1. The recruiter picks a package: number of days and audience by role and place.<br>2. The page shows price, tax, what the label looks like and what promotion does not change.<br>3. They pay through PAY.<br>4. The campaign starts when payment is confirmed.<br>5. The report shows impressions, opens and applications |
| Alternative flows | Post pauses: the campaign pauses and unused days are kept.<br>Post closes early or is removed: unused days are refunded for the part not delivered (GEN-B47) |
| Result | Labelled placement for the bought days |
| Rules | JOB-B22 |
| Input | Package, start date |
| Output | Campaign, order, report |
| Permissions | `jobs.promotion.manage` |
| Validation | One active campaign per post; end date not after the closing date |
| Errors | Payment failed: the campaign waits 24 hours and is then cancelled |
| Edge cases | More campaigns than places: places rotate evenly by the hour, and price never decides order.<br>A person who hid the employer never sees its promotion |
| Depends on | JOB-F01, PAY-F02 |
| Integrations | INT-39; consumes PAY-V01, PAY-V02, JOB-V02; INT-56 |
| Screens / Data / API | JOB-S01, JOB-S15 / JOB-E10 / JOB-P40, JOB-P41, JOB-P42 |

| ID | The system must |
| --- | --- |
| JOB-F10.R1 | show the text "Promoted" on every paid placement, before the title in reading order for screen readers |
| JOB-F10.R2 | apply JOB-B22 to every result page, including after filtering and paging |
| JOB-F10.R3 | start a campaign only after PAY-V01 and start it once when the event repeats |
| JOB-F10.R4 | target only by role, skill and place, never by age, sex or other protected facts |
| JOB-F10.R5 | report results as counts, with person groups under 10 hidden |
| JOB-F10.R6 | Give a paid promotion with a future date the state scheduled, start it on the date, and refund it in full when cancelled before the start (GAP-477) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F10.A1 | Given 25 results and 8 matching campaigns / When the page loads / Then at most 5 are promoted, never two within 5 consecutive places | JOB-F10.T1 | unit |
| JOB-F10.A2 | Given a promoted post / When a person views its fit / Then the fit equals that of the same post without promotion | JOB-F10.T2 | integration |
| JOB-F10.A3 | Given PAY-V01 is delivered twice / When both are processed / Then one campaign period is used | JOB-F10.T3 | integration |
| JOB-F10.A4 | Given a campaign for a post that closes / When it closes / Then the promotion ends within 5 minutes and one refund for unused days is requested | JOB-F10.T4 | integration |
| JOB-F10.A5 | Given a scheduled promotion, when the recruiter cancels it before the start, then the full amount is refunded | JOB-F10.T5 | integration |

### JOB-F11 Referrals

| Aspect | Specification |
| --- | --- |
| Objective | Make personal knowledge of a candidate visible, honest and accountable |
| Users | Job seekers, and members of the hiring organization |
| User story | JOB-F11.U1 As a job seeker I ask someone I know at the company for a referral.<br>JOB-F11.U2 As an employee I refer a person and say how I know their work.<br>JOB-F11.U3 As a recruiter I see who referred whom, and why |
| Preconditions | The two people are connected; the employee is a member of the hiring organization; the employer allows referrals |
| Trigger | "Ask for a referral" on a job, or "Refer someone" by the employee |
| Main flow | 1. The candidate chooses a connection and writes a short request.<br>2. The employee sees the job and the parts of the profile the candidate shares.<br>3. They agree, state the relationship, the period and what they know from their own experience, and declare any family or financial tie.<br>4. The candidate sees the statement and applies with it.<br>5. The recruiter sees the statement beside the application |
| Alternative flows | Decline: the candidate hears "Not able to refer you" without a reason.<br>No answer in 14 days: the request expires.<br>Employee leaves the organization: the statement stays with its date and "No longer works here" |
| Result | One referral linked to one application |
| Rules | JOB-B16, JOB-B26 |
| Input | Request text; relationship, period, statement, declaration |
| Output | Referral status for both people; the outcome only as "Hired" or "Finished", if the candidate agrees |
| Permissions | `jobs.referral.request` for the candidate; `jobs.referral.create` for the member; `jobs.referral.manage` for the employer's rules |
| Validation | Statement 50 to 1,000 characters; at most 5 open requests per candidate and 10 referrals per employee in 90 days (config) |
| Errors | Limit reached: the date on which another is possible |
| Edge cases | Two employees refer the same person for one job: the candidate picks one.<br>Report of a paid referral: the referral is suspended and TRS reviews it.<br>Referrer is also the hiring manager or an interviewer: the conflict is shown to the recruiter and on that person's scorecard |
| Depends on | SOC-F01, JOB-F05, ORG-F02 |
| Integrations | INT-19, INT-35, INT-40; consumes ORG-V03, SOC-V03 |
| Screens / Data / API | JOB-S02, JOB-S11 / JOB-E09 / JOB-P43, JOB-P44, JOB-P45, JOB-P49 |

| ID | The system must |
| --- | --- |
| JOB-F11.R1 | accept a referral only from a person with an active membership of the hiring organization at that time |
| JOB-F11.R2 | show the candidate the full statement before it is attached to an application |
| JOB-F11.R3 | leave the place of a referred application in every list unchanged and show the referral as a labelled fact |
| JOB-F11.R4 | require the declaration of family or financial ties and show it to the recruiter |
| JOB-F11.R5 | suspend a referral during a trust review and tell the recruiter only that it is under review |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F11.A1 | Given an employee whose membership ended yesterday / When they give a referral / Then the answer is 422 with JOB-B26 | JOB-F11.T1 | API |
| JOB-F11.A2 | Given a referred and an earlier unreferred application / When the recruiter opens the default list / Then the earlier one is first | JOB-F11.T2 | integration |
| JOB-F11.A3 | Given a declined request / When the candidate opens it / Then no reason and no other activity of the employee is shown | JOB-F11.T3 | security |

### JOB-F12 External job distribution and import

| Aspect | Specification |
| --- | --- |
| Objective | An employer maintains a job once, and people never see it twice |
| Users | `recruiter`, partners |
| User story | JOB-F12.U1 As an employer I send open posts to chosen channels and withdraw them everywhere at once.<br>JOB-F12.U2 As an employer I bring posts from my hiring system.<br>JOB-F12.U3 As a job seeker I know where an imported job comes from |
| Preconditions | A connected channel or feed; verified organization |
| Trigger | Publishing with channels selected; a feed run; a partner request |
| Main flow | 1. An admin connects a channel or feed and maps fields.<br>2. For distribution the open post is sent, and its state per channel is shown.<br>3. For import each item is matched, checked and shown as new, changed, duplicate or refused.<br>4. New items become drafts, or open directly if the admin allowed it and all checks pass |
| Alternative flows | Channel refuses: the reason and a retry.<br>Missing pay or skills: a draft with the missing fields.<br>Item absent from two feed runs in a row: the post is closed and the recruiter told; if that would close more than 30% and at least 10 posts (config), the run stops and asks |
| Result | One post per real opening, with source and external links |
| Rules | JOB-B01, JOB-B03, JOB-B04, JOB-B05, JOB-B28 |
| Input | Connection through PLT-F10, field mapping, feed address |
| Output | External postings, import report |
| Permissions | `jobs.distribution.manage` with step-up to connect; `jobs.posting.publish` to distribute; `API:jobs.write` for partners |
| Validation | Feed at most 5,000 items per run (config); `https` only |
| Errors | Feed unreachable: 3 attempts, then a notice; existing posts are not changed |
| Edge cases | Same job from two feeds: matched by external reference, then by organization, role, place and text that is at least 90% alike (config); doubtful matches wait for a person.<br>Application by external link: the page says that the application leaves TalentSphere and is not tracked |
| Depends on | JOB-F01, PLT-F10 |
| Integrations | INT-53; consumes JOB-V01, JOB-V02, JOB-V05 |
| Screens / Data / API | JOB-S14, JOB-S16 / JOB-E11 / JOB-P46, JOB-P47, JOB-P48, JOB-P50 |

| ID | The system must |
| --- | --- |
| JOB-F12.R1 | ask every channel to remove a post within 15 minutes after it is paused, closed or removed, and show a failure until it is solved |
| JOB-F12.R2 | create at most one post per external reference and organization, however often the item is delivered |
| JOB-F12.R3 | apply all publishing checks to imported items and report the result for each item |
| JOB-F12.R4 | show "From" and the source name on an imported post, and say before leaving that the application continues elsewhere |
| JOB-F12.R5 | Create a new linked draft when a closed external reference reappears, and refuse and report a feed change to a field that the post locks (GAP-469) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F12.A1 | Given the same feed delivered twice / When both runs end / Then the number of posts is unchanged after the second | JOB-F12.T1 | integration |
| JOB-F12.A2 | Given a post live on two channels / When it closes / Then both receive a removal request within 15 minutes | JOB-F12.T2 | integration |
| JOB-F12.A3 | Given an item with a candidate fee / When it is imported / Then it is refused and named in the report | JOB-F12.T3 | integration |
| JOB-F12.A4 | Given a partner without `jobs.write` / When it sends an item / Then the answer is 403 | JOB-F12.T4 | security |
| JOB-F12.A5 | Given a closed imported post, when the same reference reappears, then a new draft links to the old post | JOB-F12.T5 | integration |

## REC: Recruitment

Recruitment gives an employer one record per opening and one record per candidate, from the first look to the accepted offer. Its value is fairness that can be shown: the same questions, independent feedback, a named decider, a reason and an answer for everyone. REC decides stages, interviews, decisions and offers. It does not score tests (ASM), publish posts (JOB), carry messages (MSG) or run employment after the hire (ORG and external HR systems).

### REC business rules

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| REC-B01 | Every post has one hiring record (requisition) with its team and stages. From R1 it is created with the post; from R4 an organization may require approval before posting | One place for access and history |
| REC-B02 | Every stage change names the person who made it and the time. The system itself may only create a record in the first stage, record facts sent by the candidate, and mark a record closed under JOB-B21 | Accountability |
| REC-B03 | No rule, test result, answer or model output rejects a person or sorts people into an order of merit | Shared decision; GEN-B20 |
| REC-B04 | A rejection needs a named person, a reason from the list and, when "Other" is chosen, a text. Computed advice can never be the only reason | GEN-B20, GEN-B21 |
| REC-B05 | The candidate's status follows the stage type (INT-20). A decision can be undone for 10 minutes (config) and a rejection message can be delayed by 3 days at most (config). Until then the candidate sees "Decision being made" | True and calm information |
| REC-B06 | Every candidate gets an answer. Reminders go to the recruiter 3 days before the reply date, on it, and weekly after it; to the hiring manager 7 days after it; and after 14 days without any change (config). A staff change or a hold never moves the reply date. While an application is paused, because the candidate asked for account deletion or the organization is restricted, reminders and reply, test and offer dates stop, and move by the paused days when the pause ends | Silence is the main complaint this product answers |
| REC-B07 | A bulk action covers at most 100 candidates of one job (config) and shows the list and the effect first. Offers and hires are never made in bulk. A bulk rejection needs one common reason, only candidates opened by a team member, and `recruiter` or `agency_recruiter`; it runs after a 10-minute undo period | Speed without careless harm |
| REC-B08 | A knock-out answer marks the candidate "Check needed". A person reads the answer and confirms or overrides it. The candidate is told on the form which answers matter | People misread questions; consequential decisions stay human |
| REC-B09 | All candidates for a post get the same screening questions. Questions on protected characteristics, current pay, health, family plans or criminal record beyond a stated legal need are refused | Equal treatment |
| REC-B10 | Tests must relate to a required skill, state their length before starting, and take at most 90 minutes in one test and 180 minutes in total for one job (config). Work that the employer would use is not a test and must be paid through FRL | Proportion; no free labour |
| REC-B11 | A candidate may ask for adjustments at any time without giving a diagnosis. Requests for tests go only to ASM. Requests for interviews are read only by the adjustment contact; interviewers see the arrangement, not the reason. A request never counts in a decision | Access and privacy; class P4 |
| REC-B12 | Interviews are proposed with at least 24 hours of notice (config) and shown in each person's own time zone. The candidate gets at least 3 times when possible and may ask twice for other times without giving a reason | Fair chance to attend |
| REC-B13 | A no-show is recorded by a person after 15 minutes (config). A candidate can state what happened within 5 days. A missed interview by the employer never counts against the candidate, who is offered a new time first | Technical failure is not a lack of interest |
| REC-B14 | Scorecard topics are fixed before the first interview of a job. An interviewer sees others' scorecards only after submitting their own. No average or total is calculated | Independent judgement |
| REC-B15 | A final decision needs all requested scorecards, or a written reason why it was made without them. A person with a declared family or financial tie to the candidate cannot decide or approve | Structured evidence; GEN-B35 |
| REC-B16 | Notes, reasons and scorecards must be about the job. The form warns about protected topics. A candidate gets shared feedback, and on a data request everything written about them that the law lets them see | People write more carefully when it can be read |
| REC-B17 | An offer needs approval by a different person if the organization's policy says so (default: on when a second person can approve). In a one-person company it is sent with step-up and recorded as "No second approver" | Prevents mistakes and false offers; GEN-B35 |
| REC-B18 | A sent offer is fixed. A change creates a new version that replaces the earlier one. A candidate has at most one open offer for one application | The candidate must know what is valid |
| REC-B19 | An offer stays open at least 3 days; default 7 (config). Its date can be extended, never shortened | No pressure |
| REC-B20 | Only the candidate accepts, with step-up. The first recorded act among accept, decline and withdraw counts | Nobody can be bound by another |
| REC-B21 | An open offer can be withdrawn with step-up and a reason that the candidate sees. After acceptance it can be ended only with a reason from a list and a second person, and the candidate is told of legal help. In an organization with only one active member the end is recorded as "No second person" after step-up and takes effect 24 hours later (config). Both count in the employer's record when at least 10 offers exist | Withdrawn offers do serious harm |
| REC-B22 | Search finds only adults with the consent `recruiter_discovery` and an active setting. The current employer and blocked organizations never see the person. Contact details stay hidden until the person agrees | Shared decision; opt-in |
| REC-B23 | Contact limits: one first message and one follow-up after 5 working days per person and organization in 90 days; 30 first messages per recruiter and day; 10 per person and week from all employers (all config). A refusal ends contact by that organization for 12 months | Respect; keeps the channel useful |
| REC-B24 | A talent pool holds only people who agreed to that organization's pool. Consent lasts 12 months (config) and can be ended in one action | Purpose limits |
| REC-B25 | An agency may send a person to a client only after the person confirmed that client and job. A confirmed submission gives the agency ownership for that client for 180 days (config). The first confirmed submission counts. A direct application within the last 180 days comes before any agency | Consent, and one clear rule in disputes |
| REC-B26 | Figures about groups follow the floor of 10 people. Equality answers are voluntary, stored apart from the application, never visible per person, and never used in a decision | GEN-B63 |
| REC-B27 | Hiring data is kept 24 months after the application closes, then anonymized. A candidate can ask for earlier deletion; a legal hold is told to the person when the law allows it | RT-HIRE; [OD-07](../../05-project-management/RISKS_AND_OPEN_DECISIONS.md) |
| REC-B28 | A hire is handed over once, after a person has checked every field. Scorecards, notes, test results and adjustments are never sent | INT-51; data minimum |
| REC-B29 | A change of workflow settings applies to jobs created later. A running job changes only when its recruiter accepts the new version, and no candidate loses a stage | Equal treatment within one job |

### REC life cycles

Requisition:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> pending_approval: submitted
  draft --> approved: no approval needed
  pending_approval --> approved: all approvers agree
  pending_approval --> draft: sent back with a reason
  pending_approval --> refused: refused with a reason
  approved --> on_hold: paused
  on_hold --> approved: resumed
  approved --> filled: openings filled
  filled --> approved: accepted offer ended before start
  approved --> cancelled: need ended
  on_hold --> cancelled: need ended
```

Candidate record:

```mermaid
stateDiagram-v2
  [*] --> active: application received
  active --> on_hold: person, with next update date
  on_hold --> active: person
  active --> rejected: decision sent
  on_hold --> rejected: decision sent
  active --> hired: offer accepted
  active --> offer_closed: offer declined, expired or withdrawn
  hired --> offer_closed: ended before start
  offer_closed --> active: person continues
  offer_closed --> rejected: decision sent
  rejected --> active: person reopens, candidate told
  active --> withdrawn: candidate
  on_hold --> withdrawn: candidate
  withdrawn --> active: campus participation restored, employer told
  active --> lapsed: 30 days after post closed
  on_hold --> lapsed: 30 days after post closed
```

Interview:

```mermaid
stateDiagram-v2
  [*] --> proposed: times offered
  [*] --> scheduled: time agreed in advance
  proposed --> scheduled: candidate chooses
  proposed --> proposed: other times offered
  proposed --> expired: no answer after two reminders
  expired --> proposed: offered again
  scheduled --> proposed: move asked
  scheduled --> completed: held
  scheduled --> no_show: recorded by a person
  no_show --> proposed: new time offered
  proposed --> cancelled: either side
  scheduled --> cancelled: either side
```

Scorecard:

```mermaid
stateDiagram-v2
  [*] --> requested: interview held
  requested --> draft: started
  draft --> submitted: interviewer submits
  submitted --> amended: correction, first text kept
  requested --> waived: hiring manager, with a reason
  draft --> waived: hiring manager, with a reason
```

Hiring decision:

```mermaid
stateDiagram-v2
  [*] --> recorded: named person
  recorded --> undone: within undo period
  recorded --> sent: undo period or delay over
  sent --> corrected: later decision replaces it
```

Offer:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> pending_approval: submitted
  draft --> approved: no approval needed
  pending_approval --> approved: approved
  pending_approval --> draft: sent back
  approved --> draft: edited before sending
  approved --> sent: sent to candidate
  sent --> accepted: candidate
  sent --> declined: candidate
  sent --> expired: date passed
  sent --> withdrawn: employer
  sent --> superseded: new version sent
  accepted --> ended: either side before start
```

Pool member: `invited` → `active`, `declined` or `expired` (30 days without an answer); `active` → `left` (person or organization) or `expired` (consent ended); `expired` → `invited` when asked again under REC-B23. Outreach message: `queued` → `sent` or `stopped`; `sent` → `interested`, `declined` or `no_answer` (21 days).

Client engagement: `proposed` → `active` (client accepts) or `refused`; `active` → `ended`. Candidate submission:

```mermaid
stateDiagram-v2
  [*] --> awaiting_candidate: agency or recruiter names client and job
  awaiting_candidate --> confirmed: candidate applies through it
  awaiting_candidate --> declined: candidate
  awaiting_candidate --> expired: 14 days
  confirmed --> ownership_ended: 180 days or withdrawn consent
```

Interview adjustment: `requested` → `arranged`, `partly_arranged` or `not_possible` (the last two with a reason and an alternative) → `closed`. The states `requested` and `arranged` can also move to `withdrawn`.

### Stage types and rejection reasons

Every stage has one type: `new`, `screening`, `assessment`, `interview`, `decision`, `offer`, `hired`, `closed`. The default pipeline of R1 is New, Screening, Interview, Decision, Offer. Assessment is added in R2.

| Reason code | Wording the candidate receives by default |
| --- | --- |
| `requirement_not_met` | A required skill or qualification was not shown. The requirement is named |
| `right_to_work` | The right to work that the job needs was not confirmed |
| `availability` | The start date or hours did not match |
| `stronger_match` | Another candidate showed more of what this job needs |
| `position_filled` | The job was filled before your application was decided |
| `job_cancelled` | The employer stopped hiring for this job |
| `no_response` | You did not answer after two reminders |
| `integrity_confirmed` | A review confirmed a breach of the test rules. The appeal way is named |
| `other` | The text written by the employer |

### REC-F01 Requisitions and approval

| Aspect | Specification |
| --- | --- |
| Objective | Headcount, pay band and team are agreed before candidates invest time |
| Users | `hiring_manager`, `recruiter`, approvers |
| User story | REC-F01.U1 As a hiring manager I ask for a role with a reason and a pay band.<br>REC-F01.U2 As an approver I decide with the cost and purpose in view.<br>REC-F01.U3 As a recruiter I start a post from an approved requisition without retyping |
| Preconditions | Organization policy "Approval before posting" is on; units exist |
| Trigger | "New requisition", or a leaver replaced |
| Main flow | 1. The manager enters role, unit, openings, reason, pay band, target date and team.<br>2. They submit; the approval chain is shown with names.<br>3. Approvers decide in order.<br>4. After the last approval the recruiter creates the post from it.<br>5. The requisition fills when accepted offers equal openings |
| Alternative flows | Sent back: returns to draft with the question.<br>Refused: ends with the reason and can be copied.<br>Approver absent: a delegate under IDN-F06, or a reminder after 3 working days and the next level after 7 (config).<br>Post above the approved band: new approval of the difference |
| Result | An approved need that limits openings and pay of post and offers |
| Rules | REC-B01, REC-B15 |
| Input | Form REC-S02 |
| Output | Requisition, approval history |
| Permissions | `recruitment.requisition.create`, `recruitment.requisition.read`, `recruitment.requisition.approve`, `recruitment.team.manage` |
| Validation | Openings 1 to 500; band upper bound at least the lower; 1 to 5 approvers, none of them the requester |
| Errors | Own request: "You asked for this role, so someone else must approve it" |
| Edge cases | Band changed after approval: approval starts again.<br>All approvers left: the owner is asked to name one.<br>Organization without the policy: the record is approved at creation and this screen shows only team and openings |
| Depends on | ORG-F03 |
| Integrations | INT-38, INT-40; consumes ORG-V03 |
| Screens / Data / API | REC-S02 / REC-E01, REC-E02 / REC-P01, REC-P02, REC-P03, REC-P04, REC-P05, REC-P06, REC-P07 |

| ID | The system must |
| --- | --- |
| REC-F01.R1 | refuse publishing of a linked post until the requisition is approved, if the policy is on |
| REC-F01.R2 | refuse a decision by the requester and record name, time and reason for every other decision |
| REC-F01.R3 | ask for a new approval when openings or the pay band rise after approval |
| REC-F01.R4 | mark the requisition filled when accepted offers equal openings, and offer to close the post and answer the remaining candidates |
| REC-F01.R5 | reduce the filled count and return the requisition to `approved` when an accepted offer ends before the start, without a new approval if openings and pay band are unchanged |
| REC-F01.R6 | Show the affected post, candidates and open offers before a requisition is held or cancelled, and require a choice to keep or withdraw each open offer (GAP-463) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F01.A1 | Given a chain of two approvers / When both approve / Then the state is `approved` and a post can be published | REC-F01.T1 | integration |
| REC-F01.A2 | Given the requester is also an approver / When they approve / Then the answer is 422 and nothing changes | REC-F01.T2 | security |
| REC-F01.A3 | Given an approved band up to INR 1,200,000 / When it is raised / Then the state returns to `pending_approval` and the open post keeps its old range | REC-F01.T3 | integration |
| REC-F01.A4 | Given one opening that is filled / When the candidate ends the offer before the start / Then the requisition is `approved` with none filled and a new offer can be prepared | REC-F01.T4 | integration |
| REC-F01.A5 | Given a requisition with one open offer, when a manager cancels it, then nothing changes until a choice is made for the offer | REC-F01.T5 | E2E |

### REC-F02 Hiring pipeline

| Aspect | Specification |
| --- | --- |
| Objective | The team sees where each candidate stands and what to do next |
| Users | `recruiter`, `hiring_manager`, `agency_recruiter` |
| User story | REC-F02.U1 As a recruiter I see new candidates and move them with their history kept.<br>REC-F02.U2 As a recruiter I act on many candidates at once without mistakes.<br>REC-F02.U3 As a hiring manager I read what the candidate sent, in the order it arrived |
| Preconditions | Open or closed post with candidates; membership of the hiring team |
| Trigger | A new application; opening a job |
| Main flow | 1. JOB-V03 creates one record in the first stage.<br>2. The recruiter opens the board or list. The default order is oldest application first.<br>3. They open a candidate: snapshot, answers, evidence, history, notes.<br>4. They move the candidate; the team and, where it changes, the candidate status are updated.<br>5. The history shows who, when, from, to |
| Alternative flows | Hold: needs a date for the next update to the candidate.<br>Bulk: select, choose action, check the list and the effect, confirm; excluded people are listed with the cause.<br>Add by hand: the person gets an invitation to confirm (REC-E14); a record opens only after they apply.<br>Reopen after rejection: needs a reason and informs the candidate |
| Result | One current stage for each candidate and a complete history |
| Rules | REC-B01, REC-B02, REC-B03, REC-B05, REC-B07, REC-B16, REC-B27 |
| Input | Stage, note, hold date, selection |
| Output | Board, list, candidate page, history |
| Permissions | `recruitment.candidate.read`, `recruitment.candidate.move`, `recruitment.candidate.comment`, `recruitment.candidate.create`, `recruitment.candidate.export`; `jobs.application.read` for the snapshot |
| Validation | Target stage belongs to the job; note at most 5,000 characters; hold date within 30 days |
| Errors | Someone else moved the candidate: "Asha moved this candidate to Interview at 10:42. Your move was not made." with both choices |
| Edge cases | Candidate withdraws during a move: the withdrawal wins and the résumé closes.<br>Two applications of one person to different jobs of the team: a link is shown, records stay separate.<br>Member leaves the team: access ends with the next request.<br>Bulk job half done when a colleague moves one person: that person is skipped and listed |
| Depends on | JOB-F05 |
| Integrations | INT-19, INT-20, INT-24, INT-37; consumes JOB-V02, JOB-V03, JOB-V04, SKL-V02; publishes REC-V01 |
| Screens / Data / API | REC-S01, REC-S03, REC-S04, REC-S20 / REC-E01, REC-E02, REC-E03, REC-E04, REC-E05, REC-E14 / REC-P08, REC-P09, REC-P10, REC-P11, REC-P12, REC-P13, REC-P61, REC-P67 |

| ID | The system must |
| --- | --- |
| REC-F02.R1 | create exactly one candidate record for each application within 60 seconds of submission |
| REC-F02.R2 | offer the orders "received" (default, oldest first), "last activity" and "name", and never an order by fit, score or referral |
| REC-F02.R3 | refuse a move based on an old version and show who changed the record |
| REC-F02.R4 | show a bulk preview with the number, the people excluded and the message they will get, and run it with a per-person result |
| REC-F02.R5 | record the first opening of an application by a team member and send the status `in_review` |
| REC-F02.R6 | allow undo of a move for 10 minutes and send no candidate message before that |
| REC-F02.R7 | hide résumé and contact details within 60 seconds after withdrawal |
| REC-F02.R8 | log every opening of a candidate page and every export with person and reason |
| REC-F02.R9 | refuse to reopen a record when the person has a newer submitted application for the same post, and link to that record for people who may see it |
| REC-F02.R10 | reopen a rejected record the same way whether or not the candidate has an unsent draft for the post: the reopened application is the one kept, the draft cannot be submitted while it is active and stays readable to the candidate until its normal end (JOB-F05.R1), the candidate is told, and nothing sent to the employer mentions a draft |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F02.A1 | Given JOB-V03 is delivered three times / When all are processed / Then one candidate record exists | REC-F02.T1 | integration |
| REC-F02.A2 | Given two recruiters open one candidate / When both move them / Then the first move stands and the second gets 412 with the name and time | REC-F02.T2 | integration |
| REC-F02.A3 | Given 60 selected people of whom 2 were never opened / When bulk rejection is previewed / Then 58 are included and 2 listed as not opened | REC-F02.T3 | API |
| REC-F02.A4 | Given a hiring manager / When they call bulk rejection / Then the answer is 403 | REC-F02.T4 | security |
| REC-F02.A5 | Given an organization owner outside the team / When they open the candidate / Then the answer is 404 | REC-F02.T5 | security |
| REC-F02.A6 | Given a keyboard user on the board / When they use the card menu / Then they can move a candidate without dragging and the result is announced | REC-F02.T6 | accessibility |
| REC-F02.A7 | Given a rejected candidate who applied again / When a recruiter reopens the old record / Then the answer is 409 with the newer record and nothing changes | REC-F02.T7 | API |
| REC-F02.A8 | Given a rejected candidate with a new draft / When the record is reopened / Then the candidate is told the draft is set aside and nothing sent to the employer mentions a draft | REC-F02.T8 | security |

### REC-F03 Screening

| Aspect | Specification |
| --- | --- |
| Objective | Check hard requirements quickly, with a person reading each doubtful case |
| Users | `recruiter`, `hiring_manager` |
| User story | REC-F03.U1 As a recruiter I set questions with the answers the job needs.<br>REC-F03.U2 As a recruiter I check each flagged answer before anything happens to the candidate |
| Preconditions | Questions are part of the post version |
| Trigger | Editing a post; a new application with a flagged answer |
| Main flow | 1. The recruiter adds questions: yes or no, one choice, several choices, number, date, short text.<br>2. For hard requirements they mark the answers needed and state why.<br>3. Applications arrive; answers that miss a hard requirement are marked "Check needed".<br>4. The recruiter opens the queue, reads the answer beside the résumé and evidence.<br>5. They confirm "Requirement not met", which opens a rejection draft, or override with a note |
| Alternative flows | Unclear answer: ask the candidate in the thread; the mark stays.<br>Résumé contradicts the answer: both are shown, without a conclusion.<br>AI summary (R2, PLT-F07): labelled, lists sources and unknowns, and can be hidden |
| Result | Every flag is resolved by a named person |
| Rules | REC-B03, REC-B04, REC-B08, REC-B09, REC-B16 |
| Input | Questions with type, options, needed answer and reason |
| Output | Screening queue, resolved flags |
| Permissions | `recruitment.screening.manage` for questions; `recruitment.candidate.move` to override; `recruitment.candidate.reject` to reject |
| Validation | At most 10 questions, 3 of them knock-out; question 10 to 300 characters; reason required for a knock-out |
| Errors | Refused topic: "Ask only whether the person can do the task, not about health", with an example |
| Edge cases | Optional question left open: shown as "Not answered", no flag.<br>Candidate corrects an answer by message: both are kept and the flag stays for the person to resolve |
| Depends on | REC-F02 |
| Integrations | INT-19, INT-42 |
| Screens / Data / API | JOB-S13, REC-S03, REC-S04, REC-S05 / JOB-E02, JOB-E06, REC-E04 / REC-P08, REC-P14 |

| ID | The system must |
| --- | --- |
| REC-F03.R1 | flag, and never move or reject, a candidate whose answer misses a hard requirement |
| REC-F03.R2 | tell the candidate beside a knock-out question that the answer matters and that a person checks it |
| REC-F03.R3 | refuse questions on the list of REC-B09 before the post is published |
| REC-F03.R4 | store who confirmed or overrode each flag, when, and the note |
| REC-F03.R5 | leave status and order unchanged for flagged candidates until a person acts |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F03.A1 | Given a "No" to a licence question / When the application arrives / Then it is in "Check needed" and the candidate still sees "Received" | REC-F03.T1 | integration |
| REC-F03.A2 | Given a flagged candidate / When no person acts for 60 days / Then no rejection exists | REC-F03.T2 | integration |
| REC-F03.A3 | Given a question "Are you married?" / When the post is checked / Then it is a "fix" finding | REC-F03.T3 | unit |
| REC-F03.A4 | Given an override / When the history is opened / Then it names the person, time and note | REC-F03.T4 | API |

### REC-F04 Candidate assessment

| Aspect | Specification |
| --- | --- |
| Objective | See relevant skill under fair conditions, with no more effort than needed |
| Users | `recruiter`, `hiring_manager`, candidates |
| User story | REC-F04.U1 As a recruiter I send a test that fits the job and see the result by skill.<br>REC-F04.U2 As a candidate I know length, purpose and rules before I start, and can ask for adjustments.<br>REC-F04.U3 As a candidate I reuse a recent result instead of repeating a test |
| Preconditions | Published assessment version; active candidate |
| Trigger | "Send a test" for one person or a stage |
| Main flow | 1. The recruiter chooses a test. The page shows skills covered, length and time already asked from candidates of this job.<br>2. They set the due date (default 7 days) and allow reuse.<br>3. The candidate sees reason, length, rules, retention and "Ask for adjustments".<br>4. They accept and take it in ASM.<br>5. The recruiter sees the state, then the result by skill with conditions and limits.<br>6. A person decides the next step |
| Alternative flows | Decline: shown as "Declined"; the team may continue without it.<br>Reuse: the candidate shares a result of the same test from the last 12 months (config).<br>Adjustment: handled by ASM; REC shows "Standard conditions apply".<br>Integrity review: "Result under review", nothing more.<br>Outage: the due date moves |
| Result | A reference to a result that never moves the candidate |
| Rules | REC-B03, REC-B10, REC-B11 |
| Input | Assessment version, due date, message |
| Output | State, result by skill, conditions |
| Permissions | `recruitment.assessment.assign`, `recruitment.assessment.read` |
| Validation | Due in 2 to 30 days; time limits of REC-B10; test skills include a required skill |
| Errors | Over the limit: "This would ask candidates for 210 minutes. The limit is 180." |
| Edge cases | Withdrawal during the test: the employer never gets the result.<br>Test withdrawn by its author: open assignments may finish, new ones are refused.<br>Attempt voided: "No valid result", and a new attempt if the review allows it |
| Depends on | REC-F02, ASM-F06 |
| Integrations | INT-09; consumes ASM-V01, ASM-V02, ASM-V03, ASM-V04 |
| Screens / Data / API | REC-S04, REC-S06 / REC-E04, ASM-E05 / REC-P15, REC-P16, REC-P17 |

| ID | The system must |
| --- | --- |
| REC-F04.R1 | show length, purpose, rules and adjustment request before a candidate accepts a test |
| REC-F04.R2 | refuse a test that has no required skill of the job or exceeds the limits of REC-B10 |
| REC-F04.R3 | read a result from ASM for each view, show it by skill with its conditions, and store no copy of a score |
| REC-F04.R4 | offer the same test under the same conditions to everyone in a stage, and list who did not get it |
| REC-F04.R5 | keep adjustment requests and integrity signals out of every recruitment response |
| REC-F04.R6 | Tell both sides when a test invitation expires, and let the recruiter extend it once or cancel it with a reason (GAP-467) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F04.A1 | Given an evaluated attempt / When the recruiter opens the candidate / Then the result by skill is shown and the stage is unchanged | REC-F04.T1 | integration |
| REC-F04.A2 | Given 120 minutes of tests already sent for a job / When a 90-minute test is added / Then the answer is 422 with REC-B10 | REC-F04.T2 | API |
| REC-F04.A3 | Given extra time was granted / When any team member reads the candidate / Then nothing shows it | REC-F04.T3 | security |
| REC-F04.A4 | Given withdrawal before evaluation / When the evaluation ends / Then no result is readable in REC | REC-F04.T4 | integration |
| REC-F04.A5 | Given an expired test, when the recruiter extends it, then the candidate gets a new due date and a second extension is refused | REC-F04.T5 | E2E |

### REC-F05 Interview scheduling

| Aspect | Specification |
| --- | --- |
| Objective | Agree a time quickly and get everyone to the right place |
| Users | `recruiter`, `hiring_manager`, `interviewer`, candidates |
| User story | REC-F05.U1 As a recruiter I offer times that suit all interviewers.<br>REC-F05.U2 As a candidate I choose, move or cancel in my own time zone.<br>REC-F05.U3 As an interviewer I get a complete pack and a reminder |
| Preconditions | Active candidate; scorecard topics set for the job |
| Trigger | "Plan interview" |
| Main flow | 1. The recruiter chooses type, length, mode, interviewers and topics for each.<br>2. The system proposes free times for all, between 08:00 and 20:00 of every participant.<br>3. The recruiter offers 1 to 10 times.<br>4. The candidate chooses one and may ask for interview adjustments.<br>5. Everyone gets the calendar entry, place or room, names, roles and length.<br>6. Reminders go out 24 hours and 1 hour before.<br>7. After it, scorecards are requested |
| Alternative flows | None suits: the candidate proposes up to 3 times.<br>Move: either side, with new times; the entry is updated, not duplicated.<br>Cancel: a reason is required from the employer, optional for the candidate.<br>No-show: REC-B13.<br>Panel: several interviewers in one meeting, or a chain of meetings in one day with breaks |
| Result | One valid time for all participants |
| Rules | REC-B11, REC-B12, REC-B13, REC-B14 |
| Input | Form REC-S07; answer in REC-S08 |
| Output | Interview, calendar entries, thread, reminders |
| Permissions | `recruitment.interview.schedule`, `recruitment.interview.read`, `recruitment.interview.conduct`; the candidate as participant |
| Validation | Length 15 to 240 minutes; at least 24 hours of notice unless the candidate agrees; 1 to 8 interviewers; address or fallback phone required |
| Errors | Slot taken meanwhile: free alternatives are shown.<br>Outside calendar not readable: "Calendar not checked" beside the name |
| Edge cases | Clock change between booking and interview: local times stay right.<br>Candidate changes time zone: the entry follows, and the page names the zone.<br>Interviewer leaves the organization: the recruiter is asked to replace them.<br>Room fails: fallback phone or a new room in one step |
| Depends on | REC-F02, PLT-F11 |
| Integrations | INT-21, INT-50; publishes REC-V02; consumes PLT-V03, JOB-V04 |
| Screens / Data / API | JOB-S06, REC-S07, REC-S08, REC-S09 / REC-E06, REC-E15 / REC-P17, REC-P18, REC-P19, REC-P20, REC-P21, REC-P22, REC-P23, REC-P24, REC-P25 |

| ID | The system must |
| --- | --- |
| REC-F05.R1 | store times in UTC with the zone chosen, and show each participant their own zone by name and offset |
| REC-F05.R2 | book a slot for all participants or for none |
| REC-F05.R3 | update the same calendar entry on a move and stop reminders of the old time |
| REC-F05.R4 | remind the candidate twice about unanswered times, after 2 and 4 days, before the state becomes `expired`, and take no decision by itself |
| REC-F05.R5 | let a person record a no-show only after 15 minutes, name the absent party, and show the candidate's statement beside it |
| REC-F05.R6 | keep recording off unless every participant agrees in that session |
| REC-F05.R7 | show interviewers the arrangement for an adjustment, never the request text |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F05.A1 | Given a candidate in Berlin and an interviewer in Pune / When a time is booked across a clock change / Then both entries show the same moment | REC-F05.T1 | integration |
| REC-F05.A2 | Given two recruiters choose one slot / When both confirm / Then one succeeds and the other sees alternatives | REC-F05.T2 | integration |
| REC-F05.A3 | Given an absent interviewer / When the outcome is recorded / Then the candidate record shows no mark and a new time is offered | REC-F05.T3 | API |
| REC-F05.A4 | Given an adjustment request / When an interviewer opens the pack / Then only "Captions on, 10-minute break" is shown | REC-F05.T4 | security |
| REC-F05.A5 | Given a candidate on a phone / When they open the invitation / Then they can choose, propose or cancel in at most 3 steps | REC-F05.T5 | UI |

### REC-F06 Scorecards and hiring decision

| Aspect | Specification |
| --- | --- |
| Objective | Decide on job-related evidence that was written down independently |
| Users | `interviewer`, `hiring_manager`, `recruiter` |
| User story | REC-F06.U1 As an interviewer I record what I observed before I hear others.<br>REC-F06.U2 As a hiring manager I compare candidates by topic and record my decision with a reason.<br>REC-F06.U3 As a rejected candidate I learn the reason in plain words |
| Preconditions | Interview held, or a decision without one is explained |
| Trigger | End of an interview; "Decide" |
| Main flow | 1. The interviewer rates each topic on a 4-step scale with described steps, or "Not assessed", and writes what they observed.<br>2. They submit; others' cards open.<br>3. The hiring manager sees topics side by side, with gaps and disagreement.<br>4. They choose "Prepare offer" or "Reject", with reason and the topics that support it.<br>5. For a rejection they choose the message and whether to share feedback.<br>6. After the undo period the decision is sent |
| Alternative flows | Missing card: reminder after 1 and 2 working days (config), or waived with a reason.<br>Correction: an amendment; the first text stays visible.<br>Later correction of a decision: a new decision replaces it, and the candidate sees "Corrected".<br>Candidate contests: the request goes to a different person in the organization within 5 working days (config), or to platform staff as in REC-F06.R8 when there is only one active member |
| Result | A decision with name, reason, time and supporting topics |
| Rules | REC-B03, REC-B04, REC-B05, REC-B14, REC-B15, REC-B16 |
| Input | Forms REC-S09 and REC-S10 |
| Output | Comparison, decision, optional feedback by requirement (INT-23) |
| Permissions | `recruitment.scorecard.submit`, `recruitment.scorecard.read`, `recruitment.decision.record`, `recruitment.candidate.reject` |
| Validation | Observation at least 20 characters for each rated topic; reason code; note at least 20 characters for `other` |
| Errors | Opening others' cards too early: "Submit your own scorecard first. This keeps feedback independent." |
| Edge cases | Interviewer who only observed: marked as observer, no card.<br>Last interviewer decides alone in a small company: allowed, recorded as "One assessor".<br>Interviewer with a declared tie: the card is marked and they cannot decide |
| Depends on | REC-F05 |
| Integrations | INT-20, INT-23; publishes REC-V01, REC-V05 |
| Screens / Data / API | REC-S09, REC-S10 / REC-E07, REC-E08 / REC-P26, REC-P27, REC-P28, REC-P29, REC-P30 |

| ID | The system must |
| --- | --- |
| REC-F06.R1 | return other people's scorecards only to those who submitted or were not asked for one |
| REC-F06.R2 | calculate no average, total or ranking from scorecards |
| REC-F06.R3 | require a reason code and at least one supporting topic or requirement for each rejection after an interview |
| REC-F06.R4 | store the decider as a person and refuse a decision from a service account, an AI feature or a person with a declared tie |
| REC-F06.R5 | wait for the undo period before REC-V05 and any candidate message |
| REC-F06.R6 | warn about protected topics in notes and store that the warning was shown |
| REC-F06.R7 | send the candidate the reason text, shared feedback if chosen, and how to ask for a review |
| REC-F06.R8 | send a contest to platform staff when the organization has only one active member: a staff task with the normal due date, holding the decision, reasons, supporting topics and history; staff check process and reasons, never the choice of candidate, and cannot change the decision |
| REC-F06.R9 | Cancel open interviews and test invitations when a rejection is sent or the job is filled, free the slots and tell the interviewers (GAP-462) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F06.A1 | Given two interviewers and one submitted card / When the other asks for all cards / Then only their own is returned and the count "1 submitted" | REC-F06.T1 | security |
| REC-F06.A2 | Given a missing card / When a rejection is recorded without explanation / Then the answer is 422 with REC-B15 | REC-F06.T2 | API |
| REC-F06.A3 | Given a rejection undone after 5 minutes / When the period ends / Then no message and no REC-V05 exist | REC-F06.T3 | integration |
| REC-F06.A4 | Given an API client credential / When it records a decision / Then the answer is 403 | REC-F06.T4 | security |
| REC-F06.A5 | Given a sent rejection with feedback / When the candidate opens the application / Then they see reason, feedback and the way to contest it | REC-F06.T5 | E2E |
| REC-F06.A6 | Given an organization with one member / When a candidate contests a rejection / Then a staff task exists with the normal due date and the first decider cannot answer it | REC-F06.T6 | integration |
| REC-F06.A7 | Given a candidate with an open interview, when the rejection is sent, then the interview is cancelled and the interviewers are told | REC-F06.T7 | integration |

### REC-F07 Offers and acceptance

| Aspect | Specification |
| --- | --- |
| Objective | A clear, approved offer that only the candidate can accept |
| Users | `recruiter`, `hiring_manager`, approvers, candidates |
| User story | REC-F07.U1 As a recruiter I prepare an offer from job data and get it approved.<br>REC-F07.U2 As a candidate I read all terms, ask for changes and accept in my own time.<br>REC-F07.U3 As an employer I know which version is valid |
| Preconditions | Decision "Prepare offer" |
| Trigger | "Prepare offer" |
| Main flow | 1. The recruiter completes pay, components, start date, place, type, probation, benefits, conditions and answer date, and attaches the letter.<br>2. Differences from the post are marked.<br>3. The approver decides with step-up.<br>4. The offer is sent; the candidate reads it in the product.<br>5. The candidate accepts with step-up, declines, or asks for a change.<br>6. Acceptance gives both sides a dated copy |
| Alternative flows | Change asked: the open offer stays valid; the employer answers or sends a new version, which replaces it after approval.<br>Extension: the date moves later at once.<br>No answer: reminders 3 days and 1 day before the end, then `expired`.<br>Withdrawal and ending after acceptance: REC-B21.<br>Candidate changes mind after acceptance: they end it with an optional reason |
| Result | One accepted, declined or closed offer; the record is complete |
| Rules | REC-B17, REC-B18, REC-B19, REC-B20, REC-B21 |
| Input | Form REC-S11; candidate's answer in REC-S12 |
| Output | Versions, approval history, signed copy with time and account |
| Permissions | `recruitment.offer.prepare`, `recruitment.offer.read`, `recruitment.offer.approve`, `recruitment.offer.send`, `recruitment.offer.withdraw`, `recruitment.candidate.read_pay`; `recruitment.offer.accept` for the candidate |
| Validation | Pay not below the lower bound of the post version applied to, unless the candidate agreed in writing in the thread; answer date 3 to 60 days ahead; start date not in the past; no fee or deposit for the candidate |
| Errors | Expired: "This offer ended on 4 March. You can ask the employer to renew it."<br>Withdrawn while reading: the reason and the employer contact |
| Edge cases | Accept and withdraw at the same moment: one wins under a row lock, both see which.<br>Campus one-offer policy: a second acceptance is refused with that policy (INT-24).<br>Openings already filled: the sender is warned before sending.<br>Conditions such as background checks are listed with who pays (the employer) and by when |
| Depends on | REC-F06 |
| Integrations | INT-20, INT-22, INT-24; publishes REC-V03, REC-V04, REC-V06 |
| Screens / Data / API | REC-S11, REC-S12 / REC-E09 / REC-P31, REC-P32, REC-P33, REC-P34, REC-P35, REC-P36, REC-P37, REC-P38 |

The product records agreement to the offer. Whether that forms the employment contract depends on the letter and the law of the country; the page says so.

| ID | The system must |
| --- | --- |
| REC-F07.R1 | refuse approval by the person who prepared or last changed the offer |
| REC-F07.R2 | return an approved offer to `draft` when a term changes, and never change the terms of a sent version; after sending only a later answer date, condition states and the answer to a change request are added |
| REC-F07.R3 | accept only from the candidate's own session with step-up, and only the version that is open |
| REC-F07.R4 | let exactly one of accept, decline, withdraw, expire or replace succeed for a version |
| REC-F07.R5 | list the differences between versions, and between offer and post, in words |
| REC-F07.R6 | keep pay out of events, logs, notification text and lists for people without `recruitment.candidate.read_pay` |
| REC-F07.R7 | require a reason and a second person to end an accepted offer (except as in REC-F07.R9), and tell the candidate at once |
| REC-F07.R8 | expire an offer at the end of the stated day in the candidate's time zone |
| REC-F07.R9 | where the organization has only one active member, end an accepted offer after step-up with the record "No second person", 24 hours after the request (config), during which the person can cancel it, and tell the candidate at once when it takes effect |
| REC-F07.R10 | Let the candidate or the employer record "did not start" within 30 days (config) after the start date; the other side is told and can dispute it, and the filled count is corrected (GAP-464) |
| REC-F07.R11 | Give each offer condition the states open, met, not met and overdue, give the candidate 5 working days (config) to respond to "not met", and require a named person to decide the outcome with a reason (GAP-465) |
| REC-F07.R12 | Apply the delegate and reminder rule of REC-F01 to an offer approval that waits (GAP-473) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F07.A1 | Given an approved offer / When it is sent and the candidate accepts with step-up / Then REC-V04 is published once, status is "Offer accepted" and both have the copy | REC-F07.T1 | E2E |
| REC-F07.A2 | Given the preparer is an approver / When they approve / Then the answer is 422 with REC-B17 | REC-F07.T2 | security |
| REC-F07.A3 | Given accept and withdraw arrive together / When both are processed / Then one succeeds and the other gets 409 with the result | REC-F07.T3 | integration |
| REC-F07.A4 | Given version 2 was sent / When the candidate accepts version 1 / Then the answer is 409 and version 2 is shown | REC-F07.T4 | API |
| REC-F07.A5 | Given a recruiter session / When it calls the accept operation / Then the answer is 404 | REC-F07.T5 | security |
| REC-F07.A6 | Given an offer with 4 days left / When the employer sets an earlier date / Then the answer is 422 with REC-B19 | REC-F07.T6 | unit |
| REC-F07.A7 | Given an organization with one member and an accepted offer / When the owner ends it with step-up / Then nothing changes for 24 hours, then the offer ends, the record says "No second person" and the candidate is told | REC-F07.T7 | integration |
| REC-F07.A8 | Given an accepted offer past its start date, when the employer records did not start, then the candidate is told and the requisition count drops by one | REC-F07.T8 | integration |
| REC-F07.A9 | Given an overdue condition, when the employer marks it not met, then the candidate can respond before a named person decides | REC-F07.T9 | integration |
| REC-F07.A10 | Given an offer approval waiting 3 working days, when the reminder job runs, then the approver is reminded and after 7 days the next level is asked | REC-F07.T10 | integration |

### REC-F08 Candidate communication

| Aspect | Specification |
| --- | --- |
| Objective | Every candidate gets timely, respectful and accurate messages |
| Users | `recruiter`, `hiring_manager`, candidates |
| User story | REC-F08.U1 As a recruiter I send clear messages from templates and can personalize them.<br>REC-F08.U2 As a recruiter I see who is waiting for an answer.<br>REC-F08.U3 As a candidate I reply in one thread for each application |
| Preconditions | An application exists |
| Trigger | A stage change with a message, a reply date coming close, "Write" |
| Main flow | 1. The recruiter opens the thread or the list "Replies due".<br>2. They pick a template; fields such as name and job are filled.<br>3. A preview shows the exact text in the candidate's language if a version exists.<br>4. They send now or at a set time.<br>5. Delivery state is shown |
| Alternative flows | Many recipients: one private message each, never a group.<br>Job closed or filled: the list of undecided people with one step to answer them (REC-B07).<br>Email address fails: the in-app message stays and the recruiter is told |
| Result | Nobody waits without knowing until when |
| Rules | REC-B05, REC-B06, REC-B07, REC-B16 |
| Input | Template, text, time |
| Output | Messages in the application thread; "Replies due" list; reply record |
| Permissions | `recruitment.message.send`; `recruitment.template.manage` for templates |
| Validation | Text 20 to 5,000 characters; unknown fields block sending; links are checked |
| Errors | Empty field: "The interview date is missing for 2 people", with the names |
| Edge cases | Withdrawn candidate in a selection: skipped.<br>Candidate blocked the recruiter: only system messages about the application are sent.<br>Quiet hours: non-urgent messages wait; an interview change within 24 hours does not |
| Depends on | MSG-F03 |
| Integrations | INT-21, INT-40; MSG-F03 thread; publishes nothing of its own |
| Screens / Data / API | REC-S01, REC-S04, REC-S13, REC-S17 / REC-E03, REC-E04, MSG-E03 / REC-P39, REC-P40, REC-P41, REC-P42 |

| ID | The system must |
| --- | --- |
| REC-F08.R1 | send the reminders of REC-B06 and show each waiting candidate with the days over the reply date |
| REC-F08.R2 | provide default templates in English and Hindi for receipt, delay, test, interview, rejection by reason, offer and job cancelled |
| REC-F08.R3 | send a rejection only together with a recorded decision |
| REC-F08.R4 | stop a scheduled message when the candidate's state changes in a way that makes it wrong, and tell the author |
| REC-F08.R5 | show the reply record of the organization to its own team before the public sees it on job pages |
| REC-F08.R6 | when a member of a hiring team is suspended, leaves or is removed, also by directory sync, pass their open candidates, scheduled messages and reminders to one other person: another recruiter of the team, else the hiring manager, else an organization owner; give that person one notice and leave reply dates unchanged |
| REC-F08.R7 | Remind the recruiter before a promised update date on a held candidate, require a new date to keep the hold, and tell the candidate when a date is missed (GAP-472) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F08.A1 | Given a reply date in 3 days / When the daily job runs / Then the recruiter gets one reminder that lists all such candidates | REC-F08.T1 | integration |
| REC-F08.A2 | Given a message planned for tomorrow and a withdrawal today / When the time comes / Then nothing is sent | REC-F08.T2 | integration |
| REC-F08.A3 | Given 40 recipients / When the message is sent / Then no recipient can see another | REC-F08.T3 | security |
| REC-F08.A4 | Given a rejection template / When it is sent without a decision / Then the answer is 409 | REC-F08.T4 | API |
| REC-F08.A5 | Given a recruiter removed by directory sync with 12 waiting candidates / When the event is processed / Then one other named person owns all 12, the reply dates are unchanged and that person has one notice | REC-F08.T5 | integration |
| REC-F08.A6 | Given a hold with a promised date that passed, when the daily job runs, then the candidate is told and the recruiter must set a new date | REC-F08.T6 | integration |

### REC-F09 Candidate search

| Aspect | Specification |
| --- | --- |
| Objective | Find people who chose to be found, by what they have proved |
| Users | `recruiter`, `agency_recruiter` |
| User story | REC-F09.U1 As a recruiter I filter people by skill, evidence level, place and availability.<br>REC-F09.U2 As a professional I decide who finds me and see how often I appear |
| Preconditions | Verified organization; plan with candidate search; people with the consent |
| Trigger | "Find people" |
| Main flow | 1. The recruiter names the open job or purpose.<br>2. They filter by role, skills with minimum evidence level, experience, place, mode, language, notice period.<br>3. Results show headline, matching facts and unknowns.<br>4. They open a person's recruiter view.<br>5. They invite the person to a pool or send a first message |
| Alternative flows | Name hidden by choice: shown as "Name shared after you agree to talk".<br>Too few results: the narrowest filter is named.<br>Consent withdrawn: the person leaves results at once and pages answer "not available" |
| Result | A logged search with purpose; no copy of personal data |
| Rules | REC-B03, REC-B22, REC-B26 |
| Input | Filters, purpose or requisition |
| Output | List with facts, not a score; saved search |
| Permissions | `recruitment.search.use`; every opening is logged |
| Validation | At least one role or skill; at most 20 values per filter; at most 100 profile openings per recruiter and day (config) |
| Errors | Limit reached: when it resets; no plan: what the plan includes |
| Edge cases | Search by name finds nobody.<br>Filters that act as stand-ins for protected facts (graduation year, name origin, home address below city) do not exist.<br>Person works for the searching organization: excluded.<br>Copying at speed: a risk signal to TRS |
| Depends on | PRO-F07, PLT-F03, PAY-F04 |
| Integrations | INT-03, INT-37, INT-39, INT-41, INT-43; consumes PRO-V01, PRO-V02, PRO-V04, SKL-V01, SKL-V02, SOC-V03 |
| Screens / Data / API | REC-S14, REC-S16 / PLT-E04, PRO-E08 / REC-P43 |

| ID | The system must |
| --- | --- |
| REC-F09.R1 | return only people under REC-B22 and remove a person within 10 seconds after they switch discovery off |
| REC-F09.R2 | order by "availability confirmed most recently" by default, offer "distance" and "number of required skills shown", and state the order on the page |
| REC-F09.R3 | show why each person appears and what is not known, without a score |
| REC-F09.R4 | return no email, phone, exact address, pay expectation, age or photo |
| REC-F09.R5 | count for each person how often they appeared and were opened, by kind of organization, and show it to them |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F09.A1 | Given a person who works at company X / When X searches / Then the person is not returned and no count reveals them | REC-F09.T1 | security |
| REC-F09.A2 | Given discovery is switched off / When 10 seconds pass / Then search and the recruiter view answer as if the person did not exist | REC-F09.T2 | integration |
| REC-F09.A3 | Given a filter "SQL, at least E3" / When results load / Then each result names the evidence and its date | REC-F09.T3 | API |
| REC-F09.A4 | Given an account aged 17 / When any search runs / Then it is never returned | REC-F09.T4 | security |

### REC-F10 Talent pools and outreach

| Aspect | Specification |
| --- | --- |
| Objective | Stay in touch with people who agreed, and contact others rarely and well |
| Users | `recruiter`, `agency_recruiter`, professionals |
| User story | REC-F10.U1 As a recruiter I invite people to a pool and write when a suitable job opens.<br>REC-F10.U2 As a professional I see which employers hold me in a pool and leave in one step.<br>REC-F10.U3 As a professional I answer a first message with "Interested" or "No, thanks" |
| Preconditions | Person found under REC-F09, or a past candidate who agreed |
| Trigger | "Invite to pool", "Write" |
| Main flow | 1. The recruiter chooses a person, names the job and writes.<br>2. The system checks limits, consent and blocks.<br>3. The person sees organization, recruiter, job, pay and why they were chosen.<br>4. They answer; "Interested" opens a thread and lets them share details or apply |
| Alternative flows | "No, thanks": no more contact for 12 months, no reason needed.<br>No answer: one follow-up is possible after 5 working days.<br>Consent near its end: the person is asked once to renew |
| Result | A recorded answer; pool membership only with consent |
| Rules | REC-B22, REC-B23, REC-B24 |
| Input | Text, job, pool |
| Output | Outreach list with states; pool list |
| Permissions | `recruitment.pool.manage`, `recruitment.outreach.send` |
| Validation | Text 50 to 1,500 characters; an open job with pay or a stated purpose; no attachments in the first message |
| Errors | "This person cannot be contacted now." without the cause |
| Edge cases | Two recruiters of one organization: the limit is shared.<br>Person joins the organization: leaves pools at once.<br>Job closes before the answer: the page says so and offers the pool |
| Depends on | REC-F09, MSG-F02 |
| Integrations | INT-37, INT-40; MSG-F02; consumes IDN-V05, PRO-V02, SOC-V03 |
| Screens / Data / API | REC-S15, REC-S16 / REC-E10, REC-E11, REC-E12 / REC-P44, REC-P45, REC-P46, REC-P47, REC-P48, REC-P49, REC-P50, REC-P51, REC-P68 |

| ID | The system must |
| --- | --- |
| REC-F10.R1 | apply the limits of REC-B23 across all recruiters of an organization and under concurrent sending |
| REC-F10.R2 | show each person all pools and messages with the organization, date and consent end, and end membership in one action |
| REC-F10.R3 | give a refused contact the same neutral answer for block, limit, consent and refusal |
| REC-F10.R4 | remove pool data within 24 hours after consent ends or is withdrawn |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F10.A1 | Given a message 30 days ago / When a colleague writes to the same person / Then the answer is 422 with the neutral text | REC-F10.T1 | API |
| REC-F10.A2 | Given two sends at the same moment / When both are processed / Then one is sent | REC-F10.T2 | integration |
| REC-F10.A3 | Given a person leaves a pool / When the recruiter opens it / Then the entry shows "Left" without personal data | REC-F10.T3 | integration |
| REC-F10.A4 | Given an invitation / When it is unanswered / Then the person is not listed as a member | REC-F10.T4 | unit |

### REC-F11 Workflow configuration

| Aspect | Specification |
| --- | --- |
| Objective | An organization shapes its process without breaking fairness or running jobs |
| Users | `recruiter` with `org` scope |
| User story | REC-F11.U1 As a recruiting lead I define stages, scorecards and templates for a job family.<br>REC-F11.U2 As a recruiting lead I automate reminders and preparation, not decisions |
| Preconditions | Plan with configuration |
| Trigger | "Settings, Hiring" |
| Main flow | 1. The admin copies a template.<br>2. They add, rename and order stages, each with a type.<br>3. They define scorecard topics, message templates, approval and time targets.<br>4. They add automations from the allowed list.<br>5. A check shows problems and the candidate's view.<br>6. They publish a version |
| Alternative flows | New version for running jobs: the recruiter maps old stages to new ones and accepts.<br>Return to an earlier version: publish it again as a new version |
| Result | A versioned template used by new jobs |
| Rules | REC-B02, REC-B03, REC-B14, REC-B29 |
| Input | Stages, topics, templates, automations |
| Output | Template version, change history |
| Permissions | `recruitment.workflow.manage`, `recruitment.template.manage` |
| Validation | 3 to 15 stages; exactly one `new`, at least one `decision` before `offer`; 1 to 8 topics each with 4 described steps |
| Errors | Automation that would reject, rank or offer: refused with REC-B03 |
| Edge cases | Two people publish at once: the second sees the first version.<br>Template in use cannot be deleted, only retired.<br>Unit template (R4) overrides the organization template |
| Depends on | REC-F02 |
| Integrations | INT-20, INT-39 |
| Screens / Data / API | REC-S17 / REC-E03 / REC-P52, REC-P53, REC-P54 |

Allowed automations: remind a person, ask for a scorecard, propose interview times when a candidate is moved, send a prepared receipt or delay message, assign a task, send a test when a person moves someone into an assessment stage, notify an external system by webhook.

| ID | The system must |
| --- | --- |
| REC-F11.R1 | require one type for each stage and show the candidate wording beside it |
| REC-F11.R2 | offer only the listed automations and record each run with its rule version |
| REC-F11.R3 | leave running jobs on their version until their recruiter accepts a stage map that covers every candidate |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F11.A1 | Given a job with 30 candidates on version 1 / When version 2 is published / Then the job stays on version 1 | REC-F11.T1 | integration |
| REC-F11.A2 | Given a map that leaves out a used stage / When it is accepted / Then the answer is 422 with the stage name | REC-F11.T2 | API |
| REC-F11.A3 | Given a request to automate rejection by test score / When it is saved / Then it is refused with REC-B03 | REC-F11.T3 | API |

### REC-F12 Recruitment analytics

| Aspect | Specification |
| --- | --- |
| Objective | Show where hiring is slow, leaky or unequal |
| Users | `recruiter`, `hiring_manager`, `analyst`, `org_admin` |
| User story | REC-F12.U1 As a recruiting lead I see time in stage, conversion and source.<br>REC-F12.U2 As a recruiting lead I see differences between groups so that I can check my process.<br>REC-F12.U3 As a candidate I choose whether to give equality data |
| Preconditions | Finished stages; group figures need consent-based answers |
| Trigger | "Reports" |
| Main flow | 1. The user picks period, job family and unit.<br>2. They see applications, conversion by stage, median time in stage, reply record, source and offer results.<br>3. Each figure shows its definition and count.<br>4. The fairness page shows selection rates by group at each stage, with counts and unknowns |
| Alternative flows | Too few people: "Not shown, fewer than 10 people".<br>Export: a file under the same rules |
| Result | Figures for groups, never a rating of a named recruiter or candidate |
| Rules | REC-B06, REC-B26 |
| Input | Period, filters; candidate's voluntary answers after applying |
| Output | Tables, charts with table view, export |
| Permissions | `recruitment.analytics.read` |
| Validation | Period at most 36 months; at most 3 filters together |
| Errors | Data late: the time of the last update |
| Edge cases | Two overlapping filters could reveal a person: the second is suppressed.<br>One group is 10 or more and the rest fewer: the remainder is hidden too.<br>Erased people stay only in counts |
| Depends on | REC-F02, PLT-F09 |
| Integrations | INT-37; PLT-F09 metric definitions |
| Screens / Data / API | REC-S18, JOB-S06 / REC-E05, REC-E16, PLT-E12 / REC-P55, REC-P56, REC-P57 |

A selection rate of a group below 80% of the highest group's rate (config) is marked "Look closer" with questions to check: wording, sources, knock-out questions, test, panel. The mark is a prompt for people. It is not a finding of discrimination, and the 80% figure is a starting assumption for counsel.

| ID | The system must |
| --- | --- |
| REC-F12.R1 | hide every figure with fewer than 10 people in the numerator's base or in the difference between shown figures |
| REC-F12.R2 | keep equality answers apart, readable by no organization member, and out of all other features |
| REC-F12.R3 | show the share of people without an equality answer beside each fairness figure |
| REC-F12.R4 | show the definition, period, count and update time of each figure |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F12.A1 | Given a group of 9 / When the report loads / Then the figure and the remainder that would reveal it are hidden | REC-F12.T1 | unit |
| REC-F12.A2 | Given a candidate gave equality data / When any candidate operation is called / Then no field shows it | REC-F12.T2 | security |
| REC-F12.A3 | Given rates of 30% and 20% with 50 people each / When the page loads / Then "Look closer" is shown with counts and questions | REC-F12.T3 | unit |
| REC-F12.A4 | Given an export / When it is compared with the page / Then the same figures are hidden | REC-F12.T4 | integration |

### REC-F13 Agency recruiting

| Aspect | Specification |
| --- | --- |
| Objective | Agencies work for clients with consent from candidates and no disputes on who introduced whom |
| Users | `agency_recruiter`, client `recruiter`, candidates |
| User story | REC-F13.U1 As an agency I agree an engagement with a client and work on its jobs.<br>REC-F13.U2 As a candidate I decide before my details go to a named client.<br>REC-F13.U3 As a client I see which agency introduced a person, and until when that counts |
| Preconditions | Both organizations verified; active engagement |
| Trigger | "Add client"; "Submit to client" |
| Main flow | 1. The agency proposes an engagement with jobs, period and who may see what.<br>2. The client accepts.<br>3. The agency prepares a submission: person, client, job, note.<br>4. The candidate sees the client's name, job, pay and the data, and confirms with a normal application, or declines.<br>5. The client's pipeline shows the candidate with the agency.<br>6. Ownership runs for 180 days |
| Alternative flows | Already applied directly: only the candidate is told; the agency sees "Not available for submission".<br>Second agency: refused in the same words after the first was confirmed.<br>Client not on the platform: staff check the client's written agreement; the agency runs its own pipeline and the candidate still confirms each client.<br>Fee terms stay outside the product |
| Result | One confirmed introduction for a person, client and period |
| Rules | JOB-B04, REC-B25, REC-B01 |
| Input | Engagement terms, submission note |
| Output | Engagements, submissions, ownership end dates |
| Permissions | `recruitment.client.manage`, `recruitment.submission.create` |
| Validation | Engagement period at most 24 months; note at most 1,000 characters; the person must have agreed to work with the agency |
| Errors | "Not available for submission" without a cause |
| Edge cases | Two confirmations at once: the first recorded counts.<br>Engagement ends: running candidates stay with the client; the agency sees only status until ownership ends.<br>Candidate withdraws consent to the agency: no new submissions; existing applications continue unless withdrawn |
| Depends on | REC-F02, IDN-F06 |
| Integrations | INT-19, INT-38; consumes ORG-V02; INT-58 |
| Screens / Data / API | REC-S19, REC-S20 / REC-E13, REC-E14 / REC-P58, REC-P59, REC-P60, REC-P61, REC-P62, REC-P63 |

| ID | The system must |
| --- | --- |
| REC-F13.R1 | send no personal data to a client before the candidate has confirmed that client and job |
| REC-F13.R2 | allow one active ownership for each person and client, also under concurrent confirmations |
| REC-F13.R3 | limit an agency to the client's jobs in the engagement and to its own candidates in them |
| REC-F13.R4 | never tell an agency that a person already applied or was introduced by another agency |
| REC-F13.R5 | Let an agency invite a client on another system to an expiring reviewer link that shows only candidates who confirmed that client and job, with each opening logged (GAP-507) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F13.A1 | Given an unconfirmed submission / When the client opens the job / Then nothing shows that it exists | REC-F13.T1 | security |
| REC-F13.A2 | Given two agencies and confirmations 1 second apart / When both are processed / Then one ownership exists and the second agency sees the neutral text | REC-F13.T2 | integration |
| REC-F13.A3 | Given an ended engagement / When the agency opens a client candidate / Then only the plain status is shown | REC-F13.T3 | API |
| REC-F13.A4 | Given an agency recruiter / When they request a candidate of another agency / Then the answer is 404 | REC-F13.T4 | security |
| REC-F13.A5 | Given a reviewer link, when it expires, then no candidate data is returned | REC-F13.T5 | security |

### REC-F14 Hire handover

| Aspect | Specification |
| --- | --- |
| Objective | A hire reaches onboarding and the HR system once, complete and correct |
| Users | `recruiter` with the permission, `people_admin` |
| User story | REC-F14.U1 As a recruiter I check the data and send the hire on.<br>REC-F14.U2 As an HR colleague I start onboarding without retyping |
| Preconditions | Accepted offer; conditions of the offer marked as met or waived |
| Trigger | REC-V04, then "Hand over" |
| Main flow | 1. The page lists every field, its source and the receiver.<br>2. The recruiter corrects and confirms.<br>3. ORG prepares the invitation; the HR system gets the hire if connected.<br>4. The employee number comes back.<br>5. On the start date a person confirms "Started" |
| Alternative flows | No connection: a file with the same fields.<br>Receiver refuses: the missing field is named and the hire is sent again.<br>Start date moves: an update is sent.<br>Did not start: a cancellation goes out and the record becomes `offer_closed` |
| Result | One hire in the receiver, with its reference stored |
| Rules | REC-B28 |
| Input | Department, location, manager, confirmed fields |
| Output | Handover state, receiver reference |
| Permissions | `recruitment.handover.send` |
| Validation | All fields required by the receiver's mapping |
| Errors | No answer: "We are checking whether it arrived. Do not send it again." |
| Edge cases | Two people confirm at once: one handover.<br>Offer ended after handover: a cancellation is required and shown as a task.<br>Internal hire: no invitation, only a change of unit and role (INT-46) |
| Depends on | REC-F07, ORG-F09 |
| Integrations | INT-22, INT-46, INT-51 |
| Screens / Data / API | REC-S21 / REC-E09 / REC-P64, REC-P65, REC-P66 |

| ID | The system must |
| --- | --- |
| REC-F14.R1 | show every field and its receiver before anything is sent |
| REC-F14.R2 | create at most one hire for each accepted offer, also after a lost answer |
| REC-F14.R3 | send no scorecard, note, test result, adjustment or equality data |
| REC-F14.R4 | send a correction or cancellation when the start date changes or the person does not start |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F14.A1 | Given the receiver stored the hire but its answer was lost / When the retry runs / Then the receiver has one hire and the reference is stored | REC-F14.T1 | integration |
| REC-F14.A2 | Given a handover payload / When it is inspected / Then only the fields of INT-51 are present | REC-F14.T2 | security |
| REC-F14.A3 | Given "Did not start" / When it is recorded / Then the invitation closes, a cancellation is sent and figures no longer count a hire | REC-F14.T3 | integration |
