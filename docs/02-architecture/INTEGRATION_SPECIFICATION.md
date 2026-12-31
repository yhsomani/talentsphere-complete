# Integration specification

This file owns the contract of every flow that moves data or state between two domains, or between TalentSphere and an outside system. The list of integrations is in the [domain architecture](DOMAIN_ARCHITECTURE.md#6-integration-register). Event envelopes and API rules are in the [API specification](API_SPECIFICATION.md), and the complete payload of each event is in the [API part](API_SPECIFICATION.md#1-parts) of the domain that produces it. Everything here is target design.

A link from one screen to another is navigation, not an integration. Each entry below changes a record, or gives another domain data that it did not have.

## 1. Inherited defaults

An entry states only what differs from this section. "Default" in a cell means the rule here applies without change.

### 1.1 Forms of integration

| Form | Use | Behaviour |
| --- | --- | --- |
| Event | One domain reports a fact and others react | Outbox, at least once, in order per subject, as in the API specification section 11 |
| Call | A domain needs an answer or must know that a step succeeded | A function of the owning domain's application interface, in the same process. It checks permission, purpose and consent itself |
| Adapter | An outside system is involved | One domain owns the adapter. No other domain knows which provider is used |

A domain never waits for an event in order to answer a person. If the person must see the result at once, the flow uses a call, or the screen shows a pending state.

### 1.2 Default rules

| Matter | Default |
| --- | --- |
| Data contract | Envelope fields are not repeated. Fields listed under "Data contract" are those of `data`, or the arguments of the call. A `?` after a name means optional. `uuid`, `enum` and the other type names are those of the [data dictionary](DATA_DICTIONARY.md#3-type-names) |
| Data owner | The source stays the owner of the source record. The destination owns only what it creates, and stores `source_id` and `event_id` with it |
| Duplicate protection | The consumer stores the event ID for 30 days in the same transaction as its change. A natural key, stated in the entry, protects against duplicates beyond that |
| Order | A consumer compares the subject version and ignores an older fact |
| Permissions | An event consumer acts as the system, limited to its registered event types. A call acts as the person who started it, with that person's active context. System rights never widen what a person may see |
| Consent | No new consent is needed when the flow is part of a service that the person asked for. Any other purpose is named in the entry and checked at the moment of use, not only when it was given |
| Minors | From R3, a flow that would show, recommend, contact, sell to or recruit a person aged 13 to 17 stops at the source |
| Audit | The consumer writes the event ID as the cause of its change. An audit entry is written where the entry names one. Audit names look like permissions but name the action, so not every one is a permission. Permissions are in [access control](ACCESS_CONTROL.md) |
| Notification | Only PLT sends messages to people (INT-40). An entry says "notify" when the source raises such a request |

### 1.3 Timing classes

All values are starting assumptions (config).

| Class | Meaning |
| --- | --- |
| TM-1 | Inside the request; the person sees the result in at most 2 seconds, or a pending state |
| TM-2 | Effect visible within 10 seconds for 95 of 100 events, and within 60 seconds for 99 of 100 |
| TM-3 | Effect visible within 5 minutes |
| TM-4 | Effect visible within 24 hours; done by a scheduled job |

Whatever the class of an integration, a removal, hiding, restriction or narrowing of visibility leaves search within 10 seconds, always (PLT-B13).

### 1.4 Retry and recovery classes

| Class | Applies to | Rule |
| --- | --- | --- |
| RY-E | Events | 8 attempts with exponential delay and jitter from 5 seconds to 6 hours, then the dead-letter store and an alert to the owner of the consuming domain |
| RY-C | Calls | Time limit 2 seconds. No automatic repeat of a change without an idempotency key. The caller either fails the person's action with a clear message, or records "pending" and a worker repeats it under RY-E |
| RY-X | Outside providers | Time limit 10 seconds. 5 attempts in about 1 hour for repeatable requests. A circuit opens after 50% failures over 20 requests, and tests one request every 30 seconds |
| RC-1 | Dead letter | The domain owner corrects the cause and replays the event with permission `platform.event.replay`. Replay is safe because consumers ignore duplicates |
| RC-2 | Lost or doubtful state | A daily comparison job reads both sides through their interfaces, lists differences, and repeats the missing step. More than 10 differences (config) for one integration raises an alert instead of repeating |

RY-E with RC-1 is the default for events. RY-C is the default for calls. RY-X with RC-2 is the default for adapters.

### 1.5 Failures that every integration handles

Entries list only failures beyond these.

| Failure | Handling |
| --- | --- |
| The event arrives twice | Second copy ignored; the result is the same |
| The event arrives late or out of order | Older version ignored |
| The subject no longer exists | Consumer records "skipped, subject gone" and does not retry |
| The account is restricted, or its deletion was requested | Consumer creates nothing new; the restriction flow (INT-35 or INT-36) governs |
| Payload does not match the contract | No retry; straight to the dead-letter store with an alert |
| Consumer is down | Events wait in the outbox; nothing is lost for the source |

### 1.6 Tests that every integration has

Every integration has three standard tests in addition to those listed in its entry. They run in the pipeline against both sides.

| Test | Content |
| --- | --- |
| Contract | The producer's example payload is checked against the consumer's stated needs; a removed or retyped field fails the build |
| Duplicate and order | The same event twice, and two versions in reverse order, give the same final state |
| Dead letter and replay | A handler forced to fail reaches the dead-letter store after the last attempt; replay completes the work once |

The listed tests are integration tests unless the text names another level.

## 2. Integration matrix

Rows are sources and columns are destinations. The matrix is split so that it can be read. Integrations that connect every domain follow in section 2.3.

### 2.1 Destinations: person, core and growth

| From \ to | IDN | PRO | SKL | ASM | CRD | LRN | SOC | MSG | PRJ | CAR | MNT |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| IDN | | INT-01 | | | | | | | | | |
| PRO | | | | | INT-02 | | | | | | |
| SKL | | INT-13 | | | | | | | INT-13, INT-15 | |
| ASM | | | INT-07 | | INT-08 | INT-10 | | | | | |
| CRD | | INT-02, INT-12 | INT-02, INT-13 | | | | INT-12 | | | | INT-55 |
| LRN | | | INT-05 | | INT-04 | | | | INT-06 | | |
| SOC | | | | | | | | INT-34 | | | |
| COM | | | INT-44 | | | | | | | | |
| EVT | | | INT-33 | | INT-33 | | | | | | |
| JOB | | | | | | | | | | INT-15 | |
| REC | | INT-22 | | INT-09 | INT-22 | | | INT-21 | | INT-23 | |
| CAM | | INT-26 | INT-26 | | INT-26 | | | | | | |
| FRL | | | INT-32 | | INT-32 | | | | INT-32 | | |
| VEN | | INT-45 | | | | | | | | | INT-45 |
| PRJ | | | INT-14 | | | | | | | | |
| CAR | | | | | | INT-16 | | | | | INT-18 |
| ORG | INT-38 | | | | INT-59 | INT-25, INT-27, INT-59 | | | | | |
| PAY | | | | | | INT-28 | | | | | INT-29 |
| Outside | INT-48, INT-62 | | | | INT-54, INT-55 | INT-52 | | | INT-47 | | |

### 2.2 Destinations: work and shared

| From \ to | EVT | JOB | REC | CAM | FRL | ORG | PAY | PLT | Outside |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PRO | | | | | | | | INT-03 | |
| SKL | | INT-13 | INT-13 | | | | | INT-13 | |
| ASM | INT-11 | | INT-09 | | | | | | |
| CRD | | | | | | INT-55 | INT-55 | | INT-54 |
| LRN | | | | | | INT-27 | INT-28 | | INT-52 |
| EVT | | | | | | | INT-30 | | |
| JOB | | | INT-19, INT-58 | | | INT-46 | INT-56 | | INT-53 |
| REC | | INT-20, INT-58 | | INT-24 | | INT-22 | | INT-21 | INT-51 |
| CAM | | | INT-24 | | | INT-26 | | | |
| COM | | | | | | | INT-57 | | |
| FRL | | | | | | | INT-31 | | |
| VEN | | INT-45 | | | | | | | |
| CAR | | INT-17 | | | | | | | |
| MNT | | | | | | | INT-29 | | |
| ORG | | INT-46, INT-59 | INT-59 | INT-25 | | | INT-59 | | |
| PAY | INT-30 | INT-56 | | | INT-31 | | | | INT-49 |
| PLT | | | | | | | | | INT-50 |
| Outside | | INT-53 | | | | INT-48 | INT-49 | INT-50 | |

### 2.3 Integrations that connect every domain

| ID | Direction | Domains |
| --- | --- | --- |
| INT-35 | Content domain → TRS → content domain | Every domain that shows content or lets people act |
| INT-36 | IDN → every domain → IDN | All 21 other domains |
| INT-37 | IDN → every domain that uses the purpose | PRO, SKL, CAR, JOB, REC, LRN, SOC, MNT, ORG, FRL, PLT |
| INT-39 | PAY → every gated domain | LRN, ASM, REC, JOB, SOC, COM, EVT, ORG, PLT |
| INT-40 | Every domain → PLT | All 21 other domains |
| INT-41 | Every searchable domain → PLT | PRO, LRN, SOC, COM, EVT, JOB, REC, CAM, FRL, VEN, PRJ, MNT, ORG, SKL, PLT help |
| INT-42 | Every domain that uses AI → PLT | PRO, ASM, LRN, SOC, JOB, REC, CAR, TRS, PLT |
| INT-43 | SKL → every user of the taxonomy | PRO, ASM, CRD, LRN, SOC, COM, EVT, JOB, REC, CAM, FRL, VEN, PRJ, CAR, MNT, ORG, PLT |
| INT-60 | TRS → all domains | All 21 other domains |
| INT-61 | TRS → all domains | All 21 other domains |

## 3. Person, evidence and learning

### INT-01 New account to profile

| Aspect | Contract |
| --- | --- |
| Source → destination | IDN → PRO |
| Initiating event or call | IDN-V01 |
| Business objective | A new person has one place for their professional identity, and nothing about them is public by accident |
| Data owner | IDN owns the account; PRO owns the profile |
| Data contract | Subject of the envelope: the account. `age_band` enum(adult, minor) · `locale` lang · `country` country · `signup_intent`? enum(learn, find_work, hire, teach, mentor, build, explore) |
| Permissions | Default |
| Consent | Acceptance of the terms and the notice at registration |
| Expected behaviour | 1. PRO creates PRO-E01 Profile, one for each account, with no content.<br>2. Visibility of the page is `private` and it is not in search.<br>3. Default visibility rules are created for each section.<br>4. The profile name stays empty. The onboarding form asks for it, because IDN does not put names in events.<br>5. The intent decides the first step of onboarding only |
| Timing | TM-2. If the profile is requested first, PRO creates it at that moment with the same rule |
| Failure scenarios | The person opens onboarding before the event arrives; both routes try to create the profile |
| Recovery | The unique rule on `account_id` keeps the first profile; the second attempt reads it |
| Retry | RY-E |
| Audit | None |
| INT-01.T1 | Given a new account, when the event is processed, then exactly one private profile exists and public search does not return it |
| INT-01.T2 | Given onboarding opens before the event arrives, when both create the profile at the same time, then one profile exists and no error is shown |
| INT-01.T3 | Given `age_band` is minor, then visibility cannot be raised above the limit for minors |

### INT-02 Claim to verification to evidence

| Aspect | Contract |
| --- | --- |
| Source → destination | PRO → CRD → SKL, and the result back to PRO |
| Initiating event or call | Call from PRO to CRD, "request verification", started by the person. Then CRD-V03. PRO-V03 tells CRD and SKL that a claim exists that may be verified; it does not start a check |
| Business objective | Employers can rely on a job or degree without calling the previous employer or the university |
| Data owner | PRO owns the claim; CRD owns the request and result; SKL owns the evidence |
| Data contract | Request: `claim_type` enum(employment, education) · `claim_id` uuid · `claim_version` int · `verifier_org_id` uuid · `snapshot` {organization name, title or degree, start and end date}. Result, CRD-V03: `request_id` uuid · `account_id` uuid · `kind` enum(employment, education, identity) · `claim_id`? uuid · `outcome` enum(confirmed, confirmed_with_changes, declined, unable, expired) · `verifier_org_id`? uuid · `valid_until`? date |
| Permissions | The person owns the claim. The verifier needs `credentials.verification.respond` in the named organization, which must be verified |
| Consent | The person agrees to send exactly the shown fields to the named organization. The consent record names the purpose `verification` |
| Expected behaviour | 1. The person sees the fields that will be sent and confirms.<br>2. CRD stores the claim snapshot and asks the organization.<br>3. The verifier confirms, corrects or declines. A declining answer needs a reason that the person can read.<br>4. On confirmation, CRD publishes CRD-V03; PRO shows "Verified by" with the date beside the claim.<br>5. SKL records evidence at E4 for the employment or education fact. It creates skill evidence only for skills that the verifier confirmed by name, at E2.<br>6. If the claim is edited later in a verified field, PRO removes the mark and offers a new request |
| Timing | Request TM-1. The verifier has 14 days (config), with reminders after 5 and 10 days, then `expired`. Result to evidence TM-2 |
| Failure scenarios | The organization is not on the platform; nobody there holds the permission; the person changes the claim during the check; the verifier's organization loses its own verification |
| Recovery | Not on the platform: the request can be sent to a business email of a domain that staff have checked, or the claim stays unverified. No permission holder: the owner of the organization is asked. Changed claim: the result applies to the snapshot version and the claim shows "Changed since verification" |
| Retry | RY-C for the request, RY-E for the result |
| Audit | `credentials.verification.request`, `credentials.verification.respond` with the verifier's account and organization |
| INT-02.T1 | Given a verified organization confirms a claim, then the profile shows the mark and SKL holds one E4 record with the CRD result as its source |
| INT-02.T2 | Given the outcome is declined, then no evidence exists, the claim stays visible as unverified, and only the person sees the reason |
| INT-02.T3 | Given the title is edited after confirmation, then the mark is gone within 10 seconds and the history keeps the old result |
| INT-02.T4 | Security: given a member without the permission, when they answer a request, then the answer is 404 and nothing changes |

### INT-03 Profile visibility to search

| Aspect | Contract |
| --- | --- |
| Source → destination | PRO → PLT (also REC and SOC, which hold read copies) |
| Initiating event or call | PRO-V01, PRO-V02, PRO-V04; PLT then calls PRO for the searchable fields |
| Business objective | A person is found only by the audience they chose, and disappears at once when they change their mind |
| Data owner | PRO |
| Data contract | PRO-V02: `account_id` uuid · `profile_id` uuid · `profile_version` int · `changed_sections` text[] · `direction` enum(wider, narrower, mixed). PRO-V01: `account_id` · `profile_id` · `profile_version` · `changed_sections`. Search document from the call: `document_id`, `audience` enum[](public, members, connections, recruiters), allowed fields per audience, `blocked_org_ids` uuid[] |
| Permissions | PLT holds a system right to read searchable fields. It stores the audience with the document and filters each query by the reader |
| Consent | Purpose `recruiter_discovery` for recruiter search. Public search engine listing is a separate choice |
| Expected behaviour | 1. A narrower change marks the search document hidden first, then rebuilds it.<br>2. A wider change rebuilds the document, then shows it.<br>3. The result page checks the reader's right with PRO again before it shows any person's details.<br>4. Hidden employers stored in work preferences are never returned the person, whatever the query |
| Timing | Narrower: effective in the profile page at once, in search within 10 seconds, always. Wider: TM-3 |
| Failure scenarios | The index is behind when a person hides their profile |
| Recovery | The check in step 3 stops exposure while the index is stale. RC-2 compares profile versions daily |
| Retry | RY-E |
| Audit | None for ordinary changes; the visibility history is kept in PRO |
| INT-03.T1 | Given a public profile, when the person makes it private, then its page answers 404 to others at once, and search omits it within 10 seconds |
| INT-03.T2 | Given the search index is stopped, when the person hides a section, then no search result opens that section |
| INT-03.T3 | Security: given a recruiter at a hidden employer, then no filter, count or suggestion reveals the person |

### INT-04 Course completion to certificate

| Aspect | Contract |
| --- | --- |
| Source → destination | LRN → CRD |
| Initiating event or call | LRN-V03 |
| Business objective | The learner gets the certificate that the course promised, without asking |
| Data owner | LRN owns completion and its criteria; CRD owns the credential |
| Data contract | `enrolment_id` uuid · `account_id` uuid · `course_id` uuid · `course_version_id` uuid · `completed_at` timestamptz · `completion_basis` enum(completed, graded) · `credential_template_id`? uuid · `skill_claims` [{`skill_id` uuid, `level` enum(E1, E3)}] · `org_id`? uuid (sponsor) |
| Permissions | The course owner must hold the right to issue with the template; for an organization, it must be verified |
| Consent | Part of the enrolment. Showing the certificate to others is a separate choice (INT-12) |
| Expected behaviour | 1. If the course has a template, CRD checks that the template is active and that the issuer may issue.<br>2. CRD takes the displayed name from PRO and asks the learner to confirm it before the first certificate.<br>3. CRD signs and stores one credential for each enrolment and publishes CRD-V01.<br>4. The certificate states the criteria that were met: completed only, or graded with conditions |
| Timing | TM-2; TM-3 when a file is made |
| Failure scenarios | The template was withdrawn; the issuer is restricted; the name is missing; signing is unavailable |
| Recovery | The enrolment shows "Certificate pending" with the cause in plain words. A withdrawn template goes to the course owner. Pending items are repeated hourly |
| Retry | RY-E. Natural key: `enrolment_id` with template ID |
| Audit | `credentials.credential.issue` |
| INT-04.T1 | Given a learner meets the last completion rule, then one credential is issued and the enrolment links to it |
| INT-04.T2 | Given the issuer is restricted, then nothing is issued, and the learner sees that the certificate waits for the course provider |
| INT-04.T3 | Given completion is recalculated twice, then no second credential is issued |

### INT-05 Learning to evidence

| Aspect | Contract |
| --- | --- |
| Source → destination | LRN → SKL |
| Initiating event or call | LRN-V03, LRN-V04 |
| Business objective | Learning counts for what it proves, and no more |
| Data owner | LRN owns the grade; SKL owns the evidence |
| Data contract | As INT-04. LRN-V04: `enrolment_id` uuid · `account_id` uuid · `guided_project_id` uuid · `course_id` uuid · `completed_at` timestamptz · `graded` bool · `skill_claims` as above |
| Permissions | Default |
| Consent | Default. The evidence is private until the person shows it |
| Expected behaviour | 1. SKL creates one evidence record for each claimed skill.<br>2. Attendance or completion gives E1. Work graded by a person or a scored test inside the course gives E3. The producer cannot claim E2 or E4.<br>3. The record names the course version, the date and the conditions.<br>4. If the learner does not list the skill yet, SKL offers it; it does not add it to the public profile.<br>5. If a grade is corrected so that the rule is no longer met, LRN withdraws the claim through a call to SKL, and SKL publishes SKL-V02 |
| Timing | TM-2 |
| Failure scenarios | The skill was merged or retired in a taxonomy release; a claim asks for a higher level than allowed |
| Recovery | A merged skill is mapped (INT-43). A level above the allowed one is lowered to the allowed level and reported to the LRN owner |
| Retry | RY-E. Natural key: source type, source ID, skill, account |
| Audit | None |
| INT-05.T1 | Given a course with no graded work is completed, then the evidence is E1 for each skill |
| INT-05.T2 | Given a graded capstone is passed, then its skills get E3 with the capstone as source |
| INT-05.T3 | Given the payload claims E4, then SKL stores at most E3 and raises an alert |

### INT-06 Guided project to portfolio

| Aspect | Contract |
| --- | --- |
| Source → destination | LRN → PRJ |
| Initiating event or call | LRN-V04; PRJ then calls LRN for the material that the learner may take |
| Business objective | Practical work done in a course becomes something the learner can show |
| Data owner | LRN owns the submission; PRJ owns the draft project |
| Data contract | Event as in INT-05. Call result: `title` text(120) · `brief` richtext · `role` text(80) · `skill_ids` uuid[] · `file_ids` uuid[] · `is_group_work` bool · `sharing_allowed` bool |
| Permissions | The call checks that the learner owns the submission |
| Consent | The learner decides on publication. The draft is private |
| Expected behaviour | 1. PRJ creates a private draft PRJ-E01 with origin `course` and the course named.<br>2. Files that the course forbids to share are left out with a note.<br>3. The learner edits, adds their own words and publishes.<br>4. The published project always shows "Guided project from" and the course.<br>5. For group work, each member gets a draft, and roles must be confirmed (INT-14) |
| Timing | TM-3 |
| Failure scenarios | Files failed the scan; the course forbids sharing; the learner deleted the draft |
| Recovery | The draft is made without the file. A deleted draft is not made again; the learner can ask for it from the course |
| Retry | RY-E. Natural key: submission ID |
| Audit | None |
| INT-06.T1 | Given a finished guided project, then one private draft exists that names the course |
| INT-06.T2 | Given the learner deleted the draft, when the event is replayed, then no draft returns |
| INT-06.T3 | Given the course forbids sharing its dataset, then the dataset is not in the draft |

### INT-07 Assessment result to evidence

| Aspect | Contract |
| --- | --- |
| Source → destination | ASM → SKL |
| Initiating event or call | ASM-V02, ASM-V03 |
| Business objective | A demonstrated skill is recorded once, with its conditions, and can be reused |
| Data owner | ASM owns the attempt and scores; SKL owns the evidence |
| Data contract | ASM-V02: `attempt_id` uuid · `account_id` uuid · `assessment_version_id` uuid · `purpose` enum(practice, course, validation, hiring, contest, institution, mock) · `outcome` enum(passed, not_passed, scored) · `conditions` enum(open, timed, integrity_checked, identity_checked) · `evaluated_at` timestamptz · `evaluation_version` int · `skill_results` [{`skill_id` uuid, `met` bool, `level` enum(E3, E4)}]. ASM-V03: `attempt_id` · `account_id` · `reason` enum(integrity, technical, item_error, withdrawn) |
| Permissions | Default. The score itself is read from ASM by callers with a right to it |
| Consent | Purpose `hiring` attempts create evidence only if the candidate chooses to keep the result. The employer's test may forbid reuse; the candidate is told before starting |
| Expected behaviour | 1. SKL creates evidence only for skills that were met. A skill that was not met creates nothing and is never shown to others.<br>2. `identity_checked` with a controlled exam gives E4; every other scored test gives E3; practice gives none.<br>3. A new evaluation version replaces the earlier evidence and keeps history.<br>4. An open integrity review delays evidence until the review closes.<br>5. ASM-V03 revokes the evidence with the neutral text "Withdrawn by the assessment provider" |
| Timing | TM-2 after evaluation |
| Failure scenarios | An item error changes many attempts at once |
| Recovery | Changes for one assessment version are processed as one batch, and people get one message each |
| Retry | RY-E. Natural key: attempt and skill |
| Audit | None for creation; `skills.evidence.revoke` for a withdrawal |
| INT-07.T1 | Given a passed validation exam with an identity check, then E4 evidence exists for each met skill |
| INT-07.T2 | Given a skill was not met, then neither the profile nor any recruiter view shows a trace of it |
| INT-07.T3 | Given an attempt is voided after evaluation, then the evidence is revoked and the consumers of SKL-V02 receive one event for each record |

### INT-08 Validation exam to badge

| Aspect | Contract |
| --- | --- |
| Source → destination | ASM → CRD |
| Initiating event or call | ASM-V02 with `purpose` validation; ASM-V03 |
| Business objective | A passed platform exam gives a badge that others can check |
| Data owner | ASM owns the result; CRD owns the badge |
| Data contract | As INT-07, with `credential_template_id`? uuid · `valid_for_months`? int |
| Permissions | Only assessment versions approved by `staff_content_reviewer` may name a badge template |
| Consent | Part of taking the exam |
| Expected behaviour | 1. On `passed`, CRD issues one badge with criteria, conditions, date and expiry.<br>2. A second pass renews: the new badge replaces the old one, and the old one stays in history as "Replaced".<br>3. Evidence and badge refer to the same attempt. SKL counts the attempt once, although CRD-V01 also reaches it.<br>4. A voided attempt revokes the badge |
| Timing | TM-2 |
| Failure scenarios | Badge and evidence reach SKL in either order |
| Recovery | SKL joins them by `attempt_id` |
| Retry | RY-E. Natural key: attempt and template |
| Audit | `credentials.credential.issue`, `credentials.credential.revoke` |
| INT-08.T1 | Given a pass, then one badge and one evidence record per skill exist, and the skill view counts one source |
| INT-08.T2 | Given the attempt is voided, then the public page of the badge answers "Revoked" within 10 seconds |
| INT-08.T3 | Given a renewal, then the old badge page shows "Replaced" and links to the new one |

### INT-09 Candidate test result to the pipeline

| Aspect | Contract |
| --- | --- |
| Source → destination | REC → ASM (assignment), then ASM → REC (result) |
| Initiating event or call | Call from REC, "assign assessment"; then ASM-V01, ASM-V02, ASM-V03 and ASM-V04 |
| Business objective | A recruiter sees a relevant result in the context of the application |
| Data owner | ASM owns attempts and scores; REC holds a reference and a displayed status |
| Data contract | Assignment: `assessment_version_id` uuid · `candidate_record_id` uuid · `account_id` uuid · `opens_at`, `due_at` timestamptz · `accommodation_ref`? uuid · `reuse_allowed` bool. Return: `assignment_id` uuid with the events of INT-07 |
| Permissions | `recruitment.assessment.assign` to assign; `recruitment.assessment.read` to read a score. REC reads the score by a call to ASM for each view. Adjustments for a disability are known to ASM only; REC sees "Standard conditions apply" in every case |
| Consent | The candidate accepts the test, its rules and its retention before starting. Declining is possible and is shown as "Declined" |
| Expected behaviour | 1. The assignment appears in the candidate's application with the reason, length and deadline.<br>2. REC shows invited, started, submitted, evaluated or expired.<br>3. The result never moves the candidate. A person decides.<br>4. While an integrity review is open, REC shows "Result under review" without the signals.<br>5. A voided attempt shows "No valid result" and offers a new attempt if the review allows it |
| Timing | Assignment TM-1; status TM-2 |
| Failure scenarios | The application is withdrawn during the test; the deadline passes during an outage of the platform |
| Recovery | Withdrawal closes the assignment and the employer never gets the result. An outage extends the deadline by its length, at least 1 hour |
| Retry | RY-C, then RY-E. Natural key: candidate record and assessment version |
| Audit | `recruitment.assessment.assign`; every read of a score |
| INT-09.T1 | Given a submitted and evaluated attempt, then the candidate record shows the result and its stage has not changed |
| INT-09.T2 | Given withdrawal before evaluation, then REC never receives a readable score |
| INT-09.T3 | Security: given a hiring team member without `recruitment.assessment.read`, then the score is absent from the API answer, not only hidden on the screen |
| INT-09.T4 | Given an open integrity review, then no signal, video or count reaches REC |

### INT-10 Quiz or exam result to the course

| Aspect | Contract |
| --- | --- |
| Source → destination | ASM → LRN |
| Initiating event or call | Call from LRN, "start attempt for a lesson"; then ASM-V01, ASM-V02, ASM-V03 |
| Business objective | Tests inside a course use the same engine and count for completion |
| Data owner | ASM owns the attempt; LRN owns progress and the final grade |
| Data contract | `attempt_id` uuid · `enrolment_id` uuid · `lesson_id` uuid · `outcome` · `score_points` decimal(7,2) · `max_points` decimal(7,2) · `evaluation_version` int. Points are read by a call and are not in the event |
| Permissions | The learner sees their own result; faculty and instructors see results of their course |
| Consent | Default |
| Expected behaviour | 1. LRN applies the course rule: best, latest or average of attempts, and the pass mark.<br>2. A quiz with automatic scoring shows its result to the learner directly from ASM; LRN progress follows.<br>3. A changed evaluation recalculates progress. If completion is lost, LRN informs the learner and the instructor, and a person decides before a certificate is withdrawn |
| Timing | TM-1 for the result, TM-2 for progress |
| Failure scenarios | The learner opens the next lesson before progress has arrived |
| Recovery | LRN asks ASM directly when a gate depends on an attempt that is submitted but not yet counted |
| Retry | RY-E. Natural key: attempt and evaluation version |
| Audit | A change of a final grade: `learning.grade.change` |
| INT-10.T1 | Given the rule "best attempt", when a later attempt scores lower, then progress keeps the better one |
| INT-10.T2 | Given the event is delayed, when the learner opens the gated lesson, then it opens because LRN asked ASM |
| INT-10.T3 | Given an attempt is voided, then its points no longer count and completion is recalculated |

### INT-11 Contest attempts to ranking

| Aspect | Contract |
| --- | --- |
| Source → destination | ASM → EVT |
| Initiating event or call | Call from EVT, "open contest attempts"; then ASM-V01, ASM-V02, ASM-V03 |
| Business objective | A contest is ranked fairly by a stated method |
| Data owner | ASM owns attempts; EVT owns ranking and results |
| Data contract | Read call from EVT: `attempt_id` uuid · `entry_id` uuid · `points` decimal(9,2) · `penalty_seconds` int · `last_accepted_at` timestamptz · `evaluation_version` int · `under_review` bool |
| Permissions | EVT reads only attempts of its own contest |
| Consent | The participant chooses the display name for the ranking and may be unlisted (EVT-F08) |
| Expected behaviour | 1. During the contest, EVT shows a provisional ranking; the organizer can freeze it before the end.<br>2. Order: points, then lower penalty, then equal rank.<br>3. Entries under review are marked and hold back only places that carry a prize.<br>4. EVT publishes final results only after ASM reports no attempt waiting, or the organizer accepts the stated exceptions |
| Timing | Provisional ranking within 15 seconds; final by the organizer's action |
| Failure scenarios | Many submissions at the last minute; evaluation is slower than the contest |
| Recovery | Submission time counts, not evaluation time. The ranking shows how many entries are still being evaluated |
| Retry | RY-E |
| Audit | `events.result.publish`, `events.result.change` with a reason |
| INT-11.T1 | Given equal points and penalty, then both entries share a rank and the next rank is skipped |
| INT-11.T2 | Given a final result and a later voided attempt, then ranks are recalculated, the change is published with a reason, and evidence is corrected (INT-33) |
| INT-11.T3 | Performance: given 2,000 submissions in the last minute (config), then all are accepted and the provisional ranking recovers within 5 minutes |

### INT-12 Credential to profile and network

| Aspect | Contract |
| --- | --- |
| Source → destination | CRD → PRO and SOC |
| Initiating event or call | CRD-V01, CRD-V02; the person's choice to show or share |
| Business objective | An achievement can be seen where the person wants it, and nowhere else |
| Data owner | CRD owns the credential and its status; PRO owns its place on the profile; SOC owns the post |
| Data contract | CRD-V01: `credential_id` uuid · `account_id` uuid · `template_id` uuid · `issuer_org_id`? uuid · `kind` enum(certificate, badge, transcript, experience) · `source_type` enum(course, attempt, placement, contract, event, import, manual) · `source_id`? uuid · `skill_claims` as INT-04 · `issued_at` · `expires_at`? timestamptz. CRD-V02: `credential_id` · `account_id` · `reason_class` enum(error, misconduct, issuer_request, holder_request, source_withdrawn) · `effective_at` |
| Permissions | Only the holder can place or share it |
| Consent | An explicit action each time. There is no automatic sharing setting |
| Expected behaviour | 1. PRO offers "Show on profile" and adds a reference, not a copy.<br>2. SOC offers a post draft with a live card. Nothing is published until the person presses "Post".<br>3. Every place reads the status from CRD when it is shown.<br>4. After revocation, PRO removes the credential from public view, and SOC withdraws the post from everyone but its author (SOC-B22). A suspended or expired credential changes the card only |
| Timing | Offer TM-2; status change TM-2 |
| Failure scenarios | The credential was shared outside the platform |
| Recovery | The outside link leads to the verification page, which always shows the present status |
| Retry | RY-E |
| Audit | None |
| INT-12.T1 | Given a new credential, then no post and no public profile change happens without the holder's action |
| INT-12.T2 | Given a shared credential is revoked, then within 5 minutes only the author can still see the post, and no reason is shown to others |
| INT-12.T3 | Given an expired credential, then the profile shows "Expired" with the date |

### INT-13 Revocation of proof

| Aspect | Contract |
| --- | --- |
| Source → destination | CRD → SKL, then SKL → CAR, PRO, REC, JOB and PLT |
| Initiating event or call | CRD-V02, then SKL-V02. Suspension, reinstatement, expiry and replacement travel as CRD-V04, then SKL-V05 |
| Business objective | Nobody keeps relying on proof that is no longer valid |
| Data owner | CRD owns credential status; SKL owns evidence status |
| Data contract | CRD-V02 as INT-12. SKL-V02: `evidence_id` uuid · `person_skill_id` uuid · `account_id` uuid · `skill_id` uuid · `old_level` enum(E1, E2, E3, E4) · `highest_valid_level` enum(E0, E1, E2, E3, E4) · `reason_class` enum(error, misconduct, source_withdrawn, holder_request, taxonomy) · `effective_at` timestamptz |
| Permissions | Default |
| Consent | None: accuracy towards those who rely on the proof |
| Expected behaviour | See the full flow in [section 8.4](#84-evidence-revocation). In short: 1. SKL marks all evidence from the credential as revoked and keeps the history.<br>2. The displayed level falls to the highest level that still has valid evidence.<br>3. Open applications that relied on it show "Changed since application" to the hiring team. In the snapshot the entry stays readable with the mark "Revoked".<br>4. The holder is notified first, with the reason and the way to dispute.<br>5. No application is rejected by this flow |
| Timing | TM-2 for status; the holder's notice is sent in the same minute |
| Failure scenarios | The holder disputes the revocation |
| Recovery | A dispute does not restore the status by itself. If it succeeds, CRD issues a corrected credential, and SKL records new evidence that refers to the old one |
| Retry | RY-E |
| Audit | `credentials.credential.revoke`, `skills.evidence.revoke` |
| INT-13.T1 | Given a skill with E4 from a badge and E2 from a client, when the badge is revoked, then the skill shows E2 |
| INT-13.T2 | Given an open application, then the hiring team sees the notice and the stage is the same |
| INT-13.T3 | Given a closed application, then no notice is created |

### INT-14 Confirmed contribution to evidence

| Aspect | Contract |
| --- | --- |
| Source → destination | PRJ → SKL |
| Initiating event or call | PRJ-V02, PRJ-V01 |
| Business objective | Work that others confirm counts as proof |
| Data owner | PRJ owns project and contribution; SKL owns evidence |
| Data contract | PRJ-V02: `contribution_id` · `project_id` · `person_account_id` · `confirmer_account_id` · `relation` enum of PRJ-E02 · `skill_ids` · `is_mutual` · `confirmed_at`. PRJ-V01: `project_id` · `owner_id` · `skill_ids` · `published_at` |
| Permissions | The confirmer must be a listed collaborator, client or supervisor, and must not be the contributor |
| Consent | The contributor and the confirmer both see the exact text before confirming |
| Expected behaviour | 1. A published project without confirmation gives E1.<br>2. A confirmation gives E2, for the named skills only.<br>3. Two confirmations do not make E3.<br>4. A confirmer can withdraw; the evidence returns to E1.<br>5. Pairs of accounts that confirm each other repeatedly create a risk signal for TRS, not an automatic block |
| Timing | TM-2 |
| Failure scenarios | The confirmer's account is removed for fraud |
| Recovery | TRS-V01 on the confirmer starts a review of their confirmations; confirmed fraud revokes them |
| Retry | RY-E. Natural key: contribution, confirmer, skill |
| Audit | None |
| INT-14.T1 | Given one valid confirmation, then the skill has E2 evidence with the confirmer's name and relation |
| INT-14.T2 | Given a person confirms their own contribution, then the call answers 422 and no evidence exists |
| INT-14.T3 | Given the confirmer withdraws, then the level falls to E1 |

## 4. Career, work and campus

### INT-15 Proof and requirements to gaps

| Aspect | Contract |
| --- | --- |
| Source → destination | SKL and JOB → CAR |
| Initiating event or call | SKL-V01, SKL-V02, SKL-V03, JOB-V01; calls from CAR to SKL for the role map and to JOB for one chosen posting |
| Business objective | A person sees what is missing for the role they want, based on proof and real demand |
| Data owner | SKL owns role profiles and evidence; JOB owns postings; CAR owns the gap snapshot |
| Data contract | Role map: `role_profile_id` uuid · `requirements` [{`skill_id`, `importance` enum(required, helpful), `expected_level` enum(foundation, working, advanced, expert), `basis` enum(taxonomy, postings), `sample_size` int}] · `updated_at`. Person: `person_skill_id`, `skill_id`, `highest_valid_level`, `last_demonstrated_at`? |
| Permissions | CAR reads the skills of the goal's owner only |
| Consent | Purpose `career_guidance`. Without it the person can still compare by hand on a job page |
| Expected behaviour | 1. CAR computes a snapshot when a goal is set, when evidence changes, and when the role map changes.<br>2. Each requirement gets one state as defined in CAR-B04.<br>3. The view states the source and sample size of each requirement.<br>4. Live demand is used only from at least 30 posts of at least 5 employers (SKL-B18). Below that only the taxonomy is used, and the screen says so.<br>5. The result is not visible to employers |
| Timing | TM-1 when the person opens the page; TM-3 after events |
| Failure scenarios | No role map exists for a rare role |
| Recovery | The person picks up to 5 real postings as the reference, or starts from skills |
| Retry | RY-E for events; RY-C with the last snapshot and its date shown |
| Audit | None |
| INT-15.T1 | Given new E3 evidence for a required skill, then the requirement moves to `met` within 5 minutes |
| INT-15.T2 | Given 29 posts, then posting-based demand is not used and the text says that the sample is too small |
| INT-15.T3 | Security: given a recruiter, then no API answer contains another person's gap snapshot |

### INT-16 Gap to learning

| Aspect | Contract |
| --- | --- |
| Source → destination | CAR → LRN |
| Initiating event or call | CAR-V01; call from CAR to LRN, "options for a skill"; LRN-V02 and LRN-V03 update the plan item |
| Business objective | The next step is a concrete course or project, not general advice |
| Data owner | CAR owns goal and plan; LRN owns courses |
| Data contract | CAR-V01: `goal_id` uuid · `account_id` uuid · `role_profile_id`? uuid · `target_date`? date · `state` enum(active, paused, reached, dropped). Call: `skill_ids` uuid[] (at most 10), `language` lang[], `max_price`? money, `max_hours`? int. Answer for each option: `course_id`, `reason` text code, `proof_type` enum(E1, E3), `hours`, `price`, `promoted` false |
| Permissions | Personal context of the goal's owner |
| Consent | `career_guidance` |
| Expected behaviour | 1. For each gap, LRN returns at most 5 options (config), with at least one free option when one exists.<br>2. Options that end in graded proof come before options without it, and the reason is shown.<br>3. Paid placement is not allowed in this list.<br>4. Adding an option creates a plan item with a reference to the course.<br>5. LRN-V03 marks the plan item complete and publishes CAR-V02 |
| Timing | TM-1; completion TM-2 |
| Failure scenarios | The course is withdrawn after it was added |
| Recovery | The plan item shows "No longer offered" and asks LRN for replacements |
| Retry | RY-C |
| Audit | None |
| INT-16.T1 | Given a gap and a completed course that was in the plan, then the item is complete without the person's action |
| INT-16.T2 | Given a promoted course matches, then it holds no better place because of its promotion |
| INT-16.T3 | Given LRN is unavailable, then the plan still opens and shows "Course options can't be loaded now" |

### INT-17 Goal to jobs

| Aspect | Contract |
| --- | --- |
| Source → destination | CAR → JOB |
| Initiating event or call | CAR-V01 |
| Business objective | Alerts and recommendations follow the person's present goal, not their past |
| Data owner | CAR owns the goal; JOB owns alerts |
| Data contract | CAR-V01 as INT-16; `preferred_locations` and pay are read from PRO work preferences, not from CAR |
| Permissions | Default |
| Consent | `career_guidance`, and `recommendations` for use in ranking |
| Expected behaviour | 1. When a goal becomes active, JOB offers one alert draft for the target role. The person switches it on.<br>2. Recommendations use the goal as a stated reason: "Matches your goal: Data analyst".<br>3. A dropped or reached goal pauses alerts that came from it, with a notice and a one-step way to keep them |
| Timing | TM-3 |
| Failure scenarios | Goal and work preferences contradict each other |
| Recovery | The goal decides the role; the preferences decide place, pay and mode. The page shows both and links to each |
| Retry | RY-E |
| Audit | None |
| INT-17.T1 | Given a new goal, then an alert draft exists and no message is sent before the person switches it on |
| INT-17.T2 | Given the goal is dropped, then its alerts are paused and the person's own alerts are not |

### INT-18 Goal to mentors

| Aspect | Contract |
| --- | --- |
| Source → destination | CAR → MNT |
| Initiating event or call | CAR-V01; call from CAR to MNT, "mentors for a goal" |
| Business objective | A person finds someone who has made the same step |
| Data owner | CAR owns the goal; MNT owns mentor offers |
| Data contract | Call: `role_profile_id`, `skill_ids` (at most 10), `languages`, `max_price`?, `tz`. Answer: `mentor_profile_id`, `reasons` text code[] , `next_free_at`? timestamptz, `price`? money |
| Permissions | The mentor does not see the goal until the mentee puts it in a booking |
| Consent | `career_guidance` |
| Expected behaviour | 1. At most 5 mentors with reasons such as "Moved from support to data analysis".<br>2. Order: relevance, then language, then free time within 14 days. Price is not hidden in the order.<br>3. When a booking is made from the plan, CAR stores the booking reference; MNT-V02 completes the item |
| Timing | TM-1 |
| Failure scenarios | No suitable mentor |
| Recovery | The view offers communities and group sessions instead |
| Retry | RY-C |
| Audit | None |
| INT-18.T1 | Given a completed session booked from a plan item, then the item is complete |
| INT-18.T2 | Given a blocked mentor, then they are not suggested in either direction |

### INT-19 Application to pipeline

| Aspect | Contract |
| --- | --- |
| Source → destination | JOB → REC |
| Initiating event or call | JOB-V03, JOB-V04; REC reads the snapshot by a call to JOB |
| Business objective | Every application reaches the employer exactly once, as the candidate sent it |
| Data owner | JOB owns the application and snapshot; REC owns the candidate record and stage |
| Data contract | JOB-V03: `application_id` uuid · `posting_id` uuid · `posting_version_id` uuid · `account_id` uuid · `snapshot_id` uuid · `source` enum(search, alert, recommendation, referral, campus, agency, internal, external) · `referral_id`? uuid · `drive_id`? uuid · `submitted_at` timestamptz. JOB-V04: `application_id` · `posting_id` · `account_id` · `withdrawn_at` · `reason_code`? enum |
| Permissions | REC reads the snapshot only for members of that job's hiring team with `recruitment.candidate.read` |
| Consent | The application is the consent for this job and this employer. Use for a talent pool needs its own consent |
| Expected behaviour | 1. REC creates one candidate record in the first stage and links the snapshot.<br>2. The candidate sees "Received" as soon as JOB has stored the application, not only after REC reacts.<br>3. Withdrawal closes the candidate record, cancels interviews and tests, and hides contact details from the hiring team.<br>4. A new application after withdrawal or rejection creates a new record and shows earlier ones to people with the right to see them |
| Timing | TM-2 |
| Failure scenarios | The posting closes at the same moment; the event is lost to a failure in REC |
| Recovery | An application accepted by JOB before closing always counts. RC-2 compares applications with candidate records every hour |
| Retry | RY-E. Natural key: `application_id` |
| Audit | `jobs.application.submit`; each view of a snapshot |
| INT-19.T1 | Given the same submission is sent twice with one idempotency key, then one application and one candidate record exist |
| INT-19.T2 | Given the profile is edited after applying, then the hiring team sees the snapshot as it was sent |
| INT-19.T3 | Given withdrawal, then interviews are cancelled and the team can no longer open the résumé |
| INT-19.T4 | Given REC was down for 1 hour, then all applications of that hour have candidate records after recovery, in order |

### INT-20 Pipeline to candidate status

| Aspect | Contract |
| --- | --- |
| Source → destination | REC → JOB |
| Initiating event or call | REC-V01, REC-V03, REC-V04, REC-V05, REC-V06 |
| Business objective | The candidate always knows where they stand |
| Data owner | REC owns the stage; JOB owns the status shown to the candidate |
| Data contract | REC-V01: `candidate_record_id` uuid · `application_id` uuid · `posting_id` uuid · `from_stage_type`, `to_stage_type` enum(new, screening, assessment, interview, decision, offer, hired, closed) · `candidate_status` enum(received, in_review, assessment, interview, decision_pending, on_hold, offer, offer_closed, hired, not_selected, withdrawn, closed) · `changed_at`. REC-V05: `candidate_record_id` · `application_id` · `account_id` · `reason_code` enum · `feedback_shared` bool · `decided_at` |
| Permissions | Internal stage names, notes, scores and the name of the decider are not in the events |
| Consent | Default |
| Expected behaviour | 1. Each stage has a fixed type, and each type maps to one plain status.<br>2. The employer may rename stages for its team; the candidate sees the plain status.<br>3. A rejection becomes visible to the candidate when it is sent. The employer may delay the message by at most 3 days (config), and until then the team sees "Rejection scheduled".<br>4. An application without any change for 14 days (config) reminds the recruiter; the candidate sees the date of the last activity.<br>5. When the posting closes, open applications must be decided. After 30 days (config) they become "Closed without a decision" and the employer's response record shows it |
| Timing | TM-2 |
| Failure scenarios | A move is made by mistake |
| Recovery | The recruiter can undo within 10 minutes (config) before the candidate is notified. A later correction is shown as a correction |
| Retry | RY-E |
| Audit | `recruitment.candidate.move`, `recruitment.candidate.reject` |
| INT-20.T1 | Given a custom stage "Bar raiser" of type interview, then the candidate sees "Interview" |
| INT-20.T2 | Given two moves within a second, then the candidate's status is that of the later move |
| INT-20.T3 | Given an undo within 10 minutes, then the candidate receives no message |

### INT-21 Interview to thread, calendar and reminders

| Aspect | Contract |
| --- | --- |
| Source → destination | REC → MSG and PLT |
| Initiating event or call | Call from REC to PLT, "reserve slot"; then REC-V02; PLT-V03 when the room closes |
| Business objective | Nobody misses an interview because of a time zone or a lost link |
| Data owner | REC owns the interview; PLT owns calendar entries and rooms; MSG owns the thread |
| Data contract | REC-V02: `interview_id` uuid · `application_id` uuid · `candidate_record_id` uuid · `change` enum(scheduled, moved, cancelled) · `starts_at`, `ends_at` timestamptz · `tz` tz · `mode` enum(video, phone, onsite) · `participant_ids` uuid[] · `sequence` int. PLT-V03: `room_id` uuid · `subject_type` enum · `subject_id` uuid · `started_at`, `ended_at` · `attendees` [{`account_id`, `joined_seconds` int}] |
| Permissions | Only participants get the room link. The candidate sees interviewers' names and roles, not their calendars |
| Consent | Recording needs the agreement of every participant for each session and is off by default |
| Expected behaviour | 1. PLT holds the slot for all participants for 15 minutes (config) while the invitation is confirmed.<br>2. Each participant gets a calendar entry in their own time zone.<br>3. MSG opens or reuses the application thread and adds the interviewers when they need to write.<br>4. Reminders go out 24 hours and 1 hour before (config).<br>5. Moving raises `sequence` and updates the same entry. Cancelling removes it and frees the slot.<br>6. After the interview, REC asks interviewers for scorecards |
| Timing | Slot TM-1; the rest TM-2 |
| Failure scenarios | An interviewer's outside calendar cannot be read; the room fails to open |
| Recovery | The slot is marked "Calendar not checked". Each interview has a fallback, a phone number or a new room made by the recruiter in one step |
| Retry | RY-C for the slot; RY-E for the rest |
| Audit | `recruitment.interview.schedule`, `recruitment.interview.cancel` |
| INT-21.T1 | Given a candidate in Berlin and an interviewer in Pune, then both entries show the same moment in local time, also across a clock change |
| INT-21.T2 | Given two recruiters book the same slot at once, then one succeeds and the other sees free alternatives |
| INT-21.T3 | Given a moved interview, then no participant has two entries and old reminders do not fire |

### INT-22 Accepted offer to onboarding and experience

| Aspect | Contract |
| --- | --- |
| Source → destination | REC → ORG, CRD and PRO |
| Initiating event or call | REC-V04; CRD later reports to PRO with CRD-V03 |
| Business objective | The hire starts without retyping, and gains a verified experience entry |
| Data owner | REC owns the offer; ORG owns membership and onboarding; CRD the verification; PRO the experience entry |
| Data contract | REC-V04: `offer_id` uuid · `offer_version` int · `application_id` uuid · `candidate_record_id` uuid · `posting_id` uuid · `account_id` uuid · `org_id` uuid · `unit_id`? uuid · `job_title` text(120) · `start_date` date · `employment_type` enum · `accepted_at` timestamptz. Pay is not in the event |
| Permissions | ORG creates an invitation, not a membership. `organizations.member.invite` holders see it |
| Consent | The person agrees to add the entry to the profile, and separately to join the workspace |
| Expected behaviour | 1. ORG prepares an invitation, active from 14 days before the start date (config).<br>2. On the start date, CRD asks the employer to confirm that the person started.<br>3. PRO offers a draft experience entry. The person edits and accepts it.<br>4. The entry becomes verified when the employer has confirmed (INT-02).<br>5. Work preferences offer to switch off "open to work" |
| Timing | Draft TM-2; confirmation on the start date |
| Failure scenarios | The person does not start; the start date moves; the offer is withdrawn after acceptance |
| Recovery | "Did not start" closes the invitation and the draft, corrects the outcome in REC and in the recruitment figures. A moved date moves every step |
| Retry | RY-E. Natural key: `offer_id` |
| Audit | `recruitment.offer.accept`, `organizations.member.invite` |
| INT-22.T1 | Given an accepted offer, then the profile is unchanged until the person accepts the draft |
| INT-22.T2 | Given "did not start", then no verified entry exists and the invitation is closed |
| INT-22.T3 | Security: given any consumer of REC-V04, then pay is not in the payload or the logs |

### INT-23 Hiring outcome to career plan

| Aspect | Contract |
| --- | --- |
| Source → destination | REC → CAR |
| Initiating event or call | REC-V05, REC-V04; call from CAR to REC, "shared feedback for my application" |
| Business objective | Each application teaches the candidate something |
| Data owner | REC owns feedback; CAR owns the plan |
| Data contract | Events as INT-20 and INT-22. Call: `application_id`, `requirements` [{`skill_id`, `result` enum(met, partly, not_met, not_assessed)}], `comment`? text(1000), `shared_at` |
| Permissions | Only the candidate, and only what the employer chose to share |
| Consent | `career_guidance` |
| Expected behaviour | 1. CAR suggests an update of the plan from shared feedback. The person accepts or ignores it.<br>2. Without shared feedback, CAR says so and makes no guess about the reason.<br>3. After 5 rejections for one goal (config), CAR offers a review with a mentor or a change of filters, in neutral words.<br>4. An accepted offer proposes to mark the goal as reached and to plan an outcome check-in after 90 days (config) |
| Timing | TM-3 |
| Failure scenarios | The employer withdraws the feedback |
| Recovery | CAR removes the suggestion that came from it; accepted plan items stay |
| Retry | RY-E |
| Audit | None |
| INT-23.T1 | Given a rejection without feedback, then no cause is stated anywhere in CAR |
| INT-23.T2 | Given shared feedback "partly met" for a skill, then one suggestion names that skill and the source |
| INT-23.T3 | Given consent `career_guidance` is withdrawn, then the plan is not changed by outcomes |

### INT-24 Placement drives and the employer pipeline

| Aspect | Contract |
| --- | --- |
| Source → destination | CAM ↔ REC, through JOB for applications |
| Initiating event or call | Call from CAM to JOB, "create campus posting"; JOB-V03 with `drive_id`; then REC-V01, REC-V03, REC-V04, REC-V05 to CAM; CAM-V04 for outcomes |
| Business objective | The employer uses one pipeline, and the placement office sees the state of each of its students |
| Data owner | CAM owns the drive, rounds and policy; REC owns stages, decisions and offers |
| Data contract | Posting call: `drive_id`, `institution_id`, `eligible_batch_ids` uuid[], `opens_at`, `closes_at`. From REC events CAM uses `application_id`, `candidate_status`, `offer_id`. CAM-V04: `drive_id` uuid · `participation_id` uuid · `account_id` uuid · `institution_id` uuid · `outcome` enum(placed, not_placed, opted_out, offer_declined) · `offer_id`? uuid · `recorded_at` |
| Permissions | The placement office sees status and rounds of its own students in its own drives. It does not see scorecards, notes, or applications made outside drives |
| Consent | A student agrees when they register for a drive. The notice names what the institution and the employer see |
| Expected behaviour | 1. REC maps drive rounds to pipeline stages.<br>2. CAM shows round results when the employer releases them to the whole round.<br>3. An accepted offer applies the institution's one-offer policy: CAM asks JOB to withdraw the student from other drives of that institution, after the student has seen the consequence and confirmed the acceptance.<br>4. The policy never touches applications made outside drives.<br>5. When a participation is restored after a withdrawn offer or an upheld appeal, CAM asks JOB to reopen the linked application with the same content; JOB-V03 carries `reopened_by`, REC reactivates the same record and tells the employer that the platform or the institution reopened it (CAM-F05.R12) |
| Timing | TM-2; round release by the employer |
| Failure scenarios | Two offers are accepted at nearly the same time; an employer releases a round with missing results |
| Recovery | The first accepted offer by time stands. For the second, REC refuses with the policy as the reason while the drive policy is active. Missing results block the release and are listed |
| Retry | RY-C for the posting; RY-E for status |
| Audit | `campus.drive.publish`, `campus.policy.apply`, `campus.outcome.record` |
| INT-24.T1 | Given a one-offer policy and an accepted offer, then other drive applications are withdrawn and outside applications are untouched |
| INT-24.T2 | Security: given a placement officer, then a scorecard request answers 404 |
| INT-24.T3 | Given two acceptances 1 second apart, then exactly one is stored and the student sees which |

### INT-25 Institution records to eligibility

| Aspect | Contract |
| --- | --- |
| Source → destination | ORG → CAM (also COM and LRN) |
| Initiating event or call | Call from CAM to ORG, "check eligibility"; ORG-V05 |
| Business objective | Eligibility uses the institution's records, so students cannot be wrongly excluded or included by typing errors |
| Data owner | ORG holds the record for the institution |
| Data contract | Call: `rule` {`program_ids`, `batch_ids`, `min_marks`? decimal(5,2), `max_open_backlogs`? int, `max_past_backlogs`? int, `max_study_gap_months`? int}, `account_id`. Answer: `result` enum(eligible, not_eligible, cannot_check), `failed_rules` code[], `missing_facts` code[], `record_version` int. ORG-V05: `student_record_id` uuid · `account_id`? uuid · `institution_id` uuid · `batch_id` uuid · `status` enum(active, on_leave, graduated, left, transferred) · `changed_at` |
| Permissions | CAM gets the result with rule codes. The employer sees only that a student is eligible, and the grade only if the student includes it |
| Consent | The student linked their account to the student record |
| Expected behaviour | 1. Eligibility is checked when a student opens the drive and again when they register.<br>2. A failed rule is explained to the student with the recorded value and the way to ask for a correction.<br>3. A placement officer can grant an exception with a reason.<br>4. A change of record before registration closes is applied; after that it needs an officer's decision |
| Timing | TM-1 |
| Failure scenarios | The import of grades is late; a student is not linked |
| Recovery | A missing fact gives "Cannot be checked yet" with the missing item, never "Not eligible" (CAM-B15). An officer can decide such a case by hand. An unlinked student gets the linking step first |
| Retry | RY-C |
| Audit | `campus.eligibility.override` with a reason |
| INT-25.T1 | Given a grade below the rule, then the student sees the rule, their recorded value and "Ask for a correction" |
| INT-25.T2 | Given an exception by the officer, then registration works and the audit entry holds the reason |
| INT-25.T3 | Security: given an employer in the drive, then no answer contains the grades of students who did not share them |

### INT-26 Internship to record and evidence

| Aspect | Contract |
| --- | --- |
| Source → destination | CAM → CRD, SKL, PRO and ORG |
| Initiating event or call | CAM-V02 |
| Business objective | An internship ends with proof that the student can use for years |
| Data owner | CAM owns placement and evaluation; CRD the record; SKL the evidence |
| Data contract | `placement_id` uuid · `account_id` uuid · `employer_org_id` uuid · `institution_id`? uuid · `role_title` text(120) · `started_on`, `ended_on` date · `completion` enum(completed, ended_early) · `confirmed_by` uuid · `skill_claims` [{`skill_id`, `level` enum(E1, E2)}] |
| Permissions | The supervisor signs with `campus.placement.evaluate` |
| Consent | Written evaluation text stays private to the intern, the supervisor and the institution unless the intern shares it |
| Expected behaviour | 1. CRD issues an experience record: role, organization, dates, completed.<br>2. With a verified employer the dates and role are E4, and the skills that the supervisor confirmed are E2. With an unverified employer both are E1 (CAM-B11).<br>3. PRO offers a draft experience entry.<br>4. An internship that ended early creates no certificate. The person can still list it, and the employer can confirm the dates |
| Timing | TM-2 |
| Failure scenarios | The supervisor left before signing |
| Recovery | Another person with the permission signs; after 14 days (config) the institution is asked to help |
| Retry | RY-E. Natural key: `placement_id` |
| Audit | `campus.placement.complete` |
| INT-26.T1 | Given completion with 3 confirmed skills, then one record and 3 E2 evidence entries exist |
| INT-26.T2 | Given `ended_early`, then no certificate is issued and no reason is shown to others |
| INT-26.T3 | Given an unverified employer, then the record says "Issuer not verified" and dates, role and skills are E1 |

### INT-27 Assigned training

| Aspect | Contract |
| --- | --- |
| Source → destination | ORG → LRN, then LRN → ORG |
| Initiating event or call | ORG-V04; then LRN-V02, LRN-V03, LRN-V05 |
| Business objective | An organization trains its people and sees whether it worked |
| Data owner | ORG owns the assignment; LRN owns enrolment and progress |
| Data contract | ORG-V04: `assignment_id` uuid · `org_id` uuid · `unit_id`? uuid · `target_type` enum(course, path) · `target_id` uuid · `account_ids` uuid[] (at most 500 in one event) · `due_on`? date · `mandatory` bool · `seat_source` enum(licence, purchase, free). LRN-V02: `enrolment_id`, `account_id`, `course_id`, `org_id`?, `assignment_id`?, `started_at`. LRN-V05: `enrolment_id`, `account_id`, `org_id`?, `signal` enum(inactive, behind_schedule, failing) |
| Permissions | `organizations.training.assign`. Reports go to people with `organizations.training.read` for their units |
| Consent | The employee is told what the employer sees: assigned, started, completed, due date, and pass or not passed for mandatory tests. Answers, notes, scores and other courses are never shared (LRN-B39, ORG-B18). LRN-V05 reaches ORG only for programmes of an institution, never for an employer |
| Expected behaviour | 1. LRN takes a seat through the entitlement (INT-39) and creates one enrolment for each person.<br>2. If the person already has a personal enrolment, it is linked after they agree, and their earlier progress counts.<br>3. ORG updates the assignment from events.<br>4. When membership ends, access ends with it, but the learner keeps certificates and evidence |
| Timing | TM-3 for up to 5,000 people |
| Failure scenarios | Not enough seats; some people cannot be enrolled |
| Recovery | The rest are enrolled. The assignment shows "Partly done" with each person and cause, and can be repeated for them |
| Retry | RY-E. Natural key: assignment and account |
| Audit | `organizations.training.assign` |
| INT-27.T1 | Given 100 people and 90 seats, then 90 enrolments exist and 10 people are listed with the cause |
| INT-27.T2 | Given an employee leaves, then the certificate stays with them and ORG keeps only the completion fact by its retention rule |
| INT-27.T3 | Security: given the employer's report, then no quiz answer or personal course appears |

## 5. Commerce, network and trust

### INT-28 Paid course

| Aspect | Contract |
| --- | --- |
| Source → destination | LRN → PAY → LRN |
| Initiating event or call | Call from LRN to PAY, "create order"; then PAY-V01 and PAY-V02 |
| Business objective | Access follows payment exactly, in both directions |
| Data owner | LRN owns the course and enrolment; PAY owns price, order, entitlement and refund |
| Data contract | Order call: `buyer_account_id` uuid · `payer_org_id`? uuid · `lines` [{`product_id`, `quantity` int, `subject_type` enum(course, booking, ticket, promotion, plan), `subject_id` uuid}] · `return_path`. PAY-V01: `order_id` uuid · `buyer_type` enum(account, org) · `buyer_id` uuid · `lines` [{`order_line_id`, `product_kind` enum, `subject_type`, `subject_id`, `beneficiary_account_id`? uuid, `quantity` int, `entitlement_id`? uuid}] · `paid_at` · `on_account` bool. The event holds no amounts. PAY-V02: `order_id`, `refund_id` uuid, `full` bool, `lines` [{`order_line_id`, `subject_type`, `subject_id`, `access_ends` bool}], `cause` enum(request, cancelled_service, dispute, chargeback, platform) |
| Permissions | The buyer sees the order. The instructor sees the enrolment and earnings, not payment details |
| Consent | The price with tax, the refund rule and the access period are shown before payment. Buyers must be 18 or older |
| Expected behaviour | See [section 8.3](#83-paid-course-with-refund). In short: 1. LRN reserves nothing; PAY takes the price from its own catalogue, never from the browser.<br>2. PAY-V01 creates the enrolment.<br>3. PAY-V02 closes the access grant of each line with `access_ends` true. Access from another source stays.<br>4. PAY asks LRN for the share of required items opened before it decides a refund (LRN-B08).<br>5. No refund or chargeback revokes a credential by itself (PAY-B26) |
| Timing | Access TM-2 after payment is confirmed. The page shows "Payment received, opening your course" and then opens it |
| Failure scenarios | Payment succeeds but the course has closed in the meantime; the buyer closes the browser; the confirmation is late |
| Recovery | A closed course leads to an automatic full refund. The order page always shows the true state, also after the browser was closed |
| Retry | RY-C with an idempotency key; RY-E. Natural key: `order_line_id` |
| Audit | `payments.order.create`, `payments.refund.approve` |
| INT-28.T1 | Given a payment confirmed twice by the provider, then one enrolment and one set of ledger entries exist |
| INT-28.T2 | Given a full refund, then lessons are closed within 10 seconds and the learner's own notes can still be exported |
| INT-28.T3 | Given the browser sends a lower price, then the order uses the catalogue price |
| INT-28.T4 | Given a chargeback after a certificate, then the certificate stays valid and staff get a case only if fraud is suspected |

### INT-29 Paid mentoring

| Aspect | Contract |
| --- | --- |
| Source → destination | MNT → PAY → MNT |
| Initiating event or call | Call from MNT, "create order"; PAY-V01; MNT-V01, MNT-V02, MNT-V03; PAY-V02 |
| Business objective | A mentee pays with protection, and the mentor is paid for sessions that took place |
| Data owner | MNT owns the booking and cancellation facts; PAY owns the money |
| Data contract | MNT-V01: `booking_id`, `session_id`, `mentor_account_id`, `mentee_account_id`, `starts_at`, `ends_at`, `order_line_id`?, `programme_id`?, `involves_minor`, `change` enum(new, moved). MNT-V02: `booking_id`, `session_id`, `mentor_account_id`, `mentee_account_id`, `order_line_id`?, `outcome` enum(held, mentee_no_show), `release_paused`, `ended_at`. MNT-V03: `booking_id`, `session_id`, `order_line_id`?, `end_kind`, `refund_percent` int(0 to 100), `starts_at` |
| Permissions | Only the two parties and `staff_finance` see the amounts |
| Consent | The cancellation rule is shown before payment and stored with the booking |
| Expected behaviour | 1. The slot is held for 10 minutes (config, MNT-B07) during checkout.<br>2. PAY-V01 confirms the booking.<br>3. The mentor's share becomes payable 4 days after the session (config, PAY-B18), unless a problem is reported within 72 hours.<br>4. MNT computes the refund percentage from the stored rule; PAY carries it out. Cancellation by the mentor, or absence of the mentor, always returns 100%.<br>5. Absence is judged from PLT-V03 and can be contested for 72 hours (config) |
| Timing | Slot TM-1; confirmation TM-2 |
| Failure scenarios | Payment is confirmed after the slot was released; the platform's room failed |
| Recovery | If the slot is still free, it is booked; otherwise the money is returned in full with an offer of other times. A room failure counts as cancellation by the system: full refund or a new time, by the mentee's choice |
| Retry | RY-C with an idempotency key; RY-E. Natural key: `booking_id` |
| Audit | `mentorship.booking.cancel`, `payments.refund.approve` |
| INT-29.T1 | Given a held session with no report, then the mentor's share is payable after 3 days and not before |
| INT-29.T2 | Given the mentor cancels 1 hour before, then the refund is 100% |
| INT-29.T3 | Given payment confirmation arrives after the slot went to another person, then a full refund starts without a request |

### INT-30 Event tickets

| Aspect | Contract |
| --- | --- |
| Source → destination | EVT → PAY → EVT |
| Initiating event or call | Call from EVT, "create order"; PAY-V01; EVT-V02; EVT-V05; PAY-V02 |
| Business objective | Tickets match seats, and a cancelled event returns the money without a request |
| Data owner | EVT owns capacity and registration; PAY owns the money |
| Data contract | EVT-V02: `registration_id` uuid · `event_id` uuid · `account_id` uuid · `ticket_type_id` uuid · `order_id`? uuid · `confirmed_at`. EVT-V05: `event_id` uuid · `org_id`? uuid · `reason_class` enum(organizer, platform_policy, provider_failure) · `cancelled_at` |
| Permissions | `events.event.cancel` for cancellation |
| Consent | Refund terms are shown before payment |
| Expected behaviour | 1. EVT holds a seat for 15 minutes (config) during checkout.<br>2. PAY-V01 confirms the registration; a free ticket is confirmed without PAY.<br>3. On EVT-V05, PAY refunds all paid orders in full, in batches.<br>4. A refund frees the seat and offers it to the waiting list, unless the event is cancelled or has started.<br>5. The organizer's payout waits until 3 days after the event has ended (config, PAY-B18) |
| Timing | Confirmation TM-2; refund orders for a cancelled event start within 1 hour |
| Failure scenarios | The organizer's balance does not cover the refunds |
| Recovery | Because the payout waits, funds are normally with the payment partner. A shortfall becomes a receivable from the organizer and does not delay attendees |
| Retry | RY-C with an idempotency key; RY-E. Natural key: `order_line_id` |
| Audit | `events.event.cancel`, `payments.refund.approve` |
| INT-30.T1 | Given 200 paid registrations, when the event is cancelled, then 200 refunds start and each attendee gets one message |
| INT-30.T2 | Given the last seat and two buyers, then one holds it and the other joins the waiting list without payment |
| INT-30.T3 | Given the refund event is replayed, then no second refund is made |

### INT-31 Contract money

| Aspect | Contract |
| --- | --- |
| Source → destination | FRL ↔ PAY |
| Initiating event or call | FRL-V01; call from FRL, "secure milestone"; PAY-V05; FRL-V02; PAY-V06; FRL-V04 |
| Business objective | The freelancer knows the money is there, and the client knows it moves only for accepted work |
| Data owner | FRL owns the contract, milestone and acceptance; PAY owns the held fund |
| Data contract | FRL-V01: `contract_id` uuid · `client_account_id` uuid · `client_org_id`? uuid · `freelancer_account_id` uuid · `currency` char(3) · `milestone_ids` uuid[]. Secure call: `contract_id`, `milestone_id`, `amount` money. PAY-V05: `held_fund_id` uuid · `contract_id` · `milestone_id` · `secured_at`. FRL-V02: `contract_id`, `milestone_id`, `accepted_by` enum(client, automatic, dispute_decision), `accepted_at`. PAY-V06: `held_fund_id`, `contract_id`, `milestone_id`, `outcome` enum(released, returned, split), `at` timestamptz. FRL reads amounts from PAY by a call. PAY calls FRL when a bank dispute opens on a held fund and when it is won; a lost one arrives as PAY-V06 `returned`. FRL-V04: `dispute_id` uuid, `contract_id`, `milestone_id`, `opened_by` uuid, `opened_at` |
| Permissions | Only the client can secure and accept. A split needs the signed agreement of both parties or a dispute decision (FRL-B15) |
| Consent | Both parties sign the terms, including the automatic acceptance period |
| Expected behaviour | See [section 8.7](#87-contract-milestone). In short: 1. Work on a milestone shows "Money secured" only after PAY-V05.<br>2. Acceptance releases; no answer within 14 days after delivery (config) counts as acceptance after two reminders.<br>3. A dispute blocks release until it is decided.<br>4. The licensed partner holds the money; TalentSphere holds a record only |
| Timing | TM-2 on our side; the partner's transfer time is shown |
| Failure scenarios | The partner's maximum holding period is reached; the freelancer's payout account is blocked |
| Recovery | 14 days before the limit both parties are asked to release, return or open a dispute. A blocked account keeps the money held and shows the freelancer what to do |
| Retry | RY-C with an idempotency key; RY-E. Natural key: `milestone_id` and step |
| Audit | `payments.held_fund.secure`, `payments.held_fund.release`, `freelance.milestone.accept` |
| INT-31.T1 | Given acceptance is sent twice, then one release is made |
| INT-31.T2 | Given a dispute is opened one second before automatic acceptance, then no release happens |
| INT-31.T3 | Given a split decision of 60% and 40%, then the two transfers and the fee add up to the held amount in minor units |

### INT-32 Finished contract to evidence

| Aspect | Contract |
| --- | --- |
| Source → destination | FRL → SKL, PRJ and CRD |
| Initiating event or call | FRL-V03 |
| Business objective | Paid work builds the freelancer's record without exposing the client |
| Data owner | FRL owns contract and reviews |
| Data contract | `contract_id` uuid · `freelancer_account_id` uuid · `client_org_id`? uuid · `client_account_id` uuid · `completed_at` timestamptz · `outcome` enum(completed, ended_by_agreement, ended_unanswered) · `skill_claims` [{`skill_id`, `level` enum(E2)}] · `client_disclosure` enum(named, anonymous, none) |
| Permissions | Default |
| Consent | The client chooses the disclosure in the completion form. `none` means that no project draft and no record is made |
| Expected behaviour | 1. SKL records E2 evidence for the skills that the client confirmed.<br>2. PRJ makes a private draft with the agreed title and the allowed files.<br>3. CRD issues a work record only when the client is a verified organization and chose `named`.<br>4. With `anonymous`, the text is "Client in" and the industry (FRL-B25).<br>5. A contract that ended early, by agreement or unanswered, gives evidence only for accepted milestones |
| Timing | TM-3 |
| Failure scenarios | The client withdraws the disclosure later |
| Recovery | Future views become anonymous; evidence strength stays |
| Retry | RY-E. Natural key: `contract_id` and skill |
| Audit | `freelance.disclosure.change` |
| INT-32.T1 | Given disclosure `none`, then E2 evidence exists with "Client confirmed, name withheld", and no draft or record exists |
| INT-32.T2 | Given the client confirmed 2 of 5 skills, then only 2 get evidence |
| INT-32.T3 | Given a change from `named` to `anonymous`, then the public project hides the name within 10 seconds |

### INT-33 Events to evidence

| Aspect | Contract |
| --- | --- |
| Source → destination | EVT → SKL and CRD (EVT-V04 also reaches SOC and PRJ) |
| Initiating event or call | EVT-V03, EVT-V04 |
| Business objective | Being present and winning are recorded as different things |
| Data owner | EVT |
| Data contract | EVT-V03: `event_id` uuid · `registration_id` uuid · `account_id` uuid · `presence` enum(checked_in, online_verified) · `share_attended` int(0 to 100) · `skill_ids` uuid[] · `recorded_at`. EVT-V04: `event_id` · `result_version` int · `results` [{`entry_id`, `account_ids` uuid[], `rank`? int, `award`? text(80), `skill_claims` [{`skill_id`, `level` enum(E3)}]}] (at most 500 in one event) · `published_at` |
| Permissions | The organizer publishes results with `events.result.publish` |
| Consent | Attendance evidence is private. Public ranking needs the participant's choice |
| Expected behaviour | 1. Attendance of at least 70% (config) gives E1 for the topics of the event.<br>2. A placed result or a score above the published mark in a contest or judged hackathon gives E3.<br>3. A certificate is issued only if the event has a template.<br>4. PRJ links the hackathon entry to the team's project; SOC offers a post draft.<br>5. A corrected result (`result_version` 2 or higher) replaces evidence |
| Timing | TM-3 |
| Failure scenarios | An offline check-in list is sent the next day |
| Recovery | Late check-ins are accepted for 7 days (config) and use the time of the scan |
| Retry | RY-E. Natural key: registration, or entry and account |
| Audit | `events.result.publish` |
| INT-33.T1 | Given attendance of 69%, then no evidence is made; given 70%, then E1 |
| INT-33.T2 | Given a corrected result removes an award, then the E3 evidence is revoked and the person is told |
| INT-33.T3 | Given a team result, then each listed member gets their own record |

### INT-34 Connections and messaging rights

| Aspect | Contract |
| --- | --- |
| Source → destination | SOC → MSG |
| Initiating event or call | SOC-V01, SOC-V03; call from MSG to SOC, "relation between two people", before every first message |
| Business objective | People can write to those they know and are protected from the rest |
| Data owner | SOC owns relations; MSG owns contact rules |
| Data contract | SOC-V01: `connection_id` uuid · `account_ids` uuid[2] · `accepted_at`. SOC-V03: `blocker_id` uuid · `blocked_id` uuid · `created_at`. Call answer: `connected` bool, `blocked` bool (either direction, without saying which) |
| Permissions | The blocked person is never told |
| Consent | Accepting a connection allows direct messages, and each person can change that rule |
| Expected behaviour | 1. After acceptance, an open message request between the two becomes a conversation.<br>2. A block closes direct conversations for both, removes the connection and follows, and hides each from the other in search, suggestions and mentor lists.<br>3. In a shared work context, for example an active contract, the context thread stays open for the matter itself; the screen says so before blocking.<br>4. An existing booking with a blocked mentor is offered for cancellation with full refund |
| Timing | Block: TM-1 for messages, TM-2 elsewhere. The call protects the gap |
| Failure scenarios | A message is on its way at the moment of blocking |
| Recovery | MSG checks the relation when it stores the message; a message stored after the block is not delivered |
| Retry | RY-C: if SOC does not answer, MSG treats strangers as strangers and refuses first messages |
| Audit | None; blocks are P3 data |
| INT-34.T1 | Given a block, when the blocked person sends a message, then it is not delivered and the sender sees the ordinary "can't be delivered" text |
| INT-34.T2 | Given an accepted connection, then an open message request becomes a normal conversation |
| INT-34.T3 | Given SOC is unavailable, then a stranger cannot start a conversation |

### INT-35 Reports, decisions and enforcement

| Aspect | Contract |
| --- | --- |
| Source → destination | Every content domain → TRS → every content domain |
| Initiating event or call | Call to TRS, "create report", from any surface; SOC-V02, MSG-V01, ASM-V04, FRL-V04, IDN-V07 as signals; then TRS-V01 and TRS-V02 |
| Business objective | One decision is obeyed on every surface, with a reason and a way to appeal |
| Data owner | TRS owns report, case and action; the content domain owns the content and its restricted state |
| Data contract | Report: `subject_type` enum · `subject_id` uuid · `subject_version` int · `category` enum · `note`? text(1000) · `context_ref`? uuid. TRS-V01: `action_id` uuid · `case_id` uuid · `subject_type` · `subject_id` · `subject_owner_id` uuid · `action` enum(label, limit_reach, hide, remove, suspend_feature, restrict_account, restrict_organization) · `reason_code` enum · `starts_at` · `ends_at`? · `appeal_until` timestamptz. TRS-V02: `action_id`, `case_id`, `subject_type`, `subject_id`, `cause` enum(appeal, expiry, correction), `reversed_at` |
| Permissions | Only TRS creates actions. A community moderator acts inside the community and can pass a case on |
| Consent | The reporter's identity is never shown to the reported person |
| Expected behaviour | 1. TRS asks the content domain for a frozen copy of the subject as evidence, at the reported version.<br>2. The domain carries out the action and confirms with a call, "action applied".<br>3. PLT removes the subject from search and suggestions.<br>4. The owner gets the reason, the rule, the duration and the appeal link; the reporter gets the result in general words.<br>5. TRS-V02 restores the earlier state, not merely "visible".<br>6. For the highest risk categories the domain hides content first and TRS reviews it afterwards |
| Timing | Report TM-1; action TM-2; an unconfirmed action after 5 minutes alerts the on-call person. Legal time limits are held by TRS |
| Failure scenarios | The content was edited after the report; the owning domain does not confirm; the content was deleted by its author |
| Recovery | The frozen copy is the evidence. Until confirmation, PLT and the public pages check TRS's block list |
| Retry | RY-E, first 3 attempts within 1 minute |
| Audit | `trust.action.apply`, `trust.action.reverse`, each view of evidence |
| INT-35.T1 | Given a removed post, then its page, feed, search and share card no longer show it within 10 seconds |
| INT-35.T2 | Given a successful appeal, then the post has its earlier audience and comments |
| INT-35.T3 | Given the content domain never confirms, then an alert is raised after 5 minutes and the block list still hides the subject |
| INT-35.T4 | Security: given the reported person exports their data, then the reporter's identity is not in it |

### INT-36 Account deletion

| Aspect | Contract |
| --- | --- |
| Source → destination | IDN → every domain → IDN |
| Initiating event or call | IDN-V03, then IDN-V04; calls "erasure check" and "erasure confirmed" |
| Business objective | A person can leave, and TalentSphere can show that nothing was forgotten |
| Data owner | IDN owns the request; each domain owns the erasure of its data |
| Data contract | Subject of both events: the account. IDN-V03: `request_id` uuid · `phase` enum(scheduled, cancelled) · `requested_at` · `erase_after`? timestamptz. Check answer: `domain`, `blockers` [{`code`, `resolvable_by_person` bool, `until`? date}]. IDN-V04: `request_id`, `erased_at`. Confirmation: `request_id`, `domain`, `erased` int, `anonymized` int, `kept` [{`entity`, `count` int, `reason_code`, `until`? date}], `finished_at` |
| Permissions | Only the person, with step-up sign-in, or `staff_privacy` on a proven request |
| Consent | The screen lists what is erased, anonymized and kept, with reasons, before confirmation |
| Expected behaviour | See [section 8.5](#85-account-erasure). In short: 1. IDN-V03 restricts the account at once.<br>2. After 14 days of waiting (config) without cancellation, and with no open blocker, IDN publishes IDN-V04.<br>3. Each domain applies the deletion code of each entity and confirms.<br>4. IDN closes the request only when all domains have confirmed |
| Timing | Restriction TM-2; complete within 30 days after confirmation of the request |
| Failure scenarios | One domain fails; money is owed; a legal hold applies; a file remains in a cache or a backup |
| Recovery | The request shows which domain is missing; an alert is raised 5 days after IDN-V04. Backups expire by their own period, and a restored backup runs through the erasure list before use |
| Retry | RY-E, then a daily repeat until confirmed |
| Audit | `identity.account.delete_request`, `identity.account.erase`; the proof holds counts and codes, no personal data |
| INT-36.T1 | Given a completed request, then a search for the account's identifiers over all stores finds only records listed as kept |
| INT-36.T2 | Given one domain does not confirm, then the request stays open and the privacy team is alerted |
| INT-36.T3 | Given the person signs in during the waiting time and cancels, then all restrictions are lifted and nothing is lost |
| INT-36.T4 | Given an organization's hiring records, then they are handled by DEL-OWNER and the organization is told what it must do |

### INT-37 Withdrawn consent

| Aspect | Contract |
| --- | --- |
| Source → destination | IDN → every domain that uses the purpose |
| Initiating event or call | IDN-V05; call to IDN, "has consent", before each use for an optional purpose |
| Business objective | "No" takes effect everywhere at once |
| Data owner | IDN |
| Data contract | Subject of the envelope: the account. `purpose` enum(recruiter_discovery, career_guidance, recommendations, analytics, ai_assistance, verification, talent_pool, workforce_skills, recording, external_ai_training, equality_monitoring, research, partner_sharing, pay_insight, alumni_link, terms, marketing_email, marketing_sms, model_training) · `scope_org_id`? uuid · `state` enum(granted, withdrawn, expired) · `notice_version` int · `changed_at` |
| Permissions | Only the person, or the guardian for a minor |
| Consent | This is the consent flow itself |
| Expected behaviour | 1. The call refuses use from the moment of withdrawal.<br>2. Consumers stop jobs, delete data that was derived only for this purpose, and keep what another basis needs.<br>3. Withdrawal never closes an open application, booking or contract.<br>4. A later grant starts afresh; deleted derived data is not brought back |
| Timing | Use stops TM-1; deletion of derived data TM-4 |
| Failure scenarios | A batch job is running; IDN does not answer |
| Recovery | Jobs check consent for each person at the time of processing. No answer means "not granted" |
| Retry | RY-E |
| Audit | `identity.consent.change` |
| INT-37.T1 | Given `recruiter_discovery` is withdrawn, then the next recruiter search omits the person |
| INT-37.T2 | Given `recommendations` is withdrawn, then stored suggestions are deleted within 24 hours and lists use only the present search terms |
| INT-37.T3 | Given `talent_pool` is withdrawn for one organization, then only that organization's pool is changed |

### INT-38 Membership to permissions

| Aspect | Contract |
| --- | --- |
| Source → destination | ORG → IDN (PLT, MSG and REC also react) |
| Initiating event or call | Call from ORG to IDN, "set grants", in the same step as the change; ORG-V03; IDN answers with IDN-V06 |
| Business objective | A person who leaves an organization loses access at that moment |
| Data owner | ORG owns membership; IDN owns grants |
| Data contract | Call: `membership_id`, `account_id`, `org_id`, `roles` [{`role_id`, `unit_id`?, `ends_at`?}]. ORG-V03: `membership_id` · `org_id` · `account_id` · `change` enum(joined, roles_changed, suspended, left, removed) · `role_keys` text[] · `unit_ids` uuid[] · `effective_at`. IDN-V06, with the account as subject: `org_id`?, `grant_kind` enum(role, delegation, capability), `grant_version` int |
| Permissions | `organizations.member.invite`, `organizations.member.remove` or `identity.grant.manage`, by the kind of change. Nobody can give a role that holds more rights than their own, except the owner |
| Consent | The person accepted the invitation |
| Expected behaviour | 1. Removal revokes grants, delegations and organization API tokens and ends the active organization context in every session.<br>2. Open work of the person (interviews, jobs, cases) is listed for reassignment before removal is confirmed.<br>3. The last owner cannot leave or be removed.<br>4. MSG closes organization threads for the person; REC removes them from hiring teams |
| Timing | TM-1 for permissions; TM-2 for the rest |
| Failure scenarios | IDN fails during removal |
| Recovery | The membership change and the grant change are one transaction in one database; both fail or both succeed |
| Retry | RY-C; RY-E for reactions |
| Audit | `organizations.member.change`, `identity.grant.change` |
| INT-38.T1 | Given a removed recruiter with an open page, when they load a candidate, then the answer is 404 |
| INT-38.T2 | Given the last owner tries to leave, then the action is refused with the way to transfer ownership |
| INT-38.T3 | Security: given an admin assigns a role with more rights than their own, then the call answers 403 |

## 6. Shared services

### INT-39 Plans and limits

| Aspect | Contract |
| --- | --- |
| Source → destination | PAY → every gated domain |
| Initiating event or call | PAY-V03; calls to PAY, "check entitlement", "use one unit" and "return one unit" |
| Business objective | What a customer paid for is what the product allows, everywhere |
| Data owner | PAY |
| Data contract | PAY-V03: `holder_type` enum(account, org) · `holder_id` uuid · `entitlement_id` uuid · `key` text · `limit`? int · `state` enum(active, grace, ended, revoked) · `valid_until`? · `over_limit` bool. Check answer: `allowed` bool, `limit`?, `used`?, `resets_at`?. Use call adds `amount` int and `reference_id` uuid |
| Permissions | Domains can read and use, never grant |
| Consent | Default |
| Expected behaviour | 1. The domain names a feature key, never a plan name.<br>2. A counted limit is used in the same transaction as the action, and returned if the action is undone.<br>3. A failed renewal is retried for 14 days (config, PAY-B14) with full use and clear notices.<br>4. After a downgrade nothing is deleted. New items are blocked, and the customer has 14 days (config, PAY-B13) to choose which stay active.<br>5. Safety, privacy, export, and applying to a job are never gated |
| Timing | TM-2; the check is TM-1 with a stored answer of at most 60 seconds |
| Failure scenarios | PAY does not answer; two people use the last unit |
| Recovery | The last known answer is valid for 1 hour (config); without one, reading is allowed and paid actions wait. The last unit goes to one person |
| Retry | RY-C with `reference_id` as the key; RY-E |
| Audit | Manual grants: `payments.entitlement.grant` |
| INT-39.T1 | Given one unit left and two simultaneous uses, then one succeeds and one gets 402 |
| INT-39.T2 | Given a downgrade from 10 to 3 active jobs, then no job is deleted and the admin is asked to choose |
| INT-39.T3 | Given an expired plan, then data export still works, including the export of the organization's own records (ORG-F01) |

### INT-40 Notifications

| Aspect | Contract |
| --- | --- |
| Source → destination | Every domain → PLT |
| Initiating event or call | The events listed for PLT in the event register, or a call "notify" for matters without an event; PLT-V02 when delivery fails for good |
| Business objective | People hear what matters once, in their language and at a suitable time |
| Data owner | PLT owns message, preference and delivery; the source owns the fact |
| Data contract | `recipient_id` uuid · `template_key` text · `category` enum(security, transaction, hiring, learning, social, community, marketing, digest) · `subject_type`, `subject_id` · `params` json (IDs, dates, numbers and names that the recipient may see) · `not_before`? · `expires_at`? · `collapse_key`? text |
| Permissions | PLT asks the source for display text at the time of sending, as the recipient. If the recipient may no longer see the subject, nothing is sent |
| Consent | `security` and `transaction` cannot be switched off. Appointments, contracts and money are `transaction`. All others follow the person's choice by category and channel; `marketing` needs opt-in |
| Expected behaviour | 1. PLT chooses the channel: in-app always, then push, email or SMS by preference and urgency.<br>2. Quiet hours are 21:00 to 08:00 local time (config), except for security and for an appointment that starts within 12 hours (PLT-B03).<br>3. Messages with the same `collapse_key` within 15 minutes become one.<br>4. Email shows no scores, pay, health data or rejection details; it says that there is news and links to the page.<br>5. An address that fails for good is marked, and IDN asks the person to correct it |
| Timing | Security TM-2; others TM-3 |
| Failure scenarios | The outside sender is down; the matter ends before sending |
| Recovery | A second sender for security codes. An expired message is dropped and recorded |
| Retry | RY-X for each channel |
| Audit | Security and legal notices keep proof of delivery |
| INT-40.T1 | Given social email is off, then a new comment appears in the app and no email is sent |
| INT-40.T2 | Given 12 reactions within 15 minutes, then one message says 12 |
| INT-40.T3 | Given the subject was removed before sending, then nothing is sent |
| INT-40.T4 | Given a rejection, then the email text contains neither the word "rejected" nor the reason |

### INT-41 Search index

| Aspect | Contract |
| --- | --- |
| Source → destination | Every searchable domain → PLT |
| Initiating event or call | Events of the source domain; call from PLT to the source, "searchable document" |
| Business objective | One search that never shows what the reader may not see |
| Data owner | The source owns the content; PLT owns the copy in the index |
| Data contract | `entity_type` enum · `entity_id` uuid · `entity_version` int · `audience` {`kind` enum(public, members, organization, unit, list), `ids` uuid[]} · `title` text(200) · `summary`? text(500) · `facets` json by type · `skill_ids` uuid[] · `language` lang · `status` enum(visible, hidden) · `promoted` bool |
| Permissions | The query adds the reader's context as a filter. The result page is checked by the source |
| Consent | People: INT-03 |
| Expected behaviour | 1. Only published content enters the index; drafts, messages, notes and scores never do.<br>2. A removal is processed before any other change.<br>3. Counts are computed after the access filter.<br>4. Promotion is a separate labelled block with its own order.<br>5. The complete index can be rebuilt from the sources without a pause in search |
| Timing | Removal within 10 seconds, always; other changes within 60 seconds for 95 of 100 |
| Failure scenarios | The index is not available |
| Recovery | Each domain's own list still works with basic filters; the search page says "Search is limited at the moment" |
| Retry | RY-E; RC-2 daily by `entity_version` |
| Audit | Recruiter searches for people are logged with purpose and filters |
| INT-41.T1 | Security: given a private community, then a non-member finds neither its threads nor a count of them |
| INT-41.T2 | Given a rebuild is running, then search answers from the old index until the new one is complete |
| INT-41.T3 | Given a closed job, then it leaves job search within 10 seconds |

### INT-42 AI gateway

| Aspect | Contract |
| --- | --- |
| Source → destination | Every domain that uses AI → PLT → the domain |
| Initiating event or call | Call "AI request" |
| Business objective | AI helps under one policy, with known cost, and never decides about people |
| Data owner | The asking domain owns input and accepted output; PLT owns the request record |
| Data contract | Request: `use_case_key` text · `account_id` uuid · `org_id`? uuid · `inputs` json (only fields listed for the use case) · `language` lang · `source_refs` [{type, id}]. Answer: `ai_request_id` uuid · `status` enum(ok, refused, limited, unavailable) · `output` json by the schema of the use case · `citations`? · `model_ref` text · `label` "Made with AI" |
| Permissions | The use case must be active for the region, organization and age. PLT checks that no assessment that restricts AI is open for the person |
| Consent | Purpose `ai_assistance`. An organization can switch off use cases for its members |
| Expected behaviour | 1. PLT removes contact details and identifiers that the use case does not need.<br>2. It checks policy, limit and cost before the call, and checks the output against the schema and safety rules after it.<br>3. The person sees a draft and must accept it before it is saved or sent.<br>4. The accepted text carries the AI origin in its record.<br>5. Forbidden: ranking or rejecting candidates, final grades, sanctions, verification, inferring emotion, personality, health or protected characteristics |
| Timing | First words within 3 seconds, complete within 30 seconds; longer work runs in the background |
| Failure scenarios | The model provider is down; the output breaks the schema; text in a document tries to give orders to the model |
| Recovery | Every AI function has a way to go on without AI. Bad output is asked for once more, then "No suggestion this time". Content from users is always marked as data for the model |
| Retry | RY-X with 1 repeat, then a second provider if configured |
| Audit | Use case, model, cost, outcome. Content is kept 30 days (config) only when the person agreed or a case needs it (PLT-B28) |
| INT-42.T1 | Given an open assessment with "AI not allowed", then every use case answers `limited`, also in a second browser |
| INT-42.T2 | Security: given a résumé with hidden orders to the model, then the output contains no approval or ranking and the domain changes no state |
| INT-42.T3 | Given the provider is down, then the résumé form still works by hand |

### INT-43 Taxonomy release

| Aspect | Contract |
| --- | --- |
| Source → destination | SKL → every user of the taxonomy |
| Initiating event or call | SKL-V04; call to SKL, "changes of a release" |
| Business objective | Skills keep their meaning when the vocabulary grows |
| Data owner | SKL |
| Data contract | Event: `release_id` uuid · `release_number` int · `effective_at` · `counts` {added, renamed, merged, split, retired int}. Call, in pages: `change` enum(added, renamed, merged, split, retired), `skill_id`, `target_ids` uuid[], `note` text(300) |
| Permissions | Release needs `skills.taxonomy.publish` and two people |
| Consent | None |
| Expected behaviour | 1. Domains store `skill_id`, never the name, so a rename needs no work.<br>2. Merged: references move to the target; two records of one person become one, with all evidence.<br>3. Split: published records keep the old skill marked "Choose a more exact skill"; the owner decides.<br>4. Retired: still shown on old records, not offered for new ones.<br>5. Snapshots and issued credentials keep the skill and name as issued |
| Timing | TM-4; a release is announced 7 days before (config) |
| Failure scenarios | The release has an error |
| Recovery | A new release that reverses the change; each domain keeps the old ID for 90 days (config) for this purpose |
| Retry | RY-E; work runs in batches that can continue |
| Audit | `skills.taxonomy.publish` |
| INT-43.T1 | Given two merged skills with E2 and E3 evidence, then the person has one skill with both records and level E3 |
| INT-43.T2 | Given a split, then no job post changes its requirements without its owner |
| INT-43.T3 | Given a signed credential, then its content and signature stay the same after a release |

### INT-44 Accepted answers

| Aspect | Contract |
| --- | --- |
| Source → destination | COM → SKL |
| Initiating event or call | COM-V02 |
| Business objective | Helping others leaves a modest trace |
| Data owner | COM owns the answer |
| Data contract | `thread_id` uuid · `reply_id` uuid · `community_id` uuid · `author_id` uuid · `accepted_by` uuid · `skill_ids` uuid[] (at most 3) · `state` enum(accepted, unaccepted) · `changed_at` |
| Permissions | The asker or a moderator accepts; accepting one's own answer gives no evidence |
| Consent | The author must switch this source on (COM-B10). Answers in private communities give evidence without a link or the community's name |
| Expected behaviour | 1. An accepted answer gives E1 when the acceptance has stood for 7 days (config) and the thread names 1 to 3 skills.<br>2. At most 10 answers for each skill are listed (config); more change the count, not the level.<br>3. A removed or no longer accepted answer revokes its evidence |
| Timing | TM-4 after the 7 days |
| Failure scenarios | Groups accept each other's answers to collect records |
| Recovery | At most 3 answers between the same two people in 90 days count (config, COM-B11). An unusual pattern raises a TRS signal |
| Retry | RY-E. Natural key: `reply_id` and skill |
| Audit | None |
| INT-44.T1 | Given 50 accepted answers, then the level is still E1 |
| INT-44.T2 | Given the asker accepts their own answer, or the author has not switched this on, then no evidence exists |
| INT-44.T3 | Given a private community, then the evidence shows no link to it |

### INT-45 Ventures and people

| Aspect | Contract |
| --- | --- |
| Source → destination | VEN → JOB, PRO and MNT |
| Initiating event or call | VEN-V01; calls from VEN to JOB, "create posting draft", and to MNT, "request programme mentor" |
| Business objective | A founder uses the same hiring, profile and mentoring as everyone else |
| Data owner | VEN owns the venture and its team; the others own what they create |
| Data contract | VEN-V01: `venture_id` uuid · `account_id` uuid · `role_title` text(80) · `is_founder` bool · `joined_at`. Posting: `venture_id`, `org_id` uuid, `title`, `skill_ids`, `compensation_kind` enum(paid, equity_and_paid, unpaid_cofounder). Mentor request: `venture_id`, `programme_id`?, `topic_skill_ids`, `hours` int |
| Permissions | Jobs need a verified organization. A venture without one can search for co-founders only, inside VEN |
| Consent | A member decides whether the venture appears on their profile |
| Expected behaviour | 1. PRO offers a draft experience entry, "Founder at" or the role, as a claim at E0.<br>2. The posting is a normal posting with the same checks for pay and fairness.<br>3. Equity is described in words and never calculated or promised by the platform.<br>4. Programme mentors book through MNT; hours are paid by the programme.<br>5. Programme sessions are normal events in EVT with the programme as audience |
| Timing | TM-3 |
| Failure scenarios | The venture is closed while roles are open |
| Recovery | VEN asks JOB to close the postings, and applicants are told |
| Retry | RY-C; RY-E |
| Audit | That of JOB and MNT |
| INT-45.T1 | Given an unverified venture, then a public job cannot be published and the founder sees the steps for verification |
| INT-45.T2 | Given a member leaves, then their profile entry is not deleted; PRO offers to add an end date |
| INT-45.T3 | Given a closed venture with 2 open roles, then both are closed and each applicant is told once |

### INT-46 Internal mobility

| Aspect | Contract |
| --- | --- |
| Source → destination | ORG ↔ JOB |
| Initiating event or call | Call from ORG to JOB, "create internal posting"; JOB-V01, JOB-V02; JOB-V03 with source `internal` |
| Business objective | Employees see a role before, or together with, the public |
| Data owner | ORG owns the internal opportunity and audience; JOB owns the posting and application |
| Data contract | `internal_opportunity_id` uuid · `org_id` uuid · `unit_ids` uuid[] · `audience` enum(all_members, units) · `public_from`? timestamptz · posting fields as in JOB. Returned: `posting_id`, `state` |
| Permissions | Only active members see an internal posting. An external address answers 404 |
| Consent | Interest is visible only to the named reviewers of the opportunity. The present manager is told only when the employee has confirmed it (ORG-B21) |
| Expected behaviour | 1. The posting opens internally; at `public_from` it becomes public as a new version.<br>2. Internal applicants keep their application.<br>3. An accepted internal offer changes the unit and role in ORG and creates no new invitation.<br>4. Skill data from the workforce directory is used for suggestions only with the consent `workforce_skills` |
| Timing | TM-2 |
| Failure scenarios | The person leaves the organization during the process |
| Recovery | The internal application is offered as an external one if the post is public; otherwise it closes |
| Retry | RY-C; RY-E |
| Audit | `organizations.internal_opportunity.manage` |
| INT-46.T1 | Security: given an internal posting, then public search, the site map and external links do not reveal it |
| INT-46.T2 | Given `public_from` passes, then the post is public and internal applications are unchanged |
| INT-46.T3 | Given the employee has not confirmed that the manager may be told, then no notice, list or report shows the interest to the manager |

## 7. Outside systems

Each outside system has one adapter in one domain. A provider can be replaced without a change in any other domain. Names of providers below are examples of what exists on the market. No provider has been chosen; the decisions are recorded in the [system architecture](SYSTEM_ARCHITECTURE.md).

### 7.1 Rules for every adapter

| Matter | Rule |
| --- | --- |
| Credentials | Stored encrypted in class P4, one set for each environment and customer connection, rotated at least every 12 months, never shown after entry |
| Incoming messages | Accepted only with a valid signature or mutual authentication, a time difference of at most 5 minutes and an unused message ID. The raw message is stored, answered with 200 within 2 seconds, and processed afterwards |
| Outgoing requests | Only to hosts on the allow list. An address entered by a customer is resolved and refused when it leads to a private network |
| Least data | Each adapter has a list of fields that may leave. A new field needs a privacy review |
| Trust in content | Data from outside is input to be checked. It never sets a permission, an evidence level or a price by itself |
| Outage | The person sees which function is affected. Other functions go on |
| Exit | Before a provider is used in production, the team has written and tried the export of data and the change to another provider |
| Tests | Recorded and sandbox tests in the pipeline; a daily test against the sandbox of the provider; faults are simulated: slow answer, 500, wrong signature, repeated message |

### INT-47 External repositories to projects

| Aspect | Contract |
| --- | --- |
| Source → destination | Code hosting service → PRJ (connection kept in PLT-E13) |
| Provider category | Source code hosting. Options: GitHub, GitLab, Bitbucket |
| Initiating event or call | The person connects an account; then a call for one chosen repository; a daily refresh |
| Business objective | Work in a repository can be linked to a person with signals that a reader can check |
| Data owner | The hosting service owns the code; PRJ owns the link and the stored signals |
| Data contract | Adapter calls: `listRepositories`, `getRepository`, `getAuthorship`. Stored: `external_id` text · `url` · `visibility` enum(public, private) · `default_language`? text · `first_commit_at`, `last_commit_at` · `commits_by_person` int · `commits_total` int · `is_fork` bool · `checked_at`. No source code is stored |
| How trust is established | OAuth with the smallest read scope. Ownership of commits is linked through the connected account, not through an email address typed by the person |
| Permissions | The person who connected; readers see only stored signals of repositories that the person chose |
| Consent | The person selects each repository. Private repositories are off by default, with a warning about the employer's rights |
| Expected behaviour | 1. Signals are shown with the text "Commits by the connected account", not "Written by".<br>2. They support the project at E1. They become E2 only with a person's confirmation (INT-14).<br>3. A fork without own commits shows "Fork, no own changes".<br>4. Disconnecting stops the refresh; the person chooses to keep or remove stored signals |
| Limits | Requests are spread to stay below 50% of the provider's published limit; at most 50 linked repositories for each person (config) |
| Timing | First result TM-3; refresh TM-4 |
| Failure scenarios | Access was withdrawn at the provider; the repository was deleted, renamed or made private |
| Recovery | "Could not be checked since" with the date. After 90 days (config) the signal is removed and the link stays as a plain link |
| Exit | Links work without the provider; signals are the only loss |
| Retry | RY-X |
| Audit | Connect and disconnect |
| INT-47.T1 | Given a fork without own commits, then no authorship signal is shown |
| INT-47.T2 | Given access is withdrawn, then the page shows the date of the last check and raises no error to readers |
| INT-47.T3 | Security: given a private repository that was not chosen, then its name appears in no answer or log |

### INT-48 Enterprise identity

| Aspect | Contract |
| --- | --- |
| Source → destination | Customer's identity provider → IDN and ORG |
| Provider category | Workforce identity through SAML 2.0, OpenID Connect and SCIM 2.0. Options: Microsoft Entra ID, Okta, Google Workspace, Keycloak |
| Initiating event or call | Sign-in request; SCIM create, change, deactivate; nightly comparison |
| Business objective | The customer's directory decides who has access |
| Data owner | The customer owns the directory; IDN owns the account and sign-in link; ORG owns the membership |
| Data contract | Sign-in: `issuer`, `subject`, `email`, `name`?, `groups`? text[]. SCIM User: `externalId`, `userName`, `active` bool, `emails`, `name`, `groups`. Mapping: group → role and unit |
| How trust is established | The organization is verified, proves its domain by a DNS record, and an owner exchanges metadata and certificates. A test sign-in is needed before enforcement. SCIM uses one bearer token for each connection, rotated every 12 months |
| Permissions | `identity.sso.manage` with step-up |
| Consent | An existing personal account is linked only after the person signs in to it and agrees. The organization never takes over a personal account |
| Expected behaviour | 1. A new user gets a membership with mapped roles. A user without a mapped group gets `member` only.<br>2. `active` false ends the membership, sessions of the organization context and tokens at once; the personal account stays.<br>3. The role `org_owner` cannot be given through a group.<br>4. If single sign-on is enforced, other sign-in ways do not open the organization context.<br>5. Two owners keep an emergency way in with a passkey |
| Limits | 10 SCIM requests a second for each customer; 100 operations in a bulk request (config) |
| Timing | Deactivation effective within 60 seconds |
| Failure scenarios | An expired certificate; a wrong mapping that would remove many users; the provider is down |
| Recovery | Warnings 30, 14 and 3 days before a certificate ends. A change that would deactivate more than 20% of members, and more than 10 people (config), stops and asks an owner. During an outage, sessions go on until they end; the emergency way works |
| Exit | Switch off enforcement; members set a personal way to sign in by a code to their verified address |
| Retry | The customer's system repeats; our answers are idempotent by `externalId` |
| Audit | `identity.sso.change`, `identity.scim.apply` for each change |
| INT-48.T1 | Given a deactivated user, then every request in the organization context fails within 60 seconds and the person's own profile still works |
| INT-48.T2 | Security: given a signed answer from another issuer, a replayed answer, or a changed signature, then sign-in is refused |
| INT-48.T3 | Given a mapping error that would remove 30% of 500 members, then nothing is removed and an owner is asked |

### INT-49 Payments

| Aspect | Contract |
| --- | --- |
| Source → destination | Licensed payment partner ↔ PAY |
| Provider category | Payment aggregator with split settlement, seller checks and, for R5, holding of funds. Options in India: Razorpay, Cashfree Payments, PayU; elsewhere: Stripe, Adyen |
| Initiating event or call | Calls: create payment, refund, seller, transfer, hold, release. Signed provider messages. Daily settlement file |
| Business objective | Money moves under a licence, and the books match it |
| Data owner | The partner owns the movement of money; PAY owns order, ledger and entitlement |
| Data contract | Adapter: `createPayment(order_id, amount, currency, split, return_url)`, `getPayment`, `refund(payment_ref, amount, refund_id)`, `createSeller`, `getSellerStatus`, `transfer`, `hold`, `release`, `listSettlement(date)`. Message mapped to: `provider_event_id`, `payment_ref`, `kind` enum(authorized, paid, failed, refunded, dispute_opened, dispute_closed, payout_paid, payout_failed, seller_updated), `amount`, `currency`, `occurred_at` |
| How trust is established | Contract and check of the partner's licence by finance and counsel. Signature on each message; before an order counts as paid, PAY reads the payment from the partner and compares amount, currency and order |
| Permissions | Only PAY calls the adapter. Refunds over the limit need two people |
| Consent | The payer enters card data only on the partner's page or fields. PAY never sees or stores a card number |
| Expected behaviour | 1. The return page in the browser never marks an order as paid.<br>2. An order without an answer is checked with the partner after 1, 5, 15 and 60 minutes, then daily for 5 days.<br>3. A paid message for an expired order leads to fulfilment if possible, otherwise to a refund.<br>4. PAY-E17 compares ledger, partner and settlement each day |
| Limits | Payment amounts, methods and recurring debits have legal and partner limits that are kept as configuration for each country |
| Timing | Paid state within 60 seconds after the payer confirms, for 95 of 100 |
| Failure scenarios | The partner is down; the message is lost; amount differs; a split fails because the seller is blocked |
| Recovery | Down: checkout says "Payments are not available now. You have not been charged". The order keeps its price for 30 minutes (config, PAY-B05) and is then priced again. Different amount: the order is held for finance. Failed split: the share waits in the partner's account and the seller is told |
| Exit | A second partner is prepared in the adapter. Payment tokens are moved between partners by their own procedure; otherwise people enter the method again. Old refunds go through the old partner for 12 months |
| Retry | RY-X with the partner's idempotency key; never a new payment as a repeat |
| Audit | Every money call, with amounts and references |
| INT-49.T1 | Security: given a message with a wrong signature, then it is refused, recorded and changes nothing |
| INT-49.T2 | Given the message is lost, then the order is paid through the check within 15 minutes |
| INT-49.T3 | Given the paid amount is lower than the order, then no access is granted and finance gets a case |
| INT-49.T4 | Given a time-out on "refund", when it is repeated, then the payer gets one refund |

### INT-50 External calendars

| Aspect | Contract |
| --- | --- |
| Source → destination | Calendar service ↔ PLT |
| Provider category | Calendar over an API, or a subscription file (iCalendar). Options: Google Calendar, Microsoft 365, any app that reads iCalendar |
| Initiating event or call | The person connects a calendar; change messages of the provider; an entry is created, moved or cancelled in TalentSphere |
| Business objective | Free time is true, and appointments are where people look |
| Data owner | The outside service owns outside entries; PLT owns TalentSphere entries |
| Data contract | Read: `busy` [{`starts_at`, `ends_at`}] only. Written: `external_event_id`, `title`, `starts_at`, `ends_at`, `tz`, `join_url`, `sequence` |
| How trust is established | OAuth with the free/busy scope, plus write access to one calendar chosen by the person |
| Permissions | Titles, guests and places of outside entries are never read or stored |
| Consent | Separate choices for "check my free time" and "add entries" |
| Expected behaviour | 1. Free time is read again at the moment of booking.<br>2. TalentSphere wins for its own entries: a moved or deleted copy outside asks the person whether to move or cancel here.<br>3. Without a connection, every appointment offers a calendar file.<br>4. The title in the outside calendar is neutral, "Interview (TalentSphere)" only if the person allows it; the default is "Appointment (TalentSphere)" |
| Limits | Below 50% of the provider's published limit; free time up to 90 days ahead (config) |
| Timing | Outgoing TM-2; incoming within 5 minutes |
| Failure scenarios | The authorization ends; the change message is lost |
| Recovery | The person is asked to connect again. A comparison runs every 6 hours. Slots show "Calendar not checked" until then |
| Exit | Calendar files go on working |
| Retry | RY-X. Natural key: entry ID and `sequence` |
| Audit | Connect and disconnect |
| INT-50.T1 | Given an outside entry is added on a free slot, then the slot cannot be booked, because free time is read at booking |
| INT-50.T2 | Given the person deletes the copy outside, then the interview still stands and the person is asked |
| INT-50.T3 | Security: given a connected calendar, then no title or guest of an outside entry is stored or logged |

### INT-51 Hire handover to HR systems

| Aspect | Contract |
| --- | --- |
| Source → destination | REC → the customer's HR system |
| Provider category | HR information systems. Options: Workday, SAP SuccessFactors, Darwinbox, Zoho People; or a signed webhook or file |
| Initiating event or call | REC-V04, after a recruiter confirms the handover |
| Business objective | HR gets the hire once, complete and without retyping |
| Data owner | REC until handover; afterwards the HR system owns the employment record |
| Data contract | `handover_id` uuid · `person` {legal name, email, phone?} · `job_title` · `department_code`? · `location`? · `start_date` · `employment_type` · `pay` {amount money, period enum(hour, month, year), components?} · `offer_document_file_id`? · `candidate_reference`. Scorecards, notes, test results and adjustments are never sent |
| How trust is established | A connection made by an `org_admin` with a key or client credentials of the customer. Test handover with invented data before use |
| Permissions | `recruitment.handover.send` |
| Consent | The offer notice tells the candidate which data goes to which system |
| Expected behaviour | 1. The recruiter sees every field before sending.<br>2. The answer gives the employee number, which is stored as a reference.<br>3. A changed start date sends an update; "did not start" sends a cancellation.<br>4. Without a connection, REC offers a file with the same fields |
| Limits | 60 handovers a minute for each customer (config) |
| Timing | TM-3 |
| Failure scenarios | A required field is missing in the HR system; the HR system accepted, but the answer was lost |
| Recovery | Missing field: shown to the recruiter by name, and sent again after correction. Lost answer: search by `candidate_reference` before a repeat; if the system has no search, a person confirms |
| Exit | File export |
| Retry | RY-X. Natural key: `handover_id` |
| Audit | `recruitment.handover.send` with field names, not values |
| INT-51.T1 | Given the first answer is lost, when the handover is repeated, then one employee record exists |
| INT-51.T2 | Given the payload, then it contains no assessment or interview data |
| INT-51.T3 | Given "did not start", then a cancellation is sent and shown as confirmed or not confirmed |

### INT-52 Learning tools

| Aspect | Contract |
| --- | --- |
| Source → destination | Outside learning systems and tools ↔ LRN |
| Provider category | Standards: SCORM 1.2 and 2004, xAPI and cmi5, LTI 1.3 with Advantage services, Common Cartridge. Options of systems: Moodle, Canvas, Cornerstone |
| Initiating event or call | Import or export of a package; launch from or to an outside tool; result message |
| Business objective | Institutions and enterprises keep what they have and use it together with TalentSphere |
| Data owner | The side that delivers the content owns its attempts; LRN owns enrolment, progress and completion |
| Data contract | LTI launch: `iss`, `aud`, `sub` (a separate random ID for each tool), `deployment_id`, `context`, `resource_link`, `roles`. Result: `user_ref`, `score_given`, `score_maximum`, `activity_progress`, `grading_progress`, `timestamp`. Package: manifest and files |
| How trust is established | Registration of platform and tool with keys by `institution_admin` or `learning_admin`. Packages are scanned and run on a separate web origin without access to the session |
| Permissions | Only courses of the own organization |
| Consent | Name and email go to a tool only if the organization has allowed it and the learner has been told |
| Expected behaviour | 1. An import makes a draft course and a report of what could not be converted.<br>2. A result counts for progress as "Result from" and the tool. It can give evidence up to E1; E3 needs graded work inside LRN or ASM.<br>3. As a tool in another system, LRN sends back completion and points.<br>4. Export gives an open package of the content the organization owns |
| Limits | Package of at most 500 MB (PLT-F06) and 5,000 files (config) |
| Timing | Import in the background, within 30 minutes for 500 MB; results TM-3 |
| Failure scenarios | The package asks for blocked functions; the result arrives after the course has ended |
| Recovery | The report names the lesson and the function. Late results are accepted for 30 days (config) and shown to the instructor for a decision |
| Exit | Export in open standards |
| Retry | RY-X. Natural key: tool, `user_ref`, line item, `timestamp` |
| Audit | Registration and key changes |
| INT-52.T1 | Security: given a package with a script that reads the session, then it gets nothing, because it runs on another origin |
| INT-52.T2 | Security: given a launch with an old or reused nonce, then it is refused |
| INT-52.T3 | Given an outside score of 100%, then evidence is at most E1 |

### INT-53 Job sources and channels

| Aspect | Contract |
| --- | --- |
| Source → destination | JOB ↔ job boards, career sites and applicant tracking systems |
| Provider category | Distribution: job search engines and boards that read structured data or feeds. Import: applicant tracking systems. Options: Google for Jobs structured data, Indeed, Greenhouse, Lever |
| Initiating event or call | JOB-V01, JOB-V02; scheduled import; incoming change message |
| Business objective | An employer writes a job once; a job seeker sees it once |
| Data owner | The employer; the system of first writing is the master of the text |
| Data contract | Out: `posting_id`, `title`, `description`, `organization`, `location`, `mode`, `employment_type`, `pay_min`, `pay_max`, `currency`, `valid_until`, `apply_url`. In: the same with `external_source`, `external_id`, `external_updated_at` |
| How trust is established | The organization is verified and connects its own account or feed. A feed without a verified organization is refused. Scraped jobs are not accepted |
| Permissions | `jobs.distribution.manage` |
| Consent | No candidate data leaves with a post. If the application is made on the outside page, the candidate is told that TalentSphere cannot show its status |
| Expected behaviour | 1. Each channel shows sent, live, refused with cause, or closed.<br>2. Closing a job closes it in every channel.<br>3. An import is a duplicate if organization and `external_id` match, or if title, place and organization match and the text is at least 90% alike (config). It then updates the present post.<br>4. Imported posts pass the same checks for pay, fairness and fraud before they are public.<br>5. An import that disappears from the feed is closed after 2 missing runs |
| Limits | 10,000 posts for each organization feed (config); the rules of each channel |
| Timing | Out within 15 minutes; close within 15 minutes; import every hour (config) |
| Failure scenarios | The channel refuses; an empty feed arrives because of an error |
| Recovery | An import that would close more than 30% and at least 10 posts (config) stops and asks the recruiter |
| Exit | Switch the channel off; TalentSphere closes its posts there |
| Retry | RY-X |
| Audit | `jobs.distribution.manage` for each channel change and import run |
| INT-53.T1 | Given the same job by hand and by import, then job seekers see one post |
| INT-53.T2 | Given an empty feed after 200 posts, then no post is closed and the recruiter is alerted |
| INT-53.T3 | Given an imported post without pay, then it waits for a pay range before it is public |

### INT-54 Credential networks

| Aspect | Contract |
| --- | --- |
| Source → destination | Outside issuers, wallets and registries ↔ CRD |
| Provider category | Standards: Open Badges 3.0, W3C Verifiable Credentials 2.0. Networks: DigiLocker for documents issued in India; badge platforms such as Credly |
| Initiating event or call | The holder imports a file or link or connects a wallet; the holder exports; a daily check of status |
| Business objective | Proof is not locked in, and proof from elsewhere is not thrown away |
| Data owner | The issuer owns the claim; CRD owns the stored copy and the result of the check |
| Data contract | In and out: `issuer_id` url or DID · `credential_subject` · `achievement` {name, criteria, `skill_refs`?} · `valid_from`, `valid_until`? · `proof` · `credential_status`? url. Stored result: `signature` enum(valid, invalid, none), `issuer_known` bool, `subject_match` enum(confirmed, not_confirmed), `status` enum(active, revoked, expired, unknown), `checked_at` |
| How trust is established | The signature shows that the file is unchanged. The issuer must also be known: a verified organization linked to this issuer ID, or an entry in a registry that staff have approved. The holder proves control of the address or key named in the credential |
| Permissions | Holder only |
| Consent | The holder chooses each import and export. The exported file holds only the fields shown on the screen |
| Expected behaviour | 1. All three checks passed: "Verified, issued elsewhere", E4 if the credential states an assessment or degree by a known issuer, otherwise E1.<br>2. Signature valid but issuer unknown: "Signature valid, issuer not known", E1.<br>3. A picture or PDF without proof: "Uploaded by the person", E0 until it is verified (INT-02).<br>4. Export gives a signed credential that others can check without an account.<br>5. If the issuer revokes, INT-13 runs |
| Limits | 1 MB for each file, 200 imports for each person (config) |
| Timing | TM-1 for the check, or pending; status TM-4 |
| Failure scenarios | The status address does not answer |
| Recovery | "Status not checked since" with the date. After 30 days (config) the mark "Verified" becomes "Was valid on" with the date. No revocation without an answer from the issuer |
| Exit | Exported credentials stay checkable with the public keys, which stay published for as long as RT-CRED requires |
| Retry | RY-X |
| Audit | `credentials.credential.import`, `credentials.credential.export` |
| INT-54.T1 | Security: given a valid signature from an issuer who calls itself a known university, then the result is "issuer not known" |
| INT-54.T2 | Given a credential issued to another address, then it is not accepted until the holder proves control of that address |
| INT-54.T3 | Given an exported badge, then an independent open-source checker accepts its signature |

### INT-55 Identity check

| Aspect | Contract |
| --- | --- |
| Source → destination | Identity-check provider → CRD → PAY, MNT and ORG |
| Provider category | Document and face comparison, or an official identity service. No provider has been chosen |
| Initiating event or call | The person starts CRD-P35. The provider answers at CRD-P37. The result leaves as CRD-V03 with kind `identity` |
| Business objective | High-trust roles belong to real people, and each person proves it once |
| Data owner | The provider holds the document under its contract; CRD owns the result; each role domain owns its own approval |
| Data contract | From the provider: `check_ref` · `outcome` enum(passed, failed, needs_review) · `name_match` bool · `adult` bool · `method` · `checked_at`. CRD-V03: `verification_id` · `account_id` · `kind` · `outcome` · `valid_until` |
| Permissions | Person only. Staff with `credentials.identity_check.review` see an exception, never the full document number |
| Consent | Purpose `verification`, asked for this check, with the provider named |
| Expected behaviour | 1. The person goes to the provider and returns.<br>2. CRD stores the outcome and no copy of the document.<br>3. A seller account, mentor profile or organization owner passes its identity step. Any other condition of that role stays.<br>4. A failed check gives the reason in plain words and a human route. It is not shown to anyone else |
| Timing | TM-1 for the start; result usually TM-3, at most TM-4 when a person reviews |
| Failure scenarios | Provider down; name differs because of marriage or script; the person has none of the accepted documents |
| Recovery | The state stays pending and the role waits. A second provider or a manual check by video call with the provider is offered. The platform and its staff receive and keep no copy of the document (CRD-B15) |
| Exit | Results stay valid until `valid_until` when the provider changes |
| Retry | RY-X |
| Audit | `credentials.identity_check.decide` for exceptions |
| INT-55.T1 | Security: given an answer without a valid signature, then nothing changes and an alert is raised |
| INT-55.T2 | Given a passed check, then no document image or full number is found in any store or log |
| INT-55.T3 | Given a name in another script, then the check goes to a person and is not failed by the machine |

### INT-56 Paid job promotion

| Aspect | Contract |
| --- | --- |
| Source → destination | JOB → PAY → JOB |
| Initiating event or call | JOB-P40 opens an order; PAY-V01 starts the campaign; JOB-P42, JOB-V02 or TRS-V01 ends it early |
| Business objective | Employers buy attention, never rank or a hidden advantage |
| Data owner | JOB owns the campaign; PAY owns order and refund |
| Data contract | Call to PAY: `campaign_id`, `org_id`, `product_id`, `idempotency_key`. Return: `order_id`, `checkout_ref`. PAY-V01 and PAY-V02 as in the PAY API part. Early end: `campaign_id`, `unused_days`, `cause` enum(org, moderation, closed) |
| Permissions | `jobs.promotion.manage` for the order; the payer needs the organization's billing right |
| Consent | Default |
| Expected behaviour | 1. The campaign starts only after PAY-V01.<br>2. Every placement carries the label "Promoted", keeps to the share in JOB-B22 and reaches only people for whom the post is suitable.<br>3. A campaign that ends early follows the refund rule shown before payment.<br>4. A post removed for a breach stops at once |
| Timing | TM-2 after payment |
| Failure scenarios | Payment arrives after the post closed |
| Recovery | No campaign starts and the order is refunded in full |
| Retry | RY-E for events, RY-C for calls |
| Audit | `jobs.promotion.manage` |
| INT-56.T1 | Given a payment for a post that closed meanwhile, then no campaign starts and a full refund is created once |
| INT-56.T2 | Given a promoted post that a person cannot match, then it is not shown to that person |

### INT-57 Paid community membership

| Aspect | Contract |
| --- | --- |
| Source → destination | COM → PAY → COM |
| Initiating event or call | A person joins a paid plan (COM-F07); PAY-V01, PAY-V02 and PAY-V03 report the result |
| Business objective | Community owners earn from their work, and members can leave as easily as they joined |
| Data owner | COM owns membership and what the plan contains; PAY owns subscription, commission and payout |
| Data contract | Call: `community_id`, `plan_id`, `account_id`, `period` enum(month, year), `idempotency_key`. PAY-V03: the fields of the [PAY event](../features/organizations-commerce/API.md#pay-events), with `holder_type` account |
| Permissions | `community.plan.manage` for the plan; the member's own account for the purchase |
| Consent | The member confirms price, renewal and cancellation terms before paying |
| Expected behaviour | 1. Access opens at PAY-V01.<br>2. Cancelling keeps access until the paid period ends.<br>3. The member's own posts stay theirs after leaving.<br>4. If the owner closes the community, the unused part of each period is refunded |
| Timing | TM-2 |
| Failure scenarios | A renewal payment fails |
| Recovery | Grace period by PAY rule, then the paid spaces close. Free spaces stay open |
| Retry | RY-E, RY-C |
| Audit | `community.plan.changed` |
| INT-57.T1 | Given a cancelled plan, then access lasts until the end of the paid period and no renewal is charged |
| INT-57.T2 | Given a community closed by its owner, then every active member receives one refund for the unused part |

### INT-58 Candidate proposed by an agency

| Aspect | Contract |
| --- | --- |
| Source → destination | REC (agency) → JOB (person) → REC (client) |
| Initiating event or call | REC-P61; the person answers with REC-P63; JOB-V03 carries `submission_id` |
| Business objective | Agencies can work here without sending anyone's data around |
| Data owner | REC owns the submission; the person owns the application and its snapshot |
| Data contract | `submission_id` · `requisition_id` · `engagement_id` · `account_id` or a hashed invitation address · `status` enum(awaiting_person, confirmed, declined, expired) · `owned_until` |
| Permissions | `recruitment.submission.create` with an active client engagement |
| Consent | The person's confirmation names client, job and agency. Without it the client sees no name and no profile |
| Expected behaviour | 1. The agency proposes and the person is asked.<br>2. "Confirm" opens an application draft that the person completes and sends.<br>3. The client sees the application with the agency's name.<br>4. If the person has already applied, the first application stands and the agency is told only that the person cannot be proposed |
| Timing | TM-2 after each step |
| Failure scenarios | Two agencies propose the same person |
| Recovery | The person chooses one. No choice in time ends both |
| Retry | RY-E, RY-C |
| Audit | `recruitment.submission.create` |
| INT-58.T1 | Security: given an unanswered proposal, then the client can find neither name nor contact |
| INT-58.T2 | Given two proposals for one job, then at most one application exists |

### INT-59 Standing of an organization

| Aspect | Contract |
| --- | --- |
| Source → destination | ORG → JOB, REC, CRD, LRN and PAY |
| Initiating event or call | ORG-V01 and ORG-V02 |
| Business objective | Rights that depend on trust open with verification and close together when trust is lost |
| Data owner | ORG owns the standing; each domain owns the effect on its records |
| Data contract | ORG-V01: `org_id` · `kind` · `verified_until`. ORG-V02: `org_id` · `level` enum(none, lapsed, restricted, closed) · `reason_class` |
| Permissions | Only TRS decisions and expiry of verification change a standing |
| Consent | Default |
| Expected behaviour | 1. After ORG-V01 waiting posts go to review and issuing rights open.<br>2. After ORG-V02 each domain applies the limits that concern it: posts pause, outreach stops, issuing stops, new sales stop, payouts wait.<br>3. People with an open application, course or booking are told what changes for them.<br>4. Level `none` restores rights. Nothing that ended on its own date is revived |
| Timing | TM-2 |
| Failure scenarios | One domain is late |
| Recovery | Each domain asks ORG again before a right is used, so a late event does not leave a right open |
| Retry | RY-E |
| Audit | `organizations.organization.restrict` by the acting staff member |
| INT-59.T1 | Given a restriction, then posting, outreach, issuing, sales and payouts are refused within 10 seconds |
| INT-59.T2 | Given a lifted restriction, then a post whose closing date has passed stays closed |

The full sequence of a restriction is in [section 8.6](#86-organization-restriction).

### INT-60 Legal hold

| Aspect | Contract |
| --- | --- |
| Source → destination | TRS → all domains |
| Initiating event or call | TRS-V05. Every retention job also asks TRS before it deletes |
| Business objective | Records that the law requires are kept, and nothing more |
| Data owner | TRS owns the hold; each domain keeps its own records |
| Data contract | `hold_id` · `state` enum(active, released) · `scope` list of entity types and IDs, never a whole domain |
| Permissions | Two holders of the legal-hold permission. The event carries no reason |
| Consent | None is asked. The person is told where the law allows |
| Expected behaviour | 1. Each domain stops deletion for the scope and confirms the count.<br>2. Held records are removed from ordinary use when the person asked for erasure.<br>3. After release, deletion continues from where it stopped, at the latest within 24 hours |
| Timing | TM-2 |
| Failure scenarios | A domain does not confirm; a record was deleted before the hold |
| Recovery | The question before deletion protects against a late event. A missing record is reported to the hold's owner and not hidden |
| Retry | RY-E, critical |
| Audit | `trust.legal_hold.start`, `trust.legal_hold.release` |
| INT-60.T1 | Given a hold whose event is delayed, when the retention job runs, then the held record is not deleted |
| INT-60.T2 | Given a hold on an account whose erasure is due, then the held records are out of ordinary use and the rest is erased |

### INT-61 Joining two accounts of one person

| Aspect | Contract |
| --- | --- |
| Source → destination | TRS → all domains |
| Initiating event or call | IDN-P60 by the person or TRS-P37 with staff; after approval TRS-V04 |
| Business objective | One person has one career record |
| Data owner | TRS owns the case; IDN owns the accounts; each domain moves its own records |
| Data contract | `merge_id` · `kept_account_id` · `merged_account_id` · `direction` enum(merge, undo) |
| Permissions | Proof of control of both accounts. Every merge has a support ticket and a second staff approver, whichever way it started |
| Consent | The person confirms a list of what will move and what cannot |
| Expected behaviour | 1. Each domain moves its records under its own duplicate rule and confirms.<br>2. Two applications to one post, two reviews of one course and similar pairs keep the first and mark the second.<br>3. Consent takes the stricter of the two answers.<br>4. Undo is possible for the time stated in IDN and only after all confirmations |
| Timing | TM-3 |
| Failure scenarios | One domain fails in the middle |
| Recovery | The merged account stays signed out and readable until every domain has confirmed. A missing confirmation raises an alert |
| Retry | RY-E |
| Audit | `trust.account.merged` with every confirmation |
| INT-61.T1 | Given consent to discovery in one account and refusal in the other, then the joined account is not discoverable |
| INT-61.T2 | Given a domain that is down, then no record is lost and the merge ends once it is back |

### INT-62 Consumer sign-in providers

**PROPOSED.** R0 offers no outside consumer sign-in provider, and this contract stays proposed until a vendor is approved under OD-A15. The linking, age and recovery rules below are those of the [identity specification](../features/identity-profile/SPEC.md); the technical checks and the 10-minute limits are new and need review by the security lead.

| Aspect | Contract |
| --- | --- |
| Source → destination | Consumer identity provider → IDN |
| Initiating event or call | The person chooses a provider on IDN-S01, IDN-S03 or IDN-S06. IDN-P07 starts and IDN-P08 finishes. With no provider configured, no button is shown |
| Business objective | A person can sign in without a new password and is never locked in to the provider |
| Data owner | The provider owns its account; IDN owns the TalentSphere account and the link (IDN-E02) |
| Data contract | Sent: client ID, exact return address, `state`, `nonce`, PKCE challenge, and the scope for the subject. Email and name are asked for only at registration, which starts after the age rule has passed (IDN-B03). Received: `issuer`, `subject`, `email`?, `name`?. Stored: `provider`, `issuer_subject`. Email and name only fill in the form. Provider tokens, picture, contacts and birth date are not asked for or stored |
| How trust is established | Signature, issuer, audience, expiry and `nonce` are checked. `state` is used once, is bound to the browser and lives 10 minutes (config). The code is exchanged from the server. The pair of issuer and subject identifies the person, never the email address |
| Permissions | None to start. Linking and unlinking need the person's own session with step-up (IDN-B09, IDN-B16) |
| Consent | The person chooses the provider. Using it gives no optional consent |
| Expected behaviour | 1. A linked identity opens a session; a second factor is still asked for by IDN-F02.<br>2. An identity that is not linked opens no account. An equal email address never links by itself (IDN-B16), and the page does not say that an account exists (IDN-B07).<br>3. At registration, birth date and country come first. Until then the answer to a sign-in holds only the subject. It lives behind `provider_token` for 10 minutes (config) and is dropped on refusal.<br>4. An email address from the provider is proved by our own code before it is a contact (IDN-B05).<br>5. An identity linked to another account is refused (IDN-B17).<br>6. Unlinking the last personal way to sign in is refused (IDN-B11) |
| Limits | Rate class RL-AUTH |
| Timing | TM-1 for each step on our side |
| Failure scenarios | The provider is down; the person refuses there; no email comes back; the address belongs to another account; the provider closed the person's account |
| Recovery | "{provider} sign-in isn't answering. Use another way." A person who lost the provider account uses a proved contact or IDN-F04 |
| Exit | A provider is switched off after notice. Every linked person already has a proved contact and signs in with a code |
| Retry | RY-X for the exchange, never with a used code. A new start is always possible |
| Audit | Security event for sign-in and link |
| INT-62.T1 | Security: given a wrong signature, issuer, audience or `nonce`, or a reused `state` or code, then no session opens |
| INT-62.T2 | Security: given a provider email equal to the contact of an existing account, then nothing is linked and the answer does not reveal the account |
| INT-62.T3 | Given an age refusal after a provider answer, then no store holds the subject, email or name |
| INT-62.T4 | Given a person whose only personal way in is the provider, when they unlink it, then the answer is 422 IDN-B11 |
| INT-62.T5 | Given the provider is down, then passkey, password and code sign-in still work |

### 7.2 Screen hand-offs to outside services

A hand-off is a moment where a person leaves a TalentSphere screen for an outside service, or arrives from one, as part of a flow. This table joins the `[external]` and `[exit]` tags in the screen files (see the [tag definitions](../03-experience/SCREEN_SPECIFICATIONS.md#destination-and-entry-tags)) to the contract that governs each one. The INT entry or feature named in the Contract column stays the authority for data, trust, timing and recovery; a row here only says what the person sees on the way out and back. Rows are keyed by contract and screen, so no new ID family is used.

| Contract | Screens | Outside party | What leaves TalentSphere | Consent and trust | Way back | When the outside side fails | How it ends |
|---|---|---|---|---|---|---|---|
| INT-62 | IDN-S01, IDN-S03 provider buttons; IDN-S06 linked providers | Consumer sign-in provider (none at R0) | Nothing until the person chooses the provider; the provider returns a subject, email and maybe a name | The person picks the provider; an equal email address never links by itself (IDN-B16) | Back to IDN-S01 or IDN-S03 with the `next` address kept | IDN-S03: "{provider} sign-in isn't answering. Use another way." | Unlink in IDN-S06; another personal way to sign in must remain (IDN-B11) |
| INT-48 | IDN-S23 (person), IDN-S21 and IDN-S22 (set-up) | The organization's identity provider | A sign-in request to that provider | Verified organization, proven domain, test sign-in before enforcement; a personal account links only after its owner signs in and agrees | ORG-S02 for the organization context; IDN-S06 to add a personal way to sign in | IDN-S23: "Your organization's sign-in didn't work. Contact your administrator and give this reference." Open sessions continue during an outage | Enforcement switched off in IDN-S21; members set a personal way in by a code |
| INT-49 | PAY-S02, PAY-S03 | Licensed payment partner | Order ID, amount, currency, split, return address; card data is entered only in the partner's form | Partner licence checked by finance and counsel; every partner message is signed, and PAY reads the payment back before an order counts as paid | PAY-S03, which never marks an order paid from the browser return alone | PAY-S02: "Payments are not available now. You have not been charged"; the price is held for 30 minutes. PAY-S03 shows "Checking" until the partner answers | Not applicable to a single payment; refunds go through the same partner for 12 months after a partner change |
| INT-49 | PAY-S10 | Payment partner's seller onboarding | Seller details the partner needs for its own checks | The partner runs its seller checks; PAY stores only the seller status | PAY-S11 once the partner answers; PAY-S09 for billing details | PAY-S10: "The payment partner is checking your details." Missing items from the partner are listed in plain words with one link each | Not specified on these screens; open payouts follow INT-49 |
| INT-55 | CRD-S11, opened from MNT-S01, PAY-S10, ASM-S08 or IDN-S09 | Identity-check provider (none chosen yet) | The person goes to the provider; CRD receives outcome, name match, adult flag and method, never the document | Purpose `verification`, asked for this check with the provider named | The screen that opened CRD-S11 | State stays pending; a second provider or a manual check with the provider is offered (CRD-B15) | The result is valid until its `valid_until` date |
| INT-47 | PRJ-S06; connection listed in PLT-S15 | Code hosting service | A read request for repositories the person selects; no source code is stored | OAuth with the smallest read scope; private repositories off by default | PRJ-S02 | PRJ-S06: "We could not check this today. The last check was on {date}." Signals are removed after 90 days without a check | Disconnect in PLT-S15; the person keeps or removes stored signals |
| INT-50 | PLT-S15, PLT-S19 | Calendar service | Free/busy read; entries written to one calendar the person chooses, titled neutrally | Separate choices for "check my free time" and "add entries"; outside titles and guests are never read | PLT-S15 | Slots show "Calendar not checked" until the next comparison; the person is asked to connect again | Disconnect in PLT-S15; calendar files keep working |
| PLT-F10 | PLT-S18; apps listed in PLT-S15 | Partner app of a verified organization | Only the scopes the person allows on PLT-S18 | Verified organization; each data item previewed with an end date; "Allow" and "Refuse" have equal weight | The partner app's callback with the grant or the refusal | PLT-S18: "This app sent a request we cannot accept. Nothing was shared." | Remove in PLT-S15 |
| INT-51 | REC-S21; connection set in ORG-S07 | Customer's HR system | Fields shown to the recruiter before sending; scorecards, notes, tests and adjustments never leave | Connection made by an `org_admin`; the offer notice tells the candidate which data goes where | REC-S21 sent state with the employee number; REC-S04 | A missing field is named to the recruiter; a lost answer is searched for before any repeat | File export with the same fields |
| INT-52 | LRN-S36 (set-up), LRN-S35 (packages), LRN-S06 (tool launch inside the player) | Outside learning system or tool | LTI launch with a separate random ID for each tool; name and email only if the organization allows it and the learner was told | Platform and tool keys registered by an organization admin; packages run on a separate web origin | LRN-S06 for a launch; LRN-S20 after an import | LRN-S35 report names the lesson and the function that failed; LRN-S36: "The key could not be read at the address you gave." | Export in open standards from LRN-S35 |
| INT-53 | JOB-S16 | Job boards, career sites and applicant tracking systems | Job post fields only; no candidate data | Verified organization connects its own account or feed | JOB-S16 run report; JOB-S13 for a post that needs changes | JOB-S16: "This run would close 14 jobs. Check the feed before you continue." | Switch the channel off; TalentSphere closes its posts there |
| INT-54 | CRD-S03 (import), CRD-S02 (export) | Credential issuers, wallets and registries | On export, only the fields shown on the screen | The holder chooses each import and export; issuer must be known and the holder must prove control of the named address | CRD-S02 | "Status not checked since" with the date; after 30 days "Was valid on" | Exported credentials stay checkable with the published keys |
| INT-40 | Every `[email]` entry, for example ORG-S04, CRD-S10, IDN-S17, CAR-S12 | Email, SMS and push senders | Recipient, template and the parameters the recipient may see | `security` and `transaction` messages cannot be switched off; others follow PLT-S02 | The linked screen; a link to a removed subject shows that it is no longer available | A second sender for security codes; an expired message is dropped | Preferences in PLT-S02 |
| PLT-F14 | PLT-S26 | Mobile operating system and app store | Device permissions the person grants | Each permission is explained on PLT-S26 before the system asks | The linked screen, or PLT-S03 | Old app versions are handled on PLT-S26 | Permissions are ended in the device settings |
| None | CAM-S07 quick exit | A neutral page outside TalentSphere | Nothing | Not applicable | Not applicable; the report already has its reference | Not applicable | Not applicable |

## 8. Flows across several domains

Each flow uses the integrations above. No flow has a transaction across domains apart from calls inside one database, where the entry says so. If a step fails, the compensation table states what is undone, by whom, and what people see. A step already seen by a person is corrected openly, not silently removed.

### 8.1 Application to hire

Uses INT-19, INT-09, INT-20, INT-21, INT-22, INT-23 and INT-51.

```mermaid
sequenceDiagram
  actor C as Candidate
  participant JOB
  participant REC
  participant ASM
  participant PLT
  actor T as Hiring team
  participant ORG
  participant CRD
  C->>JOB: Submit application (idempotency key)
  JOB->>JOB: Store application and snapshot
  JOB-->>C: Received
  JOB-)REC: JOB-V03 application submitted
  REC->>REC: Create candidate record
  T->>REC: Assign test
  REC->>ASM: Assign assessment
  C->>ASM: Take test
  ASM-)REC: ASM-V02 evaluated
  T->>REC: Schedule interview
  REC->>PLT: Reserve slot
  REC-)PLT: REC-V02 interview scheduled
  PLT-->>C: Invitation in local time
  T->>REC: Scorecards, then decision by a named person
  T->>REC: Approve and send offer
  REC-)JOB: REC-V03 offer sent
  JOB-->>C: Status "Offer"
  C->>REC: Accept offer version 2
  REC-)JOB: REC-V04 offer accepted
  REC-)ORG: REC-V04 prepares invitation
  REC-)CRD: REC-V04 plans start confirmation
```

| Failure or change | What is undone or repeated | Who acts | What people see |
| --- | --- | --- | --- |
| Candidate record missing after JOB-V03 | Hourly comparison creates it | System | Candidate: "Received" throughout |
| Posting is closed while tests are open | Tests end; no scores are passed | REC | Candidate: "Closed" with the employer's message |
| Offer accepted on an old version | Refused with 409; the present version is shown | REC | Candidate: "The offer was changed. Please read version 2" |
| Offer withdrawn after sending, before acceptance | State `withdrawn` with a reason; approvals stay on record | Recruiter with `recruitment.offer.withdraw` | Candidate: a personal message, not only a status |
| Candidate declines after accepting | Outcome corrected; invitation and draft entry closed; the opening is free again | REC, ORG | Team: "Declined after acceptance" |
| Person did not start | INT-22 recovery; handover cancelled (INT-51) | Recruiter | Candidate: application "Closed" |
| Handover to the HR system fails | Offer stays valid; handover is repeated or a file is used | Recruiter | Candidate: nothing |

### 8.2 Placement drive

Uses INT-25, INT-24, INT-19, INT-20 and INT-26.

```mermaid
sequenceDiagram
  actor O as Placement officer
  actor S as Student
  participant CAM
  participant ORG
  participant JOB
  participant REC
  actor E as Employer
  O->>CAM: Publish drive with rules
  CAM->>JOB: Create campus posting
  CAM-)ORG: CAM-V03 drive published
  S->>CAM: Open drive
  CAM->>ORG: Check eligibility
  ORG-->>CAM: Eligible, or failed rules
  S->>CAM: Register and agree to sharing
  CAM->>JOB: Submit application with drive ID
  JOB-)REC: JOB-V03
  E->>REC: Decide round results
  E->>REC: Release round
  REC-)CAM: REC-V01 for each student
  CAM-->>S: Round result
  E->>REC: Send offer
  REC-)CAM: REC-V03
  S->>REC: Accept after seeing the policy
  REC-)CAM: REC-V04
  CAM->>JOB: Withdraw from other drives of this institution
  CAM-)ORG: CAM-V04 outcome recorded
```

| Failure or change | What is undone or repeated | Who acts | What people see |
| --- | --- | --- | --- |
| Eligibility record was wrong | Record corrected; the officer admits the student if the round has not closed | Officer | Student: "You can now register" or the reason why not |
| Employer cancels the drive | Posting closed; registrations ended; students are free for other drives | CAM | Students: message with the reason given |
| Offer withdrawn by the employer after acceptance | The one-offer lock ends; the student is offered the drives that are still open. Rounds already held are not repeated | CAM | Student and officer are told together |
| Withdrawal from other drives fails for one of them | Repeated under RY-E; the drive marks the student "Placed elsewhere" meanwhile | CAM | Employer: "Not available" |
| A round was released by mistake | New release with a correction notice within 24 hours (config); no silent change | Employer with officer | Students: "Corrected result" |

### 8.3 Paid course with refund

Uses INT-28, INT-49, INT-04 and INT-05.

```mermaid
sequenceDiagram
  actor L as Learner
  participant LRN
  participant PAY
  participant P as Payment partner
  participant CRD
  L->>LRN: Enrol
  LRN->>PAY: Create order
  PAY->>P: Create payment
  PAY-->>L: Payment page of the partner
  L->>P: Pay
  P-)PAY: Signed message "paid"
  PAY->>P: Read payment and compare
  PAY->>PAY: Order paid, ledger entries, entitlement
  PAY-)LRN: PAY-V01 order paid
  LRN->>LRN: Create enrolment
  LRN-->>L: Course open
  L->>PAY: Ask for refund
  PAY->>LRN: Read refund facts (days, progress, certificate)
  LRN-->>PAY: Facts
  PAY->>P: Refund
  P-)PAY: Signed message "refunded"
  PAY->>PAY: Reverse ledger entries and seller share
  PAY-)LRN: PAY-V02 order refunded
  LRN->>LRN: End enrolment
```

| Failure or change | What is undone or repeated | Who acts | What people see |
| --- | --- | --- | --- |
| Paid, but enrolment is not possible | Full refund starts without a request | PAY | "This course has closed. We have returned your money" with the expected date |
| Paid, but PAY-V01 is stuck | Dead-letter alert; replay; access from the order date | LRN team | "Payment received, opening your course" with a support link after 5 minutes |
| Refund approved, but the partner fails | Access is kept until the partner confirms; repeated with the same key | PAY | "Refund in progress" |
| Refund after the seller was paid | The share becomes a negative balance, taken from later payouts | PAY | Seller: entry with the order and reason |
| Chargeback | Access is suspended, not deleted; facts are sent to the partner; the result decides | Finance | Buyer: how to solve it with support |
| Refund asked after a certificate was issued | The course counts as fully used, so the buyer's own request is refused by rule (LRN-B08). The buyer can explain, and a person decides | Finance | Reason with the rule |

### 8.4 Evidence revocation

Uses INT-13, INT-12, INT-15 and INT-40.

```mermaid
sequenceDiagram
  actor I as Issuer
  participant CRD
  participant SKL
  participant PRO
  participant CAR
  participant REC
  participant JOB
  participant PLT
  actor H as Holder
  I->>CRD: Revoke with reason
  CRD->>CRD: Status event, public page "Revoked"
  CRD-)PLT: CRD-V02
  PLT-->>H: Notice with reason and dispute link
  CRD-)SKL: CRD-V02
  SKL->>SKL: Revoke evidence, find highest valid level
  SKL-)PRO: SKL-V02 changes display
  SKL-)CAR: SKL-V02 recomputes gaps
  SKL-)REC: SKL-V02 marks open candidate records
  SKL-)JOB: SKL-V02 marks open applications
  H->>CRD: Open dispute
  CRD->>I: Ask for review
  I-->>CRD: Corrected
  CRD-)SKL: CRD-V01 corrected credential
  SKL-)REC: SKL-V01 marks as restored
```

| Failure or change | What is undone or repeated | Who acts | What people see |
| --- | --- | --- | --- |
| Revoked by mistake | A new credential with a link to the old one. The old status event stays in history | Issuer | Public page: "Replaced by a corrected credential" |
| REC did not process SKL-V02 | The fit view reads the level from SKL when it opens, so the present level is shown | System | Team: right level, notice later |
| A decision was already made on the proof | The decision is not changed by the system. The team sees the notice if the application is open | Hiring manager | Candidate can add an explanation |
| Many credentials revoked at once (issuer restricted) | One batch; one notice for each holder | CRD | Holder: cause "The issuer is under review", which is not a statement about the holder |

### 8.5 Account erasure

Uses INT-36, INT-03, INT-35 and INT-37. The person is restricted and hidden at once. A duty that blocks deletion for 30 days goes to `staff_privacy`, who within 5 working days (config) name its end date or approve erasure of everything it does not need (IDN-B33).

```mermaid
sequenceDiagram
  actor P as Person
  participant IDN
  participant D as Every other domain
  participant PLT
  participant PAY
  P->>IDN: Ask for deletion (step-up)
  IDN->>D: Erasure check
  D-->>IDN: Blockers and what will be kept
  IDN-->>P: Erased, anonymized, kept, and open matters
  P->>IDN: Confirm
  IDN-)D: IDN-V03 deletion requested
  D->>D: Restrict and hide
  PLT->>PLT: Remove from search, stop messages
  Note over P,IDN: 14 days to change one's mind (config)
  IDN->>D: Second erasure check
  IDN-)D: IDN-V04 erased
  D->>D: Apply DEL codes to every entity
  PAY->>PAY: Reduce financial records to the legal minimum
  D->>IDN: Erasure confirmed with counts and reasons
  IDN->>IDN: Close when all domains have confirmed
  IDN-->>P: Last message to the address, then the address is removed
```

| Situation | Handling |
| --- | --- |
| Open balance, held fund or running dispute | Blocker. The person sees the steps and can ask at once for the restriction of everything else |
| Sole owner of an organization | Blocker. Transfer ownership or close the organization first |
| Open applications | Employers see "Paused by the candidate" during the waiting time. They are withdrawn when IDN-V04 is published |
| Active bookings and contracts | Cancelled by the normal rules with refunds. A contract with a secured milestone is a blocker |
| Instructor with paid learners | Courses are closed for new sales. Learners keep access for the promised period under the shared content licence; the name becomes "Former member" |
| Legal hold | Only the named records are kept, restricted. The rest is erased. The person is told unless the law forbids it |
| Person cancels within the waiting time | IDN-V03 with phase `cancelled`: restrictions end, and profile, memberships and applications are as before |
| One domain fails after others have erased | No return is possible. The missing domain is repeated until done; the request stays open with an alert |
| Restored backup | The list of erased request IDs and account IDs, which has no other personal data, is applied before the system opens |

### 8.6 Organization restriction

Uses INT-35 and ORG-V02. TRS decides; ORG changes the state and publishes the fact.

```mermaid
sequenceDiagram
  actor A as Trust analyst
  actor B as Second reviewer
  participant TRS
  participant ORG
  participant JOB
  participant REC
  participant CRD
  participant PAY
  participant LRN
  participant PLT
  A->>TRS: Propose restriction with evidence
  B->>TRS: Approve
  TRS-)ORG: TRS-V01 restrict organization
  ORG->>ORG: State "restricted"
  ORG->>TRS: Action applied
  ORG-)JOB: ORG-V02 pauses all postings
  ORG-)REC: ORG-V02 stops outreach and offers, pauses running applications
  ORG-)CRD: ORG-V02 stops issuing, marks issuer
  ORG-)LRN: ORG-V02 stops new enrolments
  ORG-)PAY: ORG-V02 holds payouts
  TRS-)PLT: TRS-V01 notice to owners and appeal link
  PLT-->>PLT: Notice to affected applicants and learners
  Note over TRS,ORG: Appeal is reviewed by another person
  TRS-)ORG: TRS-V02 reversed
  ORG->>JOB: Offer to resume postings
```

A ban whose appeal time has ended, and the closing of an insolvent organization by two staff members, publish ORG-V02 with `level` closed. JOB and REC then end undecided applications (JOB-F06.R10): open interviews, tests and unanswered offers are cancelled, accepted offers are kept, and each candidate is told within 24 hours. No money claim is cancelled (insolvency pending counsel and finance confirmation).

The payload of ORG-V02 is in [INT-59](#int-59-standing-of-an-organization). When a restriction ends, ORG publishes ORG-V02 again with `level` none.

| Affected people | Protection |
| --- | --- |
| Applicants | Applications are paused, not rejected: the employer cannot open or act on them, booked interviews are cancelled, offers cannot be accepted, and reply, test and offer dates move by the paused days. They see "This employer is under review", can withdraw, and are warned not to pay or send documents |
| People with an accepted offer | Told at once with a support contact. The platform does not cancel the offer, because it is between them and the employer |
| Learners with paid access | Keep access. If the course must close, they get a refund by INT-28 |
| Holders of credentials | Credentials stay valid with the note "Issuer under review". Only a finding of false credentials revokes them |
| Members of the organization | Read-only access and export of their own data, without candidate data |
| Owners of the organization | Export of the organization's records stays available (ORG-F01) |

| Reversal after appeal | What is restored |
| --- | --- |
| Postings | Offered for resuming in one step; their end dates are extended by the time of the pause |
| Payouts | Released in the next run |
| Outreach, issuing, enrolment | Possible again at once |
| Running applications | Opened to the hiring team again; reply, test and offer dates move by the paused days |
| Public notes | Removed from all pages; the correction is sent to the same people who got the first notice |

### 8.7 Contract milestone

Uses INT-31, INT-49 and INT-32.

```mermaid
sequenceDiagram
  actor K as Client
  actor F as Freelancer
  participant FRL
  participant PAY
  participant P as Payment partner
  participant SKL
  K->>FRL: Sign contract
  F->>FRL: Sign contract
  FRL-)PAY: FRL-V01 contract activated
  K->>PAY: Secure milestone 1
  PAY->>P: Payment into held funds
  P-)PAY: Signed message "held"
  PAY-)FRL: PAY-V05 secured
  FRL-->>F: Money secured, work can start
  F->>FRL: Submit deliverable
  alt Client accepts, or 14 days pass after reminders
    FRL-)PAY: FRL-V02 milestone accepted
    PAY->>P: Release with split of fee and tax
    P-)PAY: Signed message "released"
    PAY-)FRL: PAY-V06 released
  else Client asks for changes
    FRL-->>F: Change request, the period starts again
  else Dispute
    FRL-)PAY: FRL-V04 blocks release
    FRL->>FRL: Decision: release, return or split
    FRL->>PAY: Carry out the decision
    PAY-)FRL: PAY-V06 with outcome
  end
  FRL-)SKL: FRL-V03 after the last milestone
```

| Failure or change | What is undone or repeated | Who acts | What people see |
| --- | --- | --- | --- |
| Securing fails | Milestone stays "Not secured"; no work is expected | Client | Freelancer: "Wait before you start" |
| Contract ended before any delivery | Held money goes back in full; the fee is not charged | PAY | Both: end statement |
| Contract ended during a milestone | Parties agree on an amount; without agreement in 14 days (config) a dispute opens | Both | Proposal and answer |
| Contract ended with no money held and no delivery waiting | Either party ends it alone after 14 days (config) without an answer; no dispute | Either party | Both: end statement |
| Release fails because the payout account is blocked | Money stays held; the milestone stays accepted | Freelancer | Exact step to repair the account |
| Accepted by mistake | No return through the platform after release; a refund by the freelancer is possible | Freelancer | Client was asked to confirm the amount before acceptance |
| Chargeback while money is held | Fund frozen and automatic acceptance stopped; lost: returned to the client; won: secured again | PAY, FRL | Both are told when it starts and when it ends |
| Chargeback after release | Case with contract, deliverable and acceptance as evidence; the loss is booked by the finance rule | Finance | Freelancer: informed, with the possible effect |

## 9. Other reactions to events

These consumers are in the event register, and their effect is smaller than an integration of its own. The producing domain's API part gives the payload.

| Event | Consumer | Effect |
| --- | --- | --- |
| IDN-V02 | All | Sessions end; new actions by the account are refused; public content is hidden or kept as the action says |
| ORG-V01 | PLT | The verified mark appears in search. Other effects are INT-59 |
| ORG-V05 | COM, LRN | A graduate is offered the alumni community; programme access ends by the institution's rule |
| ASM-V04 | TRS | A case is prepared only if the pattern covers several people, for example shared answers |
| LRN-V01 | SOC, PAY | A post draft is offered; the product becomes available for sale |
| EVT-V01 | SOC, COM | The event can be shown on the organization's page and in the community |
| JOB-V01, JOB-V02 | SKL, CAR, CAM | Requirement maps and drive views are refreshed |
| VEN-V01 | MSG | The member joins the venture's group conversation |
| PRJ-V01 | SOC | A post draft is offered |
| COM-V01 | MSG | The person joins or leaves the community's group conversations |
| CAR-V03 | SKL, PLT | Reported outcomes feed path statistics, only in groups of at least 10 |
| PLT-V02 | IDN, TRS | The address is marked for renewal; repeated failure of security notices becomes a signal |
| TRS-V03 | All | Configuration is read again within 60 seconds |
| PLT-V01 | Owner of the file | The file can be used, or is refused with a reason |
| LRN-V06 | PLT, PAY | Members are told, calendar entries end, and a refund is allowed when the member chooses it |
| LRN-V07 | PLT, PAY, CAR, ORG | Sales stop; plans and assignments show "No longer offered" |
| LRN-V08 | CRD, CAR, ORG | A revocation of the certificate opens (INT-13 follows); plan items and assignments reopen |
| SOC-V04, COM-V03, EVT-V06, JOB-V05, PRJ-V04 | PLT, TRS | The index and calendars follow the change; edited public text is checked again |
| COM-V04 | PAY | Renewals stop at once; unused paid time is refunded, and deletion waits until the refunds are issued |
| JOB-V05 | REC, CAM | The hiring team and drive views show the new version of the post |
| CAM-V05 | ORG, PLT | The institution's view shows an early end, without the reason |
| REC-V04, internship or apprenticeship | CAM | An accepted offer creates the placement from the terms that were shown with the post |
| JOB, internship post | CAM | A post of this type cannot be published until CAM confirms complete terms (duration, pay, mentor, tasks) |
| VEN-V02 | MSG, PRO | Access to the group conversation ends; an end date is offered for the profile entry |
| PRJ-V03 | SKL, PRO | The E2 evidence stops and the confirmation line disappears |
| MNT-V04 | IDN, PLT, PAY | A paused or suspended mentor leaves search and takes no new bookings |

## 10. Order of delivery

An integration is delivered with the later of its two sides.

| Release | Integrations |
| --- | --- |
| R0 | INT-36, INT-37, INT-38, INT-40 |
| R1 | INT-01, INT-02, INT-03, INT-19, INT-20, INT-21, INT-22, INT-35, INT-41, INT-43, INT-59, INT-60, INT-61 |
| R2 | INT-04, INT-05, INT-06, INT-07, INT-08, INT-09, INT-10, INT-12 (profile), INT-13, INT-14, INT-15, INT-16, INT-17, INT-23, INT-28, INT-39, INT-42, INT-47, INT-49, INT-55, INT-56 |
| R3 | INT-11, INT-12 (network), INT-18, INT-24, INT-25, INT-26, INT-29, INT-30, INT-33, INT-34, INT-44 |
| R4 | INT-27, INT-46, INT-48, INT-50, INT-51, INT-52, INT-53, INT-54, INT-58 |
| R5 | INT-31, INT-32, INT-45, INT-57 |

INT-36, INT-37 and INT-40 grow with each release: a domain cannot be released before it answers the erasure check, obeys consent and uses the notification service. INT-41 replaces nothing in R1: every domain's own list goes on working without the index. INT-22 in R1 covers the profile entry and the invitation; onboarding tasks and INT-51 follow in R4.
