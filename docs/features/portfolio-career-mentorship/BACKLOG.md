# Backlog: projects, career development and mentorship

Work packages for PRJ, CAR and MNT. Releases follow the [catalogue](../../01-product/FEATURE_CATALOG.md) and the [roadmap](../../05-project-management/IMPLEMENTATION_ROADMAP.md). Acceptance IDs are in the [feature part](SPEC.md). Size: S up to 2 days, M up to 5, L up to 10 and split before starting. A task includes its own unit tests, logs, metrics and texts in English and Hindi.

## PRJ — Epics

| Epic ID | Epic | Features | Release | Business outcome | Exit condition |
| --- | --- | --- | --- | --- | --- |
| PRJ-K01 | Show work of any kind | PRJ-F01 | R1 | People without a repository can prove something too | 20 people from at least 6 kinds of work publish a project without help |
| PRJ-K02 | Confirmed contributions | PRJ-F04 | R1 | Employers read team work with a named person behind it | All criteria pass; confirm, refuse, dispute and withdraw rehearsed with real pairs |
| PRJ-K03 | Portfolios and sources | PRJ-F02, PRJ-F03 | R2 | Designers, writers and developers share one address | Themes pass the accessibility check; the outside test finds no way to reach private content or addresses |
| PRJ-K04 | Working together | PRJ-F05, PRJ-F06 | R3 | Team work and critique lead to better proof | 10 teams finish a project; 30 feedback requests answered |
| PRJ-K05 | Opportunities | PRJ-F07 | R4 | Beginners gain real experience without exploitation | Posting rules tested by trust staff with 50 sample posts |
| PRJ-K06 | Own domain | PRJ-F02 | R5 | A paid extra for people with a brand | Domain takeover test passed |

## PRJ — Tasks

| Task ID | Epic | Feature(s) and stories | Task and expected outcome | Depends on | Acceptance (IDs) | Verification | Size |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PRJ-W01 | PRJ-K01 | PRJ-F01.U1, PRJ-F01.U3 | Project and asset data with states, limits, confidentiality and AI-use rules (PRJ-E01, PRJ-E03) | PRO-F02 | PRJ-F01.A1, PRJ-F01.A3 | Unit tests of every state and publish condition | M |
| PRJ-W02 | PRJ-K01 | PRJ-F01.U1 | Operations for own projects, publishing, assets, deletion and restoring (PRJ-P01, PRJ-P02, PRJ-P03, PRJ-P04, PRJ-P05, PRJ-P06, PRJ-P07, PRJ-P08, PRJ-P09, PRJ-P10, PRJ-P55) | PRJ-W01, PLT-F06 | PRJ-F01.A3, PRJ-F01.A5, PRJ-F01.A8 | API, access and conflict tests | M |
| PRJ-W03 | PRJ-K01 | PRJ-F01.U1 | Project list and editor with prompts for the 9 kinds, autosave, publish checklist (PRJ-S01, PRJ-S02) | PRJ-W02 | PRJ-F01.A1, PRJ-F01.A7 | Task test with a nurse, a shop manager and a developer; keyboard and screen reader | L |
| PRJ-W04 | PRJ-K01 | PRJ-F01.U2 | Public project page with one shared filter for confidentiality and visibility (PRJ-S03, PRJ-P11) | PRJ-W02 | PRJ-F01.A2 | Security test compares page, API, search and share preview | M |
| PRJ-W05 | PRJ-K01 | PRJ-F01.U1 | PRJ-V01 and PRJ-V04, evidence E1, index changes, erasure | PRJ-W02, SKL-F03, PLT-F03 | PRJ-F01.A6 | Integration test with time measurement | M |
| PRJ-W06 | PRJ-K01 | PRJ-F01.U1 | Drafts from other domains, once for each source record; producers are switched on with their own release (LRN, FRL, EVT) | PRJ-W02 | PRJ-F01.A4 | Integration test with repeated events | S |
| PRJ-W07 | PRJ-K02 | PRJ-F04.U1 | Contribution data and transitions, text hash, mutual label, timers for reminder and return (PRJ-E02) | PRJ-W01 | PRJ-F04.A3, PRJ-F04.A4, PRJ-F04.A8 | Table test of every transition | M |
| PRJ-W08 | PRJ-K02 | PRJ-F04.U1, PRJ-F04.U2 | Operations for naming, answering, asking and deciding (PRJ-P26, PRJ-P27, PRJ-P28, PRJ-P29, PRJ-P30, PRJ-P31, PRJ-P32, PRJ-P34) with invitation by email | PRJ-W07, PLT-F01 | PRJ-F04.A2, PRJ-F04.A3, PRJ-F04.A5 | API, concurrency and security tests | M |
| PRJ-W09 | PRJ-K02 | PRJ-F04.U2 | Request screen and contribution parts of editor and page (PRJ-S07) | PRJ-W08, PRJ-W03, PRJ-W04 | PRJ-F04.A1, PRJ-F04.A2 | Test with 5 confirmers: can they say what confirming means? | M |
| PRJ-W10 | PRJ-K02 | PRJ-F04.U3 | Dispute, settlement and staff review (PRJ-P33, PRJ-P52), signal for unusual numbers of confirmations | PRJ-W08, TRS-F02 | PRJ-F04.A6 | Rehearsal with trust staff | M |
| PRJ-W11 | PRJ-K02 | PRJ-F04.U1 | PRJ-V02 and PRJ-V03, evidence E2 and its end, erased confirmer | PRJ-W08, SKL-F03 | PRJ-F04.A1, PRJ-F04.A4, PRJ-F04.A7 | Integration tests with swapped events | M |
| PRJ-W12 | PRJ-K03 | PRJ-F02.U1 | Portfolio and link data, unique page name, sections, contrast check, operations (PRJ-E05, PRJ-E09, PRJ-P12, PRJ-P13, PRJ-P14, PRJ-P15, PRJ-P16, PRJ-P17, PRJ-P49) | PRJ-W01, PRO-F06 | PRJ-F02.A3, PRJ-F02.A4, PRJ-F02.A7 | API and concurrency tests | M |
| PRJ-W13 | PRJ-K03 | PRJ-F02.U1 | Four themes, builder with preview and public page (PRJ-S04, PRJ-S05) | PRJ-W12 | PRJ-F02.A1, PRJ-F02.A6 | Accessibility check of each theme with edge colours | L |
| PRJ-W14 | PRJ-K03 | PRJ-F02.U2 | Private links with passcode, lock and withdrawal past caches (PRJ-P18, PRJ-P19, PRJ-P20, PRJ-P21) | PRJ-W12 | PRJ-F02.A2, PRJ-F02.A8 | Security test with guessing and stale caches | M |
| PRJ-W15 | PRJ-K03 | PRJ-F02.U1, PRJ-F02.U3 | View counting without people data (PRJ-P22) | PRJ-W13 | PRJ-F02.A5 | Unit test with a controlled clock; stored data inspected | S |
| PRJ-W16 | PRJ-K03 | PRJ-F03.U1 | Isolated fetcher and live-site check (PRJ-E04) | PRJ-W01 | PRJ-F03.A3, PRJ-F03.A5 | Security tests with private addresses and redirects | M |
| PRJ-W17 | PRJ-K03 | PRJ-F03.U1, PRJ-F03.U2 | Read-only connector to one repository host: consent, metadata, signals, end of access | PRJ-W16 | PRJ-F03.A1, PRJ-F03.A2, PRJ-F03.A4 | Integration tests with a recorded host; check that no code or message is stored | L |
| PRJ-W18 | PRJ-K03 | PRJ-F03.U1 | Source operations, screen and signals on the page (PRJ-P23, PRJ-P24, PRJ-P25, PRJ-S06) | PRJ-W16, PRJ-W17 | PRJ-F03.A1, PRJ-F03.A5 | E2E; 5 recruiters explain what a signal does not prove | M |
| PRJ-W19 | PRJ-K04 | PRJ-F05.U1, PRJ-F05.U2 | Milestones, access levels, team actions, drafted statements (PRJ-E06, PRJ-P35, PRJ-P36, PRJ-P37, PRJ-P50, PRJ-P54) | PRJ-W08 | PRJ-F05.A1, PRJ-F05.A2, PRJ-F05.A3, PRJ-F05.A5 | Integration and concurrency tests | M |
| PRJ-W20 | PRJ-K04 | PRJ-F05.U1 | Team workspace with board, list, reminders and group conversation (PRJ-S08) | PRJ-W19, MSG-F04 | PRJ-F05.A4 | Keyboard and phone test | M |
| PRJ-W21 | PRJ-K04 | PRJ-F06.U1, PRJ-F06.U2 | Feedback data, time-limited access and operations (PRJ-E07, PRJ-P38, PRJ-P39, PRJ-P40, PRJ-P41) | PRJ-W02 | PRJ-F06.A1, PRJ-F06.A3, PRJ-F06.A4 | Security test of the reviewer's reach | M |
| PRJ-W22 | PRJ-K04 | PRJ-F06.U1 | Feedback screen with three parts and plan link (PRJ-S09) | PRJ-W21, CAR-W10 | PRJ-F06.A2 | UI and E2E tests | M |
| PRJ-W23 | PRJ-K05 | PRJ-F07.U1, PRJ-F07.U2, PRJ-F07.U3 | Opportunity and interest data, who may post, seats, closing (PRJ-E08, PRJ-E10, PRJ-P42, PRJ-P43, PRJ-P44, PRJ-P45, PRJ-P46, PRJ-P47, PRJ-P48, PRJ-P51) | PRJ-W19, PLT-F04, ORG-F02 | PRJ-F07.A1, PRJ-F07.A2, PRJ-F07.A3, PRJ-F07.A4, PRJ-F07.A5 | API, concurrency and age tests | L |
| PRJ-W24 | PRJ-K05 | PRJ-F07.U1, PRJ-F07.U2, PRJ-F07.U3 | Opportunity screens (PRJ-S10, PRJ-S11, PRJ-S12) | PRJ-W23 | PRJ-F07.A1 | UI test: "Unpaid" is seen on every card | M |
| PRJ-W25 | PRJ-K06 | PRJ-F02.U1 | Own domain: DNS check, certificate, weekly check, end of service (PRJ-P53) | PRJ-W13, PAY-F04 | PRJ-F02.A1 | Test of takeover and of an ended plan | M |

## CAR — Epics

| Epic ID | Epic | Features | Release | Business outcome | Exit condition |
| --- | --- | --- | --- | --- | --- |
| CAR-K01 | A direction, or room to explore | CAR-F01 | R1 | Every recommendation has a stated reason | 10 undecided people start without choosing a role |
| CAR-K02 | From gap to next step | CAR-F02, CAR-F03, CAR-F05 | R2 | People act on real requirements | Gap table fully tested; 15 people come back after a break and keep their plan |
| CAR-K03 | Paths and assistant | CAR-F04, CAR-F08 | R3 | People see routes they did not know, with honest limits | Method reviewed by a statistician; assistant test set passed |
| CAR-K04 | Interviews, offers and what came after | CAR-F06, CAR-F07, CAR-F09 | R3 | Better preparation and decisions; the product learns from results | Privacy review passed; first group figures above the floor |

## CAR — Tasks

| Task ID | Epic | Feature(s) and stories | Task and expected outcome | Depends on | Acceptance (IDs) | Verification | Size |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAR-W01 | CAR-K01 | CAR-F01.U1, CAR-F01.U3 | Goal data with one active goal guaranteed, limits, age rule (CAR-E01) | SKL-F01 | CAR-F01.A2, CAR-F01.A3 | Concurrency test in the database | S |
| CAR-W02 | CAR-K01 | CAR-F01.U1 | Goal operations and CAR-V01 (CAR-P01, CAR-P02, CAR-P03, CAR-P04, CAR-P05) | CAR-W01 | CAR-F01.A3, CAR-F01.A5 | API and access tests; event holds no private text | M |
| CAR-W03 | CAR-K01 | CAR-F01.U1, CAR-F01.U2 | Goals and goal editor, onboarding step, three trials from reviewed content (CAR-S01, CAR-S02) | CAR-W02, PRO-F01 | CAR-F01.A1 | Task test with 10 people, half undecided | M |
| CAR-W04 | CAR-K01 | CAR-F01.U1 | Goals on a job post: frozen requirements and closing (JOB-V03) | CAR-W02, JOB-F01 | CAR-F01.A4 | Integration test | S |
| CAR-W05 | CAR-K02 | CAR-F02.U1, CAR-F02.U2 | Gap calculation as a pure rule set with one test for each row of the gap table (CAR-E04) | CAR-W01, SKL-F06, SKL-F03 | CAR-F02.A1, CAR-F02.A3, CAR-F02.A4 | Table-driven unit tests over all combinations | M |
| CAR-W06 | CAR-K02 | CAR-F02.U1 | Gap operations and new computation after evidence events (CAR-P06, CAR-P07) | CAR-W05 | CAR-F02.A5, CAR-F02.A6 | Integration and load tests | M |
| CAR-W07 | CAR-K02 | CAR-F02.U1 | Gap view with plain states and one action each (CAR-S03) | CAR-W06 | CAR-F02.A2 | UI text check; no percentage present | M |
| CAR-W08 | CAR-K02 | CAR-F03.U1 | Plan and item data, proposal rules, week load (CAR-E02, CAR-E03) | CAR-W05 | CAR-F03.A1, CAR-F03.A3 | Unit tests with 50 sample plans | L |
| CAR-W09 | CAR-K02 | CAR-F03.U1, CAR-F03.U3 | Plan operations, sharing, pause (CAR-P08, CAR-P09, CAR-P10, CAR-P11, CAR-P12, CAR-P13, CAR-P14, CAR-P15, CAR-P39, CAR-P40, CAR-P41) | CAR-W08 | CAR-F03.A3, CAR-F03.A6 | API, conflict and access tests | M |
| CAR-W10 | CAR-K02 | CAR-F03.U1, CAR-F03.U2 | Plan screen with board, list, calendar and proposal choices (CAR-S04) | CAR-W09, PLT-F11 | CAR-F03.A7 | Keyboard and phone test; test of the return after a break | L |
| CAR-W11 | CAR-K02 | CAR-F03.U2 | Consumers that complete items, reminders, CAR-V02 | CAR-W09, LRN-F06, PLT-F01 | CAR-F03.A2, CAR-F03.A4, CAR-F03.A5 | Integration tests with repeated events and a controlled clock | M |
| CAR-W12 | CAR-K02 | CAR-F05.U1, CAR-F05.U2 | Readiness rules for six dimensions, operation and screen (CAR-P16, CAR-S07) | CAR-W06, PRO-F05 | CAR-F05.A1, CAR-F05.A2, CAR-F05.A3, CAR-F05.A4, CAR-F05.A5 | Unit tests; contract check that no total exists; security test | M |
| CAR-W13 | CAR-K03 | CAR-F04.U1, CAR-F04.U2 | Path data, editorial paths with sources: draft, approval by a second editor who is not the author, retirement (CAR-E05, CAR-P43, CAR-P44, CAR-P45, CAR-P46, CAR-P47, CAR-S13) | SKL-F06, legal review of consent text | CAR-F04.A2, CAR-F04.A5, CAR-F04.A6 | Second editor checks each source; refused-case tests for author approval and missing permission | M |
| CAR-W14 | CAR-K03 | CAR-F04.U1 | Monthly computation with consent, floor, one-organization rule and spread | CAR-W13, PLT-F09 | CAR-F04.A1, CAR-F04.A3 | Compare with a hand count; disclosure test | L |
| CAR-W15 | CAR-K03 | CAR-F04.U1, CAR-F04.U2 | Path operations and screens, list first (CAR-P17, CAR-P18, CAR-S05, CAR-S06) | CAR-W13 | CAR-F04.A2, CAR-F04.A4 | UI, age and screen reader tests | M |
| CAR-W16 | CAR-K03 | CAR-F08.U1, CAR-F08.U2, CAR-F08.U3 | Assistant service: data choice, consent, limits, suggestion records, no acting tool (CAR-E10, CAR-P31, CAR-P32, CAR-P33, CAR-P34, CAR-P35) | PLT-F07, CAR-W09 | CAR-F08.A1, CAR-F08.A4, CAR-F08.A5, CAR-F08.A6, CAR-F08.A7 | Integration test with a stand-in provider | L |
| CAR-W17 | CAR-K03 | CAR-F08.U1 | Test set: 50 chance questions, injected instructions, wrong sources, advice limits; runs at each model change | CAR-W16 | CAR-F08.A2, CAR-F08.A3 | Two people rate the answers; result stored with the model version | M |
| CAR-W18 | CAR-K03 | CAR-F08.U1, CAR-F08.U2, CAR-F08.U3 | Assistant screen with sources, data used and stop (CAR-S11) | CAR-W16 | CAR-F08.A1, CAR-F08.A5 | E2E and accessibility tests | M |
| CAR-W19 | CAR-K04 | CAR-F06.U1 | Preparation data, checklist rules, operations and screen (CAR-E09, CAR-P19, CAR-P20, CAR-P21, CAR-P22, CAR-S08) | JOB-F03, ASM-F11 | CAR-F06.A1 | Unit tests for 1 hour, 20 hours and 10 days left | M |
| CAR-W20 | CAR-K04 | CAR-F06.U2 | Replaced publishing path (GAP-522). Show JOB-F08 published interview reviews on CAR-S08 and CAR-S09 (JOB-P32), show them only from 3, and open JOB-S09 to share; delivered in R4 with JOB-F08 | JOB-F08 | CAR-F06.A2, CAR-F06.A3, CAR-F06.A5, CAR-F06.A6 | Security test for author traces; integration test of the threshold | S |
| CAR-W21 | CAR-K04 | CAR-F07.U1, CAR-F07.U2 | Comparison data with field encryption, money rules, operations (CAR-E07, CAR-P27, CAR-P28, CAR-P29, CAR-P30) | REC-F07 | CAR-F07.A1, CAR-F07.A3, CAR-F07.A4 | Unit tests of money; security test; logs inspected | M |
| CAR-W22 | CAR-K04 | CAR-F07.U1 | Comparison screen for wide and small sizes (CAR-S10) | CAR-W21 | CAR-F07.A2 | Task test with 5 people and real-looking offers | M |
| CAR-W23 | CAR-K04 | CAR-F09.U1, CAR-F09.U2 | Check-in schedule, answers, turning off, CAR-V03, floor of 10 (CAR-E06, CAR-P36, CAR-P37, CAR-P38, CAR-S12) | CAR-W02, PLT-F01 | CAR-F09.A1, CAR-F09.A2, CAR-F09.A3, CAR-F09.A4 | Controlled clock; E2E of the turn-off link | M |

## MNT — Epics

| Epic ID | Epic | Features | Release | Business outcome | Exit condition |
| --- | --- | --- | --- | --- | --- |
| MNT-K01 | Mentors people can trust | MNT-F01, MNT-F02 | R3 | Supply with checked expertise and clear limits | 50 approved mentors in the first segment; review time within target |
| MNT-K02 | Booking and session | MNT-F03, MNT-F04 | R3 | Sessions take place, money follows the rules | Refund table tested in full; 50 pilot sessions without a double booking |
| MNT-K03 | Quality and protection | MNT-F07 | R3 | Problems are found and settled by people | Safeguarding and conduct cases rehearsed before the first public booking |
| MNT-K04 | Programmes | MNT-F05 | R4 | Institutions and employers run mentoring | One pilot programme; minors only after counsel and safeguarding lead sign |
| MNT-K05 | Groups | MNT-F06 | R4 | Lower price for mentees, better use of mentor time | 10 group sessions held |

## MNT — Tasks

| Task ID | Epic | Feature(s) and stories | Task and expected outcome | Depends on | Acceptance (IDs) | Verification | Size |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MNT-W01 | MNT-K01 | MNT-F01.U1, MNT-F01.U2 | Mentor and offering data, proof rule for topics, declarations, states (MNT-E01, MNT-E02) | CRD-F05, SKL-F03 | MNT-F01.A2, MNT-F01.A4 | Unit tests of submit and activate conditions | M |
| MNT-W02 | MNT-K01 | MNT-F01.U1 | Mentor and offering operations with net price view, pause and stop (MNT-P01, MNT-P02, MNT-P03, MNT-P04, MNT-P07, MNT-P08, MNT-P09) | MNT-W01, PAY-F06 | MNT-F01.A2, MNT-F01.A4, MNT-F01.A5 | API and integration tests | M |
| MNT-W03 | MNT-K01 | MNT-F01.U1, MNT-F01.U2 | Application, offerings and availability screens (MNT-S01, MNT-S02) | MNT-W02, PLT-F11 | MNT-F01.A1 | Task test with 5 mentors from different fields | M |
| MNT-W04 | MNT-K01 | MNT-F01.U3 | Staff queue, decisions, renewal, MNT-V04 (MNT-P05, MNT-P06, MNT-P52, MNT-S17) and a written review guide | MNT-W02, TRS-F02 | MNT-F01.A1, MNT-F01.A3 | Security test of own case; two reviewers judge 20 samples alike | M |
| MNT-W05 | MNT-K01 | MNT-F02.U1, MNT-F02.U2 | Mentor search with reasons, filters, block and age rules (MNT-P10, MNT-P11) | MNT-W04, PLT-F03 | MNT-F02.A2, MNT-F02.A3, MNT-F02.A4 | Security and load tests | M |
| MNT-W06 | MNT-K01 | MNT-F02.U1, MNT-F02.U2 | Mentor list and mentor page (MNT-S03, MNT-S04) | MNT-W05 | MNT-F02.A1 | E2E; reasons checked against data | M |
| MNT-W07 | MNT-K02 | MNT-F03.U1 | Booking data, holds, no overlap in the database, limits, conflict rule (MNT-E03, MNT-P12, MNT-P13, MNT-P14, MNT-P15, MNT-P16, MNT-P17) | MNT-W02, PLT-F11 | MNT-F03.A2, MNT-F03.A6, MNT-F03.A8 | Concurrency test with 100 requests for one slot | L |
| MNT-W08 | MNT-K02 | MNT-F03.U1 | Payment: order, PAY-V01, late payment, MNT-V01 | MNT-W07, PAY-F02 | MNT-F03.A1, MNT-F03.A5 | Integration tests with late, repeated and failed payment | M |
| MNT-W09 | MNT-K02 | MNT-F03.U2 | Moving, cancelling, refund rule as one table, MNT-V03 (MNT-P18, MNT-P19, MNT-P20, MNT-P21) | MNT-W08 | MNT-F03.A3, MNT-F03.A4, MNT-F03.A9 | Table test at each limit, also at a clock change | M |
| MNT-W10 | MNT-K02 | MNT-F03.U1, MNT-F03.U2, MNT-F03.U3 | Booking screens with two time zones (MNT-S05, MNT-S06, MNT-S07) | MNT-W07, MNT-W09 | MNT-F03.A1, MNT-F03.A7, MNT-F03.A10 | Screen reader and phone tests; users in two zones | L |
| MNT-W11 | MNT-K02 | MNT-F04.U1 | Session data, room rights, attendance, no-show, MNT-V02 (MNT-E04, MNT-P22, MNT-P23, MNT-P24, MNT-P59) | MNT-W08, PLT-F11 | MNT-F04.A1, MNT-F04.A2, MNT-F04.A6, MNT-F04.A8 | Integration tests with recorded attendance events | M |
| MNT-W12 | MNT-K02 | MNT-F04.U1 | Notes, actions, history, export, link to the plan (MNT-E05, MNT-P25, MNT-P26, MNT-P27, MNT-P28, MNT-P54, MNT-S09) | MNT-W11, CAR-W09 | MNT-F04.A3, MNT-F04.A5 | Security test over all note routes | M |
| MNT-W13 | MNT-K02 | MNT-F04.U1 | Session room screen with device test, late and technical fault paths (MNT-S08) | MNT-W11 | MNT-F04.A1 | Test on weak connections and phones | M |
| MNT-W14 | MNT-K02 | MNT-F04.U2 | Problem report, settlement, staff decision with due time and appeal, pause of the release (MNT-P29, MNT-S17) | MNT-W11, PAY-F06 | MNT-F04.A4, MNT-F04.A7 | Integration test with PAY at 70 and 73 hours | M |
| MNT-W15 | MNT-K03 | MNT-F07.U2 | Reviews, reply, average from 10, screen (MNT-E08, MNT-P47, MNT-P48, MNT-P49, MNT-S11) | MNT-W11 | MNT-F07.A1, MNT-F07.A2 | API and unit tests | M |
| MNT-W16 | MNT-K03 | MNT-F07.U1 | Quality signals, limits that end after 72 hours, except the block on sessions with minors, with alerts at 24 and 48 hours, mentor home (MNT-P50, MNT-S10) | MNT-W11, MNT-W04 | MNT-F07.A5 | Controlled clock; alert received by the lead | M |
| MNT-W17 | MNT-K03 | MNT-F07.U1, MNT-F07.U3 | Conduct and safeguarding reports, immediate stop, reporter protection (MNT-P51), staff guide and rehearsal | MNT-W16, TRS-F02, safeguarding lead named | MNT-F07.A3, MNT-F07.A4, MNT-F07.A6 | Rehearsal with time measurement; security test of notices | L |
| MNT-W18 | MNT-K04 | MNT-F05.U1 | Programme, participant and match data, operations and states (MNT-E06, MNT-E07, MNT-E09, MNT-P30, MNT-P31, MNT-P32, MNT-P33, MNT-P34, MNT-P35) | MNT-W07, ORG-F03 | MNT-F05.A2 | API and access tests | L |
| MNT-W19 | MNT-K04 | MNT-F05.U1 | Matching with reasons and capacity, approval, answers (MNT-P36, MNT-P37, MNT-P38, MNT-P39) | MNT-W18 | MNT-F05.A1, MNT-F05.A2 | Comparison with a hand-made pairing of 60 people; no excluded attribute is read | L |
| MNT-W20 | MNT-K04 | MNT-F05.U1, MNT-F05.U2 | Programme, matching and participant screens, group report (MNT-S12, MNT-S13, MNT-S14, MNT-P40) | MNT-W19 | MNT-F05.A4 | Task test with 3 organizers | L |
| MNT-W21 | MNT-K04 | MNT-F05.U3 | Minors: consent, mentor check, supervisor access, platform room only (MNT-P53) | MNT-W18, MNT-W17, MNT-W24, IDN-F09, counsel | MNT-F05.A3 | Security test of each missing condition; the setting stays off until signed | L |
| MNT-W22 | MNT-K05 | MNT-F06.U1, MNT-F06.U2 | Seats, waiting list, minimum, series, questions (MNT-P41, MNT-P42, MNT-P43, MNT-P44, MNT-P45, MNT-P46) | MNT-W09 | MNT-F06.A1, MNT-F06.A2, MNT-F06.A3 | Concurrency test and controlled clock | L |
| MNT-W23 | MNT-K05 | MNT-F06.U1, MNT-F06.U2 | Group session screens and editor (MNT-S15, MNT-S16) | MNT-W22 | MNT-F06.A1, MNT-F06.A3 | E2E with 10 attendees | M |
| MNT-W24 | MNT-K04 | MNT-F05.U3 | Staff record of the further safeguarding check, with panel on MNT-S17 (MNT-P55) | MNT-W04, MNT-W17 | MNT-F05.A5 | Security test: mentor and non-safeguarding staff refused | S |
| MNT-W25 | MNT-K02 | MNT-F03.U1 | Items shared with the mentor of one booking: share, revoke, read, panel (MNT-E10, MNT-P56, MNT-P57, MNT-P58, MNT-S07) | MNT-W07, MNT-W10 | MNT-F03.A11, MNT-F03.A13 | Security test of other person, revoked and expired | S |
