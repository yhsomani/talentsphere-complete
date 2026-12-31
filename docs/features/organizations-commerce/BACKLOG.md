# Backlog: organizations and commerce

Epics and tasks for ORG and PAY. Behaviour, data, API and screens are specified in the [features](SPEC.md), [data](DATA.md), [API](API.md) and [screens](SCREENS.md).

Every task includes tests at the level shown, audit entries where the API part names one, text in English and Hindi, and accessibility checks for screens. An L task is split before it starts. "Verification" says how a person who did not write it can confirm the result.

## ORG epics

| Epic ID | Epic | Features | Release | Business outcome | Exit condition |
| --- | --- | --- | --- | --- | --- |
| ORG-K01 | Safe tenant | ORG-F01, ORG-F02 | R0 | A team can start and access is always owned and removable | All criteria pass; isolation suite finds no cross-organization read |
| ORG-K02 | Trusted organization | ORG-F04, ORG-F05, ORG-F06 | R1 | Candidates meet only organizations that were checked | 20 pilot organizations verified by the written method; lapse and re-check rehearsed |
| ORG-K03 | Institution records | ORG-F07 | R3 | Placement rests on correct records | One institution imports a real batch, corrects it and rolls a test import back |
| ORG-K04 | Structure for large organizations | ORG-F03 | R4 | Campuses, departments and clients work apart in one contract | Scope suite passes for lists, search, exports and events |
| ORG-K05 | Learning at work | ORG-F08 | R4 | Employers train people and prove it without watching them | Privacy review signed; no response holds a field outside ORG-B18 |
| ORG-K06 | Workforce and mobility | ORG-F09, ORG-F10 | R4 | People move inside instead of leaving | Confidentiality tests pass with a manager, an owner and an administrator account |
| ORG-K07 | Organization insight | ORG-F11 | R4 | Leaders see outcomes, not individuals | Attempt by a second analyst to work out a small group fails |

## ORG tasks

| Task ID | Epic | Feature(s) and stories | Task and expected outcome | Depends on | Acceptance (IDs) | Verification | Size |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ORG-W01 | ORG-K01 | ORG-F01.U1 | Store ORG-E01, the root unit of ORG-E02 and ORG-E03; tenant rule on every table; one creation transaction with default policies | IDN-F06, TRS-F06 | ORG-F01.A2 | Integration test that fails each step in turn | M |
| ORG-W02 | ORG-K01 | ORG-F01.U1 | Operations ORG-P01 to create with matches and handle, ORG-P02, ORG-P03, ORG-P04 | ORG-W01 | ORG-F01.A3, ORG-F01.A4 | API tests with parallel and repeated requests | M |
| ORG-W03 | ORG-K01 | ORG-F01.U2 | Closing with blocker check through each domain's interface, second owner, waiting period, cancel (ORG-P05, ORG-P06), ORG-V02 | ORG-W02 | ORG-F01.A5, ORG-F01.A6, ORG-F01.A7, ORG-F01.A8 | Moved clock; one blocker of each kind | M |
| ORG-W04 | ORG-K01 | ORG-F01.U1, ORG-F01.U2 | Screens ORG-S01 and ORG-S02 | ORG-W02, ORG-W03 | ORG-F01.A1 | 5 people create an organization in under 3 minutes | M |
| ORG-W05 | ORG-K01 | ORG-F02.U1, ORG-F02.U2 | Invitations: ORG-E04, hashed one-time secret, ORG-P12 to send and ORG-P13, ORG-P14, ORG-P15, ORG-P16, ORG-P17, ORG-P18; requests to join with accept and decline | ORG-W01, PLT-F01 | ORG-F02.A1, ORG-F02.A4, ORG-F02.A6, ORG-F02.A7 | Secret absent from logs and addresses; expired, used and forwarded links | L |
| ORG-W06 | ORG-K01 | ORG-F02.U1, ORG-F02.U3, ORG-F02.U4 | Member changes with last-owner lock and grant ceiling: ORG-P07, ORG-P08, ORG-P09, ORG-P10, ORG-P11, ORG-P19 | ORG-W01, IDN-F06 | ORG-F02.A2, ORG-F02.A3 | Two owners demote each other 1,000 times in parallel; one owner remains each time | L |
| ORG-W07 | ORG-K01 | ORG-F02.U1 | ORG-V03 to IDN, PLT, MSG and REC; access ends in open sessions; end-date job; orphan rule ORG-B03 | ORG-W06 | ORG-F02.A5, ORG-F02.A8 | Timer from removal to refused request under 60 seconds | M |
| ORG-W08 | ORG-K01 | ORG-F02.U1, ORG-F02.U2, ORG-F02.U3, ORG-F02.U4 | Screens ORG-S03, ORG-S04, ORG-S05 with handover | ORG-W05, ORG-W06 | ORG-F02.A1, ORG-F02.A6 | E2E with three accounts; keyboard pass | M |
| ORG-W09 | ORG-K02 | ORG-F04.U1, ORG-F04.U2 | Policy store ORG-E05 with versions, strictest-value rule and one read interface; ORG-P24, ORG-P25 | ORG-W01, TRS-F07 | ORG-F04.A1, ORG-F04.A4 | Unit tests over a table of platform, organization and unit values | M |
| ORG-W10 | ORG-K02 | ORG-F04.U1 | Domain proof by DNS and mailbox, weekly check, loss rule; ORG-P26, ORG-P27 | ORG-W02 | ORG-F04.A3 | Test domain with record removed for 3 days | M |
| ORG-W11 | ORG-K02 | ORG-F04.U1, ORG-F04.U2 | Screen ORG-S07; enforcement of the second-factor policy with 7 days | ORG-W09, ORG-W10 | ORG-F04.A2, ORG-F04.A5 | E2E with moved clock | M |
| ORG-W12 | ORG-K02 | ORG-F05.U1 | Verification request ORG-E06, evidence lists by country and type, file handling, ORG-P28, ORG-P29, ORG-P30 and screen ORG-S08; appeal stored in TRS-E04 | ORG-W10, PLT-F06, TRS-F03 | ORG-F05.A2 | Evidence files cannot be opened without a case | L |
| ORG-W13 | ORG-K02 | ORG-F05.U2 | Staff work list and decision ORG-P31, ORG-P32, screen ORG-S09; tie check, second reviewer | ORG-W12, TRS-F06 | ORG-F05.A1, ORG-F05.A5, ORG-F05.A6, ORG-F05.A7, ORG-F05.A8 | Two reviewers decide 10 prepared cases alike | L |
| ORG-W14 | ORG-K02 | ORG-F05.U1, ORG-F05.U3 | Expiry, reminders, grace, lapse, re-check on changed facts; ORG-V01, ORG-V02 to JOB, REC, CRD, LRN and PAY | ORG-W13 | ORG-F05.A3, ORG-F05.A4 | Moved clock over 25 months with candidates in progress | M |
| ORG-W15 | ORG-K02 | ORG-F06.U1, ORG-F06.U2 | Page ORG-E07, ORG-P33, ORG-P34, ORG-P35, indexing rule, people list with consent | ORG-W14, PLT-F03 | ORG-F06.A2, ORG-F06.A3 | Fetch as an outside robot; staff list after departure | M |
| ORG-W16 | ORG-K02 | ORG-F06.U1, ORG-F06.U2 | Screens ORG-S10 and ORG-S11 | ORG-W15 | ORG-F06.A1, ORG-F06.A4 | Accessibility pass; page speed on a slow phone profile | M |
| ORG-W17 | ORG-K03 | ORG-F07.U1, ORG-F07.U2 | Programmes, batches, faculty scope, student records: ORG-E08, ORG-E09, ORG-E10; ORG-P36, ORG-P37, ORG-P38, ORG-P39, ORG-P40, ORG-P41, ORG-P42, ORG-P43, ORG-P44 | ORG-W06 | ORG-F07.A5 | Scope tests with faculty of two batches | L |
| ORG-W18 | ORG-K03 | ORG-F07.U1 | Import check: file reading, mapping, row classes, matching without guessing; ORG-E14, ORG-P46, ORG-P47, ORG-P48 | ORG-W17, PLT-F06 | ORG-F07.A2, ORG-F07.A7 | 30 prepared faulty files; 5,000 rows within 60 seconds | L |
| ORG-W19 | ORG-K03 | ORG-F07.U1 | Import commit as one unit and rollback: ORG-P49, ORG-P50 | ORG-W18 | ORG-F07.A1, ORG-F07.A3, ORG-F07.A4 | Process stopped in the middle of a commit; edited rows before rollback | L |
| ORG-W20 | ORG-K03 | ORG-F07.U3, ORG-F07.U4 | Linking, disputes, status change, end of access, ORG-V05; ORG-P45, ORG-P51, ORG-P52 | ORG-W17 | ORG-F07.A6 | E2E of a graduation with CAM and LRN test doubles | L |
| ORG-W21 | ORG-K03 | ORG-F07.U1, ORG-F07.U2, ORG-F07.U3 | Screens ORG-S12, ORG-S13, ORG-S14, ORG-S15 | ORG-W19, ORG-W20 | ORG-F07.A1, ORG-F07.A2 | An institution employee imports own data unaided | L |
| ORG-W22 | ORG-K04 | ORG-F03.U1, ORG-F03.U2 | Unit tree with lock, move preview, archive blockers, client boundary; ORG-P20, ORG-P21, ORG-P22, ORG-P23 | ORG-W07 | ORG-F03.A2, ORG-F03.A3, ORG-F03.A4 | Parallel moves; access compared before and after | L |
| ORG-W23 | ORG-K04 | ORG-F03.U1 | Unit filter in every list, search and export; ORG-V03 for each person whose access changes | ORG-W22, PLT-F03 | ORG-F03.A1 | Scope suite over all operations with a unit | L |
| ORG-W24 | ORG-K04 | ORG-F03.U1, ORG-F03.U2 | Screen ORG-S06 and unit switch | ORG-W22 | ORG-F03.A1, ORG-F03.A4 | Tree used with keyboard and screen reader | M |
| ORG-W25 | ORG-K05 | ORG-F08.U1 | Assignments ORG-E11 with seat reservation, partial seats, standing rule; ORG-P53, ORG-P54, ORG-P55; ORG-V04 | ORG-W23, PAY-W22 | ORG-F08.A1, ORG-F08.A7 | 100 people on 90 seats; two leads at once | L |
| ORG-W26 | ORG-K05 | ORG-F08.U2, ORG-F08.U3 | Handle LRN-V02 and LRN-V03, private reminder from LRN-V05, end on departure, report ORG-P56, own view ORG-P57 | ORG-W25, LRN-F07 | ORG-F08.A3, ORG-F08.A4, ORG-F08.A5 | Repeated and late events; field list compared with ORG-B18 | L |
| ORG-W27 | ORG-K05 | ORG-F08.U1, ORG-F08.U2, ORG-F08.U3 | Screens ORG-S16, ORG-S17, ORG-S18 | ORG-W26 | ORG-F08.A2, ORG-F08.A6 | 5 employees say correctly what the employer sees | M |
| ORG-W28 | ORG-K06 | ORG-F09.U1, ORG-F09.U2 | ORG-E12 from sync, import and REC-V04; sharing with consent; removal on withdrawal and SKL-V02; ORG-P58, ORG-P59, ORG-P60 | ORG-W23, IDN-F07, SKL-F03 | ORG-F09.A1, ORG-F09.A2, ORG-F09.A4 | Employer responses for refused, withdrawn and silent people are byte-equal except names | L |
| ORG-W29 | ORG-K06 | ORG-F09.U1, ORG-F09.U2 | Screens ORG-S19 and ORG-S20, coverage with floor | ORG-W28 | ORG-F09.A3 | Unit of 7 and of 10; preview equals the employer's view | M |
| ORG-W30 | ORG-K06 | ORG-F10.U1, ORG-F10.U2 | Opportunities and interests ORG-E13, ORG-E15, reviewer-only access, release by the person, head start through INT-46; ORG-P61, ORG-P62, ORG-P63, ORG-P64, ORG-P65, ORG-P66, ORG-P67 | ORG-W28, JOB-F01 | ORG-F10.A1, ORG-F10.A2, ORG-F10.A3 | Search every response, log and message for a planted interest | L |
| ORG-W31 | ORG-K06 | ORG-F10.U3 | Succession ORG-E16 with own access list, ORG-P68, ORG-P69 | ORG-W28 | ORG-F10.A4 | Owner account cannot find the plan | M |
| ORG-W32 | ORG-K06 | ORG-F10.U1, ORG-F10.U2, ORG-F10.U3 | Screens ORG-S21 and ORG-S22 with neutral notifications | ORG-W30, ORG-W31 | ORG-F10.A1, ORG-F10.A2 | Notification seen on a locked phone reveals nothing | M |
| ORG-W33 | ORG-K07 | ORG-F11.U1, ORG-F11.U2 | Metric queries with floor and complementary suppression, ORG-P70, ORG-P71, monthly report | PLT-F09, ORG-W23 | ORG-F11.A1, ORG-F11.A2, ORG-F11.A3 | Property test: no small cell can be computed from any shown table | L |
| ORG-W34 | ORG-K07 | ORG-F11.U1, ORG-F11.U2 | Screen ORG-S23 | ORG-W33 | ORG-F11.A4 | Screen reader pass on chart and table | M |
| ORG-W35 | ORG-K02 | ORG-F06.U2 | Page listing choice per organization (ORG-P72) | ORG-W15 | ORG-F06.A5 | New member is not listed | S |
| ORG-W36 | ORG-K03 | ORG-F07.U1 | Void a never-claimed record and erase its data (ORG-P73) | ORG-W17, ORG-W19 | ORG-F07.A8, ORG-F07.A9 | Search stored rows for the erased details | S |
| ORG-W37 | ORG-K06 | ORG-F10.U1, ORG-F10.U2 | Withdraw an accepted move before its start date (ORG-P66, ORG-P67) | ORG-W30 | ORG-F10.A5, ORG-F10.A6 | Moved clock around the start date | S |

## PAY epics

| Epic ID | Epic | Features | Release | Business outcome | Exit condition |
| --- | --- | --- | --- | --- | --- |
| PAY-K01 | Books first | PAY-F10 | R2 | Every amount can be explained from the first sale | A practice month is closed by two people without an open difference |
| PAY-K02 | Sell once, clearly | PAY-F01, PAY-F02, PAY-F03 | R2 | People buy without surprise | Partner's test programme passed; unfair-pattern check signed |
| PAY-K03 | Plans and limits | PAY-F04 | R2 | Steady income that customers can leave easily | All 7 criteria pass; cancel takes at most two steps |
| PAY-K04 | Return money fairly | PAY-F08 | R2 | Buyers trust the shop | Rehearsal of 10,000 ticket refunds and one bank dispute |
| PAY-K05 | Correct documents | PAY-F09 | R2 | Buyers and sellers can file their taxes | Tax adviser approves sample documents and rules in writing |
| PAY-K06 | Pay sellers | PAY-F06 | R2 | People earn on the platform | Two weekly runs with real small amounts match the partner |
| PAY-K07 | Sell to organizations | PAY-F05 | R4 | Large customers can buy their way | One customer completes order, invoice, transfer and seat change |
| PAY-K08 | Protected payment | PAY-F07 | R5 | Work starts with the money secured | Counsel confirms the partner's arrangement; dispute rehearsal passes |

## PAY tasks

| Task ID | Epic | Feature(s) and stories | Task and expected outcome | Depends on | Acceptance (IDs) | Verification | Size |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PAY-W01 | PAY-K01 | PAY-F10.U1, PAY-F10.U3 | Ledger PAY-E11 with posting rules for every line of the posting table, balance check in application and database, no update or delete, unique event; PAY-E20 periods | TRS-F06 | PAY-F10.A1 | All posting examples reproduced to the cent; direct SQL update refused | L |
| PAY-W02 | PAY-K01 | PAY-F10.U1 | Partner adapter and PAY-P72: signature, store, answer, apply once, late and early facts; PAY-E21 | PAY-W01, partner contract | PAY-F10.A2, PAY-F10.A3, PAY-F02.A3, PAY-F02.A4 | All orders of 4 messages, each repeated, end in the same state | L |
| PAY-W03 | PAY-K01 | PAY-F10.U1 | Daily run PAY-E17 over ledger, settlement and bank file; exceptions; PAY-P67, PAY-P68 | PAY-W02 | PAY-F10.A4 | Planted differences of each kind are found | L |
| PAY-W04 | PAY-K01 | PAY-F10.U2, PAY-F10.U3 | Reversal with second person, checks and closing, exports: PAY-P65, PAY-P66, PAY-P69, PAY-P70, PAY-P71 | PAY-W03 | PAY-F10.A5, PAY-F10.A6 | Finance closes a practice month | L |
| PAY-W05 | PAY-K01 | PAY-F10.U1, PAY-F10.U2, PAY-F10.U3 | Screen PAY-S18 with chain view | PAY-W04 | PAY-F10.A4, PAY-F10.A6 | Auditor follows one payment from bank to order | M |
| PAY-W06 | PAY-K02 | PAY-F01.U1, PAY-F01.U2 | Catalogue PAY-E01, PAY-E02, overlap rule, never-sold keys, approval; PAY-P02, PAY-P03, PAY-P04, PAY-P05, PAY-P06, PAY-P07 | TRS-F07 | PAY-F01.A1, PAY-F01.A2, PAY-F01.A3, PAY-F01.A4, PAY-F01.A5 | Price asked for 20 dates against a hand-made table | L |
| PAY-W07 | PAY-K02 | PAY-F01.U1, PAY-F01.U2, PAY-F01.U3 | Screens PAY-S14 and PAY-S01; PAY-P01 | PAY-W06 | PAY-F01.A1, PAY-F01.A2 | Pricing page and checkout show equal amounts for each plan | M |
| PAY-W08 | PAY-K02 | PAY-F02.U1 | Orders PAY-E04, PAY-E05 with full sale copy, price hold, tax call, order interface for LRN, MNT, EVT, JOB; PAY-P08, PAY-P09, PAY-P11, PAY-P12 | PAY-W06, PAY-W18 | PAY-F02.A6 | Totals compared with 50 hand-computed baskets | L |
| PAY-W09 | PAY-K02 | PAY-F02.U1, PAY-F02.U2 | Payment attempts PAY-E06, PAY-P10, one-transaction result, checks after silence, late and double payment; PAY-V01 | PAY-W02, PAY-W08 | PAY-F02.A1, PAY-F02.A2, PAY-F02.A5 | Partner test mode with connection cut at each step | L |
| PAY-W10 | PAY-K02 | PAY-F02.U1, PAY-F02.U2, PAY-F02.U3 | Screens PAY-S02, PAY-S03, PAY-S04; script list and strict content policy on checkout | PAY-W09 | PAY-F02.A7 | Keyboard and two screen readers; check against the unfair-pattern list | L |
| PAY-W11 | PAY-K02 | PAY-F03.U1, PAY-F03.U3 | Coupons PAY-E03: stacking, reserve and release, limits under load; PAY-P13, PAY-P14, PAY-P15, PAY-P16, PAY-P17 | PAY-W08 | PAY-F03.A1, PAY-F03.A2, PAY-F03.A3, PAY-F03.A4 | 20 parallel buyers for one use | M |
| PAY-W12 | PAY-K02 | PAY-F03.U2 | Grants with funding order, eligibility, sponsor report and platform codes; PAY-P18, PAY-P19, PAY-P20 | PAY-W11 | PAY-F03.A1 | Sponsor sees numbers and only agreed names | M |
| PAY-W13 | PAY-K02 | PAY-F03.U1, PAY-F03.U2, PAY-F03.U3 | Screens PAY-S12 and PAY-S15 | PAY-W12 | PAY-F03.A2, PAY-F03.A4 | Example calculation equals the real sale | M |
| PAY-W14 | PAY-K03 | PAY-F04.U4 | Entitlement service PAY-E08: check, use, return; PAY-V03; PAY-P28; replaces the R1 configured limits | PAY-W06 | PAY-F04.A2 | Load test of 20 ms target; two users of the last unit | L |
| PAY-W15 | PAY-K03 | PAY-F04.U1, PAY-F04.U4 | Subscriptions PAY-E07: trial, start, upgrade by day, downgrade, keep-choice; PAY-P21, PAY-P22, PAY-P23, PAY-P24 | PAY-W09, PAY-W14 | PAY-F04.A1, PAY-F04.A3, PAY-F04.A5 | Moved clock over months of 28 to 31 days | L |
| PAY-W16 | PAY-K03 | PAY-F04.U2, PAY-F04.U3 | Renewal notices, bank approvals, request instead of debit, retries, cancel, resume; PAY-P25, PAY-P26, PAY-P27 | PAY-W15, PLT-F01 | PAY-F04.A6, PAY-F04.A7 | Each partner answer for a refused debit; notice blocked on purpose | L |
| PAY-W17 | PAY-K03 | PAY-F04.U1, PAY-F04.U2, PAY-F04.U3 | Screen PAY-S06 | PAY-W16 | PAY-F04.A4 | Count of steps for start and cancel; 5 people cancel in a minute | M |
| PAY-W18 | PAY-K05 | PAY-F09.U3 | Dated tax and withholding rules with second person and adviser note; calculation; PAY-E18; PAY-P62, PAY-P63 | Tax adviser's written rules | PAY-F09.A2, PAY-F09.A4 | Adviser's example set computed without a difference | L |
| PAY-W19 | PAY-K05 | PAY-F09.U1, PAY-F09.U2 | Documents PAY-E15: numbers without a gap, credit notes, commission invoices, registers; PAY-P60, PAY-P61, PAY-P64 | PAY-W09, PAY-W18 | PAY-F09.A1, PAY-F09.A3, PAY-F09.A5, PAY-F09.A6, PAY-F09.A7 | 200 parallel orders; tagged PDF check | L |
| PAY-W20 | PAY-K05 | PAY-F09.U1, PAY-F09.U3 | Screens PAY-S09 and PAY-S19 | PAY-W19 | PAY-F09.A4 | Finance loads a rule change and tests it | M |
| PAY-W21 | PAY-K07 | PAY-F05.U1, PAY-F05.U2 | Billing account PAY-E19: approval, on account, credit terms, quotes, purchase orders, transfer matching, reminders and stop rule; PAY-P29, PAY-P30, PAY-P34, PAY-P35, PAY-P36 | PAY-W15, PAY-W19 | PAY-F05.A2, PAY-F05.A3, PAY-F05.A5, PAY-F05.A6 | Moved clock through day 60 with an interview running | L |
| PAY-W22 | PAY-K07 | PAY-F05.U1, PAY-F05.U3 | Seats as entitlements: give, move, free on ORG-V03; PAY-P31, PAY-P32, PAY-P33 | PAY-W14, ORG-W07 | PAY-F05.A1 | 3 people for the last seat, 1,000 rounds | M |
| PAY-W23 | PAY-K07 | PAY-F05.U1, PAY-F05.U2, PAY-F05.U3 | Screens PAY-S07 and PAY-S08 | PAY-W21, PAY-W22 | PAY-F05.A2, PAY-F05.A4 | A customer's finance employee completes an order alone | M |
| PAY-W24 | PAY-K06 | PAY-F06.U1 | Seller account PAY-E09 with partner checks, CRD-V03, tax details and sale gate; PAY-P37, PAY-P38, PAY-P39, PAY-P43, PAY-P44 | PAY-W02, CRD-F05 | PAY-F06.A6 | Each partner answer shown in plain words | L |
| PAY-W25 | PAY-K06 | PAY-F06.U1 | Commission rules PAY-E10, copy at sale, earnings, hold, negative balance; PAY-P40, PAY-P41, PAY-P45, PAY-P46 | PAY-W09, PAY-W24 | PAY-F06.A1, PAY-F06.A3 | Rate change between sale, refund and payout | L |
| PAY-W26 | PAY-K06 | PAY-F06.U1, PAY-F06.U2, PAY-F06.U3 | Weekly payouts PAY-E12, failures and returns, holds, 72-hour rule, PAY-V04; PAY-P42, PAY-P47, PAY-P48, PAY-P49 | PAY-W25 | PAY-F06.A2, PAY-F06.A4, PAY-F06.A5, PAY-F06.A7 | Run started twice; bank return in partner test mode | L |
| PAY-W27 | PAY-K06 | PAY-F06.U1, PAY-F06.U2, PAY-F06.U3 | Screens PAY-S10, PAY-S11, PAY-S17 | PAY-W26 | PAY-F06.A2 | 5 sellers explain one line of their earnings correctly | L |
| PAY-W28 | PAY-K04 | PAY-F08.U1, PAY-F08.U3 | Refunds PAY-E13: rules with facts from LRN, MNT and EVT, amount guard, reversal in proportion, PAY-V02; PAY-P53, PAY-P54, PAY-P55, PAY-P56 | PAY-W09, PAY-W25 | PAY-F08.A1, PAY-F08.A2, PAY-F08.A3, PAY-F08.A6, PAY-F08.A7 | Each default rule at, below and above its limit | L |
| PAY-W29 | PAY-K04 | PAY-F08.U2 | Bank disputes PAY-E14: freeze, evidence, deadline, result; PAY-P57, PAY-P58, PAY-P59 | PAY-W28 | PAY-F08.A4, PAY-F08.A5 | Partner test disputes won and lost, before and after payout | L |
| PAY-W30 | PAY-K04 | PAY-F08.U1 | Refund of a whole event on EVT-V05 and of bookings on MNT-V03 in batches | PAY-W28 | PAY-F08.A3 | 10,000 test tickets, stopped once in the middle | M |
| PAY-W31 | PAY-K04 | PAY-F08.U1, PAY-F08.U2, PAY-F08.U3 | Screens PAY-S05 and PAY-S16 | PAY-W29 | PAY-F08.A1, PAY-F08.A7 | Buyer predicts the result before sending | M |
| PAY-W32 | PAY-K08 | PAY-F07.U1, PAY-F07.U2 | Held funds PAY-E16: secure with fee on top, release, return, stable keys, mirror postings, PAY-V05, PAY-V06; PAY-P50, PAY-P51 | PAY-W26, FRL-F04, partner's holding product | PAY-F07.A1, PAY-F07.A2, PAY-F07.A5 | Silence from the partner after an instruction; repeated FRL-V02 | L |
| PAY-W33 | PAY-K08 | PAY-F07.U3 | Freeze on FRL-V04, decided split with second person, holding-time warning; PAY-P52 | PAY-W32, FRL-F06 | PAY-F07.A3, PAY-F07.A4, PAY-F07.A6 | Splits of 1,000 random amounts add up | M |
| PAY-W34 | PAY-K08 | PAY-F07.U1, PAY-F07.U2, PAY-F07.U3 | Screen PAY-S13 and held-fund part of PAY-S16 | PAY-W33 | PAY-F07.A1, PAY-F07.A3 | Client and freelancer accounts side by side | M |
| PAY-W35 | PAY-K02 | PAY-F02.U1, PAY-F03.U2 | Beneficiary rule PAY-B38; pause, resume, end and extend codes and grants (PAY-P73, PAY-P74) | PAY-W08, PAY-W12 | PAY-F03.A5, PAY-F03.A6 | Order for a stranger's account is refused | M |
| PAY-W36 | PAY-K07 | PAY-F05.U1, PAY-F09.U3 | Quote acceptance (PAY-P75); unmatched transfers PAY-E22, PAY-P76, PAY-P77, screen PAY-S20 | PAY-W21 | PAY-F05.A7, PAY-F05.A8, PAY-F09.A8, PAY-F09.A9, PAY-F09.A10 | Planted unmatched and excess transfers | M |
