# TRS-F02 Moderation cases

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

> **Proposed, not approved:** GAP-443 adds child-safety and emergency disclosure, and GAP-445 rights under a restriction. See the [gap register](../../../01-product/GAP_REGISTER.md#5-proposed-product-behaviour). The requirements below are unchanged.

| Aspect | Specification |
| --- | --- |
| Objective | One fair, timely and explained decision for each concern |
| Users | Moderators, trust analysts, content reviewers, the person affected |
| User story | TRS-F02.U1 As a moderator, I get the most urgent case that fits my skills and language.<br>TRS-F02.U2 As a moderator, I see the evidence, context, history and policy in one place.<br>TRS-F02.U3 As the person affected, I receive a notice with reasons.<br>TRS-F02.U4 As a quality lead, I measure agreement between reviewers.<br>TRS-F02.U5 As a moderator, I am protected from more harmful material than I need to see. |
| Preconditions | Staff session with step-up; permission `trust.case.decide`; no conflict of interest |
| Trigger | A report, a risk signal, a lawful order, an escalation from a community, a link check in MSG, or ASM-V04 with a suspected leak |
| Main flow | 1. The queue orders cases by time left to the next target, then severity.<br>2. The moderator claims a case for 30 minutes (config); activity renews the claim.<br>3. They read the evidence, context and earlier decisions on the subject.<br>4. They may ask the author or the reporter for information; the case waits at most 72 hours.<br>5. They select policy clause, facts and action. The system shows actions allowed for this severity and history.<br>6. They check the notice in the person's language and save.<br>7. TRS publishes the action. The owning domain applies it and confirms.<br>8. The person and the reporters are told. |
| Alternative flows | a. **Second person:** a permanent sanction waits in approvals; a temporary suspension applies meanwhile.<br>b. **Not a policy matter:** the case moves to support, FRL dispute or ASM review with a note.<br>c. **Lawful order:** `staff_privacy` checks the order first.<br>d. **Copies:** one decision covers up to 500 matching copies after the moderator has seen the match groups.<br>e. **Quality check disagrees:** the case reopens, and the outcome is corrected if the first decision was wrong. |
| Result (postconditions) | Decision, action, notice and audit entry exist; the subject has the decided state in every surface |
| Rules (IDs) | TRS-B01, TRS-B03, TRS-B05, TRS-B06, TRS-B07, TRS-B08, TRS-B10, TRS-B11, TRS-B12, TRS-B26, TRS-B30 |
| Input | Policy clause, facts, action, duration, notice text, internal note |
| Output | Notice with reasons; TRS-V01; statistics |
| Permissions | `trust.case.read`, `trust.case.assign`, `trust.case.decide`, `trust.action.reverse`, `trust.quality.review`; limits by action as in the catalogue |
| Validation | Facts 50 to 4,000 characters; a clause of the policy version in force when the conduct took place; duration inside the allowed range |
| Errors (user-visible outcome) | Claimed by another: "Another reviewer is working on this case" with a read-only view. Owner domain cannot apply: the case shows "Not applied yet", retries and alerts the on-call person after 5 minutes. |
| Edge cases | Author erases the account during a case; nobody on shift reads the language (labelled translation, then a language specialist); the subject belongs to a private assessment; the policy changed after the conduct |
| Depends on | TRS-F01, TRS-F06 |
| Integrations (INT and event IDs) | INT-35, INT-40; produces TRS-V01, TRS-V02; consumes ASM-V04, FRL-V04, IDN-V07 |
| Screens / Data / API (IDs) | TRS-S02, TRS-S03, TRS-S04, TRS-S05, TRS-S07 / TRS-E02, TRS-E03 / TRS-P04, TRS-P07, TRS-P08, TRS-P09, TRS-P10, TRS-P11, TRS-P12, TRS-P13, TRS-P16, TRS-P17, TRS-P69, TRS-P70 |

| ID | The system must |
| --- | --- |
| TRS-F02.R1 | Order the queue by the nearest unmet target, and alert the on-call person when 50% and 80% of an S0 or S1 clock has passed |
| TRS-F02.R2 | Preserve content, author ID, times, versions, 10 context items before and after, and file hashes as evidence, readable only inside the case |
| TRS-F02.R3 | Refuse a decision without clause, facts, action, duration and notice |
| TRS-F02.R4 | Deliver the notice in app and by email within 5 minutes, with the content concerned, clause, reason, whether software helped to find it, duration, effect and appeal link |
| TRS-F02.R5 | Allow only one active claim on a case, and refuse a save based on an outdated version |
| TRS-F02.R6 | Track each action until the owning domain confirms, retry on failure, alert after 5 minutes without confirmation, and hide the subject by the block list meanwhile |
| TRS-F02.R7 | Draw the quality sample at random each day by the rates in TRS-B10, and report agreement by reason, language and reviewer experience |
| TRS-F02.R8 | Apply the exposure limits of TRS-B11, and never use a reviewer's opt-out or exposure data in performance views |
| TRS-F02.R9 | Refuse access to a case when TRS-B12 applies, and write the refused attempt to the audit log |
| TRS-F02.R10 | End a timed action at its end time without staff work and tell the person |
| TRS-F02.R11 | Keep a block record (TRS-E16) of the proved contacts of a permanently banned account for 24 months (config; pending counsel confirmation), disclose this in the ban notice, match it at registration, refuse with an appeal link and keep nothing else (GAP-449) |
| TRS-F02.R12 | Let the author of content hidden until changed submit a corrected version, have a reviewer restore or refuse it with a reason, and stop the action clock while the review waits (GAP-450) |
| TRS-F02.R13 | Mark a case overdue when a target passes, escalate it to the queue lead and tell the reporter that review is still open with a new date (GAP-460) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| TRS-F02.A1 | Given an S1 case with 5 minutes left and an S0 case with 40 minutes left, when a moderator asks for work, then the S1 case comes first and both are marked urgent | TRS-F02.T1 | unit |
| TRS-F02.A2 | Given a decision without a policy clause, when it is saved, then it is refused with the missing field named | TRS-F02.T2 | API |
| TRS-F02.A3 | Given a removal decision on a job post, when it is saved, then the post is gone from the page, search and alerts within 10 seconds and the case closes only after JOB confirms | TRS-F02.T3 | E2E |
| TRS-F02.A4 | Given a proposed ban, when the proposer tries to approve it, then the system refuses and the account stays suspended meanwhile | TRS-F02.T4 | security |
| TRS-F02.A5 | Given two moderators on one case, when both save, then one decision is stored and the other person sees the conflict | TRS-F02.T5 | integration |
| TRS-F02.A6 | Given a moderator who is connected to the reported person, when they open the case link, then access is refused and logged | TRS-F02.T6 | security |
| TRS-F02.A7 | Given a suspension for 7 days, when it ends, then full use returns and a notice is sent without staff work | TRS-F02.T7 | integration |
| TRS-F02.A8 | Given a banned person's proved email, when someone registers with it, then registration is refused and the appeal link is shown | TRS-F02.T8 | integration |
| TRS-F02.A9 | Given content hidden until changed, when the author submits a fix that meets the policy, then the reviewer restores it and the author is told | TRS-F02.T9 | E2E |
| TRS-F02.A10 | Given a case past its target, when the clock job runs, then it is overdue, escalated and the reporter has one update | TRS-F02.T10 | integration |
| TRS-F02.A11 | Given a resubmission that waits, when the hide reaches its end time, then the time does not run until the reviewer decides, and a refusal gives a reason | TRS-F02.T11 | integration |
