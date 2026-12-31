# Screens: early careers, freelance and ventures

Screens of CAM, FRL and VEN. Layout templates, default states, form rules, accessibility and analytics defaults are in the [screen specifications](../../03-experience/SCREEN_SPECIFICATIONS.md); addresses follow the [information architecture](../../03-experience/INFORMATION_ARCHITECTURE.md). PAT codes are patterns in the [UX specification](../../03-experience/UX_SPECIFICATION.md), CMP codes components in the [design system](../../03-experience/DESIGN_SYSTEM.md).

To keep entries short, each table states only what is particular. "Path" gives where people come from and go to. "States" covers loading, empty, error and success. "Extras" holds small screen, accessibility and analytics events; a missing Extras row or part means that the shared rules apply unchanged. The field table is the validation rule of its screen. A dash in the error column means "Use at most … characters" or "Enter a value from … to …" with the limit. `/o/{org}` is short for `/o/{orgHandle}`.

## CAM screens

```mermaid
flowchart TD
  S01["CAM-S01 Internships"] --> S02["CAM-S02 Internship page"]
  S02 --> J["Application in JOB"]
  J --> S04["CAM-S04 My placement"]
  S03["CAM-S03 Internship terms"] --> S02
  S08["CAM-S08 Placement work list"] --> S04
  S04 --> S05["CAM-S05 Agreement"]
  S04 --> S06["CAM-S06 Log or check-in"]
  S04 --> S07["CAM-S07 Report a problem"]
  S04 --> S09["CAM-S09 Evaluation"]
  S08 --> S10["CAM-S10 Apprenticeship contract"]
  S11["CAM-S11 Drives"] --> S12["CAM-S12 Drive set-up"]
  S11 --> S13["CAM-S13 Drive day"]
  S11 --> S14["CAM-S14 Placement policy"]
  S11 --> S18["CAM-S18 Appeals"]
  S11 --> S19["CAM-S19 Employers"]
  S19 --> S20["CAM-S20 Relationship"]
  S11 --> S21["CAM-S21 Placement report"]
  S27["CAM-S27 Campus, for employers"] --> S20
  S27 --> S22["CAM-S22 Trainee programme"]
  S22 --> S23["CAM-S23 Trainee plan"]
  S15["CAM-S15 Campus home"] --> S16["CAM-S16 Drive page"]
  S15 --> S17["CAM-S17 Season and record"]
  S24["CAM-S24 Explore"] --> S25["CAM-S25 Kind of work or activity"]
  S26["CAM-S26 Class and guardian view"] --> S25
  S28["CAM-S28 Explorer editor"] --> S25
```

### CAM-S01 Internships

| Aspect | Specification |
| --- | --- |
| Route, layout | `/internships` · LT-LIST: filters, list, preview |
| Purpose, access | Find an internship with known pay and length · public; save needs sign-in |
| Path | From JOB-S01 with the internship filter, PLT-S04, CAM-S15 → CAM-S02 |
| Sections | Job search with work type fixed; filters (CMP-27) "Paid only" on, minimum stipend, weeks, hours, start month, mode, place; job cards (CMP-39) with stipend or "Unpaid" tag and reason; "Promoted" label (PAT-19) |
| Data · actions | JOB-E01, CAM-E01 · job search of JOB, CAM-P01 |
| States | Empty with filters: "No internship matches. "Paid only" and 2 other filters are on." and "Clear filters" |
| Extras | Analytics: `internship_filter_changed` |
| Features | CAM-F01 |

### CAM-S02 Internship page

| Aspect | Specification |
| --- | --- |
| Route, layout | `/jobs/{jobId}/{slug}` with a terms block · LT-DETAIL |
| Purpose, access | Judge the offer before applying · public |
| Path | From CAM-S01, [link] a shared or direct link → JOB-S04 to apply; [return] CAM-S01 |
| Sections | Job page of JOB; above the description a terms block: stipend, weeks, hours, start window, mentor, goals, credit, conversion; "Unpaid" banner with reason and "Checked by TalentSphere on (date)"; notice "You never pay to apply. Report a request for money" (PAT-26); employer's internship summary when at least 10 evaluations exist |
| Data · actions | CAM-E01, CAM-E04 (summary) · CAM-P01; apply in JOB |
| States | Closed: "This internship closed on (date)" with similar ones. Summary below the floor: "Not enough evaluations yet" |
| Features | CAM-F01, CAM-F03 |

### CAM-S03 Internship terms

| Aspect | Specification |
| --- | --- |
| Route, layout | Step "Internship terms" in `/o/{org}/jobs/{jobId}` · LT-FORM, autosave |
| Purpose, access | Add what makes a post an internship · `campus.internship.manage`; staff decision block for `campus.internship.review` on the staff host at `/cases/internships/{termsId}` |
| Path | From JOB-S13 job editing → the preview step of JOB-S13; unpaid → [stay] waiting state until the staff decision on the staff block of this screen, then JOB-S14 |
| Sections | Stipend; time; learning; what comes after; status panel with missing items. Staff view: same data, reason, history of this employer, "Approve", "Refuse" |
| Data · actions | CAM-E01 · CAM-P02, CAM-P03, CAM-P04, CAM-P76 |
| States | In review: "We check unpaid internships before they are public. You will hear within 3 working days (config)". Refused: reason and "Edit terms". Staff queue empty: "No internship waits for a check" |
| Features | CAM-F01 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAM-S03.is_paid | Is this internship paid? | Radio | Yes | Yes | — | "Say whether you pay a stipend" | — |
| CAM-S03.stipend_min | Stipend from | Money | If paid | — | > 0 | "Enter the stipend, or choose Unpaid" | Locked from getting worse after the first application |
| CAM-S03.stipend_max | Stipend to | Money | No | Same as from | ≥ from, ≤ 2 × from | "The highest stipend can be at most twice the lowest" | — |
| CAM-S03.stipend_period | Paid per | Select | If paid | Month | week, month, whole internship | "Choose a period" | — |
| CAM-S03.unpaid_reason | Why is it unpaid? | Radio | If unpaid | — | Three reasons of CAM-B03 | "Choose a reason. Other unpaid internships are not allowed" | — |
| CAM-S03.unpaid_note | Proof of the reason | Text area | If unpaid | — | 30–500 | "Explain the reason in at least 30 characters" | Staff only |
| CAM-S03.declaration | I confirm that this is a learning placement and replaces no paid worker | Checkbox | If unpaid | Off | Must be on | "Confirm before you send it for a check" | Name and time stored |
| CAM-S03.duration_weeks | Length in weeks | Number | Yes | — | 2–52; unpaid ≤ 8 | "Enter 2 to 52 weeks" | — |
| CAM-S03.hours_per_week | Hours a week, at most | Number | Yes | — | 1–40; unpaid ≤ 20 | "Enter 1 to 40 hours" | — |
| CAM-S03.start_from | Earliest start | Date | Yes | — | Today or later | "Choose a date from today" | — |
| CAM-S03.start_until | Latest start | Date | Yes | — | ≥ earliest, ≤ 180 days after it | "Choose a date after the earliest start" | — |
| CAM-S03.mentor_account_id | Mentor | Member picker | No | — | Active member | "Choose a member of your organization" | Needed before the start |
| CAM-S03.learning_goals | What will the intern learn? | List of texts | Yes | One row | 1–8, 10–200 each | "Add at least one goal of 10 characters" | — |
| CAM-S03.credit_possible | We support study credit | Checkbox | No | Off | — | — | — |
| CAM-S03.conversion | A job afterwards is | Radio | Yes | Not planned | Not planned, possible, planned | "Choose one" | — |

### CAM-S04 My placement

| Aspect | Specification |
| --- | --- |
| Route, layout | `/campus/placements/{placementId}`; host and institution: `/o/{org}/campus/placements/{placementId}` and `/o/{org}/placement/internships/{placementId}` · LT-DETAIL |
| Purpose, access | One place for plan, record and help · the intern; named supervisor; `campus.placement.read` |
| Path | From campus home, CAM-S08, a notice → CAM-S05, CAM-S06, CAM-S07, CAM-S09, CAM-S10, CAM-S23 |
| Sections | Header with status, dates, supervisor; "Next" card with one due item; tabs Plan (agreement, versions), Log (timeline, hours, goal progress, "Not reviewed" tag), People, Files, Result (evaluation state, record); side column "Report a problem" always visible to the intern |
| Data · actions | CAM-E02, CAM-E03, CAM-E04, CAM-E11 · CAM-P05, CAM-P06, CAM-P07, CAM-P10, CAM-P12, CAM-P15, CAM-P16, CAM-P18 |
| States | Empty log: "Write a few lines each week. It takes about five minutes and supports your record later." Waiting: "Example Ltd still has to confirm version 2". Ended early: last day, and "Ask the host to confirm your dates". Self-arranged and unconfirmed: "If your host does not confirm by {date}, we record it from your logs as reported by you"; without a log, "Add a weekly log so that we can record it" |
| Extras | Small: "Next" card first, problem report in the page menu. Analytics: `placement_action_done` with the action code |
| Features | CAM-F02, CAM-F03, CAM-F09 |

The action "Add an internship I arranged myself" opens a dialog with the fields of CAM-S05 plus `CAM-S04.host_name` and `CAM-S04.supervisor_email`. The other rows below belong to ending a placement early:

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAM-S04.host_name | Organization | Organization picker, free text allowed | Yes | — | 2–120 | "Enter the organization" | — |
| CAM-S04.supervisor_email | Supervisor's work email | Email | Yes | — | Not the own address | "Enter another person's work email"; "This contact can't be used" | They get a link for this internship only |
| CAM-S04.end_reason | Why does it end early? | Select | On early end | — | List of `end_reason` | "Choose a reason" | Seen by the parties only |
| CAM-S04.last_day | Last day | Date | On early end | Today | From start to planned end | "Choose a day within the internship" | — |
| CAM-S04.end_note | Note | Text area | No | — | ≤ 1,000 | — | — |

### CAM-S05 Agreement

| Aspect | Specification |
| --- | --- |
| Route, layout | `…/placements/{placementId}/agreement` · LT-FORM with version comparison (CMP-57) |
| Purpose, access | Agree on one version · intern, host with `campus.placement.supervise` to write and `campus.agreement.sign` with step-up (PAT-16) to confirm, institution |
| Path | From CAM-S04 → CAM-S04 |
| Sections | Fields; who has confirmed; what differs from the offer; "Confirm version (n)" |
| Data · actions | CAM-E02 · CAM-P08, CAM-P09 |
| States | Changed while reading: "Version 3 replaced this one. Compare them". Success: "All three have confirmed. It starts on (date)" |
| Features | CAM-F02 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAM-S05.role_title | Role | Text | Yes | From the offer | 2–120 | "Enter the role" | — |
| CAM-S05.starts_on | Start | Date | Yes | From the offer | Inside the start window | "Choose a date in the agreed window" | — |
| CAM-S05.ends_on | End | Date | Yes | Start + weeks | 2–52 weeks after start | "Choose an end 2 to 52 weeks after the start" | — |
| CAM-S05.hours_per_week | Hours a week | Number | Yes | From terms | ≤ terms | "At most (n) hours were offered" | — |
| CAM-S05.stipend | Stipend | Money and period | If paid | From the offer | ≥ offer | "The stipend can't be lower than the offer" | — |
| CAM-S05.supervisor_account_id | Supervisor | Member picker | Yes | Mentor | Active member | "Name a supervisor" | Host only |
| CAM-S05.goals | Goals | List of texts | Yes | From terms | 1–8, 10–200 each | "Add at least one goal" | — |
| CAM-S05.work_place | Where | Text | Yes | From the post | 2–200 | "Say where the work takes place" | — |

### CAM-S06 Log or check-in

| Aspect | Specification |
| --- | --- |
| Route, layout | `…/placements/{placementId}/log/{date}` · LT-FORM, autosave, offline drafts (PAT-24) |
| Purpose, access | A short weekly record, or a check-in · intern for logs; supervisor; faculty |
| Path | From CAM-S04, a reminder → CAM-S04 |
| Sections | Fields; last week's entry beside it; reviewer's question when returned |
| Data · actions | CAM-E03 · CAM-P11, CAM-P12 |
| States | Hours above the agreement: "This is more than the agreed 35 hours. You can still submit". Success: "Submitted. (Name) can now read it" |
| Features | CAM-F02, CAM-F04, CAM-F09 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAM-S06.hours | Hours this week | Number | Logs | — | 0–60 | "Enter 0 to 60 hours" | — |
| CAM-S06.text | What did you do and learn? | Text area | Yes | — | 30–3,000 | "Write at least 30 characters" | Check-ins: "How is it going?" |
| CAM-S06.goal_progress | Progress by goal | Radio per goal | No | Not started | Four states | — | — |
| CAM-S06.blockers | What is in the way? | Text area | No | — | ≤ 1,000 | — | — |
| CAM-S06.mood_ok | Is support needed? | Radio | Check-ins | — | Yes, no | "Choose yes or no" | Faculty answers are hidden from the host |
| CAM-S06.review_note | Question or comment | Text area | On return | — | ≤ 1,000 | "Say what you need" | Reviewer |

### CAM-S07 Report a problem

| Aspect | Specification |
| --- | --- |
| Route, layout | `…/placements/{placementId}/report` · LT-FOCUS |
| Purpose, access | Report safely · the person on the placement; staff and recipient see the case in their own queues |
| Path | From CAM-S04 → [stay] reference result on this screen; TRS-S02 to follow the report; [exit] the quick-exit button opens a neutral page outside TalentSphere |
| Sections | Emergency line for the country first; kind; text; who will see it, updated live: "Goes to: TalentSphere trust team. Not shown to Example Ltd"; quick exit button to a neutral page |
| Data · actions | CAM-E11 · CAM-P13, CAM-P14 |
| States | Success: reference, what happens next and when, how to add more. No toast, no email with the subject of the report |
| Extras | Accessibility: a change in "who will see it" is announced. Analytics: none beyond `screen_viewed`, and that without the kind |
| Features | CAM-F02 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAM-S07.kind | What is it about? | Radio | Yes | — | Eight kinds | "Choose what it is about" | — |
| CAM-S07.is_sensitive | Send it to the trust team instead of my organization | Checkbox | No | On for sensitive kinds | Cannot be switched off for them | — | — |
| CAM-S07.recipient | Who should answer? | Radio | Ordinary kinds | Host | Host, institution | "Choose who should answer" | — |
| CAM-S07.text | What happened? | Text area | Yes | — | 30–4,000 | "Write at least 30 characters" | — |
| CAM-S07.file_ids | Files | File | No | — | 5 × 20 MB; image, PDF, audio | "Remove a file or choose a smaller one" | — |
| CAM-S07.share_with_institution | My institution may know | Checkbox | No | Off when sensitive | — | — | — |
| CAM-S07.share_with_host | My host may know | Checkbox | No | Off when sensitive | — | — | — |

### CAM-S08 Placement work list

| Aspect | Specification |
| --- | --- |
| Route, layout | Host `/o/{org}/campus/placements`; institution `/o/{org}/placement/internships` · LT-LIST |
| Purpose, access | See who needs attention · `campus.placement.read`; supervisors see their own |
| Path | From [rail] Hiring through CAM-S27 for a host company, [rail] Placement through CAM-S11 for an institution → CAM-S04, CAM-S10 |
| Sections | Attention tabs: logs waiting, no supervisor, no check-in, issues for you, ending soon; table (CMP-26) with person, role, dates, last log, next step; kinds as filter; bulk reminder (PAT-06) |
| Data · actions | CAM-E02, CAM-E03, CAM-E05 · CAM-P19, CAM-P20, CAM-P12 |
| States | Empty: "Interns, apprentices and trainees appear here when they accept an offer." A sensitive issue changes nothing here |
| Features | CAM-F02, CAM-F04 |

### CAM-S09 Evaluation

| Aspect | Specification |
| --- | --- |
| Route, layout | `…/placements/{placementId}/evaluation` · LT-FORM, autosave |
| Purpose, access | Evaluate the other side and confirm facts · intern; host with `campus.placement.evaluate`; facts with `campus.placement.complete` |
| Path | From CAM-S04 → CAM-S04 Result |
| Sections | "Hidden until both are in, or until (date)" banner; facts (host); ratings; skills (host); text |
| Data · actions | CAM-E02, CAM-E04 · CAM-P16, CAM-P17, CAM-P18 |
| States | Submitted, waiting: "Yours is in. Both open on 2027-08-14 at the latest". Revealed: both side by side |
| Features | CAM-F03, CAM-F09 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAM-S09.ends_on | Last day worked | Date | Host | Planned end | Start to today | "Choose a day up to today" | — |
| CAM-S09.total_hours | Hours in total | Number | Host | Sum of logs | 1–3,000 | "Enter the hours" | — |
| CAM-S09.goals_met | Goals met | Checkbox list | Host | — | — | — | — |
| CAM-S09.ratings | Rate each point | Radio 1–5 or not applicable | Yes | — | One answer per point | "Answer each point or choose Not applicable" | Points differ by side |
| CAM-S09.feedback | Feedback | Text area | Host | — | Host 50–3,000; intern ≤ 3,000 | "Write at least 50 characters" | — |
| CAM-S09.skills_confirmed | Skills you saw | Skill picker | No | — | ≤ 10, each with a goal or task | "Say where you saw this skill" | Becomes evidence E2; E1 with an unverified host or a declared family or money tie (CAM-B11) |
| CAM-S09.tie | Do you have a family or money tie to this intern? | Radio | Host | — | None, family tie, money tie | "Choose an answer" | With a tie another mentor confirms the skills; otherwise E1 at most |

### CAM-S10 Apprenticeship contract

| Aspect | Specification |
| --- | --- |
| Route, layout | `/o/{org}/campus/apprenticeships/{id}`; apprentice: tab in CAM-S04 · LT-FORM with status timeline (CMP-41) |
| Purpose, access | Complete, sign and follow a statutory contract · `campus.apprenticeship.manage`; `campus.agreement.sign` with step-up; the apprentice reads and signs |
| Path | From CAM-S08 → CAM-S04 |
| Sections | Notice "Registration takes place on the government portal. TalentSphere does not confirm legal validity"; checklist of missing items; fields by section; signatures; portal steps; state history; print |
| Data · actions | CAM-E05 · CAM-P20, CAM-P21, CAM-P22, CAM-P23 |
| States | Returned: portal's reason and reopened fields. Rule set changed: "This contract keeps the rules of 2026-04-01" |
| Extras | Small: read and sign; editing shows sections one by one |
| Features | CAM-F04 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAM-S10.category | Category | Select | Yes | — | Rule set | "Choose a category" | — |
| CAM-S10.trade_code | Trade | Combobox | Yes | — | Rule set | "Choose a trade from the list" | — |
| CAM-S10.establishment_reg_no | Your portal registration number | Text | Yes | Last used | Pattern of the rule set | "Check the number. It looks like (pattern)" | — |
| CAM-S10.basic_training_months | Basic training, months | Number | Yes | Rule set | Rule set range | — | — |
| CAM-S10.basic_training_provider | Training provider | Text | If months > 0 | — | 2–160 | "Name the provider" | — |
| CAM-S10.on_job_months | On-the-job training, months | Number | Yes | Rule set | Rule set range | — | — |
| CAM-S10.stipend_by_year | Stipend for each year | Money list | Yes | Minimum | ≥ minimum | "This stipend is below the minimum of (amount)" | — |
| CAM-S10.hours_per_week | Hours a week | Number | Yes | Rule set | Rule set range | — | — |
| CAM-S10.leave_days | Leave days a year | Number | Yes | Rule set | ≥ rule set | — | — |
| CAM-S10.portal_contract_no | Contract number from the portal | Text | To register | — | Pattern; unique | "This number is already used on another contract" | — |
| CAM-S10.portal_identity_confirmed_on | Portal confirmed identity on | Date | To register | — | Not in the future | "Choose a date up to today" | Never enter an identity number |
| CAM-S10.reason | Reason | Text area | On return, suspension, termination | — | 10–500 | "Give a reason" | — |
| CAM-S10.assessment_result | Result | Radio | To complete | — | Passed, failed, absent | "Choose the result" | — |
| CAM-S10.certificate_ref | Certificate reference | Text | No | — | ≤ 60 | — | — |

### CAM-S11 Drives

| Aspect | Specification |
| --- | --- |
| Route, layout | `/o/{org}/placement` · LT-DASH: today, then list |
| Purpose, access | Run the season · `campus.drive.read`; "New drive" with `campus.drive.manage` |
| Path | From [rail] Placement → CAM-S12, CAM-S13, CAM-S14, CAM-S18, CAM-S19, CAM-S21, CAM-S08 |
| Sections | Today's rounds; needs action (appeals due, slots not given, results missing, offers to confirm); drives by status; season selector; counts seeking, opted out, undecided, placed |
| Data · actions | CAM-E06, CAM-E09, CAM-E13 · CAM-P24, CAM-P25, CAM-P50, CAM-P53 |
| States | Empty: "Publish a placement policy, then create your first drive. Students see both." with "Write policy". The dialog "Record offers you know of" adds up to 200 rows and says "These count as placed only when the student confirms" |
| Features | CAM-F05, CAM-F08 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAM-S11.student_record_id | Student | Combobox | Yes | — | Season's batches | "Choose a student" | — |
| CAM-S11.employer_name | Employer | Text | Yes | — | 2–120 | "Enter the employer" | — |
| CAM-S11.role | Role | Text | Yes | — | 2–120 | "Enter the role" | — |
| CAM-S11.kind | Kind | Radio | Yes | Job | Job, internship | "Choose one" | — |
| CAM-S11.fixed_pay | Fixed yearly pay | Money | No | — | > 0 | "Enter an amount or leave it empty" | — |
| CAM-S11.accepted_on | Accepted on | Date | No | — | Not in the future | "Choose a date up to today" | — |
| CAM-S11.invite_employer | Invite employer: organization and contact | Picker and group | To invite | — | Name and email | "Enter a name and an email" | R3; CAM-P53 with `invite` |

### CAM-S12 Drive set-up

| Aspect | Specification |
| --- | --- |
| Route, layout | `/o/{org}/placement/drives/{driveId}/edit` · LT-FORM with stepper (PAT-04), autosave |
| Purpose, access | Prepare and publish a drive · `campus.drive.manage`; publish with `campus.drive.publish` |
| Path | From CAM-S11, CAM-S20 → CAM-S13 |
| Sections | 1 Employer and role; 2 Eligibility with live preview (eligible, not eligible by rule, cannot be checked); 3 Dates and rounds; 4 Data shared with the employer; 5 Check and publish, as the student sees it (PAT-28) |
| Data · actions | CAM-E06, CAM-E07 · CAM-P25, CAM-P26, CAM-P27, CAM-P28, CAM-P29, CAM-P34 |
| States | Many unknown: "38 students can't be checked because marks are missing. Open the list". Unregistered employer: "They will get a list only of students who agree" |
| Features | CAM-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAM-S12.relationship_id | Employer | Combobox | Yes | From CAM-S20 | Active relationship | "Choose an employer" | — |
| CAM-S12.posting_id | Their job post | Combobox | If verified employer | — | Campus or public post | "Choose the post" | — |
| CAM-S12.title | Name of the drive | Text | Yes | Employer and role | 5–120 | "Enter at least 5 characters" | — |
| CAM-S12.description | What students should know | Rich text | No | — | ≤ 5,000 | — | — |
| CAM-S12.role_terms | Role, place, fixed pay, variable pay, bond | Group | If no post | — | Role, place and fixed pay required | "Enter role, place and fixed pay" | A bond is shown to students in a warning colour and in words |
| CAM-S12.offer_kind | Leads to | Radio | Yes | Job | Job, internship, both | "Choose one" | — |
| CAM-S12.category_code | Employer category | Select | If policy has categories | — | Policy list | "Choose a category" | — |
| CAM-S12.is_dream | Dream drive | Switch | No | Off | — | — | Only with rule `dream_offer` |
| CAM-S12.program_ids | Programmes | Multi-select | Yes | — | ≥ 1 | "Choose at least one programme" | — |
| CAM-S12.batch_ids | Batches | Multi-select | Yes | — | ≥ 1 of the policy | "Choose at least one batch" | — |
| CAM-S12.min_grade | Lowest marks | Number and scale | No | — | 0 to the scale | "Enter marks on this scale" | — |
| CAM-S12.max_open_backlogs | Open backlogs, at most | Number | No | — | 0–20 | — | — |
| CAM-S12.max_past_backlogs | Past backlogs, at most | Number | No | — | 0–50 | — | — |
| CAM-S12.max_gap_months | Study gap, at most | Number | No | — | 0–60 months | — | — |
| CAM-S12.closes_at | Registration closes | Date and time | Yes | — | ≥ 48 h after publishing | "Give students at least 48 hours" | Institution's time zone shown |
| CAM-S12.rounds | Rounds | Repeating group: kind, name, start, end, place or room, stage | Yes | One | 1–10 in time order | "Round 2 must start after round 1" | — |
| CAM-S12.slots | Slots | Repeating group: start, end, places | No | — | 1–500 places | "Enter 1 to 500 places" | — |
| CAM-S12.slot_method | How are slots given? | Radio | Yes | Registration order | Three methods | "Choose one" | Shown to students |
| CAM-S12.shared_fields | The employer receives | Checkbox list | Yes | Name, email, programme, résumé | ≥ 1 | "Choose what is shared" | — |
| CAM-S12.cancel_reason | Why is it cancelled? | Text area | On cancel | — | 10–500 | "Give a reason. Students will read it" | — |

### CAM-S13 Drive day

| Aspect | Specification |
| --- | --- |
| Route, layout | `/o/{org}/placement/drives/{driveId}` · LT-BOARD by round, with table view |
| Purpose, access | Run rounds, slots and attendance · `campus.participation.manage`; exceptions `campus.eligibility.override` |
| Path | From CAM-S11 → CAM-S12, CAM-S18 |
| Sections | Round tabs; participants with slot and attendance; "Give slots" with a trial run; attendance by list or code scan; results (from REC, read only, or entry with the decider's name); "Admit by exception", "Remove"; no-shows with the student's explanation, "Excuse" or "Apply penalty"; export for an unregistered employer |
| Data · actions | CAM-E07, CAM-E08 · CAM-P34, CAM-P35, CAM-P37, CAM-P38, CAM-P39, CAM-P40, CAM-P74 |
| States | Missing results: "4 results are missing, so nothing is released yet". Empty: "Students appear here when they register" |
| Extras | Small: attendance list with large switches; offline marks are kept and sent later with their time. Accessibility: moving a student has a menu. Analytics: `drive_round_released` |
| Features | CAM-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAM-S13.attendance | Attendance | Radio per student | Yes | Unknown | Present, late, absent, excused | — | — |
| CAM-S13.result | Result | Radio per student | Institution drives | — | Passed, not passed | "Enter a result for each student" | — |
| CAM-S13.decided_by_name | Who at the employer decided? | Text | With results | — | 2–120 | "Name the person who decided" | — |
| CAM-S13.reason | Reason | Text area | Exception, removal | — | 30–500 | "Write at least 30 characters" | Student reads the reason for a removal |
| CAM-S13.absence_decision | No-show decision | Radio | To decide | — | Excuse, apply penalty; reason 30–500 | "Choose and give a reason" | After the explanation or 48 hours |
| CAM-S13.purpose | Purpose of the export | Text | Export | — | 10–300 | "Say what the list is for" | Step-up |
| CAM-S13.recipient_name | Recipient | Text | Export | Contact | 2–120 | "Name the recipient" | — |

### CAM-S14 Placement policy

| Aspect | Specification |
| --- | --- |
| Route, layout | `/o/{org}/placement/policy` · LT-FORM with side preview |
| Purpose, access | Set offer rules that students can read · `campus.policy.manage`; students read the published text in CAM-S17 |
| Path | From CAM-S11 → CAM-S11 |
| Sections | Seven rule cards, each on or off with its settings and generated sentence; categories; examples "A student with one INR 600,000 offer…" calculated from the draft; contradictions; versions and comparison; "Applies to registrations from (date)" |
| Data · actions | CAM-E10 · CAM-P41, CAM-P42, CAM-P43 |
| States | Too late: "Drives close in less than 7 days. This version starts with the next drive" |
| Features | CAM-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAM-S14.season_code | Season | Text | Yes | Next year | Unique, ≤ 20 | "This season has a policy already" | — |
| CAM-S14.batch_ids | Batches | Multi-select | Yes | — | ≥ 1 | "Choose at least one batch" | — |
| CAM-S14.season_dates | From and to | Dates | Yes | — | End after start | "The end must be after the start" | — |
| CAM-S14.offer_limit | Accepted offers allowed | Number | No | 1 | 1–3 | — | — |
| CAM-S14.dream_multiple | Dream drives pay at least | Decimal | With dream rule | 1.50 | 1.10–3.00 | "Enter 1.10 to 3.00" | — |
| CAM-S14.dream_tries | Dream drives a student may join | Number | With dream rule | 1 | 1–3 | — | — |
| CAM-S14.categories | Categories, lowest first | List | With category rule | — | 2–6, names 1–40 | "Add at least two categories" | — |
| CAM-S14.count_conversion | A job offer after an internship counts | Switch | No | On | — | — | — |
| CAM-S14.decision_days | Days to answer an offer | Number | Yes | 3 | 3–14 | — | — |
| CAM-S14.misses | Missed rounds that count | Number | With penalty | 2 | 1–5 | — | — |
| CAM-S14.excluded_drives | Drives excluded | Number | With penalty | 1 | 1–3 | — | — |

### CAM-S15 Campus home

| Aspect | Specification |
| --- | --- |
| Route, layout | `/campus` · LT-DASH |
| Purpose, access | What is due, then what is open · `campus.drive.join` |
| Path | From [rail] Work, Campus; PLT-S03, PLT-S01 notices → CAM-S16, CAM-S17, CAM-S04, REC-S12 for an offer, CAM-S01 |
| Sections | Due list with time left; choice banner until the student has chosen; open drives with eligibility tag (eligible, not eligible, cannot be checked yet); my drives with status; my placements; policy in three sentences with "Read all" |
| Data · actions | CAM-E08, CAM-E13, CAM-E02 · CAM-P30, CAM-P45, CAM-P05 |
| States | Empty: "Your placement office has no open drive now. You can still look for jobs and internships yourself." Not linked: "Connect your student record to see drives" |
| Extras | Small: due list first; readable offline with the time of update |
| Features | CAM-F06, CAM-F02 |

### CAM-S16 Drive page

| Aspect | Specification |
| --- | --- |
| Route, layout | `/campus/drives/{driveId}` · LT-DETAIL |
| Purpose, access | Decide, register and follow one drive · `campus.drive.join` |
| Path | From CAM-S15 → offer in REC, CAM-S17 |
| Sections | Role, fixed and variable pay, bond, place; "Can I join?" with one line per rule and the recorded value; what the employer will receive; rounds timeline (CMP-41) with own slot (CMP-50), attendance, result; for an absence "Explain why you missed it" until the shown time, then the decision and reason with "Appeal"; policy result before acceptance with the list of registrations that end; number of exceptions; contact; after withdrawal and before the deadline "Register again" with the consent unticked |
| Data · actions | CAM-E06, CAM-E07, CAM-E08 · CAM-P31, CAM-P32, CAM-P33, CAM-P36, CAM-P44, CAM-P47, CAM-P77 |
| States | Not eligible: rule, value, "Ask for a record check". Not selected: "Not selected after the technical round. Example Ltd decided on 2027-01-14". Unregistered employer: "This employer is not on TalentSphere. Your placement office passes on your data" |
| Extras | Accessibility: rule lines read "met", "not met" or "not known". Analytics: `drive_registered` |
| Features | CAM-F05, CAM-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAM-S16.resume_version_id | Résumé | Select | Yes | Last used | Own version | "Choose a résumé" | — |
| CAM-S16.answers | Questions from the employer | As set in the post | As set | — | JOB rules | JOB messages | — |
| CAM-S16.share_consent | Share the listed data with (employer) | Consent control (CMP-47) | Yes | Off | Must be on | "The employer needs these details to consider you" | Names each field |
| CAM-S16.explanation | Why did you miss it? | Text area and files | No | — | 30–2,000; 5 files | "Write at least 30 characters" | Until 48 hours after the no-show |

### CAM-S17 Season and record

| Aspect | Specification |
| --- | --- |
| Route, layout | `/campus/season/{seasonCode}` · LT-SETTINGS |
| Purpose, access | Own choice, facts, offers and appeals · `campus.drive.join` |
| Path | From CAM-S15, CAM-S16 → CAM-S15 |
| Sections | Policy text; choice; academic facts with date of import and "Something is wrong"; offers (platform, own, "Your institution says you accepted… Is this right?"); appeals with status, due date and "Withdraw"; history |
| Data · actions | CAM-E10, CAM-E12, CAM-E13 · CAM-P41, CAM-P45, CAM-P46, CAM-P47, CAM-P51 |
| States | Success after opting out: "You are opted out. You can come back until 2027-06-30" |
| Features | CAM-F06, CAM-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAM-S17.choice | This season | Radio | Yes | None | Take part, opt out | "Choose one" | — |
| CAM-S17.opt_out_reason | Reason | Select | If opt out | — | List | "Choose a reason" | Used in group figures only |
| CAM-S17.employer_name | Employer | Text | Offer | — | 2–120 | "Enter the employer" | Outside offer |
| CAM-S17.role | Role | Text | Offer | — | 2–120 | "Enter the role" | — |
| CAM-S17.fixed_pay | Fixed yearly pay | Money | No | — | > 0 | "Enter an amount above 0" | Used only in the median |
| CAM-S17.accepted_on | Accepted on | Date | Offer | — | Not in the future | "Choose a date up to today" | — |
| CAM-S17.appeal_subject | What do you contest? | Select | Appeal | From the page | List of CAM-E12 | "Choose one" | — |
| CAM-S17.appeal_text | Explain | Text area | Appeal | — | 30–2,000 | "Write at least 30 characters" | — |
| CAM-S17.appeal_files | Files | File | No | — | 5 × 10 MB | "Choose a smaller file" | — |

### CAM-S18 Appeals

| Aspect | Specification |
| --- | --- |
| Route, layout | `/o/{org}/placement/appeals` · LT-LIST with detail |
| Purpose, access | Decide fairly and in time · `campus.appeal.decide` |
| Path | From CAM-S11 → CAM-S13, student records |
| Sections | Queue by due date; case: first decision and decider, rule, record values, student's text and files; result, effect and reason |
| Data · actions | CAM-E12 · CAM-P48, CAM-P49 |
| States | First decider: "You took the first decision, so another person must decide" with no buttons. Empty: "No appeal is waiting" |
| Features | CAM-F05, CAM-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAM-S18.result | Decision | Radio | Yes | — | Upheld, partly, not upheld | "Choose a decision" | — |
| CAM-S18.effect | What changes | Select | If upheld | — | Admit, end penalty, restore, correct record | "Choose what changes" | — |
| CAM-S18.reason | Reason for the student | Text area | Yes | — | 30–2,000 | "Write at least 30 characters" | — |

### CAM-S19 Employers

| Aspect | Specification |
| --- | --- |
| Route, layout | `/o/{org}/placement/employers` · LT-LIST |
| Purpose, access | All employers of the institution · `campus.relationship.manage` |
| Path | From CAM-S11 → CAM-S20 |
| Sections | List with status, last drive, next visit, agreement end; calendar view of visits; "Add employer" dialog (organization picker or name, contact, invite) |
| Data · actions | CAM-E09 · CAM-P52, CAM-P53 |
| States | Empty: "Add the employers you already work with. You can invite them later." Duplicate: link to the existing record |
| Features | CAM-F07 |

### CAM-S20 Relationship

| Aspect | Specification |
| --- | --- |
| Route, layout | `/o/{org}/placement/employers/{id}`; employer `/o/{org}/campus/{id}` · LT-DETAIL |
| Purpose, access | Contacts, visits, agreements, history · `campus.relationship.manage` on either side |
| Path | From CAM-S19, CAM-S27 → CAM-S12 |
| Sections | Status and contact; visits; agreements with end dates; drives and group outcomes; private notes "Only your organization sees this" |
| Data · actions | CAM-E09 · CAM-P54, CAM-P55, CAM-P56 |
| States | Employer left the platform or was restricted: banner and "Drives continue as agreed; running applications are paused" (TRS-B26) |
| Features | CAM-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAM-S20.employer | Employer | Organization picker, free text allowed | Yes | — | 2–120, not in the list | "This employer is already in your list" | — |
| CAM-S20.contact | Contact: name, email, phone, role | Group | Name and email | — | Shared types | "Enter a name and an email" | — |
| CAM-S20.visit | Visit: date, kind, place | Group | No | — | Date from today | "Choose a date from today" | Warning on a second visit that day |
| CAM-S20.agreement | Agreement: title, file, from, to, owner | Group | No | — | PDF ≤ 20 MB; end after start | "The end must be after the start" | — |
| CAM-S20.notes | Private notes | Text area | No | — | ≤ 4,000 | — | — |

### CAM-S21 Placement report

| Aspect | Specification |
| --- | --- |
| Route, layout | `/o/{org}/placement/reports/{reportId}`; public: section "Placement results" on the organization page · LT-DASH |
| Purpose, access | Make, check and publish honest figures · `campus.report.create`, `campus.report.publish`, `campus.report.read`; public read |
| Path | From CAM-S11 → ORG-S10, section Placement results, after a second person publishes; [stay] draft and versions on this screen |
| Sections | Create form; two rates side by side with counts; breakdown bar with every group of the cohort as text and chart (CMP-54); median and range with "known for (n) students"; by programme; institution-recorded line; definitions open by default; versions; warnings; "Publish" for a second person; named export dialog |
| Data · actions | CAM-E13, CAM-E14 · CAM-P57, CAM-P58, CAM-P59, CAM-P60, CAM-P75 |
| States | Hidden figure: "Hidden: fewer than 10 people". Creator: "Another person must publish this report". Empty: "Create a report after the cut-off date of a season" |
| Extras | Accessibility: every chart has the same data as a table. Analytics on the public page without identity |
| Features | CAM-F08 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAM-S21.season_code | Season | Select | Yes | Last | — | "Choose a season" | — |
| CAM-S21.program_ids | Programmes | Multi-select | Yes | All | ≥ 1 | "Choose at least one programme" | Left-out ones are named publicly |
| CAM-S21.cut_off | Cut-off date | Date | Yes | Season end | Not in the future | "Choose a date up to today" | — |
| CAM-S21.commentary | Comment | Text area | No | — | ≤ 1,000; no percentage that is not in the report | "Remove the figure that is not in the report" | — |
| CAM-S21.correction_reason | Reason for the correction | Text area | From version 2 | — | 10–500 | "Say what was corrected" | Public |

### CAM-S22 Trainee programme

| Aspect | Specification |
| --- | --- |
| Route, layout | `/o/{org}/campus/programmes/{id}` · LT-FORM for set-up, then LT-BOARD by rotation |
| Purpose, access | Plan the intake · `campus.programme.manage` |
| Path | From CAM-S27 → CAM-S23 |
| Sections | "No supervisor" list first; settings; pattern; trainees by rotation period; warnings for a unit with too many trainees; close programme |
| Data · actions | CAM-E15, CAM-E02 · CAM-P61, CAM-P62, CAM-P63, CAM-P64 |
| States | Empty: "Trainees appear here when they accept an offer from a linked post" |
| Extras | Accessibility: moving a trainee has a form with unit, supervisor and dates |
| Features | CAM-F09 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAM-S22.name | Name | Text | Yes | — | 5–120 | "Enter at least 5 characters" | — |
| CAM-S22.description | Description | Rich text | No | — | ≤ 4,000 | — | — |
| CAM-S22.owner_account_id | Programme owner | Member picker | Yes | Creator | Active member | "Choose an owner" | — |
| CAM-S22.starts_on | Start | Date | Yes | — | From today | "Choose a date from today" | — |
| CAM-S22.length_months | Length in months | Number | Yes | 12 | 6–36 | "Enter 6 to 36 months" | — |
| CAM-S22.places | Places | Number | Yes | — | 1–1,000 | — | — |
| CAM-S22.posting_ids | Linked posts | Multi-select | No | — | Own posts | — | — |
| CAM-S22.rotation_pattern | Rotations: weeks, unit, goal | Repeating group | Yes | One | 1–8, ≥ 4 weeks, fits the length | "The rotations take longer than the programme" | — |

### CAM-S23 Trainee plan

| Aspect | Specification |
| --- | --- |
| Route, layout | Trainee: tab "Rotations" in CAM-S04; owner: `/o/{org}/campus/programmes/{id}/trainees/{placementId}` · LT-DETAIL |
| Purpose, access | See now, next and past rotations · trainee; owner; current and next supervisor |
| Path | From CAM-S22, CAM-S04 → CAM-S09 |
| Sections | Timeline; current team, supervisor, goals; evaluations due; "Ask for a change" opens the thread with the owner |
| Data · actions | CAM-E02 · CAM-P06, CAM-P64, CAM-P17 |
| States | No supervisor: "Your programme owner is finding a supervisor. Contact: (name)" |
| Features | CAM-F09 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAM-S23.rotation | Unit, supervisor, from, to, goal | Group | Yes | Pattern | No overlap | "This rotation overlaps the one that ends on (date)" | Owner |
| CAM-S23.change_reason | Reason for the change | Text | Within 14 days of the start | — | 10–500 | "Give a reason" | Trainee reads it |

### CAM-S24 Explore

| Aspect | Specification |
| --- | --- |
| Route, layout | `/career/explore` · LT-LIST |
| Purpose, access | Find kinds of work by own interest · ages 13 to 17 with guardian link, `campus.explorer.use`; reading is public |
| Path | From CAR-S01, CAM-S26 class task → CAM-S25 |
| Sections | Interest and subject chips chosen by hand; alphabetical cards; "My list"; "Set by your teacher"; "Who can see what" with three plain lines; help contacts |
| Data · actions | CAM-E16, CAM-E17 · CAM-P65, CAM-P67 |
| States | Empty list: "Save a kind of work to find it again. Only you can see your notes." No link: "A parent or guardian needs to agree first" |
| Extras | Analytics: none for signed-in minors; public views counted without identity |
| Features | CAM-F10 |

### CAM-S25 Kind of work or activity

| Aspect | Specification |
| --- | --- |
| Route, layout | `/career/explore/{activityId}/{slug}` · LT-DETAIL |
| Purpose, access | Learn and try · as CAM-S24 |
| Path | From CAM-S24 → CAM-S24, exploratory goal in CAR |
| Sections | A day at work; skills; school subjects; routes in; myths; activity with steps and time; note; "Save", "Start", "I finished" |
| Data · actions | CAM-E16, CAM-E17 · CAM-P66, CAM-P68 |
| States | Success: "Finished. Your teacher sees that you finished, not your note" |
| Extras | Small: activity works offline once opened. Accessibility: reading level checked by the editor; steps as a list |
| Features | CAM-F10 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAM-S25.reflection | What did you think? | Text area | No | — | ≤ 2,000 | — | "Only you can see this. Don't write phone numbers or addresses" |

### CAM-S26 Class and guardian view

| Aspect | Specification |
| --- | --- |
| Route, layout | Teacher `/o/{org}/placement/explorer`; guardian: section "Explorer" in `/guardian` · LT-LIST |
| Purpose, access | See completion only · `campus.explorer.assign`; guardian with an active link |
| Path | From [rail] Placement for a teacher, IDN-S18 for a guardian → CAM-S25, CAM-S24 |
| Sections | Teacher: assign dialog (activity, class, due date), class list with finished or not. Guardian: titles and dates, and what is switched off for the child |
| Data · actions | CAM-E17 · CAM-P69, CAM-P70, CAM-P71 |
| States | Empty: "Set a first activity for your class" |
| Features | CAM-F10 |

### CAM-S27 Campus, for employers

| Aspect | Specification |
| --- | --- |
| Route, layout | `/o/{org}/campus` · LT-DASH |
| Purpose, access | Invitations, visits, drives, programmes · `campus.drive.participate`, `campus.relationship.manage` |
| Path | From [rail] Hiring, REC-S01 → CAM-S20, CAM-S22, REC-S03, CAM-S08 |
| Sections | Invitations to answer; next visits; drives with counts and link to the pipeline; interns; trainee programmes; "Ask an institution" |
| Data · actions | CAM-E06, CAM-E09, CAM-E15 · CAM-P24, CAM-P52, CAM-P53, CAM-P56 |
| States | Empty: "Institutions that accept requests are listed here. Ask one for a campus visit." |
| Features | CAM-F05, CAM-F07, CAM-F09 |

### CAM-S28 Explorer editor

| Aspect | Specification |
| --- | --- |
| Route, layout | Staff host `/config/explorer/{activityId}` · LT-FORM, autosave |
| Purpose, access | Write and approve explorer content · `campus.explorer.manage`, `campus.explorer.publish` |
| Path | From TRS-S16 on the staff console → preview of CAM-S25 |
| Sections | Fields; age and reading check; employer-name check; review with "Publish", "Return", "Retire" |
| Data · actions | CAM-E16 · CAM-P72, CAM-P73 |
| States | Author: "Another reviewer must approve this" |
| Features | CAM-F10 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAM-S28.kind | Kind | Radio | Yes | Kind of work | Kind of work, activity | "Choose one" | — |
| CAM-S28.title | Title | Text | Yes | — | 3–80 | "Enter at least 3 characters" | — |
| CAM-S28.language | Language | Select | Yes | English | Active languages | "Choose a language" | — |
| CAM-S28.interests | Interests | Multi-select | Yes | — | 1–5 | "Choose at least one" | — |
| CAM-S28.subjects | School subjects | Multi-select | No | — | ≤ 5 | — | — |
| CAM-S28.minutes | Minutes | Number | Activities | 20 | 10–40 | "Enter 10 to 40 minutes" | — |
| CAM-S28.body | Content | Rich text | Yes | Headings | 300–12,000; no employer names | "Remove the employer name (name)" | — |
| CAM-S28.reason | Reason | Text area | On return | — | 10–500 | "Say what to change" | — |

## FRL screens

Contract addresses differ by side: freelancer `/freelance/contracts/{contractId}`, client `/briefs/contracts/{contractId}`, client organization `/o/{org}/briefs/contracts/{contractId}`. The entries write `{contract}` for all three.

```mermaid
flowchart TD
  S01["FRL-S01 Services"] --> S02["FRL-S02 Service page"]
  S17["FRL-S17 Freelance home"] --> S03["FRL-S03 Service editor"]
  S03 --> S02
  S19["FRL-S19 My briefs"] --> S04["FRL-S04 Brief editor"]
  S04 --> S06["FRL-S06 Brief page"]
  S05["FRL-S05 Find work"] --> S06
  S06 --> S07["FRL-S07 Proposal"]
  S19 --> S08["FRL-S08 Compare proposals"]
  S08 --> S09["FRL-S09 Contract terms"]
  S02 --> S09
  S09 --> S18["FRL-S18 Team"]
  S09 --> S10["FRL-S10 Contract"]
  S10 --> S13["FRL-S13 Secure money"]
  S10 --> S11["FRL-S11 Delivery and acceptance"]
  S10 --> S12["FRL-S12 Change or end"]
  S10 --> S14["FRL-S14 Dispute"]
  S14 --> S15["FRL-S15 Staff decision"]
  S10 --> S16["FRL-S16 Finish and review"]
```

### FRL-S01 Services

| Aspect | Specification |
| --- | --- |
| Route, layout | `/services` · LT-LIST |
| Purpose, access | Find a service · public |
| Path | From PLT-S04, PLT-S03 → FRL-S02, FRL-S04 |
| Sections | Search; filters category, skill, price, days, language; cards with price, days, evidence badge (CMP-36), reviews with count; "Promoted" label |
| Data · actions | FRL-E01 · FRL-P01 |
| States | No result: "No service matches. Write a brief and let freelancers come to you" with "New brief" |
| Features | FRL-F01 |

### FRL-S02 Service page

| Aspect | Specification |
| --- | --- |
| Route, layout | `/services/{serviceId}/{slug}` · LT-DETAIL |
| Purpose, access | Judge and request a package · public; request needs sign-in |
| Path | From FRL-S01, a profile → FRL-S09 |
| Sections | Packages side by side with deliverables, days, rounds and price summary (CMP-49: price, TalentSphere fee 10% on top (config), total); how payment is protected; portfolio; evidence; reviews; report |
| Data · actions | FRL-E01, FRL-E09 · FRL-P02, FRL-P07, FRL-P51 |
| States | Paused: "(Name) takes no new work until they reopen this service" |
| Extras | Small: one package at a time in tabs |
| Features | FRL-F01, FRL-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FRL-S02.message | What do you need? | Text area | Yes | — | 20–1,000 | "Write at least 20 characters" | Opens the thread and a draft |

### FRL-S03 Service editor

| Aspect | Specification |
| --- | --- |
| Route, layout | `/freelance/services/{serviceId}/edit` · LT-FORM, autosave |
| Purpose, access | Describe and publish · `freelance.service.publish` |
| Path | From FRL-S17 → FRL-S02 |
| Sections | Service; packages; proof; check list for publishing; preview |
| Data · actions | FRL-E01 · FRL-P03, FRL-P04, FRL-P05, FRL-P06 |
| States | Not ready: "Finish your payout details before clients can buy" with a link |
| Features | FRL-F01 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FRL-S03.title | What do you offer? | Text | Yes | — | 10–80, no price | "Enter at least 10 characters, without a price" | — |
| FRL-S03.summary | Summary | Rich text | Yes | — | 100–4,000 | "Write at least 100 characters" | — |
| FRL-S03.category_code | Category | Select | Yes | — | List | "Choose a category" | — |
| FRL-S03.skill_ids | Skills | Skill picker | Yes | — | 1–10 | "Add at least one skill" | — |
| FRL-S03.packages | Packages: name, deliverables, price, days, change rounds | Repeating group | Yes | One | 1–3; 1–10 deliverables; 1–180 days; 0–10 rounds | "Say what the client gets" | — |
| FRL-S03.price | Your price | Money | Yes | — | > 0 | "Enter a price above 0" | Per package. Beside it: "You receive INR 40,000. The client pays INR 44,000 plus tax" |
| FRL-S03.price_from | Starting price | Checkbox | No | Off | One package only | "Only one package can have a starting price" | — |
| FRL-S03.project_ids | Projects | Picker | No | — | ≤ 12 | — | — |
| FRL-S03.evidence_ids | Evidence to show | Picker | No | — | ≤ 12 | — | — |

### FRL-S04 Brief editor

| Aspect | Specification |
| --- | --- |
| Route, layout | `/briefs/new`, `/briefs/{briefId}/edit`, `/o/{org}/briefs/…` · LT-FORM, autosave |
| Purpose, access | Describe work so that it can be priced · `freelance.brief.manage` |
| Path | From FRL-S19, FRL-S01 → FRL-S06 |
| Sections | Outcome and scope; how you will accept it; budget and dates; who may see it; preview; AI draft panel (CMP-45) |
| Data · actions | FRL-E02 · FRL-P10, FRL-P11, FRL-P12, FRL-P14 |
| States | Looks like a job: "This reads like a job with fixed hours. A job post may fit better" with both options |
| Features | FRL-F02 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FRL-S04.title | Title | Text | Yes | — | 10–100 | "Enter at least 10 characters" | — |
| FRL-S04.outcome | What should be true at the end? | Text area | Yes | — | 20–500 | "Describe the result" | — |
| FRL-S04.scope | Scope | Rich text | Yes | — | 100–5,000 | "Write at least 100 characters" | Free finished work is refused |
| FRL-S04.out_of_scope | Not included | Text area | No | — | ≤ 2,000 | — | — |
| FRL-S04.acceptance_criteria | You will accept it when | List of texts | Yes | One row | 1–10, 10–300 each | "Add at least one criterion" | — |
| FRL-S04.skill_ids | Skills | Skill picker | Yes | — | 1–10 | "Add at least one skill" | — |
| FRL-S04.budget_kind | Budget | Radio | Yes | Range | Fixed, range, not given | "Choose one" | "Not given" is shown as a label |
| FRL-S04.budget_min | From | Money | Fixed, range | — | > 0 | "Enter an amount" | — |
| FRL-S04.budget_max | To | Money | Range | — | ≤ 2 × from | "The highest amount can be at most twice the lowest" | Amount for the freelancer, without the fee |
| FRL-S04.needed_by | Needed by | Date | No | — | After closing | "Choose a date after the closing date" | — |
| FRL-S04.closes_on | Proposals until | Date | Yes | + 14 days | 2–60 days ahead | "Choose a date 2 to 60 days ahead" | — |
| FRL-S04.client_provides | What you will provide | Text area | No | — | ≤ 1,000 | — | — |
| FRL-S04.visibility | Who can see it? | Radio | Yes | Everyone | Everyone, invited people | "Choose one" | — |
| FRL-S04.invited | Invite | Person picker | If invited only | — | 1–25 freelancers | "Invite at least one person" | — |
| FRL-S04.places | How many freelancers? | Number | Yes | 1 | 1–10 | — | — |

### FRL-S05 Find work

| Aspect | Specification |
| --- | --- |
| Route, layout | `/briefs`, `/freelance/find` · LT-LIST |
| Purpose, access | Find briefs · public; saved filters need sign-in |
| Path | From FRL-S17 → FRL-S06 |
| Sections | Filters skill, budget, dates, "Budget given"; cards with budget, closing date, client facts, number of proposals in bands |
| Data · actions | FRL-E02 · FRL-P08 |
| States | Empty: "No brief matches now. Save this search to hear about new ones" |
| Features | FRL-F02 |

### FRL-S06 Brief page

| Aspect | Specification |
| --- | --- |
| Route, layout | `/briefs/{briefId}/{slug}` · LT-DETAIL |
| Purpose, access | Decide whether to propose · public or invited |
| Path | From FRL-S05, an invitation → FRL-S07 |
| Sections | Outcome, scope, criteria, budget, dates, what the client provides; client facts from records; questions and answers; "Write a proposal"; invitation answer; report |
| Data · actions | FRL-E02 · FRL-P09, FRL-P14, FRL-P16 |
| States | Changed: "The client changed the scope on 2027-02-01. See what changed". Not invited: not found |
| Features | FRL-F02, FRL-F03 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FRL-S06.question | Ask the client | Text area | No | — | 10–500 | "Write at least 10 characters" | "Everyone who can see the brief sees question and answer" |

### FRL-S07 Proposal

| Aspect | Specification |
| --- | --- |
| Route, layout | `/freelance/proposals/{proposalId}` · LT-FORM, autosave, brief beside it |
| Purpose, access | Propose approach, milestones and price · `freelance.proposal.submit` |
| Path | From FRL-S06 → FRL-S17 |
| Sections | Approach; milestones; proof; money summary: "You receive", tax that may be withheld, "The client pays"; submit |
| Data · actions | FRL-E03 · FRL-P16, FRL-P17, FRL-P18, FRL-P19 |
| States | Brief closed while writing: "This brief closed. Your draft is kept so that you can reuse it". Result: "The client chose another proposal. Reason: dates" |
| Features | FRL-F03 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FRL-S07.approach | How will you do it? | Rich text | Yes | — | 100–5,000 | "Write at least 100 characters" | — |
| FRL-S07.milestones | Milestones: title, price, due date, criteria | Repeating group | Yes | One, with the brief's criteria | 1–20; price > 0; dates in order | "Add a price and a date to each milestone" | Total is calculated |
| FRL-S07.answers | Answers to the client | As asked | As asked | — | ≤ 1,000 each | — | — |
| FRL-S07.project_ids | Projects | Picker | No | — | ≤ 6 | — | — |
| FRL-S07.evidence_ids | Evidence | Picker | No | — | ≤ 6 | — | — |
| FRL-S07.valid_until | Valid until | Date | Yes | + 30 days | 7–60 days ahead | "Choose a date 7 to 60 days ahead" | — |

### FRL-S08 Compare proposals

| Aspect | Specification |
| --- | --- |
| Route, layout | `/briefs/{briefId}/proposals`, `/o/{org}/briefs/{briefId}/proposals` · LT-LIST, then comparison (PAT-13) |
| Purpose, access | Choose on scope, proof and price · `freelance.proposal.read` |
| Path | From FRL-S19 → FRL-S09 |
| Sections | List in order of arrival with sort; compare up to four: approach, milestones, total for the client, dates, evidence, reviews, open questions; "Shortlist", "Select", "Not selected" with a reason |
| Data · actions | FRL-E03 · FRL-P20, FRL-P21 |
| States | Empty: "Proposals appear here. Inviting three freelancers often helps" with "Invite" |
| Extras | Small: two at a time, swipe with buttons. Accessibility: a table with row and column headers. Analytics: `proposal_compared` with the number |
| Features | FRL-F03 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FRL-S08.reason | Reason | Select | If not selected | — | Price, dates, approach, experience, other | "Choose a reason. The freelancer sees it" | — |

### FRL-S09 Contract terms

| Aspect | Specification |
| --- | --- |
| Route, layout | `{contract}/terms` · LT-FORM with version comparison (CMP-57) |
| Purpose, access | Agree on one text · both parties; signing with `freelance.contract.accept` and step-up |
| Path | From FRL-S08, FRL-S02 → FRL-S18, FRL-S10 |
| Sections | Scope; milestones; acceptance; rights and confidentiality with a one-line meaning for each choice; client input; money summary for both; notice "This is not legal advice"; signatures |
| Data · actions | FRL-E04, FRL-E05 · FRL-P25, FRL-P26, FRL-P27, FRL-P28 |
| States | "(Name) signed version 2. Read it and sign, or ask for a change". Newer version: comparison before signing |
| Features | FRL-F04 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FRL-S09.scope | Scope | Rich text | Yes | From the proposal or package | 100–10,000 | "Write at least 100 characters" | — |
| FRL-S09.milestones | Milestones: title, price, due date, criteria | Repeating group | Yes | From the source | 1–20; 1–10 criteria | "Each milestone needs a price, a date and a criterion" | — |
| FRL-S09.acceptance_days | Days to accept | Number | Yes | 14 | 7–21 | "Enter 7 to 21 days" | "After reminders, no answer means accepted" |
| FRL-S09.change_rounds | Change rounds per milestone | Number | Yes | 2 | 0–10 | — | — |
| FRL-S09.client_inputs | Client provides: what, by when | Repeating group | No | From the brief | ≤ 20 | "Add a date" | Late input moves due dates |
| FRL-S09.rights | Rights in the work | Radio | Yes | Pass to the client on release | Four choices | "Choose one" | — |
| FRL-S09.licence_use | Allowed use | Text area | If licence | — | 10–1,000 | "Say what the client may do" | — |
| FRL-S09.earlier_material | Material you bring and keep | Text area | No | — | ≤ 2,000 | — | Freelancer |
| FRL-S09.portfolio_use | Freelancer may show it | Radio | Yes | After completion | After completion, after a date, no | "Choose one" | — |
| FRL-S09.portfolio_from | From | Date | If after a date | — | From today | "Choose a date" | — |
| FRL-S09.confidentiality | Confidentiality | Radio | Yes | None | None, mutual, own text | "Choose one" | — |
| FRL-S09.confidential_years | Years | Number | If mutual | 2 | 1–5 | — | — |
| FRL-S09.own_text | Own clause | Text area | If own text is chosen for rights or confidentiality | — | 20–10,000 | "Write the clause" | — |

### FRL-S10 Contract

| Aspect | Specification |
| --- | --- |
| Route, layout | `{contract}` · LT-DETAIL |
| Purpose, access | Who must do what, by when · parties with `freelance.contract.read` |
| Path | From FRL-S17, FRL-S19, notices → FRL-S11, FRL-S12, FRL-S13, FRL-S14, FRL-S16, MSG-S02, PAY-S13 |
| Sections | "Next step" with the person and date; milestones with status, money state and due date; thread; files; terms and versions; changes; people. Freelancer before funding: "Wait before you start. The money for this milestone is not secured yet" |
| Data · actions | FRL-E04, FRL-E05, FRL-E07 · FRL-P23, FRL-P24, FRL-P30, FRL-P31, FRL-P34, FRL-P38 |
| States | Bank review: "The client's bank is checking this payment. The money stays held"; then "Money secured again" or "The bank returned the money to the client". Late: the options of FRL-B13 or FRL-B14 for the affected side. Outside payment in the thread: warning with what is lost and "Report" |
| Extras | Small: next step fixed at the top. Analytics: `contract_step_done` with the step code |
| Features | FRL-F04, FRL-F05 |

### FRL-S11 Delivery and acceptance

| Aspect | Specification |
| --- | --- |
| Route, layout | `{contract}/milestones/{milestoneId}` · LT-DETAIL; criteria beside files |
| Purpose, access | Deliver and accept against criteria · `freelance.milestone.submit`; `freelance.milestone.accept` with step-up |
| Path | From FRL-S10 → FRL-S10 |
| Sections | Criteria with note and state; files and links; rounds left; time left "Accept or answer by 2027-03-16, 18:00 IST. Without an answer it is accepted and paid"; "Accept and release INR 40,000", "Ask for changes" |
| Data · actions | FRL-E05, FRL-E06 · FRL-P35, FRL-P36, FRL-P37 |
| States | File not safe: "One file did not pass the safety check. The delivery counts after you replace it". Accepted automatically: the record says so with the reminder times |
| Extras | Accessibility: time left is text, not only a bar, and is not announced repeatedly |
| Features | FRL-F04 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FRL-S11.files | Files | File | One of files or links | — | ≤ 20 with links; 500 MB each | "Add a file or a link" | — |
| FRL-S11.links | Links | URL list | One of files or links | — | ≤ 20 with files | "Enter a link that starts with https" | — |
| FRL-S11.criteria_notes | How is each criterion met? | Text per criterion | Yes | — | 5–500 | "Add a note for criterion (n)" | — |
| FRL-S11.note | Note | Text area | No | — | ≤ 3,000 | — | — |
| FRL-S11.unmet_criteria | Which criteria are not met? | Checkbox list | To ask for changes | — | ≥ 1 | "Choose at least one criterion" | Outside the list: change request |
| FRL-S11.change_note | What should change? | Text area | To ask for changes | — | 20–3,000 | "Write at least 20 characters" | — |
| FRL-S11.confirm_amount | Release INR (amount) to (name) | Checkbox | To accept | Off | Must be on | "Confirm the amount" | "This can't be undone" |

### FRL-S12 Change or end

| Aspect | Specification |
| --- | --- |
| Route, layout | `{contract}/changes/new`, `{contract}/changes/{changeId}` · LT-FORM |
| Purpose, access | Change terms or end by agreement · `freelance.contract.accept`; accepting with step-up |
| Path | From FRL-S10 → FRL-S10, FRL-S14 |
| Sections | Kind; fields for that kind; old and new side by side; effect on money and dates; time to answer |
| Data · actions | FRL-E07 · FRL-P29, FRL-P30, FRL-P38 |
| States | "No answer by 2027-03-09 means no change". Ending with money held: "Without agreement by 2027-03-16 a dispute opens". Ending with no money held and no delivery waiting: "Without an answer by 2027-03-16 you can end the contract alone", then "End contract" |
| Features | FRL-F04, FRL-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FRL-S12.kind | What do you want to change? | Radio | Yes | — | Scope, price, date, add or remove a milestone, split the money, pause, end | "Choose one" | — |
| FRL-S12.milestone_id | Milestone | Select | By kind | From the page | Not final | "Choose a milestone" | — |
| FRL-S12.new_value | New scope, price or date | By kind | By kind | Present value | As in FRL-S09; differs from the present | "Nothing has changed yet" | Price only before funding |
| FRL-S12.to_freelancer | To the freelancer | Money | Split, end | — | 0 to held price | "The two amounts must add up to (held price)" | — |
| FRL-S12.to_client | Back to the client | Money | Split, end | Rest | Calculated | — | The matching part of the fee goes back too |
| FRL-S12.reason | Reason | Text area | Yes | — | 10–1,000 | "Give a reason" | — |

### FRL-S13 Secure money

| Aspect | Specification |
| --- | --- |
| Route, layout | `{contract}/milestones/{milestoneId}/secure` · LT-FOCUS, then PAY checkout (PAT-17) |
| Purpose, access | Put the milestone money into protected holding · client with `freelance.milestone.secure` and step-up |
| Path | From FRL-S10 → PAY checkout → FRL-S10 |
| Sections | Price summary (CMP-49): price for the freelancer, 10% fee (config), tax, total; "Held by (partner), not by TalentSphere"; when it is released or returned; option to add the next two milestones |
| Data · actions | FRL-E05, PAY-E16 · FRL-P33, FRL-P34 |
| States | Waiting: "We are waiting for the bank. Don't pay again". Failed: "The payment was not completed. No money was taken". No partner: "Protected payment is not available for this country". A client that is not a verified organization and has not passed an identity check is asked to pass it before securing money for the first time (FRL-B02) |
| Features | FRL-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FRL-S13.also_milestone_ids | Also secure | Checkbox list | No | Off | ≤ 2, planned | — | Never preselected |

### FRL-S14 Dispute

| Aspect | Specification |
| --- | --- |
| Route, layout | `{contract}/disputes/{disputeId}` · LT-DETAIL; opening form LT-FORM |
| Purpose, access | Settle with evidence and known dates · parties with `freelance.dispute.create` |
| Path | From FRL-S10, FRL-S12 → FRL-S10 |
| Sections | Timeline with every deadline; both statements; evidence; offers with "Accept" and "Offer another split"; decision with a reason per criterion; "Ask for a second decision" with its last day; "You keep every right outside TalentSphere" |
| Data · actions | FRL-E08 · FRL-P39, FRL-P40, FRL-P41, FRL-P42, FRL-P43, FRL-P44 |
| States | Opened: "The money stays held. (Name) has until 2027-03-12, 18:00 IST to answer". Missed answer: "Our team now reviews what is here. Missing the date does not decide the case" |
| Extras | Accessibility: deadlines as text with date and time zone |
| Features | FRL-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FRL-S14.reason | What is wrong? | Radio | Yes | — | Seven reasons | "Choose one" | — |
| FRL-S14.criteria | Which criteria? | Checkbox list | If not as agreed | — | ≥ 1 | "Choose at least one criterion" | — |
| FRL-S14.text | What happened? | Text area | Yes | — | 100–5,000 | "Write at least 100 characters" | Also for the answer |
| FRL-S14.file_ids | Evidence | File | No | — | 20 × 50 MB | "Remove a file or choose a smaller one" | — |
| FRL-S14.to_freelancer | Fair for the freelancer | Money | Yes | — | 0 to held price | "Enter 0 to (held price)" | The rest goes to the client |

### FRL-S15 Staff decision

| Aspect | Specification |
| --- | --- |
| Route, layout | Staff host `/cases/work-disputes/{disputeId}` · LT-DETAIL: criteria, deliveries, statements in columns |
| Purpose, access | Decide on facts · `freelance.dispute.decide` with step-up and reason |
| Path | From TRS-S04 filtered to work disputes → [next] next case in TRS-S04, or TRS-S04 when none waits; the decision appears on FRL-S14 and FRL-S10 for both sides |
| Sections | Queue by due date; signed criteria beside deliveries; dates and reminders; contract thread; statements; hide personal data of others; decision; second person; review by another analyst |
| Data · actions | FRL-E08 · FRL-P40, FRL-P45, FRL-P46, FRL-P47 |
| States | Same person: "You took part in this decision, so another person must act". Above the limit: "A second person must approve before money moves" |
| Extras | Small: read only |
| Features | FRL-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FRL-S15.reasons | Each criterion: met or not, and why | Group | Yes | — | 20–1,000 each | "Give a reason for criterion (n)" | Parties read it |
| FRL-S15.to_freelancer | To the freelancer | Money | Yes | — | 0 to held price | "The two amounts must add up to (held price)" | — |
| FRL-S15.to_client | To the client | Money | Yes | Rest | Calculated | — | — |
| FRL-S15.note | Note for the second person | Text area | On approve or return | — | 10–1,000 | "Write a note" | Internal |

### FRL-S16 Finish and review

| Aspect | Specification |
| --- | --- |
| Route, layout | `{contract}/finish` · LT-FORM |
| Purpose, access | Confirm skills, choose disclosure, review · client and freelancer, `freelance.review.create` |
| Path | From FRL-S10 → FRL-S10 |
| Sections | Client: skills seen, how to be named; both: ratings, text, private note; "Hidden until both are in, or until (date)"; after publication the one public answer |
| Data · actions | FRL-E04, FRL-E09 · FRL-P32, FRL-P48, FRL-P49, FRL-P50 |
| States | "Your review is in. Both open on 2027-04-20 at the latest" |
| Features | FRL-F04, FRL-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FRL-S16.skill_ids | Skills you saw | Skill picker | No | Contract skills, off | ≤ 10 | — | Client; becomes evidence E2 |
| FRL-S16.disclosure | How may the freelancer mention you? | Radio | Client | — | By name, "Client in (industry)", not at all | "Choose one" | — |
| FRL-S16.ratings | Rate each point | Radio 1–5 | Yes | — | Three points | "Answer each point" | — |
| FRL-S16.text | Public review | Text area | No | — | 30–1,500, no contact details | "Write at least 30 characters or leave it empty" | — |
| FRL-S16.private_note | Only for TalentSphere | Text area | No | — | ≤ 1,000 | — | — |
| FRL-S16.reply | Your answer | Text area | No | — | 10–1,000 | "Write at least 10 characters" | Once |

### FRL-S17 Freelance home

| Aspect | Specification |
| --- | --- |
| Route, layout | `/freelance` · LT-DASH |
| Purpose, access | Next step in work and proposals · `freelancer` |
| Path | From IDN-S09 context switcher → FRL-S03, FRL-S05, FRL-S07, FRL-S10, PAY-S11 |
| Sections | Due now; contracts; proposals by state with limit "7 of 20 open"; services; money secured, on its way and paid from PAY; yearly export |
| Data · actions | FRL-E01, FRL-E03, FRL-E04 · FRL-P22, FRL-P23, FRL-P54 |
| States | Empty: "Publish a service or answer a brief. Start only when the money is secured." |
| Features | FRL-F01, FRL-F03, FRL-F05 |

### FRL-S18 Team

| Aspect | Specification |
| --- | --- |
| Route, layout | `{contract}/team` · LT-FORM |
| Purpose, access | Members, roles, shares · lead with `freelance.team.manage`; members; client sees roles |
| Path | From FRL-S09 → FRL-S09 |
| Sections | Members; shares per milestone with running sum; agreements; own share and what it is in money; client's view (PAT-28) |
| Data · actions | FRL-E04 · FRL-P52, FRL-P53 |
| States | "Waiting for (name) to agree. You can't sign before that" |
| Features | FRL-F08 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FRL-S18.member | Member | Person picker | Yes | — | 2–15 in total, adults | "Add at least one more person" | — |
| FRL-S18.role | Role | Text | Yes | — | 2–80 | "Enter a role" | Client sees it |
| FRL-S18.share | Share in percent | Decimal | Not for agencies | Equal | Sum 100.00 | "The shares add up to 98.5%. They must be 100%" | — |

### FRL-S19 My briefs

| Aspect | Specification |
| --- | --- |
| Route, layout | `/briefs/mine`, `/o/{org}/briefs` · LT-LIST |
| Purpose, access | The client's side of all work · `freelance.brief.manage` |
| Path | From PLT-S03, [rail] Hiring through REC-S01 → FRL-S04, FRL-S08, FRL-S10 |
| Sections | To do: accept, answer, secure; briefs with proposal counts; contracts; closed |
| Data · actions | FRL-E02, FRL-E04 · FRL-P13, FRL-P15, FRL-P23 |
| States | Empty: "Describe a piece of work and what you will accept. Freelancers answer with milestones and prices." |
| Features | FRL-F02, FRL-F04 |

## VEN screens

```mermaid
flowchart TD
  S01["VEN-S01 Ventures home"] --> S02["VEN-S02 Workspace"]
  S02 --> S03["VEN-S03 Assumption"]
  S02 --> S04["VEN-S04 Team and agreements"]
  S01 --> S05["VEN-S05 Matching preferences"]
  S05 --> S06["VEN-S06 Find people"]
  S06 --> S04
  S01 --> S07["VEN-S07 Programme and application"]
  S08["VEN-S08 Programme management"] --> S07
  S02 --> S09["VEN-S09 Showcase editor"]
  S09 --> S10["VEN-S10 Showcase"]
```

### VEN-S01 Ventures home

| Aspect | Specification |
| --- | --- |
| Route, layout | `/ventures` · LT-DASH |
| Purpose, access | Own ventures and what is next · `founder`; `ventures.venture.create` |
| Path | From IDN-S09 context switcher → VEN-S02, VEN-S05, VEN-S07, VEN-S06 |
| Sections | Requests to join; programme dates; tests that run; ventures; open programmes; "New venture" dialog |
| Data · actions | VEN-E01, VEN-E02, VEN-E05 · VEN-P01, VEN-P02, VEN-P07, VEN-P18 |
| States | Empty: "Write down one idea and the claim that worries you most. Only you can see it." |
| Features | VEN-F01, VEN-F03 |

### VEN-S02 Workspace

| Aspect | Specification |
| --- | --- |
| Route, layout | `/ventures/{ventureId}` · LT-DETAIL |
| Purpose, access | See what is known, tested and next · members; adviser reads only |
| Path | From VEN-S01 → VEN-S03, VEN-S04, VEN-S09 |
| Sections | Idea; assumptions, most risky and least certain first, with both ratings; test log; milestones from PRJ; people; "Shared with: nobody"; export; pause or close |
| Data · actions | VEN-E01, VEN-E03 · VEN-P03, VEN-P04, VEN-P05, VEN-P08, VEN-P32 (VEN-P05 also reopens: "Reopen" for the owner at closing, until the shown date) |
| States | No assumptions: "What must be true for this to work? Start with one claim." |
| Extras | Small: assumptions first |
| Features | VEN-F01 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| VEN-S02.name | Name | Text | Yes | — | 2–80 | "Enter a name" | — |
| VEN-S02.problem | Problem | Text area | Yes | — | 20–2,000 | "Describe the problem" | — |
| VEN-S02.people_affected | Who has it? | Text area | Yes | — | 10–1,000 | "Say who has this problem" | — |
| VEN-S02.first_idea | First idea | Text area | No | — | ≤ 2,000 | — | — |
| VEN-S02.stage | Stage | Select | Yes | Idea | Five stages | "Choose one" | — |
| VEN-S02.closing_note | What did you learn? | Text area | No | — | ≤ 2,000 | — | On closing |

### VEN-S03 Assumption

| Aspect | Specification |
| --- | --- |
| Route, layout | `/ventures/{ventureId}/assumptions/{assumptionId}` · LT-FORM |
| Purpose, access | Say what would prove you wrong, then test · `ventures.venture.manage` |
| Path | From VEN-S02 → VEN-S02 |
| Sections | Claim; ratings; test plan, locked once started; result and decision; earlier tests |
| Data · actions | VEN-E03 · VEN-P08, VEN-P09, VEN-P10 |
| States | Running: "Method, measure and limit are fixed until you record a result" |
| Features | VEN-F01 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| VEN-S03.claim | We believe that | Text area | Yes | — | 20–300 | "Write at least 20 characters" | — |
| VEN-S03.kind | About | Select | Yes | Problem | Six kinds | "Choose one" | — |
| VEN-S03.risk | If it is wrong, the harm is | Radio 1–5 | Yes | 3 | 1–5 | — | Ends labelled in words |
| VEN-S03.uncertainty | How unsure are you? | Radio 1–5 | Yes | 3 | 1–5 | — | — |
| VEN-S03.method | How will you test it? | Text area | To start | — | 10–1,000 | "Describe the test" | — |
| VEN-S03.measure | What will you count? | Text | To start | — | 5–200 | "Say what you will count" | — |
| VEN-S03.limit | You are wrong if | Text | To start | — | 5–200 | "Say what result would prove this wrong before you start the test" | — |
| VEN-S03.result | What happened? | Text area | To finish | — | 20–3,000 | "Write at least 20 characters" | — |
| VEN-S03.outcome | The claim is | Radio | To finish | — | Supported, contradicted, unclear | "Choose one" | — |
| VEN-S03.decision | So we | Radio | To finish | — | Keep, change, drop it | "Choose one" | — |

### VEN-S04 Team and agreements

| Aspect | Specification |
| --- | --- |
| Route, layout | `/ventures/{ventureId}/team` · LT-SETTINGS |
| Purpose, access | People, and topics to settle early · members; `ventures.member.manage` to invite |
| Path | From VEN-S02, VEN-S06 → VEN-S02 |
| Sections | Members with title and role; invitations; "Show on my profile" per member; nine topics with questions, each member's mark, link; notice "A checklist, not a contract. Ask a lawyer before you sign anything"; leave; hire through Jobs (needs a verified organization) |
| Data · actions | VEN-E01, VEN-E02 · VEN-P05, VEN-P06, VEN-P07, VEN-P11 |
| States | Alone: "These topics are easier to settle before the first conflict. Invite someone, or read them now." |
| Features | VEN-F01 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| VEN-S04.person | Person or email | Person picker or email | Yes | — | Not a member; adult | "This person is already in the team" | — |
| VEN-S04.title | Role in the team | Text | Yes | — | 2–80 | "Enter a role" | — |
| VEN-S04.role | Access | Radio | Yes | Member | Member, adviser | "Choose one" | — |
| VEN-S04.is_founder | Is a founder | Checkbox | No | Off | — | — | — |
| VEN-S04.topic_state | We have | Radio per topic | No | Not discussed | Three states | — | Own mark only |
| VEN-S04.topic_link | Link to your document | URL | No | — | https | "Enter a link that starts with https" | Don't enter share percentages |

### VEN-S05 Matching preferences

| Aspect | Specification |
| --- | --- |
| Route, layout | `/ventures/people/preferences` · LT-FORM |
| Purpose, access | Say what you bring and look for, and who must not see it · `ventures.match.use` |
| Path | From VEN-S01, VEN-S06 → VEN-S06 |
| Sections | Switch with its effect in words; fields; hidden from; "This is what others see" (PAT-28) without name |
| Data · actions | VEN-E04 · VEN-P12, VEN-P13 |
| States | On: "You are visible to people who have matching on, except those you hid from" |
| Features | VEN-F02 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| VEN-S05.status | Let others find me | Switch | Yes | Off | 3 skills in the skill record | "Add three skills to your record first" | — |
| VEN-S05.intent | I | Radio | Yes | — | Have an idea, want to join one, am open | "Choose one" | — |
| VEN-S05.brings_skill_ids | I bring | Skill picker | Yes | Own skills | 1–5 | "Choose at least one skill" | — |
| VEN-S05.seeks_skill_ids | I look for | Skill picker | Yes | — | 1–5 | "Choose at least one skill" | — |
| VEN-S05.hours_per_week | Hours a week | Number | Yes | — | 2–60 | "Enter 2 to 60 hours" | — |
| VEN-S05.can_start | I can start | Radio | Yes | Not sure | Four choices | — | — |
| VEN-S05.regions | Regions | Multi-select | Yes | Profile region | 1–5 | "Choose at least one" | — |
| VEN-S05.remote_ok | Remote is fine | Checkbox | No | On | — | — | — |
| VEN-S05.languages | Languages | Multi-select | Yes | Profile | 1–5 | "Choose at least one" | — |
| VEN-S05.interests | Fields of interest | Multi-select | No | — | ≤ 5 | — | — |
| VEN-S05.about | How I like to work | Text area | No | — | ≤ 500, no names or contacts | "Remove names and contact details" | — |
| VEN-S05.hidden_from | Hide me from | Organization and person picker | No | Current employer | ≤ 100 | — | Works in both directions |

### VEN-S06 Find people

| Aspect | Specification |
| --- | --- |
| Route, layout | `/ventures/people` · LT-LIST with tabs Find, Sent, Received, Contacts |
| Purpose, access | Find someone by mutual interest · `ventures.match.use`, preference on |
| Path | From VEN-S01 → MSG-S02 thread, VEN-S04, VEN-S05 |
| Sections | Cards without name: brings, looks for, hours, region, reasons and unknowns (PAT-18); "I'm interested" with note; received with "Interested" and "No thanks"; contacts with names, thread, "Invite to venture", "Try a two-week project"; each received card has "Block" and "Report" |
| Data · actions | VEN-E07 · VEN-P14, VEN-P15, VEN-P16, VEN-P17 |
| States | Empty: "Nobody matches all conditions. Widening the region would show more people." Preference off: explanation and link to VEN-S05 |
| Extras | Accessibility: cards have headings by skill, not "Person 1". Analytics: `founder_interest_sent` without the other person |
| Features | VEN-F02 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| VEN-S06.note | Note | Text area | No | — | ≤ 300 | — | "They see this without your name" |

### VEN-S07 Programme and application

| Aspect | Specification |
| --- | --- |
| Route, layout | `/ventures/programmes/{programmeId}`, application at `…/apply` · LT-DETAIL, then LT-FORM, autosave |
| Purpose, access | Know the price of joining, then apply · public; `ventures.application.create` |
| Path | From VEN-S01, an organization page → VEN-S01 |
| Sections | Fee, equity request and duties first, "None" written out; for whom; criteria; dates; places; application: questions, chosen blocks with preview; status and reason; "Take the place", "Withdraw" |
| Data · actions | VEN-E05, VEN-E06 · VEN-P19, VEN-P23, VEN-P33 |
| States | Declined: "Not selected. Reason: (text). Decided by (name) on (date)". Waiting list: position |
| Features | VEN-F03 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| VEN-S07.venture_id | Venture | Select | Yes | The only one | Own, active | "Choose a venture" | — |
| VEN-S07.answers | Questions | As set | As set | — | ≤ 2,000 each | "Answer question (n)" | — |
| VEN-S07.summary_blocks | Share from your workspace | Checkbox list | Yes | None | ≥ 1 | "Choose what the programme may read" | Copied on submit |
| VEN-S07.terms_seen | I have read fee, equity request and duties | Checkbox | Yes | Off | Must be on | "Confirm that you have read them" | — |

### VEN-S08 Programme management

| Aspect | Specification |
| --- | --- |
| Route, layout | `/o/{org}/ventures/{programmeId}` · LT-FORM for set-up, LT-LIST for applications |
| Purpose, access | Run intake and cohort · `ventures.programme.manage`, `ventures.application.read`, `ventures.application.decide` |
| Path | From [rail] organization navigation, PLT-S03 for the organization → VEN-S07 |
| Sections | Set-up; applications with own score first; scores of others after own submission; decision; waiting list; cohort with events, mentor hours used; summary |
| Data · actions | VEN-E05, VEN-E06 · VEN-P20, VEN-P21, VEN-P22, VEN-P24, VEN-P25, VEN-P26 |
| States | Empty: "Applications appear here after (date)". Locked: "Criteria are fixed because the programme is open" |
| Features | VEN-F03 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| VEN-S08.title | Name | Text | Yes | — | 5–100 | "Enter at least 5 characters" | — |
| VEN-S08.description | Description | Rich text | Yes | — | 100–6,000 | "Write at least 100 characters" | — |
| VEN-S08.for_whom | For whom | Text area | Yes | — | 20–1,000 | "Say who should apply" | — |
| VEN-S08.fee | Fee | Money, or "None" | Yes | — | ≥ 0 | "Enter the fee or choose None" | — |
| VEN-S08.equity_request | Equity you ask for | Text, or "None" | Yes | — | 4–300 | "Name the equity you ask for, or choose None" | In words; not handled here |
| VEN-S08.duties | What ventures must do | Text area | Yes | — | 20–2,000 | "Describe the duties" | — |
| VEN-S08.criteria | Criteria and weight | Repeating group | Yes | Three rows | 3–10, 10–200 each; weight 1–5 | "Add at least three criteria" | — |
| VEN-S08.questions | Questions | Repeating group | No | — | ≤ 15 | — | — |
| VEN-S08.places | Places | Number | Yes | — | 1–200 | — | — |
| VEN-S08.dates | Opens, closes, results by, starts, ends | Dates | Yes | — | In this order; at least 14 days open | "Keep it open for at least 14 days" | — |
| VEN-S08.mentor_hours | Mentor hours per venture | Number | No | 0 | 0–200 | — | Booked in Mentorship |
| VEN-S08.score | Score per criterion | Radio 1–5 | To submit | — | Each criterion | "Score each criterion" | Reviewer |
| VEN-S08.score_note | Note | Text area | No | — | ≤ 1,000 | — | Reviewer |
| VEN-S08.decision | Decision | Radio | To decide | — | Accept, waiting list, decline | "Choose one" | — |
| VEN-S08.reason | Reason | Text area | To decide | — | 20–1,000 | "Give a reason. The venture reads it" | — |

### VEN-S09 Showcase editor

| Aspect | Specification |
| --- | --- |
| Route, layout | `/ventures/{ventureId}/showcase` · LT-FORM, autosave, preview (PAT-28) |
| Purpose, access | Show progress to chosen people · `ventures.showcase.share` |
| Path | From VEN-S02 → VEN-S10 |
| Sections | Blocks; members to name with their agreement; audience; readers who opened it; updates; stop sharing |
| Data · actions | VEN-E08 · VEN-P27, VEN-P28, VEN-P29, VEN-P31 |
| States | Refused text: marked words and "Showcase pages can't state amounts sought, valuations or share offers" |
| Features | VEN-F04 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| VEN-S09.title | Title | Text | Yes | Venture name | 5–80 | "Enter at least 5 characters" | — |
| VEN-S09.blocks | Blocks | Ordered list | Yes | Problem | 1–12; no investment content | "Remove the marked text" | Move by menu or drag |
| VEN-S09.audience | Who can see it? | Radio | Yes | People I name | People I name, anyone with the link, everyone | "Choose one" | — |
| VEN-S09.readers | People | Person picker | If named | — | 1–200 | "Add at least one person" | — |
| VEN-S09.link_days | Link works for | Number | If link | 30 days | 1–180 | — | — |
| VEN-S09.update_text | Update | Text area | No | — | 20–2,000 | "Write at least 20 characters" | Goes to followers |

### VEN-S10 Showcase

| Aspect | Specification |
| --- | --- |
| Route, layout | `/ventures/showcases/{id}` or link with token · LT-DETAIL |
| Purpose, access | Read, follow, offer help · by audience |
| Path | From [link] a share or link with a token, VEN-S09 → MSG-S04, which sends a message request; [return] the referring page |
| Sections | Blocks; team who agreed; "Stated by the founders, not verified" beside figures and supporter names; "The founders can see that you opened this" for named readers; follow; offer help; report. No invest, pledge or donate control |
| Data · actions | VEN-E08 · VEN-P30, VEN-P31 |
| States | Withdrawn: "This page is no longer shared" |
| Features | VEN-F04 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| VEN-S10.help_text | How can you help? | Text area | Yes | — | 20–1,000 | "Write at least 20 characters" | Sent as a message request |
