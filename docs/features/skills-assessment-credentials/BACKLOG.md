# Backlog: skills, assessment and credentials

Work packages for SKL, ASM and CRD. Releases follow the [catalogue](../../01-product/FEATURE_CATALOG.md) and the [roadmap](../../05-project-management/IMPLEMENTATION_ROADMAP.md). Acceptance IDs are in the [feature part](SPEC.md). Size: S up to 2 days, M up to 5, L up to 10 and split before starting. A task includes its own unit tests, logs, metrics and texts in English and Hindi.

## SKL — Epics

| Epic ID | Epic | Features | Release | Business outcome | Exit condition |
| --- | --- | --- | --- | --- | --- |
| SKL-K01 | One skill vocabulary | SKL-F01, SKL-F06 | R1 | Jobs, profiles and goals use the same words | First release published by two people; a trial merge and split remapped without loss |
| SKL-K02 | Skill record and evidence ledger | SKL-F02, SKL-F03 | R1 | Employers see claims and proof apart | All acceptance criteria pass; every R1 producer writes through the ledger |
| SKL-K03 | Living proof | SKL-F04, SKL-F05 | R3 | Proof stays current and gains human context | Endorsement and freshness criteria pass |
| SKL-K04 | Demand insight | SKL-F07 | R4 | Institutions plan with honest figures | Three monthly snapshots checked by hand |

## SKL — Tasks

| Task ID | Epic | Feature(s) and stories | Task and expected outcome | Depends on | Acceptance (IDs) | Verification | Size |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SKL-W01 | SKL-K01 | SKL-F01.U1 | Store skills, relations and releases with loop, name and state checks | — | SKL-F01.A6 | Unit tests of loops and name clashes | M |
| SKL-W02 | SKL-K01 | SKL-F01.U1 | Seed list: choose about 1,500 skills and 60 roles for the first segment, record source and licence, review English and Hindi names | SKL-W01, licence check by counsel | SKL-F01.A1 | Sample of 100 checked by two editors | L |
| SKL-W03 | SKL-K01 | SKL-F01.U1 | Search operation and shared skill picker with synonyms, misspellings and proposals (SKL-P01, SKL-P02, SKL-P03) | SKL-W01 | SKL-F01.A1 | API tests with a list of 200 real spellings | M |
| SKL-W04 | SKL-K01 | SKL-F01.U2 | Release operations with impact counts and two-person approval (SKL-P25, SKL-P26, SKL-P27, SKL-P28, SKL-P29, SKL-P30, SKL-P31) | SKL-W01, TRS-F06 | SKL-F01.A2 | Security test of self-approval | M |
| SKL-W05 | SKL-K01 | SKL-F01.U2 | Proposal decisions, workbench and release screens (SKL-P32, SKL-P33, SKL-S08, SKL-S09) | SKL-W04 | SKL-F01.A2, SKL-F01.A6 | Task test with two editors | M |
| SKL-W06 | SKL-K01 | SKL-F01.U3 | SKL-V04 and a restartable remap job; merge, split choice on SKL-S01 (SKL-P15) | SKL-W04, SKL-W08 | SKL-F01.A3, SKL-F01.A4, SKL-F01.A5 | Integration test that stops the job midway | L |
| SKL-W07 | SKL-K01 | SKL-F01.U1 | Public skill page with source note and redirects (SKL-S03) | SKL-W03 | SKL-F01.A1 | UI and accessibility check | S |
| SKL-W08 | SKL-K02 | SKL-F02.U1 | Person skill data, limits, visibility and operations (SKL-P06, SKL-P07, SKL-P08, SKL-P09, SKL-P14) | SKL-W01, PRO-F05 | SKL-F02.A3, SKL-F02.A4, SKL-F02.A5 | API, concurrency and access tests | M |
| SKL-W09 | SKL-K02 | SKL-F02.U1, SKL-F02.U2 | My skills screen with descriptors, order, suggestions (SKL-S01) | SKL-W08 | SKL-F02.A1, SKL-F02.A6 | E2E, keyboard and screen reader test | M |
| SKL-W10 | SKL-K02 | SKL-F03.U2 | Evidence data and derivation rules as versioned configuration, one test for each row of the table | SKL-W08 | SKL-F03.A1, SKL-F03.A4, SKL-F02.A2 | Table-driven unit tests | M |
| SKL-W11 | SKL-K02 | SKL-F03.U2 | Consumers for R1 producers (CRD-V03, PRJ-V01) with duplicate and wrong-order handling; frame for later producers | SKL-W10, CRD-W15 | SKL-F03.A2, SKL-F03.A6 | Integration tests with repeated and swapped events | M |
| SKL-W12 | SKL-K02 | SKL-F03.U2 | Status changes, proof level recomputation, SKL-V01, SKL-V02, SKL-V03, SKL-V05, erasure | SKL-W11 | SKL-F03.A3 | Integration test with time measurement | M |
| SKL-W13 | SKL-K02 | SKL-F03.U1, SKL-F03.U3 | Evidence screen, visibility, contest path (SKL-S02, SKL-P10, SKL-P11, SKL-P12, SKL-P13) | SKL-W12 | SKL-F03.A5, SKL-F03.A7 | Security and E2E tests | M |
| SKL-W14 | SKL-K02 | SKL-F03.U3 | Policy revocation with second person (SKL-P34) | SKL-W12, TRS-F06 | SKL-F03.A3 | Security test | S |
| SKL-W15 | SKL-K01 | SKL-F06.U2 | Role profile data and operations, platform and organization (SKL-P04, SKL-P05, SKL-P20, SKL-P21, SKL-P22) | SKL-W01, ORG-F02 | SKL-F06.A3, SKL-F06.A4, SKL-F06.A5 | API and access tests | M |
| SKL-W16 | SKL-K01 | SKL-F06.U1 | Role page with comparison and observed share above the floor (SKL-S04) | SKL-W15, JOB-F01 | SKL-F06.A1, SKL-F06.A2 | UI test; check that no total appears | M |
| SKL-W17 | SKL-K01 | SKL-F06.U2 | Role profile editor and name-based suggestions (SKL-S06, SKL-P23) | SKL-W15 | SKL-F06.A5 | Suggestion check on 50 post texts | M |
| SKL-W18 | SKL-K03 | SKL-F04.U1 | Endorsement data, qualification, mutual rule, evidence link and operations (SKL-P16, SKL-P17, SKL-P18, SKL-P19) | SKL-W12, SOC-F01 | SKL-F04.A2, SKL-F04.A3, SKL-F04.A4 | Integration and access tests | M |
| SKL-W19 | SKL-K03 | SKL-F04.U1, SKL-F04.U2 | Endorsement screen (SKL-S05) with preview and notices | SKL-W18 | SKL-F04.A1 | E2E test | M |
| SKL-W20 | SKL-K03 | SKL-F05.U1 | Freshness job, renewal notices and labels; expiry notices | SKL-W12, PLT-F01 | SKL-F05.A1, SKL-F05.A2, SKL-F05.A3 | Tests with a controlled clock | M |
| SKL-W21 | SKL-K04 | SKL-F07.U1 | Monthly snapshot job with duplicate removal, floor and confidence | SKL-W15, PLT-F09 | SKL-F07.A2, SKL-F07.A3 | Compare with a hand count of one month | M |
| SKL-W22 | SKL-K04 | SKL-F07.U1 | Demand screen, table, CSV and method text (SKL-S07, SKL-P24) | SKL-W21 | SKL-F07.A1, SKL-F07.A4 | Test that totals do not reveal hidden cells | M |

## ASM — Epics

| Epic ID | Epic | Features | Release | Business outcome | Exit condition |
| --- | --- | --- | --- | --- | --- |
| ASM-K01 | Safe code execution | ASM-F02, ASM-F03 | R2 | Coding skill can be tested without risk | Outside security test passed; load target of ASM-F02.R7 met |
| ASM-K02 | Questions and practice | ASM-F01, ASM-F04 | R2 | People can improve; authors reuse work | 200 reviewed practice questions in the first segment |
| ASM-K03 | Tests from start to result | ASM-F05, ASM-F06, ASM-F07, ASM-F13 | R2 | Employers and teachers get results that can be explained | Pilot test with 30 people on weak connections without lost answers |
| ASM-K04 | Exams and fairness | ASM-F08, ASM-F09 | R2 | One exam is accepted by many employers | First exam with trial data, pass mark report, review and appeal rehearsed |
| ASM-K05 | Open problems and practice interviews | ASM-F10, ASM-F11 | R3 | Non-coding roles and interviews are covered | Pilot with 20 sessions |
| ASM-K06 | Live interview room | ASM-F12 | R4 | Interviews feed structured scorecards | Ten real interviews without data loss |

## ASM — Tasks

| Task ID | Epic | Feature(s) and stories | Task and expected outcome | Depends on | Acceptance (IDs) | Verification | Size |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ASM-W01 | ASM-K01 | ASM-F03.U1 | Controller and one-use sandbox with outside limits, no network, destroy after the run | System architecture section 16 | ASM-F03.A1, ASM-F03.A2, ASM-F03.A3 | Set of hostile programs in the pipeline | L |
| ASM-W02 | ASM-K01 | ASM-F03.U1 | Job data, queue priority, retries, outcome mapping, removal of hidden details (ASM-P10, ASM-P11, ASM-P12) | ASM-W01 | ASM-F03.A4, ASM-F03.A7, ASM-F02.A2 | Fault injection and load test | L |
| ASM-W03 | ASM-K01 | ASM-F03.U1 | SQL runs with a throwaway database and dataset loading | ASM-W01 | ASM-F03.A5 | Integration tests | M |
| ASM-W04 | ASM-K01 | ASM-F03.U2 | Runtimes as configuration, first nine language images, health screen (ASM-P09, ASM-P63, ASM-P64, ASM-S23) | ASM-W01, TRS-F07 | ASM-F03.A2 | Same sample program set for each language | L |
| ASM-W05 | ASM-K01 | ASM-F03.U1 | Outside security test of the sandbox and repair of findings | ASM-W01, ASM-W02, ASM-W03, ASM-W04 | ASM-F03.A1, ASM-F03.A2, ASM-F03.A3, ASM-F03.A6 | Report of the testers | M |
| ASM-W06 | ASM-K01 | ASM-F02.U1, ASM-F02.U2 | Coding workspace with drafts, results, keyboard exit and small-screen tabs (ASM-S04) | ASM-W02 | ASM-F02.A1, ASM-F02.A3, ASM-F02.A4, ASM-F03.A6 | E2E and test with a screen reader user | L |
| ASM-W07 | ASM-K01 | ASM-F02.U1 | Load test and capacity setting for expected and double load | ASM-W06 | ASM-F02.A5 | Performance report | M |
| ASM-W08 | ASM-K02 | ASM-F01.U1 | Question and version data for thirteen types, with key separation and exposure counters | SKL-W01 | ASM-F01.A1, ASM-F01.A4, ASM-F01.A6 | Unit and access tests | L |
| ASM-W09 | ASM-K02 | ASM-F01.U1, ASM-F01.U2, ASM-F01.U3 | Question operations: edit, submit with solution run, review, retire, leaked (ASM-P01, ASM-P02, ASM-P03, ASM-P04, ASM-P05, ASM-P06, ASM-P07) | ASM-W08, ASM-W02 | ASM-F01.A2, ASM-F01.A3, ASM-F01.A5 | API and security tests | M |
| ASM-W10 | ASM-K02 | ASM-F01.U1, ASM-F01.U2 | Bank, editor and review screens (ASM-S01, ASM-S02, ASM-S03) | ASM-W09 | ASM-F01.A1, ASM-F01.A3 | Task test with 5 authors | L |
| ASM-W11 | ASM-K02 | ASM-F01.U1 | Import from CSV and QTI 3.0 with row report (ASM-P08) | ASM-W09 | ASM-F01.A3 | Files with known faults | M |
| ASM-W12 | ASM-K02 | ASM-F04.U1 | Practice operations: search, hints, submissions, progress (ASM-P13, ASM-P14, ASM-P15, ASM-P16, ASM-P17) | ASM-W09 | ASM-F04.A2, ASM-F04.A4 | API and access tests | M |
| ASM-W13 | ASM-K02 | ASM-F04.U1, ASM-F04.U2 | Practice library screen with reasons and fault report (ASM-S05) | ASM-W12, ASM-W06, TRS-F01 | ASM-F04.A1, ASM-F04.A3 | E2E test | M |
| ASM-W14 | ASM-K02 | ASM-F04.U2 | Write and review the first 200 practice questions: coding, SQL, aptitude and two non-technical fields | ASM-W10 | ASM-F04.A1 | Second reviewer; trial with 20 people | L |
| ASM-W15 | ASM-K03 | ASM-F05.U1, ASM-F05.U2 | Test data, versions, selection rules, checks, publish (ASM-P18, ASM-P19, ASM-P20, ASM-P21, ASM-P22, ASM-P23); two-person publish for platform exams (ASM-P72) | ASM-W08 | ASM-F05.A1, ASM-F05.A2, ASM-F05.A4, ASM-F05.A5, ASM-F05.A6 | API tests | L |
| ASM-W16 | ASM-K03 | ASM-F05.U1 | Builder screen with trial and warnings (ASM-S06) | ASM-W15 | ASM-F05.A5 | Task test: build a 45-minute test in 20 minutes | L |
| ASM-W17 | ASM-K03 | ASM-F05.U1 | Assignments with doubles removed, windows, notices; people screen (ASM-P24, ASM-P25, ASM-P26, ASM-S07); extend, reopen, time requests (ASM-P68) | ASM-W15, PLT-F01 | ASM-F05.A3, ASM-F06.A10 | Integration test | M |
| ASM-W18 | ASM-K03 | ASM-F06.U1 | Attempt engine: paper, server clock, saves by sequence, one session, automatic submission, incident credit (ASM-P27, ASM-P28, ASM-P29, ASM-P30, ASM-P31, ASM-P32, ASM-P33, ASM-P26); faulty-question reports (ASM-E15, ASM-P66, ASM-P67) | ASM-W15 | ASM-F06.A1, ASM-F06.A3, ASM-F06.A4, ASM-F06.A9 | Tests with a controlled clock and parallel requests | L |
| ASM-W19 | ASM-K03 | ASM-F06.U1, ASM-F06.U3 | Lobby and test screens for all types, offline buffer, take-over (ASM-S08, ASM-S09) | ASM-W18, ASM-W06 | ASM-F06.A2, ASM-F06.A7 | E2E with network cuts; assistive technology test | L |
| ASM-W20 | ASM-K03 | ASM-F06.U2 | Adjustments: request, instant extra time, decisions, isolation of the data (ASM-P49, ASM-P50, ASM-P51, ASM-P52, ASM-S22); moved window and its appeal (ASM-P69, ASM-P70) | ASM-W18 | ASM-F06.A1, ASM-F06.A5, ASM-F06.A11 | Security test of every organization output | M |
| ASM-W21 | ASM-K03 | ASM-F06.U3 | AI mode check used by the AI service before each request | ASM-W18, PLT-F07 | ASM-F06.A6 | Integration test on all AI surfaces | S |
| ASM-W22 | ASM-K03 | ASM-F07.U1 | Automatic scoring for nine types, evaluation data, ASM-V01, ASM-V02, ASM-V03 with order rules | ASM-W18, ASM-W02 | ASM-F07.A5, ASM-F07.A6 | Table-driven tests with partial credit | L |
| ASM-W23 | ASM-K03 | ASM-F07.U1 | Blind grading, second and third grader, finalizing (ASM-P35, ASM-P36, ASM-P37, ASM-S11, ASM-S12); grading due dates, misses and remedy (ASM-P71) | ASM-W22 | ASM-F07.A1, ASM-F07.A2, ASM-F07.A4, ASM-F07.A7, ASM-F07.A8 | API, UI and security tests | L |
| ASM-W24 | ASM-K03 | ASM-F07.U2 | Result screen, release rules, regrade request, evidence consent, organization result (ASM-P34, ASM-P39, ASM-P40, ASM-P65, ASM-S10) | ASM-W22, SKL-W12 | ASM-F07.A5, ASM-F13.A3 | E2E test for each purpose | M |
| ASM-W25 | ASM-K03 | ASM-F07.U3 | Key correction with preview and protected scores (ASM-P38) | ASM-W22 | ASM-F07.A3 | Integration test on 100 attempts | M |
| ASM-W26 | ASM-K03 | ASM-F13.U1 | My tests screen and history (ASM-P61, ASM-S20) | ASM-W24 | ASM-F13.A3 | UI test | S |
| ASM-W27 | ASM-K03 | ASM-F13.U2 | Item and test statistics with floors (ASM-P62, ASM-S21) | ASM-W22 | ASM-F13.A1, ASM-F13.A2 | Compare with a hand calculation | M |
| ASM-W28 | ASM-K04 | ASM-F08.U1, ASM-F08.U2 | Exam rules: forms, waits, booking, refund choice (ASM-P41, ASM-P42); cancel or move (ASM-P73), no-show counting | ASM-W18, PAY-F02, CRD-W12 | ASM-F08.A2, ASM-F08.A3, ASM-F08.A4, ASM-F08.A7, ASM-F08.A8 | API and access tests | M |
| ASM-W29 | ASM-K04 | ASM-F08.U1 | Exam screens and badge after a pass (ASM-S13) | ASM-W28, CRD-W06 | ASM-F08.A1, ASM-F08.A5 | E2E test from booking to badge | M |
| ASM-W30 | ASM-K04 | ASM-F08.U2 | First exam: outline, 120 reviewed questions, trial with 50 people, pass mark with 3 experts, written report | ASM-W10, ASM-W28 | ASM-F08.A1 | Report approved by the assessment lead | L |
| ASM-W31 | ASM-K04 | ASM-F09.U1 | Signals by mode, thresholds, similarity check, hold of results, ASM-V04 | ASM-W18, ASM-W22 | ASM-F09.A1, ASM-F07.A5 | Integration test; count of false alarms in the pilot | L |
| ASM-W32 | ASM-K04 | ASM-F09.U2 | Review case with context, decision, effects and separation of duties (ASM-P43, ASM-P44, ASM-P45, ASM-S14) | ASM-W31 | ASM-F09.A2, ASM-F09.A4 | Security and integration tests | M |
| ASM-W33 | ASM-K04 | ASM-F09.U1 | Notice, explanation and appeal (ASM-P46, ASM-P47, ASM-P48, ASM-S15) | ASM-W32, TRS-F03 | ASM-F09.A3, ASM-F09.A5 | E2E test; wording test with 5 people | M |
| ASM-W34 | ASM-K04 | ASM-F09.U1 | Consented recording for controlled exams with access log and deletion | ASM-W19, PLT-F06, privacy assessment | ASM-F09.A6 | Deletion test with a controlled clock | L |
| ASM-W35 | ASM-K05 | ASM-F10.U1 | Canvas and sheet with a synchronized outline (ASM-S16) | ASM-W19 | ASM-F10.A1 | Keyboard and screen reader test | L |
| ASM-W36 | ASM-K05 | ASM-F10.U2 | Pinned comments and AI comment drafts in grading | ASM-W35, ASM-W23, PLT-F07 | ASM-F10.A2, ASM-F10.A3 | E2E and security tests | M |
| ASM-W37 | ASM-K05 | ASM-F11.U1 | Peer matching, booking link, no-show rule (ASM-P53, ASM-P54, ASM-P55, ASM-S17) | MNT-F03, PLT-F11 | ASM-F11.A1, ASM-F11.A2 | Matching tests across time zones | M |
| ASM-W38 | ASM-K05 | ASM-F11.U1, ASM-F11.U2 | Mock room, simulator with reviewed questions, feedback, fallback (ASM-P56, ASM-S18); author removal on feedback | ASM-W37, PLT-F07 | ASM-F11.A3, ASM-F11.A4, ASM-F11.A5 | E2E test; expert check of 50 simulator answers | L |
| ASM-W39 | ASM-K06 | ASM-F12.U1 | Shared editing over the live connection with replay after a break | ASM-W06, ASM-W35 | ASM-F12.A1, ASM-F12.A3 | Tests with parallel edits and network cuts | L |
| ASM-W40 | ASM-K06 | ASM-F12.U1, ASM-F12.U2 | Room operations, private notes, trial room, handover (ASM-P57, ASM-P58, ASM-P59, ASM-P60, ASM-S19) | ASM-W39, REC-F05 | ASM-F12.A2, ASM-F12.A4 | Traffic inspection and integration test | L |

## CRD — Epics

| Epic ID | Epic | Features | Release | Business outcome | Exit condition |
| --- | --- | --- | --- | --- | --- |
| CRD-K01 | Wallet and claim verification | CRD-F01, CRD-F04 | R1 | Strong proof exists from the first release | 20 pilot organizations have answered real requests; each no-reply path tried |
| CRD-K02 | Issue and check | CRD-F02, CRD-F03 | R2 | Certificates are believed because anyone can check them | Public page and signature tests pass; key rotation rehearsed |
| CRD-K03 | Identity with least data | CRD-F05 | R2 | High-trust roles and controlled exams have real people behind them | Provider approved; stored data inspected by the privacy lead |
| CRD-K04 | Correct and withdraw | CRD-F06 | R2 | Wrong proof disappears, wronged people are heard | One rehearsed revocation and one rehearsed dispute from start to end |
| CRD-K05 | Open standards | CRD-F07 | R4 | People can take proof with them | Export accepted by an independent checker |

## CRD — Tasks

| Task ID | Epic | Feature(s) and stories | Task and expected outcome | Depends on | Acceptance (IDs) | Verification | Size |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CRD-W01 | CRD-K01 | CRD-F01.U1 | Credential, status event and share data; wallet operations for uploads (CRD-P01, CRD-P02, CRD-P03, CRD-P04, CRD-P05) | PLT-F06 | CRD-F01.A3, CRD-F01.A5 | API tests | M |
| CRD-W02 | CRD-K01 | CRD-F01.U1, CRD-F01.U2 | Wallet, detail and upload screens; share links and stop (CRD-P06, CRD-P07, CRD-P08, CRD-S01, CRD-S02, CRD-S03) | CRD-W01 | CRD-F01.A1, CRD-F01.A2 | E2E and access tests | M |
| CRD-W03 | CRD-K02 | CRD-F02.U2 | Template data, editor, preview, publishing (CRD-P10, CRD-P11, CRD-P12, CRD-P13, CRD-S04) | ORG-F05 | CRD-F02.A1 | API and UI tests | M |
| CRD-W04 | CRD-K02 | CRD-F02.U2 | Issuer keys in the key service, signing, publication of keys and status list, rotation (CRD-P22, CRD-P23, CRD-P47) | CRD-W01 | CRD-F02.A4, CRD-F02.A5 | Security review; rotation rehearsal | L |
| CRD-W05 | CRD-K02 | CRD-F02.U1 | Issue by hand and in bulk, claim by email, register (CRD-P14, CRD-P15, CRD-P20, CRD-S05, CRD-S06); cancel, re-address and "This is not me" (CRD-P49, CRD-P50) | CRD-W03, CRD-W04 | CRD-F02.A3, CRD-F01.A4, CRD-F02.A6 | Integration test with a faulty CSV | L |
| CRD-W06 | CRD-K02 | CRD-F02.U1 | Issue from LRN-V03, ASM-V02, EVT-V03, EVT-V04, CAM-V02 and FRL-V03 as each release brings them; CRD-V01; pending state | CRD-W04 | CRD-F02.A2 | Integration test with repeated events | M |
| CRD-W07 | CRD-K02 | CRD-F01.U1, CRD-F02.U2 | Printed name confirmation and PDF with code in English and Hindi (CRD-P09) | CRD-W04 | CRD-F02.A4 | Visual check on paper and phone | M |
| CRD-W08 | CRD-K02 | CRD-F03.U1 | Public check page and operation, limits, misuse report (CRD-P21, CRD-P24, CRD-S07) | CRD-W04, TRS-F01 | CRD-F03.A1, CRD-F03.A2, CRD-F03.A3, CRD-F03.A4 | Security, accessibility and no-script tests | M |
| CRD-W09 | CRD-K03 | CRD-F05.U1 | Choose the provider: document types, manual route, data kept by the provider, contract terms, price; written decision | Counsel, privacy lead | CRD-F05.A1 | Decision approved by the owner | M |
| CRD-W10 | CRD-K03 | CRD-F05.U1 | Adapter with signed messages, field filter, repeat handling (CRD-P35, CRD-P36, CRD-P37) | CRD-W09, IDN-F07 | CRD-F05.A1, CRD-F05.A2, CRD-F05.A3 | Security tests with altered messages | M |
| CRD-W11 | CRD-K03 | CRD-F05.U1 | Identity screen, exceptions desk, expiry, withdrawal (CRD-P38, CRD-S11, CRD-S14) | CRD-W10 | CRD-F05.A4, CRD-F05.A5 | E2E test | M |
| CRD-W12 | CRD-K03 | CRD-F05.U1 | Give other domains a yes-or-no answer with date (ASM exams, sellers, mentors) through CRD-V03 | CRD-W10 | CRD-F05.A3 | Contract test with each consumer | S |
| CRD-W13 | CRD-K01 | CRD-F04.U1 | Request data, routes, consent, limits, timers and reminders (CRD-P25, CRD-P26, CRD-P27, CRD-P28) | PRO-F02, IDN-F07 | CRD-F04.A2, CRD-F04.A5 | Tests with a controlled clock | L |
| CRD-W14 | CRD-K01 | CRD-F04.U1, CRD-F04.U2 | Verification inbox and answer operations with list answering (CRD-P29, CRD-P30, CRD-S09) | CRD-W13, ORG-F05 | CRD-F04.A1, CRD-F04.A4, CRD-F04.A6, CRD-F04.A9, CRD-F04.A10 | Security test; time test: under 2 minutes | M |
| CRD-W15 | CRD-K01 | CRD-F04.U1 | CRD-V03, effects on the profile, mark removed after an edit, neutral view for others | CRD-W14, PRO-F02 | CRD-F04.A1, CRD-F04.A3 | Integration and access tests | M |
| CRD-W16 | CRD-K01 | CRD-F04.U2, CRD-F04.U3 | Answers by single-use link and the staff desk for contacts and documents (CRD-P31, CRD-P32, CRD-P33, CRD-P34, CRD-S10, CRD-S14) | CRD-W13 | CRD-F04.A5, CRD-F04.A7, CRD-F04.A8, CRD-F04.A11, CRD-F04.A12 | Security test of links; desk rehearsal | L |
| CRD-W17 | CRD-K01 | CRD-F04.U3 | Request screen with every outcome and next step (CRD-S08) | CRD-W13, CRD-W16 | CRD-F04.A2 | Wording test with 5 people whose request got no reply | M |
| CRD-W18 | CRD-K01 | CRD-F04.U1 | Verified claim from an offer accepted on the platform | CRD-W15, REC-F07 | CRD-F04.A1 | Integration test with REC-V04 | S |
| CRD-W19 | CRD-K04 | CRD-F06.U1 | Correct, suspend, reinstate and revoke with holder notice first, second person over 50, CRD-V02 and CRD-V04 (CRD-P16, CRD-P17, CRD-P18, CRD-P19); second-person approval (CRD-E10, CRD-P48) | CRD-W05, SKL-W12 | CRD-F06.A1, CRD-F06.A2, CRD-F06.A3, CRD-F06.A5 | Integration test across all surfaces | L |
| CRD-W20 | CRD-K04 | CRD-F06.U2 | Dispute operations, timers and screens for holder, issuer and staff (CRD-P39, CRD-P40, CRD-P41, CRD-P42, CRD-P43, CRD-P44, CRD-S12, CRD-S13) | CRD-W19, TRS-F02 | CRD-F06.A4 | E2E test with a silent issuer | L |
| CRD-W21 | CRD-K04 | CRD-F06.U2 | Notices to people who relied on a credential | CRD-W19, PLT-F01 | CRD-F06.A1 | Integration test; no stage changes | S |
| CRD-W22 | CRD-K05 | CRD-F07.U1 | Export in three Open Badges 3.0 forms with field preview (CRD-P45) | CRD-W04 | CRD-F07.A1 | Independent checker and the standard's test suite | M |
| CRD-W23 | CRD-K05 | CRD-F07.U2 | Import with four checks, proof of control, skill mapping, daily status check (CRD-P46, CRD-S03) | CRD-W22, PLT-F10 | CRD-F07.A2, CRD-F07.A3, CRD-F07.A4 | Security tests with forged files and internal addresses | L |
| CRD-W24 | CRD-K05 | CRD-F07.U2 | Register of known outside issuers with a staff approval step | CRD-W23, TRS-F07 | CRD-F07.A2 | Review of the first 20 entries | M |
