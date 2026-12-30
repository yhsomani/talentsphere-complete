# FRL-F04 Contracts and milestones

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

> **Proposed, not approved:** GAP-445 sets what a restricted party can still do, and when timers pause. See the [gap register](../../../01-product/GAP_REGISTER.md#5-proposed-product-behaviour). The requirements below are unchanged.

| Aspect | Specification |
| --- | --- |
| Objective | Give both parties one agreed scope, a visible path from delivery to acceptance and a fair answer when either is late |
| Users | Freelancers, clients, members of a client organization who may accept work |
| User story | **FRL-F04.U1** As a freelancer, I want acceptance criteria fixed before I start.<br>**FRL-F04.U2** As a client, I want to ask for changes within the agreed rounds.<br>**FRL-F04.U3** As a freelancer, I want silence to lead to acceptance after fair notice.<br>**FRL-F04.U4** As either party, I want to change or end the contract without a fight |
| Preconditions | A selected proposal or a requested package |
| Trigger | A contract draft is opened |
| Main flow | 1. The parties complete scope, milestones, acceptance period, change rounds, client input, rights and confidentiality.<br>2. One signs a version; the other signs the same version. The contract is `active` (FRL-V01).<br>3. The client secures milestone 1 (FRL-F05).<br>4. The freelancer works and delivers files or links with a note for each criterion.<br>5. The client accepts, or asks for changes and names the criterion that is not met.<br>6. On acceptance the money is released (FRL-V02).<br>7. After the last milestone the client confirms skills and disclosure; the contract is `completed` (FRL-V03) |
| Alternative flows | **Silent client:** reminders at delivery, half-time and 48 and 24 hours before the end; then automatic acceptance under FRL-B11.<br>**Late freelancer:** options of FRL-B13.<br>**Late client:** options of FRL-B14.<br>**Change request:** price, scope, date or a new milestone.<br>**Partial release:** either proposes a split; both sign.<br>**End early:** one party proposes an amount for work done; the other accepts, or after 14 days (config) without agreement a dispute opens while money is held. When no money is held, no payment is in progress and no delivery waits, either party ends the contract alone after 14 days (config) without an answer |
| Result | A completed or ended contract with final milestones |
| Rules | FRL-B06, FRL-B07, FRL-B08, FRL-B09, FRL-B10, FRL-B11, FRL-B12, FRL-B13, FRL-B14, FRL-B15, FRL-B21, FRL-B22, FRL-B25 |
| Input | Fields of FRL-S09, FRL-S11 and FRL-S12 |
| Output | Signed contract, milestone timeline, delivery history, change history, printable copy |
| Permissions | Read: `freelance.contract.read`. Sign: `freelance.contract.accept` with step-up. Deliver: `freelance.milestone.submit`. Accept: `freelance.milestone.accept` with step-up |
| Validation | 1 to 20 milestones, each with price, date and 1 to 10 criteria; delivery at most 20 files or links; a change request names what changes |
| Errors | Acceptance of an unfunded milestone: "This milestone has no secured money yet". Late signature on an old version: "The terms changed. Read version 3" |
| Edge cases | Accept and automatic acceptance at the same moment: one result. The client deletes the account: held money and duties are settled first. The person who may accept leaves the organization: the owner is asked to name another before the period ends; the period does not stop. A file fails the safety scan: the delivery does not count until replaced. Where the required notices did not all go out, the period is extended once and then staff decide. Where both sides stay silent, a dispute is opened automatically before the holding limit and staff decide it. |
| Depends on | FRL-F03 |
| Integrations | INT-31, INT-32; consumes PLT-V01, PLT-V02, ORG-V03; produces FRL-V01, FRL-V02, FRL-V03 |
| Screens / Data / API | FRL-S09, FRL-S10, FRL-S11, FRL-S12, FRL-S16, FRL-S19 / FRL-E04, FRL-E05, FRL-E06, FRL-E07 / FRL-P23, FRL-P24, FRL-P25, FRL-P26, FRL-P27, FRL-P28, FRL-P29, FRL-P30, FRL-P31, FRL-P32, FRL-P35, FRL-P36, FRL-P37, FRL-P38 |

#### Clauses that the parties choose

| Matter | Choices | Default |
| --- | --- | --- |
| Rights in the work | Pass to the client on release · freelancer keeps them and grants a licence for a stated use · published under a named open licence · own text | Pass to the client on release |
| Earlier material | Freelancer lists what they bring and keeps | Empty list |
| Portfolio use | Allowed · allowed after a date · not allowed | Allowed after completion |
| Confidentiality | None · mutual, for 1 to 5 years · own text | None |
| Client disclosure | Named · "Client in (industry)" · not mentioned | Asked at completion |

| ID | The system must |
| --- | --- |
| FRL-F04.R1 | activate a contract only when both parties signed the same version, and freeze that version |
| FRL-F04.R2 | record each delivery with time, criteria notes and files, and start the acceptance period when the last file has passed the scan |
| FRL-F04.R3 | send reminders at delivery, at half-time, and 48 and 24 hours before the end, and record whether each was delivered |
| FRL-F04.R4 | accept automatically only under FRL-B11, exactly once, and state this on the record |
| FRL-F04.R5 | ask the client to name the unmet criterion when changes are requested, and count the rounds |
| FRL-F04.R6 | apply an accepted change as a new contract version and leave earlier milestones unchanged |
| FRL-F04.R7 | move due dates by the number of days by which agreed client input was late |
| FRL-F04.R8 | offer both parties the actions of FRL-B13 and FRL-B14 on the day they become available |
| FRL-F04.R9 | publish FRL-V03 only with skills that the client confirmed and the disclosure that the client chose |
| FRL-F04.R10 | let each party download the signed contract and its history in a printable form |
| FRL-F04.R11 | when no money is held, no payment is in progress and no delivery waits, let either party end the contract as `ended_early` once an end request has had no answer for 14 days (config), cancel the planned milestones and open no dispute |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| FRL-F04.A1 | Given both signed version 2, when activation runs, then the contract is `active`, version 2 is frozen and FRL-V01 is published once | FRL-F04.T1 | integration |
| FRL-F04.A2 | Given a delivery with four delivered reminders and no answer, when 14 days pass, then the milestone is accepted with `accepted_by` = automatic | FRL-F04.T2 | integration |
| FRL-F04.A3 | Given every reminder failed to be delivered, when the period ends, then it is extended by 3 days and a support task exists | FRL-F04.T3 | integration |
| FRL-F04.A4 | Given the client accepts at the second the period ends, when both paths run, then one acceptance and one release exist | FRL-F04.T4 | integration |
| FRL-F04.A5 | Given an open change request, when 7 days pass, then it is `expired` and the terms are unchanged | FRL-F04.T5 | unit |
| FRL-F04.A6 | Given a member without `freelance.milestone.accept`, when they accept for the client, then 403 is returned and no money moves | FRL-F04.T6 | security |
| FRL-F04.A7 | Given client input 4 days late, when it arrives, then the due date moves by 4 days and both see why | FRL-F04.T7 | unit |
| FRL-F04.A8 | Given an active contract with only planned milestones, when an end request has no answer for 14 days and the requester ends it, then the contract is `ended_early` and no dispute exists | FRL-F04.T8 | integration |
