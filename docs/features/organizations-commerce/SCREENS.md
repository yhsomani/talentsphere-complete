# Screens: organizations and commerce

Screens of ORG and PAY. Layout templates, default states, form rules, accessibility and analytics defaults are in the [screen specifications](../../03-experience/SCREEN_SPECIFICATIONS.md); addresses follow the [information architecture](../../03-experience/INFORMATION_ARCHITECTURE.md). PAT codes are patterns in the [UX specification](../../03-experience/UX_SPECIFICATION.md), CMP codes components in the [design system](../../03-experience/DESIGN_SYSTEM.md). Entries state only what is particular: a missing row for validation, small screen, accessibility or analytics means that the default applies in full.

`o/` in a route stands for `/o/{orgHandle}/`. Routes on the staff host are marked "staff". Access shows the permission; roles are in [access control](../../02-architecture/ACCESS_CONTROL.md).

## ORG screens

```mermaid
flowchart TD
  CS["Context switcher"] --> S01["ORG-S01 Create organization"]
  S01 --> S02["ORG-S02 Set-up and overview"]
  S02 --> S03["ORG-S03 Members and invitations"]
  S03 --> S05["ORG-S05 Member"]
  MAIL["Invitation email"] --> S04["ORG-S04 Answer an invitation"]
  S04 --> S02
  S02 --> S06["ORG-S06 Units"]
  S02 --> S07["ORG-S07 Settings and policies"]
  S02 --> S08["ORG-S08 Verification"]
  S08 -.-> S09["ORG-S09 Staff verification"]
  S02 --> S11["ORG-S11 Page editor"]
  S11 --> S10["ORG-S10 Public page"]
  S02 --> S12["ORG-S12 Programmes and batches"]
  S12 --> S13["ORG-S13 Students"]
  S13 --> S14["ORG-S14 Import"]
  S13 -.-> S15["ORG-S15 My student record"]
  S02 --> S16["ORG-S16 Assign training"]
  S16 --> S17["ORG-S17 Training report"]
  S16 -.-> S18["ORG-S18 My assigned training"]
  S02 --> S19["ORG-S19 Workforce"]
  S19 -.-> S20["ORG-S20 Share my skills"]
  S02 --> S21["ORG-S21 Internal opportunities"]
  S21 --> S22["ORG-S22 Manage mobility and succession"]
  S02 --> S23["ORG-S23 Insights"]
```

### ORG-S01 Create organization

| Aspect | Specification |
| --- | --- |
| Route | `/organizations/new` |
| Purpose | Open a private workspace |
| Access | Adult with verified email and second factor; others are taken there first and return |
| From / to | IDN-S09 context switcher, ORG-S10 employer and institution pages / ORG-S02 |
| Layout | LT-FOCUS, two steps: "About it", "Is it one of these?" (only when there are matches) |
| Components | CMP-04, CMP-08 type with one-line explanations, CMP-06, match cards CMP-24 with "Ask to join" |
| Data | ORG-E01, ORG-E02, ORG-E03 |
| Actions | Create: ORG-P01; ask to join: ORG-P12 |
| States | Success: ORG-S02 with "Only your team can see this until you verify and publish" |
| Analytics events | `organization_created` with type and country |
| Features | ORG-F01 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ORG-S01.name | Organization name | Text | Yes | Empty | 2–120 | Enter a name of at least 2 characters | — |
| ORG-S01.type | What kind of organization? | Radio | Yes | None | Listed type | Choose the kind that fits best | Decides evidence and menus |
| ORG-S01.country | Country | Select | Yes | Person's country | Open country | Choose the country where it is registered | — |
| ORG-S01.website | Website (optional) | URL | No | Empty | URL rule | Enter an address that starts with https:// | Used to find matches |
| ORG-S01.size_band | Number of people (optional) | Select | No | Empty | Listed band | — | — |
| ORG-S01.position | Your position (optional) | Text | No | Empty | 0–120 | Use at most 120 characters | Saved to ORG-E03 |

### ORG-S02 Set-up and overview

| Aspect | Specification |
| --- | --- |
| Route | `o/home` (block on the organization home), closing at `o/settings?section=close` |
| Purpose | Show what is left to set up and the state of the organization |
| Access | All members; actions by permission |
| From / to | IDN-S03 sign-in, IDN-S09 switcher / [rail] organization navigation by type: ORG-S03, ORG-S08, ORG-S11, ORG-S07, REC-S01, LRN-S19, CAM-S11; closing in ORG-S07 |
| Layout | LT-DASH: state banner, set-up list, then the home blocks of PLT-F02 |
| Components | CMP-46, "Export records" link to the Data settings of ORG-S07, shown also in a restricted, unpaid or closing state, CMP-23, checklist CMP-25: verify, invite, page, first post or programme. Closing: CMP-17 with blocker list and typed name; for the other owner, "Agree to close" and "Refuse" |
| Data | ORG-E01, ORG-E03 |
| Actions | ORG-P02, ORG-P03, ORG-P05, ORG-P06 |
| States | Unverified: "Verify {name} to publish jobs and issue certificates". Closing: "{name} closes on {date}. Cancel closing". Blocked: "You can't close yet: 2 unpaid invoices, 1 open offer, 3 undecided applications", each with a link |
| Accessibility extras | The state banner is a region with its own heading |
| Features | ORG-F01 |

### ORG-S03 Members and invitations

| Aspect | Specification |
| --- | --- |
| Route | `o/members`, `o/members?tab=invitations` |
| Purpose | See who has access and invite people |
| Access | `organizations.member.read`; invite needs `organizations.member.invite` |
| From / to | [rail] People / ORG-S05, IDN-S10, IDN-S12 |
| Layout | LT-LIST with tabs Members and Invitations; invite form in CMP-18 |
| Components | CMP-26 (name, position, unit, roles, state), CMP-27, PAT-06; requests to join with accept and decline |
| Data | ORG-E03, ORG-E04 |
| Actions | ORG-P07, ORG-P12, ORG-P13, ORG-P14, ORG-P15, ORG-P19 |
| States | Empty: "Only you are here. Invite the people you hire or teach with." After sending: "97 invited, 3 not sent" with the reasons and "Correct these 3" |
| Small screen | Each member is a row with roles below the name |
| Analytics events | `invitation_sent` with count and result groups |
| Features | ORG-F02 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ORG-S03.emails | Email addresses | Text area, one per line or comma | Yes | Empty | 1–100 valid addresses | Correct the marked addresses, for example name@example.com | — |
| ORG-S03.role_keys | What can they do? | Checkboxes with plain descriptions | Yes | Member | Only roles you may give | Choose at least one role | "See what this role allows" opens a list |
| ORG-S03.unit_id | Where? | Unit select | Yes | Root | Unit in own scope | Choose a unit | Shown from R4 |
| ORG-S03.message | Message (optional) | Text area | No | Empty | 0–500 | Use at most 500 characters | Plain text |
| ORG-S03.membership_ends_on | Access ends on (optional) | Date | No | Empty | Future | Choose a date after today | For temporary staff |

### ORG-S04 Answer an invitation

| Aspect | Specification |
| --- | --- |
| Route | `/invitations`, with the secret after `#` so that servers and logs do not receive it |
| Purpose | Decide with full knowledge |
| Access | Anyone with the link; accepting needs sign-in with the invited address |
| From / to | [email] invitation, [person menu] invitations / IDN-S03 or IDN-S01, then ORG-S02 |
| Layout | LT-FOCUS |
| Components | Organization card with verification state, inviter, role in plain words, "What {name} will see about you" list, CMP-01 Accept, CMP-01 Decline with equal weight |
| Data | ORG-E04 |
| Actions | ORG-P16, ORG-P17, ORG-P18 |
| States | Other address: "This was sent to a…@example.com. Add that address to your account to accept." Expired: "This invitation has expired. Ask {name} for a new one." Used: "This invitation was already used." |
| Features | ORG-F02 |

### ORG-S05 Member

| Aspect | Specification |
| --- | --- |
| Route | `o/members/{membershipId}` |
| Purpose | Change or end one person's access; own page for leaving; on one's own page, choose whether the public page lists you |
| Access | `organizations.member.read`; each action by its permission; own record: the member |
| From / to | ORG-S03 / IDN-S12 for grants in detail |
| Layout | LT-DETAIL: person and state; roles and units; history |
| Components | CMP-56, CMP-57 for "gains and loses", handover table in CMP-17, ownership transfer with PAT-16 |
| Data | ORG-E03 |
| Actions | ORG-P08, ORG-P09, ORG-P10, ORG-P11, ORG-P72 |
| States | Last owner: "You are the only owner. Make someone else an owner first." Removed: "{name} no longer has access. 3 interviews moved to {other}" |
| Accessibility extras | "Gains" and "loses" are headings, not only colours |
| Analytics events | `member_role_changed`, `member_removed` |
| Features | ORG-F02 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ORG-S05.position | Position (optional) | Text | No | Current | 0–120 | Use at most 120 characters | — |
| ORG-S05.primary_unit_id | Unit | Unit select | Yes | Current | Own scope | Choose a unit | — |
| ORG-S05.role_keys | Roles | Checkboxes | Yes | Current | At least one; owner rules | Choose at least one role | Saved as grants in IDN |
| ORG-S05.listed | Show me on the public page of this organization | Switch | No | Off | Own record only | — | Never set by anyone else |
| ORG-S05.ends_on | Access ends on (optional) | Date | No | Current | Future | Choose a date after today | — |
| ORG-S05.reason | Reason | Text area | On suspend or remove | Empty | 10–500 | Give a short reason of at least 10 characters | The member does not see it unless the next box is ticked |
| ORG-S05.share_reason | Tell the member this reason | Checkbox | No | Unticked | — | — | — |
| ORG-S05.handover | Who takes over? | Member select per kind of open work | On remove with open work | Empty | Member with the right role, or "Leave unassigned" | Choose who takes over, or leave it unassigned | — |

### ORG-S06 Units

| Aspect | Specification |
| --- | --- |
| Route | `o/units` |
| Purpose | Build and change the structure |
| Access | `organizations.unit.manage`; reading with `organizations.settings.read` |
| From / to | [rail] People / ORG-S03 filtered by unit |
| Layout | LT-LIST: tree left, unit panel right |
| Components | Tree, CMP-17 for move with "12 people gain access, 3 lose it", PAT-08 for archive |
| Data | ORG-E02 |
| Actions | ORG-P20, ORG-P21, ORG-P22, ORG-P23 |
| States | Empty: "You have one unit. Add campuses, departments or teams when people should see only their part." |
| Small screen | One level at a time with a path line |
| Accessibility extras | Tree pattern with arrow keys; "Move to…" instead of dragging |
| Features | ORG-F03 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ORG-S06.name | Name | Text | Yes | Empty | 2–80, unique beside its siblings | A unit with this name is already here | — |
| ORG-S06.kind | Kind | Select | Yes | Department | Listed | Choose a kind | Client: "People with a role above do not get access" |
| ORG-S06.parent_id | Part of | Unit select | Yes | Selected unit | No loop, 6 levels | A unit cannot sit inside itself | — |
| ORG-S06.code | Code (optional) | Text | No | Empty | 0–30, unique | This code is used by {unit} | For imports |
| ORG-S06.cost_centre | Cost centre (optional) | Text | No | Empty | 0–40 | Use at most 40 characters | — |

### ORG-S07 Settings and policies

| Aspect | Specification |
| --- | --- |
| Route | `o/settings`, `o/settings?section={group}` |
| Purpose | Set rules once |
| Access | `organizations.settings.read`; changes by `organizations.settings.manage` or `organizations.policy.manage` with PAT-16 |
| From / to | [rail] Manage / ORG-S08, PLT-S15, IDN-S21, LRN-S36, REC-S17, TRS-S15, JOB-S16 |
| Layout | LT-SETTINGS: Profile, Domains, Security, Hiring, Data, Learning, AI, Close |
| Components | Per policy: value, "Set by TalentSphere / {name} / {unit}", last change, history CMP-18; in Data, "Export organization records" (owner with `organizations.data.export`, step-up) with the list of contents, what is left out and why, and the download when ready; domain wizard CMP-16; "Remove" on each domain |
| Data | ORG-E01, ORG-E05 |
| Actions | ORG-P03, ORG-P04, ORG-P24, ORG-P25, ORG-P26, ORG-P27 |
| States | Before saving: "12 people will have 7 days to add a second factor." Too loose: "TalentSphere needs at least 10 people in a group report. You can raise this, not lower it." |
| Features | ORG-F04 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ORG-S07.name | Organization name | Text | Yes | Current | 2–120 | Enter a name | Changing it may start a new check |
| ORG-S07.logo | Logo (optional) | File | No | Current | JPEG, PNG or WebP, 1 MB, square | Use a JPEG, PNG or WebP up to 1 MB | — |
| ORG-S07.domain | Domain | Text | To add one | Empty | Domain name | Enter a domain such as example.com | — |
| ORG-S07.domain_code | Code from the email | Digits | For the mailbox way | Empty | 6 digits | That code is not right | Not stored |
| ORG-S07.require_second_factor | Everyone needs a second factor | Switch | — | Off; always on for owners and billing | — | — | — |
| ORG-S07.session_max_hours | Sign in again after | Number, hours | Yes | 12 | 1–12 | Enter 1 to 12 | — |
| ORG-S07.allowed_email_domains | Only these email domains (optional) | List | No | Empty | Up to 20 | Enter a domain such as example.com | Applies to new invitations |
| ORG-S07.reapply_wait_days | Waiting time before applying again | Number, days | Yes | 0 | 0–180 (JOB-B14) | Enter 0 to 180 | Shown on posts |
| ORG-S07.offer_approvers_min | People who approve an offer | Number | Yes | 1 | 1–5 | Enter 1 to 5 | — |
| ORG-S07.scorecard_before_discussion | Interviewers send their own scorecard first | Switch | — | On | — | — | — |
| ORG-S07.candidate_retention_months | Keep candidate records for | Number, months | Yes | 24 | 6–24 | Enter 6 to 24 | — |
| ORG-S07.export_allowed_roles | Who can export | Role checkboxes | Yes | Owner, admin | — | Choose at least one role | — |
| ORG-S07.analytics_min_group | Smallest group in reports | Number | Yes | 10 | 10–100 | Enter 10 or more | — |
| ORG-S07.result_visible_to_employer | Allow assignments to report pass or fail | Switch | — | Off | — | — | Employees are told each time |
| ORG-S07.self_enrol_catalogue | Employees may take a seat themselves | Switch | — | Off | — | — | — |
| ORG-S07.ai_drafting | Allow AI drafts | Switch | — | On | — | — | Always labelled |
| ORG-S07.ai_summaries_in_hiring | Allow AI summaries in hiring | Switch | — | Off | — | — | Never decides. Cannot be turned on until the AI quality gate passes; the screen says so |
| ORG-S07.effective_from | Starts | Now, or date | Yes | Now | Up to 90 days ahead | Choose a date within 90 days | — |

### ORG-S08 Verification

| Aspect | Specification |
| --- | --- |
| Route | `o/settings/verification` |
| Purpose | Prove the organization |
| Access | `organizations.verification.submit`, sending with PAT-16 |
| From / to | ORG-S02 set-up list, PLT-S01 reminders, [any] blocked actions / ORG-S02 |
| Layout | LT-FORM: "What we need" first, then "Details", "Documents", "Your link to it", "Check and send" |
| Components | CMP-16, CMP-14, CMP-41 for the request, question and answer box; "Withdraw request" while open |
| Data | ORG-E06 |
| Actions | ORG-P28, ORG-P29, ORG-P30 |
| States | Waiting: "We answer within 3 working days, by {date}." Question: "We need one more thing: {question}. Answer by {date}." Rejected: reason, "Correct and send again", "Appeal". Lapsed: "Verification has lapsed. Current candidates can go on; new posts are blocked." |
| Accessibility extras | Document rules are text before the upload button |
| Analytics events | `verification_submitted`, `verification_result_seen` |
| Features | ORG-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ORG-S08.legal_name | Legal name | Text | Yes | Organization name | 2–200 | Enter the name as it is registered | — |
| ORG-S08.registration_type | Kind of registration | Select by country and type | Yes | First of the list | Listed | Choose the register | — |
| ORG-S08.registration_number | Registration number | Text | Yes | Empty | Format by kind | We could not find this number in the register. Check it, or upload the certificate | — |
| ORG-S08.evidence | Documents | File, up to 6 | If the register cannot be asked | Empty | PDF, JPEG, PNG, 10 MB each | Upload a PDF, JPEG or PNG up to 10 MB | Deleted 30 days after the decision, or after its appeal |
| ORG-S08.link_kind | How are you linked to it? | Radio: domain, letter, call back | Yes | Domain, if proven | — | Choose one way | — |
| ORG-S08.officer_name | Officer who signed the letter | Text | For a letter | Empty | 2–120 | Enter the name in the letter | Never public |
| ORG-S08.callback_number | Published number to call | Phone | For a call | Empty | Phone rule | Enter a number that appears on your website or register | — |
| ORG-S08.answer | Your answer | Text area | On a question | Empty | 1–1000 | Write an answer | — |

### ORG-S09 Staff verification

| Aspect | Specification |
| --- | --- |
| Route | staff `/verifications?kind=organization`, `/verifications/{id}` |
| Purpose | Decide from evidence, consistently |
| Access | `organizations.verification.decide`; not possible with a tie to the organization |
| From / to | TRS-S21 / [next] next verification case, or the queue when none waits; ORG-S08 shows the decision to the organization |
| Layout | LT-LIST; case as LT-DETAIL: claim, evidence viewer, check list, history |
| Components | CMP-26, document viewer without download, checks with result and source, duplicate panel, CMP-08 decision |
| Data | ORG-E06, ORG-E01 |
| Actions | ORG-P31, ORG-P32 |
| Validation | Approve stays disabled, with the reason beside it, until one official and one authority check have passed |
| States | Empty: "No organization is waiting." Conflict: "{name} decided this at {time}". High risk: "Sent to a second reviewer" |
| Features | ORG-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ORG-S09.check_result | Result per check | Radio: passed, failed, not possible | Per check | None | — | Choose a result | — |
| ORG-S09.check_source | Where did you look? | Text | With a result | Empty | 3–200 | Name the source | — |
| ORG-S09.question | Question to the organization | Text area | For "Ask" | Empty | 10–1000 | Write a specific question | Sent as written |
| ORG-S09.decision | Decision | Radio: approve, reject, revoke | Yes | None | Rules above | Choose a decision | — |
| ORG-S09.reason | Reason | Text area | Reject, revoke | Empty | 10–1000 | Explain what is missing or wrong | The organization sees it |

### ORG-S10 Public organization page

| Aspect | Specification |
| --- | --- |
| Route | `/organizations/{orgHandle}` |
| Purpose | Judge the organization |
| Access | Everyone; unverified pages by direct link only |
| From / to | JOB-S02, CRD-S07, PLT-S04 / JOB-S02, LRN-S03, EVT-S02, PRO-S10, ORG-S01, SOC-S13 |
| Layout | LT-DETAIL: header with name and verification line; About, Jobs, Programmes, Events, People |
| Components | CMP-31, CMP-32, fact list with "Checked by TalentSphere on {date}" or "Stated by the organization", CMP-39, CMP-40, CMP-56, Follow (R3), CMP-48 |
| Data | ORG-E07, ORG-E01; jobs, courses and events from their domains |
| Actions | ORG-P33 |
| States | Not verified: "TalentSphere has not verified this organization." Restricted: "This page is not available at the moment." No jobs: "No open jobs now. Get an alert when there is one." |
| Analytics events | `organization_page_viewed` with source kind |
| Features | ORG-F06 |

### ORG-S11 Page editor

| Aspect | Specification |
| --- | --- |
| Route | `o/page` |
| Purpose | Write, preview and publish |
| Access | `organizations.page.manage` |
| From / to | [rail] Presence / ORG-S10 |
| Layout | LT-FORM with preview; **autosave** |
| Components | Block list with move up and down, CMP-13, CMP-14, PAT-28, version list CMP-57 |
| Data | ORG-E07 |
| Actions | ORG-P34, ORG-P35 |
| States | Empty: "Say what you do and what it is like to work or study here." Not ready: "Add a text alternative to 2 pictures before publishing", with links |
| Features | ORG-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ORG-S11.language | Language | Select | Yes | Organization language | Offered language | Choose a language | One version per language |
| ORG-S11.summary | About | Text area | Yes | Empty | 50–2,000 | Write at least 50 characters | — |
| ORG-S11.sections | Blocks | List | No | Empty | Up to 12, text 3,000 each | Remove a block or shorten the text | — |
| ORG-S11.media | Pictures | File | No | Empty | JPEG, PNG, WebP, 5 MB, up to 12 | Use up to 12 pictures of at most 5 MB | — |
| ORG-S11.alt_text | What does the picture show? | Text | Per picture | Empty | 3–300 | Describe the picture | Checkbox "Decoration only" replaces it |
| ORG-S11.links | Links | Label and URL | No | Empty | Up to 5 | Enter an address that starts with https:// | — |

### ORG-S12 Programmes and batches

| Aspect | Specification |
| --- | --- |
| Route | `o/academics`, `o/academics/{programId}` |
| Purpose | Keep programmes, intakes and faculty |
| Access | `organizations.student.read`; changes `organizations.program.manage` |
| From / to | [rail] People / ORG-S13, ORG-S14, LRN-S33 |
| Layout | LT-LIST; programme as LT-DETAIL with a batch table |
| Components | CMP-26, CMP-18 forms, faculty picker, "Graduate this batch" with PAT-08 |
| Data | ORG-E08, ORG-E09 |
| Actions | ORG-P36, ORG-P37, ORG-P38, ORG-P39, ORG-P40, ORG-P41, ORG-P45 |
| States | Empty: "Add your first programme, for example B.Sc. Computer Science." |
| Features | ORG-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ORG-S12.program_name | Programme name | Text | Yes | Empty | 2–160 | Enter a name | — |
| ORG-S12.program_code | Code | Text | Yes | Empty | 1–30, unique | This code is already used | Used in imports |
| ORG-S12.award_level | Award | Select | Yes | None | Listed | Choose the award | — |
| ORG-S12.field | Field (optional) | Text | No | Empty | 0–120 | Use at most 120 characters | — |
| ORG-S12.duration_months | Length in months | Number | Yes | None | 1–120 | Enter 1 to 120 | — |
| ORG-S12.grade_scale | Grade scale | Select | Yes | CGPA of 10 | Listed | Choose a scale | Fixed after the first grade |
| ORG-S12.batch_name | Batch name | Text | Yes | Empty | 2–80 | Enter a name | — |
| ORG-S12.batch_code | Batch code | Text | Yes | Empty | 1–30, unique | This code is already used | — |
| ORG-S12.starts_on | Starts | Date | Yes | Empty | — | Enter a date | — |
| ORG-S12.ends_on | Ends | Date | Yes | Start plus length | After start | The end must be after the start | — |
| ORG-S12.faculty | Faculty (optional) | Member picker with duty | No | Empty | Has role `faculty` | Give this person the faculty role first | — |

### ORG-S13 Students

| Aspect | Specification |
| --- | --- |
| Route | `o/students`, `o/students/{id}` |
| Purpose | Find and correct records, change status, answer disputes |
| Access | `organizations.student.read` in scope; changes `organizations.student.manage` |
| From / to | ORG-S12 / ORG-S14, CAM screens |
| Layout | LT-LIST with record panel |
| Components | CMP-26, CMP-27, PAT-06 for status, dispute box beside the field, link state CMP-32; "Void record" with a reason, only on a record that nobody has accepted |
| Data | ORG-E10 |
| Actions | ORG-P42, ORG-P43, ORG-P44, ORG-P45, ORG-P73 |
| States | Empty: "Import a list or add one student." Graduating: "42 students graduate on {date}. Campus drives and sponsored seats end. Their accounts and certificates stay theirs." Void: "This removes the person's details from this record. You cannot undo it." |
| Features | ORG-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ORG-S13.batch_id | Batch | Select | Yes | Current filter | Active or planned | Choose a batch | — |
| ORG-S13.student_number | Student number | Text | Yes | Empty | 1–40, unique | This number belongs to another student | — |
| ORG-S13.full_name | Full name | Text | Yes | Empty | 1–160 | Enter the name | — |
| ORG-S13.email | Email (optional) | Email | For an invitation | Empty | Email rule | Enter an email to invite this student | — |
| ORG-S13.birth_date | Date of birth (optional) | Date | No | Empty | 18 or over until IDN-F09 is live | Students under 18 can be added when guardian consent is available | — |
| ORG-S13.grade | Grade (optional) | Decimal | No | Empty | Within the scale | Enter a value from 0 to {max} | — |
| ORG-S13.open_backlogs | Open backlogs (optional) | Number | No | Empty | 0–50 | Enter 0 to 50 | — |
| ORG-S13.state | Status | Select | Yes | Active | Allowed change | This change is not possible from {state} | — |
| ORG-S13.ended_on | Date | Date | Graduated, left, transferred | Today | Not before the batch start | Enter the date | — |
| ORG-S13.state_reason | Reason (optional) | Text | No | Empty | 0–200 | Use at most 200 characters | The student sees it |
| ORG-S13.dispute_answer | Answer to the student | Text area | To close a dispute | Empty | 1–1000 | Write an answer | With "Corrected" or "Kept" |
| ORG-S13.void_reason | Why void this record? | Text area | To void | Empty | 10–500 | Give a reason | Kept without the person's details |

### ORG-S14 Import

| Aspect | Specification |
| --- | --- |
| Route | `o/students/import`, `o/students/import/{importId}`; the same screen at `o/workforce/import` |
| Purpose | Load many records without surprises |
| Access | `organizations.student.import` or `organizations.workforce.manage`, PAT-16 at the start |
| From / to | ORG-S13, ORG-S19 / ORG-S13 |
| Layout | LT-FORM, PAT-04: File, Columns, Check, Confirm, Result |
| Components | CMP-14 with a template file, column matcher, CMP-29 progress, tabs New, Changed, Errors, Possible duplicates, Unchanged; old and new value side by side; history list |
| Data | ORG-E14 |
| Actions | ORG-P46, ORG-P47, ORG-P48, ORG-P49, ORG-P50 |
| States | Check done: "480 ready, 20 with errors. Nothing has been saved yet." Result: "480 saved. You can undo this until {time}." Undo: "478 restored. 2 were changed later and stay as they are", with the 2 listed. Failed: "Nothing was saved. Try again." |
| Small screen | Looking and confirming work; editing cells is offered with the note that a wide screen is easier |
| Accessibility extras | Each error cell names its row, column and problem; "Next error" button |
| Analytics events | `import_checked`, `import_committed`, `import_rolled_back` with counts |
| Features | ORG-F07, ORG-F09 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ORG-S14.file | Your list | File | Yes | Empty | CSV or XLSX, 20 MB, 20,000 rows | We could not read this file. Save it as CSV and try again | — |
| ORG-S14.default_batch | Batch for rows without one (optional) | Select | No | Current filter | Active or planned | Choose a batch | — |
| ORG-S14.mapping | Which column is what? | Select per column | Number and name | Guessed from headings | Each field once | Choose the column with the student number | Remembered for the next file |
| ORG-S14.duplicate_choice | Same person? | Radio per row: same, different, skip | Per possible duplicate | None | — | Decide for each possible duplicate, or skip it | Never guessed |
| ORG-S14.skip_errors | Leave out rows with errors | Checkbox | If errors remain | Unticked | — | Correct the rows or leave them out | — |
| ORG-S14.invite | Invite new students by email | Checkbox | No | Unticked | — | — | Shows the number |
| ORG-S14.rollback_reason | Why undo? | Text | To undo | Empty | 10–500 | Give a short reason | — |

### ORG-S15 My student record

| Aspect | Specification |
| --- | --- |
| Route | `/settings/data?section=institutions` |
| Purpose | See, accept, dispute or end the link with an institution |
| Access | The person |
| From / to | PLT-S01 invitation, PRO-S02 / CAM-S15 |
| Layout | LT-SETTINGS |
| Components | Card per institution: each field, "Who can see this", CMP-32, buttons Accept, Not me, "This is wrong", "End the link" |
| Data | ORG-E10 |
| Actions | ORG-P51, ORG-P52 |
| States | Empty: "No institution has a record linked to you." After graduation: "{name} no longer sees changes in your profile. Your certificates stay yours." |
| Features | ORG-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ORG-S15.dispute_field | What is wrong? | Select | Yes | Field chosen | Listed field | Choose a field | — |
| ORG-S15.dispute_note | What should it say? | Text area | Yes | Empty | 1–1000 | Tell the institution what is right | Stays beside the field |

### ORG-S16 Assign training

| Aspect | Specification |
| --- | --- |
| Route | `o/training`, `o/training/new`, `o/training/{id}` |
| Purpose | Give learning to people |
| Access | `organizations.training.assign` |
| From / to | [rail] Learning, Assigned training; LRN-S03 / ORG-S17, PAY-S07 for seats |
| Layout | LT-LIST; new as LT-FORM in four steps: What, Who, Rules, Check |
| Components | CMP-40 picker, unit and people picker, seat meter, panel "What employees will be told" |
| Data | ORG-E11 |
| Actions | ORG-P53, ORG-P54, ORG-P55 |
| States | Empty: "Assign a course or path to a team and see who has finished." Shortage: "You need 14 more seats. Remove people, add seats, or start with those who have a seat." |
| Analytics events | `training_assigned` with number group |
| Features | ORG-F08 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ORG-S16.target | Course or path | Picker | Yes | From the course page | Open to organizations | Choose a course or path | — |
| ORG-S16.people | Who? | Units, people | Yes | Empty | 1–5,000 people | Choose at least one person | — |
| ORG-S16.standing | Also for people who join these units later | Checkbox | No | Unticked | Needs a unit | — | — |
| ORG-S16.purpose | Why this training? | Text area | Yes | Empty | 10–300 | Say in one sentence why | The employee reads it |
| ORG-S16.due_on | Due date (optional) | Date | If mandatory | Empty | From tomorrow | Choose a date after today | — |
| ORG-S16.mandatory | Mandatory | Checkbox | No | Unticked | — | — | — |
| ORG-S16.reports_result | Tell us pass or fail | Checkbox | No | Unticked | Allowed by policy | — | For people who have not started |
| ORG-S16.seat_source | Paid from | Radio: seats, buy now, free course | Yes | Seats | — | Choose how it is paid | — |
| ORG-S16.waive_reason | Reason for leaving someone out | Text | To waive | Empty | 5–300 | Give a short reason | — |

### ORG-S17 Training report

| Aspect | Specification |
| --- | --- |
| Route | `o/training?view=report` |
| Purpose | See who has finished |
| Access | `organizations.training.read`; a line manager sees direct reports |
| From / to | ORG-S16 / [return] ORG-S16; export downloads a file and [stay] on this screen |
| Layout | LT-LIST with totals by unit above |
| Components | CMP-26: person, assignment, state, due, completed; CMP-54 with table; export |
| Data | ORG-E11 |
| Actions | ORG-P56 |
| States | Small group: "Too few people to show." Note under the table: "Only assigned training is shown. Private learning is never included, and we do not tell you whether there is any." |
| Features | ORG-F08 |

### ORG-S18 My assigned training

| Aspect | Specification |
| --- | --- |
| Route | `/learn?filter=assigned` |
| Purpose | Know what is due and what the employer sees |
| Access | The person |
| From / to | PLT-S01, PLT-S03 / LRN-S06 |
| Layout | LT-LIST |
| Components | CMP-40 with organization, reason, due date; panel "What {name} sees" with ticks and a second list "What it never sees" |
| Data | ORG-E11 |
| Actions | ORG-P57; "Link my earlier progress" asks for agreement and calls LRN |
| States | Empty: "Nobody has assigned you training." After leaving: "Your completed courses stay here. Continue {course} on your own account." |
| Features | ORG-F08 |

### ORG-S19 Workforce

| Aspect | Specification |
| --- | --- |
| Route | `o/workforce`, `o/workforce/{id}`, `o/workforce?view=coverage` |
| Purpose | Find colleagues by agreed skills; keep work facts |
| Access | `organizations.workforce.read`; line manager for direct reports; changes `organizations.workforce.manage` |
| From / to | [rail] People / ORG-S14, ORG-S22 |
| Layout | LT-LIST with record panel; coverage as LT-DASH |
| Components | CMP-12, CMP-56, CMP-36, CMP-54 with table |
| Data | ORG-E12 |
| Actions | ORG-P58, ORG-P59 |
| States | No match: "No shared skills match. Some colleagues have not shared skills." A record without sharing: "Skills: Not shared", the same for every cause |
| Features | ORG-F09 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ORG-S19.position | Position | Text | Yes | Current | 1–120 | Enter the position | — |
| ORG-S19.unit_id | Unit | Unit select | Yes | Current | Own scope | Choose a unit | — |
| ORG-S19.manager | Manager (optional) | Member picker | No | Current | Not self, no loop | {name} already reports to this person | — |
| ORG-S19.kind | Kind | Select | Yes | Employee | Listed | Choose a kind | — |
| ORG-S19.starts_on | Start date | Date | Yes | From the offer | — | Enter the start date | — |
| ORG-S19.ends_on | End date (optional) | Date | No | Empty | After start | The end must be after the start | — |

### ORG-S20 Share my skills

| Aspect | Specification |
| --- | --- |
| Route | `/settings/privacy?section=employer-skills` |
| Purpose | Decide which skills an employer sees |
| Access | The employee |
| From / to | PLT-S01 one invitation, IDN-S14 / [stay] saved on this screen; [return] IDN-S14 |
| Layout | LT-SETTINGS |
| Components | PAT-15, skill list with CMP-36 and a checkbox each, "Share none", preview of the employer's view (PAT-28) |
| Data | ORG-E12 sharing, IDN-E10 |
| Actions | ORG-P60 |
| States | First: "{name} cannot see your skills. You can share all, some or none. If you share none, it shows 'Not shared', the same as for anyone who has not answered." After withdrawal: "Removed from search by {time}." |
| Features | ORG-F09 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ORG-S20.person_skill_ids | Skills to share | Checkboxes | No | None ticked | Own skills | — | Never pre-ticked |

### ORG-S21 Internal opportunities

| Aspect | Specification |
| --- | --- |
| Route | `o/mobility`, `o/mobility/{id}` |
| Purpose | Find and ask for internal work in confidence |
| Access | Active workforce record |
| From / to | [rail] People, PLT-S01 notification with a neutral text / [stay] the own interests tab of this screen; ORG-S22 for people who manage mobility |
| Layout | LT-LIST; opportunity as LT-DETAIL |
| Components | CMP-38 "Only you see this", reviewer names, CMP-17 interest form, CMP-41 for own interests |
| Data | ORG-E13, ORG-E15 |
| Actions | ORG-P61, ORG-P65, ORG-P66 |
| States | Before sending: "Asha and Ravi will read this. Your manager will not be told unless you allow it." Manager is reviewer: warning with "Send anyway" and "Ask HR for another reviewer". Selected: "May we tell your manager now?" with Yes and Not yet. Empty: "No internal opportunities are open." Accepted: "You start on {date}." with "Withdraw" until that day. |
| Features | ORG-F10 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ORG-S21.note | Note (optional) | Text area | No | Empty | 0–1000 | Use at most 1,000 characters | — |
| ORG-S21.included_skill_ids | Skills to show the reviewers | Checkboxes | No | None ticked | Up to 15 | Choose at most 15 | — |

### ORG-S22 Manage mobility and succession

| Aspect | Specification |
| --- | --- |
| Route | `o/mobility/manage`, `o/mobility/manage/{id}`, `o/mobility/succession/{id}` |
| Purpose | Publish internal work, review interest, plan key roles |
| Access | `organizations.internal_opportunity.manage`; interest: named reviewers; succession: `organizations.succession.manage`, named, PAT-16 |
| From / to | ORG-S21 / JOB-S13, SKL-S06 |
| Layout | LT-LIST and LT-FORM; succession as LT-DETAIL |
| Components | CMP-12, reviewer picker, interest list, readiness groups, access list "Who can see this plan", CMP-23 confidentiality note |
| Data | ORG-E13, ORG-E15, ORG-E16 |
| Actions | ORG-P62, ORG-P63, ORG-P64, ORG-P67, ORG-P68, ORG-P69 |
| States | Manager without reviewer right: "Reviewers read interest. Counts appear from 10 people." Not released: "{name} has not allowed us to tell their manager yet." Accepted: "Withdraw the move" until the start date, with a reason; the role opens again. |
| Features | ORG-F10 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ORG-S22.kind | Kind | Radio | Yes | Role | Listed | Choose a kind | — |
| ORG-S22.title | Title | Text | Yes | Empty | 5–120 | Enter a title of at least 5 characters | — |
| ORG-S22.description | What will the person do? | Rich text | Yes | Empty | 50–5,000 | Write at least 50 characters | — |
| ORG-S22.skill_needs | Skills | Skill picker, needed or helpful | Yes | Empty | 1–15 | Add at least one skill | — |
| ORG-S22.time_share | Share of working time | Percent | Yes | 100 | 5–100 | Enter 5 to 100 | — |
| ORG-S22.starts_on | Starts (optional) | Date | No | Empty | Future | Choose a date after today | — |
| ORG-S22.ends_on | Ends | Date | Except role | Empty | After start | Enter an end date | — |
| ORG-S22.audience | Open to | Radio: everyone, chosen units | Yes | Everyone | — | Choose who can see it | — |
| ORG-S22.reviewer_ids | Who reads the interest? | Member picker | Yes | Author | 1–5 | Choose 1 to 5 people | Employees see the names |
| ORG-S22.public_from | Publish outside from (optional) | Date | No | Empty | Within 30 days | Choose a date within 30 days | Role only |
| ORG-S22.role_title | Key role | Text | Succession | Empty | 2–120 | Name the role | — |
| ORG-S22.readiness | Ready | Radio | Per entry | None | Listed | Choose one | — |
| ORG-S22.entry_reason | Job-related reason | Text area | Per entry | Empty | 10–500 | Give a reason that is about the work | The person may read it on request |

### ORG-S23 Insights

| Aspect | Specification |
| --- | --- |
| Route | `o/reports?topic={topic}` |
| Purpose | See use and outcomes by group |
| Access | `organizations.analytics.read` in scope |
| From / to | [rail] Reports / REC-S18 for hiring, ORG-S17 for training, CAM-S21 for placement, LRN-S32 for courses |
| Layout | LT-DASH: topic tabs, filter bar, metric blocks |
| Components | CMP-54 with "Show as table", CMP-21 definition, export and schedule in CMP-17 |
| Data | Metric results (PLT-E12) over ORG-E03, ORG-E11, ORG-E12 |
| Actions | ORG-P70, ORG-P71 |
| States | Suppressed: "Too few people to show". Empty: "Figures appear after the first 30 days of use." |
| Features | ORG-F11 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ORG-S23.period | Period | Date range | Yes | Last 90 days | Up to 36 months | Choose at most 36 months | — |
| ORG-S23.cut | Split by | Select, up to 2 | No | Unit | Listed cuts | Choose at most two | No protected characteristics |
| ORG-S23.value_per_outcome | Your own value per outcome (optional) | Money | No | Empty | 0 or more | Enter an amount | Shown as "Your figure" |
| ORG-S23.schedule | Send monthly | Checkbox | No | Unticked | — | — | To people with the same right |

## PAY screens

```mermaid
flowchart TD
  S01["PAY-S01 Plans"] --> S02["PAY-S02 Checkout"]
  C["Course, booking, ticket, promotion"] --> S02
  S02 --> S03["PAY-S03 Payment result"]
  S03 --> S04["PAY-S04 Orders and documents"]
  S04 --> S05["PAY-S05 Ask for a refund"]
  S01 --> S06["PAY-S06 My plan"]
  S06 --> S02
  S07["PAY-S07 Organization billing"] --> S08["PAY-S08 Buy on account and invoices"]
  S07 --> S09["PAY-S09 Billing and tax details"]
  S07 --> S02
  S10["PAY-S10 Start selling"] --> S11["PAY-S11 Earnings and payouts"]
  S11 --> S12["PAY-S12 Codes"]
  K["Contract"] --> S13["PAY-S13 Protected payment"]
  S13 --> S02
  subgraph Staff
    S14["PAY-S14 Catalogue"]
    S15["PAY-S15 Discounts and grants"]
    S16["PAY-S16 Refunds and disputes"]
    S17["PAY-S17 Sellers and payouts"]
    S18["PAY-S18 Books and month end"]
    S19["PAY-S19 Tax and documents"]
    S20["PAY-S20 Unmatched transfers"]
    S18 --> S20
  end
  S05 -.-> S16
  S11 -.-> S17
```

### PAY-S01 Plans

| Aspect | Specification |
| --- | --- |
| Route | `/pricing`, `/pricing?for=employers` |
| Purpose | Compare plans honestly |
| Access | Everyone; people under 18 see free features only |
| From / to | [header] pricing, [any] limit messages / PAY-S02, PAY-S06, TRS-S09 contact form for quoted plans |
| Layout | LT-DETAIL: audience tabs, plan columns, full comparison table, questions |
| Components | CMP-20, CMP-24, CMP-26, month or year switch CMP-08, "What stays free" list, refund rule |
| Data | PAY-E01, PAY-E02 |
| Actions | PAY-P01, PAY-P22 |
| States | Not in the country: "Plans are not on sale in your country yet. Everything free works." The free plan is shown first and with the same weight |
| Small screen | One plan at a time with a "Compare" page |
| Accessibility extras | Table with row and column headers; "included" and "not included" as words |
| Analytics events | `plan_chosen`, `trial_started` |
| Features | PAY-F01, PAY-F04 |

### PAY-S02 Checkout

| Aspect | Specification |
| --- | --- |
| Route | `/checkout/{orderId}` |
| Purpose | See everything, then pay once |
| Access | The buyer, adult; organization buyer with `payments.order.create` |
| From / to | LRN-S04, MNT-S05, EVT-S03, JOB-S15, PAY-S01 / [external] the payment partner's form or page (INT-49), then PAY-S03; PAY-S09 |
| Layout | LT-FOCUS: what you buy; code; billing; payment |
| Components | CMP-49 with item, discount and who gives it, tax, total, renewal date, refund rule; PAT-17; partner form in a frame or on the partner's page |
| Data | PAY-E04, PAY-E05, PAY-E06 |
| Actions | PAY-P08, PAY-P09, PAY-P10, PAY-P12, PAY-P13, PAY-P14, PAY-P20; IDN-P65 for a guardian's list of teens |
| Validation | The pay button names the amount: "Pay INR 944.00" |
| States | Refused: "Your bank did not approve this payment. You have not been charged. Try again or choose another method." Expired: "This price was held for 30 minutes. See the current price." No countdown is shown before the last 5 minutes. Under 18: "A guardian can buy this from their own account" and no form |
| Accessibility extras | The partner frame has a title; the held time can be renewed once without losing entries; errors from the partner are repeated as text on our page |
| Analytics events | `checkout_opened`, `code_applied`, `payment_started` with product kind only |
| Features | PAY-F02, PAY-F03 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PAY-S02.quantity | Number | Number | For seats and tickets | 1 | 1–500 | Enter 1 to 500 | — |
| PAY-S02.beneficiary_account_id | Who is this for? | Select | When not for the buyer | Me | Teens with an active guardian link, or the organization's members and linked students | You can't buy for this person | A guardian picks the teen by name |
| PAY-S02.code | Code (optional) | Text | No | Empty | 4–24 | This code ended on {date} / This code is for another product / You have already used this code | Behind "I have a code" |
| PAY-S02.billing_name | Name on the receipt | Text | Yes | Account name | 2–200 | Enter a name | — |
| PAY-S02.billing_country | Country | Select | Yes | Account country | Country on sale | Choose a country | Sets tax |
| PAY-S02.billing_region | State | Select | Where tax needs it | Account region | Listed | Choose your state | — |
| PAY-S02.billing_address | Address | Address | Where the law asks | Tax profile | Lines and postal code | Enter your address | — |
| PAY-S02.tax_number | Business tax number (optional) | Text | No | Tax profile | Format by country | This number does not have the right form | — |
| PAY-S02.po_number | Purchase order number (optional) | Text | No | Current one | 0–40 | Use at most 40 characters | Organizations |
| PAY-S02.method | How do you want to pay? | Radio | Yes | None | Offered methods | Choose a method | On account only with approved credit |

### PAY-S03 Payment result

| Aspect | Specification |
| --- | --- |
| Route | `/checkout/{orderId}?result=1` |
| Purpose | Say truly whether it worked |
| Access | As PAY-S02 |
| From / to | [external] the payment partner's page / the bought item (for example LRN-S05, MNT-S07, EVT-S04, JOB-S14 or PAY-S06), PAY-S04 |
| Layout | LT-FOCUS |
| Components | CMP-29, CMP-41 (order, payment, access), CMP-01 to the bought item |
| Data | PAY-E04, PAY-E06 |
| Actions | PAY-P09; live updates |
| States | Paid: "Paid. Your course is open." Checking: "We are checking your payment with your bank. Don't pay again. We will tell you here and by email." Paid twice: "You were charged twice. The second payment is on its way back." |
| Accessibility extras | A change of state is announced |
| Features | PAY-F02 |

### PAY-S04 Orders and documents

| Aspect | Specification |
| --- | --- |
| Route | `/orders`, `/orders/{orderId}` |
| Purpose | Find purchases, receipts and refunds |
| Access | The buyer |
| From / to | [person menu] orders, [email] receipts / PAY-S05, the bought item |
| Layout | LT-LIST; order as LT-DETAIL |
| Components | CMP-25, CMP-32, CMP-41, document links, "Get help with this order", "Ask for a corrected document" (within 30 days) |
| Data | PAY-E04, PAY-E13, PAY-E15 |
| Actions | PAY-P11, PAY-P09, PAY-P60, PAY-P61, PAY-P12, PAY-P62 |
| States | Empty: "You have not bought anything." |
| Features | PAY-F02, PAY-F08, PAY-F09 |

### PAY-S05 Ask for a refund

| Aspect | Specification |
| --- | --- |
| Route | `/orders/{orderId}/refund` |
| Purpose | Know the answer before asking |
| Access | The buyer; organizations `payments.refund.request` |
| From / to | PAY-S04, course page / PAY-S04 |
| Layout | LT-FOCUS, one page |
| Components | Line picker, rule card "Bought 5 days ago, 10% opened: you get INR 944.00 back", CMP-08 |
| Data | PAY-E13, PAY-E05 |
| Actions | PAY-P53 |
| States | Rule not met: "You opened 45% of this course. The rule allows up to 30%. You can still ask, and a person will answer by {date}." Sent: "INR 944.00 is on its way. Banks usually need several days." Bank dispute open: "Your bank is already looking at this payment, so we cannot refund it here." |
| Features | PAY-F08 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PAY-S05.order_line | What do you want to return? | Radio | If several | Only line | Not refunded yet | Choose an item | — |
| PAY-S05.reason_code | Reason | Radio | Yes | None | Listed | Choose a reason | "Rather not say" is offered |
| PAY-S05.explanation | Tell us more | Text area | When the rule is not met | Empty | 10–1000 | Write at least 10 characters | Not shown to the seller |

### PAY-S06 My plan

| Aspect | Specification |
| --- | --- |
| Route | `/settings/plan` |
| Purpose | See, change or cancel the plan |
| Access | The person |
| From / to | [person menu] settings, PLT-S01 renewal notice / PAY-S01, PAY-S02 |
| Layout | LT-SETTINGS: plan and next charge; use against limits; change; cancel |
| Components | CMP-29 meters with numbers, CMP-49 change preview, CMP-17 cancel (two steps at most), keep-list for items above the limit |
| Data | PAY-E07, PAY-E08 |
| Actions | PAY-P21, PAY-P23, PAY-P24, PAY-P25, PAY-P26, PAY-P27, PAY-P28 |
| States | Trial: "Your trial ends on {date}. You then go back to Free. You will not be charged." Failed: "We could not renew your plan. It works until {date}. Pay now or change the method." Cancelled: "Cancelled. You keep {plan} until {date}." Cancel is visible on the page, not in a sub-menu |
| Analytics events | `plan_changed`, `plan_cancelled` with reason code |
| Features | PAY-F04 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PAY-S06.price_id | Plan and period | Radio | To change | Current | On sale | Choose a plan | — |
| PAY-S06.renewal | How to renew | Radio: automatic, send me a request | Yes | Send me a request after a trial; otherwise chosen at checkout | Offered in the country | Choose one | — |
| PAY-S06.keep_choice | What should stay active? | Checkboxes | After a downgrade | Most recently used | Up to the limit | Choose at most {n} | 14 days to decide |
| PAY-S06.cancel_reason | Why? (optional) | Radio | No | None | Listed | — | One question at most |

### PAY-S07 Organization billing

| Aspect | Specification |
| --- | --- |
| Route | `o/billing`, `o/billing?tab=seats`, `o/billing?tab=usage` |
| Purpose | Plan, seats and spend at a glance |
| Access | `payments.billing.read`; seats `payments.seat.assign`; plan `payments.subscription.manage` |
| From / to | [rail] Manage, [any] seat shortage / PAY-S02, PAY-S08, PAY-S09 |
| Layout | LT-DASH: open amount and next charge; seats; use; spend |
| Components | CMP-29, CMP-26 seat list, CMP-54, change and cancel as in PAY-S06 |
| Data | PAY-E07, PAY-E08, PAY-E19 |
| Actions | PAY-P21, PAY-P22, PAY-P23, PAY-P24, PAY-P25, PAY-P26, PAY-P27, PAY-P28, PAY-P29, PAY-P31, PAY-P32, PAY-P33, PAY-P36 |
| States | No seat: "All 10 seats are used. Free one or add seats." Overdue: "Invoice {number} was due on {date}. New purchases stop on {date}. Work in progress goes on." |
| Features | PAY-F04, PAY-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PAY-S07.quantity | Number of seats | Number | To change | Current | Seats in use to 50,000 | Free {n} seats first, or choose at least {used} | Preview before saving |
| PAY-S07.seat_people | Give seats to | Member picker | To give | Empty | 1–500, active members | Choose at least one member | — |

### PAY-S08 Buy on account and invoices

| Aspect | Specification |
| --- | --- |
| Route | `o/billing?tab=invoices`, `o/billing/orders/{orderId}` |
| Purpose | Approve purchases, ask for credit, find and pay invoices |
| Access | `payments.billing.read`; approval and credit `payments.billing.manage` with PAT-16 |
| From / to | PAY-S07, emails / PAY-S02 |
| Layout | LT-LIST; order as LT-DETAIL |
| Components | CMP-26 with due date, CMP-32, quote card with "Valid until {date}" and "Accept quote", approval box, credit card "Used {x} of {y}", transfer details with reference |
| Data | PAY-E04, PAY-E15, PAY-E19 |
| Actions | PAY-P11, PAY-P09, PAY-P10, PAY-P12, PAY-P34, PAY-P60, PAY-P61, PAY-P75 |
| States | Waiting: "{name} must approve this purchase." Own order: "Someone else has to approve what you ordered." Over limit: "This order is above your open credit of {amount}. Pay now or ask for a higher limit." Expired quote: "This quote ended on {date}. Ask for a new one." |
| Features | PAY-F05, PAY-F09 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PAY-S08.credit_limit | Limit you ask for | Money | To ask | Empty | Above 0 | Enter an amount | — |
| PAY-S08.terms_days | Days to pay | Select | To ask | 30 | 7–90 | Choose the days | — |
| PAY-S08.credit_note_text | Note (optional) | Text area | No | Empty | 0–500 | Use at most 500 characters | — |
| PAY-S08.refuse_reason | Reason for refusing | Text | To refuse | Empty | 5–300 | Give a short reason | The colleague sees it |

### PAY-S09 Billing and tax details

| Aspect | Specification |
| --- | --- |
| Route | `o/billing?tab=details`; for a person `/settings/plan?section=billing` |
| Purpose | Correct documents the first time |
| Access | The person, or `payments.billing.manage`; PAT-16 |
| From / to | PAY-S07, PAY-S02 / [return] PAY-S07 or PAY-S02, whichever opened it |
| Layout | LT-SETTINGS |
| Components | CMP-04, contact list, purchase order list, cost centre list |
| Data | PAY-E18, PAY-E19 |
| Actions | PAY-P30, PAY-P62 |
| States | Saved: "Used on documents from now on. Issued documents do not change." Correction: "A credit note and a new document are issued. No money moves." An organization adds a tax certificate to one invoice (PAY-P30). |
| Features | PAY-F05, PAY-F09 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PAY-S09.legal_name | Legal name | Text | Yes | Verified name | 2–200 | Enter the legal name | — |
| PAY-S09.address | Address | Address | Yes | Empty | Complete | Enter street, city, state and postal code | — |
| PAY-S09.tax_status | Tax status | Radio | Yes | Consumer | Listed | Choose one | — |
| PAY-S09.gstin | GSTIN | Text | If registered in India | Empty | 15 characters, check digit, same state | This GSTIN does not match the state you chose. Check both | Masked after saving |
| PAY-S09.pan | PAN | Text | Sellers in India | Empty | 10 characters | Enter the 10 characters as on the card | Masked |
| PAY-S09.contacts | Who gets invoices? | Name and email list | Yes | You | 1–10 | Add at least one contact | Organizations |
| PAY-S09.purchase_orders | Purchase orders (optional) | Number, limit, end | No | Empty | Number 1–40 | Enter the number | Organizations |
| PAY-S09.cost_centres | Cost centres (optional) | Code and name list | No | Empty | Up to 200 | Each code once | Organizations |
| PAY-S09.needs_approval_above | A second person approves above (optional) | Money | No | Empty | 0 or more | Enter an amount | Organizations |
| PAY-S09.correct_invoice_id | Document to correct (optional) | Select | No | None | Issued in the last 30 days (config) | This document can no longer be corrected | — |
| PAY-S09.tax_certificate | Tax certificate (optional) | File, invoice and amount | No | Empty | One invoice; up to the unpaid amount | Choose the invoice | Organizations |

### PAY-S10 Start selling

| Aspect | Specification |
| --- | --- |
| Route | `/teach/earnings/setup`, `/mentor/earnings/setup`, `/freelance/earnings/setup`, `o/earnings/setup` |
| Purpose | Become payable |
| Access | Adult seller, or `payments.seller_account.manage`; PAT-16 |
| From / to | [any] a paid offer, PAY-S11 / [external] the payment partner's onboarding page, PAY-S09, PAY-S11, CRD-S11 |
| Layout | LT-FORM, PAT-04: Terms and fee, Identity, Partner checks, Tax, Ready |
| Components | CMP-16, example calculation of one sale, CMP-41 |
| Data | PAY-E09, PAY-E10, PAY-E18 |
| Actions | PAY-P37, PAY-P38, PAY-P39, PAY-P62 |
| States | Waiting: "The payment partner is checking your details. You can prepare your course meanwhile." Missing: list from the partner in plain words with one link each |
| Analytics events | `seller_setup_step_done` with step |
| Features | PAY-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PAY-S10.country | Where are you paid? | Select | Yes | Account country | Served country | We cannot pay sellers in this country yet | Fixed after the first payout |
| PAY-S10.terms | I accept the seller terms | Checkbox | Yes | Unticked | Ticked | Accept the terms to go on | Fee shown beside it |
| PAY-S10.document_consent | TalentSphere may issue invoices in my name | Checkbox | Yes | Unticked | Ticked | We need this to sell your offers | Explanation link |

Bank details are entered on the partner's page only.

### PAY-S11 Earnings and payouts

| Aspect | Specification |
| --- | --- |
| Route | `/teach/earnings`, `/mentor/earnings`, `/freelance/earnings`, `o/earnings` |
| Purpose | Understand every amount and date |
| Access | The seller, or `payments.payout.read` |
| From / to | [rail] space menu Earnings / PAY-S10, PAY-S12 |
| Layout | LT-DASH: on hold, payable, on its way, next payout; then Sales and Payouts tabs |
| Components | CMP-26, line detail (price, code and who paid for it, fee, tax, withheld, yours), CMP-41 per payout |
| Data | PAY-E09, PAY-E05, PAY-E12 |
| Actions | PAY-P40, PAY-P41, PAY-P42, PAY-P39, PAY-P43 |
| States | Empty: "Your first sale appears here with the day on which it is paid out." Failed: "Your bank returned the payout because the account number is not valid. Your money is safe in your balance. Correct the account to be paid in the next run." Negative: "You owe INR 938.00 from a refund. It is taken from your next sales, never from your bank." Held, if the seller was told: the reason, the review date and "Contest". |
| Features | PAY-F06 |

### PAY-S12 Codes

| Aspect | Specification |
| --- | --- |
| Route | `/teach/earnings/codes`, `o/earnings/codes`; grants of a sponsor at `o/billing/grants` |
| Purpose | Offer controlled reductions, fund places |
| Access | The seller, or `payments.discount.manage` |
| From / to | PAY-S11, course page / PAY-S02 for a grant |
| Layout | LT-LIST; new in CMP-18 |
| Components | CMP-26 with uses, live example "Buyer pays 800, your fee is 160, you get 640"; grant rows with "Pause", "Resume", "End" and "Extend" |
| Data | PAY-E03 |
| Actions | PAY-P15, PAY-P16, PAY-P17, PAY-P19, PAY-P74 |
| States | Empty: "Make a code for a group, an event or a launch." |
| Features | PAY-F03 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PAY-S12.code | Code | Text | Yes | Suggested | 4–24 letters and digits | This code is already used | — |
| PAY-S12.kind | Kind | Radio | Yes | Percent | Percent, amount, free | Choose a kind | — |
| PAY-S12.value | Value | Percent or money | Unless free | Empty | 1–100 or up to the price | Enter 1 to 100 | — |
| PAY-S12.product_ids | For | Product picker | Yes | Empty | 1–100 own products | Choose at least one | — |
| PAY-S12.max_uses | How often in total | Number | Yes | 50 | 1–100,000 | Enter 1 or more | — |
| PAY-S12.max_per_person | How often per person | Number | Yes | 1 | 1–10 | Enter 1 to 10 | — |
| PAY-S12.starts_at | Starts | Date and time | Yes | Now | — | Choose a date | — |
| PAY-S12.ends_at | Ends | Date and time | Yes | In 30 days | At most 12 months | Choose an end within 12 months | — |
| PAY-S12.grant_places | Places to fund | Number, or money | For a grant | Empty | 1–100,000 | Enter the number of places | Sponsors |
| PAY-S12.grant_eligibility | Who can use them? | Batch, list or aid scheme | For a grant | Empty | At least one | Choose who can use them | Names shown only with their agreement |

### PAY-S13 Protected payment

| Aspect | Specification |
| --- | --- |
| Route | Panel on the contract page of FRL-F04 (`/freelance/contracts/{contractId}?tab=payment`; client: `/briefs/contracts/{contractId}?tab=payment` or `o/briefs/contracts/{contractId}?tab=payment`) |
| Purpose | Both sides see where the money is |
| Access | Parties of the contract |
| From / to | FRL-S10 / PAY-S02 |
| Layout | Panel in LT-DETAIL |
| Components | One row per milestone with CMP-41: Not secured, Secured, Release on its way, Released, Returned, Frozen; CMP-49 for the client: milestone, fee on top, tax |
| Data | PAY-E16 |
| Actions | PAY-P50, PAY-P51, PAY-P10 |
| States | Freelancer before payment: "Not secured yet. We advise you to wait before you start." Secured: "INR 50,000.00 is held by {partner} for this milestone." Frozen: "Held until the dispute is decided." Bank dispute won: "Held again for this milestone." Lost: "The bank returned this money to the client." |
| Accessibility extras | State in words, never by the lock picture alone |
| Features | PAY-F07 |

### PAY-S14 Catalogue

| Aspect | Specification |
| --- | --- |
| Route | staff `/finance/catalogue`, `/finance/catalogue/{productId}` |
| Purpose | Plan and approve products and prices |
| Access | `payments.product.manage`; approval `payments.price.publish` |
| From / to | TRS-S21 in its finance view / [stay] saved and approved products; PAY-S01 shows released prices |
| Layout | LT-LIST; product as LT-DETAIL with a time line of versions |
| Components | CMP-57, "Valid on {date}" switch, affected subscribers, approval box with the exact change |
| Data | PAY-E01, PAY-E02 |
| Actions | PAY-P02, PAY-P03, PAY-P04, PAY-P05, PAY-P06, PAY-P07 |
| States | Overlap: "This price overlaps with version 4 from 2027-04-01. Change the start date or replace that version." Own draft: "Someone else must approve this." |
| Features | PAY-F01 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PAY-S14.key | Key | Text | Yes | Empty | 3–60, a–z, 0–9, dot; unique | This key is used | Fixed when active |
| PAY-S14.kind | Kind | Select | Yes | None | Listed | Choose a kind | — |
| PAY-S14.name | Name, per language | Text | Yes | Empty | 2–120, English and Hindi | Enter both languages | — |
| PAY-S14.description | Description, per language | Text area | Yes | Empty | 20–1,000 | Write at least 20 characters | — |
| PAY-S14.grants | What it gives | Key and value list | Plans, credits | Empty | Known keys; never-sold keys refused | This right cannot be sold (PAY-B37) | — |
| PAY-S14.tax_category | Tax category | Select | Yes | None | Approved | Choose a category | — |
| PAY-S14.refund_rule | Refund rule | Select | Yes | Default of the kind | Listed | Choose a rule | — |
| PAY-S14.amount | Price before tax | Money | Yes | Empty | 0 or more | Enter an amount | — |
| PAY-S14.country_group | Countries | Select | Yes | India | Listed | Choose countries | — |
| PAY-S14.period | Period | Radio | Yes | Month | Once, month, year | Choose a period | — |
| PAY-S14.valid_from | Starts | Date and time | Yes | Empty | At least 1 hour ahead | Choose a later time | — |
| PAY-S14.change_reason | Reason | Text area | Yes | Empty | 10–500 | Explain the change | — |

### PAY-S15 Discounts and grants

| Aspect | Specification |
| --- | --- |
| Route | staff `/finance/discounts` |
| Purpose | Control reductions paid by the platform or a sponsor |
| Access | `payments.discount.manage` |
| From / to | TRS-S21 in its finance view / [stay] saved rules; PAY-S02 applies them at checkout |
| Layout | LT-LIST |
| Components | CMP-26 with funder, uses, cost so far; form with the fields of PAY-S12 plus "Paid by" and reason; "Pause", "Resume", "End" and "Extend" with a reason |
| Data | PAY-E03 |
| Actions | PAY-P18, PAY-P19, PAY-P73, PAY-P74 |
| States | Above the limit: "Waiting for a second person." Ended: "This has ended. Make a new one." |
| Features | PAY-F03 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PAY-S15.funder | Paid by | Radio: platform, sponsor | Yes | Platform | — | Choose who pays | — |
| PAY-S15.reason | Reason | Text area | Yes | Empty | 10–500 | Explain why | Audit |

### PAY-S16 Refunds and disputes

| Aspect | Specification |
| --- | --- |
| Route | staff `/finance/refunds`, `/finance/refunds?tab=disputes`, `/finance/orders/{orderId}` |
| Purpose | Decide exceptions, answer banks, carry out freelance decisions |
| Access | `payments.order.read`; `payments.refund.approve`; `payments.dispute.manage`; `payments.held_fund.release` |
| From / to | TRS-S21 in its finance view, TRS-S11 support ticket / PAY-S18 chain view |
| Layout | LT-LIST by deadline; case as LT-DETAIL |
| Components | Rule result with facts, money left on the line, CMP-41, evidence list with suggested items, split form for held funds |
| Data | PAY-E13, PAY-E14, PAY-E16, PAY-E04 |
| Actions | PAY-P52, PAY-P54, PAY-P55, PAY-P56, PAY-P57, PAY-P58, PAY-P59 |
| States | Empty: "No case is waiting." Own case: "Someone else must approve what you prepared." |
| Features | PAY-F07, PAY-F08 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PAY-S16.amount | Amount to return | Money | Yes | What is left | Above 0, up to what is left | At most {amount} is left | — |
| PAY-S16.access_ends | Access ends | Checkbox | — | Ticked | — | — | — |
| PAY-S16.decision | Decision | Radio | Yes | None | Listed | Choose a decision | — |
| PAY-S16.reason | Reason | Text area | Yes | Empty | 10–500 | Explain the decision | The buyer sees it on a refusal |
| PAY-S16.evidence | Evidence | File or text list | To answer a bank | Suggested | 1–20 | Add at least one item | — |
| PAY-S16.to_seller | To the freelancer | Money | Split | From the decision | Sum equals the held amount | The parts must add up to {amount} | — |
| PAY-S16.to_client | To the client | Money | Split | From the decision | Sum equals the held amount | The parts must add up to {amount} | — |

### PAY-S17 Sellers and payouts

| Aspect | Specification |
| --- | --- |
| Route | staff `/finance/payouts`, `/finance/payouts?tab=sellers`, `/finance/payouts?tab=commission` |
| Purpose | Run payouts, review sellers, set commission |
| Access | `payments.payout.read`, `payments.payout.hold`, `payments.payout.release`, `payments.seller_account.review`, `payments.commission.manage`; write off `payments.ledger.adjust` |
| From / to | TRS-S21 in its finance view / [stay] the seller record tab of this screen; PAY-S11 shows the seller their payouts |
| Layout | LT-LIST with tabs Runs, Sellers, Commission |
| Components | CMP-26, failure groups, negative balances by age, overdue invoices, written-off debts, "Write off" with reason, evidence and second person, CMP-57 for rates |
| Data | PAY-E09, PAY-E10, PAY-E12 |
| Actions | PAY-P44, PAY-P45, PAY-P46, PAY-P47, PAY-P48, PAY-P49, PAY-P66 |
| States | Hold without telling: "The seller will not be told. State why in the reason." Each hold shows its age, review date and ground; day 60 without a ground shows the release task. |
| Features | PAY-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PAY-S17.reason | Reason | Text area | Hold, release, rate, write off | Empty | 10–500 | Explain why | — |
| PAY-S17.tell_seller | Tell the seller | Checkbox | — | Ticked | — | — | — |
| PAY-S17.review_on | Review date | Date | Hold | In 30 days | At most 30 days ahead; one renewal | Choose a date within 30 days | — |
| PAY-S17.release_ground | Ground to hold beyond 60 days | Select: legal order, partner block, open dispute | No | None | Listed | Name the ground or release | — |
| PAY-S17.evidence | Evidence | Files | Write off | Empty | 1–10 files | Add the evidence | A second person confirms |
| PAY-S17.sale_kind | Kind of sale | Select | Rate | None | Listed | Choose a kind | One rate per kind |
| PAY-S17.rate | Rate | Percent | Rate | Current | 0–50, two decimals | Enter 0 to 50 | — |
| PAY-S17.charged_to | Paid by | Radio: seller, buyer on top | Rate | By kind | Milestone: buyer | Choose who pays | — |
| PAY-S17.valid_from | Starts | Date | Rate | In 31 days | At least 30 days ahead | Sellers need 30 days of notice | — |

### PAY-S18 Books and month end

| Aspect | Specification |
| --- | --- |
| Route | staff `/finance/reconciliation`, `/finance/ledger`, `/finance/periods/{periodId}` |
| Purpose | Find differences, correct by reversal, close the month |
| Access | `payments.ledger.read`; actions by `payments.reconciliation.run`, `payments.ledger.adjust`, `payments.period.close`, `payments.ledger.export` |
| From / to | TRS-S21 in its finance view, PAY-S16, PAY-S19 / [stay] the chain view of one payment on this screen; PAY-S20 |
| Layout | LT-DASH for the day; LT-LIST for exceptions and entries; period as checklist |
| Components | Three-column totals (ledger, partner, bank), exception table with age and owner, chain view, CMP-26 |
| Data | PAY-E11, PAY-E17, PAY-E20, PAY-E21 |
| Actions | PAY-P65, PAY-P66, PAY-P67, PAY-P68, PAY-P69, PAY-P70, PAY-P71 |
| Validation | Reversal shows both entries side by side before sending. Totals update while typing; "Send" needs equal sides |
| States | All matched: "2027-02-01: ledger, partner and bank agree." Close refused: "This month cannot be closed: 2 exceptions are open and 1 seller balance does not match its lines", with links |
| Accessibility extras | Amounts are right-aligned and read with currency and side |
| Features | PAY-F10 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PAY-S18.owner | Owner | Staff select | Exception | You | Holds the permission | Choose a person | — |
| PAY-S18.resolution | How was it solved? | Radio | To resolve | None | Listed | Choose one | — |
| PAY-S18.note | Note | Text area | To resolve | Empty | 10–1000 | Explain what happened | — |
| PAY-S18.postings | Postings | Account, side, amount | Correction | Copy of the original | 2–50, equal per currency | Debit and credit differ by {amount} | — |
| PAY-S18.entry_reason | Reason | Text area | Reversal, correction, close | Empty | 10–500 | Explain why | Audit |

### PAY-S19 Tax and documents

| Aspect | Specification |
| --- | --- |
| Route | staff `/finance/documents`, `/finance/documents?tab=rules`, `/finance/documents?tab=credit` |
| Purpose | Keep tax rules, registers, number series and credit terms |
| Access | `payments.tax_rule.manage`; registers `payments.ledger.export`; credit `payments.credit.decide` |
| From / to | TRS-S21 in its finance view / PAY-S18 |
| Layout | LT-LIST with tabs Documents, Rules, Registers, Credit requests |
| Components | Rule time line, test calculation "Price 1,000, seller in {state}, buyer in {state}", number gap check, certificates beside their invoices, credit decision box with payment history |
| Data | PAY-E15, PAY-E18, PAY-E19 |
| Actions | PAY-P35, PAY-P63, PAY-P64 |
| States | Rule without a note: "Add who confirmed this rate and when." Gap check: "Series 2026-27 is complete: 1 to 1,204" |
| Features | PAY-F05, PAY-F09 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PAY-S19.country | Country and state | Select | Yes | India | Listed | Choose a country | — |
| PAY-S19.category | Tax category | Select | Yes | None | Listed | Choose a category | — |
| PAY-S19.party_status | Supplier and buyer status | Two selects | Yes | None | Listed | Choose both | — |
| PAY-S19.components | Components and rates | List | Yes | Empty | 0–100% each | Enter 0 to 100 | — |
| PAY-S19.valid_from | Valid from | Date | Yes | Empty | No gap or overlap | This leaves a gap from {date} | — |
| PAY-S19.adviser_note | Confirmed by the tax adviser | Text area | Yes | Empty | 10–1000 | Add who confirmed this rate and when | — |
| PAY-S19.credit_limit | Credit limit | Money | Credit | Requested | Above 0 | Enter an amount | — |
| PAY-S19.credit_reason | Reason for the decision | Text area | Credit | Empty | 10–500 | Explain the decision | The organization sees it |

### PAY-S20 Unmatched transfers

| Aspect | Specification |
| --- | --- |
| Route | staff `/finance/transfers` |
| Purpose | Decide money that matches no invoice, in time |
| Access | `payments.reconciliation.run`; decisions `payments.ledger.adjust` with a second person |
| From / to | TRS-S21 in its finance view, PAY-S18 / PAY-S18 chain view |
| Layout | LT-LIST, decision panel |
| Components | CMP-26 with amount, payer, reference, due date; suggested invoices; "Allocate", "Return", "Keep as customer credit"; approval row for the second person |
| Data | PAY-E22, PAY-E15, PAY-E19 |
| Actions | PAY-P76, PAY-P77 |
| States | Empty: "No transfers to decide." Waiting: "Waiting for a second person." Overdue rows are marked by text |
| Features | PAY-F09 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PAY-S20.decision | What happens to the money? | Radio | Yes | None | Allocate, return, credit | Choose one | Credit needs a known customer |
| PAY-S20.allocations | Invoices and amounts | List | To allocate | Suggested | Not above the unmatched sum | The amounts are higher than the transfer | — |
| PAY-S20.reason | Reason | Text area | Yes | Empty | 10–500 | Explain why | Audit |
