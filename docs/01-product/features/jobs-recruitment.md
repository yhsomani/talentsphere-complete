# Jobs and recruitment

This group covers the path from an employer's need to an accepted offer. The job marketplace (JOB) publishes work, helps people find it and carries their applications. Recruitment (REC) is the employer's side: it turns each application into a fair, recorded process that ends with an answer from a named person. Identity, organizations, tests, messages, money and moderation belong to other groups and are used here through their interfaces.

Entities are in the [data part](../../02-architecture/data/jobs-recruitment.md), operations and events in the [API part](../../02-architecture/api/jobs-recruitment.md), screens in the [screen part](../../03-experience/screens/jobs-recruitment.md) and work packages in the [backlog part](../../05-project-management/backlog/jobs-recruitment.md). Permission names and the roles that hold them are in [access control](../../02-architecture/ACCESS_CONTROL.md).

**Access that applies to both domains.** A permission counts only in the active organization. Seeing a candidate also needs a place in the hiring team of that requisition (REC-E02); an interviewer sees only the people assigned to them. Owners and administrators do not see candidates unless they also hold a hiring role and join the team, and joining is recorded and visible to the team.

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
| JOB-B06 | A post for work outside India that accepts applicants in India needs a recruiting agent registration number, or a foreign employer's permit reference, checked by staff before publishing and shown on the page | Reported Indian rule on overseas recruitment. That it applies to a job platform is an assumption for counsel |
| JOB-B07 | The first 3 posts (config) of an organization, and every post with a "hold" finding, wait for a staff decision. The target is 1 working day (config) | Risk is highest at the start; the time is an operating assumption |
| JOB-B08 | A published post is never overwritten. Each change creates a numbered version, and each application keeps the version it answered | Candidates must be able to see what they applied to |
| JOB-B09 | After the first submitted application these are locked: hiring organization or client, role, employment type, work country, a reduction of either pay bound, screening questions, education requirement, and a longer waiting period. To change them, close the post and publish a new one | A change here makes it another job |
| JOB-B10 | After the first submitted application these may change, and every active applicant is told what changed: higher pay, city, work mode, working hours, required skills, experience range, selection steps, earlier closing date | People may want to withdraw |
| JOB-B11 | A post closes on its closing date: 30 days after publishing by default, 90 at most, and 180 in total with extensions (config) | Old posts waste applicants' time |
| JOB-B12 | An employer confirms every 30 days (config) that the job is still open. Seven days without an answer pauses the post | Prevents posts for jobs that no longer exist |
| JOB-B13 | A person has at most one draft or active application for a post | Prevents duplicates |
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
  draft --> in_review: publish asked, hold finding or new employer
  draft --> open: publish asked, checks pass
  draft --> scheduled: publish date in the future, checks pass
  in_review --> needs_changes: staff ask for a correction
  needs_changes --> in_review: resubmitted
  in_review --> open: staff approve
  in_review --> scheduled: staff approve, date in the future
  in_review --> removed: staff refuse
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
| Users | `recruiter`, `hiring_manager`, `agency_recruiter`, `org_admin`; trust analysts for held posts |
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
| JOB-F01.R3 | require a pay range with currency and period, or one of these reasons: "Set by a public pay scale", "Commission only", "Client does not permit it"; and label the post "Pay not given" when a reason is used |
| JOB-F01.R4 | check every text field for requests for payment, documents or contact outside the platform, copied text, link domains that do not match the organization, and pay more than 3 times the upper quartile for the role and city (config), and return each finding with its kind and the quoted text |
| JOB-F01.R5 | check wording against the discrimination list for the work country and post language, suggest neutral wording, and allow an exception only with a legal basis and a staff decision |
| JOB-F01.R6 | require and display the registration or permit reference for a post covered by JOB-B06, and hold it until staff have confirmed the reference |
| JOB-F01.R7 | create a new immutable version for every change to a published post, refuse changes to locked fields, and notify active applicants of changes under JOB-B10 within 15 minutes |
| JOB-F01.R8 | ask for confirmation that the job is open every 30 days, pause the post 7 days after an unanswered request, and show "Confirmed open on" with the date on the public page |
| JOB-F01.R9 | close the post at the end of the closing date in the time zone of the first work location, remove it from search within 5 minutes, and mark its page as closed |
| JOB-F01.R10 | show the number of undecided candidates before closing, and never change their status because of the closing itself |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F01.A1 | Given a verified employer with more than 3 earlier posts and no findings / When the recruiter publishes / Then the post is open, appears in search within 60 seconds and version 1 is stored | JOB-F01.T1 | E2E |
| JOB-F01.A2 | Given a draft with "registration fee of INR 500" / When it is published / Then it is held, the sentence is quoted and nothing is public | JOB-F01.T2 | integration |
| JOB-F01.A3 | Given a post with one submitted application / When the lower pay bound is reduced / Then the change is refused with JOB-B09; and when the upper bound is raised a new version is stored and the applicant is notified | JOB-F01.T3 | API |
| JOB-F01.A4 | Given a post in Dubai open to applicants in India without a registration number / When it is published / Then publishing stops at that field | JOB-F01.T4 | API |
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
| JOB-F02.A3 | Given a post is closed / When 5 minutes have passed / Then no search, alert or suggestion returns it | JOB-F02.T3 | integration |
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
| Screens / Data / API | JOB-S03 / JOB-E03, JOB-E04 / JOB-P15, JOB-P16, JOB-P17, JOB-P18, JOB-P19, JOB-P20, JOB-P21 |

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

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F05.A1 | Given an open post / When a person selects two evidence items, answers and submits / Then the employer sees exactly those items and the preview content | JOB-F05.T1 | E2E |
| JOB-F05.A2 | Given two submissions of one draft at the same moment / When both arrive / Then one application exists and both callers receive it | JOB-F05.T2 | integration |
| JOB-F05.A3 | Given a submitted application / When the person edits the profile / Then the snapshot is unchanged | JOB-F05.T3 | integration |
| JOB-F05.A4 | Given a waiting period of 90 days on the post / When the person applies again after 30 days / Then the answer is 422 with JOB-B14 and the first possible date | JOB-F05.T4 | API |
| JOB-F05.A5 | Given an account aged 17 / When it calls submit / Then the answer is 403 and nothing is stored | JOB-F05.T5 | security |
| JOB-F05.A6 | Given a recruiter of another organization / When they request the snapshot / Then the answer is 404 | JOB-F05.T6 | security |
| JOB-F05.A7 | Given 400% zoom and keyboard only / When a person completes the form / Then every step, error and preview can be used | JOB-F05.T7 | accessibility |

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
| Edge cases | Withdrawal and offer at the same moment: the first recorded change wins and the other party is told.<br>Job removed for fraud: the candidate is told what was shared, and gets safety advice.<br>Employer account closed: the application ends with that reason and the copy stays with the candidate |
| Depends on | JOB-F05, MSG-F03 |
| Integrations | INT-20, INT-40; consumes REC-V01, REC-V03, REC-V04, REC-V05, REC-V06; publishes JOB-V04 |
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

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F06.A1 | Given a new application nobody opened / When 5 days pass / Then the status is still "Received" | JOB-F06.T1 | integration |
| JOB-F06.A2 | Given an internal screening stage named "Keep warm" / When the candidate opens the page / Then they see "Being reviewed" and not the stage name | JOB-F06.T2 | API |
| JOB-F06.A3 | Given two status events arriving in the wrong order / When both are processed / Then the newer fact is shown | JOB-F06.T3 | integration |
| JOB-F06.A4 | Given a booked interview / When the candidate withdraws / Then the interview is cancelled, attendees are told and the pipeline shows "Withdrawn" | JOB-F06.T4 | E2E |
| JOB-F06.A5 | Given a deletion request for a finished application / When it is completed / Then the employer's copy has no personal data and the person has a confirmation | JOB-F06.T5 | integration |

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

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F08.A1 | Given a person without a confirmed link to the employer / When they submit / Then the answer is 422 with JOB-B23 | JOB-F08.T1 | API |
| JOB-F08.A2 | Given a published review / When an organization owner reads it through any interface / Then no field identifies the author | JOB-F08.T2 | security |
| JOB-F08.A3 | Given 9 published reviews / When a visitor opens the page / Then reviews are readable and no average is shown | JOB-F08.T3 | unit |
| JOB-F08.A4 | Given a removed review and a successful appeal / When the action is reversed / Then the review is visible again with its original date | JOB-F08.T4 | integration |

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
| Integrations | INT-39; consumes PAY-V01, PAY-V02, JOB-V02 |
| Screens / Data / API | JOB-S15 / JOB-E10 / JOB-P40, JOB-P41, JOB-P42 |

| ID | The system must |
| --- | --- |
| JOB-F10.R1 | show the text "Promoted" on every paid placement, before the title in reading order for screen readers |
| JOB-F10.R2 | apply JOB-B22 to every result page, including after filtering and paging |
| JOB-F10.R3 | start a campaign only after PAY-V01 and start it once when the event repeats |
| JOB-F10.R4 | target only by role, skill and place, never by age, sex or other protected facts |
| JOB-F10.R5 | report results as counts, with person groups under 10 hidden |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F10.A1 | Given 25 results and 8 matching campaigns / When the page loads / Then at most 5 are promoted, never two within 5 consecutive places | JOB-F10.T1 | unit |
| JOB-F10.A2 | Given a promoted post / When a person views its fit / Then the fit equals that of the same post without promotion | JOB-F10.T2 | integration |
| JOB-F10.A3 | Given PAY-V01 is delivered twice / When both are processed / Then one campaign period is used | JOB-F10.T3 | integration |
| JOB-F10.A4 | Given a campaign for a post that closes / When it closes / Then the promotion ends within 5 minutes and one refund for unused days is requested | JOB-F10.T4 | integration |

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
| Screens / Data / API | JOB-S11 / JOB-E09 / JOB-P43, JOB-P44, JOB-P45, JOB-P49 |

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
| Users | `org_admin`, `recruiter`, partners |
| User story | JOB-F12.U1 As an employer I send open posts to chosen channels and withdraw them everywhere at once.<br>JOB-F12.U2 As an employer I bring posts from my hiring system.<br>JOB-F12.U3 As a job seeker I know where an imported job comes from |
| Preconditions | A connected channel or feed; verified organization |
| Trigger | Publishing with channels selected; a feed run; a partner request |
| Main flow | 1. An admin connects a channel or feed and maps fields.<br>2. For distribution the open post is sent, and its state per channel is shown.<br>3. For import each item is matched, checked and shown as new, changed, duplicate or refused.<br>4. New items become drafts, or open directly if the admin allowed it and all checks pass |
| Alternative flows | Channel refuses: the reason and a retry.<br>Missing pay or skills: a draft with the missing fields.<br>Item absent from two feed runs in a row: the post is paused and the recruiter asked |
| Result | One post per real opening, with source and external links |
| Rules | JOB-B01, JOB-B03, JOB-B04, JOB-B05, JOB-B28 |
| Input | Connection through PLT-F10, field mapping, feed address |
| Output | External postings, import report |
| Permissions | `jobs.distribution.manage` with step-up to connect; `jobs.posting.publish` to distribute; `API:jobs.write` for partners |
| Validation | Feed at most 5,000 items per run (config); `https` only |
| Errors | Feed unreachable: 3 attempts, then a notice; existing posts are not changed |
| Edge cases | Same job from two feeds: matched by external reference, then by organization, role, place and similar text; doubtful matches wait for a person.<br>Application by external link: the page says that the application leaves TalentSphere and is not tracked |
| Depends on | JOB-F01, PLT-F10 |
| Integrations | INT-53; consumes JOB-V01, JOB-V02, JOB-V05 |
| Screens / Data / API | JOB-S16 / JOB-E11 / JOB-P46, JOB-P47, JOB-P48, JOB-P50 |

| ID | The system must |
| --- | --- |
| JOB-F12.R1 | ask every channel to remove a post within 15 minutes after it is paused, closed or removed, and show a failure until it is solved |
| JOB-F12.R2 | create at most one post per external reference and organization, however often the item is delivered |
| JOB-F12.R3 | apply all publishing checks to imported items and report the result for each item |
| JOB-F12.R4 | show "From" and the source name on an imported post, and say before leaving that the application continues elsewhere |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F12.A1 | Given the same feed delivered twice / When both runs end / Then the number of posts is unchanged after the second | JOB-F12.T1 | integration |
| JOB-F12.A2 | Given a post live on two channels / When it closes / Then both receive a removal request within 15 minutes | JOB-F12.T2 | integration |
| JOB-F12.A3 | Given an item with a candidate fee / When it is imported / Then it is refused and named in the report | JOB-F12.T3 | integration |
| JOB-F12.A4 | Given a partner without `jobs.write` / When it sends an item / Then the answer is 403 | JOB-F12.T4 | security |
