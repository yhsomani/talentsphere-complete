# Functional requirements

This file owns the functional requirements that hold in every domain and belong to none, the state machines and calculations that several domains share, and the map to the feature files. A feature file states only what is particular to it. If it needs a different value, it says so and names the requirement here that it changes. Nothing here is built.

## 1. How to read it

`FR-01` is a requirement, `FR-01.A1` its acceptance criterion and `FR-01.T1` the test. "The person" is anyone who uses the product. "The owner" is the person or organization that a record belongs to. Numbers marked "(config)" are starting values that change under [TRS-F07](../features/trust-platform/SPEC.md).

Some behaviour that holds everywhere has its own owner. It is not repeated here.

| Matter | Owner |
| --- | --- |
| Rules about people, evidence, decisions, money and records (`GEN-B01` and following) | [Business rules](BUSINESS_RULES.md) |
| How forms, lists, undo, uploads, consent, payment and AI output look and behave (`PAT-01` and following) | [UX specification](../03-experience/UX_SPECIFICATION.md#2-interaction-patterns) |
| Loading, empty, error and conflict states; field types | [Screen specifications](../03-experience/SCREEN_SPECIFICATIONS.md) |
| Sign-in, contexts, consent, export and deletion of an account | IDN-F01 to IDN-F08 in [identity-profile](../features/identity-profile/SPEC.md) |
| Notifications, home, search, recommendations, files, AI, offline use, analytics, calendar, languages | PLT-F01 to PLT-F14 in [trust-platform](../features/trust-platform/SPEC.md) |
| Reports, cases, support, audit log, configuration | TRS-F01 to TRS-F10 in [trust-platform](../features/trust-platform/SPEC.md) |
| Permissions and two-person approval | [Access control](../02-architecture/ACCESS_CONTROL.md) |
| Error codes, paging, idempotency, versions | [API specification](../02-architecture/API_SPECIFICATION.md) |
| Speed, availability, security and accessibility targets | [Non-functional requirements](NFR.md) |

## 2. Accounts and contexts

Base: IDN-F05, IDN-F06, GEN-B01, GEN-B32, PAT-27.

| ID | Behaviour | Input → output | Exceptions |
| --- | --- | --- | --- |
| FR-01 | Each browser tab or app session has one active context. What is saved there belongs to that context, even if another tab uses a different one | Action → record with context and actor | None |
| FR-02 | Personal records are made only in the personal context: profile, applications, own learning, goals, personal orders. In an organization context the product offers to change context first and keeps what was typed | Action → offer to change context | Training assigned by an organization is still learned in the personal context |
| FR-03 | When access ends while a page is open, the next request is refused, the page removes the data and says "You no longer have access to" with the name of the thing | Request → refusal | Text that the person was writing and had not saved can be copied for 10 minutes |

| Criterion | Given / When / Then | Test | Level |
| --- | --- | --- | --- |
| FR-01.A1 | Given two tabs with different contexts, when each saves a record, then each record has the context of its tab | FR-01.T1 | E2E |
| FR-02.A1 | Given an organization context and a typed cover note, when the person applies for a job, then the product asks to change context and the note is still there afterwards | FR-02.T1 | E2E |
| FR-03.A1 | Given a removed member with an open list, when they open an item, then the answer is a refusal and the list is empty | FR-03.T1 | security |

## 3. Creation and drafts

Base: PAT-03, PAT-04, PAT-05, GEN-B64.

| ID | Behaviour | Input → output | Exceptions |
| --- | --- | --- | --- |
| FR-04 | Content that others will see starts as a private draft. A draft may break rules; publishing may not. "Publish" runs all checks and lists every problem at once, each with a link to its field | Draft → published version, or list of problems | Messages and comments are not drafts on the server; unsent text stays on the device for 7 days |
| FR-05 | A draft that nobody changed for 180 days (config) is deleted. The owner is told 14 days before | Age of the draft → notice, deletion | An application draft is deleted 30 days after its last change and stays usable for a similar job after the post closes (JOB-F05). An order draft follows PAY |
| FR-06 | Jobs, courses, events, assessments, services and drives can be copied. The copy is a draft titled "Copy of" and the name. It has no dates, people, reviews, figures, approvals or publication state | Record → draft | Material that the person may not reuse is left out and named |

| Criterion | Given / When / Then | Test | Level |
| --- | --- | --- | --- |
| FR-04.A1 | Given a draft with 4 problems in 2 sections, when "Publish" is pressed, then all 4 are listed and nothing is published | FR-04.T1 | UI |
| FR-05.A1 | Given a draft untouched for 166 days, then one notice is sent, and an edit starts the period again | FR-05.T1 | integration |
| FR-06.A1 | Given a closed job is copied, then the draft has no dates, applicants or approval | FR-06.T1 | integration |

## 4. Publishing and visibility

Base: PAT-28, GEN-B52, PRO-F05 for profiles.

| ID | Behaviour | Input → output | Exceptions |
| --- | --- | --- | --- |
| FR-07 | Everything that can be published has an audience from the list its feature allows. The audience stands beside the publish button and on the published thing. The default is the narrowest that serves the purpose | Audience → visible audience | None |
| FR-08 | A narrower audience takes effect with the next request. The dialog says that copies others made earlier cannot be called back | New audience → "not found" for those who lost access | What the other party relies on, such as a sent offer or a submitted application, cannot be hidden from them |
| FR-09 | An edit of published content makes a new version. People who applied, bought, signed or accepted keep access to the version they accepted | Edit → version | A course, job or contract can have stricter rules (LRN-B09, JOB-B09, FRL-B09) |
| FR-10 | While a new version waits for review, the last published version stays visible | Submission → "In review" for the owner | A first publication is not visible before approval |
| FR-11 | Publication can be planned from 5 minutes to 180 days ahead (config) in a named time zone, and cancelled until then. All checks run again at that time | Time → state "Planned" | If a check fails, nothing is published and the owner is told at once |

| Criterion | Given / When / Then | Test | Level |
| --- | --- | --- | --- |
| FR-07.A1 | Given a new thing is published without a choice of audience, then it has the narrowest default of its feature | FR-07.T1 | security |
| FR-08.A1 | Given a public project is set to "only me", then a second person who reloads gets "not found" | FR-08.T1 | E2E |
| FR-09.A1 | Given a job is edited after an application, then the candidate can open the version they applied to | FR-09.T1 | integration |
| FR-10.A1 | Given a live course with a new version in review, then learners see the old version | FR-10.T1 | integration |
| FR-11.A1 | Given an organization loses its verification before a planned job, then the job is not published and the recruiter is told | FR-11.T1 | integration |

## 5. Lists, search and filters

Base: PAT-01, PAT-02, PLT-F03.

| ID | Behaviour | Input → output | Exceptions |
| --- | --- | --- | --- |
| FR-12 | The page address holds filters, order and search words. Sharing it shares the question, not the right to see the answer: each reader gets only what they may see | Address → own result | Words that search for people are not put in the address |
| FR-13 | Choices inside one filter mean "any of"; different filters mean "all of". Where "must have all" is offered, it is a visible choice beside the filter | Choices → items | None |
| FR-14 | Words match without regard to case and accents. One typing error is forgiven from 5 letters and two from 9. "Showing results for" names a changed word and offers the original. Quotation marks switch this off | 2 to 200 characters → items | Organization names and IDs are matched exactly first |
| FR-15 | Lists of applicants or candidates offer order by date, name, stage and stated filters only. No key exists for a computed fit | Sort key → order | None |
| FR-16 | A count, facet or suggestion is computed after access rights, and is left out if it would reveal a hidden record | Query → counts | None |

| Criterion | Given / When / Then | Test | Level |
| --- | --- | --- | --- |
| FR-12.A1 | Given a recruiter sends a filtered address to a person outside the organization, then that person gets "not found" | FR-12.T1 | security |
| FR-13.A1 | Given skills A or B and mode "remote", then every result has A or B, and is remote | FR-13.T1 | integration |
| FR-14.A1 | Given "Postgress" is typed, then results for PostgreSQL appear with a note about the changed word | FR-14.T1 | integration |
| FR-15.A1 | Given a list of applicants, when the API is asked for order by fit, then it answers 422 | FR-15.T1 | API |
| FR-16.A1 | Given 2 private items match, then neither page nor API shows a count that includes them | FR-16.T1 | security |

## 6. Saving and undo

Base: PAT-06 to PAT-10, PAT-23.

| ID | Behaviour | Input → output | Exceptions |
| --- | --- | --- | --- |
| FR-17 | Jobs, courses, posts, people, mentors, events, services and opportunities can be saved to private lists, with a note of up to 500 characters. Nobody else learns that something was saved | Item → saved state on every surface | A saved thing that has ended stays, marked "No longer available", until removed |
| FR-18 | During the undo time of PAT-09 no message about the action is sent to anyone else | Undo → earlier state, no message | A block works at once and is silent anyway |
| FR-19 | Two people who change different fields of one record both keep their change. The same field leads to PAT-23 | Two edits → joined record or a choice | Decisions, offers, prices and permissions are never joined; the second person must read the new version first |

| Criterion | Given / When / Then | Test | Level |
| --- | --- | --- | --- |
| FR-17.A1 | Given a person saves a mentor, then the mentor gets no notice and no figure that reveals it | FR-17.T1 | security |
| FR-18.A1 | Given a recruiter moves a candidate and undoes it after 9 seconds, then the candidate gets no message | FR-18.T1 | E2E |
| FR-19.A1 | Given two people edit an offer at once, then the second save is refused and shows the newer version | FR-19.T1 | integration |

## 7. Status and history

Base: PAT-22, PAT-25, GEN-B60.

| ID | Behaviour | Input → output | Exceptions |
| --- | --- | --- | --- |
| FR-20 | Everything with a life cycle shows its state in words, since when, what comes next, who acts, and by when. If there is no date, it says so: "The employer has not given a date" | Record → status line | None |
| FR-21 | A history lists each change with time, actor or "system", and the reason if given. Each reader sees only the entries that concern them, in the words meant for them | Record → list, newest first | A candidate sees "Moved to interview", not who moved it or the internal stage name |
| FR-22 | Background work without any progress for 10 minutes (config) ends as failed, says what was finished, and can be started again without repeating finished parts | Stalled work → "Failed", restart | Media conversion and large imports have their own limits in PLT-F06 |

| Criterion | Given / When / Then | Test | Level |
| --- | --- | --- | --- |
| FR-20.A1 | Given an application in review without a stated date, then the page says that no date was given and who acts next | FR-20.T1 | UI |
| FR-21.A1 | Given a candidate reads their history through the API, then no internal stage, score or name of a scorer is in the answer | FR-21.T1 | security |
| FR-22.A1 | Given an export stalls at 60%, when it is started again, then it ends with one complete file | FR-22.T1 | integration |

## 8. Notifications

Base: PLT-F01, PLT-B01 to PLT-B09. The domain file lists its message types; PLT decides channel and time.

| ID | Behaviour | Input → output | Exceptions |
| --- | --- | --- | --- |
| FR-23 | A notice says what happened, to which thing, and what can be done, in at most 140 characters, and opens exactly that thing in the context it belongs to | Fact → notice | If the thing is gone, the link opens "No longer available" |
| FR-24 | A task that needs action stays under "Waiting for you" until it is done or has ended, even after it was read | Reading → read, task still listed | The person can dismiss tasks that have no effect on others |
| FR-25 | No feature sends a message whose only purpose is to bring the person back | — | None |

| Criterion | Given / When / Then | Test | Level |
| --- | --- | --- | --- |
| FR-23.A1 | Given a notice of an organization is opened in the personal context, then the product offers to open it in the right context | FR-23.T1 | E2E |
| FR-24.A1 | Given an offer notice was read and "Mark all as read" was pressed, then the offer still stands under "Waiting for you" | FR-24.T1 | integration |
| FR-25.A1 | Given the list of message types, then each names the fact or task it serves; a type without one fails review | FR-25.T1 | manual |

## 9. Scheduling, deadlines and reminders

Base: PLT-F11, PLT-B39, PAT-12, INT-21, INT-50.

| ID | Behaviour | Input → output | Exceptions |
| --- | --- | --- | --- |
| FR-26 | A chosen slot is held for 15 minutes (config) while the person finishes the step, with the end time shown. Two people can never confirm the same slot. After the hold, the slot is checked again and booked if it is still free | Slot → hold | Mentoring holds a slot for 10 minutes (MNT-B07). The price in a checkout is held longer (PAY-B05); the slot is not |
| FR-27 | On-site times use the zone of the place. Online times use the reader's zone, and show the other party's zone if it differs | Moment → text with zone names | None |
| FR-28 | Before a move or cancellation is confirmed, the page shows its effect on money, places and other people. Everyone affected gets one message | Change → effect, message | None |
| FR-29 | A deadline is a moment with a zone. A date alone means 23:59:59 of that day in the zone of the owner of the deadline, and each reader sees it in their own zone | Date and zone → moment | Dates set by law keep the zone of the law |
| FR-30 | Work that has reached the server up to 60 seconds after a deadline (config) counts. If a declared incident (decided by the incident lead) made the platform unavailable during the last 2 hours before a deadline, the deadline moves by the length of the outage, at least 1 hour, and people are told | Late work, outage → accepted, new deadline | Assessments use ASM-B08 and ASM-B10. Assignments use LRN-B20. An owner may set a longer tolerance, never a shorter one |
| FR-31 | Reminders for a deadline go out 7 days, 24 hours and 1 hour before (config), only while the person still has to act. Each can be switched off for that item. Reminders whose time has already passed are left out | Deadline → reminders | Meetings use 24 hours and 1 hour (PAT-12) |

| Criterion | Given / When / Then | Test | Level |
| --- | --- | --- | --- |
| FR-26.A1 | Given two people confirm one slot at the same moment, then one gets it and the other sees the next free times | FR-26.T1 | integration |
| FR-27.A1 | Given an interview on site in Pune and a reader in Berlin, then the time is shown as India time first | FR-27.T1 | UI |
| FR-28.A1 | Given a paid booking, when "Cancel" is chosen, then the amount to be returned is shown before the confirmation | FR-28.T1 | E2E |
| FR-29.A1 | Given "until 15 January" set in India, then a reader in Berlin sees 15 January, 19:29 | FR-29.T1 | unit |
| FR-30.A1 | Given an outage of 30 minutes, 1 hour before a deadline, then the deadline is 1 hour later and people are told | FR-30.T1 | integration |
| FR-31.A1 | Given an assignment is submitted before the last reminder, then that reminder is not sent | FR-31.T1 | integration |

## 10. Files and media

Base: PLT-F06 with its table of types and sizes, PLT-B20 to PLT-B24, PAT-11.

| ID | Behaviour | Input → output | Exceptions |
| --- | --- | --- | --- |
| FR-32 | A form can be saved while a file is still uploading or being checked. Publishing or sending waits for the check and says so | File in progress → saved draft | None |
| FR-33 | If the check refuses a file, only the file is removed. The page names it and the reason, and the rest of the form stays | Refused file → reason | None |
| FR-34 | A file has the audience of the thing it belongs to. When the same file belongs to two things, each keeps its own audience | Request → file or "not found" | A certificate and a public portfolio have addresses that last |

| Criterion | Given / When / Then | Test | Level |
| --- | --- | --- | --- |
| FR-32.A1 | Given a job with a file still being checked, when "Publish" is pressed, then it is published only after the check has passed | FR-32.T1 | integration |
| FR-33.A1 | Given 3 files of which one is refused, then 2 files and all text stay | FR-33.T1 | UI |
| FR-34.A1 | Given a résumé is used in an application and deleted from the profile, then the employer can still open it, and others cannot | FR-34.T1 | security |

## 11. Comments, reports and blocking

Base: TRS-F01, TRS-B27, GEN-B08, PAT-26.

| ID | Behaviour | Input → output | Exceptions |
| --- | --- | --- | --- |
| FR-35 | A comment holds 1 to 3,000 characters and has one level of replies. Its author can edit it, with the mark "Edited", and delete it at any time. A deleted comment with replies leaves "Comment deleted" | Text → comment | Messages follow MSG-B07. Peer reviews and scorecards are not comments |
| FR-36 | The owner of a thing can close comments, hide one comment from their own page, and limit who may comment to a narrower group. Hiding is shown to the comment's author | Choice → state | Reviews of a course, employer, mentor or freelancer cannot be hidden by the one reviewed |
| FR-37 | Every new kind of content has "Report" and, where a person is behind it, "Block" on the day it is released | Release → both present | None |

| Criterion | Given / When / Then | Test | Level |
| --- | --- | --- | --- |
| FR-35.A1 | Given a comment with replies is deleted, then the replies stay, and its text and author's name are gone | FR-35.T1 | integration |
| FR-36.A1 | Given an instructor tries to hide a course review, then the action does not exist in page and API | FR-36.T1 | API |
| FR-37.A1 | Given each type of content of a release, then a check finds a working report action for it | FR-37.T1 | E2E |

## 12. Money

Base: PAY-F02, PAY-F04, PAY-F08, GEN-B40 to GEN-B47, PAT-17.

| ID | Behaviour | Input → output | Exceptions |
| --- | --- | --- | --- |
| FR-38 | A price has the same total on list, detail page and checkout. Consumers see it with tax. Organizations see net, tax and total | Price, country → text | If the country is not known, the page asks before the checkout |
| FR-39 | An amount in another currency than the one charged is marked "about", with the date of the rate, and is never charged | Rate → "about" amount | None |
| FR-40 | A thing that costs money says so before the person begins the task that leads to it. A price never appears for the first time after work was done | Task → price first | None |

| Criterion | Given / When / Then | Test | Level |
| --- | --- | --- | --- |
| FR-38.A1 | Given a consumer in India, then list, page and checkout show the same total with tax | FR-38.T1 | E2E |
| FR-39.A1 | Given a price of INR 1,499 seen in euros, then the text says "about" and the checkout charges INR 1,499 | FR-39.T1 | UI |
| FR-40.A1 | Given a paid certificate in a free course, then its price is on the course page before enrolment | FR-40.T1 | UI |

## 13. Consent and privacy prompts

Base: IDN-F07, GEN-B03 to GEN-B05, PAT-15.

| ID | Behaviour | Input → output | Exceptions |
| --- | --- | --- | --- |
| FR-41 | After a "no", the same question is not asked again for 90 days (config), unless the person starts the function that needs it | "No" → function off, short reason | A purpose whose text changed is asked again before the new use |
| FR-42 | Before personal data goes to another party (employer, institution, mentor, client, outside service), the person sees the exact content and the receiver. Each such transfer is listed in the privacy centre with date, content and receiver | Data set → preview, transfer record | Transfers of the same kind to the same receiver can be agreed once |

| Criterion | Given / When / Then | Test | Level |
| --- | --- | --- | --- |
| FR-41.A1 | Given "no" to recommendations 10 days ago, then no page asks again by itself | FR-41.T1 | integration |
| FR-42.A1 | Given an application, then the preview equals the stored snapshot field by field and the privacy centre lists it | FR-42.T1 | integration |

## 14. Imports, exports and bulk work

Base: PAT-06, PAT-25. The limits for files are those of PLT-F06.

| ID | Behaviour | Input → output | Exceptions |
| --- | --- | --- | --- |
| FR-43 | An import of a table has four steps: file, matching of columns, check, import. The check writes nothing and gives each row a result: new, changed, unchanged or faulty, with the reason | CSV or XLSX → result table, file with the faulty rows | None |
| FR-44 | Good rows can be imported without the faulty ones. Each import names a key column, so the same file imported twice makes no duplicates | Confirmation → records | None |
| FR-45 | An import can be rolled back as a whole for 72 hours (config). Records that were changed since stay and are listed. Invitations that were sent become invalid | Rollback → list of removed and kept records | An import into a profile is accepted item by item instead (PRO-B14) |
| FR-46 | An export holds only what the person may see at that moment, as CSV, XLSX or JSON, with filters, time and zone in its first lines. The file can be downloaded for 7 days (config) | Filtered list → file, notice | An export with personal data of others needs its own permission and a reason, and is written to the audit log |
| FR-47 | A cell that begins with `=`, `+`, `-`, `@`, a tab or a line break is written so that a spreadsheet shows it as text. Numbers stay numbers | Text → safe file | None |
| FR-48 | In a bulk action each record is checked for itself. One failure does not stop the others, and the result can be downloaded. Offers are never sent in bulk | Selection → done, skipped, failed with reasons | Bulk rejection follows PAT-06 |

| Criterion | Given / When / Then | Test | Level |
| --- | --- | --- | --- |
| FR-43.A1 | Given 100 rows with 7 faulty ones, when the check has run, then nothing is stored and the 7 are listed with reasons | FR-43.T1 | integration |
| FR-44.A1 | Given the same file is imported twice, then the second run reports only "unchanged" | FR-44.T1 | integration |
| FR-45.A1 | Given 2 records were edited after the import, when it is rolled back, then those 2 stay and are listed | FR-45.T1 | integration |
| FR-46.A1 | Given a recruiter without `recruitment.candidate.read_pay`, then the export has no pay column | FR-46.T1 | security |
| FR-47.A1 | Given a name `=HYPERLINK("x")`, then the exported cell shows this text and runs nothing | FR-47.T1 | security |
| FR-48.A1 | Given 50 records of which 3 changed meanwhile, then 47 are done and 3 are listed with the reason | FR-48.T1 | integration |

## 15. Ownership, deletion and restoring

Base: PAT-08, PAT-09, GEN-B02, GEN-B34. Deletion of an account is IDN-F08 and INT-36.

| ID | Behaviour | Input → output | Exceptions |
| --- | --- | --- | --- |
| FR-49 | What is made in an organization context belongs to the organization, and the maker is named in its history. When the maker leaves, the work stays and an admin chooses a new responsible person | Leaving → list of open work | Personal evidence of the maker stays with the maker |
| FR-50 | Personal content can be given to an organization or person only if the receiver accepts within 14 days (config). History, reviews and duties go with it, and buyers and learners are told | Receiver → transfer request | Profile, evidence, credentials, messages, reviews written and applications can never be given away |
| FR-51 | Deleted things stay in "Recently deleted" for 30 days (config) and can be restored with their audience and links. Then they are removed for good | Delete, restore → state | Messages, comments and refused files have no such step |
| FR-52 | A thing that others depend on cannot simply be deleted: a course with learners, a job with open applications, an event with registrations, a community with members. The page says who is affected and offers to close, archive or transfer | Delete → reason, other ways | A trust action can remove it at once (INT-35) |
| FR-53 | Archiving takes a thing out of daily lists. Its owner can read it until its retention ends. It takes no new applicants, learners, members or buyers | Archive → archived | None |

| Criterion | Given / When / Then | Test | Level |
| --- | --- | --- | --- |
| FR-49.A1 | Given a recruiter with 3 open jobs leaves, then an admin gets the 3 jobs to assign and the jobs stay open | FR-49.T1 | integration |
| FR-50.A1 | Given a transfer that nobody accepts for 14 days, then it ends and the owner is unchanged | FR-50.T1 | integration |
| FR-51.A1 | Given a project deleted 29 days ago is restored, then audience, files and links are as before | FR-51.T1 | integration |
| FR-52.A1 | Given a course with 12 active learners, when "Delete" is chosen, then it is refused, the number is shown and "Close for new learners" is offered | FR-52.T1 | E2E |
| FR-53.A1 | Given an archived job, then its address shows "No longer open" and the API refuses an application | FR-53.T1 | API |

## 16. Languages

Base: PLT-F12, PLT-B41, PLT-B42.

| ID | Behaviour | Input → output | Exceptions |
| --- | --- | --- | --- |
| FR-54 | Content keeps the language in which it was written. The language is found automatically and the author can correct it | Text → language label | None |
| FR-55 | Machine translation is offered on request, marked "Translated by machine", with the original one step away. It is not offered inside assessments that count. Offers, contracts and policies always show the original first | Request → translation | An assessment can exist in several languages made by its author |

| Criterion | Given / When / Then | Test | Level |
| --- | --- | --- | --- |
| FR-54.A1 | Given a Hindi post in an English interface, then it carries its language label and code | FR-54.T1 | accessibility |
| FR-55.A1 | Given an open counted test, then neither page nor API offers a translation | FR-55.T1 | API |

## 17. Weak and lost connections

Base: PLT-F08, PLT-B31, PLT-B32, PAT-24.

| ID | Behaviour | Input → output | Exceptions |
| --- | --- | --- | --- |
| FR-56 | A task that cannot be finished offline says so before the person begins: paying, booking, applying, accepting an offer, giving consent, starting a counted test, deleting | Start offline → reason | Drafts of these tasks can be prepared |
| FR-57 | Before sign-out, the product warns if something waits to be sent. After sign-out, neither "back" nor the device store shows personal data | Sign-out → warning, empty store | A restricted account is cleared at the next contact |

| Criterion | Given / When / Then | Test | Level |
| --- | --- | --- | --- |
| FR-56.A1 | Given no connection, when "Apply" is opened, then the reason stands above the form and a draft can be saved | FR-56.T1 | E2E |
| FR-57.A1 | Given sign-out on a shared computer, when "back" is pressed, then no personal data appears | FR-57.T1 | security |

## 18. AI help

Base: PLT-F07, PLT-B25 to PLT-B30, PAT-21.

| ID | Behaviour | Input → output | Exceptions |
| --- | --- | --- | --- |
| FR-58 | AI help begins only when the person asks for it. No feature runs it over personal content in advance | Request → draft | Safety checks of uploads and messages run without a request and are described in the notice |
| FR-59 | Accepted AI text keeps its origin in the record, also after editing. Others see the label when the text is published without substantial change (GEN-B53) | Acceptance → text with origin | None |
| FR-60 | Each feature with AI help lists its way without AI in its specification, and that way is tested with AI switched off | AI off → task still possible | None |

| Criterion | Given / When / Then | Test | Level |
| --- | --- | --- | --- |
| FR-58.A1 | Given a person opens the profile editor and leaves, then no AI request exists | FR-58.T1 | integration |
| FR-59.A1 | Given an accepted summary, then its record names AI as origin and the request ID | FR-59.T1 | integration |
| FR-60.A1 | Given the AI service is off, then all release journeys pass | FR-60.T1 | E2E |

## 19. Recommendations and explanations

Base: PLT-F04, PLT-B16 to PLT-B19, PAT-18, GEN-B21, GEN-B22.

| ID | Behaviour | Input → output | Exceptions |
| --- | --- | --- | --- |
| FR-61 | A reason can be checked: it names a fact that the person can open, such as their goal, skill, saved item or place | Suggestion → reason with a link | A choice made by editors says "Chosen by our editors" |
| FR-62 | Fit is always shown requirement by requirement. No page, API answer, export or event holds a total, percentage or rank for a person | Requirements, evidence → list by state | Domain wording of the states may differ (JOB-B19, CAR-B04) |

| Criterion | Given / When / Then | Test | Level |
| --- | --- | --- | --- |
| FR-61.A1 | Given the reason "You have proof of SQL", when it is opened, then it leads to that evidence | FR-61.T1 | integration |
| FR-62.A1 | Given all API schemas, then a check finds no field for a total fit | FR-62.T1 | API |

## 20. Dashboards and personal arrangement

Base: PLT-F02, PLT-B10, PLT-B34.

| ID | Behaviour | Input → output | Exceptions |
| --- | --- | --- | --- |
| FR-63 | Each figure states period, time of calculation and definition, and opens the list behind it if the reader may see that list. Figure and list agree | Figure → definition, list | If the list has grown since, the page says "Updated since" |
| FR-64 | The person can hide and order sections and pin up to 8 shortcuts (config) for each context. Things that wait for the person cannot be hidden. "Reset" restores the default | Arrangement → saved for the context | An arrangement never changes a permission |

| Criterion | Given / When / Then | Test | Level |
| --- | --- | --- | --- |
| FR-63.A1 | Given a figure "12 open applications", when it is opened, then the list has 12 items | FR-63.T1 | integration |
| FR-64.A1 | Given all sections are hidden, then an offer that is due is still shown | FR-64.T1 | UI |

## 21. Audit and staff actions

Base: TRS-F05, TRS-F06, GEN-B35, GEN-B36, GEN-B60. Actions that need two people are listed in [access control](../02-architecture/ACCESS_CONTROL.md).

| ID | Behaviour | Input → output | Exceptions |
| --- | --- | --- | --- |
| FR-65 | If the audit entry of a consequential change cannot be written, the change does not happen | Failed entry → error, no change | None |
| FR-66 | The person can see in the privacy centre that staff opened their account: when, in which role, for which reason | Staff access → entry for the person | During an investigation the entry can be delayed by a named person's decision, with an end date. It is dropped only if the law forbids telling |

| Criterion | Given / When / Then | Test | Level |
| --- | --- | --- | --- |
| FR-65.A1 | Given the audit store refuses writing, when a role is changed, then the role is unchanged and an error is shown | FR-65.T1 | integration |
| FR-66.A1 | Given support opened an account under a ticket, then the person sees the entry with role, time and reason | FR-66.T1 | integration |

## 22. Limits, plans and errors

Base: PAY-F04, INT-39, PAY-B13.

| ID | Behaviour | Input → output | Exceptions |
| --- | --- | --- | --- |
| FR-67 | A counted limit is shown from 80% as used and allowed. At the limit the page says what stops, what goes on, when it resets, and which choices exist | Use → notice | No plan limits safety, privacy, export of own data, applying to jobs, or things already bought |
| FR-68 | A function outside the plan has a plain mark before the person starts. Members without the right to buy see whom to ask instead of a price | Plan → mark, explanation | None |
| FR-69 | An error never loses input, says whether something was saved, and gives the request ID | Failure → message | If payment is uncertain, PAT-17 applies |
| FR-70 | Where the existence of a thing is private, "no access" and "not found" are the same answer in text, code and response time class | Address → "not found" | A member of the same organization sees who can give access |

| Criterion | Given / When / Then | Test | Level |
| --- | --- | --- | --- |
| FR-67.A1 | Given all job posts of the plan are in use, then "New job" explains the limit and offers to close a post or change the plan | FR-67.T1 | UI |
| FR-68.A1 | Given a recruiter without the right to buy, then no checkout is offered, only the role to ask | FR-68.T1 | UI |
| FR-69.A1 | Given the server fails while saving, then the form keeps all input and shows the request ID | FR-69.T1 | E2E |
| FR-70.A1 | Given a private job and an invented address, then both answers have the same status and body | FR-70.T1 | security |

## 23. Common calculations

A domain file refers to these rules and does not define its own.

| ID | Rule | Example |
| --- | --- | --- |
| FR-71 | **Percentages.** Full precision is kept until display. Whole numbers, half up. More than 0 and below 1 is "under 1%"; from 99.5 to below 100 is "over 99%". Progress shows 100% only when everything is done. Parts are not forced to add up to 100 | 199 of 200 lessons: "over 99%" |
| FR-72 | **Money.** Amounts are whole minor units. Each line is rounded once, half to even. When an amount is split, all shares but the last are rounded and the remainder goes to the seller's share, so that the parts add up exactly | INR 99.99 split 12.5% and 87.5%: 1,250 and 8,749 minor units |
| FR-73 | **Privacy floor.** A figure about people needs at least 10 people (GEN-B63). If one hidden group can be computed from a total, a second group is hidden too, the smallest of the others. Filters cannot be combined to go below 10. A person's own figures, and lists of people the reader may see anyway, are not affected | Groups of 25, 14 and 6 with total 45: the 6 and the 14 are hidden |
| FR-74 | **Median and spread.** From 10 values the median is shown, from 20 values also the middle half (25th to 75th percentile, linear interpolation). With an even number of values the median is the mean of the two in the middle. Averages are not used for pay or time. A domain may ask for more values, never fewer | 19 values: median only |
| FR-75 | **Experience.** Calendar months, first and last month included. Overlapping entries count once. An entry without an end counts to the present month. Shown in years and months | March 2024 to May 2025: 1 year 3 months |
| FR-76 | **Study time.** Sum of the parts, shown in steps of 5 minutes below 1 hour and of half an hour above, rounded up | 1 hour 10 minutes: "1.5 hours" |
| FR-77 | **Age.** Full years on the date in the person's time zone. Born on 29 February: the birthday is 1 March in other years. Bands: 13 to 15, 16 to 17, 18 and over | Born 2008-02-29: 18 on 2026-03-01 |
| FR-78 | **Working days.** Monday to Friday without the public holidays in the calendar of the party that must act: the organization's own calendar, otherwise the platform's calendar for its country (config). "Within 3 working days" ends at 18:00 in that party's zone on the third working day after the day of the request. Time limits set by law use the law's own counting | Request on Friday: due Wednesday 18:00 |
| FR-79 | **Freshness of evidence.** Shown beside the level and never changes it, by the bands of SKL-B11. The text gives the date, not only the band. Expired evidence shows "Expired" with its date | "Assessed. Ageing, last shown March 2024" |
| FR-80 | **Response time.** Calendar time from request to the first answer by a person; automatic answers do not count. Shown as the median of the last 90 days, from 10 requests on | "Usually answers in 2 days" |
| FR-81 | **Ratings.** Mean of visible reviews with one decimal, from 10 reviews on (config), always with the number of reviews and the spread by stars. No review is weighted in secret. Single reviews can be read before that | "4.3 from 27 reviews" |

| Criterion | Given / When / Then | Test | Level |
| --- | --- | --- | --- |
| FR-71.A1 | Given 199 of 200 required lessons are done, then progress is not shown as 100% | FR-71.T1 | unit |
| FR-72.A1 | Given INR 99.99 split 12.5% and 87.5%, then the shares are 1,250 and 8,749 minor units | FR-72.T1 | unit |
| FR-73.A1 | Given groups of 25, 14 and 6 with a visible total, then the 6 and the 14 are hidden | FR-73.T1 | unit |
| FR-73.A2 | Given a filter that leaves 9 people, then page, API and export show no figure | FR-73.T2 | security |
| FR-74.A1 | Given 19 values, then the median is shown and the middle half is not | FR-74.T1 | unit |
| FR-75.A1 | Given two overlapping jobs, then the shared months count once | FR-75.T1 | unit |
| FR-76.A1 | Given parts of 40 and 30 minutes, then "1.5 hours" is shown | FR-76.T1 | unit |
| FR-77.A1 | Given a birthday today in Asia/Kolkata while it is still yesterday in UTC, then the person is 18 | FR-77.T1 | unit |
| FR-78.A1 | Given a request on a Friday and a public holiday on Monday, then it is due on Thursday at 18:00 | FR-78.T1 | unit |
| FR-79.A1 | Given E3 evidence that is 25 months old and not expired, then the level is E3 and "Ageing" is shown | FR-79.T1 | unit |
| FR-80.A1 | Given 9 requests in 90 days, then no response time is shown | FR-80.T1 | unit |
| FR-81.A1 | Given 9 reviews, then they can be read and no mean is shown | FR-81.T1 | unit |

## 24. Shared state machines

These are patterns, not records. The feature and data files hold the final states of each entity. A domain may leave out states and use names that fit its subject. A transition that the pattern does not have needs a reason in the feature file.

### 24.1 Publishable content

Courses, jobs, projects, articles, events, services, communities, assessment versions.

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> in_review: submit, if review is needed
  draft --> scheduled: plan
  draft --> published: publish
  in_review --> draft: changes asked
  in_review --> scheduled: approved with a date
  in_review --> published: approved
  scheduled --> draft: cancelled or check failed
  scheduled --> published: time reached
  published --> paused: owner
  paused --> published: owner
  published --> closed: end date or owner
  paused --> closed
  published --> restricted: trust action
  paused --> restricted: trust action
  closed --> restricted: trust action
  archived --> restricted: trust action
  restricted --> published: reversed, was published
  restricted --> paused: reversed, was paused
  restricted --> closed: reversed, was closed
  restricted --> archived: reversed, was archived
  closed --> archived
  draft --> deleted
  archived --> deleted
  deleted --> draft: restored, was a draft
  deleted --> archived: restored, was archived
  deleted --> [*]: 30 days
```

| Rule | Behaviour |
| --- | --- |
| Editing | A published thing is edited in a new draft version. The published one stays until it is replaced |
| Restricted | Only a trust action sets or ends it. The owner sees the reason and the appeal link, and can still export |
| Closed | Takes nothing new. Opening again is a new publication with all checks |

### 24.2 Bookable things

Interviews, mentoring sessions, places at events, office hours.

```mermaid
stateDiagram-v2
  [*] --> held: slot chosen
  held --> expired: hold ended
  held --> pending: other side must agree
  held --> confirmed: complete
  pending --> confirmed: accepted
  pending --> declined
  pending --> expired: no answer in time
  confirmed --> confirmed: moved
  confirmed --> cancelled
  confirmed --> in_progress: started
  confirmed --> no_show: nobody or one side came
  in_progress --> completed
  no_show --> completed: corrected
  completed --> [*]
  cancelled --> [*]
  declined --> [*]
  expired --> [*]
  no_show --> [*]
```

| Rule | Behaviour |
| --- | --- |
| Hold | Counts as occupied for others (FR-26) |
| Move | Keeps the booking and its ID and raises its sequence number. Each side can move it twice without the other's agreement (config) |
| Cancel | Stores who, when and the notice time, because refunds depend on them |
| No-show | Set at the earliest 15 minutes after the start (config), by a person or from presence in the room. It can be contested for 72 hours (config); a candidate has 5 days (REC-B13) |

### 24.3 Requests between two parties

Connections, message requests, verification requests, invitations, transfers, confirmations of a contribution, referrals, introductions.

```mermaid
stateDiagram-v2
  [*] --> sent
  sent --> accepted
  sent --> declined
  sent --> withdrawn: by the sender
  sent --> expired: no answer in time
  sent --> cancelled: block, restriction or deletion
  accepted --> [*]
  declined --> [*]
  withdrawn --> [*]
  expired --> [*]
  cancelled --> [*]
```

| Rule | Behaviour |
| --- | --- |
| Time limit | 14 days (config) unless the domain states another: connections 90 days (SOC-B01), message requests 30 days (MSG-B04) |
| Reminder | One, at half of the period. None for connections and message requests |
| Declined | For requests of a social kind the decline is silent (SOC-B03, MSG-B04). For all others the sender sees "Not accepted", and a reason only if one was given |
| One open request | A second equal request returns the open one |
| Crossing | Two equal requests in opposite directions count as accepted by both |

### 24.4 Payable things

Courses, bookings, tickets, plans, promotions. The order states belong to PAY; this pattern says what the domain that sells the thing must do. Milestones follow FRL and INT-31 instead.

```mermaid
stateDiagram-v2
  [*] --> reserved: order made
  reserved --> released: order expired, failed or cancelled
  reserved --> granted: PAY-V01
  released --> granted: late payment, still possible
  released --> returned: late payment, not possible
  granted --> ended: used up or period over
  granted --> suspended: dispute with the bank
  suspended --> granted: dispute won
  suspended --> returned: dispute lost
  granted --> returned: PAY-V02 for the whole line
  ended --> returned: refund after use, decided by a person
  released --> [*]
  returned --> [*]
  ended --> [*]
```

| Rule | Behaviour |
| --- | --- |
| Truth | A domain reacts only to PAY-V01, PAY-V02 and PAY-V03, never to the browser (GEN-B42) |
| Delivery | A paid line that is not granted within 15 minutes (config) raises an alert. If it cannot be granted, the domain asks PAY for a full refund without waiting for the buyer |
| Free things | Go from the request to `granted` without an order, or with an order of zero |
| After return | Records of what the person did stay readable to them. Credentials are not revoked by a refund (PAY-B26) |

## 25. Index of domains

Requirement IDs follow the feature: `LRN-F03.R1` is the first requirement of feature `LRN-F03`. Every feature has a list of requirements, acceptance criteria and tests in the file named here.

| Domain | Features | Requirement IDs begin with | Specification |
| --- | --- | --- | --- |
| IDN Identity and access | IDN-F01 to IDN-F10 | IDN-F01.R1 | [identity-profile](../features/identity-profile/SPEC.md) |
| PRO Professional profile | PRO-F01 to PRO-F10 | PRO-F01.R1 | [identity-profile](../features/identity-profile/SPEC.md) |
| SKL Skills and evidence | SKL-F01 to SKL-F07 | SKL-F01.R1 | [skills-assessment-credentials](../features/skills-assessment-credentials/SPEC.md) |
| ASM Assessment and practice | ASM-F01 to ASM-F13 | ASM-F01.R1 | [skills-assessment-credentials](../features/skills-assessment-credentials/SPEC.md) |
| CRD Credentials and verification | CRD-F01 to CRD-F07 | CRD-F01.R1 | [skills-assessment-credentials](../features/skills-assessment-credentials/SPEC.md) |
| LRN Learning | LRN-F01 to LRN-F20 | LRN-F01.R1 | [learning](../features/learning/SPEC.md) |
| SOC Professional network | SOC-F01 to SOC-F11 | SOC-F01.R1 | [social-community-events](../features/social-community-events/SPEC.md) |
| MSG Messaging | MSG-F01 to MSG-F05 | MSG-F01.R1 | [social-community-events](../features/social-community-events/SPEC.md) |
| COM Communities | COM-F01 to COM-F07 | COM-F01.R1 | [social-community-events](../features/social-community-events/SPEC.md) |
| EVT Events and competitions | EVT-F01 to EVT-F08 | EVT-F01.R1 | [social-community-events](../features/social-community-events/SPEC.md) |
| JOB Job marketplace | JOB-F01 to JOB-F12 | JOB-F01.R1 | [jobs-recruitment](../features/jobs-recruitment/SPEC.md) |
| REC Recruitment | REC-F01 to REC-F14 | REC-F01.R1 | [jobs-recruitment](../features/jobs-recruitment/SPEC.md) |
| CAM Early careers and campus | CAM-F01 to CAM-F10 | CAM-F01.R1 | [campus-freelance-ventures](../features/campus-freelance-ventures/SPEC.md) |
| FRL Freelance and services | FRL-F01 to FRL-F08 | FRL-F01.R1 | [campus-freelance-ventures](../features/campus-freelance-ventures/SPEC.md) |
| VEN Ventures | VEN-F01 to VEN-F04 | VEN-F01.R1 | [campus-freelance-ventures](../features/campus-freelance-ventures/SPEC.md) |
| PRJ Projects and portfolio | PRJ-F01 to PRJ-F07 | PRJ-F01.R1 | [portfolio-career-mentorship](../features/portfolio-career-mentorship/SPEC.md) |
| CAR Career development | CAR-F01 to CAR-F09 | CAR-F01.R1 | [portfolio-career-mentorship](../features/portfolio-career-mentorship/SPEC.md) |
| MNT Mentorship and guidance | MNT-F01 to MNT-F07 | MNT-F01.R1 | [portfolio-career-mentorship](../features/portfolio-career-mentorship/SPEC.md) |
| ORG Organizations and institutions | ORG-F01 to ORG-F11 | ORG-F01.R1 | [organizations-commerce](../features/organizations-commerce/SPEC.md) |
| PAY Commerce and finance | PAY-F01 to PAY-F10 | PAY-F01.R1 | [organizations-commerce](../features/organizations-commerce/SPEC.md) |
| TRS Trust, safety and administration | TRS-F01 to TRS-F10 | TRS-F01.R1 | [trust-platform](../features/trust-platform/SPEC.md) |
| PLT Platform services | PLT-F01 to PLT-F14 | PLT-F01.R1 | [trust-platform](../features/trust-platform/SPEC.md) |

These requirements enter with the first release that uses them: sections 2, 3, 6, 7, 8, 13, 15, 21 and 22 in R0; sections 4, 5, 9, 10, 11, 14, 16, 20 and 23 in R1; sections 12, 17, 18 and 19 in R2. A feature released earlier than its section takes the requirements that apply to it.
