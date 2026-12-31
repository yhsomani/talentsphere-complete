# Screens: projects, career development and mentorship

Screens of PRJ, CAR and MNT. Shared states, form rules, layouts and accessibility are in the [screen specifications](../../03-experience/SCREEN_SPECIFICATIONS.md), patterns (PAT) in the [UX specification](../../03-experience/UX_SPECIFICATION.md) and components (CMP) in the [design system](../../03-experience/DESIGN_SYSTEM.md). "States" lists only what differs from the default. A missing row for validation, small screen or accessibility means that the default, or the field table below the screen, applies.

## PRJ — Projects and portfolio

```mermaid
flowchart LR
  S01[PRJ-S01 My projects] --> S02[PRJ-S02 Project editor]
  S02 --> S06[PRJ-S06 Source links]
  S02 --> S03[PRJ-S03 Project page]
  S01 --> S04[PRJ-S04 Portfolio builder]
  S04 --> S05[PRJ-S05 Portfolio page]
  S05 --> S03
  S03 --> S07[PRJ-S07 Contribution requests]
  S03 --> S08[PRJ-S08 Team workspace]
  S03 --> S09[PRJ-S09 Project feedback]
  S10[PRJ-S10 Opportunities] --> S11[PRJ-S11 Opportunity page]
  S10 --> S12[PRJ-S12 Opportunity editor]
  S11 --> S08
```

### PRJ-S01 My projects

| Aspect | Specification |
| --- | --- |
| Route | `/profile/projects` |
| Purpose | See, start and continue projects and portfolios |
| Persona and access | Any signed-in person; own records |
| Reached from / leads to | [rail] Me, Projects; PLT-S03, PRO-S02 / PRJ-S02, PRJ-S03, PRJ-S04, PRJ-S07, PRJ-S10 |
| Layout | LT-LIST without preview |
| Sections and components | Drafts from finished work (CMP-23); tabs Projects, Portfolios, Requests to me (CMP-20); rows with title, status, visibility, evidence, confirmation state (CMP-25, CMP-32, CMP-36) |
| Data | PRJ-E01, PRJ-E02, PRJ-E05 |
| Actions | Add (PRJ-P02), archive (PRJ-P06), delete (PRJ-P07), restore (PRJ-P55), list (PRJ-P01, PRJ-P12, PRJ-P34), new portfolio (PRJ-P13) |
| Validation | Delete asks for confirmation and names lost evidence; with members it says that those with `manage` access are offered the project and that confirmed statements stay (PAT-08) |
| States | Empty: "Show something you made, fixed, organized or cared for. It does not need a file." Action: "Add project" |
| Small screen | Cards; actions in a menu |
| Accessibility extras | Status is text, not only colour |
| Analytics events | `project_started`, `project_archived`, `project_draft_dismissed` |
| Features | PRJ-F01, PRJ-F02, PRJ-F04 |

### PRJ-S02 Project editor

| Aspect | Specification |
| --- | --- |
| Route | `/profile/projects/{projectId}/edit` |
| Purpose | Describe a project and publish it |
| Persona and access | Owner; contributor with `edit` for content |
| Reached from / leads to | PRJ-S01, PRJ-S03 / PRJ-S03, PRJ-S06 |
| Layout | LT-FORM: The work, My part, Show it, Honesty, Publish |
| Sections and components | Stepper (CMP-16), prompts by kind, uploader (CMP-14), contribution list, audience preview (PAT-28), publish checklist (CMP-15) |
| Data | PRJ-E01, PRJ-E02, PRJ-E03, PRJ-E04 |
| Actions | Save (PRJ-P04), files (PRJ-P08, PRJ-P09, PRJ-P10), contributions (PRJ-P26, PRJ-P27, PRJ-P28, PRJ-P30), publish (PRJ-P05) |
| Validation | Field table; the confidential name check warns and does not block |
| States | Autosave (PAT-05). Success: "Published. Two skills now show work to look at." |
| Small screen | One section at a time |
| Accessibility extras | Asset order has "Move up" and "Move down" |
| Analytics events | `project_published` with kind, asset count, confidentiality and AI-use value |
| Features | PRJ-F01, PRJ-F03, PRJ-F04 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PRJ-S02.kind | Kind of work | Radio | Yes | — | One of 9 | Choose the nearest kind of work | Changes prompts only |
| PRJ-S02.title | Title | Text | Yes | — | 5 to 120 | Enter a title of at least 5 characters | |
| PRJ-S02.summary | Summary | Text area | Publish | — | 40 to 500 | Describe the project in at least 40 characters | |
| PRJ-S02.organization | Company or client | Organization picker | No | — | Free text allowed | — | Hidden from others unless "Open" |
| PRJ-S02.organization_description | How to describe them | Text | If limited or confidential | — | 5 to 120 | Describe the organization without its name | |
| PRJ-S02.start_month | Start | Month | Publish | — | Not in the future | Enter the month you started | |
| PRJ-S02.end_month | End (optional) | Month | No | Empty | Not before start, not in the future | The end can't be before the start | Empty is "Ongoing" |
| PRJ-S02.situation | Situation (optional) | Rich text | No | — | 3,000 | — | Prompt by kind |
| PRJ-S02.role_title | Your role | Text | Publish | — | 2 to 120 | Enter your role | |
| PRJ-S02.contribution | What you did | Rich text | Publish | — | 40 to 3,000 | Say what you did yourself | |
| PRJ-S02.outcome | What came of it (optional) | Rich text | No | — | 3,000 | — | |
| PRJ-S02.outcome_figures | Figures (optional) | Repeating: label, value, source | No | — | Up to 5; source needed | Say where this figure comes from | Hidden when confidential |
| PRJ-S02.skills | Skills | Skill picker | No | — | Up to 15 | Choose 15 skills or fewer | |
| PRJ-S02.assets | Files (optional) | File | No | — | 20 of 50 MB, one video of 500 MB (config) | This file is larger than 50 MB | PRJ-E03 |
| PRJ-S02.alt_text | Description of the image | Text | Images | — | 500, or "decorative" | Describe the image, or mark it as decorative | PRJ-E03 |
| PRJ-S02.confidentiality | May the details be shown? | Radio | Publish | — | Open, limited, confidential | Choose what may be shown | Each option explains its effect |
| PRJ-S02.ai_use | Did you use AI tools? | Radio | Publish | — | None, for help, for a large part, prefer not to say | Choose an answer | |
| PRJ-S02.ai_use_note | What did the tool do, and what did you do? | Text area | If used | — | 20 to 500 | Describe both parts in at least 20 characters | |
| PRJ-S02.visibility | Who can see it | Radio | Yes | Only me | 4 values | — | Shows when the profile rule is narrower. Under 18: only "Only me" |
| PRJ-S02.rights_confirmed | I have the right to show this, and it reveals nothing I promised to keep private | Checkbox | Publish | Off | Must be on | Confirm this before you publish | |

### PRJ-S03 Project page

| Aspect | Specification |
| --- | --- |
| Route | `/projects/{projectId}/{slug}` |
| Purpose | Let a reader judge the work and its support |
| Persona and access | By visibility; public when published publicly |
| Reached from / leads to | PRO-S10, PRJ-S05, PLT-S04, JOB-S06 / PRO-S10, PRJ-S07, PRJ-S08, PRJ-S09, PRJ-S02, SOC-S06 |
| Layout | LT-DETAIL: work in the main column; people, checks and skills at the side |
| Sections and components | Summary, situation, part, outcome, media (CMP-52), AI-use statement, confidentiality label, contributions with confirmation line, source signals with date and limit, agreed public feedback, evidence badge (CMP-36, PAT-20), report (PAT-26) |
| Data | PRJ-E01, PRJ-E02, PRJ-E03, PRJ-E04, PRJ-E07 |
| Actions | Read (PRJ-P03, PRJ-P11), dispute (PRJ-P33), withdraw (PRJ-P32); owner: edit, share, ask for feedback (PRJ-P38) |
| Validation | Dispute reason 10 to 500 characters |
| States | Disputed contribution: "Under discussion" without reasons. Restricted: the owner sees the reason and appeal |
| Small screen | Checks follow the summary |
| Accessibility extras | Captions for video; gallery works by keyboard |
| Analytics events | `project_link_opened`, `project_reported` |
| Features | PRJ-F01, PRJ-F03, PRJ-F04, PRJ-F06 |

### PRJ-S04 Portfolio builder

| Aspect | Specification |
| --- | --- |
| Route | `/profile/portfolios/{portfolioId}/edit` |
| Purpose | Arrange a page, publish it and manage private links |
| Persona and access | Owner |
| Reached from / leads to | PRJ-S01 / PRJ-S05 |
| Layout | LT-FORM with live preview |
| Sections and components | Tabs Content, Look, Address and links, Views (CMP-20); section list; preview at two widths; link list with expiry; day chart with table (CMP-54) |
| Data | PRJ-E05, PRJ-E09, PRJ-E01 |
| Actions | Save (PRJ-P14), publish (PRJ-P15), unpublish (PRJ-P16), delete (PRJ-P49), links (PRJ-P18, PRJ-P19, PRJ-P20), views (PRJ-P22), domain from R5 (PRJ-P53) |
| States | Empty views: "No views yet. Your own visits are not counted." New link: shown once with "Copy". Before publishing or creating a link: "Withdrawing it stops later access. It cannot undo what was already read." |
| Small screen | Preview is a separate tab |
| Accessibility extras | Sections move with buttons; contrast result is announced |
| Analytics events | `portfolio_published`, `portfolio_link_created` |
| Features | PRJ-F02 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PRJ-S04.name | Name | Text | Yes | — | 2 to 80 | Enter a name | |
| PRJ-S04.page_name | Page address | Text | Yes | From the name | 3 to 40 of a to z, 0 to 9, hyphen | You already use this address. Try {suggestion} | Full address shown |
| PRJ-S04.theme | Theme | Radio with pictures | Yes | Plain | 4 values | — | |
| PRJ-S04.accent_colour | Accent colour | Colour or code | No | Theme colour | Contrast 4.5:1 | This colour is hard to read. Use {colour}? | |
| PRJ-S04.sections | Sections | Repeating | Publish | Introduction, projects | Up to 20; 50 projects in total | Add at least one project | |
| PRJ-S04.allow_indexing | Let search engines list this page | Checkbox | No | Off | — | — | |
| PRJ-S04.link_label | Who is this link for? | Text | Yes | — | 1 to 80 | Give the link a name | PRJ-E09 `label` |
| PRJ-S04.link_expires_at | Works until | Date | Yes | 30 days | 1 to 180 days ahead | Choose a date within 180 days | PRJ-E09 `expires_at` |
| PRJ-S04.link_passcode | Passcode (optional) | Text | No | — | 6 to 64 | Use at least 6 characters | Not shown again |
| PRJ-S04.link_private_projects | Private projects this link may show | Checkboxes | No | None | Own projects | — | PRJ-E09. Under 18: no link fields and no publish; "Sharing by link is for people 18 or older." |
| PRJ-S04.custom_domain | Your domain (optional) | Text | No | — | Valid domain | We can't find the DNS record yet | From R5 |

### PRJ-S05 Portfolio page

| Aspect | Specification |
| --- | --- |
| Route | `/people/{handle}/portfolio/{pageName}`; the first portfolio also at `/people/{handle}/portfolio`; private link `/portfolio-links/{token}` |
| Purpose | Present chosen work to a visitor |
| Persona and access | Public, or holder of a link |
| Reached from / leads to | [link] shared address, PRO-S10 / PRJ-S03, MSG-S04 to contact |
| Layout | Theme layout, content width limited |
| Sections and components | Sections in the owner's order; credentials with status (CMP-44); contact by message request |
| Data | PRJ-E05, PRJ-E01, CRD-E02 |
| Actions | Open (PRJ-P17, PRJ-P21), report |
| Validation | Passcode |
| States | Expired: "This link is no longer active. Ask the person who sent it for a new one." Wrong passcode: "That passcode is not right." After 10: "Try again in 15 minutes." |
| Small screen | One column |
| Accessibility extras | Themes keep heading order; no moving content by default |
| Analytics events | None about the visitor; the counted view follows PRJ-B14 |
| Features | PRJ-F02 |

### PRJ-S06 Source links

| Aspect | Specification |
| --- | --- |
| Route | `/profile/projects/{projectId}/edit/sources` |
| Purpose | Add a repository or live site and choose shown signals |
| Persona and access | Owner or contributor with `edit` |
| Reached from / leads to | PRJ-S02 / [external] the source host for consent, then [return] PRJ-S02 |
| Layout | LT-FORM |
| Sections and components | Link list with state and check date; signal switches; "What these signals mean" (CMP-21) |
| Data | PRJ-E04, PLT-E13 |
| Actions | Add (PRJ-P23), check or change signals (PRJ-P24), remove (PRJ-P25), connect account |
| Validation | Safe public address |
| States | Empty: "Add a repository or a live site if there is one. Many projects have none." Host down: "We could not check this today. The last check was on {date}." |
| Small screen | Signals under each link |
| Accessibility extras | Check result is announced |
| Analytics events | `source_link_added` with kind and connected yes or no |
| Features | PRJ-F03 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PRJ-S06.kind | Type | Radio | Yes | Repository | Repository, live site, other | — | |
| PRJ-S06.url | Address | URL | Yes | — | `https`, 10 for each project | Enter an address that starts with https | |
| PRJ-S06.connected_account | Connected account (optional) | Select | No | None | Own account | Connect the account again | |
| PRJ-S06.visible_signals | Show to others | Checkboxes | No | Relation, months | Listed signals | — | |

### PRJ-S07 Contribution requests

| Aspect | Specification |
| --- | --- |
| Route | `/profile/projects/requests`, `/profile/projects/requests/{contributionId}` |
| Purpose | Answer when named, and confirm other people's parts |
| Persona and access | The named person or confirmer |
| Reached from / leads to | Notification, email, PRJ-S01 / PRJ-S03 |
| Layout | LT-LIST; the request in LT-FOCUS |
| Sections and components | Exact statement, project summary, "What confirming means", decision, history, dispute panel with agreed outcome |
| Data | PRJ-E02, PRJ-E01 |
| Actions | List (PRJ-P34), accept or refuse (PRJ-P29), decide (PRJ-P31), settle (PRJ-P52), ask for review (PRJ-P33) |
| States | Empty: "Nobody has asked you for anything. Requests to confirm work appear here." Answered elsewhere: "You already answered on {date}." |
| Small screen | Decision fixed at the bottom |
| Accessibility extras | Suggested changes are shown as text, not only as colours |
| Analytics events | `contribution_decided` with decision |
| Features | PRJ-F04 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PRJ-S07.decision | Your answer | Radio | Yes | — | Confirm, suggest a change, decline | Choose an answer | No default |
| PRJ-S07.basis | How do you know? | Text area | If confirming | — | 10 to 300 | Say how you know this | `confirmer_basis` |
| PRJ-S07.suggested_text | Better wording | Text area | If suggesting | Current text | 30 to 1,000 | Change the text or choose another answer | |
| PRJ-S07.reason | Reason (optional) | Text area | Disputes: yes | — | 10 to 500 | Give a reason of at least 10 characters | Readers never see it |

### PRJ-S08 Team workspace

| Aspect | Specification |
| --- | --- |
| Route | `/projects/{projectId}/team` |
| Purpose | Share milestones and roles |
| Persona and access | Owner and accepted members |
| Reached from / leads to | PRJ-S03, invitation / MSG-S02 conversation, PRJ-S02, PRJ-S12 |
| Layout | LT-BOARD: Planned, In progress, Done; list view |
| Sections and components | Milestone cards (CMP-24), member list with access, end-of-work panel with drafted statements |
| Data | PRJ-E06, PRJ-E02 |
| Actions | Milestones (PRJ-P35, PRJ-P36, PRJ-P37, PRJ-P50), members (PRJ-P27, PRJ-P28), team actions (PRJ-P54) |
| Validation | Title 3 to 120; date within 2 years |
| States | Empty: "Agree on the first result you want to reach together." |
| Small screen | One column with a state switcher |
| Accessibility extras | Every move has a menu command |
| Analytics events | `milestone_completed`, `team_ended` |
| Features | PRJ-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PRJ-S08.title | Milestone | Text | Yes | — | 3 to 120 | Enter a name for the milestone | |
| PRJ-S08.outcome | Done means (optional) | Text area | No | — | 500 | — | |
| PRJ-S08.responsible | Who takes care of it (optional) | Select | No | — | Accepted member | This person has left the team | |
| PRJ-S08.due_on | Date (optional) | Date | No | — | Within 2 years | Choose a date within 2 years | |
| PRJ-S08.result_url | Result link (optional) | URL | No | — | Shared rule | — | |

### PRJ-S09 Project feedback

| Aspect | Specification |
| --- | --- |
| Route | `/projects/{projectId}/feedback`, `/feedback/{feedbackId}` |
| Purpose | Ask for, give and read critique |
| Persona and access | Owner; invited reviewer |
| Reached from / leads to | PRJ-S03, notification / CAR-S04 |
| Layout | LT-DETAIL with the project beside the answer |
| Sections and components | Request form, three-part answer, feedback list, "Add to my plan" |
| Data | PRJ-E07 |
| Actions | Ask (PRJ-P38), read (PRJ-P39), answer (PRJ-P40), helpful, show or retract (PRJ-P41), add plan item (CAR-P10) |
| States | Empty: "Ask one or two people a precise question. You will get better answers than from 'What do you think?'" Closed: "This request has closed." |
| Small screen | Project and answer in tabs |
| Analytics events | `feedback_requested`, `feedback_given` |
| Features | PRJ-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PRJ-S09.reviewers | Who should look at it? | Person picker | Yes | — | 1 to 10 | This person can't be asked | |
| PRJ-S09.questions | Your questions | Repeating text | Yes | — | 1 to 3 of 10 to 200 | Ask a question of at least 10 characters | |
| PRJ-S09.works_well | What works | Text area | Yes | — | 20 to 1,500 | Name one thing that works | Reviewer |
| PRJ-S09.i_question | What I question | Text area | Yes | — | 20 to 1,500 | Name one thing you question | Reviewer |
| PRJ-S09.next_step | One next step | Text area | Yes | — | 20 to 1,500 | Add one next step. It can be small. | Reviewer |
| PRJ-S09.answers | Answers | Text area for each question | No | — | 1,500 | — | Reviewer |
| PRJ-S09.relation | How do you know the owner or the field? | Text | Yes | — | 5 to 120 | Say it in a few words | Reviewer |

### PRJ-S10 Opportunities

| Aspect | Specification |
| --- | --- |
| Route | `/projects/opportunities` |
| Purpose | Find defined, unpaid work to join |
| Persona and access | Signed in, 18 or older |
| Reached from / leads to | Search, plan, PRJ-S01 / PRJ-S11, PRJ-S12 |
| Layout | LT-LIST |
| Sections and components | Filters (CMP-27); cards with type, "Unpaid", hours a week, end date, poster, matched and new skills (CMP-37); tab "Posted by me" |
| Data | PRJ-E08 |
| Actions | Search (PRJ-P42), post (PRJ-P43) |
| States | Empty: "No open calls match. Remove a filter, or post what you need for your own project." |
| Small screen | Filters in a sheet |
| Accessibility extras | "Unpaid" is part of the card's name |
| Analytics events | `opportunity_searched` with filters used |
| Features | PRJ-F07 |

### PRJ-S11 Opportunity page

| Aspect | Specification |
| --- | --- |
| Route | `/projects/opportunities/{opportunityId}` |
| Purpose | Decide whether to join, or manage answers |
| Persona and access | Signed in, 18 or older; poster sees interests |
| Reached from / leads to | PRJ-S10 / PRJ-S08, source host |
| Layout | LT-DETAIL |
| Sections and components | Task, what you get, time, place, licence, skills; interest form; poster: list of interests with decisions |
| Data | PRJ-E08, PRJ-E10 |
| Actions | Read (PRJ-P44), send (PRJ-P46), withdraw (PRJ-P51), read and decide (PRJ-P47, PRJ-P48), pause or close (PRJ-P45), report |
| Validation | Message 20 to 1,000; up to 5 projects |
| States | Filled: "This call is filled." Closed before an answer: "The call closed before a decision." |
| Small screen | Action fixed at the bottom |
| Analytics events | `interest_sent`, `interest_decided` |
| Features | PRJ-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PRJ-S11.message | Why would you like to join? | Text area | Yes | — | 20 to 1,000 | Write at least 20 characters | PRJ-E10 |
| PRJ-S11.project_ids | Projects to show (optional) | Checkboxes | No | — | Up to 5 | Choose 5 or fewer | The poster can read them |

### PRJ-S12 Opportunity editor

| Aspect | Specification |
| --- | --- |
| Route | `/projects/opportunities/new`, `/projects/opportunities/{opportunityId}/edit` |
| Purpose | Describe unpaid work honestly |
| Persona and access | Adult poster; organization with `projects.opportunity.publish` |
| Reached from / leads to | PRJ-S10, PRJ-S08 / PRJ-S11 |
| Layout | LT-FORM |
| Sections and components | Type choice with who may post; form; preview |
| Data | PRJ-E08 |
| Actions | Save and publish (PRJ-P43, PRJ-P45) |
| Validation | Field table and PRJ-B17 |
| States | Refused: "Unpaid work can't be posted by a company. Post a paid job, internship or brief." |
| Small screen | One section at a time |
| Analytics events | `opportunity_published` with type |
| Features | PRJ-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PRJ-S12.type | Type | Radio | Yes | — | 3 values | Choose a type | |
| PRJ-S12.project_id | Project | Select | Collaborator | — | Own project | Choose a project | |
| PRJ-S12.title | Title | Text | Yes | — | 5 to 120 | Enter a title | |
| PRJ-S12.task | The task | Rich text | Yes | — | 50 to 3,000 | Describe the task in at least 50 characters | |
| PRJ-S12.benefit | What the person gets from it | Text area | Yes | — | 10 to 500 | Say what the person gains | |
| PRJ-S12.skills | Skills | Skill picker | Yes | — | 1 to 10 | Choose at least one skill | |
| PRJ-S12.hours_per_week | Hours a week | Number | Yes | — | 1 to 20 (config) | Enter 1 to 20 hours | |
| PRJ-S12.starts_on | Start (optional) | Date | No | — | Not in the past | Choose a later date | |
| PRJ-S12.ends_on | Ends on | Date | Yes | — | Within 6 months | Choose a date within 6 months | |
| PRJ-S12.place_mode | Place | Radio | Yes | Remote | 3 values | — | |
| PRJ-S12.place_text | Where | Text | Unless remote | — | 2 to 120 | Enter a place | |
| PRJ-S12.language | Working language | Select | Yes | Person's language | Listed | — | |
| PRJ-S12.external_url | Issue or repository | URL | Open source | — | Shared rule | Enter the address of the issue | |
| PRJ-S12.licence | Licence | Text | Open source | — | 2 to 60 | Enter the licence | |
| PRJ-S12.seats | People needed | Number | Yes | 1 | 1 to 10 | Enter 1 to 10 | |

## CAR — Career development

```mermaid
flowchart LR
  C01[CAR-S01 Goals] --> C02[CAR-S02 Goal editor]
  C01 --> C03[CAR-S03 Gap view]
  C01 --> C04[CAR-S04 Plan]
  C03 --> C04
  C01 --> C07[CAR-S07 Readiness]
  C05[CAR-S05 Path explorer] --> C06[CAR-S06 Path step]
  C13[CAR-S13 Editorial paths]
  C06 --> C02
  C04 --> C08[CAR-S08 Interview preparation]
  C08 --> C09[CAR-S09 Interview experiences]
  C10[CAR-S10 Offer comparison]
  C01 --> C11[CAR-S11 Career assistant]
  C04 --> C12[CAR-S12 Outcome check-in]
```

### CAR-S01 Goals

| Aspect | Specification |
| --- | --- |
| Route | `/career` |
| Purpose | See the active goal, the next step and waiting goals |
| Persona and access | Any signed-in person; own data |
| Reached from / leads to | [rail] Home, Plan; PLT-S03 / CAR-S02, CAR-S03, CAR-S04, CAR-S05, CAR-S07, CAR-S11, CAM-S24 |
| Layout | LT-DASH |
| Sections and components | Active goal with one next step; exploring: three trials with "Swap"; waiting goals; closed goals; links to views that apply |
| Data | CAR-E01, CAR-E03 |
| Actions | List (CAR-P01), make active or reopen (CAR-P04), pause, achieve, drop (CAR-P05), swap trial (CAR-P03) |
| States | Empty: "You don't need to know what you want yet. Pick a role, a job, or start by exploring." Three equal actions |
| Small screen | Active goal first |
| Accessibility extras | The active goal is named in text |
| Analytics events | `goal_activated`, `goal_closed` with kind |
| Features | CAR-F01 |

### CAR-S02 Goal editor

| Aspect | Specification |
| --- | --- |
| Route | `/career/goals/new`, `/career/goals/{goalId}/edit` |
| Purpose | Set or change a direction |
| Persona and access | Owner; under 18 only "Exploring" |
| Reached from / leads to | CAR-S01, [any] onboarding, "Set a goal" or "Set as my goal" on a role or job page (CAR-F01), CAR-S06 / CAR-S01, CAR-S03 |
| Layout | LT-FORM in two steps: direction, then circumstances (can be skipped) |
| Sections and components | Three equal choice cards; form; "Only you see this" beside reason and limits |
| Data | CAR-E01 |
| Actions | Create (CAR-P02), save (CAR-P03) |
| States | Limit: "You have 5 open goals. Close or drop one first." |
| Small screen | One step at a time |
| Analytics events | `goal_created` with kind |
| Features | CAR-F01 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAR-S02.kind | What fits you now? | Radio cards | Yes | — | A role, one job, exploring | Choose one. You can change it later. | |
| CAR-S02.role | Role | Combobox | Role | — | Taxonomy, or typed text with nearest role | Choose the nearest role | `role_profile_id`, `typed_role` |
| CAR-S02.job_posting_id | Job | Job picker | Job | — | Job the person can open | This job is not available | |
| CAR-S02.interests | What do you enjoy? | Chips and text | Exploring | — | 1 to 5 | Choose at least one | |
| CAR-S02.reason | Why this? (optional) | Text area | No | — | 500 | — | Private |
| CAR-S02.limits | What must it fit around? (optional) | Text area | No | — | 500 | — | Private, never used outside this area |
| CAR-S02.target_month | By when (optional) | Month | No | — | This month to 10 years | Choose a month within 10 years | |
| CAR-S02.hours_per_week | Hours a week you can give (optional) | Number | No | — | 1 to 60 | Enter 1 to 60 | |
| CAR-S02.preferred_places | Places (optional) | Text list | No | From work preferences | Up to 10 | — | |

### CAR-S03 Gap view

| Aspect | Specification |
| --- | --- |
| Route | `/career/gaps` with `goal` in the address |
| Purpose | See what is shown, open and unknown for a role or job |
| Persona and access | Owner |
| Reached from / leads to | CAR-S01, job page / CAR-S04, ASM-S13 for tests, LRN-S01 for courses, PRJ-S02, CAR-S07, CAR-S11, MNT-S03 |
| Layout | LT-DETAIL |
| Sections and components | Source line with date and posts used; sentence with counts; "Required" list, "Could add" list, "Not relevant for me"; each row: state in words, evidence badge and date, one action, "Why?" |
| Data | CAR-E04, SKL-E04, SKL-E05 |
| Actions | Load (CAR-P06), refresh (CAR-P07), not relevant (CAR-P03), add to plan (CAR-P10) |
| Validation | Reason for "not relevant" up to 300 |
| States | Exploring: "You are exploring, so there is nothing to compare. Try a path instead." Too little: "This source lists too few requirements to compare." |
| Small screen | Rows open in place |
| Accessibility extras | No progress ring or percentage; state words are read first |
| Analytics events | `gap_viewed` with source type; `gap_action_chosen` with state |
| Features | CAR-F02 |

### CAR-S04 Plan

| Aspect | Specification |
| --- | --- |
| Route | `/career/plan` |
| Purpose | Keep and adjust the steps |
| Persona and access | Owner; a person the plan was shared with at `/career/shared/{planId}` |
| Reached from / leads to | PLT-S03, CAR-S01, CAR-S03 / the linked LRN-S03, ASM-S08, PRJ-S02, MNT-S05 or JOB-S02, ASM-S05, ASM-S13, CAR-S08, CAR-S11, MNT-S03 |
| Layout | LT-BOARD: Planned, In progress, Done; list and calendar views |
| Sections and components | Proposal panel with a choice for each change (CMP-57); cards with reason, hours and date; "Date passed" choices; week load line; sharing panel |
| Data | CAR-E02, CAR-E03 |
| Actions | Load (CAR-P08, CAR-P40), create (CAR-P09), items (CAR-P10, CAR-P11, CAR-P12, CAR-P13), propose and apply (CAR-P14, CAR-P15), share (CAR-P39), pause (CAR-P41) |
| States | Empty: "Tell us your hours and we suggest a few steps, or add your own." Return after a break: "Welcome back. Shall we fit the plan to now?" with "Yes" and "Leave it as it is" |
| Small screen | List by default |
| Accessibility extras | Moves by menu; no red for dates |
| Analytics events | `plan_created`, `plan_item_done`, `plan_proposal_applied` with counts |
| Features | CAR-F03 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAR-S04.hours_per_week | Hours a week | Number | Yes | From goal | 1 to 60 | Enter 1 to 60 | CAR-E02 |
| CAR-S04.target_month | Aim for (optional) | Month | No | From goal | Within 10 years | — | CAR-E02 |
| CAR-S04.kind | Kind of step | Select | Yes | Other | 7 values | — | |
| CAR-S04.title | Step | Text | Yes | — | 3 to 160 | Enter a step | |
| CAR-S04.estimate_hours | Hours needed | Number | Yes | 2 | 0.5 to 200 | Enter 0.5 to 200 | |
| CAR-S04.starts_on | From (optional) | Date | No | — | — | — | |
| CAR-S04.ends_on | Until (optional) | Date | No | — | Not before start | The end can't be before the start | |
| CAR-S04.note | Note (optional) | Text area | No | — | 1,000 | — | Not shared |
| CAR-S04.shared_with | Share with | Person picker | Sharing | — | Mentor or adviser | You can share with your mentor or adviser | |
| CAR-S04.share_level | They can | Radio | Sharing | Read | Read, read and suggest | — | |

### CAR-S05 Path explorer

| Aspect | Specification |
| --- | --- |
| Route | `/career/paths`; signed out at the same address |
| Purpose | Browse routes between roles with their certainty |
| Persona and access | Everyone; under 18 without job links and pay |
| Reached from / leads to | CAR-S01, role page / CAR-S06, CAR-S02 |
| Layout | LT-LIST with a diagram view on wide screens |
| Sections and components | From, to, country; steps with people, period, middle range and confidence label (CMP-32); sentence "This describes other people, not you." |
| Data | CAR-E05 |
| Actions | Search (CAR-P17) |
| Validation | Role from the taxonomy |
| States | No route: "We found no route in our data. That does not mean there is none." |
| Small screen | List only |
| Accessibility extras | The list holds everything the diagram shows |
| Analytics events | `path_searched`, `path_opened` with basis |
| Features | CAR-F04 |

### CAR-S06 Path step

| Aspect | Specification |
| --- | --- |
| Route | `/career/paths/{pathId}` |
| Purpose | Understand one step |
| Persona and access | As CAR-S05 |
| Reached from / leads to | CAR-S05 / CAR-S02, role page |
| Layout | LT-DETAIL |
| Sections and components | Legal needs first; what usually changes; time range; trade-offs; "How we know this" |
| Data | CAR-E05 |
| Actions | Load (CAR-P18), set as goal (CAR-P02), save to exploring goal (CAR-P03) |
| States | Editorial: "Written by our editors, not from data. Checked on {date}." Retired: "This path is no longer published." |
| Accessibility extras | Ranges are written in words |
| Analytics events | `path_saved` |
| Features | CAR-F04 |

### CAR-S07 Readiness

| Aspect | Specification |
| --- | --- |
| Route | `/career/readiness` with `goal` in the address |
| Purpose | See six dimensions, with reasons |
| Persona and access | Owner |
| Reached from / leads to | CAR-S01, CAR-S03 / one action for each dimension, through CAR-S04 or the linked LRN-S03, ASM-S08, PRJ-S02, MNT-S05 or JOB-S02 |
| Layout | LT-DASH |
| Sections and components | Sentence "You can apply whenever you want. This view is only for you."; six equal cards with state in words, reasons, unknowns, action, own note, hide |
| Data | CAR-E04, CAR-E01 |
| Actions | Load (CAR-P16), note or hide (CAR-P03) |
| Validation | Note up to 300 |
| States | Part failed: "We could not check this now" on that card |
| Small screen | Cards in one column |
| Accessibility extras | No total, ring or order by quality |
| Analytics events | `readiness_action_chosen` with dimension |
| Features | CAR-F05 |

### CAR-S08 Interview preparation

| Aspect | Specification |
| --- | --- |
| Route | `/interviews/prepare`, `/interviews/prepare/{prepId}` |
| Purpose | Prepare within the time left |
| Persona and access | Owner, 18 or older |
| Reached from / leads to | Interview page, application, CAR-S04 / practice, mock interview, CAR-S09 |
| Layout | LT-DETAIL |
| Sections and components | Time left; checklist with source; examples; questions to ask; what others said; note after the interview |
| Data | CAR-E09, JOB-E07 |
| Actions | List and start (CAR-P19, CAR-P20), save (CAR-P21), delete (CAR-P22), share experience (opens JOB-S09) |
| States | Empty: "Choose an interview, a job or a role and we make a short list." Under 24 hours: "Four things are enough for now." |
| Small screen | Checklist first |
| Accessibility extras | Time left is text and does not count aloud |
| Analytics events | `preparation_started`, `preparation_item_done` |
| Features | CAR-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAR-S08.target | Prepare for | Picker: interview, job, role | Yes | Next interview | One | Choose what you prepare for | |
| CAR-S08.interview_at | When (optional) | Date and time | No | From interview | In the future | Choose a later time | |
| CAR-S08.example_title | Example | Text | Yes | — | 3 to 120 | Name the example | `examples` |
| CAR-S08.example_situation | Situation | Text area | No | — | 1,500 | — | |
| CAR-S08.example_action | What I did | Text area | No | — | 1,500 | — | |
| CAR-S08.example_result | Result | Text area | No | — | 1,500 | — | |
| CAR-S08.example_project | Project (optional) | Select | No | — | Own project | — | |
| CAR-S08.questions_to_ask | Questions to ask (optional) | Repeating text | No | — | 10 of 300 | — | |
| CAR-S08.afterthought | What would you do differently? (optional) | Text area | No | — | 1,500 | — | After the date |

### CAR-S09 Interview experiences

Release: experiences appear from R4, with JOB-F08 (CAR-F06.R6).

| Aspect | Specification |
| --- | --- |
| Route | `/interviews/experiences`; `/interviews/experiences/new` redirects to JOB-S09 |
| Purpose | Read published interview reviews of JOB-F08 and start one |
| Persona and access | Signed in, 18 or older |
| Reached from / leads to | CAR-S08, JOB-S06 for a closed application / JOB-S09 to share; [return] CAR-S08 |
| Layout | LT-LIST |
| Sections and components | Organization picker, filters by role family and year; published interview reviews with role family and year only; "Share your experience". The form and own entries are on JOB-S09. There is no form here (GAP-522) |
| Data | JOB-E07 |
| Actions | Read (JOB-P32, `type=interview`), share (opens JOB-S09), report |
| States | Below 3: "Not enough people have shared yet. We wait for 3 to protect them." |
| Analytics events | `experience_share_started`, without the organization |
| Features | CAR-F06 |

### CAR-S10 Offer comparison

| Aspect | Specification |
| --- | --- |
| Route | `/offers/compare`, `/offers/compare/{comparisonId}` |
| Purpose | Compare offers privately on the whole package |
| Persona and access | Owner, 18 or older |
| Reached from / leads to | REC-S12, JOB-S05 / REC-S12 |
| Layout | LT-DETAIL with a table, PAT-13 |
| Sections and components | "Only you can see this"; deadlines; table groups: certain money, depends on something, not valued, conditions, what matters to me; questions to ask; notes |
| Data | CAR-E07, REC-E09 |
| Actions | Load and export (CAR-P27), create (CAR-P28), save (CAR-P29), delete (CAR-P30) |
| States | Empty: "Add an offer to see what is certain, what is not, and what to ask." Changed offer: "This offer changed on {date}. Update your copy?" |
| Small screen | One offer at a time with a switcher; one row across all offers on request |
| Accessibility extras | Real table with row and column headers; no winner colour |
| Analytics events | `screen_viewed` only |
| Features | CAR-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAR-S10.label | Offer | Text | Yes | Organization name | 1 to 80 | Name the offer | All fields are in `offers` |
| CAR-S10.fixed | Fixed pay a year | Money | Yes | From offer | 0 or more | Enter an amount | |
| CAR-S10.guaranteed_variable | Guaranteed variable pay | Money | No | 0 | Not above target | This can't be more than the target | |
| CAR-S10.target_variable | Variable pay at target | Money | No | 0 | 0 or more | — | Conditional |
| CAR-S10.joining_bonus | Joining bonus | Money | No | 0 | 0 or more | — | |
| CAR-S10.bonus_repayment | When must it be repaid? | Text | If bonus | — | 200 | Write "never" if it is not repaid | |
| CAR-S10.cash_allowances | Cash allowances a year | Money | No | 0 | 0 or more | — | |
| CAR-S10.employer_contributions | Employer contributions a year | Money | No | 0 | 0 or more | — | Never added to certain money |
| CAR-S10.equity_text | Shares or options | Text | No | — | 300 | — | "We do not put a value on this" |
| CAR-S10.yearly_costs | Your extra costs a year | Money | No | 0 | 0 or more | — | Travel, rent |
| CAR-S10.leave_days | Paid leave days | Number | No | — | 0 to 365 | — | |
| CAR-S10.place | Place | Text | No | From offer | 120 | — | |
| CAR-S10.mode | Way of working | Select | No | From offer | On site, mixed, remote | — | |
| CAR-S10.travel_minutes | Travel each day in minutes | Number | No | — | 0 to 600 | — | |
| CAR-S10.notice_days | Notice period in days | Number | No | From offer | 0 to 365 | — | |
| CAR-S10.probation_months | Probation in months | Number | No | From offer | 0 to 24 | — | |
| CAR-S10.service_agreement | Do you have to stay for a time, or pay? | Text | No | — | 300 | — | Shown under conditions |
| CAR-S10.growth | Learning and growth | Text area | No | — | 500 | — | |
| CAR-S10.team | Team and manager | Text area | No | — | 500 | — | |
| CAR-S10.deadline | Answer by | Date | No | From offer | — | — | |
| CAR-S10.exchange_rate | Rate you want to use | Number | Two currencies | — | Above 0 | Enter a rate above 0 | Shown with its date |
| CAR-S10.factors | What matters to you? | Repeating text | No | — | Up to 8 | — | |
| CAR-S10.ratings | How well does it fit? | 1 to 5 for each factor | No | — | 1 to 5 | — | Never added up |
| CAR-S10.notes | Notes | Text area | No | — | 3,000 | — | |

### CAR-S11 Career assistant

| Aspect | Specification |
| --- | --- |
| Route | `/career/assistant`, `/career/assistant/{conversationId}` |
| Purpose | Get explanations and drafts |
| Persona and access | 18 or older with consent |
| Reached from / leads to | "Explain this" on CAR-S03 and CAR-S04, CAR-S01 / CAR-S04, résumé drafts |
| Layout | LT-PLAYER: conversation, data choice, suggestions |
| Sections and components | "This is AI. It can be wrong. It can't apply, book or decide for you."; data switches; messages with label, sources and data used (CMP-45, PAT-21); suggestion cards; conversation list |
| Data | CAR-E10 |
| Actions | List (CAR-P31), start (CAR-P32), ask (CAR-P33), decide (CAR-P35), delete (CAR-P34), report an answer |
| Validation | Message 1 to 4,000 |
| States | No consent: what is sent, to whom, why, with "Agree" and "Not now". Limit: "You can ask again at {time}." Test: "The assistant is off while you take this test." Service down: links to the ordinary views |
| Small screen | Data and suggestions in sheets |
| Accessibility extras | Streamed answers are announced when complete; "Stop" button |
| Analytics events | `assistant_suggestion_decided` with decision, no text |
| Features | CAR-F08 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAR-S11.allowed_data | The assistant may use | Switches | No | All off | Goal, gaps, plan, profile | — | Without reason, limits or notes |
| CAR-S11.text | Your question | Text area | Yes | — | 4,000 | Your message is too long | |
| CAR-S11.attached_comparison | Attach an offer comparison (optional) | Select | No | None | Own | — | For one message only |
| CAR-S11.language | Answer in | Select | Yes | Interface language | Listed | — | |

### CAR-S12 Outcome check-in

| Aspect | Specification |
| --- | --- |
| Route | `/career/check-ins/{checkInId}` |
| Purpose | Say what happened next |
| Persona and access | Owner, 18 or older; turning off works from the message without sign-in |
| Reached from / leads to | [email], PLT-S01 / CAR-S01, PRO-S02 |
| Layout | LT-FOCUS |
| Sections and components | Up to 3 questions; next-step proposals; "Turn off check-ins" |
| Data | CAR-E06 |
| Actions | Load (CAR-P36), answer, skip or delete (CAR-P37), turn off (CAR-P38) |
| States | Success: "Thank you. Shall we close your goal?" when work was found |
| Analytics events | `check_in_answered` without the answer |
| Features | CAR-F09 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAR-S12.outcome | What happened? | Radio | Yes | — | 6 values with "Prefer not to say" | Choose one, or skip | |
| CAR-S12.plan_helped | Did your plan help? (optional) | Radio | No | — | Yes, partly, no | — | Hidden for a break or no answer |
| CAR-S12.missing_text | What was missing? (optional) | Text area | No | — | 500 | — | |
| CAR-S12.allow_group_use | Use my answer in group figures of 10 or more people | Checkbox | No | Off | — | — | PAT-15 |

### CAR-S13 Editorial paths

| Aspect | Specification |
| --- | --- |
| Route | Staff host `/career-paths` |
| Purpose | Draft, approve and retire editorial paths |
| Persona and access | STF:`career.path.manage`; the author cannot approve |
| Reached from / leads to | Staff navigation / CAR-S06 |
| Layout | LT-LIST with an editor panel |
| Sections and components | Drafts, published with review due, retired; editor; sources; author and approver |
| Data | CAR-E05 |
| Actions | List (CAR-P43), draft (CAR-P44), change own draft (CAR-P45), approve (CAR-P46), retire or discard (CAR-P47) |
| Validation | Role from the taxonomy; at least one source; no figures |
| States | Empty: "No paths here." No permission: refused. Own draft: "Another editor must approve this." Conflict: reload, keeping the typed text |
| Small screen | List, then editor |
| Accessibility extras | Status is written as text |
| Analytics events | None |
| Features | CAR-F04 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAR-S13.from_role | From role | Picker | No | Starting out | Taxonomy | Choose a role from the list | |
| CAR-S13.to_role | To role | Picker | Yes | — | Taxonomy | Choose a role from the list | |
| CAR-S13.country | Country | Select | Yes | — | Country list | Choose a country | |
| CAR-S13.typical_changes | What usually changes | Text area | Yes | — | 2,000 | Say what usually changes | Skills, training, licence, trade-offs |
| CAR-S13.legal_requirements | Legal needs | Text area | No | — | 1,000; source and date | Give the source and date | |
| CAR-S13.sources | Sources | List | Yes | — | 1 to 10, each with a date | Add at least one source | |
| CAR-S13.retire_reason | Why retire it? | Text area | Yes, to retire | — | 20 to 1,000 | Give a reason | |

## MNT — Mentorship and guidance

```mermaid
flowchart LR
  M01[MNT-S01 Mentor application] --> M02[MNT-S02 Offerings and availability]
  M02 --> M10[MNT-S10 Mentor home]
  M03[MNT-S03 Find a mentor] --> M04[MNT-S04 Mentor page]
  M04 --> M05[MNT-S05 Booking]
  M05 --> M06[MNT-S06 Bookings]
  M06 --> M07[MNT-S07 Booking page]
  M10 --> M06
  M07 --> M08[MNT-S08 Session room]
  M08 --> M09[MNT-S09 Notes and actions]
  M09 --> M11[MNT-S11 Review]
  M12[MNT-S12 Programmes] --> M13[MNT-S13 Matching]
  M13 --> M14[MNT-S14 My programme]
  M14 --> M05
  M15[MNT-S15 Group sessions] --> M05
  M16[MNT-S16 Group session editor] --> M15
  M01 --> M17[MNT-S17 Mentor review queue]
```

### MNT-S01 Mentor application

| Aspect | Specification |
| --- | --- |
| Route | `/mentor/apply`; after approval `/mentor/profile` |
| Purpose | Apply, and later change the mentor profile |
| Persona and access | Adult with a public profile |
| Reached from / leads to | [header] create menu, PRO-S02 / MNT-S02, CRD-S11 |
| Layout | LT-FORM: Duties, Expertise, Scope, Declarations, Identity, Offering, Submit |
| Sections and components | Duties and limits; topic rows with proof picker (CMP-36); identity state; status timeline (CMP-41) |
| Data | MNT-E01 |
| Actions | Load (MNT-P01), save (MNT-P02), submit (MNT-P03), pause or stop (MNT-P04) |
| States | Submitted: "A person will answer by {date}." Rejected: reason, appeal, date of the next application |
| Small screen | One section at a time |
| Analytics events | `mentor_application_submitted` with kind |
| Features | MNT-F01 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MNT-S01.kind | You are | Radio | Yes | — | Experienced, near peer | Choose one | Meaning shown |
| MNT-S01.headline | Headline | Text | Yes | — | 5 to 120 | Enter a headline | |
| MNT-S01.about | About you as a mentor | Rich text | Yes | — | 100 to 2,000 | Write at least 100 characters | |
| MNT-S01.topics | Topics with proof | Skill picker and proof | Yes | — | 1 to 8, each with E2 or a verified job | Add proof or a confirmed job for this topic, or remove it | |
| MNT-S01.helps_with | I can help with | Text area | Yes | — | 20 to 500 | Write at least 20 characters | |
| MNT-S01.does_not_cover | I don't cover | Text area | Yes | — | 20 to 500 | Name what you don't cover | |
| MNT-S01.audience | Who I want to help (optional) | Chips | No | — | Up to 5 | — | |
| MNT-S01.languages | Languages | Multi-select | Yes | From profile | 1 to 6 | Choose at least one | |
| MNT-S01.employer | Employer or main client | Organization picker | Yes | From profile | Or "None" | Choose or say none | `declarations` |
| MNT-S01.paid_interests | Paid interests and products you sell | Text area | Yes | — | 500, or "None" | Write "None" if there are none | Shown on the page |
| MNT-S01.terms | I accept the conduct terms | Checkbox | Yes | Off | Must be on | Accept the terms to go on | |

### MNT-S02 Offerings and availability

| Aspect | Specification |
| --- | --- |
| Route | `/mentor/offerings`, `/mentor/availability` |
| Purpose | Set what can be booked, when and for how much |
| Persona and access | `mentorship.offering.manage` |
| Reached from / leads to | MNT-S01, MNT-S10 / seller account, MNT-S16 |
| Layout | LT-SETTINGS |
| Sections and components | Offering list; form with price summary (CMP-49); weekly hours, exceptions, notice, pause, horizon (platform availability) |
| Data | MNT-E02, PLT-E18 |
| Actions | List (MNT-P07), create (MNT-P08), change or activate (MNT-P09) |
| States | Seller account missing: "Paid sessions open when your seller account is ready." Empty: "Add one session type. A free 30-minute talk is a good start." |
| Small screen | Hours by day |
| Accessibility extras | Hours can be typed; no drag needed |
| Analytics events | `offering_activated` with free or paid and length |
| Features | MNT-F01, MNT-F03 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MNT-S02.title | Name | Text | Yes | — | 5 to 80 | Enter a name | |
| MNT-S02.description | What happens in it | Text area | Yes | — | 20 to 1,000 | Describe the session | No promise of a job (MNT-B04) |
| MNT-S02.length_minutes | Length | Select | Yes | 30 | 15, 30, 45, 60, 90 | — | |
| MNT-S02.format | Format | Radio | Yes | Video | Video, sound, in person | — | |
| MNT-S02.mode | Booking | Radio | Yes | By request | At once, by request | — | |
| MNT-S02.price | Price | Free or money | Yes | Free | INR 200 to 20,000 (config) | Enter INR 200 to 20,000, or choose free | Shows tax, commission and net |
| MNT-S02.daily_limit | Sessions a day at most | Number | Yes | 5 | 1 to 12 | Enter 1 to 12 | |
| MNT-S02.notice_hours | Shortest notice | Number of hours | Yes | 12 | 2 to 168 | Enter 2 to 168 | PLT-E18 |
| MNT-S02.pause_minutes | Pause after a session | Number | Yes | 10 | 0 to 60 | Enter 0 to 60 | PLT-E18 |
| MNT-S02.horizon_days | Bookable ahead | Number of days | Yes | 60 | 7 to 90 | Enter 7 to 90 | PLT-E18 |

### MNT-S03 Find a mentor

| Aspect | Specification |
| --- | --- |
| Route | `/mentors` |
| Purpose | Find a few suitable mentors |
| Persona and access | Signed-in people of 18 or older |
| Reached from / leads to | Network, CAR-S03, CAR-S04 / MNT-S04, MNT-S15 |
| Layout | LT-LIST |
| Sections and components | "What do you need help with?" filled from the goal; filters; person cards (CMP-56) with kind, topics and proof, languages, total price, next free time, reasons (PAT-18), "New" label; sort name |
| Data | MNT-E01, MNT-E02, MNT-E08 |
| Actions | Search (MNT-P10) |
| Validation | Need up to 200 |
| States | No result: "No mentor fits all of this. The narrowest filter is {filter}." with "Remove it" and group sessions |
| Small screen | Filters in a sheet |
| Accessibility extras | Price and time zone are in the card's text |
| Analytics events | `mentor_searched` with filters used |
| Features | MNT-F02 |

### MNT-S04 Mentor page

| Aspect | Specification |
| --- | --- |
| Route | `/mentors/{handle}` |
| Purpose | Decide whether this mentor fits |
| Persona and access | As MNT-S03 |
| Reached from / leads to | MNT-S03, person page / MNT-S05, MNT-S15 |
| Layout | LT-DETAIL; offerings at the side |
| Sections and components | Kind, topics with proof, helps with, does not cover, declared interests, languages, offerings with total price and next times, refund rule, reviews and reply, report |
| Data | MNT-E01, MNT-E02, MNT-E08 |
| Actions | Load (MNT-P11), slots (MNT-P12), reviews (MNT-P48), answer (MNT-P49), book (MNT-P13) |
| States | Under 10 reviews: "Too few reviews for an average." No time: "No free time in 60 days." |
| Small screen | "See times" fixed at the bottom |
| Accessibility extras | Ratings are written as numbers |
| Analytics events | `mentor_offering_opened` |
| Features | MNT-F02, MNT-F07 |

### MNT-S05 Booking

| Aspect | Specification |
| --- | --- |
| Route | `/mentors/{handle}/book/{offeringId}` |
| Purpose | Choose a time, ask a question, pay |
| Persona and access | Adult mentee, or party of a programme match |
| Reached from / leads to | MNT-S04, MNT-S14, MNT-S15 / PAY-S02 checkout, MNT-S07, PLT-S20 |
| Layout | LT-FOCUS, PAT-12 |
| Sections and components | Slot picker with both local times (CMP-50); hold end as a time; question; price summary; refund steps as dates |
| Data | MNT-E03, MNT-E10 |
| Actions | Slots (MNT-P12), hold (MNT-P13), submit (MNT-P14), seat (MNT-P45), share an item (MNT-P56) |
| States | Taken: "This time was just taken. These are free:" with three. Hold ended: "We gave the time back. Your text is saved." Refused: "This mentor can't take this booking." |
| Small screen | Days, then times |
| Accessibility extras | Slots are a list of buttons; the hold is announced once at the start and 2 minutes before the end |
| Analytics events | `booking_held`, `booking_submitted` with free or paid |
| Features | MNT-F03, MNT-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MNT-S05.tz | Your time zone | Select | Yes | Account zone | IANA list | — | `mentee_tz` |
| MNT-S05.starts_at | Time | Slot picker | Yes | — | Free slot | Choose a time | |
| MNT-S05.question | What would you like to talk about? | Text area | Yes; optional for groups | — | 20 to 1,000 | Write at least 20 characters | |
| MNT-S05.question_anonymous | Hide my name beside the question | Checkbox | No | Off | Groups | — | The mentor can see the name |
| MNT-S05.plan_shared | Let the mentor read my plan | Checkbox | No | Off | Needs a plan | — | Ends 30 days after the last booking |
| MNT-S05.shared_items | Also share (optional) | Checkboxes: résumé, mock result, project | No | None | Own items; 18 or older | — | MNT-P56 after the booking is sent; ends 7 days after the session |

### MNT-S06 Bookings

| Aspect | Specification |
| --- | --- |
| Route | `/mentor/bookings` for mentors; `/sessions` for mentees |
| Purpose | See and handle bookings |
| Persona and access | Own bookings by side |
| Reached from / leads to | [rail] Network, MNT-S10, PLT-S19 / MNT-S07, MNT-S09 |
| Layout | LT-LIST |
| Sections and components | "Needs an answer" with time left; coming; past; status labels |
| Data | MNT-E03 |
| Actions | List (MNT-P16), decide (MNT-P15) |
| Validation | Note up to 500 |
| States | Mentee empty: "Sessions you book appear here." with "Find a mentor". Mentor empty: "No bookings yet. Check that your free hours are set." |
| Analytics events | `booking_decided` |
| Features | MNT-F03 |

### MNT-S07 Booking page

| Aspect | Specification |
| --- | --- |
| Route | `/bookings/{bookingId}` |
| Purpose | Move, cancel, prepare, solve a problem |
| Persona and access | Parties; supervisor reads times |
| Reached from / leads to | MNT-S06, notification / MNT-S08, MSG-S02 thread, PAY-S04 order |
| Layout | LT-DETAIL |
| Sections and components | Both local times; state timeline (CMP-41); question; shared plan; payment state; shared items; refund-or-new-time choice with its end date; dialogs Move, Cancel, Problem, Report conduct (CMP-48) |
| Data | MNT-E03, MNT-E04, MNT-E10 |
| Actions | Load (MNT-P17), move (MNT-P18, MNT-P19), quote and cancel (MNT-P20, MNT-P21), problem (MNT-P29), report (MNT-P51), attendance (MNT-P24), shared items (MNT-P56, MNT-P57, MNT-P58), choose refund or new time (MNT-P59) |
| States | Cancel dialog: "You get back {amount} ({percent}%). After {time} it is {next}%." Quote changed: the new amount and a new confirmation. Problem with staff: the decision date. Decided: the refund, the reason and "Appeal" |
| Small screen | "Join" fixed when open |
| Accessibility extras | Amount is read before the button |
| Analytics events | `booking_cancelled` with side and refund step; `booking_moved` |
| Features | MNT-F03, MNT-F04, MNT-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MNT-S07.new_time | New time | Slot picker | Move | — | Free slot; mentor up to 3 proposals | Choose a free time | |
| MNT-S07.cancel_reason | Message to the other person (optional) | Text area | No | — | 500 | — | |
| MNT-S07.give_refund_percent | Give back more | Select | No | By rule | From rule to 100% | — | Mentor only |
| MNT-S07.problem_text | What went wrong? | Text area | Problem | — | 20 to 2,000 | Write at least 20 characters | |
| MNT-S07.report_category | What happened? | Radio | Report | — | Disrespect, harassment, unsafe with a minor, asks for contact or payment outside, promise of a job, other | Choose one | "They will not learn who reported" |
| MNT-S07.report_details | Details | Text area | Report | — | 2,000 | — | |
| MNT-S07.block | Also block this person | Checkbox | No | Off | — | — | |
| MNT-S07.shared_items | Items the mentor can read | List with "Share an item" and "Stop sharing" | No | None | Own items; 18 or older | This is no longer shared | Mentee edits; mentor sees "Open" only |
| MNT-S07.remedy | The session did not happen. What would you like? | Radio: full refund, new time | Choice | — | Before the shown date; a free slot | Choose before {date} | No answer means a full refund |

### MNT-S08 Session room

| Aspect | Specification |
| --- | --- |
| Route | `/sessions/{sessionId}` |
| Purpose | Meet, and write notes together |
| Persona and access | Parties; named supervisor for a minor |
| Reached from / leads to | MNT-S07, reminder / MNT-S09, MNT-S11 |
| Layout | LT-PLAYER |
| Sections and components | Sound and picture test; room; shared notes; question list for groups; "Problem" menu with leave, report, technical fault |
| Data | MNT-E04, MNT-E05, PLT-E19 |
| Actions | Load (MNT-P22), join (MNT-P23), notes (MNT-P25, MNT-P26, MNT-P27), questions (MNT-P46), report (MNT-P51) |
| States | Early: "The room opens at {time}." Other absent after 10 minutes: "We are waiting. At {time} you can leave and it counts as held for you." Minor: "{Supervisor} can join at any time." |
| Small screen | Picture first; notes in a tab |
| Accessibility extras | Captions where available; every control by keyboard |
| Analytics events | `session_joined`; none with a minor |
| Features | MNT-F04, MNT-F05, MNT-F06 |

### MNT-S09 Notes and actions

| Aspect | Specification |
| --- | --- |
| Route | `/sessions/{sessionId}/notes` |
| Purpose | Keep the result of a session |
| Persona and access | Parties; supervisor reads shared notes |
| Reached from / leads to | MNT-S08, MNT-S06 / CAR-S04, MNT-S05, MNT-S11 |
| Layout | LT-DETAIL |
| Sections and components | Shared notes with editor names, private notes marked "Only you", actions, export, "Book again" |
| Data | MNT-E05 |
| Actions | Load (MNT-P25), add (MNT-P26), change (MNT-P27), delete (MNT-P28), export (MNT-P54), add to plan (CAR-P10) |
| States | Empty: "Write down what you agreed. One action is enough." |
| Small screen | Actions first |
| Analytics events | `session_action_added`, `session_action_planned` |
| Features | MNT-F04 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MNT-S09.shared | Shared notes (optional) | Rich text | No | — | 20,000 | — | Autosave |
| MNT-S09.private | Only for you (optional) | Rich text | No | — | 20,000 | — | Not offered to the mentor of a minor |
| MNT-S09.action_body | Action | Text | Yes | — | 5 to 200; 5 actions | Write at least 5 characters | |
| MNT-S09.action_owner | Who | Select | Yes | Mentee | A party | — | |
| MNT-S09.action_due_on | By (optional) | Date | No | — | Today or later | Choose a later date | |

### MNT-S10 Mentor home

| Aspect | Specification |
| --- | --- |
| Route | `/mentor` |
| Purpose | Run mentoring and see one's own quality facts |
| Persona and access | Approved mentor |
| Reached from / leads to | IDN-S09 context switcher / MNT-S02, MNT-S06, MNT-S16, PAY-S11 |
| Layout | LT-DASH |
| Sections and components | Sessions today; requests; actions to follow; quality facts with limits ("1 of 2 missed sessions in 30 days"); reviews; earnings link; pause |
| Data | MNT-E01, MNT-E03, MNT-E08 |
| Actions | Load (MNT-P50), pause or stop (MNT-P04), answer review (MNT-P49) |
| Validation | Stop names the number of bookings that will be cancelled |
| States | Limited: "New bookings are paused until a person has looked at this, by {time}." After a safeguarding report: "Sessions with people under 18 stay stopped until a person has decided." |
| Small screen | Priority order |
| Analytics events | `mentor_paused` |
| Features | MNT-F01, MNT-F07 |

### MNT-S11 Review

| Aspect | Specification |
| --- | --- |
| Route | `/bookings/{bookingId}/review` |
| Purpose | Tell others and the mentor how it went |
| Persona and access | Mentee of a completed booking, 14 days |
| Reached from / leads to | Notification, MNT-S09 / MNT-S06 |
| Layout | LT-FOCUS |
| Sections and components | Three ratings, text, how the name appears, link to a private report |
| Data | MNT-E08 |
| Actions | Send (MNT-P47) |
| States | Too late: "The time for a review has ended. You can still report a problem." |
| Accessibility extras | Ratings are radio groups with words |
| Analytics events | `mentor_review_sent` |
| Features | MNT-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MNT-S11.prepared | The mentor was prepared | Radio 1 to 5 | Yes | — | 1 to 5 | Choose a number | |
| MNT-S11.useful | The session was useful | Radio 1 to 5 | Yes | — | 1 to 5 | Choose a number | |
| MNT-S11.respectful | I was treated with respect | Radio 1 to 5 | Yes | — | 1 to 5 | Choose a number | 1 or 2 offers a private report |
| MNT-S11.body | What should others know? (optional) | Text area | No | — | 20 to 1,000 | Write at least 20 characters, or leave it empty | |

### MNT-S12 Mentoring programmes

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/mentoring`, `/o/{orgHandle}/mentoring/{programmeId}` |
| Purpose | Set up and follow a programme |
| Persona and access | ORG:`mentorship.programme.manage`; report: `mentorship.report.read`; supervisor: sessions tab |
| Reached from / leads to | [rail] organization navigation / MNT-S13 |
| Layout | LT-LIST, then LT-FORM with tabs Settings, People, Matches, Sessions, Report |
| Sections and components | State with next step; invitations by list or batch; safeguarding checklist for minors; group figures |
| Data | MNT-E06, MNT-E09 |
| Actions | List (MNT-P30), create (MNT-P31), change (MNT-P32), state (MNT-P33), invite (MNT-P34), report (MNT-P40), sessions (MNT-P53) |
| States | Empty: "Pair people who can learn from each other. Start with one group and one goal." Small group: "Fewer than 10 people. We don't show figures." |
| Small screen | Tabs scroll |
| Analytics events | `programme_opened` |
| Features | MNT-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MNT-S12.name | Name | Text | Yes | — | 3 to 120, unique | This name is used already | |
| MNT-S12.goal | Goal | Text area | Yes | — | 20 to 1,000 | Describe the goal | Shown to participants |
| MNT-S12.unit_id | Unit (optional) | Select | No | Whole organization | Own units | — | |
| MNT-S12.audience | For whom | Radio | Yes | Members | Members, invited, students | — | |
| MNT-S12.includes_minors | People under 18 take part | Checkbox | No | Off | Verified institution | Only a verified institution can do this | Locked after opening |
| MNT-S12.supervisors | Supervisors | Person picker | With minors | — | At least 1 | Name at least one supervisor | |
| MNT-S12.starts_on | Starts | Date | Yes | — | Today or later | Choose a later date | |
| MNT-S12.ends_on | Ends | Date | Yes | — | 1 to 24 months | Choose 1 to 24 months | |
| MNT-S12.signup_closes_on | Sign-up until (optional) | Date | No | Start | Not after the end | Choose an earlier date | |
| MNT-S12.sessions_per_month | Sessions a month | Number | Yes | 2 | 1 to 8 | Enter 1 to 8 | |
| MNT-S12.matching | Pairs are made | Radio | Yes | Proposed, then approved | 3 values | — | |

### MNT-S13 Matching

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/mentoring/{programmeId}/matches` |
| Purpose | Check proposed pairs and approve them |
| Persona and access | ORG:`mentorship.match.decide` |
| Reached from / leads to | MNT-S12 / MNT-S12 |
| Layout | LT-LIST with preview |
| Sections and components | Pairs with reasons and open points; people without a pair and why; manual pairing; bulk approval (PAT-06) |
| Data | MNT-E07, MNT-E09 |
| Actions | Propose (MNT-P36), list (MNT-P37), decide (MNT-P39) |
| Validation | Capacity; line manager needs an extra confirmation |
| States | Empty: "Nobody is waiting for a pair." Running: progress of the proposal (PAT-25) |
| Small screen | One pair at a time |
| Accessibility extras | Reasons are a list, no score |
| Analytics events | `matches_decided` with counts |
| Features | MNT-F05 |

### MNT-S14 My programme

| Aspect | Specification |
| --- | --- |
| Route | `/programmes/mentoring/{programmeId}` |
| Purpose | Join, set wishes, answer a match, book |
| Persona and access | Participant or invited person |
| Reached from / leads to | PLT-S01 invitation, PLT-S03 / MNT-S05, MNT-S06 |
| Layout | LT-DETAIL |
| Sections and components | Goal, rules, what the organization can see; sign-up form; match with reasons and "Agree" or "Not this time"; sessions; leave |
| Data | MNT-E09, MNT-E07 |
| Actions | Join, change, opt out, leave (MNT-P35), answer or end (MNT-P38) |
| States | Waiting: "We are looking for a pair. You will hear by {date}." Minor: names of supervisor and guardian contact |
| Analytics events | `programme_joined`, `match_answered`; none for minors |
| Features | MNT-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MNT-S14.side | I join as | Radio | Yes | From invitation | Mentor, mentee | Choose one | |
| MNT-S14.topics | Topics | Skill picker | Yes | — | 1 to 5 | Choose at least one | |
| MNT-S14.languages | Languages | Multi-select | Yes | From profile | 1 to 6 | Choose at least one | |
| MNT-S14.capacity | People I can mentor | Number | Mentors | 1 | 1 to 10 | Enter 1 to 10 | |
| MNT-S14.preferences | Wishes (optional) | Text area | No | — | 500 | — | The organizer reads this |
| MNT-S14.auto_match | Suggest a pair for me | Checkbox | No | On | — | — | Off: "You can choose from the list yourself" |

### MNT-S15 Group sessions

| Aspect | Specification |
| --- | --- |
| Route | `/mentors/groups`, `/mentors/groups/{sessionId}` |
| Purpose | Find a group session and take a seat |
| Persona and access | Everyone of 18 or older |
| Reached from / leads to | MNT-S03, MNT-S04 / MNT-S05, MNT-S08 |
| Layout | LT-LIST, then LT-DETAIL |
| Sections and components | Cards with topic, both times, seats, minimum, price; detail with rule for too few people; waiting list place |
| Data | MNT-E04, MNT-E03 |
| Actions | Find (MNT-P41), take a seat or wait (MNT-P45) |
| States | Full: "All seats are taken. You can wait for a free one." Empty: "No group session on this topic yet." |
| Analytics events | `group_seat_booked`, `group_waitlist_joined` |
| Features | MNT-F06 |

### MNT-S16 Group session editor

| Aspect | Specification |
| --- | --- |
| Route | `/mentor/groups/new`, `/mentor/groups/{sessionId}/edit` |
| Purpose | Plan a group session or office hours |
| Persona and access | Approved mentor |
| Reached from / leads to | MNT-S10 / MNT-S15 |
| Layout | LT-FORM |
| Sections and components | Form, seat list, "Go ahead with fewer people" |
| Data | MNT-E04 |
| Actions | Create (MNT-P42), change (MNT-P43), cancel (MNT-P44) |
| States | Below minimum, 48 hours before: "3 of 5 seats are booked. Hold it anyway?" |
| Small screen | One section at a time |
| Analytics events | `group_session_created` |
| Features | MNT-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MNT-S16.type | Kind | Radio | Yes | Group | Group, office hours | — | |
| MNT-S16.title | Topic | Text | Yes | — | 5 to 120 | Enter a topic | |
| MNT-S16.description | What happens | Text area | Yes | — | 20 to 2,000 | Describe the session | |
| MNT-S16.topics | Skills | Skill picker | Yes | — | 1 to 5 | Choose at least one | |
| MNT-S16.language | Language | Select | Yes | First of mentor | Listed | — | |
| MNT-S16.starts_at | Date and time | Date and time | Yes | — | Inside notice and horizon, no overlap | You have another session then | |
| MNT-S16.length | Length in minutes | Number | Yes | 60 | 30 to 120 | Enter 30 to 120 | Sets `ends_at` |
| MNT-S16.repeat_weeks | Repeat weekly | Number | No | 1 | 1 to 12 dates | Enter 1 to 12 | |
| MNT-S16.seats | Seats | Number | Yes | 10 | 2 to 100, not below booked | {n} seats are booked already | |
| MNT-S16.minimum_seats | At least | Number | Yes | 2 | Not above seats | This can't be more than the seats | |
| MNT-S16.price | Price for a seat | Free or money | Yes | Free | MNT-B06 | Enter INR 200 to 20,000, or choose free | |

### MNT-S17 Mentor review queue

| Aspect | Specification |
| --- | --- |
| Route | Staff host `/mentor-reviews`, `/mentor-reviews/{mentorId}` |
| Purpose | Decide applications, renewals, quality and safety reviews, and booking problems |
| Persona and access | STF:`mentorship.mentor.review`; safety: `mentorship.safeguarding.handle`; step-up sign-in |
| Reached from / leads to | TRS-S21, TRS-S05 / TRS-S05, TRS-S15 |
| Layout | LT-LIST with preview |
| Sections and components | Queue by priority and age; one page with proof, declarations, checks, history and facts behind signals; decision panel; minors safeguarding check panel, shown only with `mentorship.safeguarding.handle`, with the current outcome and end date |
| Data | MNT-E01, MNT-E08, TRS-E02 |
| Actions | Queue (MNT-P05), decide (MNT-P06), pause, suspend or restore (MNT-P52), decide a booking problem (MNT-P29), record the minors check (MNT-P55, safeguarding permission only) |
| States | Own application: "You can't decide your own case." Safety items show the end of the 72 hours for adults, and that the block on sessions with minors has no end until decided |
| Small screen | Reading only; decisions need a medium or wide screen |
| Analytics events | None; access is in the audit log |
| Features | MNT-F01, MNT-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MNT-S17.decision | Decision | Radio | Yes | — | By type of review | Choose a decision | No default |
| MNT-S17.parts | Parts to change | Checkboxes | Changes | — | At least 1 | Mark the parts | |
| MNT-S17.reason | Reason for the person | Text area | Yes | — | 20 to 1,000 | Give a reason in plain words | Sent as written; for a booking problem, to both sides |
| MNT-S17.cancel_bookings | Cancel future bookings | Checkbox | No | Off; on and locked for safety | — | — | Full refunds |
| MNT-S17.refund_percent | Refund | Number | Booking problem | — | 0 to 100% | Enter 0 to 100 | Due date shown; 5 working days (config) |
| MNT-S17.minors_check_outcome | Safeguarding check for minors | Radio | Panel | — | Passed, failed, withdrawn | Choose an outcome | `mentorship.safeguarding.handle` only |
| MNT-S17.minors_check_dates | Checked on, valid until | Dates | Panel | — | Valid until within 12 months (config); needed when passed | Enter a date within 12 months | |
| MNT-S17.minors_check_reference | Reference and reason | Text, text area | Panel | — | 120; 20 to 1,000 | Give the reference and reason | Never shown to the mentor |
