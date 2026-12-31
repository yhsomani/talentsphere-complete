# Screens: jobs and recruitment

Screens of JOB and REC. Layout codes, default states, field defaults, accessibility and analytics rules are in the [screen specifications](../../03-experience/SCREEN_SPECIFICATIONS.md). Patterns (PAT) are in the [UX specification](../../03-experience/UX_SPECIFICATION.md), components (CMP) in the design system, addresses in the [information architecture](../../03-experience/INFORMATION_ARCHITECTURE.md). Routes under `/o/{orgHandle}` need the organization context. A row that is missing from a table means that the default applies.

## JOB: Job marketplace

```mermaid
flowchart LR
  S01["JOB-S01 Job search"] --> S02["JOB-S02 Job page"]
  S07["JOB-S07 Suggested jobs"] --> S02
  S03["JOB-S03 Saved jobs and alerts"] --> S02
  S02 --> S04["JOB-S04 Apply"]
  S02 --> S11["JOB-S11 Referrals"]
  S11 --> S04
  S04 --> S06["JOB-S06 Application detail"]
  S05["JOB-S05 My applications"] --> S06
  S02 --> S08["JOB-S08 Employer reviews"]
  S08 --> S09["JOB-S09 Write a review"]
  S02 --> S10["JOB-S10 Pay insight"]
  S12["JOB-S12 Job posts"] --> S13["JOB-S13 Post editor"]
  S13 --> S14["JOB-S14 Post overview"]
  S13 -. held .-> S17["JOB-S17 Post review, staff"]
  S14 --> S15["JOB-S15 Promote"]
  S12 --> S16["JOB-S16 Channels and import"]
```

### JOB-S01 Job search

| Aspect | Specification |
| --- | --- |
| Route | `/jobs` |
| Purpose | Find open jobs that meet hard needs |
| Persona and access | Everyone; UJ-02, UJ-03, UJ-04, UJ-27 |
| Reached from / leads to | [rail] Work, Jobs; PLT-S04, [link] links / JOB-S02, JOB-S03, CAM-S01, JOB-S07, PRO-S12 |
| Layout | LT-LIST: filters left, list centre, preview right |
| Sections and components | Search fields (CMP-35), filter panel (CMP-27, PAT-02), active filter chips (CMP-32), job cards (CMP-39), Promoted label (CMP-55, PAT-19), order note, "Create alert" |
| Data | JOB-E01, JOB-E02, JOB-E03, JOB-E10 |
| Actions | Search and filter JOB-P12; save or hide JOB-P15; create alert JOB-P18; open |
| Validation | "Pay at least" needs an amount and a currency; a radius needs a city |
| Loading, empty, error, success | Empty: "No open jobs match all your filters. 'Within 25 km' removes the most. Widen it, or get an alert when a job appears." Search down: "Search is limited at the moment. These are the newest jobs." |
| Small screen | Filters in a sheet with "Show 42 jobs"; no preview |
| Accessibility extras | Result count in a polite live region; "Promoted" read before the title; list is an ordered list |
| Analytics events | `job_search_run`, `job_filter_changed`, `job_card_opened`, `job_hidden` |
| Features | JOB-F02, JOB-F04, JOB-F10 |

The filter fields and their defaults are the table under JOB-F02. Each filter is a query parameter of JOB-P12 with the same name and is not stored, except in an alert.

### JOB-S02 Job page

| Aspect | Specification |
| --- | --- |
| Route | `/jobs/{jobId}/{slug}` |
| Purpose | Decide whether to apply |
| Persona and access | Everyone; fit for signed-in adults |
| Reached from / leads to | JOB-S01, JOB-S03, JOB-S07, links / JOB-S04, JOB-S08, JOB-S10, JOB-S11, ORG-S10 |
| Layout | LT-DETAIL: header, main text, side column with fit and employer facts |
| Sections and components | Summary with pay or "Pay not stated" on old posts; "Apply"; description; requirements; selection steps and reply time; benefits; "Ask for adjustments" contact; fit (CMP-38, PAT-18); employer facts and reply record; "Confirmed open on"; registration reference for work abroad; report and share |
| Data | JOB-E01, JOB-E02, ORG page data |
| Actions | Read JOB-P13; fit JOB-P14; save JOB-P15; apply JOB-P22; "Set as my goal" (CAR-F01); ask for a referral JOB-P43 (shown only when the employer allows referrals); report (CMP-48) |
| Loading, empty, error, success | No profile data: "Add your skills to see what you already meet." Closed: "This job closed on 9 February 2027. Here are open jobs like it." Fit error: "We could not compare your profile now. You can still apply." |
| Small screen | "Apply" fixed at the bottom; fit is a section after the summary |
| Accessibility extras | Fit values as text with a symbol; each reason linked to its requirement |
| Analytics events | `job_viewed`, `job_fit_opened`, `job_apply_started`, `job_shared` |
| Features | JOB-F03, JOB-F11 |

### JOB-S03 Saved jobs and alerts

| Aspect | Specification |
| --- | --- |
| Route | `/jobs/saved` (tabs Saved, Alerts, Hidden) |
| Purpose | Return to jobs and control alerts |
| Persona and access | Signed-in adults, own data |
| Reached from / leads to | JOB-S01, digests / JOB-S02 |
| Layout | LT-LIST without preview |
| Sections and components | Rows (CMP-25) with note, closing date and "Changed since you saved it"; alert rows with switch (CMP-09) and pace; dialog "Alert" (CMP-17) |
| Data | JOB-E03, JOB-E04 |
| Actions | JOB-P16, JOB-P17, JOB-P18, JOB-P19, JOB-P20, JOB-P21, JOB-P15 (note) |
| Loading, empty, error, success | Saved: "Save a job to compare it later. We remind you before it closes." Alerts: "Turn a search into an alert and we tell you about new jobs." |
| Analytics events | `alert_created`, `alert_paused`, `saved_job_removed` |
| Features | JOB-F04 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| JOB-S03.note | Private note | Text area | No | Empty | 500 | "Shorten the note to 500 characters" | Only you see it |
| JOB-S03.name | Name | Text | Yes | From the filters | 1 to 80 | "Give the alert a name" | JOB-E04 |
| JOB-S03.criteria | Search | Filter summary | Yes | Current search | At least one filter or word | "Add a role, skill or place, so that the alert is useful" | Edit opens JOB-S01 |
| JOB-S03.pace | How often | Radio group | Yes | Daily | List | — | As they appear, daily, weekly |
| JOB-S03.channels | Send to | Checkboxes | Yes | In the app | At least one; consent for each | "Choose where we send the alert" | Email and push open the consent step (PAT-15) |

### JOB-S04 Apply

| Aspect | Specification |
| --- | --- |
| Route | `/jobs/{jobId}/{slug}/apply` |
| Purpose | Send one complete application that the person has checked |
| Persona and access | Signed-in adults |
| Reached from / leads to | JOB-S02, JOB-S11, REC-S20 / JOB-S06, PRO-S06 |
| Layout | LT-FORM in four steps: You, Proof, Questions, Check and send (CMP-16, PAT-04) |
| Sections and components | Autosave (PAT-05); résumé picker; evidence list with badges (CMP-36, PAT-20); questions; full preview (PAT-28); sharing notice (PAT-15) |
| Data | JOB-E05, JOB-E06, PRO-E05, PRO-E06, SKL-E05 |
| Actions | JOB-P22, JOB-P25, JOB-P26, JOB-P27, JOB-P29 |
| Validation | On each step and before the preview |
| Loading, empty, error, success | No evidence: "You have no evidence for these skills yet. You can apply without it." Post changed: "The employer changed this job on 12 January: city, start date." Sent: "Your application was sent. Example Foods plans to answer by 26 January." Preview, before "Submit": "If you withdraw later, the employer's access stops, but what was already read cannot be undone." and "The employer keeps a record that you applied, the dates, and its notes, scorecards and decisions for the retention time." Where a file is added: "Remove personal data of other people before you send it." |
| Small screen | One step at a time; the preview is a page of its own |
| Accessibility extras | Step and total in the title; the preview uses headings; no time limit |
| Analytics events | `application_step_completed`, `application_submitted`, `application_left` (step only) |
| Features | JOB-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| JOB-S04.display_name | Name | Text | Yes | Profile name | 1 to 200 | "Enter your name" | Snapshot only |
| JOB-S04.email | Email | Email | One contact | Account email | Verified | "Choose a verified email or phone" | `contact` |
| JOB-S04.phone | Phone | Phone | One contact | Empty | E.164 | "Enter the number with its country code" | `contact` |
| JOB-S04.resume_version_id | Résumé | Picker or file | If the post asks | Preferred version | PDF or DOCX, 10 MB | "Add a résumé. This employer asks for a file" | Upload through PAT-11 |
| JOB-S04.profile_section_ids | Profile sections to send | Checkboxes | No | None selected | — | — | Each opens a preview |
| JOB-S04.evidence_ids | Evidence to send | List with checkboxes | No | None selected | At most 10 | "Choose at most 10 items" | Suggestions are marked, not selected |
| JOB-S04.cover_note | Note to the employer (optional) | Text area | No | Empty | 3,000 | "Shorten the note to 3,000 characters" | AI draft (CMP-45) from R2, labelled |
| JOB-S04.work_links | Links to your work (optional) | URL list | No | Empty | At most 5, `https` | "Enter a full https address" | Safety check |
| JOB-S04.answers | The employer's questions | By question type | As stated | Empty | Type and limits of the question | "Answer this question to continue" | Knock-out: "This answer matters for the job. A person checks it." |
| JOB-S04.notice_accepted | "I send this content to Example Foods for this job" | Checkbox | Yes | Not ticked | Must be ticked | "Confirm that you want to send this content" | Text names receiver, purpose and retention |

### JOB-S05 My applications

| Aspect | Specification |
| --- | --- |
| Route | `/applications` |
| Purpose | See what needs action and what is waiting |
| Persona and access | Signed-in adults, own data |
| Reached from / leads to | [rail] Work, Applications; PLT-S01 / JOB-S06, REC-S08, REC-S12, CAR-S10 |
| Layout | LT-LIST grouped: Needs your action, With the employer, Finished, Drafts |
| Sections and components | Rows (CMP-25) with job, employer, status label (CMP-32), next step and date |
| Data | JOB-E05 |
| Actions | JOB-P23, JOB-P29 |
| Loading, empty, error, success | Empty: "Your applications appear here with their real status. Find a job to start." |
| Analytics events | `applications_group_opened` |
| Features | JOB-F06 |

### JOB-S06 Application detail

| Aspect | Specification |
| --- | --- |
| Route | `/applications/{applicationId}` |
| Purpose | Understand the status and act |
| Persona and access | The candidate |
| Reached from / leads to | JOB-S05, notifications / REC-S08, REC-S12, ASM-S08 for a test, MSG-S02 for messages, CAR-S09, PLT-S20, PRJ-S03 |
| Layout | LT-DETAIL: status and next step, then tabs What you sent, Messages, Job |
| Sections and components | Status timeline (CMP-41, PAT-22) with the wording table of the features part; reply date; thread (CMP-53); snapshot; feedback; "Ask for adjustments"; voluntary equality questions; dialogs "Withdraw", "Ask to delete", "Ask for a review of the decision"; "Withdraw the adjustment request"; "Download a copy" of what was sent; "Replace file", shown only while the employer has not opened the application and no replacement was made |
| Data | JOB-E05, JOB-E06, REC data through JOB |
| Actions | JOB-P24, JOB-P28, JOB-P52, JOB-P53, REC-P17, REC-P57, apply again JOB-P22, review request REC-P73, answered by REC-P30, JOB-P29 (own copy of a finished application), JOB-P55 |
| Validation | Reminder only 3 days after the reply date |
| Loading, empty, error, success | Late: "The employer planned to answer by 26 January. That date has passed." Withdrawn: "You withdrew. The employer can no longer open your résumé." Organization restricted: "This employer is under review. Do not pay or send documents." Too late to replace: "The employer has opened your application, so the file cannot be changed." Review asked: "You asked for a review on 14 January. Another person will answer." Test invitation ended: "Your test invitation ended on 14 January." with the new date if extended, or the reason if cancelled. Ended by the platform: "This application closed without a decision." |
| Accessibility extras | Timeline is a list with dates; status changes announced |
| Analytics events | `application_withdrawn`, `application_reminder_sent`, `adjustment_requested` |
| Features | JOB-F06, REC-F05, REC-F12 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| JOB-S06.withdraw_reason | Reason (optional) | Select | No | Not said | List | — | Counted only for groups |
| JOB-S06.join_pool | "Example Foods may contact me about other jobs" | Checkbox | No | Not ticked | — | — | Separate consent |
| JOB-S06.adjustment_for | For | Radio group | Yes | Interview | Interview or test | "Choose what you need this for" | Tests go to ASM |
| JOB-S06.needs | What helps you | Checkboxes | Yes | None | At least one | "Choose at least one, or Other" | REC-E15 |
| JOB-S06.request_text | More detail (optional) | Text area | No | Empty | 2,000 | "Shorten the text to 2,000 characters" | "You do not need to name a condition" |
| JOB-S06.equality_answers | Equality questions (optional) | Radio groups | No | None | Each has "Prefer not to say" | — | "The employer never sees your answers." REC-E16 |
| JOB-S06.review_text | Why should this be looked at again? | Text area | Yes | Empty | 20 to 2,000 | "Tell us in at least 20 characters" | `review_request` of REC-E08 |
| JOB-S06.replacement_file | New résumé file | Picker or file | Replace | None | PDF or DOCX, 10 MB; once | "Choose a PDF or DOCX of up to 10 MB" | "You can replace the file once" |

### JOB-S07 Suggested jobs

| Aspect | Specification |
| --- | --- |
| Route | `/jobs/suggested` |
| Purpose | See a few jobs with reasons, and correct them |
| Persona and access | Signed-in adults |
| Reached from / leads to | Home, JOB-S01 / JOB-S02 |
| Layout | LT-LIST without filters |
| Sections and components | Job cards with up to 3 reasons and one gap (PAT-18); "Not this kind" menu; signals used, with "Reset" |
| Data | JOB-E01, PLT-E06 |
| Actions | JOB-P30, JOB-P31, JOB-P15 |
| Loading, empty, error, success | No consent: "These jobs are not personalized. Turn on suggestions to use your goal and skills." Empty: "Add a goal or three skills to get suggestions." |
| Analytics events | `suggestion_opened`, `suggestion_rejected` |
| Features | JOB-F07 |

### JOB-S08 Employer reviews

| Aspect | Specification |
| --- | --- |
| Route | `/organizations/{orgHandle}/reviews`; employer view `/o/{orgHandle}/page/reviews` |
| Purpose | Read confirmed experiences; for the employer, reply or report |
| Persona and access | Everyone; reply with `jobs.employer_review.respond` |
| Reached from / leads to | Organization page, JOB-S02 / JOB-S09 |
| Layout | LT-LIST |
| Sections and components | Topic averages with counts; reviews newest first with "Confirmed employee" or "Confirmed candidate"; reply; report (CMP-48); how reviews work |
| Data | JOB-E07 |
| Actions | JOB-P32, JOB-P36, JOB-P56 |
| Loading, empty, error, success | Empty: "No reviews yet. People who worked or interviewed here can write one." Under the floor: "Averages appear from 10 reviews." Employer, refused reply: "Your reply was not published." with the rule and "Edit and send again". |
| Analytics events | `review_opened`, `review_reported` |
| Features | JOB-F08 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| JOB-S08.reply_text | Public reply | Text area | Yes | Empty | 20 to 2,000 | "Write a reply of at least 20 characters" | "Do not try to name the author" |

### JOB-S09 Write a review

| Aspect | Specification |
| --- | --- |
| Route | `/organizations/{orgHandle}/reviews/new` |
| Purpose | Share an experience without being exposed |
| Persona and access | Signed-in, eligible people |
| Reached from / leads to | JOB-S08, prompt / JOB-S08 |
| Layout | LT-FORM, one page, with "What the employer sees" beside it (PAT-28) |
| Sections and components | "Yours", with Correct and Withdraw |
| Data | JOB-E07 |
| Actions | JOB-P33, JOB-P34, JOB-P35 |
| Loading, empty, error, success | Not eligible: "To review this employer, verify that you worked there or interviewed through TalentSphere." Sent: "We check your review within 3 working days. It is published without your name." Editing a published review: "Your published review stays visible until the change is approved." |
| Accessibility extras | Ratings are radio groups with words |
| Analytics events | `review_submitted` |
| Features | JOB-F08 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| JOB-S09.type | About | Radio group | Yes | By eligibility | Work or interview | "Choose what you review" | — |
| JOB-S09.ratings | Rate each topic | Radio groups | No | Not given | 1 to 5 | — | "Skip a topic you cannot judge" |
| JOB-S09.good_text | What was good? | Text area | Yes | Empty | 50 to 3,000 | "Write at least 50 characters" | Identifying text is pointed out |
| JOB-S09.improve_text | What should improve? | Text area | Yes | Empty | 50 to 3,000 | "Write at least 50 characters" | Same |
| JOB-S09.delay_days | Publish later | Select | No | Next weekly batch | 0, 30, 60, 90 days | — | Suggested for small employers |

### JOB-S10 Pay insight

| Aspect | Specification |
| --- | --- |
| Route | `/pay` |
| Purpose | See pay figures and their limits |
| Persona and access | Everyone; adding pay needs sign-in |
| Reached from / leads to | JOB-S02, JOB-S13, offer comparison / JOB-S01 |
| Layout | LT-DASH |
| Sections and components | Role, place and experience selectors; two separate ranges, posts and reports, each with chart and table (CMP-54, CMP-26); source, count, period, method; "Add your pay" dialog; "Yours", with Correct and Withdraw |
| Data | JOB-E08, JOB-E02 |
| Actions | JOB-P37, JOB-P38, JOB-P39 |
| Loading, empty, error, success | Suppressed: "Too few people contributed for Pune. Figures for Maharashtra are available." |
| Accessibility extras | Table is the first alternative to the chart |
| Analytics events | `pay_insight_viewed`, `pay_report_added` |
| Features | JOB-F09 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| JOB-S10.role_id | Role | Picker | Yes | Current role | Taxonomy | "Choose a role from the list" | — |
| JOB-S10.employer | Employer | Organization picker | Yes | Empty | Free text allowed, 160 | "Enter the employer" | Never shown with your figure |
| JOB-S10.city | City | Picker | Yes | Profile place | List | "Choose a city" | — |
| JOB-S10.experience_band | Experience | Select | Yes | From profile | 4 bands | "Choose your experience" | — |
| JOB-S10.base_pay | Fixed pay | Money | Yes | Empty | Country limits | "Check the amount and the period" | — |
| JOB-S10.period | For each | Select | Yes | Year | List | — | — |
| JOB-S10.variable_pay_yearly | Variable pay in a year (optional) | Money | No | Empty | Same currency | "Use the same currency" | — |
| JOB-S10.pay_year | Year | Select | Yes | This year | Last 3 years | "Choose one of the last 3 years" | — |

### JOB-S11 Referrals

| Aspect | Specification |
| --- | --- |
| Route | `/referrals` (tabs Asked, Received, Given) |
| Purpose | Ask for and give accountable referrals |
| Persona and access | Signed-in adults; giving needs membership of the employer |
| Reached from / leads to | JOB-S02, notifications / JOB-S04 |
| Layout | LT-LIST with detail |
| Sections and components | Person cards (CMP-56); statement preview; dialogs "Ask" and "Refer" |
| Data | JOB-E09 |
| Actions | JOB-P43, JOB-P44, JOB-P45, JOB-P49 |
| Loading, empty, error, success | Asked: "Ask someone who knows your work at a company you want to join." Declined: "Not able to refer you." Off: "This employer does not take referrals." |
| Analytics events | `referral_requested`, `referral_given` |
| Features | JOB-F11 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| JOB-S11.referrer_id | Ask | Connection picker | Yes | — | Connected, works there | "Choose a connection who works there" | — |
| JOB-S11.request_text | Message | Text area | Yes | Empty | 20 to 500 | "Write a short message" | — |
| JOB-S11.shared_section_ids | Profile sections they may see | Checkboxes | No | None | — | — | — |
| JOB-S11.share_outcome | "Tell the referrer how my application ends" | Checkbox | No | Not ticked | — | — | Asked before applying; can be changed |
| JOB-S11.relationship | How do you know them? | Select | Yes | Empty | List | "Choose how you know this person" | Referrer |
| JOB-S11.known_from | From | Month | Yes | Empty | Not in the future | "Enter the month you met at work" | Referrer |
| JOB-S11.known_to | To (optional) | Month | No | Empty | After From | "The end must be after the start" | Referrer |
| JOB-S11.statement | What have you seen of their work? | Text area | Yes | Empty | 50 to 1,000 | "Describe what you saw in at least 50 characters" | The candidate reads it first |
| JOB-S11.tie_declared | Family or financial tie | Radio group | Yes | None selected | List | "Answer this question" | Shown to the recruiter |

### JOB-S12 Job posts

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/jobs` |
| Purpose | See all posts, what is late and what needs attention |
| Persona and access | `jobs.posting.read` |
| Reached from / leads to | [rail] Hiring, Jobs / JOB-S13, JOB-S14, REC-S03, JOB-S16 |
| Layout | LT-LIST |
| Sections and components | Data table (CMP-26): title, state, new candidates, replies due, closing date, confirm request; limit of open posts; filters |
| Data | JOB-E01, REC-E01 |
| Actions | JOB-P02, JOB-P01, JOB-P08, JOB-P11 |
| Loading, empty, error, success | Empty: "Post your first job. You can prepare it before your organization is verified." |
| Small screen | Rows become cards |
| Analytics events | `post_created`, `post_confirmed_open` |
| Features | JOB-F01 |

### JOB-S13 Post editor

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/jobs/{jobId}/edit` |
| Purpose | Write, check and publish a post, or change a live one |
| Persona and access | `jobs.posting.create`, `jobs.posting.update`; publish with `jobs.posting.publish` |
| Reached from / leads to | JOB-S12, REC-S02 / JOB-S14, REC-S03, ASM-S06, CAM-S03, JOB-S10, SKL-S06 |
| Layout | LT-FORM: sections Job, Place, Pay, Needs, Process, Questions, Publish; checks in the side column |
| Sections and components | Autosave (PAT-05); findings with quote and suggestion (CMP-23); candidate preview (PAT-28); locked fields with a reason; notice to applicants; conflict view (PAT-23, CMP-57) |
| Data | JOB-E01, JOB-E02 |
| Actions | JOB-P01, JOB-P03, JOB-P04, JOB-P05, JOB-P06 |
| Validation | Drafts save incomplete; publishing checks everything |
| Loading, empty, error, success | Held: "Our team checks this post by 13 January, 18:00. Reason: it mentions a deposit." Published: "Your job is live." |
| Accessibility extras | Findings linked to fields and listed in the error summary (CMP-15) |
| Analytics events | `post_check_run`, `post_published`, `post_finding_shown` (rule only) |
| Features | JOB-F01, REC-F03 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| JOB-S13.title | Job title | Text | Yes | Empty | 5 to 120; no all capitals | "Enter a title of 5 to 120 characters" | — |
| JOB-S13.role_id | Standard role | Picker | Yes | Suggested from the title | Taxonomy | "Choose the closest role" | Locked after applications |
| JOB-S13.client_org_id | Client | Organization picker | Agencies | Active engagement | Engagement active | "Choose a client with an active agreement" | Locked after applications |
| JOB-S13.client_name_policy | Show the client's name | Radio group | Agencies | Shown | List | — | Or "Shared after shortlisting" |
| JOB-S13.description | About the job | Rich text | Yes | Empty | 200 to 8,000 | "Describe the job in at least 200 characters" | Fee, contact and wording checks |
| JOB-S13.responsibilities | What the person will do | Rich text | Yes | Empty | 50 to 4,000 | "List the main tasks" | — |
| JOB-S13.employment_type | Employment type | Select | Yes | Permanent | List | "Choose a type" | Locked after applications |
| JOB-S13.duration_months | Length in months | Number | Fixed term, temporary | Empty | 1 to 60 | "Enter 1 to 60 months" | — |
| JOB-S13.openings | Openings | Number | Yes | 1 | 1 to 500 | "Enter 1 to 500" | Not above the requisition |
| JOB-S13.start_by | Start by (optional) | Date | No | Empty | Today or later | "Choose a date from today" | — |
| JOB-S13.work_mode | Work mode | Radio group | Yes | On site | List | "Choose a work mode" | Applicants told on change |
| JOB-S13.locations | Work places | Place picker | Unless remote | Organization's city | 1 to 20 | "Add at least one place" | Country locked after applications |
| JOB-S13.remote_countries | People may work from | Country picker | Remote | Organization's country | At least 1 | "Choose at least one country" | — |
| JOB-S13.overseas_kind | Permission for work abroad | Radio group | Work abroad | None | Agent registration or employer permit | "Choose the kind of permission" | Hidden while the country setting blocks such posts |
| JOB-S13.overseas_number | Registration or permit number | Text | Work abroad | Empty | 5 to 60 | "Enter the number on the certificate" | Shown on the page |
| JOB-S13.overseas_file | Certificate | File | Work abroad | — | PDF, JPG, PNG, 10 MB | "Add the certificate" | Staff only |
| JOB-S13.hours_per_week | Hours a week (optional) | Number | No | Empty | 1 to 60 | "Enter 1 to 60 hours" | — |
| JOB-S13.shift | Working time | Select | Yes | Day | List | — | — |
| JOB-S13.pay_min | Pay from | Money | Yes | Empty | Above 0 | "Enter the lowest pay you would offer" | Reduction locked after applications |
| JOB-S13.pay_max | Pay to | Money | With pay from | Empty | From 1 to 2 times the lower amount | "The range is too wide. Keep the top within twice the bottom" | Link to JOB-S10 |
| JOB-S13.pay_period | For each | Select | With pay | Year | List | — | — |
| JOB-S13.variable_pay | Variable pay (optional) | Text | No | Empty | 500 | "Shorten to 500 characters" | — |
| JOB-S13.benefits | Benefits (optional) | Tag list | No | Empty | 20 of 100 | "Add at most 20 benefits" | — |
| JOB-S13.required_skills | Required skills and level | Skill picker | Yes | Suggested from the role | 1 to 10 | "Add 1 to 10 skills" | Advice above 6 |
| JOB-S13.preferred_skills | Useful skills (optional) | Skill picker | No | Empty | At most 10 | "Add at most 10 skills" | — |
| JOB-S13.experience_min_years | Experience from | Number | Yes | 0 | 0 to 40 | "Enter 0 to 40 years" | — |
| JOB-S13.experience_max_years | Experience to (optional) | Number | No | Empty | Not below From | "Must not be below the first number" | Advice: an upper limit can exclude older people |
| JOB-S13.education_level | Education needed | Select | No | No degree required | List | — | Locked after applications |
| JOB-S13.education_reason | Why is it needed? | Text | With a level | Empty | 10 to 300 | "Explain why the job needs it" | Shown on the page |
| JOB-S13.languages | Working languages | Language list | Yes | Language of the post | 1 to 5 with level | "Add a language and level" | "Native" is refused |
| JOB-S13.right_to_work_text | Right to work (optional) | Text | No | Empty | 300 | "Shorten to 300 characters" | — |
| JOB-S13.selection_steps | Steps of the process | Ordered list | Yes | From the pipeline | 1 to 8, each 3 to 80 | "Name at least one step" | Applicants told on change |
| JOB-S13.reply_within_days | You answer within | Number | Yes | 14 | 3 to 30 | "Choose 3 to 30 days" | Shown to candidates |
| JOB-S13.reapply_wait_days | Waiting time before applying again | Number | Yes | 0 | 0 to 180 | "Choose 0 to 180 days" | Longer time locked after applications |
| JOB-S13.adjustment_contact_id | Contact for adjustments | Member picker | Yes | The author | Team member | "Choose a contact person" | — |
| JOB-S13.resume_file_required | Ask for a résumé file | Switch | No | Off | — | — | — |
| JOB-S13.screening_questions | Questions | Question list | No | Empty | At most 10; text 10 to 300; options 2 to 10 | "Write a question of at least 10 characters" | Locked after applications |
| JOB-S13.knock_out | Needed for the job | Switch per question | No | Off | At most 3; needed answer and reason | "State the needed answer and why" | "This never rejects anyone. You check each answer" |
| JOB-S13.legal_exception | Legal basis for a restriction | Text | Only for a wording finding | Empty | 20 to 500 | "Name the law or the real need of the job" | Leads to a staff decision |
| JOB-S13.publish_at | Publish on | Date and time | No | Now | Up to 60 days ahead | "Choose a time within 60 days" | — |
| JOB-S13.closes_on | Last day to apply | Date | Yes | 30 days ahead | 1 to 90 days ahead | "Choose a day within 90 days" | End of day at the first work place |
| JOB-S13.external_connection_ids | Also publish on | Checkboxes | No | None | Connected channels | — | R4 |

### JOB-S14 Post overview

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/jobs/{jobId}/post` |
| Purpose | See versions, state and figures; pause, confirm or close |
| Persona and access | `jobs.posting.read`; actions by permission |
| Reached from / leads to | JOB-S12, JOB-S13 / JOB-S15, REC-S03, REC-S13 |
| Layout | LT-DETAIL |
| Sections and components | State banner; versions with comparison (CMP-57); views, saves, applications; channels; dialog "Close job" with the number of undecided people |
| Data | JOB-E01, JOB-E02, JOB-E11 |
| Actions | JOB-P07, JOB-P08, JOB-P09, JOB-P10, JOB-P11, JOB-P46, JOB-P47, JOB-P50 (also cancels a schedule or discards a draft) |
| Loading, empty, error, success | Close dialog: "12 people have no answer yet. Closing does not reject them." |
| Analytics events | `post_paused`, `post_closed` |
| Features | JOB-F01, JOB-F12 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| JOB-S14.close_reason | Why are you closing it? | Radio group | Yes | None | Filled, cancelled, other | "Choose a reason" | — |
| JOB-S14.undecided | People without an answer | Radio group | If any | Keep deciding | Keep deciding or answer them now | "Choose what happens next" | "Answer now" opens REC-S13 |

### JOB-S15 Promote a job

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/jobs/{jobId}/promote` |
| Purpose | Buy labelled visibility and read its results |
| Persona and access | `jobs.promotion.manage` |
| Reached from / leads to | JOB-S14 / PAY-S02; [return] JOB-S14 with the results tab |
| Layout | LT-FORM with price summary (CMP-49) |
| Sections and components | Packages, example with "Promoted" label, "What promotion does not change", refund rule, results table |
| Data | JOB-E10 |
| Actions | JOB-P40, JOB-P41, JOB-P42 |
| Loading, empty, error, success | "Promotion starts when your payment is confirmed." Scheduled: "Starts on 3 February. Cancel before then for a full refund." |
| Analytics events | `promotion_ordered`, `promotion_stopped`, `promotion_cancelled` |
| Features | JOB-F10 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| JOB-S15.package_product_id | Package | Radio group | Yes | None | Active products | "Choose a package" | Full price with tax |
| JOB-S15.starts_on | Start | Date | Yes | Today | Ends before the job closes | "The job closes before the promotion ends" | — |
| JOB-S15.audience | Show to people looking for | Role, skill and place pickers | Yes | From the post | At least one place | "Choose at least one place" | No personal traits offered |

### JOB-S16 Channels and import

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/settings/connections/jobs` |
| Purpose | Connect channels and feeds, map fields, solve problems |
| Persona and access | `jobs.distribution.manage` with step-up |
| Reached from / leads to | ORG-S07 settings, JOB-S12 / JOB-S13; [external] the hiring system or board account the organization connects (INT-53) |
| Layout | LT-SETTINGS |
| Sections and components | Connections; mapping table; last runs with new, changed, duplicate, refused, "Needs you"; side-by-side match (PAT-13) |
| Data | JOB-E11, PLT-E13 |
| Actions | JOB-P47, JOB-P48, JOB-P50 |
| Loading, empty, error, success | Empty: "Connect a hiring system to bring your jobs here without retyping." Stopped run: "This run would close 14 jobs. Check the feed before you continue." |
| Analytics events | `job_import_run`, `channel_connected` |
| Features | JOB-F12 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| JOB-S16.connection_id | Channel or feed | Select | Yes | None | Connected through PLT-F10 | "Connect the service first" | — |
| JOB-S16.feed_url | Feed address | URL | Feeds | Empty | `https`, reachable | "We could not read this address" | Stored in PLT-E13 |
| JOB-S16.field_map | Fields | Mapping table | Yes | Suggested | Title, place, pay, description | "Map the field Pay" | Stored in PLT-E13 |
| JOB-S16.open_directly | Publish items that pass all checks | Switch | No | Off | — | — | Otherwise drafts |

### JOB-S17 Post review (staff)

| Aspect | Specification |
| --- | --- |
| Route | Staff host `/cases/{caseId}` with a job post as subject |
| Purpose | Decide a held post quickly and with the rule named |
| Persona and access | `jobs.posting.review` with step-up; UJ-23 |
| Reached from / leads to | TRS-S04 / [next] next case in TRS-S04, or TRS-S04 when none waits; JOB-S14 shows the decision to the employer |
| Layout | LT-DETAIL: post with marked quotes; organization facts, earlier decisions and reference check at the side |
| Data | JOB-E01, JOB-E02, TRS-E02 |
| Actions | JOB-P51 |
| Loading, empty, error, success | Empty queue: "No posts are waiting." |
| Accessibility extras | Marked quotes have a text label with the rule |
| Analytics events | `post_review_decided` |
| Features | JOB-F01 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| JOB-S17.decision | Decision | Radio group | Yes | None | Approve, needs changes, refuse | "Choose a decision" | Actor is recorded |
| JOB-S17.rule_id | Rule | Select | Unless approve | From the finding | JOB rules | "Name the rule" | — |
| JOB-S17.text | Message to the employer | Text area | Unless approve | Template | 20 to 2,000 | "Explain what to change" | — |
| JOB-S17.reference_checked | Reference checked in the official register | Checkbox | Work abroad | Not ticked | Needed to approve | "Check the reference before approving" | — |

## REC: Recruitment

```mermaid
flowchart LR
  R01["REC-S01 Hiring home"] --> R03["REC-S03 Pipeline"]
  R02["REC-S02 Requisition"] --> R03
  R03 --> R04["REC-S04 Candidate"]
  R03 --> R05["REC-S05 Screening checks"]
  R05 --> R04
  R04 --> R06["REC-S06 Send a test"]
  R04 --> R07["REC-S07 Plan interview"]
  R07 --> R08["REC-S08 Choose interview time"]
  R07 --> R09["REC-S09 Interviews and scorecard"]
  R09 --> R10["REC-S10 Decision"]
  R04 --> R10
  R10 --> R11["REC-S11 Offer"]
  R11 --> R12["REC-S12 Offer to the candidate"]
  R11 --> R21["REC-S21 Hire handover"]
  R01 --> R13["REC-S13 Replies due"]
  R14["REC-S14 Find people"] --> R15["REC-S15 Pools and outreach"]
  R15 --> R16["REC-S16 Employer contact"]
  R19["REC-S19 Clients and submissions"] --> R20["REC-S20 Confirm submission"]
  R17["REC-S17 Hiring settings"] --> R03
  R01 --> R18["REC-S18 Hiring reports"]
```

### REC-S01 Hiring home

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}` for people with a hiring role |
| Purpose | Show what to do first today |
| Persona and access | `recruiter`, `hiring_manager`, `interviewer`, `agency_recruiter`; each sees own work |
| Reached from / leads to | IDN-S09 context switcher, IDN-S03 sign-in / REC-S03, REC-S09, REC-S11, REC-S13, CAM-S27, FRL-S19 |
| Layout | LT-DASH: list "Needs you" (replies due, checks, missing scorecards, approvals, offers ending), then open jobs |
| Data | REC-E01, REC-E04, REC-E06, REC-E07, REC-E09 |
| Actions | REC-P02, REC-P20, REC-P42 |
| Loading, empty, error, success | Empty: "Nothing is waiting for you. Your open jobs are below." |
| Analytics events | `hiring_task_opened` |
| Features | REC-F02, REC-F08 |

### REC-S02 Requisition

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/requisitions`, `/o/{orgHandle}/requisitions/{requisitionId}` |
| Purpose | Agree need, pay band and team; approve |
| Persona and access | `recruitment.requisition.read`; edit, approve and team by permission; UJ-15 |
| Reached from / leads to | [rail] Hiring, Requisitions; PLT-S01 approval notice / JOB-S13 |
| Layout | LT-LIST; one record in LT-FORM with the approval timeline (CMP-41) |
| Data | REC-E01, REC-E02 |
| Actions | REC-P01, REC-P02, REC-P03, REC-P04, REC-P05, REC-P06, REC-P07, REC-P69, REC-P36 |
| Loading, empty, error, success | Empty: "Ask for a role here. After approval you can post it without retyping." Own request: "You asked for this role, so someone else must approve it." |
| Analytics events | `requisition_submitted`, `requisition_decided` |
| Features | REC-F01 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| REC-S02.title | Role title | Text | Yes | Empty | 5 to 120 | "Enter a title of 5 to 120 characters" | — |
| REC-S02.role_id | Standard role | Picker | Yes | Suggested | Taxonomy | "Choose the closest role" | — |
| REC-S02.unit_id | Unit | Tree picker | If units exist | Own unit | In scope | "Choose a unit you work for" | — |
| REC-S02.openings | Openings | Number | Yes | 1 | 1 to 500 | "Enter 1 to 500" | — |
| REC-S02.reason | Reason | Select | Yes | New need | List | "Choose a reason" | — |
| REC-S02.reason_text | Explain the need | Text area | Yes | Empty | 20 to 1,000 | "Explain in at least 20 characters" | — |
| REC-S02.pay_band_min | Pay band from | Money | Yes | Empty | Above 0 | "Enter an amount" | Class P3 |
| REC-S02.pay_band_max | Pay band to | Money | Yes | Empty | Not below From | "Must not be below the first amount" | Class P3 |
| REC-S02.pay_period | For each | Select | Yes | Year | List | — | — |
| REC-S02.target_start_on | Wanted start (optional) | Date | No | Empty | Today or later | "Choose a date from today" | — |
| REC-S02.team | Hiring team | Member list with role | Yes | Requester | 1 to 30, one recruiter | "Add at least one recruiter" | REC-E02 |
| REC-S02.template_id | Process | Select | Yes | Default template | Published | — | — |
| REC-S02.approver_ids | Approvers in order | Member picker | If approval is on | By policy | 1 to 5, not the requester | "Choose someone other than yourself" | — |
| REC-S02.decision | Decision | Radio group | Approver | None | Approve, send back, refuse | "Choose a decision" | Approver only |
| REC-S02.decision_reason | Reason | Text area | Unless approve | Empty | 10 to 1,000 | "Give a reason" | Approver only |
| REC-S02.open_offers | Open offers | Radio group per offer: keep or withdraw | Hold or cancel | None | One choice for each | "Choose keep or withdraw for each offer" | Shown with the post and candidate counts (REC-P69); withdraw uses REC-P36 and is shown only with `recruitment.offer.withdraw` (REC-F01.R6) |

### REC-S03 Pipeline

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/jobs/{jobId}` (views Board and List) |
| Purpose | See and move candidates of one job |
| Persona and access | Hiring team with `recruitment.candidate.read`; UJ-14, UJ-15, UJ-16 |
| Reached from / leads to | JOB-S12, REC-S01 / REC-S04, REC-S05, REC-S13, REC-S06, REC-S14 |
| Layout | LT-BOARD, or a data table (CMP-26) |
| Sections and components | Stage columns with counts; cards (CMP-42) with name, applied date, days in stage, flags, reply date, source; filters; order control; bulk bar (PAT-06); undo (PAT-09); dialogs "Hold", "Add a candidate", "Export"; section "Hiring team" (with permission) |
| Data | REC-E01, REC-E04, REC-E05, REC-E14 |
| Actions | REC-P08, REC-P10, REC-P11, REC-P13, REC-P61, REC-P67, REC-P07 |
| Validation | Bulk at most 100; a preview is always shown |
| Loading, empty, error, success | Empty: "No applications yet. The job has been open for 2 days." Conflict: "Asha moved this candidate to Interview at 10:42. Your move was not made." Bulk: "58 of 60 will be rejected. 2 were never opened." Organization restricted: "Applications are paused while your organization is under review." Paused by the candidate: moves, decisions and messages are off |
| Small screen | One stage at a time with a switcher |
| Accessibility extras | Each card has a "Move to" menu; moves are announced; counts in headings |
| Analytics events | `candidate_moved`, `bulk_action_run`, `pipeline_view_changed` |
| Features | REC-F02, REC-F03 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| REC-S03.next_update_on | Next update to the candidate | Date | Hold | 14 days ahead | At most 30 days | "Choose a day within 30 days" | Shown to the candidate |
| REC-S03.hold_reason | Reason | Text | Hold | Empty | 10 to 500 | "Give a reason" | Internal |
| REC-S03.bulk_reason_code | Common reason | Select | Bulk rejection | None | List | "Choose a reason that is true for all" | — |
| REC-S03.bulk_message | Message | Text area | Bulk rejection, message | Template | 20 to 5,000 | "Write at least 20 characters" | Preview per person |
| REC-S03.invite_email | Candidate's email | Email | Add a candidate | Empty | Valid | "Enter a valid email" | They confirm before a record opens |
| REC-S03.invite_note | Note to the candidate (optional) | Text area | No | Empty | 1,000 | "Shorten to 1,000 characters" | — |
| REC-S03.export_reason | Reason for the export | Text | Export | Empty | 10 to 300 | "Say why you need the file" | Step-up; logged |
| REC-S03.export_fields | Fields | Checkboxes | Export | Name, stage, dates | At least one | "Choose at least one field" | No P4 data offered |

### REC-S04 Candidate

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/candidates/{candidateId}` |
| Purpose | Read what the candidate sent and take the next step |
| Persona and access | Hiring team; interviewers see the pack only |
| Reached from / leads to | REC-S03, REC-S05, REC-S13 / REC-S06, REC-S07, REC-S10, REC-S11 |
| Layout | LT-DETAIL: header with stage and reply date; tabs Application, Tests, Interviews, Messages, Notes, History |
| Sections and components | Snapshot with sent date and post version; requirements with the evidence sent and "Not provided"; evidence badges (CMP-36) with "Revoked" mark; referral or agency statement; on the Tests tab "Extend once" and "Cancel invitation"; earlier applications; notes; history (CMP-41); "Previous" and "Next" in the current order |
| Data | REC-E04, REC-E05, JOB-E06, REC-E06, REC-E08 |
| Actions | REC-P09, REC-P10, REC-P12, REC-P13, REC-P14, REC-P16, REC-P18, REC-P39, REC-P70 |
| Loading, empty, error, success | Withdrawn: "This person withdrew on 14 January. Their résumé and contact details are closed." Test under review: "Result under review." Test expired: "This invitation ended without an attempt." |
| Small screen | Tabs become a select; next step fixed at the bottom |
| Accessibility extras | "What was sent" uses headings per section; keys J and K move between candidates and can be turned off |
| Analytics events | `candidate_opened`, `note_added` |
| Features | REC-F02, REC-F03, REC-F04, REC-F08 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| REC-S04.note | Internal note | Text area | Yes | Empty | 1 to 5,000 | "Write a note" | "The candidate may ask to see notes about them" |
| REC-S04.adjustment_status | Adjustment | Radio group | Adjustment contact | None | Arranged, partly, not possible | "Choose an answer" | Hidden from others |
| REC-S04.arrangement | What is arranged | Text | If arranged or partly | Empty | 5 to 500 | "Describe the arrangement" | Interviewers see this |
| REC-S04.answer_reason | Reason and alternative | Text area | If partly or not possible | Empty | 20 to 1,000 | "Give the reason and an alternative" | Candidate sees this |
| REC-S04.test_due_at | New date for the test | Date and time | Extend | 7 days ahead | 2 to 30 days; one extension | "This invitation was already extended" | Candidate is told |
| REC-S04.test_cancel_reason | Why cancel the invitation? | Text | Cancel | Empty | 10 to 500 | "Give a reason" | Candidate sees it |

### REC-S05 Screening checks

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/jobs/{jobId}?view=checks` |
| Purpose | Resolve flagged answers one by one |
| Persona and access | `recruitment.candidate.move`; rejecting needs `recruitment.candidate.reject` |
| Reached from / leads to | REC-S03 / REC-S04, REC-S10 |
| Layout | LT-LIST with preview |
| Sections and components | Question, needed answer with its reason, given answer, related résumé text and evidence; "Requirement not met", "Override", "Ask the candidate" |
| Data | REC-E04, JOB-E06, JOB-E02 |
| Actions | REC-P08, REC-P14, REC-P39 |
| Loading, empty, error, success | Empty: "No answers need a check." After confirmation: "A rejection draft is ready. Nothing has been sent." |
| Analytics events | `screening_flag_resolved` |
| Features | REC-F03 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| REC-S05.state | Your check | Radio group | Yes | None | Not met or override | "Choose the result of your check" | — |
| REC-S05.note | Note | Text area | To override | Empty | 10 to 1,000 | "Explain why the answer is acceptable" | In the history |

### REC-S06 Send a test

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/candidates/{candidateId}/test`; for a stage as a dialog in REC-S03 |
| Purpose | Send a relevant test within the time limit |
| Persona and access | `recruitment.assessment.assign` |
| Reached from / leads to | REC-S03, REC-S04 / REC-S04 |
| Layout | LT-FORM |
| Sections and components | Test list with skills, length, conditions; meter "120 of 180 minutes asked for this job"; candidate's view |
| Data | ASM-E04, ASM-E05, REC-E04 |
| Actions | REC-P15 |
| Loading, empty, error, success | Empty: "No published test covers a required skill of this job." |
| Analytics events | `test_sent` |
| Features | REC-F04 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| REC-S06.assessment_version_id | Test | Picker | Yes | None | Has a required skill; REC-B10 | "This would ask for 210 minutes. The limit is 180" | — |
| REC-S06.due_at | Complete by | Date and time | Yes | 7 days ahead | 2 to 30 days | "Give 2 to 30 days" | — |
| REC-S06.reuse_allowed | Accept a result of this test from the last 12 months | Switch | No | On | — | — | — |
| REC-S06.message | Message (optional) | Text area | No | Template | 1,000 | "Shorten to 1,000 characters" | — |

### REC-S07 Plan interview

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/candidates/{candidateId}/interviews/new`, `/o/{orgHandle}/interviews/{interviewId}/edit` |
| Purpose | Offer times that suit everyone, move or cancel |
| Persona and access | `recruitment.interview.schedule` |
| Reached from / leads to | REC-S04 / REC-S04, REC-S09 |
| Layout | LT-FORM with a time grid (CMP-50, PAT-12) |
| Sections and components | Grid in the recruiter's zone with the candidate's local time beside each slot; "Calendar not checked" marks; candidate's view; dialog "Cancel" |
| Data | REC-E06, PLT-E17, PLT-E18 |
| Actions | REC-P19, REC-P21, REC-P22 |
| Validation | Warning outside 08:00 to 20:00 of any participant |
| Loading, empty, error, success | No common time: "No time suits all three. Remove a person or widen the dates." Sent: "Times sent. We hold them until Friday, 18:00." |
| Accessibility extras | Grid has a list view; zone named in every time |
| Analytics events | `interview_times_offered`, `interview_moved`, `interview_cancelled` |
| Features | REC-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| REC-S07.kind | Type | Select | Yes | Structured | List | "Choose a type" | — |
| REC-S07.mode | How | Radio group | Yes | Video | Video, phone, on site | — | — |
| REC-S07.duration_min | Length | Select | Yes | 45 minutes | 15 to 240 | "Choose 15 to 240 minutes" | — |
| REC-S07.participants | Interviewers and topics | Member list | Yes | Hiring manager | 1 to 8; each interviewer has a topic | "Give each interviewer a topic" | Referrer or tie is marked |
| REC-S07.tz | Time zone | Zone picker | Yes | Own zone | IANA list | — | Display only |
| REC-S07.offered_slots | Times to offer | Slot picker | Yes | 3 proposed | 1 to 10; 24 hours ahead; no overlap | "Offer times at least 24 hours from now" | — |
| REC-S07.book_directly | Already agreed with the candidate | Switch | No | Off | One time only | "Choose one time" | — |
| REC-S07.address | Address | Text | On site | Organization's address | 10 to 500 | "Enter the full address" | With access notes |
| REC-S07.fallback_phone | Phone if the call fails | Phone | Video, phone | Own number | E.164 | "Add a number for problems" | — |
| REC-S07.candidate_brief | What the candidate should know | Text area | Yes | Template | 20 to 2,000 | "Tell the candidate what to expect" | — |
| REC-S07.cancel_reason | Reason for cancelling | Text | Cancel | Empty | 10 to 300 | "Give the candidate a reason" | Candidate sees this |

### REC-S08 Choose interview time

| Aspect | Specification |
| --- | --- |
| Route | `/interviews/{interviewId}` |
| Purpose | Candidate chooses, moves, cancels and joins |
| Persona and access | The candidate |
| Reached from / leads to | PLT-S01, JOB-S06 / PLT-S21, or ASM-S19 for a technical interview; [return] JOB-S06, PLT-S20 |
| Layout | LT-FOCUS |
| Sections and components | Times in the candidate's zone by name; people and roles; length; what to expect; "Join" from 10 minutes before; "Ask for adjustments"; "None of these suit me" |
| Data | REC-E06 |
| Actions | REC-P24, REC-P25, REC-P17 |
| Loading, empty, error, success | Booked: "Thursday 21 January, 15:00 to 15:45, India Standard Time. We added it to your calendar." Taken: "That time was just taken. These are still free." |
| Small screen | Large time buttons, one column |
| Accessibility extras | Times read with day, date and zone |
| Analytics events | `interview_time_chosen`, `interview_time_proposed` |
| Features | REC-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| REC-S08.slot | Time | Radio group | To choose | None | One offered time | "Choose a time" | — |
| REC-S08.slots | Times that suit you | Date and time list | To propose | Empty | 1 to 3, 24 hours ahead | "Propose 1 to 3 times from tomorrow" | — |
| REC-S08.short_notice_ok | "This short notice is fine for me" | Checkbox | Under 24 hours | Not ticked | Must be ticked | "Confirm, or choose a later time" | — |
| REC-S08.text | Message (optional) | Text area | No | Empty | 1,000 | "Shorten to 1,000 characters" | Also the statement after a no-show |

### REC-S09 Interviews and scorecard

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/interviews`, `/o/{orgHandle}/interviews/{interviewId}` |
| Purpose | Prepare, hold and record an interview |
| Persona and access | `recruitment.interview.conduct`, `recruitment.scorecard.submit`; assigned people |
| Reached from / leads to | REC-S01, calendar / REC-S10, ASM-S19 |
| Layout | LT-LIST; one interview in LT-DETAIL with pack left and scorecard right (CMP-43) |
| Sections and components | Pack: snapshot, own topics with suggested questions, arrangement; scorecard with autosave; others' cards after the own is submitted |
| Data | REC-E06, REC-E07, JOB-E06 |
| Actions | REC-P20, REC-P23, REC-P26, REC-P27, REC-P28 |
| Validation | Every assigned topic rated or "Not assessed" |
| Loading, empty, error, success | Empty: "You have no interviews planned." Hidden: "Submit your own scorecard first. This keeps feedback independent. 1 of 2 is submitted." |
| Small screen | Pack and scorecard in tabs |
| Accessibility extras | Rating steps have words; notes can be typed during the call without losing focus |
| Analytics events | `scorecard_submitted`, `interview_outcome_recorded` |
| Features | REC-F05, REC-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| REC-S09.outcome | Did it take place? | Radio group | Yes | Held | Held or no-show; no-show after 15 minutes | "Wait until 15:15 to record a no-show" | — |
| REC-S09.absent_party | Who was missing? | Radio group | No-show | None | Candidate, interviewer, both, technical | "Choose who could not take part" | — |
| REC-S09.tie_declared | Do you know this person privately? | Radio group | Yes | No | List | — | Blocks deciding |
| REC-S09.rating | Rating for each topic | Radio group | Yes | None | 4 steps or not assessed | "Rate each topic or choose Not assessed" | — |
| REC-S09.observation | What did you observe? | Text area | Rated topics | Empty | 20 to 2,000 | "Write what you saw or heard" | Protected topic warning |
| REC-S09.summary | Summary (optional) | Text area | No | Empty | 2,000 | "Shorten to 2,000 characters" | — |
| REC-S09.recommend | Your advice | Radio group | Yes | None | Continue, do not continue, unsure | "Give your advice" | "This is advice, not the decision" |
| REC-S09.amend_reason | Reason for the correction | Text | To amend | Empty | 10 to 500 | "Say what you correct" | First text stays |

### REC-S10 Decision

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/candidates/{candidateId}/decision` |
| Purpose | Compare evidence by topic and record a named decision |
| Persona and access | `recruitment.decision.record`; reject with `recruitment.candidate.reject` |
| Reached from / leads to | REC-S04, REC-S05, REC-S09 / REC-S11, REC-S13 |
| Layout | LT-FORM; topics by interviewer beside it |
| Sections and components | Topic table with gaps and "Views differ"; test result by skill; missing cards; message preview (PAT-10); undo (PAT-09); review requests |
| Data | REC-E07, REC-E08, REC-E04 |
| Actions | REC-P26, REC-P28, REC-P29, REC-P30 |
| Validation | REC-B04, REC-B15 |
| Loading, empty, error, success | After: "You rejected this application. It is sent at 11:10. Undo." One active member: a contest goes to platform staff |
| Accessibility extras | Topic table has row and column headers |
| Analytics events | `decision_recorded`, `decision_undone` |
| Features | REC-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| REC-S10.type | Decision | Radio group | Yes | None | Prepare offer, reject, reopen | "Choose a decision" | — |
| REC-S10.reason_code | Main reason | Select | Reject | None | List of reason codes | "Choose the main reason" | — |
| REC-S10.reason_note | Internal note | Text area | Other, reopen | Empty | 20 to 2,000 | "Explain in at least 20 characters" | — |
| REC-S10.support | Based on | Checkboxes | Reject after an interview | None | At least one topic or requirement | "Choose what supports the decision" | — |
| REC-S10.missing_scorecards_reason | Why decide without all scorecards? | Text | If missing | Empty | 20 to 500 | "Explain why you do not wait" | — |
| REC-S10.message_text | Message to the candidate | Text area | Reject | Template by reason and language | 20 to 5,000 | "Write a message to the candidate" | — |
| REC-S10.send_at | Send | Date and time | No | After 10 minutes | At most 3 days | "Send it within 3 days" | — |
| REC-S10.feedback_items | Share feedback by skill (optional) | List with select | No | Off | Met, partly, not met, not assessed | — | Candidate and, with consent, their plan |
| REC-S10.feedback_comment | Comment (optional) | Text area | No | Empty | 1,000 | "Shorten to 1,000 characters" | — |

### REC-S11 Offer

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/offers`, `/o/{orgHandle}/offers/{offerId}` |
| Purpose | Prepare, approve, send and follow offers |
| Persona and access | `recruitment.offer.read` and `recruitment.candidate.read_pay`; prepare, approve, send and withdraw by permission |
| Reached from / leads to | REC-S10, REC-S01 / REC-S12, REC-S21 |
| Layout | LT-LIST; one offer in LT-FORM with candidate's view (PAT-28) |
| Sections and components | Differences from the post and earlier versions (CMP-57); approval timeline; change request; conditions with state, due date, "Mark not met", the candidate's response and the decision; "Did not start" with any dispute; step-up (PAT-16); dialog "Withdraw" (PAT-08) |
| Data | REC-E09 |
| Actions | REC-P31, REC-P32, REC-P33, REC-P34, REC-P35, REC-P36, REC-P71, REC-P72 |
| Loading, empty, error, success | Empty: "Offers appear here after a decision." Own offer: "You prepared this offer, so someone else must approve it." |
| Analytics events | `offer_submitted`, `offer_approved`, `offer_sent`, `offer_withdrawn` (never with pay) |
| Features | REC-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| REC-S11.job_title | Job title | Text | Yes | From the post | 2 to 120 | "Enter the title" | — |
| REC-S11.employment_type | Employment type | Select | Yes | From the post | List | — | — |
| REC-S11.location | Place | Place picker | Yes | From the post | One place | "Choose the place of work" | — |
| REC-S11.work_mode | Work mode | Radio group | Yes | From the post | List | — | — |
| REC-S11.base_pay | Fixed pay | Money | Yes | Empty | Not below the post's range without written agreement | "This is below the range you published" | Class P3 |
| REC-S11.pay_period | For each | Select | Yes | From the post | List | — | — |
| REC-S11.components | Other pay | List: name, amount, period, guaranteed | No | Empty | At most 10 | "State name, amount and if it is guaranteed" | — |
| REC-S11.start_date | Start date | Date | Yes | Empty | Today or later | "Choose a date from today" | — |
| REC-S11.probation_months | Probation in months | Number | No | 0 | 0 to 12 | "Enter 0 to 12" | — |
| REC-S11.notice_period_days | Notice period in days (optional) | Number | No | Empty | 0 to 180 | "Enter 0 to 180" | — |
| REC-S11.conditions | Conditions | List: text, date | No | Empty | At most 10; employer pays | "Name the condition and its date" | — |
| REC-S11.benefits | Benefits (optional) | Text area | No | From the post | 2,000 | "Shorten to 2,000 characters" | — |
| REC-S11.letter_file_id | Offer letter | File | No | — | PDF, 10 MB | "Add a PDF of up to 10 MB" | Terms on the page must match |
| REC-S11.answer_by | Answer by | Date | Yes | 7 days ahead | 3 to 60 days; only later once sent | "Give at least 3 days" | — |
| REC-S11.message | Message (optional) | Text area | No | Template | 2,000 | "Shorten to 2,000 characters" | — |
| REC-S11.approval_reason | Reason | Text | To send back | Empty | 10 to 1,000 | "Say what must change" | Approver |
| REC-S11.end_reason_code | Reason for withdrawing | Select | Withdraw | None | List | "Choose a reason" | — |
| REC-S11.end_reason_text | Explanation to the candidate | Text area | Withdraw | Empty | 20 to 1,000 | "Explain this to the candidate" | — |
| REC-S11.second_person_id | Second person | Member picker | After acceptance | None | May withdraw offers, not yourself | "Choose another person" | They confirm with step-up |
| REC-S11.condition_outcome | Outcome of the condition | Radio group | After "not met" | None | Met, waived, offer ends; after the response or its time | "Wait for the response, then choose" | Step-up |
| REC-S11.condition_reason | Reason for the outcome | Text area | With the outcome | Empty | 20 to 1,000 | "Give a reason" | Candidate sees it |
| REC-S11.not_started_second_person | Second person to confirm | Member picker | Recording, with two or more members | None | May withdraw offers, not yourself | "Choose another person" | They confirm with step-up; "Waiting for confirmation" until then |
| REC-S11.not_started_text | What happened? | Text area | Did not start, or dispute | Empty | 20 to 1,000 | "Describe what happened" | Candidate sees it |

### REC-S12 Offer to the candidate

| Aspect | Specification |
| --- | --- |
| Route | `/offers/{offerId}` |
| Purpose | Read all terms and answer without pressure |
| Persona and access | The candidate |
| Reached from / leads to | Notification, JOB-S06 / JOB-S06, CAR-S10 offer comparison |
| Layout | LT-DETAIL in plain sections: Pay, Work, Dates, Conditions, Letter |
| Sections and components | "Answer by" with zone; what changed since the last version and since the post; "Accept", "Ask for a change", "Decline" with equal weight; confirmation with step-up (PAT-16); legal name, asked with acceptance; a condition marked "not met" with "Respond" and its last day; after the start date "I did not start" or "Dispute" |
| Data | REC-E09 |
| Actions | REC-P37, REC-P38 |
| Loading, empty, error, success | Accepted: "You accepted on 25 January. A copy is in your files." Replaced: "The employer sent a new version. This one is no longer valid." Employer restricted: the application is paused; the candidate can withdraw or decline but cannot accept (CF-72, JOB-F06.R9) |
| Accessibility extras | No countdown; pay table with headers |
| Analytics events | `offer_opened`, `offer_answered` (never with terms) |
| Features | REC-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| REC-S12.text | What would you like to change? | Text area | Ask for a change | Empty | 10 to 2,000 | "Describe the change you want" | "The offer stays open" |
| REC-S12.accept_confirm | "I accept version 2 of this offer" | Checkbox | Accept | Not ticked | Must be ticked | "Confirm that you accept" | Then step-up |
| REC-S12.pay_insight_consent | "Use this pay in group figures without my name" | Checkbox | No | Not ticked | — | — | Separate consent |
| REC-S12.end_text | Reason (optional) | Text | No | Empty | 1,000 | "Shorten to 1,000 characters" | Decline or end after acceptance |
| REC-S12.condition_response | Your response | Text area | Respond | Empty | 20 to 2,000; within 5 working days | "Write at least 20 characters" | A named person reads it before deciding |
| REC-S12.not_started_text | What happened? | Text area | Did not start, or dispute | Empty | 20 to 1,000 | "Describe what happened" | Employer sees it |

### REC-S13 Replies due

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/jobs/replies` |
| Purpose | Answer everybody who waits |
| Persona and access | `recruitment.candidate.read`, `recruitment.message.send` |
| Reached from / leads to | REC-S01, JOB-S14 / REC-S04, REC-S10 |
| Layout | LT-LIST sorted by reply date |
| Sections and components | Rows with days over the date; bulk message, hold and rejection; template picker; own reply record; scheduled messages with "Cancel" |
| Data | REC-E04, REC-E03 |
| Actions | REC-P42, REC-P39, REC-P40, REC-P11 |
| Loading, empty, error, success | Empty: "Everyone has an answer." |
| Analytics events | `reply_sent` |
| Features | REC-F08 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| REC-S13.template_key | Template | Select | No | Delay | Published | — | — |
| REC-S13.text | Message | Text area | Yes | From the template | 20 to 5,000; all fields filled | "The interview date is missing for 2 people" | One private message each |
| REC-S13.send_at | Send | Date and time | No | Now | Within 14 days | "Choose a time within 14 days" | — |

### REC-S14 Find people

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/talent` |
| Purpose | Find people who chose to be found |
| Persona and access | `recruitment.search.use`, plan with search |
| Reached from / leads to | Navigation, REC-S03 / REC-S15 |
| Layout | LT-LIST with preview |
| Sections and components | Purpose; filters; results (CMP-56) with "Shown" and "Not known"; order note; "Invite to pool", "Write" |
| Data | PLT-E04 fed by PRO and SKL |
| Actions | REC-P43, REC-P46, REC-P48 |
| Loading, empty, error, success | First: "Search by skill or role. You see only people who chose to be found." Empty: "Nobody matches all filters. 'At least E3 in SQL' removes the most." No plan: "Your plan does not include search." with what it includes |
| Analytics events | `people_search_run`, `person_opened` |
| Features | REC-F09 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| REC-S14.purpose | Job or purpose | Job picker or text | Yes | Last job | 10 to 200 as text | "Choose a job or state the purpose" | Logged |
| REC-S14.role_id | Role | Picker | Role or skill | From the job | Taxonomy | "Add a role or a skill" | — |
| REC-S14.skill | Skills and evidence level | Skill picker | Role or skill | From the job | At most 20 | "Add a role or a skill" | E0 to E4 |
| REC-S14.experience_min | Experience from (optional) | Number | No | Empty | 0 to 40 | "Enter 0 to 40 years" | No upper limit offered |
| REC-S14.place | Place and distance (optional) | Place picker | No | From the job | 0 to 200 km | "Choose a city for the distance" | — |
| REC-S14.work_mode | Work mode (optional) | Checkboxes | No | Any | List | — | — |
| REC-S14.lang | Language (optional) | Select | No | Any | List | — | — |
| REC-S14.notice_max_days | Notice period up to (optional) | Number | No | Empty | 0 to 180 | "Enter 0 to 180 days" | — |

### REC-S15 Pools and outreach

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/talent/pools`, `/o/{orgHandle}/talent/pools/{poolId}`, tab Messages |
| Purpose | Keep consenting people and see first messages |
| Persona and access | `recruitment.pool.manage`, `recruitment.outreach.send` |
| Reached from / leads to | REC-S14 / messages, REC-S04 |
| Layout | LT-LIST with detail |
| Sections and components | Pools; members with consent end; message list with states; left contacts today; dialogs "Pool" and "Write" with the person's view |
| Data | REC-E10, REC-E11, REC-E12 |
| Actions | REC-P44, REC-P45, REC-P46, REC-P47, REC-P48 |
| Loading, empty, error, success | Empty: "A pool holds people who agreed to hear from you." Refused: "This person cannot be contacted now." |
| Analytics events | `pool_invited`, `outreach_sent` |
| Features | REC-F10 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| REC-S15.name | Pool name | Text | Yes | Empty | 3 to 80, unique | "Choose another name" | Members see it |
| REC-S15.pool_purpose | What is it for? | Text | Yes | Empty | 20 to 300 | "Tell people why you keep in touch" | Members see it |
| REC-S15.role_ids | Roles (optional) | Picker | No | Empty | At most 5 | "Choose at most 5" | — |
| REC-S15.posting_id | Job | Job picker | Job or purpose | From the search | Open job | "Choose an open job" | Pay shown to the person |
| REC-S15.purpose | Purpose without a job | Text | Job or purpose | Empty | 20 to 200 | "State why you write" | — |
| REC-S15.text | Message | Text area | Yes | Empty | 50 to 1,500 | "Write at least 50 characters" | AI draft labelled |

### REC-S16 Employer contact

| Aspect | Specification |
| --- | --- |
| Route | `/settings/employer-contact` |
| Purpose | A person answers first messages and controls pools |
| Persona and access | Signed-in adults, own data |
| Reached from / leads to | PLT-S01, [person menu] settings / MSG-S01, JOB-S02, REC-S20 |
| Layout | LT-SETTINGS |
| Sections and components | Messages with organization, recruiter, job, pay and why chosen; "Interested" and "No, thanks" with equal weight; pools with "Leave"; how often I appeared; link to discovery settings (PRO-F07) |
| Data | REC-E11, REC-E12, REC-E14 |
| Actions | REC-P49, REC-P50, REC-P51, REC-P68 |
| Loading, empty, error, success | Empty: "No employer has written to you." Declined: "This employer cannot write to you for 12 months." |
| Analytics events | `outreach_answered`, `pool_left` |
| Features | REC-F09, REC-F10 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| REC-S16.share_contact | Share my email with this recruiter | Checkbox | No | Not ticked | — | — | Without it, messages stay in the product |

### REC-S17 Hiring settings

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/settings/hiring` (Process, Scorecards, Messages, Approval, Referrals) |
| Purpose | Shape the process within the fairness rules |
| Persona and access | `recruitment.workflow.manage`; messages with `recruitment.template.manage`; referrals with `jobs.referral.manage` |
| Reached from / leads to | ORG-S07 / REC-S03 |
| Layout | LT-SETTINGS |
| Sections and components | "Allow referrals" switch; stage list with type and "Candidate sees"; automations; topics; templates with sample; versions; stage map for running jobs |
| Data | REC-E03, JOB-E12 |
| Actions | REC-P40, REC-P41, REC-P52, REC-P53, REC-P54, JOB-P54 |
| Validation | REC-F11 validation; problems block publishing |
| Loading, empty, error, success | Refused automation: "A rule cannot reject people. You can remind a recruiter instead." Published: "New jobs use version 3. 4 running jobs stay on version 2." |
| Accessibility extras | Order changed with buttons as well as by drag |
| Analytics events | `workflow_published` |
| Features | REC-F11, REC-F08, JOB-F11 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| REC-S17.name | Template name | Text | Yes | Copy of the source | 3 to 80 | "Enter a name" | — |
| REC-S17.stage_name | Stage name | Text | Yes | By type | 2 to 40 | "Enter a name" | Internal |
| REC-S17.stage_type | Stage type | Select | Yes | None | Rules of REC-F11 | "Choose a type" | — |
| REC-S17.target_days | Target days in the stage | Number | No | 5 | 1 to 60 | "Enter 1 to 60" | For reminders |
| REC-S17.topic_name | Scorecard topic | Text | Yes | Empty | 3 to 80; at most 8 topics | "Enter a topic" | — |
| REC-S17.topic_steps | What each step looks like | Four texts | Yes | Empty | 10 to 300 each | "Describe all four steps" | — |
| REC-S17.automation | Automation | Rule builder | No | None | Allowed list only | "This action is not allowed" | — |
| REC-S17.template_subject | Subject | Text | Yes | Default | 3 to 150 | "Enter a subject" | By language |
| REC-S17.template_body | Message | Text area | Yes | Default | 20 to 5,000; known fields | "The field {salary} does not exist" | — |
| REC-S17.offer_approval | Offer approval | Radio group | Yes | When a second person can approve | List | — | "Never" needs an owner |
| REC-S17.stage_map | Old stage to new stage | Mapping table | To apply | By type | Every used stage | "Choose a stage for Phone call" | — |
| REC-S17.referrals_allowed | Allow referrals for our jobs | Switch | Yes | Off | — | — | Turning it off keeps referrals already given |

### REC-S18 Hiring reports

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/reports/hiring` |
| Purpose | See speed, losses, sources and differences between groups |
| Persona and access | `recruitment.analytics.read` |
| Reached from / leads to | [rail] Reports / REC-S13, JOB-S12 |
| Layout | LT-DASH |
| Sections and components | Period, role and unit filters; figures with definition, count and time; chart with table (CMP-54); Fairness tab with rates, unknown share and "Look closer" questions; export |
| Data | REC-E05, REC-E16 through the analytics store |
| Actions | REC-P55, REC-P56 |
| Loading, empty, error, success | Suppressed: "Not shown, fewer than 10 people." Empty: "Figures appear after your first 10 applications." |
| Accessibility extras | Every chart has its table |
| Analytics events | `hiring_report_viewed`, `hiring_report_exported` |
| Features | REC-F12 |

### REC-S19 Clients and submissions

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/clients`, `/o/{orgHandle}/clients/{engagementId}` |
| Purpose | Agencies and clients manage engagements, submissions and ownership |
| Persona and access | `recruitment.client.manage`, `recruitment.submission.create`; UJ-16 |
| Reached from / leads to | [rail] Hiring, Clients / REC-S03, JOB-S13 |
| Layout | LT-LIST with detail |
| Sections and components | Engagements; jobs in scope; submissions with state and "Counts until"; the candidate's view of a submission; for a client without an account, "Invite a reviewer", the list of links with expiry and openings, and "Revoke" |
| Data | REC-E13, REC-E14, REC-E17 |
| Actions | REC-P58, REC-P59, REC-P60, REC-P61, REC-P62, REC-P74, REC-P75 |
| Loading, empty, error, success | Empty: "Add a client to work on its jobs." Refused: "Not available for submission." |
| Analytics events | `engagement_proposed`, `submission_sent` |
| Features | REC-F13 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| REC-S19.client | Client | Organization picker | Yes | None | Free text allowed | "Choose or name the client" | `client_org_id` or `client_name` |
| REC-S19.proof_file_id | Written agreement | File | Client not on the platform | — | PDF, 10 MB | "Add the agreement" | Staff check it |
| REC-S19.starts_on | From | Date | Yes | Today | — | "Choose a date" | — |
| REC-S19.ends_on | Until | Date | Yes | 12 months ahead | At most 24 months | "At most 24 months" | — |
| REC-S19.requisition_ids | Jobs | Job picker | No | None | Client's jobs | — | Client can add later |
| REC-S19.status_visibility | Agency sees | Radio group | Yes | Plain status | Plain status or stage | — | Client decides |
| REC-S19.ownership_days | Introduction counts for (days) | Number | Yes | 180 | 30 to 365 | "Enter 30 to 365" | Both agree |
| REC-S19.account_id | Candidate | Person picker | Submission | None | Agreed to work with the agency | "This person has not agreed to work with you" | — |
| REC-S19.note | Note | Text area | No | Empty | 1,000 | "Shorten to 1,000 characters" | The candidate reads it first |
| REC-S19.reviewer_email | Client contact's email | Email | Reviewer link | Empty | Valid | "Enter a valid email" | Receives the link and each code |
| REC-S19.link_expires_on | Link ends on | Date | Reviewer link | 14 days ahead | At most 30 days, not after the engagement | "Choose a day within 30 days" | — |

### REC-S20 Confirm submission

| Aspect | Specification |
| --- | --- |
| Route | `/submissions/{submissionId}` |
| Purpose | The candidate decides before a client or employer gets any data |
| Persona and access | The named person, 18 or over |
| Reached from / leads to | Notification, email invitation, REC-S16 / JOB-S04 |
| Layout | LT-FOCUS |
| Sections and components | Who asks; the client's name; job and pay; the note about you; "You already applied to this employer on 3 January" when true; what happens for 180 days; for a client without an account, "A contact at this client may read what you send through an expiring link, without your contact details"; "Continue to application" and "Decline" with equal weight |
| Data | REC-E14, JOB-E02 |
| Actions | REC-P63 |
| Loading, empty, error, success | Declined: "Nothing was sent to the client." Expired: "This request ended on 20 January." |
| Analytics events | `submission_answered` |
| Features | REC-F13, REC-F02 |

### REC-S22 Client reviewer page

| Aspect | Specification |
| --- | --- |
| Route | `/review/{token}` |
| Purpose | A client contact without an account reads the candidates who confirmed the client and job |
| Persona and access | The holder of the link who can read the code sent to the named address |
| Reached from / leads to | Invitation email / none |
| Layout | LT-FOCUS |
| Sections and components | Code entry; job, agency and end date of the link; candidates in confirmation order with the content of REC-P76; "Contact this person through the agency" |
| Data | REC-E17, REC-E14, JOB-E06 |
| Actions | REC-P76 |
| Loading, empty, error, success | Code: "We sent a code to your email." Empty: "Nobody has confirmed yet." Ended: "This link is no longer valid." |
| Accessibility extras | Each candidate has its own heading; no time limit on reading |
| Analytics events | `review_link_opened` (no person data) |
| Features | REC-F13 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| REC-S22.code | Code from your email | Text | Yes | Empty | 6 digits; 10 minutes | "The code is wrong or has ended" | Paste allowed |

### REC-S21 Hire handover

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/candidates/{candidateId}/handover` |
| Purpose | Check and send a hire once |
| Persona and access | `recruitment.handover.send` |
| Reached from / leads to | REC-S11 / [stay] sent state on this screen; [external] the receiving HR system through INT-51; REC-S04 |
| Layout | LT-FORM with a state timeline |
| Sections and components | Table of fields, source and receiver; "Not sent" list; conditions; state; "Started", "Date moved", "Did not start" |
| Data | REC-E09 |
| Actions | REC-P64, REC-P65, REC-P66, REC-P32 (mark conditions) |
| Loading, empty, error, success | Unknown: "We are checking whether it arrived. Do not send it again." Confirmed: "The HR system has the hire. Employee number 10432." |
| Analytics events | `handover_sent` |
| Features | REC-F14 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| REC-S21.legal_name | Legal name | Text | Yes | From the candidate's answer | 1 to 200 | "Enter the legal name" | Asked after acceptance |
| REC-S21.email | Email | Email | Yes | From the application | Valid | "Enter a valid email" | — |
| REC-S21.phone | Phone (optional) | Phone | No | From the application | E.164 | "Enter the country code" | — |
| REC-S21.department_code | Department | Select | By receiver | Unit of the job | Mapping | "Choose a department" | — |
| REC-S21.location | Place | Select | By receiver | From the offer | Mapping | "Choose a place" | — |
| REC-S21.start_date | Start date | Date | Yes | From the offer | — | "Enter the start date" | — |
| REC-S21.mode | Send by | Radio group | Yes | Connected system | Connected system or file | "Choose how to send" | — |
