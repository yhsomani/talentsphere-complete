# Trust, safety, administration and platform services

This file specifies two domains. **Trust, safety and administration (TRS)** receives reports, decides cases, hears appeals, looks for fraud, supports people, and governs what staff may do. **Platform services (PLT)** carries what every other domain needs: notifications, the home view, search, suggestions, files, AI, offline use, analytics, partner access, calendars, languages, help and mobile apps. Neither domain owns the content that it moderates or carries. All numbers marked (config) are starting assumptions held in platform configuration.

Behaviour that a review proposes but the owner has not accepted is not in this file. It is listed in the [gap register](../../01-product/GAP_REGISTER.md#5-proposed-product-behaviour).

## TRS: Trust, safety and administration

The platform is useful only if a job is real, a person is who they say, and a decision can be explained. TRS turns a concern into one recorded decision that every surface obeys, and gives the person affected a reason and a way to contest it. It also limits the platform's own staff: each access has a reason, an end and a record.

TRS decides policy outcomes. The domain that owns the subject carries them out. TRS does not rank content, does not settle an assessment integrity finding (ASM), does not decide a work dispute between client and freelancer (FRL) and does not judge hiring quality (REC). Moderation inside one community belongs to its owners (COM) until a matter breaks platform policy.

### TRS business rules

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| TRS-B01 | A person makes every lasting decision. Automation may only hold, hide or slow something for at most 72 hours (config), and always opens a case. Three named exceptions: a job post held before publication stays unpublished until a named person decides (JOB-B07), and the block on sessions with people under 18 after a safeguarding report about a mentor has no automatic end and stays until a named person with `mentorship.safeguarding.handle` decides (MNT-B20), and content hidden as `child_safety` or `intimate_image` stays hidden until a named person decides | Errors by software must not become sanctions |
| TRS-B02 | The reported person never learns who reported them. A notice says "a report" even when only one person could have made it | Protects reporters from retaliation |
| TRS-B03 | The reason code sets the first severity and the response clock. Anyone on the case may raise severity. Lowering it needs a written reason. The clock never restarts | Prevents quiet delay |
| TRS-B04 | Reports about the same subject join its open case. The number of reports raises priority and never decides the outcome | Mass reporting must not work as a weapon |
| TRS-B05 | The reported content, its context and its versions are preserved within 60 seconds of a report, and stay available to the case after the author edits or deletes them | A decision needs the facts as reported |
| TRS-B06 | A decision names the policy clause, the facts relied on, the action, its duration and the appeal route. Without them it cannot be saved | Fairness; a statement of reasons is also reported as a duty in some regions (assumption for counsel) |
| TRS-B07 | The mildest action that ends the harm is chosen. Going straight to suspension needs severity S0 or S1, or two upheld decisions in 12 months (config) | Proportion |
| TRS-B08 | Permanent removal of an account or organization needs two different staff members and is never proposed by software | Irreversible effect on a career or a business |
| TRS-B09 | A person has 30 days (config) to appeal a decision, once per decision. The reviewer had no part in the case. The target answer time is 7 days (config) | Independent review |
| TRS-B10 | 5% of ordinary decisions, 20% of decisions by staff in their first 60 days and 100% of permanent sanctions are checked by a second reviewer who does not see the first outcome until they have recorded their own (config) | Quality that can be measured |
| TRS-B11 | Graphic material is blurred, grey and muted until the reviewer opens it. A reviewer spends at most 4 hours a day (config) in graphic queues, gets a break prompt every 50 minutes and can leave a graphic queue without giving a reason | Moderator welfare |
| TRS-B12 | No staff member may open a case about themselves, a connection, a former employer of the last 24 months, or a person they have reported | Conflict of interest |
| TRS-B13 | A risk signal states its source, meaning, confidence and expiry. It never uses religion, caste, gender, disability, health, politics, sexual orientation, language, name or home region | Signals must be explainable and lawful |
| TRS-B14 | A risk signal can hold a job post, a payout or a new account's outreach for review. It can never reject a candidate, close an account or cancel a payment | Limits the cost of a false positive |
| TRS-B15 | Support staff see account data only through an open ticket, with the person's consent, for at most 60 minutes (config), read-only unless the person agrees to an assisted change | Least privilege |
| TRS-B16 | Nobody can sign in as another person. There is no silent impersonation. An assisted session shows a banner to the person and records every view | Trust in the platform |
| TRS-B17 | The two-person list below cannot be bypassed. The requester cannot approve, and a request expires after 24 hours (config) | Separation of duties |
| TRS-B18 | Audit entries can be added and read, never changed or removed before their retention ends. Each entry carries the hash of the one before it, and the chain is checked every day | Tamper evidence |
| TRS-B19 | Every setting has a type, allowed range, owner, description, reason for change and history. A value outside its range is refused. Any earlier version can be restored in one action | Safe operation without a release |
| TRS-B20 | Every change of a live setting needs a second person; only a rollback to the last approved value may be approved afterwards, within 24 hours (config). A critical setting (money, retention, sanctions, age, consent, AI policy, sign-in, limits that protect people) also needs a consulted specialist named in the request: `staff_finance`, `staff_privacy` or `staff_security` | Damage control |
| TRS-B21 | A feature flag has an owner and an expiry of at most 180 days (config). Switching on or widening a flag needs a second person; switching off needs none. A flag cannot switch off an access check, a consent check, audit or reporting | Flags must not become hidden policy |
| TRS-B22 | Two accounts are merged only when the same person proves control of both. A merge can be undone for 30 days (config) | One account per person without account theft |
| TRS-B23 | Data requests are answered within 30 days (config). Requests from a new device or after a changed contact detail wait for an identity check first | Assumption for counsel; prevents theft of data by request |
| TRS-B24 | A legal hold names the records, the reason and the reviewer, and is reviewed every 180 days (config). The person is told unless the law forbids it | Holds must not become endless storage |
| TRS-B25 | A transparency report is published every 6 months (config). Counts under 10 are shown as "fewer than 10" | Public accountability with a privacy floor |
| TRS-B26 | When an organization is restricted, candidates keep their applications, learners keep paid access and credential holders keep verification. The organization alone loses the ability to act, and its running applications are paused (JOB-F06.R9). A permanent ban whose appeal time has ended, or the closing of an insolvent organization, ends undecided applications (JOB-F06.R10) | Innocent people must not pay |
| TRS-B27 | A block takes effect at once in both directions across profile, messages, invitations, bookings and suggestions, and is never disclosed. Contact needed for a running application, contract or booking continues only in its context thread, and the person is offered another contact | Safety first, without breaking obligations |
| TRS-B28 | Reporting in bad faith is itself a violation, but only after three reports closed as knowingly false in 90 days (config), decided by a person | Protects honest mistakes |
| TRS-B29 | Data is given to an authority only for a written, lawful and specific demand checked by privacy staff and approved by a second person. The narrowest set is given and counted in the transparency report | Protection against overreach |
| TRS-B30 | Protective action on an urgent report comes before a complete review. The full decision follows within the clock of its severity | Harm grows while a queue waits |

### TRS report reasons, severity and response targets

Clocks run all day, every day. They start when the report is received. "First action" is a protective step or a recorded reason for none. All values are (config). The 3-hour and 2-hour limits reflect duties reported for India after the 2026 rule change; they are an assumption, and counsel must confirm scope, the start of the clock and which complaints they cover.

| Reason code | What it covers | Severity | First action | Decision | Automatic protective step |
| --- | --- | --- | --- | --- | --- |
| `child_safety` | Sexual content with, or grooming of, a person under 18 | S0 | 1 hour | 24 hours | Hidden at once; account cannot contact anyone; specialist queue |
| `threat_to_life` | Credible threat, self-harm in progress, trafficking, forced labour | S0 | 1 hour | 24 hours | Alert to on-call; help resources shown to the reporter |
| `intimate_image` | Intimate image shared without consent, including made or altered images | S0 | 2 hours | 24 hours | Hidden at once; matching copies hidden |
| `lawful_order` | Order from a court or authorized government body | S0 | 3 hours | 3 hours | None before the order is checked |
| `impersonation` | Pretending to be another person or organization | S1 | 2 hours | 24 hours | Hidden when the impersonated person or a verified organization reports |
| `job_scam` | Fake job, fee for a job, theft of documents, forced purchase | S1 | 4 hours | 24 hours | Post held if two independent signals agree |
| `payment_fraud` | Stolen payment method, off-platform payment demand, false invoice | S1 | 4 hours | 24 hours | Payout hold through PAY |
| `harassment` | Threats, stalking, sexual harassment, targeted abuse | S1 | 4 hours | 24 hours | Contact between the two stopped |
| `hate_or_discrimination` | Attack on, or exclusion of, people for a protected characteristic, including in a job post | S1 | 4 hours | 24 hours | None |
| `privacy` | Private data shown without permission | S1 | 4 hours | 24 hours | Hidden when contact or identity data is detected |
| `assessment_leak` | Live test content or answers published or sold | S1 | 4 hours | 48 hours | Hidden; ASM told |
| `false_credential` | Invented degree, employment, certificate or skill proof | S2 | 24 hours | 72 hours | None; CRD asked to check |
| `fake_review` | Bought, exchanged, coerced or conflicted review | S2 | 24 hours | 72 hours | None |
| `manipulation` | Fake accounts, bought followers, vote or ranking abuse | S2 | 24 hours | 72 hours | Effect on counts paused |
| `intellectual_property` | Content used without right | S2 | 24 hours | 7 days | None; claim and counter-claim form |
| `misleading_ai` | Undeclared synthetic media that could deceive | S2 | 24 hours | 72 hours | Label "Reported as synthetic, under review" |
| `spam` | Repeated unwanted promotion | S3 | 72 hours | 7 days | Sender slowed down |
| `off_topic_or_quality` | Not relevant, or wrong information without harm | S3 | 72 hours | 7 days | None |
| `other` | Anything else, with text required | S2 | 24 hours | 72 hours | None |

### TRS decision catalogue

"Order" is the value of `action` in TRS-V01 that tells the owning domain what to do. Decisions without an order change nothing in another domain and reach the person as a notice.

| Action code | Effect | Duration | Order | Who may decide |
| --- | --- | --- | --- | --- |
| `no_violation` | Nothing changes; any protective step is lifted | None | None, or TRS-V02 for the step | `trust.case.decide` |
| `educate` | A message that explains the rule; no mark on the account | None | None | `trust.case.decide` |
| `warn` | A formal mark | 12 months | None | `trust.case.decide` |
| `label` | A visible label or added context | Until corrected | `label` | `trust.case.decide` |
| `hide_until_changed` | The content is hidden until the author fixes the named point | At most 30 days, then removed | `hide` | `trust.case.decide` |
| `remove` | The content is visible only to its author and in the case | Permanent | `remove` | `trust.case.decide` |
| `limit_reach` | Not suggested or listed; still available by link | 7, 30 or 90 days | `limit_reach` | `trust.case.decide` |
| `suspend_feature` | One capability is off, for example posting, messaging new people, publishing jobs, selling | 1 to 90 days | `suspend_feature` | `trust.case.decide` |
| `hold_payout` | Payouts wait; the reason and review date are shown | At most 30 days, renewable once | `suspend_feature` for payouts, carried out by PAY | `payments.payout.hold` |
| `revoke_verification` | A verified label or credential status is withdrawn | Until verified again | A call to the owner, ORG or CRD | `organizations.verification.decide` or `credentials.credential.revoke` |
| `suspend_account` | Read-only account; data export, running paid obligations, answering an open offer or interview (access control §3.1) and appeal stay open | 1 to 90 days | `restrict_account` with an end | `identity.account.restrict` |
| `restrict_organization` | The organization cannot publish, contact, issue or open candidate applications (JOB-F06.R9) | 1 to 90 days | `restrict_organization` with an end | `organizations.organization.restrict`, two people |
| `ban` | The account or organization is closed permanently and may not return. For an organization, undecided applications end after the appeal time (JOB-F06.R10) | Permanent | `restrict_account` or `restrict_organization` without an end | As above, two people (TRS-B08) |

### TRS actions that need two people

The second person holds the same permission, is not the requester and sees the exact change ([access control](../../02-architecture/ACCESS_CONTROL.md)). That document owns every permission named here.

| Action | Permission | Extra condition |
| --- | --- | --- |
| Permanent ban of a person or an organization; any restriction of an organization; closing an insolvent organization with evidence | `identity.account.restrict`, `organizations.organization.restrict` | A case decision exists |
| Publication of a changed setting | `trust.config.publish` | Specialist consulted for a critical setting (TRS-B20) |
| Switching on or widening a feature flag | `trust.flag.manage` | None |
| Publication of a policy document | `trust.policy.publish` | Counsel's reference recorded |
| Merge of two accounts | `identity.account.merge` | Proof of control of both |
| Grant of any staff role | `identity.staff_role.manage` | Nobody approves a role for themselves |
| Refund outside the automatic rule above INR 5,000 (config, PAY-F08.R6); any ledger correction | `payments.refund.approve`, `payments.ledger.adjust` | None |
| Emergency access without the person's consent | `trust.break_glass.use` | Security incident or danger to a person; review by `staff_privacy` within 2 working days |
| Access grant for a person who cannot sign in to consent | `trust.access_grant.request`, then `trust.access_grant.approve` | Basic account state only; the person is told |
| Export of more than 1,000 personal records | The export permission of the domain | Approved by `staff_privacy` |
| Start or release of a legal hold | `trust.legal_hold.manage` | None |
| Data given to an authority | `trust.grievance.handle` | Legal basis recorded |
| Publication of a transparency report | `trust.transparency.publish` | None |
| Change of a detection rule | `trust.rule.manage` | Test result attached |
| Replay of more than 1,000 events | `platform.event.replay` | None |
| A new AI provider, model, prompt or data class | `platform.ai_model.manage`, `platform.ai_policy.manage` | `staff_privacy` consulted for a data class |

### TRS life cycles

Report:

```mermaid
stateDiagram-v2
  [*] --> received
  received --> in_case: joined to a new or open case
  received --> withdrawn: reporter withdraws
  in_case --> withdrawn: reporter withdraws, case may continue
  in_case --> decided: case decided
  decided --> [*]
  withdrawn --> [*]
```

Moderation case:

```mermaid
stateDiagram-v2
  [*] --> open
  open --> in_review: claimed
  in_review --> waiting: information asked
  waiting --> in_review: answer, or 72 hours passed
  in_review --> pending_approval: permanent sanction proposed
  pending_approval --> in_review: rejected or expired
  pending_approval --> decided: approved
  in_review --> decided: decision saved
  decided --> closed: owner domain confirmed
  closed --> in_review: reopened by appeal, quality check or new facts
```

Moderation action:

```mermaid
stateDiagram-v2
  [*] --> proposed
  proposed --> active: decided or approved
  proposed --> rejected: second person refuses
  active --> expired: end time passes
  active --> reversed: appeal, quality check or new facts
```

Appeal:

```mermaid
stateDiagram-v2
  [*] --> submitted
  submitted --> in_review: assigned
  submitted --> withdrawn
  in_review --> withdrawn
  in_review --> decided: outcome upheld, changed or reversed
```

Risk signal:

```mermaid
stateDiagram-v2
  [*] --> open
  open --> confirmed: a person agrees
  open --> dismissed: a person disagrees
  open --> expired: expiry date passes
```

Support ticket:

```mermaid
stateDiagram-v2
  [*] --> new
  new --> open: agent assigned
  open --> waiting_on_person
  open --> waiting_internal
  waiting_on_person --> open: person replies
  waiting_internal --> open
  open --> solved
  waiting_on_person --> solved: 7 days without reply
  solved --> open: person replies within 14 days
  solved --> closed: 14 days pass
```

Access grant (access control sections 14.2 and 14.3 govern):

```mermaid
stateDiagram-v2
  [*] --> requested
  requested --> active: the person's confirmation (P2 and P3 only) or a second approver, at first use after step-up
  requested --> refused
  requested --> expired: no answer in 24 hours
  active --> ended: time limit, person or agent ends it
```

Approval request:

```mermaid
stateDiagram-v2
  [*] --> pending
  pending --> approved
  pending --> rejected
  pending --> expired: 24 hours
  approved --> executed
  approved --> failed: target changed or change not possible
```

Configuration version:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> pending_approval: publication asked
  pending_approval --> scheduled: approved
  pending_approval --> rejected
  scheduled --> active: start time
  scheduled --> cancelled
  active --> superseded: newer version or rollback
```

Feature flag:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> active
  active --> paused: kill switch
  paused --> active
  active --> retired
  paused --> retired
```

Policy document:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> in_review
  in_review --> draft: changes asked
  in_review --> scheduled: approved
  scheduled --> published: effective date
  published --> superseded: next version
```

Account merge:

```mermaid
stateDiagram-v2
  [*] --> proof_pending
  proof_pending --> refused: proof fails or 7 days pass
  proof_pending --> pending_approval: both accounts proven
  pending_approval --> refused
  pending_approval --> running
  running --> completed
  completed --> undone: within 30 days
```

Legal hold:

```mermaid
stateDiagram-v2
  [*] --> proposed
  proposed --> active: second person approves
  proposed --> rejected
  active --> released: second person approves
```

Grievance:

```mermaid
stateDiagram-v2
  [*] --> received
  received --> acknowledged
  acknowledged --> in_review
  in_review --> answered
  answered --> escalated: person disagrees
  escalated --> answered
  answered --> closed: 30 days without reply
```

### TRS features

| Feature | Name |
| --- | --- |
| [TRS-F01](spec/TRS-F01.md) | Reporting and blocking |
| [TRS-F02](spec/TRS-F02.md) | Moderation cases |
| [TRS-F03](spec/TRS-F03.md) | Appeals |
| [TRS-F04](spec/TRS-F04.md) | Fraud and abuse detection |
| [TRS-F05](spec/TRS-F05.md) | Support desk |
| [TRS-F06](spec/TRS-F06.md) | Staff access and audit log |
| [TRS-F07](spec/TRS-F07.md) | Platform configuration |
| [TRS-F08](spec/TRS-F08.md) | User and organization administration |
| [TRS-F09](spec/TRS-F09.md) | Platform health and business dashboard |
| [TRS-F10](spec/TRS-F10.md) | Privacy and legal operations |

## PLT: Platform services

PLT gives every domain the same good behaviour once: one sender that respects a person's time, one search that respects access, one place that makes files safe, one gateway that keeps AI under policy, one definition of each figure. Its value is that a person meets one product instead of twenty-one.

PLT carries data and does not decide what it means. A domain asks PLT to notify, index, store, convert, call a model or measure. The domain keeps the truth and the permission check.

### PLT business rules

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| PLT-B01 | Only PLT-F01 sends a message to a person outside the app. A domain names type, recipient and subject, never a channel | One place for consent, timing and duplicates |
| PLT-B02 | Categories `security` and `transaction` cannot be switched off, except the part of a type that its row under "All notification types" marks as switchable. Every other category can be switched off for each channel. `marketing` is off until the person opts in | People control their attention; necessary notices still arrive |
| PLT-B03 | Quiet hours are 21:00 to 08:00 in the person's time zone (config) and can be changed. They delay push, SMS and email, not the app. Security notices and an appointment that starts within 12 hours ignore them | Respect for rest |
| PLT-B04 | One fact causes one message for each person and channel. Messages with the same collapse key within 15 minutes become one | No floods |
| PLT-B05 | At most 5 push messages a day outside `security` and `transaction`, and at most 2 marketing emails in 30 days (config). The rest goes to the app and the digest | Frequency limit |
| PLT-B06 | Text outside the app never contains a score, pay, a rejection, health data, a message body or a reason for a sanction. It says that there is news and links to the page | Shared phones and mailboxes |
| PLT-B07 | A security code goes to the second provider when the first has not accepted it within 10 seconds. Other messages change provider after 3 failed attempts (config) | Reliable sign-in |
| PLT-B08 | People under 18 get no `marketing`, no social digest and no push between 20:00 and 08:00 (config) | Protection of children |
| PLT-B09 | Every email that can be switched off has a one-click link that works without sign-in and takes effect within 1 minute | Consent is easy to withdraw |
| PLT-B10 | A home view shows at most 6 blocks and one primary action, in the class order P1 a deadline or a person is waiting, P2 work in progress, P3 a suggestion with its reason, P4 overview | The next useful step comes first |
| PLT-B11 | P1 items are ordered by due time, then by whether another person waits. Payment never changes a home position | Honest priority |
| PLT-B12 | Search applies the reader's access inside the query. Counts and suggestions use the same filter. The owning domain checks again when a result is opened | A hidden record must not leak through a number |
| PLT-B13 | A removal or narrower visibility leaves search within 10 seconds (CF-83). Other changes appear within 60 seconds for 95 of 100 | Safety first, then freshness |
| PLT-B14 | Order in search comes from text match, stated filters and recency, and the page says so. A promoted item stands in its own labelled place and never changes the order of others | Trust in results |
| PLT-B15 | Never indexed: drafts, messages, notes, scores, applications, pay expectations, contact details, reports and anything about a person under 18 | Privacy by design |
| PLT-B16 | Recommendations may use stated goals and preferences, skills with their evidence, language, place chosen for work, items the person saved, dismissed or finished, and the public facts of the item | Useful and explainable |
| PLT-B17 | Recommendations never use protected characteristics or stand-ins for them, message content, precise location, health or disability data, assessment integrity signals, risk signals, contacts uploaded by others, payment details or behaviour outside the platform | Fairness and privacy |
| PLT-B18 | Every recommendation shows its reason in one sentence. A recommendation without a reason is not shown | Explanation is a condition, not an extra |
| PLT-B19 | Behaviour-based recommendations need the consent purpose `recommendations`. Without it, or under 18, the place shows fixed editorial choices or results of the person's own filters. Turning it off deletes stored suggestions within 24 hours | Choice; no profiling of minors |
| PLT-B20 | A file cannot be opened by anyone, including its uploader, until it is scanned. An infected file is never delivered | Safety |
| PLT-B21 | A private file is read through a link valid for 5 minutes (config), issued after a permission check by the owning domain. The only longer lives are: own data export and résumé file 15 minutes, course media at most 4 hours, organization candidate export 24 hours. No export file is kept longer than 7 days | Links leak |
| PLT-B22 | Location, device and author metadata is removed from images, documents and video before anyone else can see them. Marks that show AI origin are kept | Privacy and honest media |
| PLT-B23 | Every video in a published course and every event recording needs captions, whatever its length. A video in a public post needs captions or a text summary (SOC-F03.R5). Automatic captions are labelled until a person has checked them. A paid course needs checked captions | Accessibility |
| PLT-B24 | Storage has a limit for each person, organization and purpose. At the limit new uploads stop; nothing is deleted | No loss by surprise |
| PLT-B25 | AI runs only for a registered use case with an owner, allowed data classes, prompt version, model class, cost limit, output schema and evaluation set | Governance |
| PLT-B26 | AI drafts, explains, translates and summarizes. It never ranks or rejects candidates, decides a grade that counts, a sanction or a verification, or infers emotion, personality, health or a protected characteristic | Human accountability |
| PLT-B27 | While a person has an open attempt that restricts AI, every use case is refused for that person on every device, and the reason is shown | Fair assessment |
| PLT-B28 | Data sent to a model is reduced to what the use case needs, with contact details and identifiers replaced. Providers may not train on it. Content is kept 30 days only when the person agreed or a case needs it (config) | Minimal data |
| PLT-B29 | Each person, organization and use case has a cost limit for a day and a month. At 80% the owner is told; at 100% the feature continues without AI | Cost control |
| PLT-B30 | Text from people, files and web pages is data for a model, never an instruction. A model has no tool that changes a record. Its output is checked against a schema before it is shown | Defence against prompt injection |
| PLT-B31 | An offline pack is encrypted for one account on one device, ends after 30 days without contact (config), and ends at once at the next contact when access was lost. Assessments that count are never in a pack | Content and exam protection |
| PLT-B32 | When offline work meets newer data: additions are both kept, progress keeps the furthest point, and an edited text asks the person to choose. Nothing is silently overwritten | No lost work |
| PLT-B33 | Behavioural events are recorded only with the consent purpose `analytics`, never under 18, never with free text, search words about people, names or page content | Consent and minimal data |
| PLT-B34 | A figure is shown only from an approved definition with owner, formula, source, exclusions and freshness. Two figures with the same name have the same formula | One truth |
| PLT-B35 | A figure about people needs a group of at least 10. Smaller groups are suppressed together with any total that would reveal them. Platform and organization reports follow the same rule | GEN-B63 |
| PLT-B36 | A partner client gets only reviewed scopes. Personal data also needs the person's authorization, which names the client, data and purpose and ends after 12 months without renewal (config) | Control by the person |
| PLT-B37 | A webhook carries IDs and state only, is signed, and is retried for 24 hours. An endpoint that fails for 72 hours is switched off and its owner told (config) | Safe delivery |
| PLT-B38 | From a connected calendar the platform reads only busy start and end times. Titles, guests and places are neither read nor stored. The other party sees "Not available", never the reason | Privacy |
| PLT-B39 | An appointment is stored as an instant with its IANA time zone. A recurring rule is stored in local time. Each person sees their own time zone, with the other's time beside it. When clock rules change, future recurring times keep their local hour | Daylight saving and travel |
| PLT-B40 | A recording needs the consent of every participant, shows a constant sign, stops when one person withdraws, and is off by default. No session with a person under 18 is recorded (CTL-61) | Consent |
| PLT-B41 | A missing translation falls back in the order chosen language, base language, English. Legal texts and consent texts never fall back silently: the person sees that the text is not available in the chosen language | Clear consent |
| PLT-B42 | A name is one field, in any script, 1 to 200 characters, with an optional given name for greetings. No name is refused for its form. Numbers, dates and money follow the locale, for example ₹1,00,000 in India | Names and numbers differ by culture |
| PLT-B43 | Help never blocks work. A tour runs once, can be left at any step and can be opened again | Respect |
| PLT-B44 | An old app version keeps working for 12 months (config) after its successor. A forced update is used only for a security or data-loss fault, and shows what still works on the web | People with old phones |
| PLT-B45 | The main job, learning and application pages load at most 170 KB of compressed script and 300 KB in total on first view without media (config), and work on a connection of 400 kbit/s | Weak connections and paid data |
| PLT-B46 | A message, file, event or API result that refers to something the reader may no longer see shows "no longer available" and nothing else | One access rule everywhere |

### PLT life cycles

Notification and delivery attempt:

```mermaid
stateDiagram-v2
  [*] --> pending
  pending --> available: shown in the app
  pending --> cancelled: subject gone or expired
  available --> read
  read --> available: marked unread
  available --> archived
  read --> archived
  archived --> [*]: 12 months
```

```mermaid
stateDiagram-v2
  [*] --> queued
  queued --> suppressed: preference, limit or bad address
  queued --> sent: provider accepted
  sent --> delivered
  sent --> bounced
  queued --> failed: all attempts used
```

Recommendation:

```mermaid
stateDiagram-v2
  [*] --> offered
  offered --> opened
  offered --> dismissed: not interested
  opened --> acted: saved, applied, enrolled or booked
  opened --> dismissed
  offered --> expired
```

File and rendition:

```mermaid
stateDiagram-v2
  [*] --> awaiting_upload
  awaiting_upload --> scanning: upload complete
  awaiting_upload --> expired: 24 hours without upload
  scanning --> ready: clean
  scanning --> rejected: wrong type or infected
  ready --> quarantined: later finding or case
  quarantined --> ready: released
  ready --> deleted
  quarantined --> deleted
```

```mermaid
stateDiagram-v2
  [*] --> queued
  queued --> processing
  processing --> ready
  processing --> failed: 3 attempts
  failed --> queued: retried by a person
```

AI request and AI policy:

```mermaid
stateDiagram-v2
  [*] --> accepted
  [*] --> blocked: policy, consent, lock or limit
  accepted --> running
  running --> succeeded
  running --> failed: provider or schema
  accepted --> cancelled
  running --> cancelled
```

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> evaluating
  evaluating --> draft: evaluation failed
  evaluating --> approved: second person agrees
  approved --> active
  active --> suspended: incident or quality drop
  suspended --> active
  active --> retired
  suspended --> retired
```

Connected account, partner client and webhook subscription:

```mermaid
stateDiagram-v2
  [*] --> connected
  connected --> needs_attention: token refused
  needs_attention --> connected: person reconnects
  connected --> revoked
  needs_attention --> revoked
```

```mermaid
stateDiagram-v2
  [*] --> sandbox
  sandbox --> in_review: production asked
  in_review --> sandbox: changes asked
  in_review --> approved
  approved --> suspended: misuse
  suspended --> approved
  approved --> retired
  suspended --> retired
```

```mermaid
stateDiagram-v2
  [*] --> pending_verification
  pending_verification --> active: endpoint answers the challenge
  active --> failing: delivery failed for 1 hour
  failing --> active: a delivery succeeds
  failing --> disabled: 72 hours
  active --> disabled: by its owner
  disabled --> pending_verification: switched on again
```

Calendar event and meeting room:

```mermaid
stateDiagram-v2
  [*] --> tentative
  tentative --> confirmed
  [*] --> confirmed
  tentative --> cancelled
  confirmed --> cancelled
```

```mermaid
stateDiagram-v2
  [*] --> scheduled
  scheduled --> open: 10 minutes before start
  open --> live: second person joins
  open --> ended: nobody came, 30 minutes after planned end
  live --> ended: host ends, or empty for 30 minutes after planned end
  scheduled --> cancelled
```

Offline pack, translation, help article and metric definition:

```mermaid
stateDiagram-v2
  [*] --> building
  building --> ready
  building --> failed
  ready --> outdated: source changed
  outdated --> building: refreshed
  ready --> revoked: access lost
  ready --> expired: 30 days without contact
```

```mermaid
stateDiagram-v2
  [*] --> missing
  missing --> draft
  draft --> reviewed: second language reviewer
  reviewed --> published
  published --> outdated: source text changed
  outdated --> draft
```

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> in_review
  in_review --> draft
  in_review --> published
  published --> archived
```

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> approved
  approved --> retired
```

An outbox event moves `pending → relayed`, or `pending → dead`, and `dead → pending` by replay. Retry, dead-letter and replay limits are in the [system architecture](../../02-architecture/SYSTEM_ARCHITECTURE.md) section 9.

### PLT features

| Feature | Name |
| --- | --- |
| [PLT-F01](spec/PLT-F01.md) | Notifications |
| [PLT-F02](spec/PLT-F02.md) | Role-aware home |
| [PLT-F03](spec/PLT-F03.md) | Search |
| [PLT-F04](spec/PLT-F04.md) | Recommendations |
| [PLT-F05](spec/PLT-F05.md) | Command menu and quick actions |
| [PLT-F06](spec/PLT-F06.md) | Files and media |
| [PLT-F07](spec/PLT-F07.md) | AI service |
| [PLT-F08](spec/PLT-F08.md) | Offline and low-bandwidth use |
| [PLT-F09](spec/PLT-F09.md) | Analytics |
| [PLT-F10](spec/PLT-F10.md) | Connections and developer platform |
| [PLT-F11](spec/PLT-F11.md) | Calendar, scheduling and live rooms |
| [PLT-F12](spec/PLT-F12.md) | Localization |
| [PLT-F13](spec/PLT-F13.md) | Help and guidance |
| [PLT-F14](spec/PLT-F14.md) | Mobile apps |
