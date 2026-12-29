# TRS-F04 Fraud and abuse detection

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

Detection finds patterns; people decide. A signal is written so that a reviewer can check it, for example "This post asks for a payment: sentence 4", and not as a bare score.

| Signal group | Signals used | What it may cause without a person |
| --- | --- | --- |
| Fake job | Fee, deposit or purchase asked; pay above 3 times the normal range for the role (config); contact moved to a free mail address or chat application; organization domain younger than 90 days; text copied from another employer; many posts in a short time; overseas job without a recruiter registration number (assumption for counsel) | Post held for review; the lead is alerted after 24 hours (config) |
| Fake person | Same photo or text on several accounts; many accounts from one device; sudden change of name and photo; mass outreach; failed identity check | New outreach limited to 5 a day; identity check offered |
| Account takeover | IDN-V07 followed by changed contact and payout details | Payout change held for 72 hours; the person warned on old contacts |
| Payment abuse | Many cards on one account; card tests with small amounts; seller buys own item; refund after full use; coupon farming | Payment or payout held through PAY |
| Review fraud | Reviews between linked accounts; burst of reviews; same text | Review left out of the average until reviewed |
| Engagement abuse | Rings that react or endorse each other; bought followers; vote bursts | Effect on counts paused |
| Assessment abuse | One device for several candidates; shared answers; leaked items (from ASM) | None; ASM decides on integrity |

| Aspect | Specification |
| --- | --- |
| Objective | Find deception early and keep the cost to honest people low |
| Users | Trust analysts; indirectly everyone |
| User story | TRS-F04.U1 As a trust analyst, I see which signals point at an employer and why.<br>TRS-F04.U2 As an honest new employer, I learn that my post is in review, why, and until when.<br>TRS-F04.U3 As a job seeker, I am warned before I pay or send documents. |
| Preconditions | Signal rules approved in configuration; event streams available |
| Trigger | A post is submitted, an account acts, money moves, a review is written, or a daily pattern search runs |
| Main flow | 1. A rule or model produces a signal with source, explanation, confidence and expiry.<br>2. The system combines the signals of a subject into a review priority.<br>3. At the hold limit it applies a temporary hold, opens a case and tells the person what is needed.<br>4. An analyst looks at the linked accounts, confirms or dismisses each signal and decides the case. |
| Alternative flows | a. **Clear false positive:** hold lifted, the person told, and the rule marked.<br>b. **Ring:** the analyst opens a linked case for up to 200 accounts, with one decision for each account.<br>c. **Hold time over:** the hold lifts by itself and the case stays open with an alert. A job post held before publication stays unpublished and the lead is alerted. |
| Result (postconditions) | Signals resolved; rule quality measured; people protected or released |
| Rules (IDs) | TRS-B01, TRS-B13, TRS-B14, TRS-B20 |
| Input | Events, device and network class, text patterns, transaction links |
| Output | Risk signals, holds, warnings in job pages, threads and checkout |
| Permissions | `trust.signal.read` to read, with `trust.case.decide` to resolve; `trust.rule.manage` for rules; `jobs.posting.review` to release a held post |
| Validation | A rule needs an owner, a plain explanation, a test on past cases and an expected false-positive rate before it can hold anything |
| Errors (user-visible outcome) | Held post: "We are checking this post before it goes live. You will hear from us by 14:00 tomorrow." with a way to add proof |
| Edge cases | Shared computers in a college laboratory or cyber café (a device signal counts only with another signal); agencies that post the same text for several clients; a mass hiring day; families that share a phone |
| Depends on | TRS-F02 |
| Integrations (INT and event IDs) | INT-35, INT-49; consumes IDN-V01, IDN-V07, JOB-V01, SOC-V02, MSG-V01, PAY-V01; produces TRS-V01 for holds; INT-59 |
| Screens / Data / API (IDs) | TRS-S04, TRS-S05, TRS-S08 / TRS-E02, TRS-E05 / TRS-P18, TRS-P19 |

| ID | The system must |
| --- | --- |
| TRS-F04.R1 | Store source, rule version, explanation, confidence (low, medium, high) and expiry of at most 180 days (config) with each signal |
| TRS-F04.R2 | Check a new job post before publication within 60 seconds and either release it or hold it with a stated review time |
| TRS-F04.R3 | Lift every automatic hold after its time limit unless a person has confirmed it. Exception: a job post held before publication stays unpublished until a named person decides (JOB-B07, CF-82). The block on sessions with minors of MNT-B20 is the other exception |
| TRS-F04.R4 | Refuse a rule that reads an attribute listed in TRS-B13 |
| TRS-F04.R5 | Measure confirmed, dismissed and expired shares for each rule, and switch a rule to "observe only" when over 40% of its holds in 30 days are dismissed (config) |
| TRS-F04.R6 | Compare hold rates between new and established, small and large organizations each month and show differences over 20% (config) to the lead |
| TRS-F04.R7 | Warn a job seeker in the job page or thread when the text asks for money, identity documents or a move to another channel, with a report link |
| TRS-F04.R8 | Never show a signal to an employer, recruiter or other member, and never pass one to REC, CAR or search ranking |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| TRS-F04.A1 | Given a post that asks for a "registration fee", when it is submitted, then it is held, a case opens and the employer sees the reason and a review time | TRS-F04.T1 | integration |
| TRS-F04.A2 | Given a post held before publication that nobody reviewed, when 24 hours pass, then the post stays unpublished, the lead is alerted and the employer sees a new review time | TRS-F04.T2 | integration |
| TRS-F04.A3 | Given 30 students on one laboratory computer, when they register, then a shared device alone causes no hold | TRS-F04.T3 | unit |
| TRS-F04.A4 | Given a rule that refers to gender or home region, when it is proposed, then it is refused | TRS-F04.T4 | unit |
| TRS-F04.A5 | Given a recruiter, when they request a candidate through any API, then no risk signal is present | TRS-F04.T5 | security |
| TRS-F04.A6 | Given a signal of high confidence, when no person has acted, then no account is closed and no payment is cancelled | TRS-F04.T6 | integration |
