# Data: projects, career development and mentorship

Entities of PRJ, CAR and MNT. Conventions, inherited attributes, type names and codes are in the [data dictionary](../../02-architecture/DATA_DICTIONARY.md). Behaviour is in the [feature file](SPEC.md). Values marked (config) are starting assumptions.

## PRJ — Projects and portfolio

```mermaid
erDiagram
  PROJECT ||--o{ CONTRIBUTION : has
  PROJECT ||--o{ PROJECT_ASSET : shows
  PROJECT ||--o{ SOURCE_LINK : cites
  PROJECT ||--o{ PROJECT_MILESTONE : plans
  PROJECT ||--o{ PROJECT_FEEDBACK : receives
  PROJECT ||--o{ PROJECT_OPPORTUNITY : "looks for people in"
  PROJECT_OPPORTUNITY ||--o{ OPPORTUNITY_INTEREST : receives
  CONTRIBUTION ||--o{ PROJECT_MILESTONE : "is responsible for"
  PORTFOLIO }o--o{ PROJECT : arranges
  PORTFOLIO ||--o{ PORTFOLIO_LINK : "is shared by"
```

### PRJ-E01 Project

One described piece of work of any kind.

| Attribute | Type | Rule |
| --- | --- | --- |
| owner_account_id | ref(IDN-E01) | One owner |
| kind | enum(software,design,writing_media,research,business_operations,care_education,craft_trade,event_community,other) | |
| title | text(120) | 5 or more to publish |
| slug | text(80) | From the title; not unique, the ID decides |
| summary | text(500) | 40 or more to publish |
| situation?, contribution?, outcome? | richtext(3000) | `contribution` 40 or more to publish |
| outcome_figures | json | Up to 5 of `{label, value, source}` |
| role_title? | text(120) | Needed to publish |
| start_month? | date | First day of month; needed to publish |
| end_month? | date | Empty means ongoing |
| organization_id? | ref(ORG-E01) | Shown only when `open`; otherwise P3 |
| organization_text? | text(120) | Free name; same rule |
| organization_description? | text(120) | Shown when `limited` or `confidential` |
| skills | ref(SKL-E01)[] | Up to 15; child table |
| confidentiality? | enum(open,limited,confidential) | Needed to publish |
| ai_use? | enum(none,assisted,substantial,not_stated) | Needed to publish |
| ai_use_note? | text(500) | 20 or more for `assisted` and `substantial` |
| visibility | enum(only_me,link,signed_in,public) | Default `only_me`; only `only_me` for an owner under 18 (PRJ-B18) |
| team_enabled | bool | Default false; from R3 |
| team_ended_at? | timestamptz | Set when teamwork ends |
| conversation_id? | ref(MSG-E01) | Team conversation |
| pending_owner_account_id? | ref(IDN-E01) | Handover offered |
| origin_type?, origin_id? | enum(guided_project,contract,competition_entry), uuid | Set for drafts from events |
| rights_confirmed_at?, rights_text_version? | timestamptz, text(20) | Set at each publish |
| status | enum(draft,published,archived,restricted,deleted) | Default `draft` |
| published_at?, deleted_at? | timestamptz | |

| Aspect | Value |
| --- | --- |
| Unique | (origin_type, origin_id, owner_account_id) |
| Relationships | Parent of PRJ-E02, PRJ-E03, PRJ-E04, PRJ-E06, PRJ-E07, PRJ-E08 |
| Indexes | (owner_account_id, status, updated_at) |
| Life cycle | draft → published; published ↔ archived; published ↔ restricted; any except restricted → deleted; deleted → archived within 30 days, by the owner or a member who takes it over |
| Privacy class | P0 when published publicly, else P2; hidden organization fields P3 |
| Retention | RT-ACC; deleted projects 30 days |
| On erasure | DEL-ERASE; with accepted members, ownership is offered first for 30 days, on deletion by the owner too. Confirmed contribution records of others stay (PRJ-F05) |
| Audit | Publish, restrict, delete, ownership change |

### PRJ-E02 Contribution

What one person did in a project, and who stands behind it. Also the team membership.

| Attribute | Type | Rule |
| --- | --- | --- |
| project_id | fk(PRJ-E01) | |
| person_account_id | ref(IDN-E01) | Whom the statement is about |
| role_title | text(120) | |
| statement? | text(1000) | 30 or more before a request |
| start_month?, end_month? | date | Inside the project's months |
| skills | ref(SKL-E01)[] | Up to 5 |
| access | enum(view,edit,manage) | Default `view`; the owner has all rights |
| project_removed_at? | timestamptz | A confirmed record stays with statement, role, dates, skills and confirmer, shown as "Project no longer available" with nothing else of the project |
| status | enum(proposed,accepted,refused,requested,change_suggested,confirmed,declined,disputed,withdrawn) | |
| confirmer_account_id? | ref(IDN-E01) | Not the person |
| confirmer_invite_email? | text(254) | P2, removed on answer or after 30 days |
| confirmer_relation? | enum(lead,teammate,client,supervisor,instructor,other) | Needed for a request |
| confirmer_basis? | text(300) | How the confirmer knows |
| confirmed_text_hash?, confirmed_at? | text(64), timestamptz | Exact text is in the history |
| is_mutual | bool | Computed at confirmation |
| suggested_text?, decision_reason? | text(1000), text(500) | Read by the person and confirmer only |
| requested_at?, dispute_opened_at? | timestamptz | |
| dispute_by_account_id?, dispute_reason? | ref(IDN-E01), text(500) | P3 |
| case_id? | ref(TRS-E02) | Staff review |
| team_left_at? | timestamptz | Set by `leave` or `remove_member`; team access ends then and the statement is kept. `cancel_invite` sets a proposed row to `withdrawn` |
| hidden_by_owner_at? | timestamptz | Not shown on the project page; the person still sees it |

| Aspect | Value |
| --- | --- |
| Unique | (project_id, person_account_id) where status is not `refused` or `withdrawn` |
| Relationships | Status and text history in a child table |
| Indexes | (confirmer_account_id, status), (person_account_id, status) |
| Life cycle | See the diagram in the feature file; `requested` returns to `accepted` after 30 days |
| Privacy class | P2; dispute and decline reasons P3 |
| Retention | RT-ACC; refused rows 30 days |
| On erasure | Person: DEL-ERASE. Confirmer: DEL-ANON, evidence falls to E1 at most |
| Audit | Confirm, withdraw, dispute, settle |

### PRJ-E03 ProjectAsset

A file, image or video on a project.

| Attribute | Type | Rule |
| --- | --- | --- |
| project_id | fk(PRJ-E01) | |
| file_id | ref(PLT-E07) | Usable after a clean scan |
| kind | enum(image,video,document,audio) | |
| caption? | text(300) | |
| alt_text? | text(500) | Needed for images unless decorative |
| is_decorative | bool | Default false |
| position | int | From 1 |

| Aspect | Value |
| --- | --- |
| Unique | (project_id, position), checked at commit |
| Relationships | Belongs to PRJ-E01; 20 at most, one video (config) |
| Indexes | Foreign keys |
| Life cycle | None; follows the project |
| Privacy class | As the project |
| Retention | With the project |
| On erasure | DEL-ERASE, file included |
| Audit | None |

### PRJ-E04 SourceLink

A repository or live site with checked signals.

| Attribute | Type | Rule |
| --- | --- | --- |
| project_id | fk(PRJ-E01) | |
| kind | enum(repository,deployment,other) | |
| url | text(2048) | `https` |
| host | text(253) | |
| connected_account_id? | ref(PLT-E13) | Of the person who added it |
| added_by_account_id | ref(IDN-E01) | |
| is_private_source | bool | Name hidden by default when true |
| signals | json | `relation, first_commit_month, last_commit_month, commit_band, is_fork, licence, languages, reachable, control_shown` |
| visible_signals | text(40)[] | Chosen by the owner |
| control_token? | text(64) | For DNS or file proof |
| status | enum(pending,checked,unreachable,disconnected) | |
| last_checked_at?, failed_checks | timestamptz, int | 3 on different days give `unreachable` |

| Aspect | Value |
| --- | --- |
| Unique | (project_id, url) |
| Relationships | 10 for each project |
| Indexes | (status, last_checked_at) |
| Life cycle | pending → checked or unreachable; checked ↔ unreachable; checked → disconnected → pending |
| Privacy class | P2; shown part P0 |
| Retention | With the project; signals removed 24 hours after disconnection |
| On erasure | DEL-ERASE |
| Audit | Connect, disconnect |

### PRJ-E05 Portfolio

An arranged page of selected work.

| Attribute | Type | Rule |
| --- | --- | --- |
| owner_account_id | ref(IDN-E01) | 3 for each person (config) |
| name | text(80) | |
| page_name | text(40) | `[a-z0-9-]`, 3 or more |
| previous_page_names | json | With end of redirect, 90 days (config) |
| theme | enum(plain,grid,story,studio) | |
| accent_colour | text(7) | Contrast 4.5:1 with its text |
| sections | json | Up to 20 of `{id, type, heading, body, project_ids, position}`; type is intro, projects, text, gallery, credentials or contact |
| allow_indexing | bool | Default false |
| custom_domain?, domain_status? | text(253), enum(pending,active,failing,removed) | From R5 |
| domain_checked_at? | timestamptz | Weekly |
| status | enum(draft,published,restricted) | |

| Aspect | Value |
| --- | --- |
| Unique | (owner_account_id, page_name); custom_domain |
| Relationships | Project placements in a child table, 50 at most; daily counts in a child table `(project_id?, link_id?, day, views)` |
| Indexes | custom_domain |
| Life cycle | draft ↔ published; published ↔ restricted |
| Privacy class | P0 when published, else P2 |
| Retention | RT-ACC; counts 90 days; viewer hash for repeat views 24 hours |
| On erasure | DEL-ERASE |
| Audit | Publish, domain change |

### PRJ-E06 ProjectMilestone

A shared step with one responsible person.

| Attribute | Type | Rule |
| --- | --- | --- |
| project_id | fk(PRJ-E01) | 50 at most |
| title | text(120) | 3 or more |
| outcome? | text(500) | What is there when it is done |
| responsible_contribution_id? | fk(PRJ-E02) | Accepted member |
| due_on? | date | Within 2 years |
| result_url? | text(2048) | |
| position | int | |
| status | enum(planned,in_progress,done,dropped) | |
| status_changed_by?, status_changed_at? | ref(IDN-E01), timestamptz | History in a child table |

| Aspect | Value |
| --- | --- |
| Unique | None |
| Relationships | Belongs to PRJ-E01 |
| Indexes | (project_id, status, position), (due_on) where open |
| Life cycle | planned → in_progress → done; done → in_progress; planned or in_progress → dropped |
| Privacy class | P2 |
| Retention | With the project |
| On erasure | DEL-ANON for the responsible person |
| Audit | None |

### PRJ-E07 ProjectFeedback

One request to one reviewer and the answer.

| Attribute | Type | Rule |
| --- | --- | --- |
| project_id | fk(PRJ-E01) | |
| project_version | int | Version read by the reviewer |
| reviewer_account_id | ref(IDN-E01) | |
| booking_id? | ref(MNT-E03) | When a mentor answers in a booking |
| questions | text(200)[] | 1 to 3 |
| works_well?, i_question?, next_step? | text(1500) | All 20 or more to send |
| answers? | json | One for each question |
| relation? | text(120) | Stated by the reviewer |
| helpful? | bool | Set by the owner |
| owner_agrees_public, reviewer_agrees_public | bool | Default false; both needed |
| expires_at | timestamptz | 21 days (config) |
| status | enum(requested,given,declined,expired,cancelled,retracted,restricted) | |

| Aspect | Value |
| --- | --- |
| Unique | (project_id, reviewer_account_id) where `requested` |
| Relationships | Belongs to PRJ-E01 |
| Indexes | (reviewer_account_id, status) |
| Life cycle | requested → given, declined, expired or cancelled; given → retracted; given ↔ restricted |
| Privacy class | P2 |
| Retention | With the project; unanswered 90 days |
| On erasure | Owner: DEL-ERASE. Reviewer: DEL-ANON |
| Audit | None |

### PRJ-E08 ProjectOpportunity

A call for people to join defined, unpaid work.

| Attribute | Type | Rule |
| --- | --- | --- |
| type | enum(collaborator,open_source_issue,volunteer) | |
| project_id? | fk(PRJ-E01) | Needed for `collaborator` |
| poster_account_id | ref(IDN-E01) | 18 or older |
| org_id? | ref(ORG-E01) | Verified non-profit or institution |
| title | text(120) | |
| task | richtext(3000) | 50 or more |
| benefit | text(500) | What the person gets from it |
| skills | ref(SKL-E01)[] | 1 to 10 |
| hours_per_week | int | 1 to 20 (config) |
| starts_on?, ends_on | date | Within 6 months |
| place_mode | enum(remote,on_site,mixed) | |
| place_text? | text(120) | Needed unless remote |
| language | lang | |
| external_url?, licence? | text(2048), text(60) | Needed for open source |
| seats, seats_filled | int | 1 to 10 |
| status | enum(draft,open,paused,filled,closed,restricted) | |
| close_reason? | enum(by_poster,ended,source_closed) | |

| Aspect | Value |
| --- | --- |
| Unique | external_url where `open` |
| Relationships | Parent of PRJ-E10 |
| Indexes | (status, ends_on), skills |
| Life cycle | draft → open; open ↔ paused; open ↔ filled; open or paused → closed; open ↔ restricted |
| Privacy class | P0 when open |
| Retention | 12 months after closing |
| On erasure | DEL-ERASE; organization posts DEL-OWNER |
| Audit | Publish, restrict |

### PRJ-E09 PortfolioLink

A private, expiring address for one portfolio. Added to the register because it has its own expiry and withdrawal.

| Attribute | Type | Rule |
| --- | --- | --- |
| portfolio_id | fk(PRJ-E05) | |
| label | text(80) | Seen by the owner only |
| token_hash | text(64) | The token itself is shown once |
| passcode_hash? | text(255) | P4 |
| include_private_project_ids | fk(PRJ-E01)[] | Ticked by the owner |
| expires_at | timestamptz | Default 30, at most 180 days (config) |
| revoked_at?, locked_until? | timestamptz | |
| failed_passcodes | int | 10 lock for 15 minutes (config) |

| Aspect | Value |
| --- | --- |
| Unique | token_hash |
| Relationships | Belongs to PRJ-E05 |
| Indexes | (portfolio_id, expires_at) |
| Life cycle | Active until expiry or withdrawal; both final |
| Privacy class | P2; hashes P4 |
| Retention | 30 days after the end |
| On erasure | DEL-ERASE |
| Audit | None |

### PRJ-E10 OpportunityInterest

One person's answer to an opportunity. Added to the register because it has its own states and parties.

| Attribute | Type | Rule |
| --- | --- | --- |
| opportunity_id | fk(PRJ-E08) | |
| account_id | ref(IDN-E01) | |
| message | text(1000) | 20 or more |
| project_ids | fk(PRJ-E01)[] | Up to 5, readable by the poster |
| status | enum(sent,accepted,declined,withdrawn) | |
| decided_by?, decided_at? | ref(IDN-E01), timestamptz | |
| contribution_id? | fk(PRJ-E02) | Created on acceptance |
| decision_note? | text(500) | Read by the applicant |

| Aspect | Value |
| --- | --- |
| Unique | (opportunity_id, account_id) where not `withdrawn` |
| Relationships | Belongs to PRJ-E08 |
| Indexes | (account_id, status) |
| Life cycle | sent → accepted, declined or withdrawn; accepted → withdrawn |
| Privacy class | P2 |
| Retention | 12 months after closing |
| On erasure | DEL-ERASE |
| Audit | None |

## CAR — Career development

```mermaid
erDiagram
  CAREER_GOAL ||--o| CAREER_PLAN : has
  CAREER_PLAN ||--o{ PLAN_ITEM : holds
  CAREER_GOAL ||--o{ GAP_SNAPSHOT : "is compared in"
  CAREER_GOAL ||--o{ OUTCOME_CHECK_IN : "is followed by"
  CAREER_GOAL ||--o{ INTERVIEW_PREPARATION : "may lead to"
  CAREER_PATH }o--o{ CAREER_GOAL : "is saved in"
  ACCOUNT ||--o{ CAREER_GOAL : sets
  ACCOUNT ||--o{ OFFER_COMPARISON : keeps
  ACCOUNT ||--o{ ASSISTANT_CONVERSATION : keeps
```

### CAR-E01 CareerGoal

A direction, including "exploring".

| Attribute | Type | Rule |
| --- | --- | --- |
| account_id | ref(IDN-E01) | |
| kind | enum(role,job,explore) | |
| role_profile_id? | ref(SKL-E03) | Needed for `role` |
| typed_role? | text(120) | When the role was not found |
| job_posting_id?, requirement_copy?, copied_at? | ref(JOB-E01), json, timestamptz | Needed for `job`; labelled copy |
| interests | text(80)[] | Up to 5, for `explore` |
| saved_path_ids | fk(CAR-E05)[] | |
| trials | json | Three trials for `explore` |
| reason? | text(500) | P3 |
| limits? | text(500) | P3, never leaves CAR |
| target_month? | date | Up to 10 years ahead |
| hours_per_week? | decimal(3,1) | 1 to 60 |
| preferred_places | text(120)[] | |
| excluded_requirements | json | `{key, reason?}` marked "not relevant" |
| readiness_notes, hidden_dimensions | json | Own notes up to 300 characters each |
| status | enum(waiting,active,achieved,dropped) | |

| Aspect | Value |
| --- | --- |
| Unique | (account_id) where `active` |
| Relationships | Parent of CAR-E02, CAR-E04, CAR-E06 |
| Indexes | (account_id, status) |
| Life cycle | waiting ↔ active; both → achieved or dropped; achieved or dropped → waiting. 5 open at most (config) |
| Privacy class | P2; reason and limits P3 |
| Retention | RT-ACC |
| On erasure | DEL-ERASE |
| Audit | None |

### CAR-E02 CareerPlan

The plan of one goal.

| Attribute | Type | Rule |
| --- | --- | --- |
| goal_id | fk(CAR-E01) | |
| hours_per_week | decimal(3,1) | |
| target_month? | date | |
| status | enum(draft,active,paused,closed) | |
| paused_until? | date | |
| proposal? | json | Open proposal `{id, reason, changes[], created_at}`; ends after 14 days |
| reminders_unanswered | int | 2 stop reminders |
| shared_with_account_id? | ref(IDN-E01) | One person |
| share_level? | enum(read,suggest) | |
| share_ends_at? | timestamptz | 30 days after the last booking (config) |
| calendar_enabled | bool | Default false |

| Aspect | Value |
| --- | --- |
| Unique | goal_id |
| Relationships | Parent of CAR-E03 |
| Indexes | (shared_with_account_id, share_ends_at) |
| Life cycle | draft → active; active ↔ paused; both → closed; closed → paused |
| Privacy class | P2 |
| Retention | RT-ACC |
| On erasure | DEL-ERASE |
| Audit | Share started and ended |

### CAR-E03 PlanItem

One step.

| Attribute | Type | Rule |
| --- | --- | --- |
| plan_id | fk(CAR-E02) | 60 open at most |
| kind | enum(learn,practise,prove,build,meet,apply,other) | |
| title | text(160) | 3 or more |
| reason? | text(300) | Why it was proposed |
| requirement_key? | text(80) | Requirement it serves |
| target_type?, target_id? | enum(course,practice_set,assessment,project,mentor,booking,event,job), uuid | ref |
| estimate_hours | decimal(5,1) | 0.5 to 200 |
| starts_on?, ends_on? | date | |
| note? | text(1000) | |
| origin | enum(person,proposal,mentor,assistant,session_action) | |
| origin_id? | uuid | One item for each source record |
| maybe_unneeded | bool | Requirement met another way |
| position | int | |
| status | enum(planned,in_progress,done,skipped) | |
| completed_at?, completed_by_event_id? | timestamptz, uuid | |

| Aspect | Value |
| --- | --- |
| Unique | (plan_id, origin, origin_id) where origin_id is set |
| Relationships | Belongs to CAR-E02 |
| Indexes | (plan_id, status, position), (target_type, target_id) |
| Life cycle | planned → in_progress or done; in_progress → done; planned or in_progress → skipped; skipped → planned; done → in_progress |
| Privacy class | P2 |
| Retention | RT-ACC |
| On erasure | DEL-ERASE |
| Audit | None |

### CAR-E04 GapSnapshot

A dated comparison. A view, never evidence.

| Attribute | Type | Rule |
| --- | --- | --- |
| goal_id | fk(CAR-E01) | |
| source_type, source_id, source_version | enum(role_profile,job), uuid, text(40) | |
| source_date, posts_used? | date, int | |
| items | json | Each `{key, skill_id?, importance (required, preferred), needed_level?, needed_evidence, state, known_level?, evidence_id?, evidence_level?, evidence_date?, reason_code, action}`; `state` is one of not_comparable, not_shown, below_level, claimed_not_proven, proof_old, met |
| rule_version | text(20) | Version of the gap rules |
| computed_at | timestamptz | |

| Aspect | Value |
| --- | --- |
| Unique | (goal_id, computed_at) |
| Relationships | Belongs to CAR-E01 |
| Indexes | (goal_id, computed_at desc) |
| Life cycle | None; written once |
| Privacy class | P2 |
| Retention | The last 12 for each goal |
| On erasure | DEL-ERASE |
| Audit | None |

### CAR-E05 CareerPath

A step between two role profiles, from data or editors.

| Attribute | Type | Rule |
| --- | --- | --- |
| from_role_id?, to_role_id | ref(SKL-E03) | Empty `from` means starting out |
| country | country | |
| basis | enum(histories,editorial) | |
| people_count? | int | 10 or more, else the row is not published |
| period_start?, period_end? | date | |
| months_median?, months_q1?, months_q3? | int | |
| confidence | enum(low,medium,higher,editorial) | From people_count |
| typical_changes | json | Skills, training, licence, trade-offs |
| legal_requirements? | json | With source and date |
| editor_account_id?, reviewed_on? | ref(IDN-E01), date | The author; only the author changes a draft. Editorial review every 12 months, by a new draft |
| approved_by? | ref(IDN-E01) | Required to publish `editorial`; never equal to editor_account_id |
| retired_at? | timestamptz | Set once; a retired row is never shown or published again |
| sources? | json | Required for `editorial`: name and date of each |
| published | bool | |

| Aspect | Value |
| --- | --- |
| Unique | (from_role_id, to_role_id, country, basis): a partial key for each state: at most one row that is published and not retired, and at most one draft (not published, not retired); retired rows are outside it |
| Relationships | None to persons |
| Indexes | (from_role_id, country), (to_role_id, country) |
| Life cycle | Replaced monthly for `histories` |
| Privacy class | P0; no person can be found from it |
| Retention | Last 24 months |
| On erasure | Not personal; the next computation leaves the person out |
| Audit | Draft, edit, approval, retirement |

### CAR-E06 OutcomeCheckIn

One optional question set after a goal or plan.

| Attribute | Type | Rule |
| --- | --- | --- |
| account_id, goal_id | ref(IDN-E01), fk(CAR-E01) | |
| day_offset | int | 30, 90 or 180 (config) |
| due_at, asked_at?, answered_at? | timestamptz | |
| outcome? | enum(found_work,still_looking,studying,changed_direction,taking_break,prefer_not_to_say) | |
| plan_helped? | enum(yes,partly,no) | |
| missing_text? | text(500) | |
| group_use_consent_id? | ref(IDN-E10) | |
| status | enum(scheduled,asked,answered,skipped,cancelled) | |

| Aspect | Value |
| --- | --- |
| Unique | (goal_id, day_offset) |
| Relationships | Belongs to CAR-E01. The setting to receive check-ins is a notification preference (PLT-E03) |
| Indexes | (status, due_at) |
| Life cycle | scheduled → asked → answered or skipped; skipped → answered; scheduled → cancelled |
| Privacy class | P3 |
| Retention | RT-ACC, at most 5 years |
| On erasure | DEL-ERASE |
| Audit | None |

### CAR-E07 OfferComparison

Private comparison of up to 5 offers.

| Attribute | Type | Rule |
| --- | --- | --- |
| account_id | ref(IDN-E01) | |
| name | text(80) | |
| factors | text(60)[] | Up to 8 chosen by the person |
| offers | json, encrypted | Up to 5 (config): `label, source (platform, typed, current_job), offer_id?, copied_version?, currency, fixed, guaranteed_variable, target_variable, joining_bonus, bonus_repayment, cash_allowances, employer_contributions, equity_text, yearly_costs, leave_days, place, mode, travel_minutes, notice_days, probation_months, service_agreement, growth, team, deadline, ratings, notes` |
| exchange_rates | json | `{from, to, rate, entered_on}` typed by the person |

| Aspect | Value |
| --- | --- |
| Unique | None |
| Relationships | `offer_id` is ref(REC-E09) of the person's own offer |
| Indexes | account_id |
| Life cycle | None; deleted by the person |
| Privacy class | P3, separate field key |
| Retention | RT-ACC; removed 24 hours after deletion |
| On erasure | DEL-ERASE |
| Audit | Staff access only |

### CAR-E08 InterviewExperience

Replaced (GAP-522). An interview experience is a JOB-E07 employer review of type `interview` ([JOB-F08](../jobs-recruitment/spec/JOB-F08.md)); this entity is not built and the identifier is not reused.

### CAR-E09 InterviewPreparation

A private record for one interview. Added to the register because examples and checklist must last beyond a visit.

| Attribute | Type | Rule |
| --- | --- | --- |
| account_id | ref(IDN-E01) | |
| goal_id?, interview_id?, job_posting_id?, role_profile_id? | fk(CAR-E01), ref(REC-E06), ref(JOB-E01), ref(SKL-E03) | At least one of the last three |
| interview_at? | timestamptz | |
| checklist | json | `{key, source, minutes, done}` |
| examples | json | Up to 20 of `{title, situation, action, result, project_id?, skills[]}` |
| questions_to_ask | text(300)[] | Up to 10 |
| afterthought? | text(1500) | P3 |
| closed_at? | timestamptz | |

| Aspect | Value |
| --- | --- |
| Unique | (account_id, interview_id) |
| Relationships | Optional to CAR-E01 |
| Indexes | (account_id, interview_at) |
| Life cycle | Open until closed by the person or 30 days after the interview |
| Privacy class | P2 |
| Retention | RT-ACC |
| On erasure | DEL-ERASE |
| Audit | None |

### CAR-E10 AssistantConversation

Messages between a person and the assistant. Added to the register because the person can read and delete it apart from the technical AI log.

| Attribute | Type | Rule |
| --- | --- | --- |
| account_id | ref(IDN-E01) | 18 or older |
| title | text(80) | |
| language | lang | |
| allowed_data | enum(goal,gaps,plan,profile)[] | Chosen by the person |
| messages | child table | `{id, author (person, assistant), text, sources[], data_used[], attached_comparison_id?, ai_request_id?, created_at}` |
| suggestions | child table | `{id, type (plan_item, resume_draft, practice), content, state (open, accepted, edited, rejected)}` |
| last_message_at | timestamptz | |

| Aspect | Value |
| --- | --- |
| Unique | None |
| Relationships | Each answer refers to PLT-E09 |
| Indexes | (account_id, last_message_at) |
| Life cycle | Open; removed 90 days after the last message (config) or on request |
| Privacy class | P3 |
| Retention | 90 days (config) |
| On erasure | DEL-ERASE |
| Audit | Staff access only |

## MNT — Mentorship and guidance

```mermaid
erDiagram
  MENTOR_PROFILE ||--o{ MENTOR_OFFERING : offers
  MENTOR_OFFERING ||--o{ BOOKING : "is booked as"
  MENTORING_SESSION ||--|{ BOOKING : "has a seat for"
  MENTORING_SESSION ||--o{ SESSION_NOTE : records
  BOOKING ||--o| MENTOR_REVIEW : "can receive"
  BOOKING ||--o{ BOOKING_SHARE : "may share"
  MENTORSHIP_PROGRAMME ||--o{ PROGRAMME_PARTICIPANT : has
  MENTORSHIP_PROGRAMME ||--o{ PROGRAMME_MATCH : pairs
  PROGRAMME_PARTICIPANT ||--o{ PROGRAMME_MATCH : "is part of"
  PROGRAMME_MATCH ||--o{ BOOKING : uses
```

### MNT-E01 MentorProfile

A person's approved role as mentor.

| Attribute | Type | Rule |
| --- | --- | --- |
| account_id | ref(IDN-E01) | |
| kind | enum(experienced,near_peer) | |
| headline | text(120) | |
| about | richtext(2000) | 100 or more |
| topics | child table | 1 to 8 of `{skill_id, evidence_id or experience_id, hidden}` |
| helps_with, does_not_cover | text(500) | 20 or more each |
| audience | text(80)[] | |
| languages | lang[] | |
| declarations | json | Employer, paid interests, products, confirmed_at |
| identity_check_id | ref(CRD-E06) | |
| minors_check_valid_until? | date | P3; only for programmes with minors. Set only by MNT-P55, never by the mentor; empty, past or `failed` or `withdrawn` means not checked |
| minors_check_outcome?, minors_check_reference? | enum(passed,failed,withdrawn), text(120) | P3; staff only; written by MNT-P55 |
| minors_check_decided_by?, minors_check_decided_at? | ref(IDN-E01), timestamptz | The person with `mentorship.safeguarding.handle` |
| terms_version, terms_accepted_at | text(20), timestamptz | |
| paused_until? | date | |
| submitted_at?, decided_by?, decided_at?, decision_reason? | timestamptz, ref(IDN-E01), timestamptz, text(1000) | |
| review_due_on? | date | 12 months (config) |
| quality | json | Missed, late, response time, upheld problems, review count; seen by the mentor and staff |
| limit_reason?, limit_ends_at? | text(200), timestamptz | Protective limit of 72 hours; does not end the block on sessions with minors |
| minor_block_since? | timestamptz | Set by a safeguarding report; cleared only by a named person with `mentorship.safeguarding.handle` (MNT-B20) |
| status | enum(draft,submitted,changes_requested,approved,rejected,paused,suspended,closed) | |

| Aspect | Value |
| --- | --- |
| Unique | account_id |
| Relationships | Parent of MNT-E02 |
| Indexes | (status, submitted_at), topics |
| Life cycle | See the feature file; rejected → draft after 30 days (config) |
| Privacy class | P0 for the public part when approved; decision, quality and checks P3 |
| Retention | RT-ACC; decisions 24 months |
| On erasure | DEL-ERASE after open bookings are settled |
| Audit | Decision, limit, status change |

### MNT-E02 MentorOffering

Something that can be booked.

| Attribute | Type | Rule |
| --- | --- | --- |
| mentor_id | fk(MNT-E01) | 10 active at most (config) |
| title | text(80) | 5 or more |
| description | text(1000) | |
| length_minutes | int | 15, 30, 45, 60 or 90 |
| format | enum(video,audio,in_person) | |
| mode | enum(instant,by_request) | |
| price? | money | Empty means free; limits in MNT-B06 |
| product_id? | ref(PAY-E01) | For paid offerings |
| availability_rule_id | ref(PLT-E18) | Hours, notice, pause and horizon are kept by PLT |
| daily_limit | int | Default 5 (config) |
| status | enum(draft,active,paused,retired) | |

| Aspect | Value |
| --- | --- |
| Unique | (mentor_id, title) where active |
| Relationships | Belongs to MNT-E01 |
| Indexes | (mentor_id, status) |
| Life cycle | draft → active ↔ paused; both → retired |
| Privacy class | P0 when active |
| Retention | RT-ACC; copy of price and rule stays on the booking |
| On erasure | DEL-ERASE |
| Audit | Price change |

### MNT-E03 Booking

One mentee's seat in one session.

| Attribute | Type | Rule |
| --- | --- | --- |
| offering_id? | fk(MNT-E02) | Empty for group and programme bookings |
| session_id? | fk(MNT-E04) | Set on confirmation; at once for groups |
| match_id? | fk(MNT-E07) | Programme booking, free to the parties |
| mentor_account_id, mentee_account_id | ref(IDN-E01) | Different people |
| starts_at, ends_at | timestamptz | |
| mentor_tz, mentee_tz | tz | |
| question? | text(1000) | 20 or more; P3 |
| question_anonymous, question_answered | bool | Groups only |
| plan_shared | bool | Default false |
| price | money | 0 when free |
| order_line_id? | ref(PAY-E05) | |
| refund_rule_copy | json | Steps and times as shown |
| hold_expires_at? | timestamptz | |
| moves_by_mentee | int | 2 at most |
| proposed_times? | json | Up to 3 from the mentor |
| conversation_id?, calendar_event_id? | ref(MSG-E01), ref(PLT-E17) | |
| end_kind? | enum(mentee_cancelled,mentor_cancelled,mentor_no_show,both_absent,technical,minimum_not_reached,problem_settled,safety,account_closed) | |
| remedy_choose_by? | timestamptz | 72 hours (config) after the notice for `both_absent` or `technical`; the booking stays `confirmed` until then |
| remedy_choice? | enum(refund,new_time,default_refund) | `default_refund` when the time passes. A new time keeps the price and order line and does not count in `moves_by_mentee` |
| refund_percent? | int | 0 to 100 |
| problem_state | enum(none,open,with_staff,settled) | Default `none` |
| problem_text?, problem_at? | text(2000), timestamptz | P3 |
| problem_due_at? | timestamptz | 5 working days (config) after `with_staff` |
| problem_decided_by?, problem_decided_at?, problem_reason? | ref(IDN-E01), timestamptz, text(1000) | Staff decision; the reason is shown to both sides |
| waitlist_position?, seat_offer_ends_at? | int, timestamptz | Groups |
| status | enum(waitlisted,held,requested,awaiting_payment,confirmed,completed,cancelled,mentee_no_show,mentor_no_show,declined,expired) | `waitlisted` only for groups |

| Aspect | Value |
| --- | --- |
| Unique | (session_id, mentee_account_id) for open bookings (status waitlisted, held, requested, awaiting_payment or confirmed); order_line_id |
| Relationships | Belongs to MNT-E02, MNT-E04 or MNT-E07 |
| Indexes | (mentor_account_id, starts_at), (mentee_account_id, starts_at), (hold_expires_at) where held |
| Life cycle | See the feature file. Overlap is prevented by a PLT slot reservation and an exclusion rule on (mentor_account_id, time range) for one-to-one bookings from `held` to `confirmed` |
| Privacy class | P2; question and problem P3 |
| Retention | 24 months; money facts RT-FIN in PAY |
| On erasure | DEL-ANON for the other party's record |
| Audit | Refund case, staff decision |

### MNT-E04 MentoringSession

The meeting itself, for one or several mentees.

| Attribute | Type | Rule |
| --- | --- | --- |
| mentor_account_id | ref(IDN-E01) | |
| type | enum(one_to_one,group,office_hours) | |
| title?, description? | text(120), text(2000) | Needed for groups |
| topics, language? | ref(SKL-E01)[], lang | Needed for groups |
| starts_at, ends_at | timestamptz | Groups 30 to 120 minutes |
| seats, minimum_seats? | int | 1, or 2 to 100 |
| price? | money | Groups |
| series_id? | uuid | Up to 12 dates |
| go_ahead_below_minimum | bool | Default false |
| place | enum(platform_room,external_link,phone,in_person) | Minors: platform_room |
| room_id? | ref(PLT-E19) | |
| supervisor_account_id? | ref(IDN-E01) | Needed with minors |
| involves_minor | bool | Blocks recording and outside places |
| recording_file_id? | ref(PLT-E07) | Only by PLT-B40 |
| attendance | json | From PLT-V03: `{account_id, joined_at, minutes}` |
| status | enum(scheduled,in_progress,ended,not_held,cancelled) | |

| Aspect | Value |
| --- | --- |
| Unique | room_id |
| Relationships | Parent of MNT-E05; has MNT-E03 |
| Indexes | (status, starts_at), (type, starts_at) |
| Life cycle | scheduled → in_progress → ended; scheduled → not_held or cancelled |
| Privacy class | P2; with minors P3; group page P0 |
| Retention | 24 months; recording 90 days (config) |
| On erasure | DEL-ANON |
| Audit | Supervisor entry |

### MNT-E05 SessionNote

A shared note, private note or action.

| Attribute | Type | Rule |
| --- | --- | --- |
| session_id | fk(MNT-E04) | |
| kind | enum(shared,private,action) | |
| author_account_id | ref(IDN-E01) | |
| body | richtext(20000) | Action 5 to 200 |
| action_owner_account_id?, action_due_on? | ref(IDN-E01), date | Actions |
| action_done | bool | Default false |
| plan_item_id? | ref(CAR-E03) | Set when added to a plan |

| Aspect | Value |
| --- | --- |
| Unique | One `shared` note for each session; one `private` for each author and session |
| Relationships | Text history for 30 days in a child table; 5 actions at most |
| Indexes | (session_id, kind) |
| Life cycle | None |
| Privacy class | P3 |
| Retention | 24 months or until both parties delete it |
| On erasure | Private: DEL-ERASE. Shared and actions: DEL-ANON |
| Audit | Staff access only |

### MNT-E06 MentorshipProgramme

Mentoring run by an organization.

| Attribute | Type | Rule |
| --- | --- | --- |
| unit_id? | ref(ORG-E02) | |
| name, goal | text(120), text(1000) | |
| audience | enum(members,invited,students) | |
| includes_minors | bool | Verified institution only |
| starts_on, ends_on | date | 1 to 24 months |
| sessions_per_month | int | 1 to 8 |
| matching | enum(proposed,manual,mentee_chooses) | |
| signup_closes_on? | date | |
| supervisor_account_ids | ref(IDN-E01)[] | Needed with minors |
| status | enum(draft,open,matching,running,closed,cancelled) | |

| Aspect | Value |
| --- | --- |
| Unique | (org_id, name) |
| Relationships | Parent of MNT-E07, MNT-E09 |
| Indexes | (org_id, status) |
| Life cycle | draft → open → matching → running → closed; open, matching or running → cancelled |
| Privacy class | P1 |
| Retention | RT-EDU for institutions; 24 months otherwise |
| On erasure | DEL-OWNER |
| Audit | Every settings change |

### MNT-E07 ProgrammeMatch

A proposed or active pair.

| Attribute | Type | Rule |
| --- | --- | --- |
| programme_id | fk(MNT-E06) | |
| mentor_participant_id, mentee_participant_id | fk(MNT-E09) | |
| origin | enum(system,organizer,mentee) | |
| reasons, open_points | text(200)[] | Shown to organizer and pair |
| approved_by? | ref(IDN-E01) | |
| mentor_answer, mentee_answer | enum(waiting,agreed,refused) | |
| ended_reason? | enum(finished,mentee_asked,mentor_asked,organizer,left,safety) | A party's request is shown to the other only as "ended" |
| status | enum(proposed,approved,active,refused,discarded,ended) | |

| Aspect | Value |
| --- | --- |
| Unique | (mentor_participant_id, mentee_participant_id) where open |
| Relationships | Used by MNT-E03 |
| Indexes | (programme_id, status) |
| Life cycle | proposed → approved or discarded; approved → active or refused; active → ended |
| Privacy class | P2 |
| Retention | With the programme |
| On erasure | DEL-ANON |
| Audit | Approval, ending |

### MNT-E08 MentorReview

A mentee's review of a held session.

| Attribute | Type | Rule |
| --- | --- | --- |
| booking_id, mentor_id | fk(MNT-E03), fk(MNT-E01) | |
| author_account_id | ref(IDN-E01) | Shown by first name or "Mentee" |
| prepared, useful, respectful | int | 1 to 5 |
| body? | text(1000) | 20 or more |
| reply?, replied_at? | text(1000), timestamptz | Once |
| is_public | bool | False with a minor or in a programme |
| status | enum(submitted,published,rejected,restricted,withdrawn) | |

| Aspect | Value |
| --- | --- |
| Unique | booking_id |
| Relationships | Belongs to MNT-E03 |
| Indexes | (mentor_id, status, created_at) |
| Life cycle | submitted → published or rejected; published ↔ restricted; published → withdrawn |
| Privacy class | P0 when published; author ID P2 |
| Retention | While the mentor profile exists |
| On erasure | Author: DEL-ANON. Mentor: DEL-ERASE |
| Audit | Moderation |

### MNT-E09 ProgrammeParticipant

A person's place in a programme. Added to the register because joining, preferences and opt-out have their own life.

| Attribute | Type | Rule |
| --- | --- | --- |
| programme_id | fk(MNT-E06) | |
| account_id | ref(IDN-E01) | |
| side | enum(mentor,mentee) | |
| topics | ref(SKL-E01)[] | Up to 5 |
| languages | lang[] | |
| capacity | int | Mentor 1 to 10; mentee 1 |
| preferences? | text(500) | P3, seen by the organizer |
| auto_match | bool | Default true, asked at sign-up; false is the opt-out |
| involves_minor | bool | From the IDN age band |
| refusals_used | int | 1 without a reason |
| status | enum(invited,joined,declined,left,removed) | |

| Aspect | Value |
| --- | --- |
| Unique | (programme_id, account_id) |
| Relationships | Belongs to MNT-E06 |
| Indexes | (programme_id, side, status) |
| Life cycle | invited → joined or declined; joined → left or removed |
| Privacy class | P2; for minors P3 |
| Retention | With the programme |
| On erasure | DEL-ANON |
| Audit | Removal |

### MNT-E10 BookingShare

One item the mentee lets the mentor of one booking read. Nothing is copied.

| Attribute | Type | Rule |
| --- | --- | --- |
| booking_id | fk(MNT-E03) | |
| mentee_account_id | ref(IDN-E01) | 18 or older; owner of the item |
| item_type | enum(resume,mock_result,project) | |
| item_id | uuid | Read from its owner domain at each request |
| expires_at | timestamptz | 7 days (config) after the session ends; follows a move |
| revoked_at? | timestamptz | |

| Aspect | Value |
| --- | --- |
| Unique | (booking_id, item_type, item_id) where not revoked |
| Relationships | Belongs to MNT-E03 |
| Indexes | (booking_id) |
| Life cycle | Live until revoked, expired or the booking is cancelled, declined or expired |
| Privacy class | P3 |
| Retention | Removed 90 days (config) after `expires_at` |
| On erasure | DEL-ERASE |
| Audit | Share, revoke, mentor read |
