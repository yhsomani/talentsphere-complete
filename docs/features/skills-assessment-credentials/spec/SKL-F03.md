# SKL-F03 Evidence ledger

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

The ledger is what makes the platform different, so it accepts facts only from the domain that owns them. Nobody, including staff, can type in evidence.

| Aspect | Specification |
| --- | --- |
| Objective | Keep every proof behind a skill or claim with source, date, conditions, strength, status and history |
| Users | All individuals (owners); employers and institutions (readers by permission); producing domains |
| User story | SKL-F03.U1 As a job seeker, I want to see each proof and choose who sees it, so that I control my record.<br>SKL-F03.U2 As a recruiter, I want to know how a skill was proven and when, so that I can decide whether to test again.<br>SKL-F03.U3 As a person, I want to contest a wrong record, so that it does not harm me |
| Preconditions | The source is a registered producer. The subject person exists |
| Trigger | A producer's event from the derivation table; a status event from the source; the daily expiry job |
| Main flow | 1. A producer publishes a fact with the person, skills, source ID, conditions and dates.<br>2. SKL checks the producer, finds the derivation rule and sets the level.<br>3. SKL writes one evidence record per skill or claim and links it to the person skill if listed.<br>4. SKL-V01 is sent.<br>5. The owner gets a notice and chooses visibility.<br>6. A permitted reader opens the skill and sees source type, issuer, date, conditions, level, freshness and status |
| Alternative flows | The source is suspended: the evidence becomes `suspended` and stops counting. The source is corrected: a new record supersedes the old. The owner contests: the ledger opens the right path (dispute in CRD, regrade in ASM, or a report in TRS) and shows its progress |
| Result | One true current state per proof, and a history that is never rewritten |
| Rules | SKL-B08, SKL-B09, SKL-B10, SKL-B12, SKL-B13, SKL-B14, SKL-B16 |
| Input | Producer event; visibility choice; contest reason |
| Output | Evidence list and detail; proof level; public and recruiter views |
| Permissions | Owner reads all. Others read what the owner made visible, or what was frozen in an application the owner sent. `skills.evidence.revoke`, with a reason and a second person, for policy cases |
| Validation | Known producer, source type and derivation rule. `valid_until` after `occurred_on`. One record per source, source version, subject and person |
| Errors | An unknown combination is stored in the producer's failure queue, not guessed. The owner sees "This proof can't be opened right now", never a wrong level |
| Edge cases | The event arrives twice: one record. The revocation arrives before the issue event: the later issue event creates a record that is already revoked. Two accounts of one person were merged: evidence follows the surviving account. An application snapshot shows the state at the time of applying and the current state |
| Depends on | SKL-F02 |
| Integrations | INT-02, INT-05, INT-07, INT-13, INT-14, INT-26, INT-32, INT-33, INT-44; SKL-V01, SKL-V02, SKL-V05 |
| Screens / Data / API | SKL-S02 / SKL-E05 / SKL-P10, SKL-P11, SKL-P12, SKL-P13, SKL-P14, SKL-P34 |

| ID | The system must |
| --- | --- |
| SKL-F03.R1 | Create evidence only from a registered producer's event and set the level from the derivation table, ignoring any level sent by the producer |
| SKL-F03.R2 | Store subject, source type, source ID, issuer, date, conditions, level, valid-until date and derivation rule version on every record |
| SKL-F03.R3 | Keep exactly one record per person, subject, source and source version, however often the event is delivered |
| SKL-F03.R4 | Move evidence to suspended, expired, superseded or revoked within 60 seconds of the source event, and send the matching event |
| SKL-F03.R5 | Refuse any change to the facts of a record; only status, visibility and supersession may change |
| SKL-F03.R6 | Show the reason category of a revoked item only to the owner. Other people no longer see the item; an employer that received it in an application sees "No longer valid" and the date |
| SKL-F03.R7 | Give the owner a link to the correct dispute path from every item |
| SKL-F03.R8 | Never write a failed attempt, a private score or an open integrity review as evidence |
| SKL-F03.R9 | On account erasure, delete the person's evidence and send SKL-V02 with reason `erased` |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SKL-F03.A1 | Given a course completion without graded work, when LRN-V03 arrives with a requested level E3, then evidence is stored as E1 | SKL-F03.T1 | integration |
| SKL-F03.A2 | Given the same ASM-V02 event is delivered three times, when processing ends, then one evidence record exists | SKL-F03.T2 | integration |
| SKL-F03.A3 | Given a skill with E4 and E2 proof, when the E4 source is revoked, then the proof level becomes E2 within 60 seconds and REC receives SKL-V02 | SKL-F03.T3 | integration |
| SKL-F03.A4 | Given a verified employment without confirmed skills, when CRD-V03 arrives, then the claim has E4 evidence and no skill level changes | SKL-F03.T4 | integration |
| SKL-F03.A5 | Given an attempt was failed, when the ledger is read by anyone, then the attempt does not appear | SKL-F03.T5 | security |
| SKL-F03.A6 | Given a revocation arrives before its issue event, when the issue event arrives, then the record ends as revoked | SKL-F03.T6 | integration |
| SKL-F03.A7 | Given a person without permission guesses an evidence ID, when they request it, then the answer is 404 | SKL-F03.T7 | security |
