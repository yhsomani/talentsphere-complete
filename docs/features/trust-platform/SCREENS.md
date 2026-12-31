# Screens: trust, safety, administration and platform services

Shared rules, layout codes, default states, field defaults and base accessibility are in the [screen specifications](../../03-experience/SCREEN_SPECIFICATIONS.md). Addresses follow the [information architecture](../../03-experience/INFORMATION_ARCHITECTURE.md), pattern codes (PAT) the [UX specification](../../03-experience/UX_SPECIFICATION.md) and component codes (CMP) the [design system](../../03-experience/DESIGN_SYSTEM.md). Addresses marked "staff" are on the staff host. Everything is target design.

## TRS screens

```mermaid
flowchart LR
  any["Any content"] --> S01["TRS-S01 Report"]
  S01 --> S02["TRS-S02 Safety centre"]
  S02 --> S03["TRS-S03 Decision and appeal"]
  help["Help"] --> S09["TRS-S09 Contact support"] --> S10["TRS-S10 My support requests"]
  S10 --> S13["TRS-S13 Support access"]
  policies["Policies"] --> S24["TRS-S24 Grievance and transparency"]
  S21["TRS-S21 Staff home"] --> S04["TRS-S04 Case queue"] --> S05["TRS-S05 Case"]
  S21 --> S06["TRS-S06 Appeals"] --> S05
  S04 --> S07["TRS-S07 Quality and wellbeing"]
  S08["TRS-S08 Signals"] --> S05
  S21 --> S11["TRS-S11 Support desk"] --> S12["TRS-S12 Account"]
  S12 --> S20["TRS-S20 Merge"]
  S05 --> S12
  S05 --> S19["TRS-S19 Organization"]
  S21 --> S14["TRS-S14 Approvals"]
  S21 --> S16["TRS-S16 Configuration"] --> S17["TRS-S17 Flags"]
  S16 --> S18["TRS-S18 Policies"]
  S21 --> S15["TRS-S15 Audit"]
  S21 --> S25["TRS-S25 Staff access"]
  S21 --> S22["TRS-S22 Privacy desk"] --> S23["TRS-S23 Grievances"]
```

### TRS-S01 Report dialog

| Aspect | Specification |
| --- | --- |
| Route | Dialog over any page; public form at `/help/report` |
| Purpose | Report harm in under a minute and stop contact |
| Persona and access | Everyone; public form without account |
| Reached from / leads to | [any] Report in any item menu, PLT-S24 for the public form / TRS-S02 |
| Layout | CMP-17 dialog, PAT-26: reason, details, done. Public form: LT-FORM |
| Sections and components | Subject summary; reasons (CMP-08) with an example each; details; message picker for threads; result with reference, dates and help lines; "Block this person" |
| Data | TRS-E01 |
| Actions | Load reasons TRS-P03; send TRS-P01; block through SOC |
| Validation | TRS-F01 table |
| States | Sent: "Thank you. We will look at this by 14:00 on 11 January. We never tell the other person who reported." Duplicate: "You already reported this" with its status. Offline: "Saved on this device. We will send it when you are back online." |
| Small screen | Full-height sheet (CMP-18) |
| Accessibility extras | Focus returns to the menu; result announced; no time limit |
| Analytics events | `report_sent` with subject type only |
| Features | TRS-F01 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TRS-S01.reason_code | What is wrong? | Radio | Yes | — | One from the list | Choose what is wrong | 3 to 8 reasons |
| TRS-S01.details | What happened? | Text area | For "Something else" | — | 20 to 1,000 characters when required | Tell us what happened in at least 20 characters | |
| TRS-S01.context_ids | Messages to include | Checkbox list | No | Reported message | At most 20 | Choose up to 20 messages | Threads only |
| TRS-S01.file_ids | Files | File | No | — | 5 files, 25 MB each | Shared file messages | |
| TRS-S01.on_behalf_of | I am reporting for | Select | No | Myself | — | — | |
| TRS-S01.name | Your name | Text | Public form | — | 1 to 200 | Enter your name | Hidden when signed in |
| TRS-S01.reporter_email | Email | Email | Public form | — | Shared type, code | Enter a valid email address | Hidden when signed in |

### TRS-S02 Safety centre

| Aspect | Specification |
| --- | --- |
| Route | `/settings/safety` |
| Purpose | One place for my reports, decisions about me and support access, with a link to blocked and muted people |
| Persona and access | Signed-in person; stays open for a suspended account |
| Reached from / leads to | [person menu], PLT-S01 notices, CAM-S07, MSG-S07, TRS-S01 / TRS-S03, TRS-S13, SOC-S02 |
| Layout | LT-SETTINGS with tabs: My reports, Decisions, Appeals, Support access. A "Blocked and muted people" row opens SOC-S02, which owns the block list (UXF-021) |
| Sections and components | CMP-25 rows with CMP-32 status; on a report with a question from us, the question, its due time and an answer form; "Blocked and muted people" link row with the count |
| Data | TRS-E01, TRS-E03, TRS-E04, TRS-E07, SOC-E03 |
| Actions | TRS-P02, TRS-P04, TRS-P06, TRS-P28, TRS-P12 |
| Validation | — |
| States | Empty reports: "You have not reported anything. Use Report in the menu of any item if something is wrong." Empty decisions: "There are no decisions about your content or account." Question open: "We have a question about your report. Answer by 12 January." Answered: "Thank you. Your answer is with the reviewer." Closed: "The time to answer ended." |
| Small screen | Tabs scroll |
| Accessibility extras | Status is text, not colour |
| Analytics events | None |
| Features | TRS-F01, TRS-F03, TRS-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TRS-S02.answer_text | Your answer | Text area | To answer | — | 1 to 3,000 | Write your answer | With optional files |

### TRS-S03 Decision and appeal

| Aspect | Specification |
| --- | --- |
| Route | `/settings/safety/decisions/{actionId}`; organization `/o/{orgHandle}/settings/decisions/{actionId}`; signed link for a banned person |
| Purpose | Explain a decision, also a refusal before publishing, and let the person contest it |
| Persona and access | Affected person; organization member with `trust.appeal.create` |
| Reached from / leads to | Notice, TRS-S02 / TRS-S09 |
| Layout | LT-DETAIL: decision in the main column, dates and appeal in the side column |
| Sections and components | What we decided; content concerned; rule with link to its version; facts; whether software helped; effect and end; what still works; appeal form or status (CMP-41); for content hidden until changed, "Send the corrected version" and its state; outside routes; a question from us with its answer form |
| Data | TRS-E03, TRS-E04, TRS-E11 |
| Actions | TRS-P04, TRS-P05, TRS-P06, TRS-P12, TRS-P69 |
| Validation | TRS-F03 table |
| States | Too late: "The time to appeal ended on 9 February 2027. If you have new facts, contact support." Sent: "Your appeal is in. A person who did not take part in the decision will answer by 16 January." Resubmitted: "A reviewer is checking your change. The time limit is stopped." |
| Small screen | Appeal button fixed at the bottom |
| Accessibility extras | Plain-language summary first |
| Analytics events | `appeal_sent` |
| Features | TRS-F02, TRS-F03 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TRS-S03.statement | Why should we change this? | Text area | Yes | — | 20 to 3,000 | Explain in at least 20 characters | Autosave draft on the device |
| TRS-S03.file_ids | Files that help | File | No | — | 10 files | Shared file messages | |
| TRS-S03.language | Answer me in | Select | Yes | Interface language | Active languages | Choose a language | |

### TRS-S04 Case queue

| Aspect | Specification |
| --- | --- |
| Route | staff `/cases` |
| Purpose | Work on the right case next |
| Persona and access | `trust.case.read` |
| Reached from / leads to | TRS-S21 / TRS-S05, FRL-S15, JOB-S17, TRS-S07, TRS-S08 |
| Layout | LT-LIST with preview; PAT-01, PAT-02 |
| Sections and components | "Give me the next case"; tabs by queue; rows with time left, severity, reason, subject type, language, reports count, holder |
| Data | TRS-E02 |
| Actions | TRS-P07, TRS-P09 |
| Validation | None |
| States | Empty: "No open cases in this queue. Thank you." A limit reached in graphic queues: "You have reached today's limit for graphic material. Here are other queues." |
| Small screen | Read and claim only |
| Accessibility extras | Time left as text; keys J and K move, C claims |
| Analytics events | None (staff) |
| Features | TRS-F02, TRS-F04 |

### TRS-S05 Case

| Aspect | Specification |
| --- | --- |
| Route | staff `/cases/{caseId}` |
| Purpose | Understand, decide and explain |
| Persona and access | `trust.case.read`; decision needs `trust.case.decide`; no conflict of interest |
| Reached from / leads to | TRS-S04, TRS-S06, TRS-S08 / TRS-S12, TRS-S19, TRS-S14, MNT-S17 |
| Layout | LT-DETAIL, three areas: evidence, context and history, decision panel |
| Sections and components | Clock; reports (reporter shown as "Reporter 1"); evidence with blur and version comparison (CMP-57); thread context; signals with explanations; earlier decisions; notes; information requests; confirmations by domain; decision form with notice preview; a corrected version with "Restore" or "Refuse" and a reason |
| Data | TRS-E02, TRS-E03, TRS-E05, TRS-E11 |
<<<<<<< HEAD
| Actions | TRS-P08, TRS-P09, TRS-P10, TRS-P11, TRS-P12, TRS-P13, TRS-P70, REC-P77 |
=======
| Actions | TRS-P08, TRS-P09, TRS-P10, TRS-P11, TRS-P12, TRS-P13, CAR-P42, TRS-P70 |
>>>>>>> claude/od-a23-part2-jobs-skills-learning
| Validation | TRS-F02 table; "Save decision" lists what is missing |
| States | Held by another: "Another reviewer is working on this case." Not applied: "JOB has not confirmed yet. Trying again." Conflict: PAT-23 |
| Small screen | Read only, with "Decide on a wider screen" |
| Accessibility extras | "Reveal" is a button with a description of the content class; sound never starts by itself |
| Analytics events | None |
| Features | TRS-F02, TRS-F04 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TRS-S05.severity | Severity | Select | Yes | From the reason | S0 to S3; lowering needs a reason | Give a reason for lowering | TRS-P10 |
| TRS-S05.clause | Rule broken | Combobox | Unless no violation | — | A clause in force on that day | Choose the rule | |
| TRS-S05.facts | Facts | Text area | Yes | — | 50 to 4,000 | Describe the facts in at least 50 characters | |
| TRS-S05.decision_code | Decision | Radio | Yes | — | Allowed for this case | Choose a decision | Second-person marks shown |
| TRS-S05.ends_at | Until | Date | For timed actions | 7 days | 1 to 90 days | Choose a date within 90 days | |
| TRS-S05.feature_key | Which feature | Select | For feature limits | — | Listed features | Choose a feature | |
| TRS-S05.notice | Notice to the person | Rich text | Yes | Template | At most 4,000 | Write the notice | Preview in the person's language |
| TRS-S05.internal_note | Internal note | Text area | No | — | 4,000 | — | Never shown outside |

### TRS-S06 Appeals

| Aspect | Specification |
| --- | --- |
| Route | staff `/appeals`, `/appeals/{appealId}` |
| Purpose | A fresh second look |
| Persona and access | `trust.appeal.decide`, no part in the case |
| Reached from / leads to | TRS-S21 / TRS-S05 (read only) |
| Layout | LT-LIST, then LT-DETAIL |
| Sections and components | Statement; evidence; "My view" step; first reasoning (closed until then); answer; list of what will be restored |
| Data | TRS-E04, TRS-E02, TRS-E03 |
| Actions | TRS-P14, TRS-P15 |
| Validation | View before outcome; answer 20 to 4,000 characters |
| States | Empty: "No appeals are waiting." |
| Small screen | Read only |
| Accessibility extras | Opening of the first reasoning is announced |
| Analytics events | None |
| Features | TRS-F03 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TRS-S06.provisional_view | My view before reading the first reasoning | Radio | Yes | — | Uphold, change, reverse | Record your view first | |
| TRS-S06.outcome | Outcome | Radio | Yes | — | Upheld, changed, reversed | Choose an outcome | |
| TRS-S06.answer | Answer to the person | Rich text | Yes | Template | 20 to 4,000 | Write the answer | |

### TRS-S07 Quality and wellbeing

| Aspect | Specification |
| --- | --- |
| Route | staff `/cases/quality` |
| Purpose | Check decisions blind, see agreement, manage exposure |
| Persona and access | Quality tab `trust.quality.review`; "My limits" for every moderator |
| Reached from / leads to | TRS-S04 / TRS-S05 |
| Layout | LT-DASH with tabs: Sample, Agreement, My limits |
| Sections and components | Sample list; agreement table by reason, language, experience (CMP-26); own exposure today, break prompt setting, "Leave graphic queues" switch, support contact |
| Data | TRS-E02, TRS-E04 |
| Actions | TRS-P16, TRS-P17 |
| Validation | Own outcome before comparison |
| States | Empty: "Today's sample is complete." |
| Small screen | My limits only |
| Accessibility extras | Tables have a text summary |
| Analytics events | None; exposure is never shown to managers by name |
| Features | TRS-F02 |

### TRS-S08 Signals

| Aspect | Specification |
| --- | --- |
| Route | staff `/cases/signals` |
| Purpose | Check risk signals and tune rules |
| Persona and access | `trust.signal.read`; rules `trust.rule.manage` |
| Reached from / leads to | TRS-S04 / TRS-S05, TRS-S12, TRS-S19 |
| Layout | LT-LIST; tabs Signals, Linked accounts, Rules |
| Sections and components | Explanation with the marked place in the content; confidence; hold timer; links as a table (not only a drawing); rule quality: confirmed, dismissed, holds by size of organization |
| Data | TRS-E05 |
| Actions | TRS-P18, TRS-P19 |
| Validation | Reason for each resolution; a rule needs a test file |
| States | Empty: "No signals to check." |
| Small screen | Read only |
| Accessibility extras | Link table is the main form |
| Analytics events | None |
| Features | TRS-F04 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TRS-S08.result | Is it true? | Radio | Yes | — | Confirm, dismiss | Choose one | |
| TRS-S08.reason | Why | Text area | Yes | — | 10 to 500 | Give a reason | |
| TRS-S08.lift_hold | Release the hold now | Checkbox | No | On when dismissed | — | — | |

### TRS-S09 Contact support

| Aspect | Specification |
| --- | --- |
| Route | `/help/contact` |
| Purpose | Reach a person with the right context |
| Persona and access | Everyone |
| Reached from / leads to | Help, error pages, TRS-S03 / TRS-S10 |
| Layout | LT-FORM, one page |
| Sections and components | Category; matching articles (can be skipped); form; staffed hours and target time |
| Data | TRS-E06 |
| Actions | TRS-P20 |
| Validation | Field table |
| States | Sent: "We have your request HD-4T8P1C. A person will answer by 18:00 today." |
| Small screen | As is |
| Accessibility extras | "I need another way to contact you" with phone call-back |
| Analytics events | `support_ticket_created` with category |
| Features | TRS-F05, PLT-F13 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TRS-S09.category | What is it about? | Select | Yes | From the page | List | Choose a topic | |
| TRS-S09.subject | Subject | Text | Yes | — | 5 to 120 | Enter at least 5 characters | |
| TRS-S09.description | What happened? | Text area | Yes | — | 20 to 5,000 | Describe the problem in at least 20 characters | Card and identity numbers are hidden |
| TRS-S09.deadline_today | It stops something due today | Checkbox | No | Off | — | — | |
| TRS-S09.page_ref | Include the page and error reference | Checkbox | No | On | — | — | Shows what is sent |
| TRS-S09.file_ids | Screenshots | File | No | — | 5 files | Shared file messages | |
| TRS-S09.requester_email | Email | Email | Signed out | — | Shared type, code | Enter a valid email address | |

### TRS-S10 My support requests

| Aspect | Specification |
| --- | --- |
| Route | `/help/requests`, `/help/requests/{ticketId}` |
| Purpose | Follow and answer in one thread |
| Persona and access | Owner |
| Reached from / leads to | [person menu], PLT-S01 notice / TRS-S13, TRS-S20 |
| Layout | LT-LIST, then thread (CMP-53) |
| Sections and components | Status and target; messages; proposed change with "Review and apply"; access requests; rating |
| Data | TRS-E06, TRS-E07 |
| Actions | TRS-P21, TRS-P22 |
| Validation | Reply 1 to 5,000 characters; rating 1 to 5 |
| States | Empty: "You have no support requests." Solved: "Is it solved? Reply within 14 days to open it again." |
| Small screen | List and thread are separate pages |
| Accessibility extras | New replies are announced |
| Analytics events | `support_rated` |
| Features | TRS-F05 |

### TRS-S11 Support desk

| Aspect | Specification |
| --- | --- |
| Route | staff `/support`, `/support/{ticketId}` |
| Purpose | Answer tickets with the least access |
| Persona and access | `trust.ticket.read`, `trust.ticket.reply` |
| Reached from / leads to | TRS-S21 / TRS-S12, TRS-S20, PAY-S16 |
| Layout | LT-LIST with thread and side column |
| Sections and components | Queue; thread; internal notes in another colour and with a label; ticket-safe facts; "Ask for access" dialog; view log |
| Data | TRS-E06, TRS-E07 |
| Actions | TRS-P23, TRS-P24, TRS-P25, TRS-P26, TRS-P29; on a did-not-start dispute ticket, REC-P77 |
| Validation | Access field table |
| States | Empty: "No tickets are waiting." Access refused: "The person did not agree. Continue without access." |
| Small screen | Answering works |
| Accessibility extras | Keyboard send needs Ctrl+Enter |
| Analytics events | None |
| Features | TRS-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TRS-S11.areas | What do you need to see? | Checkbox list | Yes | — | Closed list | Choose at least one area | |
| TRS-S11.minutes | For how long | Radio | Yes | 15 | 15, 30, 60 | Choose a time | |
| TRS-S11.mode | Type | Radio | Yes | View only | View, assisted change | — | |
| TRS-S11.reason | Reason shown to the person | Text area | Yes | — | 20 to 1,000 | Give a reason of at least 20 characters | |

### TRS-S12 Account (staff)

| Aspect | Specification |
| --- | --- |
| Route | staff `/accounts`, `/accounts/{accountId}` |
| Purpose | Find an account and act under policy |
| Persona and access | `identity.account.read`; each action by its own permission |
| Reached from / leads to | TRS-S05, TRS-S11 / TRS-S20 |
| Layout | Search form, then LT-DETAIL |
| Sections and components | State; masked contacts with "Show"; capabilities; memberships; actions in force; tickets and cases ("Trust case open" only for support); areas of an active grant with a timer; security events (`identity.security_event.read`, only with an open ticket, case or incident: device and city, no full network address, each read logged); recovery requests waiting for review with "Accept" and "Refuse" (`identity.recovery.review`, second person); evidence named by a case with "Revoke" (`skills.evidence.revoke`, step-up, second person) |
| Data | IDN-E01 by its interface, IDN-E14 and SKL evidence by their interfaces, TRS-E03, TRS-E07 |
| Actions | TRS-P30, TRS-P31, TRS-P32, TRS-P33, IDN-P83, SKL-P34 |
| Validation | Name needs a second detail; reason and reference for each action |
| States | No result: "No account matches. Check the spelling or use the account ID." |
| Small screen | Read only |
| Accessibility extras | Timer read at 5 and 1 minutes |
| Analytics events | None |
| Features | TRS-F08, TRS-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TRS-S12.term | Email, phone, account ID or name | Text | Yes | — | 3 to 254 | Enter at least 3 characters | |
| TRS-S12.second_detail | Second detail | Text | With a name | — | Country, birth year or organization | Add a second detail to search by name | |
| TRS-S12.reference | Ticket or case | Text | Yes | From the page | Must be open | Enter an open ticket or case | |
| TRS-S12.kind | Action | Select | Yes | — | Restrict feature, restrict account, end sessions, restore | Choose an action | |
| TRS-S12.ends_at | Until | Date | For restrictions | 7 days | 1 to 90 days | Choose a date within 90 days | |
| TRS-S12.reason | Reason | Text area | Yes | — | 20 to 1,000 | Give a reason of at least 20 characters | |

### TRS-S13 Support access

| Aspect | Specification |
| --- | --- |
| Route | `/settings/safety/access`, and a request dialog |
| Purpose | Agree, refuse, stop and see staff access |
| Persona and access | Account owner; step-up to agree |
| Reached from / leads to | Push, TRS-S10 / TRS-S02 |
| Layout | Dialog (PAT-15) and history list |
| Sections and components | Who, why, which areas, how long; areas can be removed; "Agree" and "Refuse" have equal weight; banner on every page during access with "Stop access"; history with everything opened |
| Data | TRS-E07 |
| Actions | TRS-P27, TRS-P28, TRS-P29 |
| Validation | At least one area to agree |
| States | Empty: "Nobody from our staff has looked at your account." Refused: "We will help you without access." |
| Small screen | Banner stays visible |
| Accessibility extras | Banner is a landmark; end is announced |
| Analytics events | None |
| Features | TRS-F05 |

### TRS-S14 Approvals

| Aspect | Specification |
| --- | --- |
| Route | staff `/access/approvals` |
| Purpose | Second look at sensitive actions |
| Persona and access | Any staff role; decides only with the action's permission |
| Reached from / leads to | PLT-S01, TRS-S21 / the record concerned: TRS-S12, TRS-S19, TRS-S16, TRS-S17, TRS-S18 or TRS-S25; [return] TRS-S21 |
| Layout | LT-LIST; tabs To decide, Mine, Finished |
| Sections and components | Action, requester, reason, time left, before and after (CMP-57), consulted role |
| Data | TRS-E14 |
| Actions | TRS-P40, TRS-P41 |
| Validation | Reason needed to reject |
| States | Empty: "Nothing waits for your approval." Changed: "The record changed after this request. Ask for a new one." |
| Small screen | Decision possible after the full change was opened |
| Accessibility extras | Differences also in words |
| Analytics events | None |
| Features | TRS-F06, TRS-F07 |

### TRS-S15 Audit log

| Aspect | Specification |
| --- | --- |
| Route | staff `/audit`; organization `/o/{orgHandle}/settings/audit` |
| Purpose | Find who did what and prove completeness |
| Persona and access | `trust.audit.read`; `trust.org_audit.read` |
| Reached from / leads to | TRS-S21, ORG-S07 / the record concerned: TRS-S12, TRS-S19 or the owning screen |
| Layout | LT-LIST with CMP-26 |
| Sections and components | Filters: actor, action, target, period up to 90 days; entry detail; "Check chain" and last check (staff); export |
| Data | TRS-E08 |
| Actions | TRS-P42, TRS-P43, TRS-P44 |
| Validation | Period required; reason for export |
| States | No match: "No entries match these filters in this period." Broken chain: red banner with the first position and incident link |
| Small screen | List without export |
| Accessibility extras | Table headers repeat; hashes can be copied |
| Analytics events | None |
| Features | TRS-F06 |

### TRS-S16 Configuration

| Aspect | Specification |
| --- | --- |
| Route | staff `/config`, `/config/{key}` |
| Purpose | Change a setting safely |
| Persona and access | `trust.config.read`; change `trust.config.manage` |
| Reached from / leads to | TRS-S21 / TRS-S14, ASM-S23, CAM-S28, PLT-S12, PLT-S23, TRS-S17, TRS-S18 |
| Layout | LT-SETTINGS by domain with search |
| Sections and components | Meaning, unit, range, readers, value by scope, timeline of versions, comparison, "Restore this version" |
| Data | TRS-E09 |
| Actions | TRS-P45, TRS-P46, TRS-P47 |
| Validation | Type and range at once |
| States | Waiting: "Waiting for a second person until 11 January, 10:00." |
| Small screen | Read, and restore in an incident |
| Accessibility extras | Range stated in words |
| Analytics events | None |
| Features | TRS-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TRS-S16.scope_kind | Applies to | Select | Yes | Platform | Allowed scopes of the setting | Choose a scope | |
| TRS-S16.scope_value | Which one | Combobox | Unless platform | — | Exists | Choose a value | |
| TRS-S16.value | New value | By type | Yes | Current | Registered range | Enter a value from {min} to {max} | |
| TRS-S16.starts_at | Starts | Date and time | Yes | Now | Not in the past | Choose a time from now on | Zone shown |
| TRS-S16.ends_at | Ends | Date and time | No | — | After start | Choose a time after the start | |
| TRS-S16.consulted_role | Consulted | Select | Critical settings | — | Finance, privacy, security | Name who was consulted | |
| TRS-S16.reason | Reason | Text area | Yes | — | 20 to 1,000 | Give a reason of at least 20 characters | |

### TRS-S17 Feature flags

| Aspect | Specification |
| --- | --- |
| Route | staff `/config/flags`, `/config/flags/{key}` |
| Purpose | Control exposure; stop a broken function |
| Persona and access | `trust.config.read`; `trust.flag.manage` |
| Reached from / leads to | TRS-S16 / TRS-S14 |
| Layout | LT-LIST, then LT-FORM |
| Sections and components | List with owner, state, share, expiry; "Pause now"; rule rows |
| Data | TRS-E10 |
| Actions | TRS-P49, TRS-P50, TRS-P51 |
| Validation | Field table |
| States | Empty: "No flags match." Expired flags have a warning label |
| Small screen | Pause works |
| Accessibility extras | "Pause now" has a confirmation that names the flag |
| Analytics events | None |
| Features | TRS-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TRS-S17.key | Key | Text | Yes | — | 3 to 80, lower case, dots, underscores; unique | Use lower case letters, dots and underscores | Fixed after creation |
| TRS-S17.description | What it does | Text area | Yes | — | 20 to 500 | Describe it in at least 20 characters | |
| TRS-S17.owner_id | Owner | Person picker | Yes | Me | Active staff | Choose an owner | |
| TRS-S17.rules | Who gets it | Rule builder | Yes | Nobody | Percentage 0 to 100 | Enter 0 to 100 | |
| TRS-S17.safe_default | When off or unreadable | Switch | Yes | Off | — | — | |
| TRS-S17.client_safe | May be sent to apps | Switch | Yes | Off | — | — | |
| TRS-S17.expires_at | Ends | Date | Yes | 90 days | At most 180 days | Choose a date within 180 days | |

### TRS-S18 Policy documents

| Aspect | Specification |
| --- | --- |
| Route | staff `/config/policies`, `/config/policies/{slug}`; public reading at `/policies/{policySlug}` |
| Purpose | Write, date and publish policies; let people read every version |
| Persona and access | `trust.policy.publish`; public reading |
| Reached from / leads to | TRS-S16, footer / TRS-S14 |
| Layout | LT-FORM with languages side by side; public: LT-DETAIL with outline |
| Sections and components | Editor by language (CMP-13), clause codes, comparison with the last version, number of people who must accept again |
| Data | TRS-E11 |
| Actions | TRS-P52, TRS-P53, TRS-P54 |
| Validation | Field table |
| States | Missing language, public: "This text is not available in Hindi yet. You can read it in English." |
| Small screen | Reading only |
| Accessibility extras | Headings and outline; print view |
| Analytics events | `policy_viewed` |
| Features | TRS-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TRS-S18.bodies | Text | Rich text by language | Yes | Last version | English and Hindi | Add the {language} text | |
| TRS-S18.change_summary | What changed | Text area | Yes | — | 20 to 1,000 | Summarize the change | Shown to people |
| TRS-S18.material_change | People must accept again | Switch | Yes | Off | — | — | |
| TRS-S18.applies_to | Countries and roles | Multi-select | No | All | — | — | |
| TRS-S18.effective_at | In force from | Date | Yes | 15 days ahead | Material change: at least 15 days | Choose a date at least 15 days ahead | (config) |
| TRS-S18.counsel_reference | Counsel's reference | Text | Yes | — | 3 to 60 | Enter the reference | |

### TRS-S19 Organization (staff)

| Aspect | Specification |
| --- | --- |
| Route | staff `/organizations`, `/organizations/{orgId}` |
| Purpose | Read an organization's state and restrict or restore it |
| Persona and access | `organizations.organization.read`; actions by their permission |
| Reached from / leads to | TRS-S05, TRS-S08 / TRS-S14, ORG verification |
| Layout | LT-DETAIL |
| Sections and components | Verification, domains, owners (masked), posts, credentials issued, cases, actions; effect preview: "214 candidates keep access to their applications" |
| Data | ORG-E01 by its interface, TRS-E03 |
| Actions | TRS-P34, TRS-P35, TRS-P36 |
| Validation | Case, reason and end date, as TRS-S12 |
| States | No result: "No organization matches." Waiting: "Restriction waits for a second person." |
| Small screen | Read only |
| Accessibility extras | None beyond the default |
| Analytics events | None |
| Features | TRS-F08 |

### TRS-S20 Merge accounts

| Aspect | Specification |
| --- | --- |
| Route | staff `/accounts/merges/{mergeId}`; person `/settings/account/merge/{mergeId}` |
| Purpose | Join two accounts of one person without loss |
| Persona and access | Person with both accounts and step-up; staff `identity.account.merge` |
| Reached from / leads to | TRS-S12, TRS-S10 / TRS-S14 |
| Layout | PAT-04 steps: prove both, choose, preview, wait, done |
| Sections and components | Proof state for both; which account stays; conflicts field by field; list of what moves; state by domain (staff); "Undo" with last date |
| Data | TRS-E15 |
| Actions | TRS-P37, TRS-P38, TRS-P39 |
| Validation | Both proofs within 10 minutes; every conflict chosen |
| States | Blocked: "These accounts cannot be joined now, because a payout is still open. Try again after it is settled." |
| Small screen | Person's steps work fully |
| Accessibility extras | Comparison as a list with both values read |
| Analytics events | `account_merge_completed` |
| Features | TRS-F08 |

### TRS-S21 Staff home and dashboard

| Aspect | Specification |
| --- | --- |
| Route | staff `/` |
| Purpose | See what needs me and how the platform is doing |
| Persona and access | `trust.dashboard.read`; sections by role |
| Reached from / leads to | [staff sign-in] IDN-S03 on the staff host with IDN-S04 / [staff rail] by role: TRS-S04, TRS-S06, TRS-S11, TRS-S12, TRS-S14, TRS-S15, TRS-S16, TRS-S22, TRS-S25, LRN-S24, ORG-S09, CRD-S14, MNT-S17, SKL-S08, PAY-S14, PAY-S15, PAY-S16, PAY-S17, PAY-S18, PAY-S19, PAY-S20, PLT-S14, PLT-S27, PLT-S28, PLT-S29 |
| Layout | LT-DASH |
| Sections and components | Alerts; my work; sections Operations, Trust, Support, Career loop, Learning, Money; charts (CMP-54) with definition and time |
| Data | PLT-E12 |
| Actions | TRS-P55 |
| Validation | Period at most 24 months |
| States | Nothing urgent: "No target is at risk right now." Stale: "Last updated 3 hours ago" |
| Small screen | Alerts and my work first |
| Accessibility extras | Each chart has a table |
| Analytics events | None |
| Features | TRS-F09 |

### TRS-S22 Privacy desk

| Aspect | Specification |
| --- | --- |
| Route | staff `/privacy`, `/privacy/holds` |
| Purpose | Finish data requests and manage holds on time |
| Persona and access | `identity.data_request.manage`; `trust.legal_hold.manage`; `trust.incident.manage` for breach records |
| Reached from / leads to | TRS-S21 / TRS-S14, TRS-S23 |
| Layout | LT-LIST with detail; tabs Requests, Holds, Breach records |
| Sections and components | Deadline; state for each domain; exceptions; answer preview; hold form with count of records; breach record with reporting clocks |
| Data | IDN-E11 by its interface, TRS-E12, TRS-E17 |
| Actions | TRS-P56, TRS-P57, TRS-P58, TRS-P59, TRS-P60, TRS-P67, TRS-P68 |
| Validation | Refusal needs a listed ground |
| States | Empty: "No requests need a person." |
| Small screen | Read only |
| Accessibility extras | Domain states as a list |
| Analytics events | None |
| Features | TRS-F10 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TRS-S22.title | Name of the hold | Text | Yes | — | 5 to 120 | Enter at least 5 characters | |
| TRS-S22.scope | What is held | Scope builder | Yes | — | At least one person, organization or case | Choose what to hold | Shows record count |
| TRS-S22.legal_basis | Legal basis | Text area | Yes | — | 20 to 1,000 | State the legal basis | |
| TRS-S22.tell_person | Tell the person | Switch | Yes | On | Off needs a ground in the basis | Explain why the person is not told | |
| TRS-S22.review_at | Review on | Date | Yes | 180 days | At most 180 days | Choose a date within 180 days | |
| TRS-S22.breach_title | What happened? | Text | Breach record | — | 5 to 120 | Enter at least 5 characters | |
| TRS-S22.breach_detected_at | When was it found? | Date and time | Breach record | Now | Not in the future | Choose a past time | Starts the clocks |
| TRS-S22.breach_data | Which data? | Checkboxes | Breach record | — | At least one | Choose the data | |
| TRS-S22.breach_description | Describe it | Text area | Breach record | — | 20 to 5,000 | Write at least 20 characters | |

### TRS-S23 Grievances and demands

| Aspect | Specification |
| --- | --- |
| Route | staff `/privacy/grievances`, `/privacy/grievances/{grievanceId}` |
| Purpose | Answer formal complaints and authority demands inside their time |
| Persona and access | `trust.grievance.handle` |
| Reached from / leads to | TRS-S22 / TRS-S05, TRS-S14 |
| Layout | LT-LIST, LT-DETAIL |
| Sections and components | Two clocks; complaint; linked case; answer; demand form: authority, legal basis, scope asked, scope to give |
| Data | TRS-E13 |
| Actions | TRS-P62, TRS-P63 |
| Validation | Answer 20 to 5,000 characters; all four demand fields required |
| States | Empty: "No open grievances." |
| Small screen | Read and acknowledge |
| Accessibility extras | None beyond the default |
| Analytics events | None |
| Features | TRS-F10 |

### TRS-S24 Grievance form and transparency page

| Aspect | Specification |
| --- | --- |
| Route | `/policies/grievance`, `/transparency` |
| Purpose | Let anyone complain to a named officer and see how the platform acts |
| Persona and access | Public |
| Reached from / leads to | [footer] / [stay] complaint reference and transparency report on this screen; TRS-S18 for policy text |
| Layout | LT-FORM; report: LT-DETAIL |
| Sections and components | Officer's name, contact and answer times; form; report by period: reports, decisions, automatic holds, appeals, reversals, demands, grievances; methods and definitions |
| Data | TRS-E13, TRS-E11 |
| Actions | TRS-P61, TRS-P64 |
| Validation | Field table |
| States | Before the first report: "The first report will be published in {month}." Sent: "Your complaint GR-9W3K7D is received. {Officer} will answer by {date}." |
| Small screen | Tables become lists |
| Accessibility extras | Each chart has a table; data file for download |
| Analytics events | `transparency_report_viewed` |
| Features | TRS-F10 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TRS-S24.kind | Type of complaint | Radio | Yes | — | Content, purchase, personal data, accessibility, nominee request | Choose a type | |
| TRS-S24.name | Your name | Text | Yes | From account | 1 to 200 | Enter your name | |
| TRS-S24.email | Email | Email | Yes | From account | Shared type, code | Enter a valid email address | |
| TRS-S24.country | Country | Select | Yes | From region | List | Choose a country | |
| TRS-S24.text | Your complaint | Text area | Yes | — | 20 to 5,000 | Write at least 20 characters | |
| TRS-S24.subject_url | Page concerned | URL | No | — | Platform address | Enter an address of this site | |
| TRS-S24.file_ids | Files | File | No | — | 5 files | Shared file messages | |

### TRS-S25 Staff access

| Aspect | Specification |
| --- | --- |
| Route | staff `/access` |
| Purpose | Give, end and review staff roles |
| Persona and access | `identity.staff_role.manage`; read `trust.audit.read` |
| Reached from / leads to | TRS-S21 / TRS-S14 |
| Layout | LT-LIST; tabs People, Reviews |
| Sections and components | Person, roles, end date, last use, next review; "Change" form; review row with "Keep" and "Remove" |
| Data | IDN-E08 by its interface, TRS-E14 |
| Actions | TRS-P65, TRS-P66 |
| Validation | `role` one of the staff roles, `ends_at` at most 6 months ahead, `reason` 20 to 1,000; auditor cannot hold another role |
| States | Reviews empty: "All reviews are complete until {date}." |
| Small screen | Reviews only |
| Accessibility extras | None beyond the default |
| Analytics events | None |
| Features | TRS-F06 |

## PLT screens

```mermaid
flowchart LR
  header["Header"] --> S01["PLT-S01 Notifications"] --> S02["PLT-S02 Notification settings"]
  header --> S04["PLT-S04 Search"] --> S05["PLT-S05 Saved searches"]
  header --> S07["PLT-S07 Command menu"]
  S03["PLT-S03 Home"] --> S06["PLT-S06 Why this suggestion"]
  any["Any form"] --> S08["PLT-S08 Upload and my files"] --> S09["PLT-S09 Media and captions"]
  any --> S10["PLT-S10 AI draft"] --> S11["PLT-S11 AI settings"]
  learn["Player"] --> S13["PLT-S13 Offline"]
  settings["Settings"] --> S15["PLT-S15 Connected apps"]
  settings --> S22["PLT-S22 Language and region"]
  settings --> S19["PLT-S19 Availability and calendar"]
  partner["Partner app"] --> S18["PLT-S18 Authorize"] --> S15
  org["Organization settings"] --> S16["PLT-S16 API clients"] --> S17["PLT-S17 Webhooks"]
  booking["Booking or interview"] --> S20["PLT-S20 Choose a time"] --> S21["PLT-S21 Room"]
  S24["PLT-S24 Help centre"] --> S25["PLT-S25 Help article"]
  app["Mobile app"] --> S26["PLT-S26 App start"]
  staff["Staff home"] --> S12["PLT-S12 AI governance"]
  staff --> S14["PLT-S14 Metrics"]
  staff --> S23["PLT-S23 Translations"]
  staff --> S27["PLT-S27 Messages"]
  staff --> S28["PLT-S28 Search health"]
  staff --> S29["PLT-S29 Event replay"]
```

### PLT-S01 Notifications

| Aspect | Specification |
| --- | --- |
| Route | `/notifications`, and a panel from the header |
| Purpose | One list of news across contexts |
| Persona and access | Signed-in person |
| Reached from / leads to | [header] bell / [any] the item named in the notification; the screens whose entry names PLT-S01 are listed under PLT-S01 in the transition catalogue; PLT-S02 |
| Layout | LT-LIST; panel shows the last 20 in groups "Waiting for you" and "Updates" |
| Sections and components | Row: who, what, when, context, one action; filters by category and context; "Mark all as read" with undo |
| Data | PLT-E01. Messages have their own entry in the header and are not repeated here |
| Actions | PLT-P01, PLT-P02, PLT-P06 |
| Validation | None |
| States | Empty: "Nothing new. Interviews, answers and deadlines will appear here." Subject gone: "This is no longer available." |
| Small screen | Page instead of panel |
| Accessibility extras | New items announced politely, at most once a minute |
| Analytics events | `notification_opened` with type |
| Features | PLT-F01 |

### PLT-S02 Notification settings

| Aspect | Specification |
| --- | --- |
| Route | `/settings/notifications` |
| Purpose | Choose what arrives where and when |
| Persona and access | Signed-in person; one-click unsubscribe opens a result page without sign-in |
| Reached from / leads to | PLT-S01, [email] footer / [stay] saved; [return] PLT-S01 |
| Layout | LT-SETTINGS, autosave |
| Sections and components | Table category × channel (CMP-09); locked rows with the reason; single types under "Details"; quiet hours; digest; devices with push state and "Remove" |
| Data | PLT-E03, PLT-E24 |
| Actions | PLT-P03, PLT-P04, PLT-P05, PLT-P83, PLT-P84 |
| Validation | Quiet hours differ |
| States | Push blocked by the browser: how to allow it there. Unsubscribed: "You will get no more emails about courses. Change this" |
| Small screen | One category for each card |
| Accessibility extras | Each switch names category and channel |
| Analytics events | `notification_preference_changed` |
| Features | PLT-F01 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PLT-S02.matrix | Category and channel | Switches | Yes | Type table | Security and transaction locked | These notices keep your account and agreements safe, so they stay on | |
| PLT-S02.quiet_from | Quiet from | Time | Yes | 21:00 | 24 hours | Enter a time | Local zone shown |
| PLT-S02.quiet_to | Until | Time | Yes | 08:00 | Not equal to "from" | Choose another end time | |
| PLT-S02.digest | Summary | Radio | Yes | Weekly | Off, daily, weekly | — | |
| PLT-S02.digest_hour | At | Select | With a digest | 08:00 | 0 to 23 | Choose an hour | |
| PLT-S02.sound | Sound in the app | Switch | No | Off | — | — | |

### PLT-S03 Home

| Aspect | Specification |
| --- | --- |
| Route | `/home`; `/o/{orgHandle}/home`; `/teach`, `/mentor` and the other spaces |
| Purpose | The next useful action |
| Persona and access | Everyone in their active context |
| Reached from / leads to | IDN-S03 sign-in, IDN-S09 switcher / [any] the task of each home block (information architecture §5), for example JOB-S06, REC-S08, REC-S12, LRN-S06 or CAR-S04; blocks also open ASM-S11, ASM-S20, CAM-S15, CAR-S01, CRD-S09, FRL-S01, FRL-S19, LRN-S05, MNT-S14, ORG-S18, PRJ-S01, PRO-S01, PRO-S02, SOC-S06, VEN-S08 |
| Layout | LT-DASH; at most 6 blocks; block content by context in the information architecture |
| Sections and components | Primary action card; blocks with up to 5 rows; menu: Snooze, Dismiss, Hide block |
| Data | PLT-E26, PLT-E06 |
| Actions | PLT-P11, PLT-P12, PLT-P22 |
| Validation | Snooze never past the deadline |
| States | New person: "Start here: choose the work you want to do next." Nothing waits: "You are up to date." and the next plan step |
| Small screen | One column in priority order |
| Accessibility extras | Blocks are regions with headings; order equals reading order |
| Analytics events | `home_item_opened` with block key and class |
| Features | PLT-F02, PLT-F04 |

### PLT-S04 Search

| Aspect | Specification |
| --- | --- |
| Route | `/search?q=&type=`; field in the header |
| Purpose | Find any permitted object |
| Persona and access | Everyone; public results without sign-in |
| Reached from / leads to | [header] search field, `/`, `Ctrl+K`, PLT-S05, PLT-S07 / JOB-S02, LRN-S03, PRO-S10, ORG-S10, SKL-S03, COM-S03, EVT-S02, MNT-S04, SOC-S05; PLT-S05, CAM-S01, COM-S01, EVT-S01, FRL-S01, JOB-S01, LRN-S01, PRJ-S03, SOC-S08, SOC-S11 |
| Layout | LT-LIST; suggestions under the field (CMP-35) |
| Sections and components | Type tabs with counts; filters by type; row with title, context, match reason; "Promoted" place (CMP-55); "How results are ordered" |
| Data | PLT-E04 |
| Actions | PLT-P13, PLT-P14, PLT-P21, PLT-P16 |
| Validation | 1 to 200 characters |
| States | No result: "Nothing matches 'data analist pune'. Did you mean 'data analyst'? You can also remove the filter Pune." Index down: "Search is limited at the moment. You can still browse jobs and courses." |
| Small screen | Full-screen field; filters in a sheet |
| Accessibility extras | Combobox pattern; result count announced after typing stops |
| Analytics events | `search_done` with type and count, without words; `search_result_opened` with position |
| Features | PLT-F03 |

### PLT-S05 Saved searches

| Aspect | Specification |
| --- | --- |
| Route | `/search/saved` |
| Purpose | Return to a search |
| Persona and access | Signed-in person |
| Reached from / leads to | PLT-S04 / PLT-S04 |
| Layout | LT-LIST |
| Sections and components | Name (1 to 80 characters), type, filters in words, open, rename, order, delete with undo; "Clear recent searches" and its switch |
| Data | PLT-E05 |
| Actions | PLT-P15, PLT-P16, PLT-P17, PLT-P18 |
| Validation | Unique name: "You already have a search with this name" |
| States | Empty: "Save a search to open it again in one step. For new jobs, use a job alert." |
| Small screen | As is |
| Accessibility extras | Order also by "Move up" and "Move down" |
| Analytics events | `search_saved` |
| Features | PLT-F03 |

### PLT-S06 Why this suggestion

| Aspect | Specification |
| --- | --- |
| Route | Panel on any suggestion; settings at `/settings/privacy#suggestions` |
| Purpose | Explain and control suggestions |
| Persona and access | Adults; for others the settings page explains why there are none |
| Reached from / leads to | [any] item menu of a suggestion / IDN-S14 |
| Layout | CMP-18 sheet; PAT-18 |
| Sections and components | Reason; signals used; what is never used; "Not interested", "Less from this source"; switch for personal suggestions; hidden sources; "Reset" |
| Data | PLT-E06 |
| Actions | PLT-P23, PLT-P24, IDN-P51 |
| Validation | None |
| States | Off: "Personal suggestions are off. You see picks by our team." |
| Small screen | Sheet |
| Accessibility extras | "Not interested" keeps focus in the list |
| Analytics events | `suggestion_dismissed` with surface |
| Features | PLT-F04 |

### PLT-S07 Command menu

| Aspect | Specification |
| --- | --- |
| Route | Overlay on `Ctrl+K`, `Cmd+K` or `>` |
| Purpose | Reach an action by typing |
| Persona and access | Signed-in person; permitted actions only |
| Reached from / leads to | [any] `Ctrl+K`, `Cmd+K` or `>` on any page / [any] the screen of the chosen action; PLT-S04 when Enter finds no action |
| Layout | CMP-35 in a dialog, up to 12 matches in groups |
| Sections and components | Recent, Actions, Pages, Contexts |
| Data | None stored on the server |
| Actions | PLT-P25, PLT-P14 |
| Validation | 100 characters |
| States | No match: "No action matches. Press Enter to search for it." |
| Small screen | Through the search field |
| Accessibility extras | Combobox; Escape closes and returns focus |
| Analytics events | `command_used` with command key |
| Features | PLT-F05 |

### PLT-S08 Upload and my files

| Aspect | Specification |
| --- | --- |
| Route | Component in forms; list at `/settings/data/files` |
| Purpose | Add a file safely; see and clear storage |
| Persona and access | Signed-in person |
| Reached from / leads to | [any] any form, IDN-S15 / PLT-S09 |
| Layout | CMP-14, PAT-11; list LT-LIST |
| Sections and components | Allowed types and size; drop area and button; progress for each file, pause, retry; "Checking file"; storage bar; list with where each file is used |
| Data | PLT-E07 |
| Actions | PLT-P26, PLT-P27, PLT-P28, PLT-P29, PLT-P30, PLT-P31 |
| Validation | Before sending: type, size, storage |
| States | Rejected: "We could not accept this file because it did not pass the safety check." Empty list: "Files you add to your profile, projects and messages appear here." Paused: "Upload paused at 60%. It continues when you are online." |
| Small screen | Camera, photos and files as sources |
| Accessibility extras | Progress announced at 25% steps; drop is never the only way |
| Analytics events | `file_uploaded` with purpose and size class |
| Features | PLT-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PLT-S08.file | Choose a file | File | Yes | — | Table by purpose | This file is {size}. The limit is {limit} | |
| PLT-S08.alt_text | Describe the image | Text | Images shown to others | — | 1 to 500, or "Decorative" | Describe the image, or mark it as decorative | |
| PLT-S08.ai_origin | Made or changed with AI? | Radio | Realistic image, sound, video | — | Yes, no | Choose yes or no | Label follows |

### PLT-S09 Media and captions

| Aspect | Specification |
| --- | --- |
| Route | Player in pages; editor at `/files/{fileId}/captions` |
| Purpose | Watch at the right quality; correct captions |
| Persona and access | Reader with the owner's right; editor: file owner |
| Reached from / leads to | LRN-S06, SOC-S05, PLT-S08 / [return] the page before |
| Layout | LT-PLAYER; editor: video, cue list, timeline |
| Sections and components | CMP-52 with quality, speed, captions, transcript, sound only; editor with time, text, split, join, add language |
| Data | PLT-E08 |
| Actions | PLT-P29, PLT-P32 |
| Validation | Cues do not overlap; at most 200 characters |
| States | Processing: "Your video is being prepared. You can leave this page." Automatic captions: label "Automatic captions, not checked yet" |
| Small screen | Editing works one cue at a time |
| Accessibility extras | All controls by keyboard; transcript follows playback; audio description track where given |
| Analytics events | `video_played`, `captions_checked` |
| Features | PLT-F06 |

### PLT-S10 AI draft

| Aspect | Specification |
| --- | --- |
| Route | Panel beside the form that asks |
| Purpose | Get a draft and decide what to do with it |
| Persona and access | `platform.ai.use`; use case active |
| Reached from / leads to | [any] a button that names the task on the form / [return] the form; PLT-S11 |
| Layout | CMP-45, PAT-21 |
| Sections and components | What will be sent; label "Made with AI"; draft with sources; differences from the current text; "Use", "Edit", "Discard" with equal weight; "Report a problem" |
| Data | PLT-E09 |
| Actions | PLT-P33, PLT-P34, PLT-P35 |
| Validation | Input length by use case |
| States | Test open: "AI help is off while your test is open." Limit: "You have used today's AI drafts. You can continue by hand." Provider down: "No suggestion this time. You can continue by hand." |
| Small screen | Sheet under the field |
| Accessibility extras | Finished draft announced once, not word by word |
| Analytics events | `ai_draft_used` with use case and choice |
| Features | PLT-F07 |

### PLT-S11 AI settings and history

| Aspect | Specification |
| --- | --- |
| Route | `/settings/privacy/ai`; organization `/o/{orgHandle}/settings/ai` |
| Purpose | See and control AI use |
| Persona and access | Person; organization `platform.ai_policy.manage` |
| Reached from / leads to | PLT-S10, [person menu] settings / IDN-S14 |
| Layout | LT-SETTINGS |
| Sections and components | Consent; what AI is used for and never used for; history by date with "Delete content"; organization: switch for each use case, monthly limit (money, 0 or more), use so far |
| Data | PLT-E09, ORG-E05 |
| Actions | PLT-P36, PLT-P40, IDN-P51 |
| Validation | Limit: "Enter an amount of 0 or more" |
| States | Empty: "You have not used AI help yet." |
| Small screen | As is |
| Accessibility extras | None beyond the default |
| Analytics events | `ai_use_case_disabled` |
| Features | PLT-F07 |

### PLT-S12 AI governance

| Aspect | Specification |
| --- | --- |
| Route | staff `/config/ai`, `/config/ai/{useCaseKey}` |
| Purpose | Register, test, release and stop use cases |
| Persona and access | `platform.ai_policy.manage`, `platform.ai_model.manage` |
| Reached from / leads to | TRS-S16 / TRS-S14 |
| Layout | LT-LIST, then LT-DETAIL with tabs Policy, Prompt, Evaluation, Use, Reported problems |
| Sections and components | State, owner, cost today against limit; "Stop now"; version comparison; evaluation results by language and check |
| Data | PLT-E10, PLT-E09 (figures) |
| Actions | PLT-P37, PLT-P38, PLT-P39, PLT-P40 |
| Validation | Field table; release only after a passed evaluation |
| States | Empty: "No use cases are registered." Failed: "Evaluation did not pass: 91 of 100, needed 95." |
| Small screen | "Stop now" works |
| Accessibility extras | None beyond the default |
| Analytics events | None |
| Features | PLT-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PLT-S12.use_case_key | Key | Text | Yes | — | 3 to 60, unique | Use a new key | Fixed later |
| PLT-S12.purpose | Purpose | Text area | Yes | — | 20 to 500 | Describe the purpose | |
| PLT-S12.owner_id | Owner | Person picker | Yes | Me | Active staff | Choose an owner | |
| PLT-S12.allowed_fields | Data it may see | Field picker | Yes | — | No P4 field | This field may not be used | |
| PLT-S12.max_data_class | Highest data class | Select | Yes | P1 | P0 to P2, or P3 selected by the person | Choose a class | |
| PLT-S12.prompt_template | Prompt | Code area | Yes | — | 20,000 | Enter the prompt | |
| PLT-S12.model_class | Model class | Radio | Yes | Fast | Fast, strong | — | |
| PLT-S12.fallback_required | Needs a second provider | Switch | Yes | Off | — | — | |
| PLT-S12.output_schema | Output form | Code area | Yes | — | Valid JSON schema | The schema is not valid | |
| PLT-S12.limits | Validation and limits | Number and money group | Yes | 30 a day for each person | 1 or more | Enter 1 or more | |
| PLT-S12.regions | Countries | Multi-select | Yes | India | At least one | Choose a country | |
| PLT-S12.min_age | Youngest age | Number | Yes | 18 | 13 to 99 | Enter 13 or more | |
| PLT-S12.label | Label | Text | Yes | Made with AI | 3 to 60 | Enter a label | By language |

### PLT-S13 Offline and data saver

| Aspect | Specification |
| --- | --- |
| Route | `/settings/offline`; "Download" in the player; banner everywhere |
| Purpose | Prepare for no connection and see what waits to be sent |
| Persona and access | Learner; anyone with offline drafts |
| Reached from / leads to | LRN-S06, [any] offline banner / [return] the item |
| Layout | LT-SETTINGS; PAT-24 |
| Sections and components | Packs with size and end date; quality choice; waiting changes; conflict view (CMP-57); data saver switch; storage used |
| Data | PLT-E23, PLT-E24 |
| Actions | PLT-P41, PLT-P42, PLT-P43, PLT-P44 |
| Validation | Quality one of text, audio, 240p, 480p, 720p; enough space |
| States | Empty: "Download a module to study without a connection." Waiting: "3 changes are waiting to be sent." |
| Small screen | Main use |
| Accessibility extras | State changes announced once |
| Analytics events | `offline_pack_created` with quality |
| Features | PLT-F08 |

### PLT-S14 Metrics

| Aspect | Specification |
| --- | --- |
| Route | staff `/config/metrics`, `/config/metrics/{key}` |
| Purpose | Define figures once and read them |
| Persona and access | `platform.analytics.read`; `platform.metric.manage` |
| Reached from / leads to | TRS-S21 / [stay] saved definitions; [return] TRS-S21 |
| Layout | LT-LIST, LT-DETAIL |
| Sections and components | Definition, owner, sources, versions, chart with table, suppressed groups marked |
| Data | PLT-E12 |
| Actions | PLT-P46, PLT-P47, PLT-P48 |
| Validation | Field table |
| States | Empty: "No metric matches." Small group: "Not shown, because fewer than 10 people are in this group." |
| Small screen | Read only |
| Accessibility extras | Table for every chart |
| Analytics events | None |
| Features | PLT-F09 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PLT-S14.key | Key | Text | Yes | — | Unique, 3 to 80 | Use a new key | |
| PLT-S14.title | Name | Text | Yes | — | 3 to 120 | Enter a name | By language |
| PLT-S14.description | Meaning | Text area | Yes | — | 20 to 1,000 | Explain the figure | |
| PLT-S14.formula | Formula | Code area | Yes | — | 4,000 | Enter the formula | |
| PLT-S14.sources | Sources | Multi-select | Yes | — | Registered events and entities | Choose a source | |
| PLT-S14.exclusions | Left out | Text area | Yes | Staff, tests, bots | 1,000 | State what is left out | |
| PLT-S14.unit | Unit | Select | Yes | Count | List | Choose a unit | |
| PLT-S14.freshness_minutes | Update at least every | Number | Yes | 1,440 | 5 to 10,080 | Enter 5 to 10,080 minutes | |
| PLT-S14.min_group | Smallest group | Number | Yes | 10 | 10 or more | Enter 10 or more | |
| PLT-S14.dimensions | Breakdowns | Multi-select | No | — | Approved list | — | No protected data |

### PLT-S15 Connected apps

| Aspect | Specification |
| --- | --- |
| Route | `/settings/connections`; organization `/o/{orgHandle}/settings/connections` |
| Purpose | See and end links to other services |
| Persona and access | Person; organization `platform.connector.manage` |
| Reached from / leads to | [person menu] settings, ORG-S07 / [external] provider sign-in, then [return] this screen; PLT-S16, LRN-S36 |
| Layout | LT-SETTINGS: "Services I connected", "Apps that can read my data" |
| Sections and components | Name, purpose, data in words, last use, end date, "Reconnect", "Remove" |
| Data | PLT-E13, PLT-E14 authorizations |
| Actions | PLT-P49, PLT-P50, PLT-P51, PLT-P59, PLT-P60 |
| Validation | Removal states its effect |
| States | Empty: "No other service is connected." Needs attention: "Reconnect to keep your project up to date. Last contact on 2 March." |
| Small screen | As is |
| Accessibility extras | None beyond the default |
| Analytics events | `connection_removed` with provider |
| Features | PLT-F10, PLT-F11 |

### PLT-S16 API clients

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/settings/connections/clients`; staff review `/config/clients` |
| Purpose | Create, test and submit a client; review it |
| Persona and access | `platform.api_client.manage`; staff `platform.partner.approve` |
| Reached from / leads to | PLT-S15 / PLT-S17 |
| Layout | LT-LIST, then LT-DETAIL with tabs Details, Secrets, Use, Review |
| Sections and components | State; sandbox and production; scopes with plain meaning; secret shown once with copy; calls, errors and limits; review notes |
| Data | PLT-E14 |
| Actions | PLT-P52, PLT-P53, PLT-P54, PLT-P55, PLT-P56 |
| Validation | Field table |
| States | Empty: "Connect your HR system or website. Create a client and test it with sample data first." Secret: "Copy this secret now. You cannot see it again." |
| Small screen | Read only |
| Accessibility extras | Copy confirms in words |
| Analytics events | `api_client_created` |
| Features | PLT-F10 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PLT-S16.name | Name people will see | Text | Yes | — | 3 to 80, unique in the organization | Enter a name | |
| PLT-S16.purpose | What it does | Text area | Yes | — | 20 to 500 | Describe the purpose | Shown to people |
| PLT-S16.contact_email | Technical contact | Email | Yes | Me | Shared type | Enter a valid email address | |
| PLT-S16.privacy_url | Privacy notice | URL | Personal data | — | https | Enter an https address | |
| PLT-S16.redirect_uris | Return addresses | URL list | Personal data | — | 1 to 10, https, no wildcard | Enter an https address without * | |
| PLT-S16.scopes | Access | Checkbox list | Yes | — | At least one | Choose at least one scope | |
| PLT-S16.security_answers | Security questions | Form group | For production | — | All answered | Answer every question | Storage, deletion, incident contact |

### PLT-S17 Webhooks

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/settings/connections/webhooks` |
| Purpose | Receive events and repair gaps |
| Persona and access | `platform.webhook.manage` |
| Reached from / leads to | PLT-S16 / [stay] delivery state and repairs on this screen; [return] PLT-S16 |
| Layout | LT-LIST, LT-DETAIL |
| Sections and components | Endpoint state; event types; secret rotation; deliveries with payload and answer; "Send again" for one or a period |
| Data | PLT-E15, PLT-E16 |
| Actions | PLT-P61, PLT-P62, PLT-P63, PLT-P64, PLT-P65 |
| Validation | `url` required, https and public: "Enter a public https address"; `event_types` at least one: "Choose an event" |
| States | Empty: "Add an address to hear about applications and hires at once." Failing: "No successful delivery since 09:10. It will be switched off on 13 January." |
| Small screen | Read only |
| Accessibility extras | Payload as text with copy |
| Analytics events | `webhook_created` |
| Features | PLT-F10 |

### PLT-S18 Authorize an app

| Aspect | Specification |
| --- | --- |
| Route | `/authorize` |
| Purpose | Let a person decide about sharing data with an app |
| Persona and access | Signed-in adult |
| Reached from / leads to | [external] partner app / [external] partner app callback with the grant or the refusal |
| Layout | LT-FOCUS; PAT-15 |
| Sections and components | Who asks (verified organization), purpose, each data item with a preview, end date, how to remove; "Allow" and "Refuse" with equal weight |
| Data | PLT-E14 |
| Actions | PLT-P57 |
| Validation | Optional items can be left out; a résumé or evidence item is chosen by the person |
| States | Bad request: "This app sent a request we cannot accept. Nothing was shared." |
| Small screen | As is |
| Accessibility extras | Consequence stated before the buttons |
| Analytics events | `authorization_decided` |
| Features | PLT-F10 |

### PLT-S19 Availability and calendar

| Aspect | Specification |
| --- | --- |
| Route | `/calendar`; rules at `/calendar/availability` |
| Purpose | See appointments and set free hours |
| Persona and access | Signed-in person |
| Reached from / leads to | [header] calendar / PLT-S21, the item of an appointment, LRN-S15, MNT-S06; PLT-S15 to connect an outside calendar (INT-50) |
| Layout | Calendar by day, week or list; rules LT-FORM |
| Sections and components | Entries of all contexts with their name; list view as an equal form; weekly hours, exceptions, notice, pause; private feed address with "Replace address"; connected calendar (R4) |
| Data | PLT-E17, PLT-E18, PLT-E13 |
| Actions | PLT-P66, PLT-P67, PLT-P69, PLT-P70, PLT-P73, PLT-P50 |
| Validation | Field table |
| States | Empty: "No appointments this week." Changed hours: "2 confirmed meetings are outside your new hours. They stay as they are." |
| Small screen | List view first |
| Accessibility extras | Times read with zone; no drag needed |
| Analytics events | `availability_saved` |
| Features | PLT-F11 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PLT-S19.purpose | These hours are for | Select | Yes | Everything | Interview, mentoring, teaching, everything | Choose a purpose | |
| PLT-S19.tz | Time zone | Combobox | Yes | From the account | IANA list | Choose a time zone | |
| PLT-S19.weekly | Weekly hours | Hour rows | Yes | Mon to Fri 10:00 to 17:00 | No overlap; end after start | These hours overlap | |
| PLT-S19.exceptions | Different on these days | Date rows | No | — | From today | Choose a date from today | |
| PLT-S19.min_notice_minutes | Shortest notice | Select | Yes | 12 hours | 0 to 14 days | Choose a value | |
| PLT-S19.buffer_minutes | Pause between meetings | Select | Yes | 10 minutes | 0 to 120 | Choose a value | |
| PLT-S19.max_per_day | Most in a day | Number | No | — | 1 to 20 | Enter 1 to 20 | |
| PLT-S19.window_days | Bookable ahead | Number | Yes | 30 | 1 to 90 days | Enter 1 to 90 | |

### PLT-S20 Choose a time

| Aspect | Specification |
| --- | --- |
| Route | Step inside a booking or interview page |
| Purpose | Agree on a time in the person's own zone |
| Persona and access | Party to the booking |
| Reached from / leads to | REC-S08, MNT-S05, EVT-S03, JOB-S06 / [stay] confirmation step; PLT-S19 |
| Layout | CMP-50, PAT-12 |
| Sections and components | Zone with change; days with free times; the other person's local time; hold timer 15 minutes, or 10 for mentoring; "None of these suits me" |
| Data | PLT-E18, PLT-E17 |
| Actions | PLT-P68 |
| Validation | One time |
| States | No time: "No shared time in these two weeks. Look at later dates or ask for other times." Taken: "Someone just took this time. These are close: …" Before R4: "Your outside calendar is not checked." |
| Small screen | Day first, then times as a list |
| Accessibility extras | Times are radio buttons grouped by day; hold can be extended once |
| Analytics events | `slot_chosen` |
| Features | PLT-F11 |

### PLT-S21 Meeting room

| Aspect | Specification |
| --- | --- |
| Route | `/meet/{roomId}` |
| Purpose | Test devices, meet, leave a clean record |
| Persona and access | Participants; host controls `platform.meeting.host` |
| Reached from / leads to | PLT-S01 reminder, PLT-S19 / the owner's follow-up page: MNT-S09 (parties), REC-S09 (assigned interviewers), LRN-S16 (session host) or EVT-S06 (organizer roles) |
| Layout | Pre-join LT-FOCUS, room LT-PLAYER |
| Sections and components | Name shown, camera, microphone, speaker test, recording question; room: people, chat, screen, captions, raised hand, "Sound only", host panel, recording sign, leave |
| Data | PLT-E19 |
| Actions | PLT-P71, PLT-P72 |
| Validation | None required except the recording answer |
| States | Early: "The room opens at 09:50." Host missing after 10 minutes: "The host has not joined. We have told them." Weak connection: "We turned off your picture to keep the sound clear." After leaving, each person returns to the page they came from. |
| Small screen | Speaker first; controls at the bottom, 44 px |
| Accessibility extras | Shortcuts can be switched off; captions adjustable; joins and leaves announced quietly |
| Analytics events | `meeting_joined` with kind and media |
| Features | PLT-F11 |

### PLT-S22 Language and region

| Aspect | Specification |
| --- | --- |
| Route | `/settings/preferences` |
| Purpose | Set language, zone and display |
| Persona and access | Everyone; visitors choose language in the footer |
| Reached from / leads to | [person menu] / [stay] saved on this screen |
| Layout | LT-SETTINGS, autosave |
| Sections and components | Fields below; sample of date, number and money |
| Data | IDN-E01 |
| Actions | PLT-P74, PLT-P75, IDN-P84 |
| Validation | Lists only |
| States | Load failed: "We could not load Hindi. English is shown for now." |
| Small screen | As is |
| Accessibility extras | Each language is named in its own script and marked |
| Analytics events | `language_changed` |
| Features | PLT-F12, PLT-F08 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PLT-S22.language | Language | Select | Yes | Browser | Active languages | Choose a language | Formats follow language and country |
| PLT-S22.country | Country | Select | Yes | From registration | List | Choose a country | Effect is explained first |
| PLT-S22.time_zone | Time zone | Combobox | Yes | Browser | IANA list | Choose a time zone | |
| PLT-S22.theme | Display | Radio | Yes | As the system | Light, dark, system, high contrast | — | On the device |
| PLT-S22.data_saver | Use less data | Switch | No | Off | — | — | On the device |

### PLT-S23 Translations

| Aspect | Specification |
| --- | --- |
| Route | staff `/config/translations` |
| Purpose | Translate and review texts in context |
| Persona and access | `platform.translation.manage` |
| Reached from / leads to | TRS-S16 / [stay] saved translations; [return] TRS-S16 |
| Layout | LT-LIST with editor |
| Sections and components | Work list by state; source, description, screen picture, limit; translation; earlier version; completeness by language |
| Data | PLT-E20 |
| Actions | PLT-P76, PLT-P77 |
| Validation | `text` required, within the limit, same placeholders: "Keep {name} in the text"; review by another person |
| States | Empty: "Nothing to translate in this list." |
| Small screen | Review only |
| Accessibility extras | Field has the language of the translation |
| Analytics events | None |
| Features | PLT-F12 |

### PLT-S24 Help centre

| Aspect | Specification |
| --- | --- |
| Route | `/help`; panel on any page; editor at staff `/config/help` |
| Purpose | Find an answer or a person |
| Persona and access | Public; editor `platform.help.manage` |
| Reached from / leads to | [header] help / PLT-S25, TRS-S09, TRS-S01 |
| Layout | Search, topics by role, contact; panel CMP-18 |
| Sections and components | Articles for this page; tours to start again; search; "Contact support"; editor fields: title 5 to 120, body, kind, pages, roles, owner, review date within 12 months, language, up to 5 tour steps |
| Data | PLT-E21 |
| Actions | PLT-P78, PLT-P81, PLT-P82 |
| Validation | As the editor fields |
| States | No result: "No article matches. Contact support and we will answer." |
| Small screen | Panel becomes a page |
| Accessibility extras | Panel does not trap focus; tour steps close with Escape |
| Analytics events | `help_searched` with result count; `tour_finished` |
| Features | PLT-F13 |

### PLT-S25 Help article

| Aspect | Specification |
| --- | --- |
| Route | `/help/{articleSlug}` |
| Purpose | Answer one question |
| Persona and access | Public |
| Reached from / leads to | PLT-S24, errors / the page concerned, TRS-S09 |
| Layout | LT-DETAIL with outline |
| Sections and components | Steps, link to the page concerned, last checked date, "Did this help?" with optional text (500) |
| Data | PLT-E21 |
| Actions | PLT-P79, PLT-P80 |
| Validation | None |
| States | Feature not available to the person: "This needs the role Recruiter. Your administrator can give it." |
| Small screen | As is |
| Accessibility extras | Pictures have text; steps are lists |
| Analytics events | `help_rated` |
| Features | PLT-F13 |

### PLT-S26 App start and permissions

| Aspect | Specification |
| --- | --- |
| Route | In the native apps |
| Purpose | Start safely, explain permissions, handle old versions |
| Persona and access | App users |
| Reached from / leads to | [external] app icon, link or push / the linked screen, or PLT-S03 |
| Layout | LT-FOCUS |
| Sections and components | Biometric unlock; one-sentence explanation before each system permission, with "Not now"; update notice with end date; update page with web link |
| Data | PLT-E24 |
| Actions | PLT-P83, PLT-P84, PLT-P85 |
| Validation | None |
| States | Blocked version: "This version is no longer safe to use. Update the app, or continue on the web." Offline: opens downloads |
| Small screen | Main use |
| Accessibility extras | System text size and screen reader; no gesture without a button |
| Analytics events | `push_permission_answered` |
| Features | PLT-F14, PLT-F01 |

### PLT-S27 Messages and delivery

| Aspect | Specification |
| --- | --- |
| Route | staff `/operations/messages` |
| Purpose | Edit templates and keep delivery healthy |
| Persona and access | `platform.health.read`, `platform.template.manage`, `platform.broadcast.send` |
| Reached from / leads to | TRS-S21 / TRS-S14 |
| Layout | LT-DASH with tabs Health, Types, Broadcasts |
| Sections and components | Accepted and delivered by channel and provider; current provider; type list; template editor by language with sample data; broadcast with audience, preview, test |
| Data | PLT-E01, PLT-E02 |
| Actions | PLT-P07, PLT-P08, PLT-P09 |
| Validation | `subject` 1 to 120, `body` 1 to 5,000, `push_text` 1 to 120, both languages; broadcast needs a test and `send_at` from now |
| States | Healthy: "All channels are inside their targets." |
| Small screen | Health only |
| Accessibility extras | Preview also as plain text |
| Analytics events | None |
| Features | PLT-F01 |

### PLT-S28 Search health

| Aspect | Specification |
| --- | --- |
| Route | staff `/operations/search` |
| Purpose | Keep results fresh and useful |
| Persona and access | `platform.health.read`; `platform.search.reindex` |
| Reached from / leads to | TRS-S21 / TRS-S14 |
| Layout | LT-DASH |
| Sections and components | Delay by type; differences from sources; empty searches without names; rebuild with progress; weights with test result |
| Data | PLT-E04 |
| Actions | PLT-P19, PLT-P20 |
| Validation | Weights add up to 100 |
| States | Rebuild: "Old index is in use until the new one is complete, 62%." |
| Small screen | Read only |
| Accessibility extras | None beyond the default |
| Analytics events | None |
| Features | PLT-F03 |

### PLT-S29 Event replay and background work

| Aspect | Specification |
| --- | --- |
| Route | staff `/operations/events` |
| Purpose | Find and repair failed events and stuck work |
| Persona and access | `platform.health.read`; `platform.event.replay`; `platform.job.manage` |
| Reached from / leads to | TRS-S21 / TRS-S14 |
| Layout | LT-LIST; tabs Dead events, Consumers, Operations |
| Sections and components | Consumer delay; failed events by type and error; "Replay" with count; operations with "Cancel" |
| Data | PLT-E22, PLT-E25 |
| Actions | PLT-P86, PLT-P87, PLT-P88, PLT-P89 |
| Validation | `reason` 20 to 1,000; over 1,000 events needs a second person |
| States | Empty: "No failed events." |
| Small screen | Read only |
| Accessibility extras | None beyond the default |
| Analytics events | None |
| Features | PLT-F01, TRS-F09 |
