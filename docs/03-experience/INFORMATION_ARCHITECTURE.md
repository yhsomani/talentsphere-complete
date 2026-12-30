# Information architecture

This file owns where things are: the site map, navigation, contexts, homes, addresses, search, links between objects and names. What each screen contains is in the [screen specifications](SCREEN_SPECIFICATIONS.md); how it behaves is in the [UX specification](UX_SPECIFICATION.md); permissions are in [access control](../02-architecture/ACCESS_CONTROL.md). Everything here is target design.

## 1. Principles

1. **Organize by what a person is trying to do, not by our domains.** Twenty-two domains become at most five destinations in any context.
2. **One context at a time.** Personal and organization work never mix on a screen. The active context is always visible.
3. **Every object has one address.** A job, skill, course, person, credential or event has one page. Other screens link to it instead of copying it.
4. **Nothing appears before it is useful.** A destination is shown when the person has a reason to use it and the release contains it.
5. **Absent, not disabled.** An area that a person has no permission for is left out. A locked item is shown only when the person can do something about it, such as asking an administrator.

## 2. Site map

### 2.1 Whole platform

```mermaid
flowchart TB
  Root["TalentSphere"]
  Root --> Public["Public pages"]
  Root --> Entry["Join, sign in, recover"]
  Root --> Personal["Personal context"]
  Root --> Prof["Professional spaces: teach, mentor, freelance, create, ventures, guardian"]
  Root --> Org["Organization contexts"]
  Root --> Staff["Staff console, separate host"]
  Public --> Entry
  Entry --> Personal
  Personal <-->|"context switcher"| Prof
  Personal <-->|"context switcher"| Org
  Org --> Company["Company"]
  Org --> Inst["Institution"]
  Org --> Agency["Agency"]
  Org --> Trainer["Training provider"]
  Org --> Body["Community or professional body"]
```

### 2.2 Public pages

| Page | Address | Purpose | Features | From |
| --- | --- | --- | --- | --- |
| Landing | `/` | Say what the platform does for a person and for an employer, with one action each | PRO-F01 | R1 |
| Jobs | `/jobs` | Search open jobs | JOB-F02 | R1 |
| Job | `/jobs/{jobId}/{slug}` | Full offer | JOB-F03 | R1 |
| Internships | `/internships` | Jobs search with the internship type fixed | CAM-F01 | R2 |
| Courses | `/courses` | Course catalogue | LRN-F01 | R2 |
| Course | `/courses/{courseId}/{slug}` | Outcomes, price, proof | LRN-F02 | R2 |
| Learning paths | `/paths`, `/paths/{pathId}/{slug}` | Ordered programmes | LRN-F07 | R2 |
| Skill | `/skills/{skillSlug}` | What a skill is and everything linked to it | SKL-F01 | R1 |
| Role | `/roles/{roleSlug}` | What a role needs | SKL-F06 | R1 |
| Person | `/people/{handle}` | Published profile | PRO-F06 | R1 |
| Portfolio | `/people/{handle}/portfolio` | Selected work | PRJ-F02 | R2 |
| Project | `/projects/{projectId}/{slug}` | One piece of work | PRJ-F01 | R1 |
| Organization | `/organizations/{orgHandle}` | Public facts, jobs, courses | ORG-F06 | R1 |
| Credential check | `/verify`, `/verify/{code}` | Check a credential | CRD-F03 | R2 |
| Post | `/posts/{postId}` | One public post | SOC-F03 | R3 |
| Article | `/articles/{articleId}/{slug}` | Long writing | SOC-F06 | R3 |
| Topic | `/topics/{topicSlug}` | Posts, articles and questions on a subject | SOC-F08 | R3 |
| Communities | `/communities`, `/communities/{communitySlug}` | Find and view communities | COM-F01 | R3 |
| Events | `/events`, `/events/{eventId}/{slug}` | Find and view events | EVT-F01 | R3 |
| Mentors | `/mentors`, `/mentors/{handle}` | Find a mentor (sign-in and age 18; not public) | MNT-F02 | R3 |
| Services | `/services`, `/services/{serviceId}/{slug}` | Freelance packages | FRL-F01 | R5 |
| Project briefs | `/briefs`, `/briefs/{briefId}/{slug}` | Freelance work on offer | FRL-F02 | R5 |
| Pricing | `/pricing` | Plans for each kind of customer | PAY-F01 | R2 |
| Help | `/help`, `/help/{articleSlug}` | Help and contact | PLT-F13, TRS-F05 | R1 |
| Policies | `/policies/{policySlug}` | Terms, privacy, community rules, refund rules, grievance contact, every version | TRS-F07, TRS-F10 | R0 |
| Transparency | `/transparency` | Moderation and data-request figures | TRS-F10 | R1 |
| Accessibility | `/accessibility` | Accessibility statement and feedback | PLT-F13 | R1 |

Public browsing needs no account. A person is asked to sign in only when an action must be stored under their name: save, apply, enrol, buy, post, message, report with follow-up. After sign-in the person returns to the same place and the action continues.

### 2.3 Personal context

```mermaid
flowchart LR
  Home["Home"] --> Today["Today"]
  Home --> Plan["Plan: goal, gaps, plan"]
  Learn["Learn"] --> MyL["My learning"]
  Learn --> Prac["Practice"]
  Learn --> Tests["Tests"]
  Learn --> Cat["Courses and paths"]
  Work["Work"] --> Jobs["Jobs"]
  Work --> Apps["Applications"]
  Work --> Offers["Offers"]
  Work --> Campus["Campus"]
  Network["Network"] --> Feed["Feed"]
  Network --> Conn["People"]
  Network --> Comm["Communities"]
  Network --> Ev["Events"]
  Network --> Ment["Mentors"]
  Me["Me"] --> Prof["Profile"]
  Me --> Skills["Skills and evidence"]
  Me --> Wallet["Credentials"]
  Me --> Proj["Projects"]
  Me --> Res["Résumés"]
```

| Destination | Second level | Address | Features | From |
| --- | --- | --- | --- | --- |
| **Home** | Today | `/home` | PLT-F02 | R1 |
| | Plan | `/career`, `/career/gaps`, `/career/plan`, `/career/paths`, `/career/readiness` | CAR-F01, CAR-F02, CAR-F03, CAR-F04, CAR-F05 | R1 goal, R2 plan, R3 paths |
| **Learn** | My learning | `/learn` | LRN-F03, LRN-F16 | R2 |
| | Player | `/learn/{enrolmentId}/lessons/{lessonId}` | LRN-F03 | R2 |
| | Practice | `/practice`, `/practice/{questionId}` | ASM-F04 | R2 |
| | Tests | `/tests`, `/tests/{assignmentId}`, `/attempts/{attemptId}` | ASM-F06, ASM-F08, ASM-F13 | R2 |
| **Work** | Jobs | `/jobs` (the public page with saved and suggested jobs added) | JOB-F02, JOB-F04, JOB-F07 | R1 |
| | Applications | `/applications`, `/applications/{applicationId}` | JOB-F06 | R1 |
| | Offers | `/offers/{offerId}`, `/offers/compare` | REC-F07, CAR-F07 | R1, compare R3 |
| | Interviews | `/interviews/{interviewId}`, `/interviews/prepare` | REC-F05, CAR-F06 | R1, prepare R3 |
| | Campus | `/campus`, `/campus/drives/{driveId}`, `/campus/placements/{placementId}` | CAM-F06, CAM-F02 | R3 |
| **Network** | Feed | `/feed` | SOC-F02 | R3 |
| | People | `/network` | SOC-F01 | R3 |
| | Communities, events, mentors | the public pages with "mine" first | COM-F01, EVT-F02, MNT-F02 | R3 |
| | Sessions | `/sessions/{sessionId}` | MNT-F04 | R3 |
| **Me** | Profile | `/profile`, `/profile/visibility`, `/profile/analytics` | PRO-F02, PRO-F05, PRO-F09 | R1, analytics R3 |
| | Skills and evidence | `/profile/skills`, `/profile/skills/{skillSlug}` | SKL-F02, SKL-F03 | R1 |
| | Credentials | `/credentials`, `/credentials/{credentialId}` | CRD-F01, CRD-F04 | R1 |
| | Projects | `/profile/projects` | PRJ-F01 | R1 |
| | Résumés | `/resumes`, `/resumes/{resumeId}` | PRO-F04 | R1 |

Always in the header, in every context and not counted as destinations: search, messages (`/messages`, `/messages/{conversationId}`), notifications (`/notifications`), calendar (`/calendar`), help, and the person menu (settings, orders, context switcher, sign out).

| Header or person-menu area | Address | Features |
| --- | --- | --- |
| Join, sign in, recover | `/join`, `/sign-in`, `/recover` | IDN-F01, IDN-F02, IDN-F04 |
| Onboarding | `/welcome` | PRO-F01 |
| Settings: account and security | `/settings/account`, `/settings/security` | IDN-F03, IDN-F05 |
| Settings: privacy, consent, data | `/settings/privacy`, `/settings/data` | IDN-F07, IDN-F08 |
| Settings: notifications | `/settings/notifications` | PLT-F01 |
| Settings: language, region, display | `/settings/preferences` | PLT-F12 |
| Settings: work preferences | `/settings/work-preferences` | PRO-F07 |
| Settings: connections | `/settings/connections` | PLT-F10, PLT-F11 |
| Settings: reports, decisions and support access | `/settings/safety` | TRS-F01, TRS-F03, TRS-F05 |
| Settings: blocked people and contact rules | `/settings/safety/contact` | SOC-F01, SOC-F02, SOC-F08, SOC-F11 |
| Checkout, orders, plan | `/checkout/{orderId}`, `/orders`, `/settings/plan` | PAY-F02, PAY-F04, PAY-F08, PAY-F09 |
| My support requests | `/help/requests` | TRS-F05 |

### 2.4 Professional spaces

A capability from IDN-F05 opens a space. It belongs to the same person and has its own navigation.

| Space | Capability | Address | Destinations | Features | From |
| --- | --- | --- | --- | --- | --- |
| Teach | `instructor` | `/teach` | Home, Courses, Learners, Questions, Earnings | LRN-F11, LRN-F13, LRN-F10, PAY-F06 | R2 |
| Mentor | `mentor` | `/mentor` | Home, Bookings, Availability, Offerings, Earnings | MNT-F01, MNT-F03, MNT-F04, PAY-F06 | R3 |
| Create | `creator` | `/create` | Home, Posts, Articles, Newsletters, Audience | SOC-F06, SOC-F07, SOC-F10 | R4 |
| Freelance | `freelancer` | `/freelance` | Home, Find work, Proposals, Contracts, Earnings | FRL-F01, FRL-F03, FRL-F04, FRL-F05 | R5 |
| Ventures | `founder` | `/ventures`, `/ventures/{ventureId}` | Home, Assumptions, Team, Progress | VEN-F01, VEN-F02, VEN-F04 | R5 |
| Guardian | `guardian` | `/guardian` | Home, Young people, Requests, Safety | IDN-F09 | R3 |

Before R4 a person who writes articles uses `/articles/new` from the feed; the Create space opens only when creator tools exist. A person hiring a freelancer uses `/briefs` in a personal context or `/o/{orgHandle}/briefs` in an organization context.

### 2.5 Organization contexts

Every organization address starts with `/o/{orgHandle}`. Units, where used, are a filter in the address (`?unit={unitId}`), so that a link keeps its meaning for a person who sees several units.

| Destination | Second level | Address after `/o/{orgHandle}` | Features | From |
| --- | --- | --- | --- | --- |
| **Home** | — | `/home` | PLT-F02 | R1 |
| **Hiring** | Jobs | `/jobs`, `/jobs/{jobId}` | JOB-F01, REC-F02 | R1 |
| | Requisitions | `/requisitions` | REC-F01 | R4 |
| | Candidates | `/candidates/{candidateId}` | REC-F03, REC-F06, REC-F08 | R1 |
| | Interviews | `/interviews` | REC-F05, ASM-F12 | R1, live room R4 |
| | Offers | `/offers` | REC-F07 | R1 |
| | Find people | `/talent`, `/talent/pools` | REC-F09, REC-F10 | R2 |
| | Clients (agency) | `/clients` | REC-F13 | R4 |
| | Campus | `/campus` | CAM-F05, CAM-F07, CAM-F09 | R3 |
| | Tests | `/assessments` | ASM-F01, ASM-F05, REC-F04 | R2 |
| **Learning** | Courses | `/courses` | LRN-F11, LRN-F12 | R2 |
| | Programmes and cohorts | `/programmes`, `/cohorts` | LRN-F07, LRN-F08, LRN-F17 | R2, cohorts R3 |
| | Assigned training | `/training` | ORG-F08 | R4 |
| | Certificates | `/credentials` | CRD-F02, CRD-F06 | R2 |
| **Placement** (institution) | Drives, employers, internships, reports | `/placement`, `/placement/drives/{driveId}`, `/placement/employers`, `/placement/reports` | CAM-F05, CAM-F07, CAM-F02, CAM-F08 | R3 |
| **People** | Members and roles | `/members` | ORG-F02 | R0 |
| | Units | `/units` | ORG-F03 | R4 |
| | Students and faculty (institution) | `/students`, `/academics` | ORG-F07 | R3 |
| | Employee skills and internal roles | `/workforce`, `/mobility` | ORG-F09, ORG-F10 | R4 |
| | Verification requests | `/verifications` | CRD-F04 | R1 |
| **Presence** | Page, updates, communities, events | `/page`, `/communities`, `/events` | ORG-F06, SOC-F09, COM-F05, EVT-F01 | R1 page, R3 rest |
| **Reports** | — | `/reports` | REC-F12, ORG-F11 | R2 hiring, R4 all |
| **Manage** | Settings, verification, billing, connections | `/settings`, `/settings/verification`, `/billing`, `/settings/connections` | ORG-F04, ORG-F05, PAY-F05, PLT-F10, IDN-F10 | R1, billing and connections R4 |

Reports and Manage are not counted as working destinations. They sit in a separate lower group and only for people who hold their permissions. This keeps the working group at five or fewer:

| Organization type | Working destinations shown to an owner | Home answers |
| --- | --- | --- |
| Company, first job (no units, fewer than 10 members) | Home, Hiring, People, Presence | Who needs an answer today? |
| Company with training | Home, Hiring, Learning, People, Presence | Which roles and learners are stuck? |
| Institution | Home, Learning, Placement, People, Presence | Which students and drives need action? |
| Agency | Home, Hiring (with Clients first), People, Presence | Which client roles are waiting? |
| Training provider | Home, Learning, People, Presence, Earnings | Which learners and courses need action? |
| Community or professional body | Home, Communities, Events, People, Presence | Which members, posts and events need action? |

For a training provider, Earnings is `/o/{orgHandle}/earnings` (PAY-F06). For a community body, Communities and Events move from Presence to the first level. A recruiter in any company sees Home and Hiring only; an interviewer sees Home and Interviews only.

### 2.6 Staff console

The console has its own host, its own sign-in with step-up, and no link from the public product. Addresses below are on that host.

| Area | Address | Staff roles | Features | From |
| --- | --- | --- | --- | --- |
| Home | `/` | all, by role | TRS-F09 | R1 |
| Cases | `/cases`, `/cases/{caseId}` | `staff_moderator`, `staff_trust_analyst` | TRS-F02, TRS-F04 | R1 |
| Appeals | `/appeals` | `staff_moderator`, `staff_trust_analyst`; never the person who decided the case | TRS-F03 | R1 |
| Verification | `/verifications` | `staff_verification` | ORG-F05, CRD-F05 | R1 |
| Course review | `/course-reviews` | `staff_content_reviewer` | LRN-F12 | R2 |
| Support | `/support`, `/support/{ticketId}` | `staff_support` | TRS-F05 | R1 |
| People and organizations | `/accounts`, `/organizations` | `staff_support`, `staff_trust_analyst` | TRS-F08 | R1 |
| Finance | `/finance` opens the finance section of the staff home (TRS-S21); `/finance/reconciliation`, `/finance/payouts`, `/finance/refunds` and the other PAY-S14 to PAY-S19 lists | `staff_finance` | PAY-F01, PAY-F06, PAY-F08, PAY-F10 | R2 |
| Privacy | `/privacy`, `/privacy/holds`, `/privacy/grievances` | `staff_privacy` | TRS-F10 | R1 |
| Configuration | `/config`, `/config/flags`, `/config/taxonomy`, `/config/policies` | `staff_platform_admin` (settings and flags; `staff_security` also flags); taxonomy: `staff_content_reviewer`; policies: `staff_privacy` | TRS-F07, SKL-F01 | R0 |
| Access and audit | `/access`, `/audit` | `staff_security`, `staff_auditor` | TRS-F06 | R0 |

### 2.7 Features without a destination of their own

These live inside another page. They are listed so that every feature has a known place.

| Place | Features found there |
| --- | --- |
| Job page and its steps | JOB-F05 apply (`/jobs/{jobId}/apply`), JOB-F09 pay insight, JOB-F11 referral |
| Organization page | JOB-F08 employer reviews; SOC-F09 updates |
| `/o/{orgHandle}/jobs/{jobId}` | JOB-F10 promotion, JOB-F12 distribution |
| `/o/{orgHandle}/settings/hiring` | REC-F11 workflow configuration, REC-F14 hand-over |
| Player | LRN-F04 quizzes, LRN-F05 assignments, LRN-F06 guided projects, LRN-F09 live sessions |
| My learning | LRN-F15 certificates, LRN-F19 review practice |
| `/o/{orgHandle}/courses` and `/teach` | LRN-F18 import, export and launch of standard packages |
| Course page | LRN-F14 reviews, LRN-F20 financial aid |
| Practice and tests | ASM-F02 and ASM-F03 workspace, ASM-F10 open exercises, ASM-F11 mock interviews (`/practice/interviews`), ASM-F09 appeal on the attempt page |
| `/o/{orgHandle}/assessments` | ASM-F07 grading |
| Campus | CAM-F03 completion, CAM-F04 apprenticeship (as a placement) |
| Plan | CAR-F08 assistant as a panel, CAR-F09 check-ins |
| Skills and evidence | SKL-F04 endorsements, SKL-F05 freshness |
| Skill and role pages | SKL-F07 demand insight |
| Profile | PRO-F03 import, PRO-F08 recommendations, PRO-F10 languages |
| Project page | PRJ-F03 links, PRJ-F04 confirmations, PRJ-F05 team, PRJ-F06 feedback. PRJ-F07 is a tab at `/projects/opportunities` |
| Credential page | CRD-F07 export and import |
| Messages | MSG-F01, MSG-F02 requests tab, MSG-F03 context header, MSG-F04 groups, MSG-F05 warnings |
| Community page | COM-F02 spaces, COM-F03 questions, COM-F04 library, COM-F06 alumni type, COM-F07 membership |
| Event page | EVT-F03 check-in, EVT-F04 live room, EVT-F05 entries, EVT-F06 contest, EVT-F07 fair, EVT-F08 ranking |
| Post and profile | SOC-F04 responses, SOC-F05 share a result, SOC-F11 introduction |
| Freelance contract page | FRL-F06 dispute, FRL-F07 reviews, FRL-F08 team; PAY-F07 payment state |
| Ventures and Mentor | VEN-F03 programmes, MNT-F06 groups, MNT-F07 feedback |
| Checkout | PAY-F03 codes and grants |
| "Create or join an organization" | ORG-F01 at `/organizations/new` |
| Everywhere, no page of their own | IDN-F06, PLT-F04, PLT-F06, PLT-F07, PLT-F08, PLT-F09 (consent in privacy settings), PLT-F14 |

Every public page footer, the sign-up page, account settings and the apps' about screen link to the privacy notice, terms, cookie choices, accessibility statement and business contact.

## 3. Navigation

| Part | Wide (over 1024 px) | Medium (640 to 1024 px) | Small (under 640 px) |
| --- | --- | --- | --- |
| First level | Left rail with icon and word, 5 items at most, then Reports and Manage where allowed | Rail with icon and word below it | Bottom bar, 5 items at most, icon and word |
| Second level | Under the open first-level item in the rail | Tabs under the page title | Tabs that scroll sideways, with the next tab partly visible |
| Header | Context name, search field, create, messages, notifications, person menu | Same, search as an icon | Context name, search, messages, notifications. The person menu is inside "Me", or in the header of an organization context |
| Create button | Menu of what this person can create here | Same | Same menu, opened from the header |
| Breadcrumbs | From the third level down | Same | One "back to {parent}" link |
| Focus screens (LT-FOCUS, LT-PLAYER in a test) | No rail; a labelled exit | Same | No bottom bar; a labelled exit |

Rules:

1. Icons in navigation always have words. The words stay the same at every size.
2. The current item is marked by weight, a bar and `aria-current`, not by colour alone.
3. The order of destinations is fixed. Use does not rearrange it.
4. "Back" returns to the previous list with the same filters, position and selection.
5. A count on a navigation item means "things that wait for you". Suggestions and promotions never create a count.
6. The page address holds filters, sort, tab and selected record, so that a page can be shared, reloaded and restored. It never holds personal data, a search for a named person, or a secret.
7. A skip link to the main content is the first focusable element.

## 4. Context switcher

The switcher is the context name in the header (component CMP-46 in the [design system](DESIGN_SYSTEM.md)).

| Matter | Rule |
| --- | --- |
| Contents | Personal first, then professional spaces, then organizations by last use; a search field from 8 entries; "Add a capability" and "Create or join an organization" at the end |
| Each entry | Name, logo or picture, role in words ("Recruiter"), and a count of items that wait |
| Switching | Opens that context's home. An unsaved form asks first (PAT-07) |
| Links | A link to an organization page opens in that context if the person is a member, and says "You are now working as Asha Rao, Recruiter at Example Ltd". If not a member: no access, or not found where the record must stay hidden |
| Two tabs | Each tab keeps its own context. The server receives the context with every request |
| Identity in actions | A button that speaks for an organization names it: "Send as Example Ltd" |
| Colour | Personal, organization and staff headers differ by label and logo as well as by colour |
| Removed membership | The next action shows "You no longer work in Example Ltd" and returns to personal |

A person with only a personal context sees no switcher. It appears with the second context.

## 5. Homes

A home answers one question: what is the most useful thing to do next here? It uses LT-DASH. Blocks appear in the priority order below. A block with nothing in it is not shown, so the first visible block is always useful. The home shows at most 6 blocks and one primary action.

| Priority class | Meaning | Can be dismissed |
| --- | --- | --- |
| P1 | A deadline or a person is waiting | No, only done |
| P2 | Work in progress | Yes, returns on change |
| P3 | A suggestion with a reason | Yes, for good |
| P4 | Overview and figures | Can be hidden |

| Context | P1 | P2 | P3 | P4 |
| --- | --- | --- | --- | --- |
| Personal | Interview, test or offer with a date; security alert; payment problem; unanswered recruiter message | Next plan item; course to continue; application not sent; profile claim awaiting an answer | One job, one course, one person or event, each with its reason | Progress to goal by dimension; recent evidence |
| Teach | Learner questions over 48 hours (config); grading due; course change requested by review | Draft course; cohort starting | One improvement from learner results | Active learners, completion, earnings |
| Mentor | Session today; booking to accept; conduct notice | Agreed actions to follow | Free time that many mentees look for | Sessions held, reviews, earnings |
| Create | Comments that need an answer; correction request | Drafts and scheduled posts | One topic followers ask about | Reach, with the 10-person floor |
| Freelance | Milestone due; change to answer; dispute deadline | Open proposals | One brief with a reason | Earnings, contracts |
| Ventures | Member request; programme deadline | Assumptions under test | One person who may complete the team | Milestones |
| Guardian | Consent request; safety notice | Permissions that end within 30 days | — | What the young person can and cannot do, in plain words |
| Company: recruiter | Candidates without an answer past the promised date; interviews today; offer expiring | Jobs in draft or returned | One pool member who agreed to contact and may suit an open job | Pipeline by job |
| Company: hiring manager | Decisions waiting; scorecards missing | Open roles | — | Time in stage for own roles |
| Company: interviewer | Interviews today; scorecards to finish | — | — | — |
| Company: learning or people lead | Mandatory training overdue | Assignments in progress | One programme that covers a stated gap | Completion by unit, with the 10-person floor |
| Institution: placement | Drive steps today; students with document problems; offers to confirm | Drives in preparation; internships without a check-in | Employers who hired before and have open roles | Outcomes by programme with definitions |
| Institution: administration | Failed import rows; verification requests | Intakes in preparation | — | Students, programmes, activity |
| Agency | Client answers due; candidates awaiting an update | Open client roles | — | Submissions and outcomes by client |
| Training provider | Review changes requested; refund requests; grading due | Draft courses, cohorts | One course improvement | Enrolment, completion, earnings |
| Community body | Reports in the queue; event today | Join requests | A question without an answer after 3 days (config) | Active members, answered questions |
| Staff | Cases and tickets nearest to their time limit | Assigned work | — | Queue health for the role |

Accounts aged 13 to 17 get P1 and P2 blocks and fixed editorial content instead of P3, because targeted recommendations are not allowed for them.

## 6. Addresses

| Rule | Detail |
| --- | --- |
| Form | Lower case, hyphens, plural nouns, no file endings, no trailing slash |
| Identity | Records use `{id}/{slug}`; the ID decides, the slug is for reading. A wrong or old slug redirects permanently to the current one |
| Names people choose | `handle` and `orgHandle` are 3 to 30 characters, letters, digits and hyphens. A changed handle redirects for 12 months (config) and is not given to anyone else in that time |
| Reserved words | Every first-level word in this file, plus `new`, `opportunities`, `portfolio`, `admin`, `api`, `support`, `official`, `staff`, and names of the platform |
| Language | One address for all languages; the language is a preference. Public pages that exist in more languages also have `/hi/…` so that search engines can index them, with links between versions |
| Lists | `?q=`, named filters, `?sort=`. Filter names equal the API's names |
| Dialogs | A dialog that shows a record has the record's address. A small confirmation has none |
| Ended records | A closed job or past event keeps its page, says so, and links to similar open ones. After its retention period it answers "gone" (410) |
| Removed for policy | "This is no longer available." The page does not reveal the reason to others |
| Private | Never indexed. Only published profiles, open jobs, published courses, public posts, communities and events are offered to search engines. A person can publish a profile and still refuse indexing (PRO-F05) |

This file owns the first-level destinations and the second level shown in the tables of section 2. The deeper addresses of a screen (new, edit, tabs, steps) belong to the [screen specifications](SCREEN_SPECIFICATIONS.md) and follow the rules above. The destinations below are reached from a parent or a message and have no place of their own in the menus.

| Address | Reached from | Purpose | Features |
| --- | --- | --- | --- |
| `/search`, `/search/saved` | Header | Full results and saved searches | PLT-F03 |
| `/account-status` | Sign-in | State of a restricted or closing account | IDN-F01, TRS-F03 |
| `/invitations` | Message, person menu | Organizations that invite the person | ORG-F02 |
| `/pay` | Jobs | Pay reports for a role and place | JOB-F09 |
| `/referrals`, `/submissions/{submissionId}` | Jobs, message | Referrals; proposals by agencies | JOB-F11, REC-F13 |
| `/projects/opportunities` | Projects | Open project roles | PRJ-F07 |
| `/portfolio-links/{token}`, `/feedback/{feedbackId}` | Message | Private portfolio; requested project feedback | PRJ-F02, PRJ-F06 |
| `/bookings/{bookingId}` | Sessions | One mentoring booking and its review | MNT-F03, MNT-F07 |
| `/instructors/{handle}` | Course | Who teaches | LRN-F13 |
| `/newsletters/{newsletterSlug}` | Article, message | Subscribe, confirm, leave | SOC-F07 |
| `/library/{itemId}`, `/leaderboards/{leaderboardId}` | Community, event | One resource; one ranking | COM-F04, EVT-F08 |
| `/files/{fileId}/captions`, `/meet/{roomId}`, `/authorize` | The owning screen, or an outside app | Captions; meeting room; permission for an outside app | PLT-F06, PLT-F11, PLT-F10 |
| `/o/{orgHandle}/messages`, `/o/{orgHandle}/mentoring`, `/o/{orgHandle}/ventures/{programmeId}` | Hiring, People, Presence | Shared inbox; mentoring programme; incubator programme | MSG-F01, MNT-F05, VEN-F03 |
| Staff: `/operations`, `/course-aid`, `/mentor-reviews` | Console home | Messages, search and events in operation; course aid; mentor checks | PLT-F01, LRN-F20, MNT-F01 |

## 7. Search and the command menu

**Search (PLT-F03).** One field, opened with `/` or `Ctrl+K` (`Cmd+K`).

| Step | Behaviour |
| --- | --- |
| Before typing | Recent searches (can be cleared and turned off) and quick actions for this context |
| While typing | After 2 characters: up to 3 groups of up to 3 results, then "See all results for …". Titles that match a skill or role come first because they lead to everything else |
| Results page | `/search?q=…&type=…`. Types: All, Jobs, Courses, People, Organizations, Skills, Communities, Events, Mentors, Posts. A type is shown only when its release and the person's rights allow it |
| Order | Relevance, stated as such. Promoted items are in marked places only (PAT-19) |
| Spelling and language | Suggests a correction without replacing the words typed. Hindi and Latin spellings of a skill lead to the same skill |
| No result | Says what was searched, offers removal of the narrowest filter, a saved search (JOB-F04) and a wider skill |
| Rights | A person sees only what they may see. The count never reveals hidden records |

In an organization context the same field searches the organization's jobs, candidates, members, students and courses first, with "Search all of TalentSphere" as the last line.

**Command menu (PLT-F05).** The same field accepts actions. Typing `>` lists actions only. Every action in the menu also exists on a screen; the menu is a shortcut and never the only way. It lists only what the person may do now. Actions that send, pay or delete open their normal screen or confirmation. Examples: "Go to applications", "Create résumé", "Post a job", "Switch to Example Ltd", "Turn on dark mode".

## 8. Links between objects

A person should be able to walk from any object to the next useful one. The skill is the junction.

```mermaid
flowchart LR
  Skill["Skill"] --- Role["Role"]
  Skill --- Course["Course"]
  Skill --- Job["Job"]
  Skill --- Evidence["Evidence"]
  Skill --- Person["Person"]
  Role --- Job
  Job --- Org["Organization"]
  Course --- Org
  Course --- Credential["Credential"]
  Credential --- Evidence
  Project["Project"] --- Evidence
  Test["Test"] --- Evidence
  Evidence --- Person
  Person --- Org
  Event["Event"] --- Org
  Community["Community"] --- Skill
  Mentor["Mentor"] --- Skill
```

| From | Always links to | Rule |
| --- | --- | --- |
| Skill | Roles that need it; own evidence; ways to prove it (tests, projects); courses; jobs; communities; mentors; people | People are shown only if they made the skill public. Own evidence comes first when signed in |
| Role | Required skills with the source of the requirement; open jobs; paths; "Set as my goal" | Uncertainty is stated |
| Job | Organization; each required skill; own evidence for each; ways to close a gap; similar jobs | "Apply" stays the main action. Learning links never suggest that applying must wait |
| Course | Skills taught; credential earned and its evidence level; instructor; jobs that ask for these skills | No promise of a job |
| Person | Evidence behind each skill; projects; organizations; credentials | Only what the viewer may see |
| Evidence | Source record; issuer; skill; dispute | Each item says who can see it |
| Credential | Issuer; criteria; status; holder if shown | Public check page |
| Organization | Verification state; jobs; courses; events; community | Unverified is stated |
| Application | Job as it was when applying; messages; interview; offer; own snapshot | |
| Project | Contributors; skills; evidence; feedback | Contributors appear only after they agree |
| Event | Organizer; result; evidence earned; related community | |
| Mentor | Topics as skills; evidence; offerings; next free time | |

Links across domains show the other object's current name and state. If the object is gone, the link shows its last known name and "no longer available".

## 9. Notifications entry

| Matter | Rule |
| --- | --- |
| Entry | A bell in the header with a count of unread items that need action. Other unread items show a dot |
| Panel | The latest 20 in two tabs: "Needs action" and "Updates". Each has who, what, when, one action and the context it belongs to |
| Contexts | One bell for all contexts. Items from another context name it. Opening one switches context |
| Full page | `/notifications` with filters by type and context |
| Settings | One link from the panel and from every email to the exact setting |
| Messages | Own entry, not repeated under the bell |
| Rules for sending | See [UX specification](UX_SPECIFICATION.md#7-notification-experience) |

## 10. Permissions and visibility

| Situation | What the person sees |
| --- | --- |
| The context lacks the permission for a whole destination | The destination is absent |
| The context may view but not change | The record without edit actions, and one line: "You can view this. Ask Priya N. to change it." when an administrator is known |
| The plan does not include it | The item with "Included in {plan}" and one link. At most one such item on a screen, never on a P1 block |
| The organization is not verified | Hiring drafts can be prepared; publishing explains the verification step |
| The capability is not opened | The space is absent. "Add a capability" describes it |
| The release does not include it | Absent. No "coming soon" entries |
| The region or age rule prevents it | Absent. Direct address: "This isn't available for your account", with a help link |
| The account is restricted | Read-only with the reason and the appeal link. A deep link opens only the person's own data this way; any other target shows the restriction notice |

## 11. Gradual exposure

A new person meets at most three working destinations beside Home. Others join when there is a reason.

| Destination | Appears in the navigation when |
| --- | --- |
| Home, Me | Always |
| Work | The person's stated intent includes work, or they open a job, or an institution adds them to a placement programme |
| Learn | Intent includes learning or proof, or they open a course or test, or training is assigned |
| Network | They connect with someone, join a community, register for an event, or pick this intent |
| Professional spaces | They add the capability |
| Reports, Manage | They hold the permission and at least one record exists |

When a destination appears, a single line says so once: "Learn is now in your menu, because you started a course." It is never removed because of low use; the person can hide or show Work, Learn and Network in preferences. Every page stays reachable by search and by address, whether or not its destination is shown.

Within a screen the same idea applies: common choices are visible, rare ones sit behind one labelled "More options". Required fields and costs are never hidden there.

## 12. People aged 13 to 17

From R3, with verifiable guardian consent (IDN-F09).

| Area | Access |
| --- | --- |
| Home | Yes, without personalised suggestions |
| Learn | Free courses, practice and enrolments made by the school or guardian. No checkout; a paid item says "Ask your guardian" and sends the request to the guardian space |
| Career exploration | Goals and path explorer (CAR-F01, CAR-F04). The School explorer, CAM-F10, from R4 |
| Work, Offers, Campus placement | Absent |
| Network | No feed ranking and no people search. Communities of their own institution and course only. No public posts |
| Mentors | No open marketplace. Programmes run by their own institution only, visible to the guardian (MNT-F05, R4) |
| Messages | Only with people who share their institution, course or booking. No requests from strangers |
| Profile | Private. No public address, no listing, no search indexing |
| Header | Shows "Get help" next to the person menu: report, block, helpline information for the country, guardian contact |
| At 18 | The person is told 30 days before (config), chooses what to open, and nothing becomes public by itself. The guardian link ends |

The guardian space shows what the young person can do, consents given, time-stamped safety notices and purchases. It does not show private messages or answers, and the young person is told what the guardian can see.

## 13. An empty platform and the first months

Early on there will be few jobs, courses and people. The design must be honest and still useful.

| Situation | Behaviour |
| --- | --- |
| Few jobs in total | The list shows every match and the number found. No invented counts and no "trending". An alert (JOB-F04) is the main action after the last result |
| No job in the person's city | Shows remote and nearby jobs under their own heading, never mixed in silently |
| No courses for a skill | Shows practice and project ideas for the skill if they exist, and states that no course is available |
| Category with fewer than 3 items (config) | The category is not shown as navigation; search still finds the items |
| Demand or pay figure below the sample limit | "Not enough data yet" with the number needed. Never an estimate presented as fact |
| No reviews | "No reviews yet". No borrowed ratings |
| New organization without candidates | The job page offers sharing and an institution invitation. The dashboard says when the post was published and how many saw it |
| Empty community | A community cannot be listed until it has rules, one owner and 3 starting threads (config) |
| New member with no connections | The feed offers topics to follow and is chronological |
| Region not open yet | Accepts a place on a notice list with one purpose, and works for reading public pages |

Value that needs no other user comes first: a profile and résumé, a role's requirements, practice, and an own evidence record. These work for the first person who joins.

## 14. Names

| Rule | Example |
| --- | --- |
| Use the word people use at work | "Jobs", not "Opportunities"; "Tests", not "Assessment instruments" |
| One thing has one name everywhere | An "application" is never also a "submission" |
| Destinations are nouns; buttons are verbs with an object | "Courses"; "Start course" |
| "My" is used only where the same page has a public version | "My communities" beside "All communities" |
| Say who acts | "Example Ltd declined", not "Status changed" |
| No product nicknames, no abbreviations | "Skills and evidence", not a brand name |
| Hindi names are chosen by a native editor, not translated word by word | Recorded in one glossary |

| Term in the interface | Means | Not called |
| --- | --- | --- |
| Evidence | A proof behind a skill | Endorsement score, trust score |
| Fit | What matches and what does not | Match score, ranking |
| Application | A candidate's request for one job | Submission, entry |
| Offer | A formal offer from a named employer | Deal |
| Test | Any timed assessment | Challenge, quiz (a quiz is ungraded, inside a course) |
| Certificate | Issued for a course or programme | Badge |
| Badge | Issued for a proven skill or result | Certificate |
| Credential | Collective name for certificates, badges and verified claims | Document |
| Organization | Any company, institution, agency or body | Tenant, workspace |
| Drive | A campus placement programme by one employer | Event |
| Brief | A client's description of freelance work | Job |
| Goal | The role a person works towards | Target |
| Promoted | Paid placement | Featured, recommended |

## 15. Checks

The architecture is accepted when these are met. They are targets, not results.

| Check | Method | Target |
| --- | --- | --- |
| People find the right destination | Tree test with at least 30 people for each main audience, 10 tasks | 80% correct at first try, no task under 65% |
| Names are understood | Open card sort, 15 people a language | Main names chosen without help by 80% |
| New users are not overwhelmed | Navigation items counted for a new account | 4 or fewer first-level items |
| Contexts are not confused | Task test with people in two contexts | No action sent from the wrong context |
| Every page can be reached | Link check of the built product | No page without a route in from navigation or a parent |
| Addresses last | Redirect test | No broken published address after a rename |

## 16. Experience, navigation and context architecture (proposed)

Merged from `EXPERIENCE_NAVIGATION_AND_CONTEXT.md` on 2026-12-29; the status lines below apply to this section only.

**Document ID:** DOC-UX-ARCH-001  
**Status:** PROPOSED — greenfield experience architecture  
**Owner:** Principal UX Architecture  
**Companion:** [Master Blueprint](../../specs/002-greenfield-ecosystem-blueprint/spec.md)

### 16.1 Experience model

TalentSphere is one product with distinct workspaces, not a single dashboard with every feature exposed to every user. Navigation is derived from intent, capability, role, active context, subscription entitlement, lifecycle state and device constraints. The same person may enter as a learner, then act as a mentor or an organization recruiter, but these are explicit journeys and authorization contexts.

### 16.2 Experience surfaces

| Surface ID | Surface | Primary users | Navigation and responsibility |
|---|---|---|---|
| SUR-001 | Public web | Visitor, prospect, credential verifier | Product explanation, public learning/opportunity discovery, public credential verification, pricing, legal and support |
| SUR-002 | Personal workspace | Individual account holders | Home, career goals, skills/evidence, learning, projects/portfolio, opportunities, applications, connections, settings and data rights |
| SUR-003 | Expert workspace | Instructor, mentor, assessor, creator | Qualification, content/session creation, assignments, reviews, learner support, rights, quality and earnings |
| SUR-004 | Organization workspace | Employer, institution, provider, enterprise, community | Organization switcher, team, verification, roles, billing, programmes, jobs, candidates, learning and reports |
| SUR-005 | Hiring workspace | Recruiter, hiring manager, interviewer | Requisition, applicant pipeline, evidence packet, interview, scorecards, decisions, communications and audit |
| SUR-006 | Institution workspace | Placement, faculty and programme staff | Cohorts, course/programme mapping, student consent, employer engagement, placement and outcome reports |
| SUR-007 | Commerce workspace | Buyer, seller, finance operator | Plan, entitlement, quote, order, invoice, payment status, refund, payout and reconciliation views |
| SUR-008 | Trust and support | Reporter, subject, support, moderator, appeal reviewer | Report, case status, secure communication, evidence request, appeal and remedy |
| SUR-009 | Platform operations | Authorized staff | Restricted queues for reliability, risk, policy, content, finance and audit |
| SUR-010 | Partner/developer portal | Integration partner, customer developer | App registration, scopes, sandbox, events, versioning, logs, rotation and support |

### 16.3 Global navigation principles

1. **Always show context.** Clearly display whether the user acts personally or for which organization/unit and in which role.
2. **Explicit switching.** Context switch is a dedicated action with a confirmation when drafts or open workflows are affected.
3. **No privilege blending.** Switching context does not inherit permissions, saved filters or candidate access from the previous context.
4. **Task-first navigation.** Surface the next useful action for the active lifecycle; do not turn the home page into a feature catalogue.
5. **Evidence is inspectable.** Every claim or recommendation links to provenance, explanation, date, status and sharing controls.
6. **Transparent outcomes.** Status, decision owner, next step, expected time and appeal/support route are visible where appropriate.
7. **Progressive disclosure.** Advanced configuration belongs to the workspace and role that needs it.
8. **Safe exits.** Destructive actions, payment commitments, public sharing and irreversible changes require contextual explanation and undo/recovery policy.
9. **No hidden upsell gates.** Paid limits are described before the user invests work; safety and data rights are never paywalled.
10. **Consistent global patterns.** Search, notifications, help, locale, account settings, consent and context remain predictable.

### 16.4 Screen discovery method

Do not fix a target screen count. A screen is added when a distinct user task, decision, configuration, permission state or recovery path requires a stable experience contract. Do not inflate screen inventories by treating every responsive layout as a separate screen; document responsive variants in the owning screen.

Every screen specification must define:

- ID, owner, name, goal, user problem and related journey.
- Surface, route, navigation parent, deep-link rules and exit destinations.
- Supported roles, active context, permission and purpose checks.
- Primary/secondary actions and action identifiers.
- Data required, data owner, field-level visibility and freshness.
- Layout regions, information priority, components and content rules.
- Input type, constraints, validation timing and validation message.
- Loading, empty, partial, offline, success, failure, pending, disabled and denied state.
- Retry, resume, cancellation, correction, rollback, support and appeal routes.
- Overlay inventory: dialog, modal, drawer, popover, sheet, menu, toast, banner, tooltip and confirmation.
- Notification triggers, recipient, channel and preference.
- Analytics events, metric owner and privacy classification.
- Accessibility name/role/state, focus order, keyboard and screen-reader behaviour.
- Responsive behavior, touch targets, zoom/reflow and orientation.
- Localization: text expansion, dates, numbers, currencies, pluralization and RTL.
- Acceptance criteria, test scenarios, decision dependencies and last review.

### 16.5 Interaction contract

Every actionable control follows the one contract in [Flow standards §3](FLOW_STANDARDS.md#3-interaction-contract). Existing operation IDs identify the behaviour; no second family of action IDs is used.

### 16.6 Global state families

- **Loading:** initial, refresh, lazy section, background save and long-running task.
- **Empty:** first use, no results, filtered-out, no permission-visible records, expired and no longer available.
- **Success:** saved, submitted, published, issued, sent, completed and reconciled.
- **Partial:** some sources unavailable, some imports failed, partial results or partial refunds.
- **Failure:** validation, network, service, provider, rate limit, conflict, timeout and unknown outcome.
- **Restricted:** authentication, permission, purpose, consent, age, account, tenant, moderation, entitlement and legal restriction.
- **Recovery:** retry, resume, refresh, reauthenticate, request access, contact support, appeal, export and cancel.
- **Terminal:** completed, rejected, withdrawn, expired, revoked, closed, deleted or legally retained.

A generic error page is not sufficient for a workflow that has money, evidence, applications, safety or external side effects.

### 16.7 Navigation and journey quality gates

- Every screen has at least one journey, trigger and exit destination.
- Every journey step links to a screen or an explicit non-UI actor/system action.
- Every terminal state explains why it ended and what remains possible.
- Every protected route has an authorization-denied experience that does not reveal record existence.
- Every modal/sheet/drawer has focus handling, close/escape policy and post-close focus restoration.
- Every important action has success/failure/pending feedback and no silent data loss.
- Back navigation never repeats a payment, application submit, assessment submission or irreversible action without idempotency and confirmation.
- Mobile and web share the same business outcomes but may use different presentation patterns.

### 16.8 Required validation

Validate the navigation with real learners, candidates, recruiters, instructors, institution administrators and assistive-technology users. A document review cannot prove findability, comprehension, cognitive load, language clarity or accessible use.
