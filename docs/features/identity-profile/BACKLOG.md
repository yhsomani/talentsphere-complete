# Backlog: identity and profile

Epics and tasks for IDN and PRO. Behaviour, data, API and screens are specified in the [features](SPEC.md), [data](DATA.md), [API](API.md) and [screens](SCREENS.md) parts. Releases follow the [roadmap](../../05-project-management/IMPLEMENTATION_ROADMAP.md).

Every task includes tests at the level shown, audit entries where the API part names one, text in English and Hindi, and accessibility checks for screens. An L task is split before it starts. "Verification" says how a person who did not write it can confirm the result.

## IDN epics

| Epic ID | Epic | Features | Release | Business outcome | Exit condition |
| --- | --- | --- | --- | --- | --- |
| IDN-K01 | One account, safe entry | IDN-F01, IDN-F02 | R0 | A real adult can register and return without help | All M criteria of both features pass; legal texts approved |
| IDN-K02 | Account protection | IDN-F03, IDN-F04 | R0 | Stolen passwords and persuaded support staff do not open accounts | External security test has no open high finding in these flows |
| IDN-K03 | Contexts and permissions | IDN-F05, IDN-F06 | R0 | Organizations control access exactly and can explain it | Access suite covers each permission in use; no cross-organization read |
| IDN-K04 | Consent and data rights | IDN-F07, IDN-F08 | R0 | People control, take and remove their data | Export and erasure proven for every domain that is released |
| IDN-K05 | Young people and guardians | IDN-F09 | R3 | People from 13 can learn safely | Independent child-safety review signed; counsel's answer on age evidence |
| IDN-K06 | Enterprise identity | IDN-F10 | R4 | Large customers manage joiners and leavers themselves | Pilot with 2 identity providers passes; leaver test passes |

## IDN tasks

| Task ID | Epic | Feature(s) and stories | Task and expected outcome | Depends on | Acceptance (IDs) | Verification | Size |
| --- | --- | --- | --- | --- | --- | --- | --- |
| IDN-W01 | IDN-K01 | IDN-F01.U1, IDN-F01.U3 | Store IDN-E01, IDN-E02 and IDN-E03 with states, unique rules, encrypted contacts and keyed lookup hashes; daily clean-up of unfinished accounts | TRS-F06 audit writing | IDN-F01.A5 | Integration tests with parallel requests; look at stored rows for plain contacts | M |
| IDN-W02 | IDN-K01 | IDN-F01.U1 | Age and region gate: read switches from TRS-F07, sign the age token and the browser marker, refuse without storing | TRS-F07 | IDN-F01.A1, IDN-F01.A2, IDN-F01.A3 | Boundary tests for each day around the birthday, leap day and time zones; database shows no refused data | M |
| IDN-W03 | IDN-K01 | IDN-F01.U1, IDN-F02.U2 | Code service (IDN-P04) with limits, hashed storage and neutral answers; sending through the first slice of PLT-F01 | IDN-W01, PLT-F01 code sending | IDN-F01.A4, IDN-F01.A6 | Timing comparison of known and unknown contacts over 1,000 calls | M |
| IDN-W04 | IDN-K01 | IDN-F01.U1, IDN-F01.U2, IDN-F01.U3 | Registration operations IDN-P01, IDN-P02, IDN-P03, terms record and event IDN-V01; invitation hand-over | IDN-W02, IDN-W03 | IDN-F01.A1, IDN-F01.A4, IDN-F01.A5 | API tests; PRO test double receives one event | M |
| IDN-W05 | IDN-K01 | IDN-F01.U1, IDN-F01.U2 | Screens IDN-S01 and IDN-S02 with all error texts | IDN-W04 | IDN-F01.A3, IDN-F01.A7 | Keyboard and two screen readers; 5 people register without help | M |
| IDN-W06 | IDN-K01 | IDN-F02.U1, IDN-F02.U2 | Sign-in with passkey, password and code (IDN-P05, IDN-P06, IDN-P09), leaked-password check, attempt limits that spare passkeys | IDN-W01, IDN-W03 | IDN-F02.A1, IDN-F02.A2 | Security tests with password lists; passkeys on 4 browser and system pairs | L |
| IDN-W07 | IDN-K01 | IDN-F02.U1 | Outside providers (IDN-P07, IDN-P08) behind one adapter; unlinked identities never open an account; no provider is configured or shown at R0 (IDN-F02.R1, CF-62) | IDN-W06 | IDN-F03.A5 | Provider test accounts, one with an unchecked address | M |
| IDN-W08 | IDN-K01 | IDN-F02.U3 | Session store IDN-E04, limits per context, list, end and end-all (IDN-P11, IDN-P12, IDN-P13, IDN-P14), safe return address | IDN-W06 | IDN-F02.A3, IDN-F02.A4, IDN-F02.A5 | Two-device test; moved clock for idle and total limits | M |
| IDN-W09 | IDN-K01 | IDN-F02.U1, IDN-F02.U2, IDN-F02.U3 | Screens IDN-S03, IDN-S04 (page), IDN-S07 (sessions) and IDN-S24 | IDN-W06, IDN-W08 | IDN-F02.A1, IDN-F02.A6 | E2E in English and Hindi; accessibility scan and manual pass | M |
| IDN-W10 | IDN-K02 | IDN-F03.U1, IDN-F03.U3 | Factors and recovery codes (IDN-P15, IDN-P16, IDN-P17, IDN-P18, IDN-P19, IDN-P20), duty deadlines by role | IDN-W06, IDN-W17 | IDN-F03.A2, IDN-F03.A4, IDN-F03.A7 | Moved clock over 7 days; check that secrets are absent from logs | L |
| IDN-W11 | IDN-K02 | IDN-F03.U1 | Step-up service IDN-P10 and the dialog that resumes the interrupted action; helper for other domains | IDN-W10 | IDN-F03.A1, IDN-F03.A8 | A long form keeps its data through a step-up | M |
| IDN-W12 | IDN-K02 | IDN-F03.U2 | Security events IDN-E14, event IDN-V07, notices to all contacts, answers (IDN-P21, IDN-P22), lock | IDN-W08, PLT-F01 | IDN-F03.A3 | Notice reaches both contacts; the answer link works signed out, once | M |
| IDN-W13 | IDN-K02 | IDN-F03.U1, IDN-F03.U4 | Contacts and linking (IDN-P23, IDN-P24, IDN-P25, IDN-P26) with 14-day reversal; joining accounts (IDN-P60): a ticketed TRS-F08 request for every join, empty accounts included; ships at R1 with TRS-F08, not at R0 (OD-A22) | IDN-W11 | IDN-F03.A5, IDN-F03.A6, IDN-F03.A9 | Reversal test on day 13 and day 15; preview equals the result | L |
| IDN-W14 | IDN-K02 | IDN-F03.U1, IDN-F03.U2, IDN-F03.U4 | Screens IDN-S06, IDN-S07 (activity), IDN-S08 and the duty banner | IDN-W10, IDN-W12, IDN-W13 | IDN-F03.A1, IDN-F03.A3, IDN-F03.A7 | Task test with 5 people; accessibility pass | M |
| IDN-W15 | IDN-K02 | IDN-F04.U1, IDN-F04.U2 | Recovery machine IDN-E05 with proofs, waits, notices, cancel and hold (IDN-P27, IDN-P28, IDN-P29, IDN-P30) and screen IDN-S05 | IDN-W10, IDN-W12 | IDN-F04.A1, IDN-F04.A2, IDN-F04.A3, IDN-F04.A4, IDN-F04.A6 | Attack rehearsal: one team tries to take a prepared account, one defends | L |
| IDN-W16 | IDN-K02 | IDN-F04.U1 | Review by two staff members (IDN-P83) from R2, and a test that no staff operation changes sign-in | IDN-W15, TRS-F06, CRD-F05 for the check | IDN-F04.A5 | Generated list of staff operations checked by staff_security | S |
| IDN-W17 | IDN-K03 | IDN-F06.U1, IDN-F06.U3 | Permission service: catalogue, IDN-E07, IDN-E08, decision order, reason codes, versioned cache, event IDN-V06, deny on failure | IDN-W01 | IDN-F06.A1, IDN-F06.A4, IDN-F06.A6 | Generated access suite for each permission and scope; second instance sees removals | L |
| IDN-W18 | IDN-K03 | IDN-F05.U1, IDN-F05.U2 | Contexts and capabilities: IDN-E06, `X-Acting-Context`, operations IDN-P31, IDN-P32, IDN-P33, IDN-P34, IDN-P35, IDN-P36, IDN-P84; reaction to ORG-V03 | IDN-W17, IDN-W08 | IDN-F05.A1, IDN-F05.A5 | Two tabs in two organizations; missing header means personal | M |
| IDN-W19 | IDN-K03 | IDN-F05.U1, IDN-F05.U2 | Switcher and screen IDN-S09; acting context in header, before sending and approving; kept text after lost access | IDN-W18 | IDN-F05.A2, IDN-F05.A3, IDN-F05.A4 | Task test: nobody acts from the wrong context | M |
| IDN-W20 | IDN-K03 | IDN-F06.U1, IDN-F06.U3 | Role and grant operations (IDN-P37, IDN-P38, IDN-P39, IDN-P40, IDN-P41, IDN-P42, IDN-P43, IDN-P49), last-owner lock | IDN-W17, IDN-W11 | IDN-F06.A3, IDN-F06.A4 | Parallel owner removal 100 times leaves one owner each time | M |
| IDN-W21 | IDN-K03 | IDN-F06.U2 | Delegation IDN-E09 with acceptance, dates in the organization's time zone, conflict rule and both names in history (IDN-P44, IDN-P45, IDN-P46, IDN-P47, IDN-P48); hourly end job | IDN-W20 | IDN-F06.A2, IDN-F06.A5 | Moved clock over midnight in two time zones | M |
| IDN-W22 | IDN-K03 | IDN-F06.U1, IDN-F06.U2, IDN-F06.U3 | Screens IDN-S10, IDN-S11, IDN-S12 and IDN-S13 | IDN-W20, IDN-W21, ORG-F02 member page | IDN-F06.A3 | An administrator finds and removes one grant from "Why?" without help | L |
| IDN-W23 | IDN-K03 | IDN-F06.U3 | Load test of permission checks and dashboard for deny reasons | IDN-W17 | IDN-F06.A7 | Report with load, percentiles and hardware | S |
| IDN-W24 | IDN-K04 | IDN-F07.U1, IDN-F07.U2 | Consent ledger IDN-E10, purposes from TRS-E11, "has consent" call, event IDN-V05, operations IDN-P50, IDN-P51, IDN-P52 | IDN-W01, TRS-F07 | IDN-F07.A1, IDN-F07.A2, IDN-F07.A4, IDN-F07.A5, IDN-F07.A6 | Rows cannot be changed; consumer kit replayed after a one-hour stop | M |
| IDN-W25 | IDN-K04 | IDN-F07.U1, IDN-F07.U2 | Screen IDN-S14 and the shared consent prompt for all domains | IDN-W24, approved texts | IDN-F07.A3 | Counsel and a reader test check the texts; equal weight measured | M |
| IDN-W26 | IDN-K04 | IDN-F08.U1 | Requests IDN-E11 with a line per domain; export job with one function per domain, exclusions, file and links (IDN-P53, IDN-P54, IDN-P55, IDN-P56); cancel a request (IDN-P55) | IDN-W11, PLT-F06 | IDN-F08.A1, IDN-F08.A5 | Open the file without network; search it for other people's data | L |
| IDN-W27 | IDN-K04 | IDN-F08.U3 | Deletion: check, grace period, order, confirmations, repeat, alert, keep-list (IDN-P57, IDN-P58, IDN-P59), events IDN-V03 and IDN-V04, limits event IDN-V02 | IDN-W12, IDN-W24 | IDN-F08.A2, IDN-F08.A3, IDN-F08.A4, IDN-F08.A6, IDN-F08.A7, IDN-F08.A10 | Search all stores for the account's identifiers after erasure; restore a backup and apply the erasure list | L |
| IDN-W28 | IDN-K04 | IDN-F08.U2 | Correction, objection and nominee requests with routing to owner or privacy staff; end a nomination (IDN-P55) | IDN-W26 | IDN-F08.A8, IDN-F08.A9 | A request reaches a test organization and its answer is shown | M |
| IDN-W29 | IDN-K04 | IDN-F08.U1, IDN-F08.U2, IDN-F08.U3 | Screens IDN-S15 and IDN-S16, leaving state on IDN-S24 | IDN-W26, IDN-W27, IDN-W28 | IDN-F08.A2, IDN-F08.A4 | Task test: people say correctly what stays | M |
| IDN-W30 | IDN-K05 | IDN-F09.U1, IDN-F09.U2 | Links IDN-E12, invitations, adult check, consent, renewal and withdrawal jobs (IDN-P61, IDN-P62, IDN-P63, IDN-P64, IDN-P67) | CRD-F05, IDN-W24, counsel's answer on evidence | IDN-F09.A1, IDN-F09.A3, IDN-F09.A7, IDN-F09.A8 | Each state reached in a test; only the outcome of the check is stored | L |
| IDN-W31 | IDN-K05 | IDN-F09.U1 | Limits for minors as one list in IDN-V02, with a test kit that each domain must pass | IDN-W30 | IDN-F09.A1, IDN-F09.A6 | Kit run in every released domain; result kept with the release | L |
| IDN-W32 | IDN-K05 | IDN-F09.U2 | Guardian view and settings (IDN-P65, IDN-P66) without private content | IDN-W30 | IDN-F09.A2 | Security test over all operations with a guardian account | M |
| IDN-W33 | IDN-K05 | IDN-F09.U3 | Turning 18: notices, birthday job by time zone, end of link, review (IDN-P68), birth-date rules | IDN-W30, IDN-W31 | IDN-F09.A4, IDN-F09.A5, IDN-F09.A6 | Moved clock in 3 time zones and for 29 February | M |
| IDN-W34 | IDN-K05 | IDN-F09.U1, IDN-F09.U2, IDN-F09.U3 | Screens IDN-S17, IDN-S18, IDN-S19 and IDN-S20 | IDN-W30, IDN-W32, IDN-W33 | IDN-F09.A1, IDN-F09.A5 | Test with families, run by a trained researcher; child-safety review; release gated: counsel confirms CF-34 (OD-A23) | L |
| IDN-W35 | IDN-K06 | IDN-F10.U1 | SAML and OpenID Connect through the broker adapter; IDN-E13, checks, test sign-in, second approval, enforcement and emergency owners (IDN-P69, IDN-P70, IDN-P71, IDN-P72, IDN-P73, IDN-P76, IDN-P77) | ORG-F05 domain proof, IDN-W20 | IDN-F10.A3, IDN-F10.A4, IDN-F10.A7 | Attack set: unsigned, changed, replayed, wrong audience, late | L |
| IDN-W36 | IDN-K06 | IDN-F10.U2 | SCIM users and groups, group map, stopped mass changes, log, tokens (IDN-P74, IDN-P75, IDN-P79, IDN-P80, IDN-P81, IDN-P82) | IDN-W35, ORG-F03 | IDN-F10.A1, IDN-F10.A5 | Provider test suites; removal of 30% is stopped | L |
| IDN-W37 | IDN-K06 | IDN-F10.U3 | Keep person and organization apart: linking (IDN-P78), leaver flow, blocked work contact, 90-day claim | IDN-W36 | IDN-F10.A1, IDN-F10.A2, IDN-F10.A6 | Leaver rehearsal with a personal account and with none | M |
| IDN-W38 | IDN-K06 | IDN-F10.U1, IDN-F10.U2, IDN-F10.U3 | Screens IDN-S21, IDN-S22 and IDN-S23 with set-up guides for two providers | IDN-W35, IDN-W36, IDN-W37 | IDN-F10.A1, IDN-F10.A7 | An outside administrator sets up a connection from the guide alone | M |
| IDN-W39 | IDN-K04 | IDN-F07.U1 | New terms: accept or decline, teen waiting state, write limit (IDN-P85, IDN-P86, IDN-P87), screen IDN-S25 | IDN-W24, TRS-F07 | IDN-F07.A7, IDN-F07.A9 | Decline with a running booking; teen and guardian run | M |
| IDN-W40 | IDN-K02 | IDN-F03.U2, IDN-F04.U1 | Remembered devices (IDN-E15, IDN-P88, IDN-P89) and password reset by link (IDN-E16, IDN-P96, IDN-P97) | IDN-W10, IDN-W15 | IDN-F03.A11, IDN-F03.A12, IDN-F04.A7, IDN-F04.A8, IDN-F04.A9 | The verification cases of security section 8.1 | M |
| IDN-W41 | IDN-K04 | IDN-F08.U3 | Pause and resume (IDN-P90, IDN-P91) | IDN-W27 | IDN-F08.A11 | Two-account test | S |
| IDN-W42 | IDN-K05 | IDN-F09.U2 | Guardian export and deletion for the teen (IDN-P92, IDN-P93, IDN-P94, IDN-P95) | IDN-W26, IDN-W27, IDN-W30 | IDN-F09.A12, IDN-F09.A13, IDN-F09.A14 | Security test of the guardian copy; release gated: counsel confirms CF-34 (OD-A23) | M |
| IDN-W43 | IDN-K04 | IDN-F08.U3 | Weekly job that closes unused accounts, off until VAL-007 is confirmed | IDN-W27 | IDN-F08.A13 | Moved clock; an account with a hold or held money stays | S |

## PRO epics

| Epic ID | Epic | Features | Release | Business outcome | Exit condition |
| --- | --- | --- | --- | --- | --- |
| PRO-K01 | Facts with control | PRO-F02, PRO-F05, PRO-F06 | R1 | People publish facts because they can predict who sees them | "View as" equals the real result for every reader kind |
| PRO-K02 | Quick start | PRO-F01, PRO-F03 | R1 | A started profile in minutes | Task test: 8 of 10 people start a profile without help |
| PRO-K03 | Résumés | PRO-F04 | R1 | A fitting résumé for each application, traceable later | Files pass accessibility check; sent versions never change |
| PRO-K04 | Discreet job search | PRO-F07 | R1 | People search without risk at work | Hidden-employer security tests pass in search, counts and alerts |
| PRO-K05 | Reputation and reach | PRO-F08, PRO-F09 | R3 | Context from real people; fair visitor figures | Privacy review signed |
| PRO-K06 | Languages | PRO-F10 | R5 | One profile for readers in several languages | Hindi and English profiles checked by native readers |

## PRO tasks

| Task ID | Epic | Feature(s) and stories | Task and expected outcome | Depends on | Acceptance (IDs) | Verification | Size |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PRO-W01 | PRO-K01 | PRO-F02.U1 | Store PRO-E01, PRO-E02, PRO-E03 and PRO-E04; create the empty profile from IDN-V01 or on first request | IDN-W04 | PRO-F02.A7 | Event and first request at the same time give one profile | M |
| PRO-W02 | PRO-K01 | PRO-F02.U1, PRO-F02.U2 | Operations PRO-P01, PRO-P02, PRO-P05, PRO-P06, PRO-P07, PRO-P08, PRO-P09, PRO-P10, PRO-P11, PRO-P12, PRO-P13 and PRO-P14 with date rules, limits, undo; events PRO-V01 and PRO-V03 | PRO-W01 | PRO-F02.A5, PRO-F02.A6 | API tests with date edges; another account gets 404 | L |
| PRO-W03 | PRO-K01 | PRO-F02.U1, PRO-F02.U3 | Status copy from CRD, loss of the mark after a change, suggestions from CAM, REC, VEN and PRJ (PRO-P50) | PRO-W02, CRD-F04 | PRO-F02.A2, PRO-F02.A3, PRO-F02.A4 | Contract tests for INT-02 and INT-22; repeated events | M |
| PRO-W04 | PRO-K01 | PRO-F02.U1, PRO-F02.U2, PRO-F02.U3 | Screens PRO-S02 and PRO-S03 | PRO-W02, PRO-W03 | PRO-F02.A1, PRO-F02.A5 | Task test with career returners; accessibility pass | L |
| PRO-W05 | PRO-K01 | PRO-F05.U1, PRO-F05.U2 | Audience service: PRO-E07, one access check for page, search, export and recruiter views, relation lookups (applied employer, connection), PRO-P28, PRO-P29, PRO-V02 | PRO-W01 | PRO-F05.A1, PRO-F05.A2, PRO-F05.A5, PRO-F05.A6 | Matrix test: each section, audience and reader kind | L |
| PRO-W06 | PRO-K01 | PRO-F05.U1 | Search feed for INT-03 with fast queue for narrower changes and re-check at display | PRO-W05, PLT-F03 | PRO-F05.A3 | Stop the index, hide a section, no result opens it; measure delay | M |
| PRO-W07 | PRO-K01 | PRO-F05.U1, PRO-F05.U3 | Screens PRO-S08 and PRO-S09 with PRO-P30 and "Hide everything" | PRO-W05 | PRO-F05.A4 | Compare "View as" with real accounts for all five readers | M |
| PRO-W08 | PRO-K01 | PRO-F06.U1, PRO-F06.U2 | Handles, publishing, listing, public answer and cache clearing (PRO-P31, PRO-P32, PRO-P33, PRO-P34) | PRO-W05 | PRO-F06.A1, PRO-F06.A2, PRO-F06.A3, PRO-F06.A4, PRO-F06.A6 | Read page source; race for one handle; crawler rules check | M |
| PRO-W09 | PRO-K01 | PRO-F06.U1, PRO-F06.U2 | Screens PRO-S10 and PRO-S11, server-made page, link preview, report entry | PRO-W08, TRS-F01 | PRO-F06.A1, PRO-F06.A5 | Works without scripts; speed measured against the target on a mid-range phone | M |
| PRO-W10 | PRO-K02 | PRO-F01.U1, PRO-F01.U2 | Onboarding state and rules by age and origin (PRO-P03, PRO-P04) | PRO-W01, PRO-W05 | PRO-F01.A3, PRO-F01.A5 | Resume on another device; teen account in a test setting | S |
| PRO-W11 | PRO-K02 | PRO-F01.U1, PRO-F01.U2 | Screen PRO-S01, return to the starting task, hand-over to SKL-F02 and CAR-F01 | PRO-W10, PRO-W02 | PRO-F01.A1, PRO-F01.A2, PRO-F01.A4 | 10 people start; time and drop-off per step recorded with consent | M |
| PRO-W12 | PRO-K02 | PRO-F03.U1, PRO-F03.U2 | Import pipeline: scan result, isolated reading by rules, text recognition, skipped data, clean-up (PRO-E11, PRO-P15, PRO-P16, PRO-P19) | PLT-F06, PRO-W02 | PRO-F03.A3, PRO-F03.A4, PRO-F03.A6 | Set of 100 consented or invented résumés in English and Hindi; share of right fields reported | L |
| PRO-W13 | PRO-K02 | PRO-F03.U1 | Matching with existing entries, decisions and saving all or none (PRO-P17, PRO-P18) | PRO-W12 | PRO-F03.A1, PRO-F03.A2, PRO-F03.A5 | Same file imported twice adds nothing unasked | M |
| PRO-W14 | PRO-K02 | PRO-F03.U1, PRO-F03.U2 | Screens PRO-S04 and PRO-S05 | PRO-W13 | PRO-F03.A1 | Task test: people find a planted reading mistake | M |
| PRO-W15 | PRO-K02 | PRO-F03.U1 | AI reading for difficult layouts, from R2, with consent, same review, and hostile-file tests | PRO-W13, PLT-F07 | PRO-F03.A3 | Files with hidden instructions change nothing | M |
| PRO-W16 | PRO-K03 | PRO-F04.U1, PRO-F04.U2 | PRO-E05 and PRO-E06, drafts, final versions, use list from JOB (PRO-P20, PRO-P21, PRO-P22, PRO-P23, PRO-P24, PRO-P25, PRO-P26); unarchive (PRO-P23) and removal of unused versions (PRO-P26) | PRO-W02 | PRO-F04.A1, PRO-F04.A2, PRO-F04.A3, PRO-F04.A6 | A direct write to a final version fails in the store | L |
| PRO-W17 | PRO-K03 | PRO-F04.U1 | File making: tagged PDF, DOCX and text in Latin and Devanagari (PRO-P27) | PRO-W16, PLT-F06 | PRO-F04.A5 | PDF checker and screen reader; copy text and compare | L |
| PRO-W18 | PRO-K03 | PRO-F04.U1, PRO-F04.U2 | Screens PRO-S06 and PRO-S07 with change list and requirement list | PRO-W16, PRO-W17 | PRO-F04.A1, PRO-F04.A3, PRO-F04.A7 | Task test: make two variants and name the one that was sent | L |
| PRO-W19 | PRO-K03 | PRO-F04.U1 | AI rewording from R2 with a fact check before display | PRO-W18, PLT-F07 | PRO-F04.A4 | Set of drafts with planted numbers, names and skills; all caught or reported | M |
| PRO-W20 | PRO-K04 | PRO-F07.U1, PRO-F07.U2 | PRO-E08, operations PRO-P35, PRO-P36, PRO-P37, consent link, ending job, event PRO-V04 | PRO-W05, IDN-W24 | PRO-F07.A3, PRO-F07.A5 | Withdraw consent and see the state turn off in the same step | M |
| PRO-W21 | PRO-K04 | PRO-F07.U2 | Hidden employers: proposals from current jobs, organization groups, agency clients, one filter for REC and PLT | PRO-W20, ORG-F01; agencies with REC-F13 | PRO-F07.A1, PRO-F07.A2, PRO-F07.A4, PRO-F07.A6 | Security test over results, counts, suggestions and alerts | L |
| PRO-W22 | PRO-K04 | PRO-F07.U1, PRO-F07.U2 | Screen PRO-S12 with limits text and preview | PRO-W20, PRO-W21, PRO-W07 | PRO-F07.A5, PRO-F07.A6 | People repeat in their own words what hiding cannot do | M |
| PRO-W23 | PRO-K05 | PRO-F08.U1, PRO-F08.U2 | PRO-E09 and operations PRO-P38, PRO-P39, PRO-P40, PRO-P41, PRO-P42; mutual label; reactions to block, erasure and moderation | SOC-F01, PRO-W05 | PRO-F08.A1, PRO-F08.A2, PRO-F08.A4, PRO-F08.A5 | Each state reached; no SKL evidence appears | M |
| PRO-W24 | PRO-K05 | PRO-F08.U3 | References shared with one application, with opening log (PRO-P43) | PRO-W23, JOB-F05 | PRO-F08.A3 | A second employer finds no sign of it | S |
| PRO-W25 | PRO-K05 | PRO-F08.U1, PRO-F08.U2, PRO-F08.U3 | Screens PRO-S13 and PRO-S14 | PRO-W23, PRO-W24 | PRO-F08.A1, PRO-F08.A2 | Task test from both sides | M |
| PRO-W26 | PRO-K05 | PRO-F09.U1, PRO-F09.U2 | PRO-E10: recording by setting, daily keys, group limits, totals, clean-up; PRO-P44 and PRO-P45 | PRO-W08, PLT-F09 | PRO-F09.A1, PRO-F09.A2, PRO-F09.A3, PRO-F09.A4 | Privacy review tries to name a private visitor from stored data | M |
| PRO-W27 | PRO-K05 | PRO-F09.U1, PRO-F09.U2 | Screen PRO-S15 with definitions and tables | PRO-W26 | PRO-F09.A3 | Figures equal a hand count of a test week | S |
| PRO-W28 | PRO-K06 | PRO-F10.U1, PRO-F10.U2 | Translations: storage, fall-back, out-of-date mark, machine draft (PRO-P46, PRO-P47, PRO-P48, PRO-P49), language in search | PRO-W05, PLT-F07, PLT-F12 | PRO-F10.A1, PRO-F10.A2, PRO-F10.A3 | Native readers check Hindi and one right-to-left language | M |
| PRO-W29 | PRO-K06 | PRO-F10.U1, PRO-F10.U2 | Screen PRO-S16 and language switch on PRO-S10 | PRO-W28 | PRO-F10.A1 | Screen reader changes voice with the language | S |
| PRO-W30 | PRO-K01 | PRO-F05.U1 | Named shares (PRO-E12, PRO-P53, PRO-P54, PRO-P55) | PRO-W05 | PRO-F05.A7 | Named and other reader compared | S |
| PRO-W31 | PRO-K05 | PRO-F08.U1, PRO-F08.U3 | Revoke a shared reference and cancel a request (PRO-P51, PRO-P52) | PRO-W24 | PRO-F08.A6, PRO-F08.A7 | Employer reads again after revoke | S |
