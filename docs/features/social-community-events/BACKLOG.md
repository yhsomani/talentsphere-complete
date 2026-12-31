# Backlog: network, messaging, communities and events

Epics and tasks for SOC, MSG, COM and EVT. Sizes: S up to 2 days, M up to 5, L up to 10 and to be split before starting. The data, API and screen parts hold the details that a task names by ID. Every task includes unit tests, permission tests and structured logs for what it builds. "Depends on" names tasks here or features of other groups.

## SOC — Professional network

| Epic ID | Epic | Features | Release | Business outcome | Exit condition |
| --- | --- | --- | --- | --- | --- |
| SOC-K01 | Contact boundaries and network | SOC-F01 | R1 for blocks, R3 for the rest | People control who reaches them | SOC-F01 criteria pass; a block takes effect in all domains in 5 seconds |
| SOC-K02 | Publishing and responses | SOC-F03, SOC-F04, SOC-F05, SOC-F08, SOC-F09 | R3 | Proof and knowledge reach an audience that the author chose | Criteria pass; revoked proof disappears in 5 minutes |
| SOC-K03 | Bounded feed | SOC-F02 | R3 | A short, explained list that respects time | Each ranked item has a true reason; signal list approved |
| SOC-K04 | Long form and creators | SOC-F06, SOC-F07, SOC-F10 | R3 for articles, R4 for the rest | Creators reach readers with consent | Newsletter consent proof reviewed by privacy staff |
| SOC-K05 | Introductions | SOC-F11 | R4 | People reach others through trust | No contact without consent of all three |

| Task ID | Epic | Feature(s) and stories | Task and expected outcome | Depends on | Acceptance (IDs) | Verification | Size |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SOC-W01 | SOC-K01 | SOC-F01.U3 | SOC module with SOC-E03, the relation interface (`connected`, `blocked`) and SOC-V03, for use by MSG in R1 | IDN-F05, TRS-F01 | SOC-F01.A5 | Integration, security | M |
| SOC-W02 | SOC-K01 | SOC-F01.U3 | SOC-P11, SOC-P12, SOC-P13 and the block part of SOC-S02 with the dialog that lists shared work | SOC-W01 | SOC-F01.A5 | API, UI, accessibility | S |
| SOC-W03 | SOC-K01 | SOC-F01.U1, SOC-F01.U2 | SOC-E01, SOC-E02, SOC-E14 with pair uniqueness, limits, waiting times and the expiry job | SOC-W01 | SOC-F01.A2, SOC-F01.A3, SOC-F01.A4 | Unit, concurrency | M |
| SOC-W04 | SOC-K01 | SOC-F01.U1, SOC-F01.U2 | Connection, follow and settings operations, SOC-V01, age checks | SOC-W03 | SOC-F01.A1, SOC-F01.A6 | API, security | M |
| SOC-W05 | SOC-K01 | SOC-F01.U1 | SOC-S01 and the full SOC-S02; suggestions from allowed sources with a reason (SOC-P56) | SOC-W04 | SOC-F01.A1 | E2E, accessibility | M |
| SOC-W06 | SOC-K02 | SOC-F03.U1, SOC-F03.U3 | SOC-E04, SOC-E05 with states, audience check function, revisions and deletion cascade | SOC-W03, PLT-F06 | SOC-F03.A1, SOC-F03.A2, SOC-F03.A6 | Unit, integration | L |
| SOC-W07 | SOC-K02 | SOC-F03.U1, SOC-F03.U2 | Post operations with idempotency, SOC-V02, SOC-V04, risk check and hold route to TRS | SOC-W06, TRS-F02 | SOC-F03.A7, SOC-F03.A2 | API, integration | M |
| SOC-W08 | SOC-K02 | SOC-F03.U1 | Media rules: alternative text, captions, AI declaration, label, provenance data, safe PDF pages | SOC-W07, PLT-F06 | SOC-F03.A4 | Integration, security, accessibility | L |
| SOC-W09 | SOC-K02 | SOC-F03.U1 | SOC-E08 with votes, floor of 10, closing job and removal of vote rows | SOC-W07 | SOC-F03.A5 | Unit, API | S |
| SOC-W10 | SOC-K02 | SOC-F03.U1, SOC-F03.U3 | SOC-S04 and SOC-S05 with history and drafts | SOC-W07, SOC-W08, SOC-W09 | SOC-F03.A3, SOC-F03.A4 | UI, accessibility | L |
| SOC-W11 | SOC-K02 | SOC-F04.U1, SOC-F04.U3 | SOC-E06, SOC-E07 and their operations; comment settings, hiding, placeholders, grouped notifications | SOC-W07, PLT-F01 | SOC-F04.A1, SOC-F04.A2, SOC-F04.A3 | API, integration | M |
| SOC-W12 | SOC-K02 | SOC-F04.U2 | Repost and quote with audience limits; responses on SOC-S03 and SOC-S05 | SOC-W10, SOC-W11 | SOC-F04.A4, SOC-F04.A5 | API, accessibility | M |
| SOC-W13 | SOC-K02 | SOC-F05.U1, SOC-F05.U2 | SOC-P30, SOC-P31, live card and SOC-S06 with suggestion control | SOC-W10, CRD-F01 | SOC-F05.A1, SOC-F05.A2, SOC-F05.A4 | E2E, security | M |
| SOC-W14 | SOC-K02 | SOC-F05.U1 | Consumers of CRD-V02 and corrected EVT-V04 that withdraw posts and tell the author | SOC-W13 | SOC-F05.A3 | Integration with timing | S |
| SOC-W15 | SOC-K02 | SOC-F08.U1 | SOC-E12 seeded from the taxonomy, synonyms, proposals, merges by SKL-V04 | SKL-F01, SOC-W07 | SOC-F08.A1 | Integration | M |
| SOC-W16 | SOC-K02 | SOC-F08.U2, SOC-F08.U3 | Mentions with permission, removal and notification; SOC-S11 | SOC-W15 | SOC-F08.A2, SOC-F08.A3 | API, UI | M |
| SOC-W17 | SOC-K02 | SOC-F09.U1, SOC-F09.U2 | Organization posts with acting person, policy approval, SOC-P46, SOC-P47, SOC-P59 and restriction by ORG-V02 | SOC-W07, ORG-F05 | SOC-F09.A1, SOC-F09.A2, SOC-F09.A3, SOC-F09.A4 | API, security, integration | M |
| SOC-W18 | SOC-K02 | SOC-F09.U1, SOC-F09.U3 | SOC-S12 and the section SOC-S13 in ORG's page | SOC-W17, ORG-F06 | SOC-F09.A1 | E2E, accessibility | M |
| SOC-W19 | SOC-K03 | SOC-F02.U1 | Candidate collection, "Latest" order, access check at reading, session end | SOC-W04, SOC-W07 | SOC-F02.A2, SOC-F02.A4, SOC-F02.A5 | Integration, performance | L |
| SOC-W20 | SOC-K03 | SOC-F02.U1, SOC-F02.U3 | Ranking from versioned configuration with an allowed-signal check, reasons, variety limits, "show less", consent change | SOC-W19, TRS-F07 | SOC-F02.A1, SOC-F02.A3, SOC-F02.A6 | Unit, integration, fairness review | L |
| SOC-W21 | SOC-K03 | SOC-F02.U1, SOC-F02.U2 | SOC-S03 with order switch, reasons, end card and labelled promoted jobs | SOC-W20, JOB-F10 | SOC-F02.A4 | UI, accessibility | M |
| SOC-W22 | SOC-K04 | SOC-F06.U1 | SOC-E09 with autosave, declarations, sources, correction note; SOC-P32, SOC-P33, SOC-P34 | SOC-W07 | SOC-F06.A3 | API | M |
| SOC-W23 | SOC-K04 | SOC-F06.U1, SOC-F06.U2 | SOC-S07, SOC-S08, SOC-P35 with public page and stable address | SOC-W22 | SOC-F06.A1, SOC-F06.A2 | E2E, accessibility | M |
| SOC-W24 | SOC-K04 | SOC-F07.U2, SOC-F07.U3 | SOC-E10, SOC-E11, encrypted addresses, double opt-in, one-click leave, consent proof, clean-up job | SOC-W22, PLT-F01 | SOC-F07.A1, SOC-F07.A2, SOC-F07.A4 | API, security, privacy review | M |
| SOC-W25 | SOC-K04 | SOC-F07.U1 | Issue sending in batches with one delivery per person, bounces, daily limit; SOC-S09, SOC-S10 | SOC-W24 | SOC-F07.A3 | Integration with forced failure, E2E | M |
| SOC-W26 | SOC-K04 | SOC-F10.U1 | Schedules in local time with a new check at publishing; series | SOC-W23 | SOC-F10.A1, SOC-F10.A2 | Integration with clock changes | M |
| SOC-W27 | SOC-K04 | SOC-F10.U2, SOC-F10.U3 | Insights with floor of 10 from PLT metrics; SOC-S14 with link to earnings | SOC-W26, PLT-F09 | SOC-F10.A3 | API, accessibility | M |
| SOC-W28 | SOC-K05 | SOC-F11.U1, SOC-F11.U2, SOC-F11.U3 | SOC-E13 with limits, expiry and silent refusal; its five operations | SOC-W04, MSG-W14 | SOC-F11.A2, SOC-F11.A3 | API, security | M |
| SOC-W29 | SOC-K05 | SOC-F11.U1, SOC-F11.U2, SOC-F11.U3 | SOC-S15, notifications, opening the conversation of three | SOC-W28 | SOC-F11.A1 | E2E, accessibility | S |
| SOC-W30 | SOC-K01 | All SOC features | Erasure, export, age and region switches for SOC data; analytics events of the screens | SOC-W10, IDN-F08 | SOC-F01.A6, SOC-F03.A6 | Integration, privacy review | M |

## MSG — Messaging

| Epic ID | Epic | Features | Release | Business outcome | Exit condition |
| --- | --- | --- | --- | --- | --- |
| MSG-K01 | Private conversations | MSG-F01, MSG-F03 | R1 | Hiring talk stays beside the application | An application thread works from first message to closing date |
| MSG-K02 | Consent and safety | MSG-F02, MSG-F05 | R1 | Strangers ask, scams are named, reports carry evidence | Security review of the contact table and of staff access |
| MSG-K03 | Groups | MSG-F04 | R3 | Teams and cohorts talk without a community | MSG-F04 criteria pass |

| Task ID | Epic | Feature(s) and stories | Task and expected outcome | Depends on | Acceptance (IDs) | Verification | Size |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MSG-W01 | MSG-K01 | MSG-F01.U1, MSG-F01.U3 | MSG-E01, MSG-E02, MSG-E03 with server order, encryption, edit and delete limits, monthly partitions | IDN-F05 | MSG-F01.A2, MSG-F01.A4 | Unit, integration | L |
| MSG-W02 | MSG-K01 | MSG-F01.U1, MSG-F01.U3 | Conversation and message operations, read and delivery state | MSG-W01, SOC-W01 | MSG-F01.A3, MSG-F01.A5 | API, security | M |
| MSG-W03 | MSG-K01 | MSG-F01.U1 | WebSocket delivery with reconnect, access end and fallback to notification; MSG-V01 | MSG-W02, PLT-F01 | MSG-F01.A1, MSG-F01.A6 | E2E, load | L |
| MSG-W04 | MSG-K01 | MSG-F01.U2 | File messages with scan states and private search | MSG-W02, PLT-F06 | MSG-F01.A5 | API, security | M |
| MSG-W05 | MSG-K01 | MSG-F01.U1, MSG-F01.U2 | MSG-S01 and MSG-S02 with offline outbox and drafts | MSG-W03, MSG-W04 | MSG-F01.A1, MSG-F01.A2 | E2E on a weak network, accessibility | L |
| MSG-W06 | MSG-K01 | MSG-F03.U1, MSG-F03.U2 | Interface to open, note, end and reopen context threads; party check with the owner; role labels | MSG-W02 | MSG-F03.A1, MSG-F03.A2, MSG-F03.A5 | Integration, contract tests with JOB and REC | L |
| MSG-W07 | MSG-K01 | MSG-F03.U1, MSG-F03.U3 | Closing dates, notice, read-only state, retention jobs per class | MSG-W06 | MSG-F03.A3 | Integration with moved clock | M |
| MSG-W08 | MSG-K02 | MSG-F02.U1, MSG-F02.U2 | MSG-E04 and its operations; the contact table as one tested function; limits and equal answers | MSG-W02, SOC-W01, TRS-F01 | MSG-F02.A2, MSG-F02.A3, MSG-F02.A4, MSG-F02.A5, MSG-F02.A7 | Unit for each row of the table, security | L |
| MSG-W09 | MSG-K02 | MSG-F02.U3 | MSG-E05 with default, age lock and open-to-work condition; MSG-S05 | MSG-W08, PRO-F07 | MSG-F02.A4 | API, UI | S |
| MSG-W10 | MSG-K02 | MSG-F02.U1, MSG-F02.U2 | MSG-S03, MSG-S04; outreach label from REC; consumer of SOC-V01 | MSG-W08, MSG-W05 | MSG-F02.A1, MSG-F02.A6 | E2E, accessibility | M |
| MSG-W11 | MSG-K02 | MSG-F05.U1 | Link check, pattern warnings in English and Hindi, sender confirmation, feedback on wrong warnings | MSG-W02 | MSG-F05.A1, MSG-F05.A4 | Integration with a labelled test set | M |
| MSG-W12 | MSG-K02 | MSG-F05.U2, MSG-F05.U3 | MSG-P22 with frozen copy, earlier text, priority for minors; MSG-S07; staff view limited to the copy | MSG-W02, TRS-F02 | MSG-F05.A2, MSG-F05.A3, MSG-F05.A5 | Security, integration | M |
| MSG-W13 | MSG-K02 | MSG-F03.U1, MSG-F05.U1 | Collapsed messages after a block in shared work; restriction by TRS-V01 | MSG-W06, SOC-W02 | MSG-F03.A4 | E2E | S |
| MSG-W14 | MSG-K03 | MSG-F04.U1, MSG-F04.U2 | Group rules, invitations, administrators and member limit under a lock | MSG-W02 | MSG-F04.A1, MSG-F04.A2, MSG-F04.A3 | API, concurrency | M |
| MSG-W15 | MSG-K03 | MSG-F04.U1, MSG-F04.U2 | Group part of MSG-S04, and MSG-S06 | MSG-W14 | MSG-F04.A1 | E2E, accessibility | S |
| MSG-W16 | MSG-K02 | All MSG features | Erasure and export by MSG-B12; guardian list of adult contacts (R3); log check for message text | MSG-W07, IDN-F08, IDN-F09 | MSG-F01.A6, MSG-F02.A3 | Privacy review, security | M |

## COM — Communities

| Epic ID | Epic | Features | Release | Business outcome | Exit condition |
| --- | --- | --- | --- | --- | --- |
| COM-K01 | Governed communities | COM-F01, COM-F02, COM-F05 | R3 | Owners run places that stay in order | A report reaches a decision or TRS within 72 hours |
| COM-K02 | Shared knowledge | COM-F03, COM-F04 | R3 | Answers are reused and helpers are credited | Accepted answer becomes E1 and can be withdrawn |
| COM-K03 | Alumni and paid communities | COM-F06, COM-F07 | R4 alumni, R5 paid | Institutions keep contact; owners earn | No member without own consent or confirmed payment |

| Task ID | Epic | Feature(s) and stories | Task and expected outcome | Depends on | Acceptance (IDs) | Verification | Size |
| --- | --- | --- | --- | --- | --- | --- | --- |
| COM-W01 | COM-K01 | COM-F01.U1 | COM-E01, COM-E02 with types, roles as scoped permission bundles, last-owner rule and listing conditions | IDN-F06 | COM-F01.A1, COM-F01.A3 | Unit, API | L |
| COM-W02 | COM-K01 | COM-F01.U2, COM-F01.U3 | Join, request, invitation, leave, rejoin limits; COM-V01, COM-V03; age rule | COM-W01 | COM-F01.A2, COM-F01.A4, COM-F01.A7, COM-F01.A11 | API, security | M |
| COM-W03 | COM-K01 | COM-F01.U1 | Institution and course membership sync, private-to-public boundary, orphan and archive jobs, erasure | COM-W02, ORG-F07 | COM-F01.A5, COM-F01.A6, COM-F01.A8, COM-F01.A9 | Integration | M |
| COM-W04 | COM-K01 | COM-F01.U1, COM-F01.U2, COM-F01.U3 | COM-S01, COM-S02, COM-S03, COM-S09, COM-S10 for general communities | COM-W02 | COM-F01.A2, COM-F01.A10 | E2E, accessibility | L |
| COM-W05 | COM-K01 | COM-F02.U1, COM-F02.U2 | COM-E03, COM-E04, COM-E05 with write rules, move, lock and placeholders; their operations | COM-W01, PLT-F06 | COM-F02.A2 | API, security | L |
| COM-W06 | COM-K01 | COM-F02.U2 | COM-S04, COM-S05, COM-S06 with similar threads and kept drafts | COM-W05, PLT-F03 | COM-F02.A1, COM-F02.A3 | E2E, accessibility | L |
| COM-W07 | COM-K01 | COM-F02.U3 | Notification levels and daily digest | COM-W05, PLT-F01 | COM-F02.A4 | Integration | S |
| COM-W08 | COM-K02 | COM-F03.U1, COM-F03.U2 | COM-E06, answer order, acceptance with the asker's priority, AI declaration | COM-W05 | COM-F03.A4, COM-F03.A5 | API, concurrency | M |
| COM-W09 | COM-K02 | COM-F03.U3 | Evidence job after 7 days with pair limit, COM-V02 in both states, own switch, trading signal to TRS | COM-W08, SKL-F03 | COM-F03.A1, COM-F03.A2, COM-F03.A3 | Integration with SKL | M |
| COM-W10 | COM-K02 | COM-F03.U1, COM-F03.U2 | Question parts of COM-S04, COM-S05 and COM-S06 | COM-W06, COM-W08 | COM-F03.A5 | UI, accessibility | S |
| COM-W11 | COM-K02 | COM-F04.U1, COM-F04.U2 | COM-E07 with versions, proposals, review reminder, link check; its operations | COM-W05 | COM-F04.A1, COM-F04.A2, COM-F04.A3 | API, unit | M |
| COM-W12 | COM-K02 | COM-F04.U1, COM-F04.U2 | COM-S07 and "Add to library" on answers | COM-W11 | COM-F04.A1 | E2E, accessibility | S |
| COM-W13 | COM-K01 | COM-F05.U1, COM-F05.U2 | COM-E08, community route for TRS-E01, serious categories, 72-hour escalation, override by TRS | COM-W05, TRS-F02 | COM-F05.A1, COM-F05.A2, COM-F05.A4, COM-F05.A5 | Integration, security | L |
| COM-W14 | COM-K01 | COM-F05.U3 | Appeals with another decider, notices with rule and reason | COM-W13 | COM-F05.A3 | API | S |
| COM-W15 | COM-K01 | COM-F05.U1, COM-F05.U2, COM-F05.U3 | COM-S08 with keyboard flow and covered media | COM-W13, COM-W14 | COM-F05.A3 | UI, accessibility | M |
| COM-W16 | COM-K03 | COM-F06.U1, COM-F06.U2 | Consumer of ORG-V05, invitations once, decline memory, directory with chosen fields | COM-W03 | COM-F06.A1, COM-F06.A2, COM-F06.A3 | Integration, security | M |
| COM-W17 | COM-K03 | COM-F06.U1, COM-F06.U2 | Alumni parts of COM-S09 and COM-S10; figures with floor of 10 | COM-W16 | COM-F06.A2, COM-F06.A4 | E2E, accessibility | S |
| COM-W18 | COM-K03 | COM-F07.U1, COM-F07.U2 | Plan, notice periods, entitlement check, consumers of PAY-V01, PAY-V02 and PAY-V03 | COM-W02, PAY-F04, PAY-F06 | COM-F07.A1, COM-F07.A3 | Integration with PAY test mode, security | M |
| COM-W19 | COM-K03 | COM-F07.U1, COM-F07.U2 | COM-S11 and the plan section of COM-S09 | COM-W18 | COM-F07.A2 | E2E, accessibility | S |
| COM-W20 | COM-K01 | COM-F01.U1 | Owner deletion of an archived community: step-up, member notice, export, refunds, COM-V04 (COM-P41, COM-P42, COM-S09) | COM-W03, PAY-F06 | COM-F01.A12, COM-F01.A13 | E2E with PAY test mode, security | M |

## EVT — Events and competitions

| Epic ID | Epic | Features | Release | Business outcome | Exit condition |
| --- | --- | --- | --- | --- | --- |
| EVT-K01 | Events and tickets | EVT-F01, EVT-F02 | R3 | Organizers fill events without overbooking | Load test on the last seat; refunds on cancellation verified with PAY |
| EVT-K02 | Taking part | EVT-F03, EVT-F04 | R3 | Presence is recorded honestly | An offline check-in day is rehearsed |
| EVT-K03 | Fair competitions | EVT-F05, EVT-F06, EVT-F08 | R3 | Results that stand up to questions become strong evidence | One pilot of each kind ends with final results |
| EVT-K04 | Career fairs | EVT-F07 | R4 | Employers and candidates meet with little waiting | A pilot fair with several employers |

| Task ID | Epic | Feature(s) and stories | Task and expected outcome | Depends on | Acceptance (IDs) | Verification | Size |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EVT-W01 | EVT-K01 | EVT-F01.U1 | EVT-E01, EVT-E02 with states, local time and zone, new computation on zone data, staff roles with acceptance | ORG-F02 | EVT-F01.A1 | Unit with clock changes | L |
| EVT-W02 | EVT-K01 | EVT-F01.U1 | Create, publish check, reschedule and cancel operations; EVT-V01, EVT-V05, EVT-V06; change notices | EVT-W01, PLT-F01 | EVT-F01.A2, EVT-F01.A3, EVT-F01.A4, EVT-F01.A5, EVT-F01.A6, EVT-F01.A7 | API, integration, security | M |
| EVT-W03 | EVT-K01 | EVT-F01.U1, EVT-F01.U2 | EVT-S01, EVT-S02 and the general part of EVT-S05; search entry | EVT-W02, PLT-F03 | EVT-F01.A1, EVT-F01.A2 | E2E, accessibility | L |
| EVT-W04 | EVT-K01 | EVT-F02.U1 | EVT-E03, EVT-E04; seat counting under one lock; holds, extension and release job | EVT-W01 | EVT-F02.A1, EVT-F02.A2 | Concurrency and load test | L |
| EVT-W05 | EVT-K01 | EVT-F02.U2 | Waiting list with numbered order, offers, end times and stop before the start | EVT-W04 | EVT-F02.A2, EVT-F02.A8 | Integration with moved clock | M |
| EVT-W06 | EVT-K01 | EVT-F02.U1 | Orders with PAY, late payment, refund rules, EVT-V02, calendar entry | EVT-W04, PAY-F02, PAY-F08, PLT-F11 | EVT-F02.A3, EVT-F02.A4, EVT-F02.A5 | Integration with PAY test mode | L |
| EVT-W07 | EVT-K01 | EVT-F02.U1, EVT-F02.U2, EVT-F02.U3 | EVT-S03, EVT-S04, EVT-S06; approval, export, removal of answers | EVT-W05, EVT-W06 | EVT-F02.A5, EVT-F02.A6, EVT-F02.A7, EVT-F02.A9 | E2E, security, accessibility | L |
| EVT-W08 | EVT-K02 | EVT-F03.U1 | Signed ticket codes, encrypted list, sync that keeps the earliest scan, duplicates and review state | EVT-W04 | EVT-F03.A2, EVT-F03.A4 | Integration, security | L |
| EVT-W09 | EVT-K02 | EVT-F03.U1 | EVT-S07 working without network, with camera and number entry | EVT-W08, PLT-F08 | EVT-F03.A1 | E2E offline, on low-cost phones | M |
| EVT-W10 | EVT-K02 | EVT-F03.U2, EVT-F03.U3 | Online presence, closing, disputes, EVT-V03 with the 70% rule | EVT-W08, SKL-F03 | EVT-F03.A3 | Integration with SKL | M |
| EVT-W11 | EVT-K02 | EVT-F04.U1, EVT-F04.U2 | Room entry, recording notice, questions, presence joined across devices | EVT-W02, PLT-F11 | EVT-F04.A2, EVT-F04.A3 | API, security | M |
| EVT-W12 | EVT-K02 | EVT-F04.U1, EVT-F04.U2 | EVT-S08 with captions, sound-only mode and host controls | EVT-W11 | EVT-F04.A1, EVT-F04.A4 | E2E, accessibility, weak network | L |
| EVT-W13 | EVT-K03 | EVT-F05.U1 | EVT-E06, EVT-E07 with server deadline, versions, 5-minute upload grace; team thread; EVT-S09 | EVT-W04, MSG-W06, PRJ-F05 | EVT-F05.A1, EVT-F05.A6 | API, E2E | L |
| EVT-W14 | EVT-K03 | EVT-F05.U2 | EVT-E08: assignment, conflict proposals, blind view, independent locking, extra judge; EVT-S10 | EVT-W13 | EVT-F05.A2, EVT-F05.A3, EVT-F05.A4 | Security, unit, accessibility | L |
| EVT-W15 | EVT-K03 | EVT-F05.U3 | Results: compute, blockers, provisional and final stages, appeals, second approval, EVT-V04; EVT-S11 | EVT-W14 | EVT-F05.A5 | Integration, API | L |
| EVT-W16 | EVT-K03 | EVT-F06.U1 | Contest start through ASM, consumers of ASM-V01, ASM-V02, ASM-V03, standings with freeze; EVT-S12 | EVT-W04, ASM-F06 | EVT-F06.A1, EVT-F06.A4 | Integration, load test | L |
| EVT-W17 | EVT-K03 | EVT-F06.U2, EVT-F06.U3 | Judging again, integrity reviews with answer time, held prize places, corrected result versions | EVT-W15, EVT-W16, ASM-F09 | EVT-F06.A2, EVT-F06.A3, EVT-F06.A5 | Integration, manual review of wording | L |
| EVT-W18 | EVT-K03 | EVT-F08.U1, EVT-F08.U2 | EVT-E09 with choice, alias check, floor of 10, series; EVT-S13 and the board part of EVT-S05 | EVT-W15 | EVT-F08.A1, EVT-F08.A2, EVT-F08.A3 | E2E, security, accessibility | M |
| EVT-W19 | EVT-K04 | EVT-F07.U1, EVT-F07.U2 | EVT-E10, EVT-E11: queue order, one caller at a time, misses, limits, sharing check, slots | EVT-W04, JOB-F01 | EVT-F07.A1, EVT-F07.A2, EVT-F07.A3, EVT-F07.A4 | Concurrency, security | L |
| EVT-W20 | EVT-K04 | EVT-F07.U1, EVT-F07.U2, EVT-F07.U3 | EVT-S14, EVT-S15, meeting rooms, agreed contacts to REC, figures with floor of 10 | EVT-W19, PLT-F11, REC-F10 | EVT-F07.A1, EVT-F07.A3 | E2E with 20 visitors, accessibility | L |
| EVT-W21 | EVT-K01 | All EVT features | Erasure, retention and export of EVT data; removal of access needs and answers on time; age rule EVT-B28 | EVT-W07, IDN-F08, IDN-F09 | EVT-F02.A6, EVT-F08.A3 | Privacy review, integration | M |
| EVT-W22 | EVT-K01 | EVT-F02.U3 | Contest of an organizer removal and announcements (EVT-E12, EVT-P63, EVT-P64, EVT-P65, EVT-S04, EVT-S06) | EVT-W07, PLT-F01 | EVT-F02.A10, EVT-F02.A11, EVT-F02.A12, EVT-F02.A13 | API, integration, security | M |
| EVT-W23 | EVT-K03 | EVT-F05.U3 | Sponsor list and per-sponsor contact consent and export (EVT-E13, EVT-E14, EVT-P66, EVT-P67, EVT-P68) | EVT-W07, EVT-W13 | EVT-F05.A7, EVT-F05.A8 | Security and privacy review | M |
