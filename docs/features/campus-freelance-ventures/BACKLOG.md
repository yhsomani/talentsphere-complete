# Backlog: early careers, freelance and ventures

Epics and tasks for CAM, FRL and VEN. Behaviour, data, API and screens are specified in the [features](SPEC.md), [data](DATA.md), [API](API.md) and [screens](SCREENS.md) parts. Releases follow the [roadmap](../../05-project-management/IMPLEMENTATION_ROADMAP.md).

Every task includes tests at the level shown, audit entries where the API part names one, text in English and Hindi, and accessibility checks for screens. An L task is split before it starts. "Verification" says how a person who did not write it can confirm the result.

## CAM epics

| Epic ID | Epic | Features | Release | Business outcome | Exit condition |
| --- | --- | --- | --- | --- | --- |
| CAM-K01 | Internships with stated terms | CAM-F01 | R2 | Students know pay, length and goals before they apply | All criteria pass; counsel has confirmed the unpaid limits for each open country |
| CAM-K02 | Internships that count | CAM-F02, CAM-F03 | R3 | Interns are supported and leave with a record that employers can check | One internship runs from offer to record with a pilot host; safety report route tested by an independent person |
| CAM-K03 | Fair placement season | CAM-F05, CAM-F06 | R3 | A placement office runs a season without spreadsheets, under rules that students can read | Two pilot institutions rehearse a full season; no policy result differs between two runs |
| CAM-K04 | Honest placement figures | CAM-F08 | R3 | Applicants and parents can trust a placement rate | A second person recalculates one report by hand and gets the same figures |
| CAM-K05 | Employers and longer programmes | CAM-F04, CAM-F07, CAM-F09 | R4 | Institutions keep employers; employers run apprenticeships and trainee intakes well | Apprenticeship rule set approved by counsel; one trainee intake planned by a pilot employer |
| CAM-K06 | School explorer | CAM-F10 | R4 | Young people try kinds of work without being visible to recruiters | Child-safety review signed; 30 reviewed activities in English and Hindi |

## CAM tasks

| Task ID | Epic | Feature(s) and stories | Task and expected outcome | Depends on | Acceptance (IDs) | Verification | Size |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CAM-W01 | CAM-K01 | CAM-F01.U1, CAM-F01.U2 | Store CAM-E01 with states and the rules CAM-B03, CAM-B04 and CAM-B05; limits come from TRS-F07 | JOB-F01, TRS-F07 | CAM-F01.A3, CAM-F01.A4 | Boundary tests at 8 weeks and 20 hours; change of a limit without a release | M |
| CAM-W02 | CAM-K01 | CAM-F01.U1, CAM-F01.U2 | Terms operations CAM-P01, CAM-P02 and CAM-P03, and the gate that stops JOB from publishing an internship without ready terms | CAM-W01 | CAM-F01.A2, CAM-F01.A4, CAM-F01.A5, CAM-F01.A6 | API tests with each missing field; access suite | M |
| CAM-W03 | CAM-K01 | CAM-F01.U3 | Check of unpaid internships: CAM-P04, CAM-P76, staff view of CAM-S03, notices | CAM-W02 | CAM-F01.A3 | An analyst decides five sample cases from the page alone | S |
| CAM-W04 | CAM-K01 | CAM-F01.U1 | Internship fields and filters in the job search index; terms are removed when the post closes | CAM-W02, JOB-F02 | CAM-F01.A1 | Compare filter results with 200 seeded posts | M |
| CAM-W05 | CAM-K01 | CAM-F01.U1, CAM-F01.U2 | Screens CAM-S01, CAM-S02 and CAM-S03 | CAM-W02, CAM-W04 | CAM-F01.A1, CAM-F01.A2 | E2E from draft to application; keyboard and screen reader pass | M |
| CAM-W06 | CAM-K02 | CAM-F02.U1 | Store CAM-E02 with agreement versions and states; create one placement from REC-V04 | CAM-W01, REC-F07 | CAM-F02.A2, CAM-F02.A3 | Replay each event three times in mixed order | M |
| CAM-W07 | CAM-K02 | CAM-F02.U1 | Agreement and state operations CAM-P05, CAM-P06, CAM-P07, CAM-P08, CAM-P09, CAM-P15 and CAM-P19; daily start job; CAM-V01 and CAM-V05 | CAM-W06 | CAM-F02.A1, CAM-F02.A3, CAM-F02.A5, CAM-F02.A6, CAM-F02.A8 | Moved clock across the start date in two time zones | L |
| CAM-W08 | CAM-K02 | CAM-F02.U2, CAM-F02.U3 | Logs and check-ins CAM-E03, CAM-P10, CAM-P11 and CAM-P12 with reminders through PLT-F01 | CAM-W06, PLT-F01 | CAM-F02.A7 | A supervisor acknowledges a week in under two minutes | M |
| CAM-W09 | CAM-K02 | CAM-F02.U4 | Problem reports CAM-E11, CAM-P13 and CAM-P14: routing by kind, hand-over of sensitive ones to TRS, no trace for the host | CAM-W06, TRS-F01 | CAM-F02.A4 | Security test reads every host list, export, count, log and notice for a trace | M |
| CAM-W10 | CAM-K02 | CAM-F02.U1, CAM-F02.U2, CAM-F02.U3, CAM-F02.U4 | Screens CAM-S04, CAM-S05, CAM-S06, CAM-S07 and CAM-S08, with offline drafts of logs | CAM-W07, CAM-W08, CAM-W09 | CAM-F02.A6, CAM-F02.A7 | E2E for intern, supervisor and faculty; 400% zoom; weak connection | L |
| CAM-W11 | CAM-K02 | CAM-F03.U1, CAM-F03.U2 | Evaluations CAM-E04 and completion: CAM-P16, CAM-P17, CAM-P18, reveal at both or after 14 days, evidence level by host; timed completion of self-arranged placements (CAM-F03.R9) | CAM-W07 | CAM-F03.A1, CAM-F03.A2, CAM-F03.A4, CAM-F03.A7, CAM-F03.A8 | Two parallel submissions 100 times; one reveal each time | M |
| CAM-W12 | CAM-K02 | CAM-F03.U1 | CAM-V02 with the later skill version; CRD issues, SKL records, PRO offers a draft | CAM-W11, CRD-F02, SKL-F03 | CAM-F03.A2, CAM-F03.A3 | Contract tests with the three consumers; open the record as an outsider | M |
| CAM-W13 | CAM-K02 | CAM-F03.U3 | Employer summary with the floor of 10, and screen CAM-S09 | CAM-W11 | CAM-F03.A1, CAM-F03.A5 | Seed 9, then 10 evaluations and compare | S |
| CAM-W14 | CAM-K02 | CAM-F03.U1, CAM-F02.U4 | Export and erasure for all CAM entities by IDN-V03 and IDN-V04. Extended with each release | CAM-W11, IDN-F08 | CAM-F03.A6 | Erase a full sample student; search all stores for the name | M |
| CAM-W15 | CAM-K03 | CAM-F05.U1 | Eligibility engine: rule types, three answers, call to ORG with record version, refusal of protected characteristics | ORG-F07 | CAM-F05.A1 | Table of 60 cases agreed with a placement officer | M |
| CAM-W16 | CAM-K03 | CAM-F05.U4 | Policy engine CAM-E10: seven rule types, sentences, versions, contradictions, worked examples; CAM-P41, CAM-P42, CAM-P43 and CAM-P44 | CAM-W15 | CAM-F05.A2, CAM-F05.A5 | Property test: same facts and version give the same answer; two officers read the sentences | L |
| CAM-W17 | CAM-K03 | CAM-F05.U1, CAM-F05.U2 | Drives and rounds CAM-E06 and CAM-E07: CAM-P24, CAM-P25, CAM-P26, CAM-P27, CAM-P28, CAM-P29 and CAM-P34; CAM-V03 | CAM-W15, CAM-W16 | CAM-F05.A1 | API tests of each state; notices reach only eligible students | L |
| CAM-W18 | CAM-K03 | CAM-F05.U2, CAM-F06.U1 | Participation CAM-E08: registration, withdrawal, link to the JOB application, status and results from REC (INT-24), reopening after a withdrawn offer; CAM-P30, CAM-P31, CAM-P32 and CAM-P33 | CAM-W17, JOB-F05, REC-F02 | CAM-F05.A3, CAM-F05.A9 | Contract tests with JOB and REC; double submits | L |
| CAM-W19 | CAM-K03 | CAM-F05.U1, CAM-F06.U1 | Slots, attendance, results, exceptions, removals and the export for unregistered employers: CAM-P35, CAM-P36, CAM-P37, CAM-P38, CAM-P39, CAM-P40 and CAM-P74; no-show explanation and officer decision (CAM-P77) | CAM-W18 | CAM-F05.A4, CAM-F05.A6, CAM-F05.A11, CAM-F05.A13 | Load test with 1,000 students taking slots in one minute | L |
| CAM-W20 | CAM-K03 | CAM-F05.U3, CAM-F06.U3 | Appeals and record checks CAM-E12: CAM-P47, CAM-P48 and CAM-P49; a correction in ORG updates the answer | CAM-W18 | CAM-F05.A7, CAM-F05.A8, CAM-F06.A4 | First decider is refused in API and screen | M |
| CAM-W21 | CAM-K03 | CAM-F06.U2 | Season choice and own offers CAM-E13: CAM-P45, CAM-P46, CAM-P50 and CAM-P51; CAM-V04 | CAM-W16, CAM-W18 | CAM-F06.A1, CAM-F06.A2, CAM-F06.A3 | Security test from an officer's session | M |
| CAM-W22 | CAM-K03 | CAM-F05.U1, CAM-F05.U4 | Screens CAM-S11, CAM-S12, CAM-S13, CAM-S14 and CAM-S18, and the drive part of CAM-S27 | CAM-W19, CAM-W20 | CAM-F05.A1, CAM-F05.A4, CAM-F05.A6 | Two placement officers set up a drive without help | L |
| CAM-W23 | CAM-K03 | CAM-F05.U3, CAM-F06.U1, CAM-F06.U2, CAM-F06.U3 | Screens CAM-S15, CAM-S16 and CAM-S17; slots in the calendar through PLT-F11 | CAM-W20, CAM-W21, PLT-F11 | CAM-F06.A1, CAM-F06.A5 | Five students say what an acceptance will end before they accept | L |
| CAM-W24 | CAM-K04 | CAM-F08.U1, CAM-F08.U3 | Report calculation CAM-E14: frozen cohort, two rates, unknowns, median, hidden small groups | CAM-W21, PLT-F09 | CAM-F08.A1, CAM-F08.A2, CAM-F08.A3 | Hand calculation of the example cohort; attempt to derive a hidden group | M |
| CAM-W25 | CAM-K04 | CAM-F08.U1, CAM-F08.U2 | CAM-P57, CAM-P58, CAM-P59, CAM-P60 and CAM-P75, versions, public section and screen CAM-S21 | CAM-W24 | CAM-F08.A4, CAM-F08.A5 | A parent explains the rate after reading the public page | M |
| CAM-W26 | CAM-K03 | CAM-F05.U1, CAM-F06.U1, CAM-F08.U1, CAM-F02.U1 | R3 rehearsal: policy, drive, registration, rounds, offer, placement, evaluation, record, report | CAM-W12, CAM-W22, CAM-W23, CAM-W25 | CAM-F05.A3, CAM-F06.A5, CAM-F02.A1, CAM-F08.A1 | E2E run on a production-like environment with two pilot institutions | L |
| CAM-W38 | CAM-K03 | CAM-F05.U2 | Invite an employer to a drive season and let it answer with a contact (invitation part of CAM-E09, CAM-P53, CAM-P56, on CAM-S11 and CAM-S27) | CAM-W17, ORG-F06 | CAM-F05.A12 | E2E from invitation to a linked posting | S |
| CAM-W27 | CAM-K05 | CAM-F04.U1, CAM-F04.U2 | Apprenticeship contract CAM-E05 with a dated rule set for each country, refusal of identity numbers | CAM-W07, TRS-F07 | CAM-F04.A2, CAM-F04.A5 | Counsel compares the rule set with the statutory form | M |
| CAM-W28 | CAM-K05 | CAM-F04.U1, CAM-F04.U3 | CAM-P20, CAM-P21, CAM-P22 and CAM-P23, signatures, portal steps, linked placement | CAM-W27 | CAM-F04.A1, CAM-F04.A3, CAM-F04.A4 | Walk through each state, a return and a termination | M |
| CAM-W29 | CAM-K05 | CAM-F04.U1, CAM-F04.U2, CAM-F04.U3 | Screen CAM-S10 with print, and training kinds in CAM-S06 | CAM-W28 | CAM-F04.A3 | An apprentice finds number, stipend and rights on a phone | M |
| CAM-W30 | CAM-K05 | CAM-F07.U1, CAM-F07.U2 | Relationships CAM-E09 and CAM-P52, CAM-P54 and CAM-P55 (invitation and answer: CAM-W38); daily reminder job; private notes | CAM-W17, CAM-W38, ORG-F06 | CAM-F07.A2, CAM-F07.A3, CAM-F07.A4 | Security test reads the other side's response; run the job twice | M |
| CAM-W31 | CAM-K05 | CAM-F07.U1, CAM-F07.U2 | Screens CAM-S19, CAM-S20 and CAM-S27; visits in the calendar | CAM-W30, PLT-F11 | CAM-F07.A1 | E2E from invitation to a drive | M |
| CAM-W32 | CAM-K05 | CAM-F09.U1, CAM-F09.U2 | Programmes CAM-E15, rotations and CAM-P61, CAM-P62, CAM-P63 and CAM-P64; trainee placement from an accepted offer; loss of a supervisor from ORG-V03 | CAM-W07, REC-F07 | CAM-F09.A1, CAM-F09.A2, CAM-F09.A3 | Tests with an intake of 200 trainees | M |
| CAM-W33 | CAM-K05 | CAM-F09.U1, CAM-F09.U2 | Screens CAM-S22 and CAM-S23, rotation evaluations in CAM-S09 | CAM-W32, CAM-W13 | CAM-F09.A3 | An owner plans 20 trainees in one sitting | M |
| CAM-W34 | CAM-K06 | CAM-F10.U1 | Activities CAM-E16 with writing, review and retirement: CAM-P65, CAM-P66, CAM-P72, CAM-P73 and CAM-S28 | TRS-F07 | CAM-F10.A2 | Publish an activity with two people; employer name is refused | M |
| CAM-W35 | CAM-K06 | CAM-F10.U1, CAM-F10.U2, CAM-F10.U3 | Entries CAM-E17 with consent and age gates: CAM-P67, CAM-P68, CAM-P69, CAM-P70 and CAM-P71; no analytics about minors | CAM-W34, IDN-F09 | CAM-F10.A2, CAM-F10.A3, CAM-F10.A4, CAM-F10.A5 | Security test as recruiter, teacher and guardian; inspect the event stream | M |
| CAM-W36 | CAM-K06 | CAM-F10.U1, CAM-F10.U2, CAM-F10.U3 | Screens CAM-S24, CAM-S25 and CAM-S26 | CAM-W35 | CAM-F10.A1 | Session with students, a teacher and guardians under the research consent rules | M |
| CAM-W37 | CAM-K06 | CAM-F10.U1 | Write and review the first 30 activities in both languages | CAM-W34 | CAM-F10.A1 | Editor's reading-age and stereotype checklist for each | L |

## FRL epics

| Epic ID | Epic | Features | Release | Business outcome | Exit condition |
| --- | --- | --- | --- | --- | --- |
| FRL-K01 | Work that can be found and compared | FRL-F01, FRL-F02, FRL-F03 | R5 | Clients choose on scope and proof; freelancers never pay to propose | 20 real briefs receive comparable proposals in a pilot |
| FRL-K02 | Contracts with fair acceptance | FRL-F04 | R5 | Both sides know what is agreed and when silence counts | Counsel approves the standard clauses and automatic acceptance |
| FRL-K03 | Money that is secured | FRL-F05 | R5 | A freelancer starts only when money is held by a licensed partner | Finance approves fee, tax and return treatment; partner certification passes |
| FRL-K04 | Disputes and trust | FRL-F06, FRL-F07 | R5 | Disputes end on facts and known dates; reviews are honest | Three rehearsed disputes decided in time, one with a second approver |
| FRL-K05 | Teams | FRL-F08 | R5 | Small teams can sell together and see their shares | Payouts to three members add up in the partner's test system |

## FRL tasks

| Task ID | Epic | Feature(s) and stories | Task and expected outcome | Depends on | Acceptance (IDs) | Verification | Size |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FRL-W01 | FRL-K01 | FRL-F01.U1, FRL-F01.U2 | Services FRL-E01 with package versions and publishing checks: FRL-P02, FRL-P03, FRL-P04, FRL-P05, FRL-P06 and FRL-P07 | PRO-F06, PRJ-F02, PAY-F06 | FRL-F01.A2, FRL-F01.A3, FRL-F01.A4 | API tests for each missing step | M |
| FRL-W02 | FRL-K01 | FRL-F01.U2 | Search of services FRL-P01; removal on restriction, revoked evidence or loss of seller status | FRL-W01, PLT-F03 | FRL-F01.A1, FRL-F01.A5 | Moved clock; measure the time to removal | M |
| FRL-W03 | FRL-K01 | FRL-F01.U1, FRL-F01.U2 | Screens FRL-S01, FRL-S02, FRL-S03 and FRL-S17 | FRL-W01, FRL-W02 | FRL-F01.A1 | A client states price, fee and total after one look | M |
| FRL-W04 | FRL-K01 | FRL-F02.U1, FRL-F02.U2 | Briefs FRL-E02: FRL-P09, FRL-P10, FRL-P11, FRL-P12, FRL-P13, FRL-P14 and FRL-P15, checks for free work, invitations, proposal limit, change notices | ORG-F01 | FRL-F02.A2, FRL-F02.A3, FRL-F02.A4, FRL-F02.A5 | 40 sample texts with agreed results; parallel submits at the limit | M |
| FRL-W05 | FRL-K01 | FRL-F02.U3 | Search of briefs FRL-P08 with client facts that come only from records | FRL-W04, PLT-F03 | FRL-F02.A1, FRL-F02.A3 | Private briefs never appear in the index | S |
| FRL-W06 | FRL-K01 | FRL-F02.U1, FRL-F02.U2, FRL-F02.U3 | Screens FRL-S04, FRL-S05, FRL-S06 and FRL-S19, with the AI draft panel through PLT-F07 | FRL-W04, FRL-W05 | FRL-F02.A1, FRL-F02.A3 | Five clients write a brief with testable criteria | L |
| FRL-W07 | FRL-K01 | FRL-F03.U1, FRL-F03.U2, FRL-F03.U3 | Proposals FRL-E03: FRL-P16, FRL-P17, FRL-P18, FRL-P19, FRL-P20, FRL-P21 and FRL-P22; selection makes a contract draft; answers to all others | FRL-W04 | FRL-F03.A1, FRL-F03.A2, FRL-F03.A3, FRL-F03.A4 | Competing accounts try to read each other | M |
| FRL-W08 | FRL-K01 | FRL-F03.U1, FRL-F03.U2 | Screens FRL-S07 and FRL-S08 | FRL-W07 | FRL-F03.A1, FRL-F03.A5, FRL-F03.A6 | Screen reader pass of the comparison table | M |
| FRL-W09 | FRL-K02 | FRL-F04.U1 | Contracts and milestones FRL-E04 and FRL-E05: versions, signatures, FRL-P23, FRL-P24, FRL-P25, FRL-P26, FRL-P27 and FRL-P28; FRL-V01 | FRL-W07 | FRL-F04.A1 | Compare the signed text with the stored hash; one event for each contract | L |
| FRL-W10 | FRL-K02 | FRL-F04.U2, FRL-F04.U3 | Delivery and acceptance FRL-E06: FRL-P35, FRL-P36 and FRL-P37; timer with four reminders, extension after failed delivery; FRL-V02 | FRL-W09, PLT-F01, PLT-F06 | FRL-F04.A2, FRL-F04.A3, FRL-F04.A4, FRL-F04.A6 | Moved clock over 21 days; races at the last second 100 times | L |
| FRL-W11 | FRL-K02 | FRL-F04.U4 | Changes, ends without an answer, pauses, late input and late work FRL-E07: FRL-P29, FRL-P30, FRL-P31 and FRL-P38 | FRL-W10 | FRL-F04.A5, FRL-F04.A7, FRL-F04.A8 | Table test of each kind of change against each milestone state | M |
| FRL-W12 | FRL-K02 | FRL-F04.U1 | Completion FRL-P32 and FRL-V03 to SKL, PRJ and CRD with the client's disclosure choice | FRL-W10, SKL-F03, CRD-F02 | FRL-F04.A1 | Contract tests; an anonymous client's name appears nowhere | M |
| FRL-W13 | FRL-K02 | FRL-F04.U1, FRL-F04.U2, FRL-F04.U3, FRL-F04.U4 | Screens FRL-S09, FRL-S10, FRL-S11 and FRL-S12 | FRL-W09, FRL-W10, FRL-W11 | FRL-F04.A2, FRL-F04.A5 | Both sides name the next step and its date at every state | L |
| FRL-W14 | FRL-K03 | FRL-F05.U1, FRL-F05.U2 | Securing and release with PAY-F07: FRL-P33 and FRL-P34, handling of PAY-V05 and PAY-V06, settlement call with stable keys | FRL-W09, PAY-F07 | FRL-F05.A1, FRL-F05.A2, FRL-F05.A3, FRL-F05.A4, FRL-F05.A6 | Partner test system with late, double and lost messages; reconciliation shows no difference | L |
| FRL-W15 | FRL-K03 | FRL-F05.U3 | Warning about payment outside the platform in contract threads | MSG-F03, FRL-W09 | FRL-F05.A5 | 100 sample messages in English and Hindi with agreed results | S |
| FRL-W16 | FRL-K03 | FRL-F05.U1, FRL-F05.U2 | Screen FRL-S13, money lines in FRL-S10 and yearly export FRL-P54 | FRL-W14 | FRL-F05.A1, FRL-F05.A2 | Finance checks the amounts of 10 contracts by hand | M |
| FRL-W17 | FRL-K04 | FRL-F06.U1, FRL-F06.U2 | Disputes FRL-E08 for the parties: FRL-P39, FRL-P40, FRL-P41, FRL-P42, FRL-P43 and FRL-P44; deadlines; FRL-V04 | FRL-W14 | FRL-F06.A1, FRL-F06.A2, FRL-F06.A5, FRL-F06.A7 | Moved clock over every deadline; race with automatic acceptance | L |
| FRL-W18 | FRL-K04 | FRL-F06.U3 | Staff decision FRL-P45, FRL-P46 and FRL-P47, second person above the limit, review by another analyst, settlement in minor units | FRL-W17, TRS-F06 | FRL-F06.A3, FRL-F06.A4, FRL-F06.A6 | Ledger adds up for 1,000 random splits | M |
| FRL-W19 | FRL-K04 | FRL-F06.U1, FRL-F06.U2, FRL-F06.U3 | Screens FRL-S14 and FRL-S15 and the analyst's guide | FRL-W17, FRL-W18 | FRL-F06.A2, FRL-F06.A5 | Three rehearsed disputes with real staff | M |
| FRL-W20 | FRL-K04 | FRL-F07.U1, FRL-F07.U2 | Reviews FRL-E09: FRL-P48, FRL-P49, FRL-P50 and FRL-P51, common publication, one answer, averages from three contracts, screen FRL-S16 | FRL-W12 | FRL-F07.A1, FRL-F07.A2, FRL-F07.A3, FRL-F07.A4 | API response before publication contains no hint | M |
| FRL-W21 | FRL-K05 | FRL-F08.U1, FRL-F08.U2 | Team members and shares: FRL-P52 and FRL-P53, sum of 100.00, agreement before signing, split payout request to PAY | FRL-W09, FRL-W14 | FRL-F08.A1, FRL-F08.A2, FRL-F08.A3 | Property test of the remainder rule | M |
| FRL-W22 | FRL-K05 | FRL-F08.U1, FRL-F08.U2 | Screen FRL-S18 with the client's view | FRL-W21 | FRL-F08.A2, FRL-F08.A3 | Client session shows roles and no shares | S |
| FRL-W23 | FRL-K02 | FRL-F04.U1, FRL-F07.U1 | Export and erasure for all FRL entities, with records kept for tax and open disputes | FRL-W20, IDN-F08 | FRL-F07.A4 | Erase a freelancer with one open and one closed contract; compare with the retention table | M |
| FRL-W24 | FRL-K03 | FRL-F02.U1, FRL-F03.U2, FRL-F04.U1, FRL-F05.U2, FRL-F06.U1, FRL-F07.U1 | R5 rehearsal: brief, proposal, contract, secure, deliver, dispute, split, complete, review, payout | FRL-W13, FRL-W16, FRL-W19, FRL-W20 | FRL-F03.A1, FRL-F05.A1, FRL-F06.A3, FRL-F07.A2 | E2E on a production-like environment; outside security test of money routes | L |

## VEN epics

| Epic ID | Epic | Features | Release | Business outcome | Exit condition |
| --- | --- | --- | --- | --- | --- |
| VEN-K01 | From idea to tested claim | VEN-F01 | R5 | Founders test the riskiest claim before they build | 10 pilot founders record a test with a limit set beforehand |
| VEN-K02 | Finding a co-founder safely | VEN-F02 | R5 | People meet by complement, without exposure at work | Security test finds no way to identify a person before mutual interest |
| VEN-K03 | Programmes and showcase | VEN-F03, VEN-F04 | R5 | Programmes state their price; founders show progress to chosen people | One programme runs an intake; counsel confirms that the showcase is not an investment offer |

## VEN tasks

| Task ID | Epic | Feature(s) and stories | Task and expected outcome | Depends on | Acceptance (IDs) | Verification | Size |
| --- | --- | --- | --- | --- | --- | --- | --- |
| VEN-W01 | VEN-K01 | VEN-F01.U2, VEN-F01.U3 | Ventures and members VEN-E01 and VEN-E02: VEN-P01, VEN-P02, VEN-P03, VEN-P04, VEN-P05, VEN-P06, VEN-P07 and VEN-P11; closing and reopening (VEN-P05); VEN-V01 and VEN-V02 | IDN-F06, PRJ-F01 | VEN-F01.A2, VEN-F01.A3, VEN-F01.A4, VEN-F01.A6, VEN-F01.A7 | Access suite as removed member, adviser and university admin | M |
| VEN-W02 | VEN-K01 | VEN-F01.U1 | Assumptions and tests VEN-E03: VEN-P08, VEN-P09 and VEN-P10; plan locked while a test runs | VEN-W01 | VEN-F01.A1 | State table test; history shows each change | M |
| VEN-W03 | VEN-K01 | VEN-F01.U1, VEN-F01.U2, VEN-F01.U3 | Screens VEN-S01, VEN-S02, VEN-S03 and VEN-S04, and export VEN-P32 | VEN-W01, VEN-W02 | VEN-F01.A5 | Five founders finish the first test plan without help | L |
| VEN-W04 | VEN-K02 | VEN-F02.U1, VEN-F02.U2 | Preferences VEN-E04 and search: VEN-P12, VEN-P13 and VEN-P14; hidden organizations in both directions, short-lived references, reasons and unknowns | VEN-W01, SKL-F02 | VEN-F02.A2, VEN-F02.A3, VEN-F02.A5 | Attempt to identify a colleague by filters and counts | L |
| VEN-W05 | VEN-K02 | VEN-F02.U3 | Interests VEN-E07: VEN-P15, VEN-P16 and VEN-P17; limits, lapse, thread on mutual interest | VEN-W04, MSG-F03 | VEN-F02.A1, VEN-F02.A3, VEN-F02.A4 | Inspect each response before mutual interest | M |
| VEN-W06 | VEN-K02 | VEN-F02.U1, VEN-F02.U2, VEN-F02.U3 | Screens VEN-S05 and VEN-S06 | VEN-W05 | VEN-F02.A1, VEN-F02.A4 | An employed tester explains who can see them | M |
| VEN-W07 | VEN-K03 | VEN-F03.U1, VEN-F03.U2 | Programmes and applications VEN-E05 and VEN-E06: VEN-P18, VEN-P19, VEN-P20, VEN-P21, VEN-P22, VEN-P23, VEN-P24, VEN-P25, VEN-P26 and VEN-P33 | VEN-W01, ORG-F01 | VEN-F03.A2, VEN-F03.A3, VEN-F03.A4, VEN-F03.A5 | Parallel confirmations for the last place | L |
| VEN-W08 | VEN-K03 | VEN-F03.U3 | Cohort sessions through EVT and mentor hours through MNT | VEN-W07, EVT-F02, MNT-F04 | VEN-F03.A1 | Contract tests with both domains; hours used match bookings | M |
| VEN-W09 | VEN-K03 | VEN-F03.U1, VEN-F03.U2 | Screens VEN-S07 and VEN-S08 | VEN-W07, VEN-W08 | VEN-F03.A1 | A founder finds fee, equity request and duties in 10 seconds | M |
| VEN-W10 | VEN-K03 | VEN-F04.U1, VEN-F04.U2 | Showcase VEN-E08: VEN-P27, VEN-P28, VEN-P29, VEN-P30 and VEN-P31; audience, link expiry, agreement of members, refusal of investment content; screens VEN-S09 and VEN-S10 | VEN-W03 | VEN-F04.A1, VEN-F04.A2, VEN-F04.A3, VEN-F04.A4 | 60 sample texts with agreed results; open a withdrawn link | L |
| VEN-W11 | VEN-K01 | VEN-F01.U1, VEN-F02.U2 | Export and erasure for all VEN entities; shared work of a venture stays with the remaining members | VEN-W03, VEN-W05, IDN-F08 | VEN-F01.A3, VEN-F02.A5 | Erase one of three members and the only owner | M |
| VEN-W12 | VEN-K02 | VEN-F01.U1, VEN-F02.U1, VEN-F03.U2, VEN-F04.U1 | R5 rehearsal: create, test, find a partner, apply, join a cohort, share a showcase | VEN-W06, VEN-W09, VEN-W10 | VEN-F01.A5, VEN-F02.A1, VEN-F03.A1, VEN-F04.A1 | E2E on a production-like environment; independent privacy review of matching | M |
