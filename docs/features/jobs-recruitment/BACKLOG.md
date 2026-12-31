# Backlog: jobs and recruitment

Work packages for the [feature part](SPEC.md). Releases are defined in the [roadmap](../../05-project-management/IMPLEMENTATION_ROADMAP.md). "Verification" names the test levels to run; the tests have the same number as the acceptance criteria (A1 is proven by T1). Size: S up to 2 days, M up to 5, L up to 10 and split before starting. Tasks are done only when access, audit, English and Hindi texts, and the default screen states work.

## JOB: Job marketplace

| Epic ID | Epic | Features | Release | Business outcome | Exit condition |
| --- | --- | --- | --- | --- | --- |
| JOB-K01 | Trusted posts | JOB-F01 | R1 | Every public job is real, complete and free of charges | All JOB-F01 criteria pass; staff can decide held posts |
| JOB-K02 | Find and judge a job | JOB-F02, JOB-F03, JOB-F04 | R1 | People find work that fits and know why | Search target met in a load test; fit has no total anywhere |
| JOB-K03 | Apply and follow | JOB-F05, JOB-F06 | R1 | Candidates control what is sent and see their true status | Main loop runs from post to status in an E2E test |
| JOB-K04 | Suggestions and promotion | JOB-F07, JOB-F10 | R2 | More good matches; first labelled revenue | Label and consent tests pass; campaign bought and refunded in test mode |
| JOB-K05 | Openness and reach | JOB-F08, JOB-F09, JOB-F11, JOB-F12 | R4 | People judge employers and pay; employers post once | Floors proven by attack tests; channels closed within target |

| Task ID | Epic | Feature(s) and stories | Task and expected outcome | Depends on | Acceptance (IDs) | Verification | Size |
| --- | --- | --- | --- | --- | --- | --- | --- |
| JOB-W01 | JOB-K01 | JOB-F01.U1 | Posting and version tables, states and version rules; published versions cannot change | ORG-F05, SKL-F01 | JOB-F01.A3, JOB-F01.A6 | unit, integration | M |
| JOB-W02 | JOB-K01 | JOB-F01.U1, JOB-F01.U3 | Check service: fees, contact, copies, links, pay outliers, wording lists for English and Hindi; findings with quotes | JOB-W01, TRS-F07 | JOB-F01.A2, JOB-F01.A4 | unit, integration | L |
| JOB-W03 | JOB-K01 | JOB-F01.U1, JOB-F01.U2 | API to draft, check, publish, pause, confirm, close, duplicate and compare; limit of open posts; locks after applications; cancel a schedule and discard a draft (JOB-P09) | JOB-W01, JOB-W02 | JOB-F01.A1, JOB-F01.A3, JOB-F01.A5, JOB-F01.A6 | API, security | L |
| JOB-W04 | JOB-K01 | JOB-F01.U1, JOB-F01.U2 | Post list, editor with autosave and preview, overview with closing dialog | JOB-W03 | JOB-F01.A1, JOB-F01.A6 | UI, accessibility, E2E | L |
| JOB-W05 | JOB-K01 | JOB-F01.U4 | Staff review of held posts in the case console, with the reference check | JOB-W03, TRS-F02 | JOB-F01.A2 | API, UI | M |
| JOB-W06 | JOB-K01 | JOB-F01.U2, JOB-F01.U3 | Jobs for closing date, 30-day confirmation and scheduled publishing; events JOB-V01, JOB-V02, JOB-V05; notices to applicants | JOB-W03, PLT-F01 | JOB-F01.A7 | integration | M |
| JOB-W07 | JOB-K02 | JOB-F02.U1, JOB-F02.U2 | Search document for posts with yearly pay, places and freshness; index from events | JOB-W06, PLT-F03 | JOB-F02.A1, JOB-F02.A3 | integration | M |
| JOB-W08 | JOB-K02 | JOB-F02.U1, JOB-F02.U3 | Search API with all filters, orders, order reason and limiting filter | JOB-W07 | JOB-F02.A1, JOB-F02.A2, JOB-F02.A4 | API, unit | M |
| JOB-W09 | JOB-K02 | JOB-F02.U1, JOB-F02.U2 | Search screen with chips, preview, filter sheet and announcements | JOB-W08 | JOB-F02.A4, JOB-F02.A5 | UI, accessibility | M |
| JOB-W10 | JOB-K02 | JOB-F02.U1 | Load test at the planned load, tuning, and the plain list used when search is down | JOB-W08 | JOB-F02.A6 | performance | S |
| JOB-W11 | JOB-K02 | JOB-F03.U1 | Public job page on the server with structured data, reply record and closed state | JOB-W06 | JOB-F03.A4, JOB-F03.A5 | API, UI | M |
| JOB-W12 | JOB-K02 | JOB-F03.U2 | Fit service: nine dimensions, reasons and unknowns; check that no total is returned or logged | JOB-W01, SKL-F06, PRO-F07 | JOB-F03.A1, JOB-F03.A2, JOB-F03.A3 | unit, integration, security | M |
| JOB-W13 | JOB-K02 | JOB-F03.U2 | Fit panel with facts, sources and links to correct the profile | JOB-W11, JOB-W12 | JOB-F03.A1 | UI, accessibility | S |
| JOB-W14 | JOB-K02 | JOB-F04.U1, JOB-F04.U2 | Saved jobs, hidden employers and alerts: data, API and limits | JOB-W08 | JOB-F04.A2, JOB-F04.A4 | unit, API, security | M |
| JOB-W15 | JOB-K02 | JOB-F04.U1, JOB-F04.U2 | Digest job by time zone, closing reminder, pause of unused alerts; goal suggestion | JOB-W14, PLT-F01 | JOB-F04.A1, JOB-F04.A2, JOB-F04.A3 | integration | M |
| JOB-W16 | JOB-K02 | JOB-F04.U1, JOB-F04.U2 | Saved, Alerts and Hidden tabs with the alert dialog | JOB-W14 | JOB-F04.A3 | UI | S |
| JOB-W17 | JOB-K03 | JOB-F05.U1, JOB-F05.U3 | Application and snapshot tables; unique rule for active applications; waiting period | JOB-W01 | JOB-F05.A2, JOB-F05.A3, JOB-F05.A4 | unit, integration | M |
| JOB-W18 | JOB-K03 | JOB-F05.U1, JOB-F05.U2 | API for draft, preview, submit, delete and one file replacement before opening (JOB-P55); one transaction with consent and event; age check | JOB-W17, IDN-F07, PLT-F06 | JOB-F05.A1, JOB-F05.A2, JOB-F05.A4, JOB-F05.A5, JOB-F05.A6, JOB-F05.A10, JOB-F05.A11 | API, security | L |
| JOB-W19 | JOB-K03 | JOB-F05.U1, JOB-F05.U2 | Four-step form with evidence choice, preview and sharing notice | JOB-W18, PRO-F04 | JOB-F05.A1, JOB-F05.A7, JOB-F05.A8, JOB-F05.A9 | UI, accessibility, E2E | L |
| JOB-W20 | JOB-K03 | JOB-F05.U1 | Handler for revoked evidence that marks snapshots within 5 minutes | JOB-W17, SKL-F03 | JOB-F05.A3 | integration | S |
| JOB-W21 | JOB-K03 | JOB-F06.U1 | Status projection from REC events with order protection and the fixed wording in both languages | JOB-W17, REC-W04 | JOB-F06.A1, JOB-F06.A2, JOB-F06.A3 | integration, API | M |
| JOB-W22 | JOB-K03 | JOB-F06.U2, JOB-F06.U3 | Withdraw, reminder and deletion request with effects in REC and proof of completion | JOB-W21, REC-W05 | JOB-F06.A4, JOB-F06.A5, JOB-F06.A6, JOB-F06.A7, JOB-F06.A8, JOB-F06.A9, JOB-F06.A10 | API, integration, E2E | M |
| JOB-W23 | JOB-K03 | JOB-F06.U1, JOB-F06.U2 | Application list and detail with timeline, thread and sent content; download a copy (JOB-P24) and remove the own copy (JOB-P29) | JOB-W21, MSG-F03 | JOB-F06.A1, JOB-F06.A4 | UI, accessibility | M |
| JOB-W24 | JOB-K04 | JOB-F07.U1 | Selection by hard limits, order by allowed signals, true reasons; plain list without consent | JOB-W12, PLT-F04, CAR-F01 | JOB-F07.A1, JOB-F07.A2 | unit, integration | M |
| JOB-W25 | JOB-K04 | JOB-F07.U2 | Suggestions API, feedback, reset and screen; report on allowed inputs | JOB-W24 | JOB-F07.A2, JOB-F07.A3 | API, UI | M |
| JOB-W26 | JOB-K04 | JOB-F10.U1 | Campaign data and API; start from the paid event once; refund request for unused days | JOB-W06, PAY-F02 | JOB-F10.A3, JOB-F10.A4 | integration, API | M |
| JOB-W27 | JOB-K04 | JOB-F10.U2 | Placement rule in search: 1 in 5, even rotation, label, hidden employers respected | JOB-W26, JOB-W08 | JOB-F10.A1, JOB-F10.A2 | unit, integration | M |
| JOB-W28 | JOB-K04 | JOB-F10.U1, JOB-F10.U2 | Promote screen with price, limits and report; label in cards | JOB-W26, JOB-W27 | JOB-F10.A1 | UI, accessibility | S |
| JOB-W29 | JOB-K05 | JOB-F08.U1 | Review data, eligibility calls to CRD and REC, separate storage of the author link | CRD-F04, REC-W10 | JOB-F08.A1, JOB-F08.A2 | API, security | M |
| JOB-W30 | JOB-K05 | JOB-F08.U1, JOB-F08.U3 | Moderation path, weekly publishing, pending edit beside the published version, reply with resubmission, removal and appeal | JOB-W29, TRS-F02, TRS-F03 | JOB-F08.A4, JOB-F08.A5, JOB-F08.A6 | integration | M |
| JOB-W31 | JOB-K05 | JOB-F08.U1, JOB-F08.U2, JOB-F08.U3 | Review page, form and employer view with averages from 10; own reviews with Correct and Withdraw (JOB-P33 to P35) | JOB-W30 | JOB-F08.A2, JOB-F08.A3 | UI, unit, accessibility | M |
| JOB-W32 | JOB-K05 | JOB-F09.U1, JOB-F09.U2 | Pay report data and API; weekly aggregation with both floors, outliers and complementary suppression; own pay report list and withdrawal (JOB-P38, JOB-P39) | JOB-W01, PLT-F09 | JOB-F09.A1, JOB-F09.A2, JOB-F09.A3, JOB-F09.A4 | unit, security, integration | L |
| JOB-W33 | JOB-K05 | JOB-F09.U1, JOB-F09.U2 | Pay page, add-your-pay dialog and hint in the post editor | JOB-W32 | JOB-F09.A1 | UI, accessibility | M |
| JOB-W34 | JOB-K05 | JOB-F11.U1, JOB-F11.U2 | Referral data and API with membership check, limits, expiry and suspension; employer setting, off by default (JOB-P54) | JOB-W18, SOC-F01 | JOB-F11.A1, JOB-F11.A3, JOB-F11.A4 | API, security | M |
| JOB-W35 | JOB-K05 | JOB-F11.U1, JOB-F11.U3 | Referral screens with the employer setting, attachment to the application and labelled fact in the pipeline without a change of order | JOB-W34, REC-W06 | JOB-F11.A2 | UI, integration | M |
| JOB-W36 | JOB-K05 | JOB-F12.U1 | Channel adapter contract, outbound queue with removal and visible failures | JOB-W06, PLT-F10 | JOB-F12.A2 | integration, contract | M |
| JOB-W37 | JOB-K05 | JOB-F12.U2, JOB-F12.U3 | Import with mapping, matching, checks, stop rule and partner scope | JOB-W02, JOB-W36 | JOB-F12.A1, JOB-F12.A3, JOB-F12.A4 | integration, security | L |
| JOB-W38 | JOB-K05 | JOB-F12.U1, JOB-F12.U2, JOB-F12.U3 | Channel screen with runs and matches; source name on public pages | JOB-W37 | JOB-F12.A1 | UI | M |

## REC: Recruitment

| Epic ID | Epic | Features | Release | Business outcome | Exit condition |
| --- | --- | --- | --- | --- | --- |
| REC-K01 | Pipeline and screening | REC-F02, REC-F03 | R1 | Small teams handle every applicant with a clear history | No automatic rejection is possible in any test; conflicts are shown |
| REC-K02 | Interviews and decisions | REC-F05, REC-F06 | R1 | Fair, independent evidence and named decisions | Scorecards hidden before submission; decisions carry reasons |
| REC-K03 | Offers and answers | REC-F07, REC-F08 | R1 | Offers are correct and every candidate gets an answer | Main loop E2E passes; reminders run |
| REC-K04 | Tests and talent | REC-F04, REC-F09, REC-F10 | R2 | Employers find and check proven skill with consent | Consent and contact-limit tests pass |
| REC-K05 | Insight | REC-F12 | R2 | Leaders see delays and unequal results | Floors proven; equality data unreachable per person |
| REC-K06 | Enterprise process | REC-F01, REC-F11, REC-F14 | R4 | Larger employers keep control from need to onboarding | Approval, versioned workflow and one handover proven |
| REC-K07 | Agencies | REC-F13 | R4 | Agencies serve clients without disputes | No client data before consent; one owner per person and client |

| Task ID | Epic | Feature(s) and stories | Task and expected outcome | Depends on | Acceptance (IDs) | Verification | Size |
| --- | --- | --- | --- | --- | --- | --- | --- |
| REC-W01 | REC-K01 | REC-F02.U1 | Requisition created with each post, hiring team, default template and frozen stages | JOB-W01 | REC-F02.A5 | unit, security | M |
| REC-W02 | REC-K01 | REC-F02.U1 | Candidate record and transition tables; handler of JOB-V03 and JOB-V04 with hourly comparison | REC-W01, JOB-W18 | REC-F02.A1 | integration | M |
| REC-W03 | REC-K01 | REC-F02.U1, REC-F02.U3 | API for list, candidate page, move, undo, hold, notes; access through the hiring team; access log; set the hiring team (REC-P07) | REC-W02 | REC-F02.A2, REC-F02.A5 | API, security | L |
| REC-W04 | REC-K01 | REC-F02.U1 | REC-V01 with stage types, first opening, undo delay and closed-post period | REC-W03, JOB-W06 | REC-F02.A1, REC-F02.A2 | integration, contract | M |
| REC-W05 | REC-K01 | REC-F02.U2 | Bulk preview and run with per-person results; candidate added by invitation; export; effects of withdrawal and erasure | REC-W03 | REC-F02.A3, REC-F02.A4, REC-F02.A8 | API, security, integration | L |
| REC-W06 | REC-K01 | REC-F02.U1, REC-F02.U2, REC-F02.U3 | Hiring home, board, list and candidate screens with menu alternative to dragging | REC-W03, REC-W05 | REC-F02.A2, REC-F02.A3, REC-F02.A6, REC-F02.A7 | UI, accessibility | L |
| REC-W07 | REC-K01 | REC-F03.U1 | Question types in the post, refused topics, flags on arrival that change no stage or status | JOB-W02, REC-W02 | REC-F03.A1, REC-F03.A2, REC-F03.A3 | unit, integration | M |
| REC-W08 | REC-K01 | REC-F03.U2 | Resolve operation and check queue screen beside résumé and evidence | REC-W07, REC-W06 | REC-F03.A2, REC-F03.A4 | API, UI | M |
| REC-W09 | REC-K02 | REC-F05.U1, REC-F05.U2 | Interview data and states; slots held for all or none; moves with sequence | REC-W03, PLT-F11 | REC-F05.A1, REC-F05.A2 | unit, integration | L |
| REC-W10 | REC-K02 | REC-F05.U1, REC-F05.U3 | API for offering, moving, cancelling and recording the outcome; REC-V02; reminders | REC-W09 | REC-F05.A1, REC-F05.A3 | API, integration | M |
| REC-W11 | REC-K02 | REC-F05.U2 | Adjustment requests in the restricted store; tests passed on to ASM; interviewers see the arrangement only; withdrawal of a request (REC-P17) | REC-W09 | REC-F05.A4 | security, API | M |
| REC-W12 | REC-K02 | REC-F05.U1, REC-F05.U2, REC-F05.U3 | Planning grid, candidate page and interviewer list with pack | REC-W10, REC-W11 | REC-F05.A3, REC-F05.A5 | UI, accessibility | L |
| REC-W13 | REC-K02 | REC-F06.U1 | Scorecard data and API: topics frozen, hidden until own is submitted, amendments, waiver | REC-W10 | REC-F06.A1 | API, security | M |
| REC-W14 | REC-K02 | REC-F06.U2, REC-F06.U3 | Decisions with reasons, undo and delay, feedback, REC-V05, candidate review request (REC-P73) answered by another person | REC-W13, REC-W04 | REC-F06.A2, REC-F06.A3, REC-F06.A4, REC-F06.A6, REC-F06.A8 | API, integration, security | L |
| REC-W15 | REC-K02 | REC-F06.U1, REC-F06.U2, REC-F06.U3 | Scorecard and decision screens; reason and feedback shown to the candidate | REC-W14, JOB-W23 | REC-F06.A1, REC-F06.A5 | UI, accessibility, E2E | L |
| REC-W16 | REC-K03 | REC-F07.U1, REC-F07.U3 | Offer versions, approval rule, answer date, pay hidden by permission, no pay in logs | REC-W14 | REC-F07.A2, REC-F07.A4, REC-F07.A6 | unit, API, security | L |
| REC-W17 | REC-K03 | REC-F07.U2, REC-F07.U3 | Send, accept with step-up, decline, change request, withdraw, end and expire under one lock; REC-V03, REC-V04, REC-V06; condition states including not met, candidate response and decision (REC-P32, REC-P38, REC-P71), did-not-start record and dispute (REC-P72) with the staff decision (REC-P77) and the change answer; legal name with acceptance | REC-W16, IDN-F03 | REC-F07.A1, REC-F07.A3, REC-F07.A5, REC-F07.A7, REC-F07.A8, REC-F07.A9 | integration, security | L |
| REC-W18 | REC-K03 | REC-F07.U1, REC-F07.U2 | Employer offer screens and candidate offer page with differences and dated copy | REC-W17 | REC-F07.A1, REC-F07.A4 | UI, accessibility, E2E | L |
| REC-W19 | REC-K03 | REC-F08.U1, REC-F08.U3 | Templates in English and Hindi, sending and scheduling through application threads, delivery state; list and cancel scheduled messages (REC-P39) | REC-W03, MSG-F03 | REC-F08.A2, REC-F08.A3, REC-F08.A4 | API, integration, security | M |
| REC-W20 | REC-K03 | REC-F08.U2 | Reply dates, reminder job, reply record and data for job pages | REC-W04, PLT-F01 | REC-F08.A1, REC-F08.A5 | integration | M |
| REC-W21 | REC-K03 | REC-F08.U1, REC-F08.U2 | "Replies due" screen with templates and bulk answers | REC-W19, REC-W20, REC-W05 | REC-F08.A1 | UI, accessibility | M |
| REC-W22 | REC-K04 | REC-F04.U1, REC-F04.U2, REC-F04.U3 | Assignment and state from ASM; time limits; reuse; expiry notice to both sides, one extension or a cancellation (REC-P70); no copy of a score | REC-W03, ASM-F06, ASM-F07 | REC-F04.A1, REC-F04.A2, REC-F04.A4, REC-F04.A5 | integration, API | L |
| REC-W23 | REC-K04 | REC-F04.U1, REC-F04.U2 | Send-a-test screen and results by skill with conditions; proof that adjustments and signals are absent | REC-W22 | REC-F04.A1, REC-F04.A3 | UI, security | M |
| REC-W24 | REC-K04 | REC-F09.U1, REC-F09.U2 | Recruiter view in the search index with consent, blocks and current employer applied; counts for the person | PRO-F07, PLT-F03 | REC-F09.A1, REC-F09.A2, REC-F09.A4 | integration, security | L |
| REC-W25 | REC-K04 | REC-F09.U1 | People search API and screen with facts, unknowns, order note, plan check and access log; saved search is `PLT-E05` in the organization context | REC-W24, PAY-F04 | REC-F09.A3 | API, UI, accessibility | M |
| REC-W26 | REC-K04 | REC-F10.U1, REC-F10.U3 | Pools and outreach: consent, shared limits under a lock, neutral refusals, removal in 24 hours | REC-W24, MSG-F02 | REC-F10.A1, REC-F10.A2, REC-F10.A3, REC-F10.A4 | unit, API, integration | L |
| REC-W27 | REC-K04 | REC-F10.U1, REC-F10.U2, REC-F10.U3 | Pool and outreach screen; employer contact page for the person | REC-W26 | REC-F10.A3 | UI, accessibility | M |
| REC-W28 | REC-K05 | REC-F12.U1 | Process figures with definitions, from transitions through PLT metrics | REC-W04, PLT-F09 | REC-F12.A1, REC-F12.A4 | unit, integration | M |
| REC-W29 | REC-K05 | REC-F12.U2, REC-F12.U3 | Equality answers in a separate store with a hashed key; aggregation, suppression and "Look closer" | REC-W28, IDN-F07 | REC-F12.A1, REC-F12.A2, REC-F12.A3 | security, unit | L |
| REC-W30 | REC-K05 | REC-F12.U1, REC-F12.U2 | Reports screen with tables, fairness tab and export; voluntary questions after applying | REC-W28, REC-W29 | REC-F12.A3, REC-F12.A4 | UI, accessibility | M |
| REC-W31 | REC-K06 | REC-F01.U1, REC-F01.U2 | Approval chain with delegation, restart on a higher band and block on publishing; impact and open-offer choice before hold or cancel (REC-P69) | REC-W01, ORG-F03 | REC-F01.A1, REC-F01.A2, REC-F01.A3, REC-F01.A4, REC-F01.A5, REC-F01.A6 | integration, security | M |
| REC-W32 | REC-K06 | REC-F01.U1, REC-F01.U2, REC-F01.U3 | Requisition list, form, approval view and post from requisition | REC-W31, JOB-W04 | REC-F01.A1 | UI, accessibility | M |
| REC-W33 | REC-K06 | REC-F11.U1, REC-F11.U2 | Template versions, validation, allowed automations with run records | REC-W01 | REC-F11.A1, REC-F11.A3 | unit, API, integration | L |
| REC-W34 | REC-K06 | REC-F11.U1 | Hiring settings screen and stage map for running jobs | REC-W33 | REC-F11.A2 | UI, API | M |
| REC-W35 | REC-K06 | REC-F14.U1, REC-F14.U2 | Handover with one key, unknown state, search before a repeat, updates and cancellation; file export | REC-W17, ORG-F09, PLT-F10 | REC-F14.A1, REC-F14.A2, REC-F14.A3 | integration, contract, security | L |
| REC-W36 | REC-K06 | REC-F14.U1, REC-F14.U2 | Handover screen with sources, receiver and start confirmation | REC-W35 | REC-F14.A3 | UI | M |
| REC-W37 | REC-K07 | REC-F13.U1, REC-F13.U3 | Engagement data and API with access for both organizations and check of outside agreements | REC-W03, IDN-F06 | REC-F13.A3, REC-F13.A4 | API, security | L |
| REC-W38 | REC-K07 | REC-F13.U2, REC-F13.U3 | Submission with the person's confirmation, ownership under a lock, neutral refusals, daily end of ownership; reviewer links with code, field list, expiry, revocation and opening log (REC-P74 to P76) | REC-W37, JOB-W18 | REC-F13.A1, REC-F13.A2, REC-F13.A5, REC-F13.A6, REC-F13.A7 | integration, security | L |
| REC-W39 | REC-K07 | REC-F13.U1, REC-F13.U2, REC-F13.U3 | Clients screen, confirmation page for the person and client reviewer page | REC-W38 | REC-F13.A1, REC-F13.A2 | UI, accessibility, E2E | M |
