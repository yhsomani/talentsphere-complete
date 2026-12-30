# Security and privacy specification

This file owns the threat model, the security and privacy controls, and the way each control is verified. It also lists the laws that may apply and the legal documents that the platform needs. Roles and permissions are in [access control](ACCESS_CONTROL.md), numeric targets in the [non-functional requirements](../01-product/NFR.md), keys, retention and erasure in the [data architecture](DATA_ARCHITECTURE.md), and incident roles and runbooks in [deployment and operations](../04-engineering/DEPLOYMENT_AND_OPERATIONS.md#12-incidents-and-on-call).

Everything here is a target. Nothing here says that a control exists, that a test was passed or that a law is met. Whether the platform meets a law is a finding of counsel or an authority, not of this file.

## 1. Scope and method

- **Method.** For each trust boundary we ask how someone could pretend, change, deny, read, block or gain rights. Each threat gets controls, and each control gets a check. The model is reviewed before each release, when a trust boundary changes, and after each incident of level SEV-1 or SEV-2.
- **Baseline.** OWASP ASVS level 2 for the whole platform. Level 3 for payments, credentials and identity checks, staff access, and data of minors.
- **Risk level** is likelihood and harm together, judged by the team: Critical, High, Medium. It is an expert judgement to be corrected with real data.
- **Exceptions.** A control that cannot be met needs a written exception with owner, reason, replacement and end date of at most 90 days. `staff_security` and the accountable product owner sign it.

## 2. Assets

| ID | Asset | Class | Worst result |
| --- | --- | --- | --- |
| AST-01 | Accounts, sign-in factors, sessions | P4 | Someone acts as another person |
| AST-02 | Profiles, résumés, contact details | P2 | Exposure, unwanted contact, identity theft |
| AST-03 | Applications, scorecards, offers, pay | P3 | Harm to a career, discrimination, commercial loss |
| AST-04 | Evidence and credentials, signing keys | P2, keys P4 | False proof; the product loses its purpose |
| AST-05 | Test items, answers, results | P3 | Tests lose their value, people are judged wrongly |
| AST-06 | Identity results, documents, payout and tax details, adjustments for disability | P4 | Fraud, discrimination |
| AST-07 | Private messages, mentoring notes | P3 | Exposure of confidential talks |
| AST-08 | Student and workforce records | P3 | Breach of the institution's or employer's duty |
| AST-09 | Data of people aged 13 to 17 | P3 | Harm to a child |
| AST-10 | Orders, ledger, payouts, held funds | P3 | Theft, wrong books |
| AST-11 | Reports, cases, risk signals, identity of reporters | P3 | Retaliation, evasion of detection |
| AST-12 | Audit log, configuration, detection rules | P1, partly P3 | Loss of accountability, silent weakening |
| AST-13 | Source code, build pipeline, cloud accounts, secrets | P4 | Control over the whole platform |
| AST-14 | Service availability in tests, drives and interviews | — | People lose a chance that does not return |

## 3. Actors who may cause harm

| ID | Actor | Aim | Typical ability |
| --- | --- | --- | --- |
| ACT-01 | Fake employer or recruiter | Fees, documents, identity theft | Convincing posts, a real firm's name, many accounts |
| ACT-02 | Account thief | Payouts, contacts, further fraud | Leaked passwords, phishing, number takeover |
| ACT-03 | Cheating test taker, or a service that helps | A better result | Second device, stand-in person, AI, leaked items |
| ACT-04 | Credential forger | False proof | Edited documents, lookalike issuers |
| ACT-05 | Curious or dishonest member of an organization | Pay, scores, colleagues' plans, a competitor's list | Valid account, changed IDs, exports |
| ACT-06 | Dishonest or deceived staff member | Data sale, favours | Valid staff rights |
| ACT-07 | Person who harasses or grooms | Contact, control | New accounts, moving talk to other channels |
| ACT-08 | Payment fraudster | Stolen cards, false refunds, seller fraud | Automation, colluding accounts |
| ACT-09 | Scraper or data seller | Profiles and contact details in bulk | Distributed clients |
| ACT-10 | Manipulator | Reviews, votes, rankings, feed | Bought or automated accounts |
| ACT-11 | Technical attacker | Code execution, ransom, disruption | Known and new weaknesses, stolen dependencies |
| ACT-12 | Careless partner or supplier | None; the result is the same | Leaked tokens, breach on their side |

## 4. Trust boundaries

```mermaid
flowchart TB
  subgraph Z0["Zone 0: not trusted"]
    B["Browsers and apps"]
    U["User files, code, links, text"]
    P["Partner clients"]
  end
  subgraph Z1["Zone 1: edge"]
    E["TLS, filtering, coarse limits"]
  end
  subgraph Z2["Zone 2: application"]
    A["Public API and web renderer"]
    W["Workers and scheduler"]
  end
  subgraph Z3["Zone 3: staff"]
    S["Staff host"]
  end
  subgraph Z4["Zone 4: data"]
    D["Database with row-level security"]
    O["Private files"]
    K["Key and secret service"]
    L["Audit and log store, write-once anchor"]
  end
  subgraph Z5["Zone 5: hostile content"]
    X["Sandbox account, one microVM per run"]
    M["Media conversion"]
  end
  subgraph Z6["Zone 6: outside providers"]
    Y["Payment partner"]
    I["Identity check"]
    G["AI models"]
    N["Mail, SMS, push"]
  end
  B -->|"TB-01"| E
  P -->|"TB-02"| E
  E --> A
  E -->|"TB-03 staff sign-in, managed device"| S
  A -->|"TB-04 tenant and person set per transaction"| D
  S --> D
  W --> D
  U -->|"TB-05 quarantine"| M
  M --> O
  X -->|"TB-06 sandbox pulls work"| A
  A -->|"TB-07 adapters"| Y
  A --> I
  A --> G
  W --> N
  Y -->|"TB-08 signed messages"| A
  A --> K
  A --> L
```

| ID | Boundary | Rule |
| --- | --- | --- |
| TB-01 | Client to edge | Nothing from a client is believed: identity, role, price, time, score, consent and context are established by the server |
| TB-02 | Partner to API | Own credentials, narrow scopes, own limits, no session cookies |
| TB-03 | Staff to staff host | Separate host, account, sign-in policy and network rule |
| TB-04 | Application to data | Application check first, row-level security second; one database role per module, none may bypass the policies |
| TB-05 | User content to storage | Quarantine, type check, scan and conversion before anyone else can open it |
| TB-06 | Sandbox to core | The sandbox account has no route or credential to core data; it asks for work and returns data |
| TB-07 | Core to providers | Least data, by contract and by adapter rule for each data class |
| TB-08 | Provider messages to core | Signature, time, message ID and a lookup at the provider before money or status changes |

## 5. Threats

| ID | Threat | Actors | Assets | Risk | Controls |
| --- | --- | --- | --- | --- | --- |
| THR-01 | Sign-in with leaked or guessed passwords | ACT-02 | AST-01 | High | CTL-01, CTL-02, CTL-03, CTL-07 |
| THR-02 | Phishing of codes, or takeover of a phone number | ACT-02 | AST-01, AST-10 | High | CTL-02, CTL-04, CTL-05, CTL-39 |
| THR-03 | Misuse of account recovery or support | ACT-02 | AST-01 | High | CTL-04, CTL-05, CTL-45 |
| THR-04 | Theft or reuse of a session or token | ACT-02, ACT-11 | AST-01 | High | CTL-06, CTL-10, CTL-13 |
| THR-05 | Reading or changing a record by changing an ID | ACT-05, ACT-11 | AST-02, AST-03, AST-08 | Critical | CTL-08, CTL-09, CTL-21 |
| THR-06 | Data of one organization reaches another | ACT-05, ACT-12 | AST-03, AST-08 | Critical | CTL-09, CTL-21, CTL-22, CTL-23 |
| THR-07 | A member raises own rights or keeps access after leaving | ACT-05 | AST-03, AST-08 | High | CTL-08, CTL-24, CTL-48 |
| THR-08 | Injection into database, templates, commands or logs | ACT-11 | AST-13, all data | Critical | CTL-11, CTL-12, CTL-52 |
| THR-09 | Script in user content runs in another person's browser | ACT-11 | AST-01, AST-07 | High | CTL-12, CTL-13, CTL-16 |
| THR-10 | The server is made to call internal or foreign addresses | ACT-11 | AST-13 | High | CTL-14 |
| THR-11 | Harmful file, or file that attacks the converter | ACT-11, ACT-01 | AST-02, AST-13 | High | CTL-15, CTL-16 |
| THR-12 | Submitted code escapes, reads tests or uses the service for other ends | ACT-03, ACT-11 | AST-05, AST-13 | Critical | CTL-25, CTL-26, CTL-27 |
| THR-13 | False or repeated webhook from a provider | ACT-08, ACT-11 | AST-10 | High | CTL-19, CTL-34 |
| THR-14 | Outgoing webhook or partner token leaks data | ACT-12 | AST-02, AST-03 | High | CTL-18, CTL-20 |
| THR-15 | Leak or misuse of a secret or key | ACT-06, ACT-11 | AST-13, AST-04 | Critical | CTL-28, CTL-29, CTL-30 |
| THR-16 | Forged, altered or wrongly issued credential | ACT-04, ACT-05 | AST-04 | Critical | CTL-30, CTL-31, CTL-32 |
| THR-17 | A revoked credential is still believed | ACT-04 | AST-04 | High | CTL-32 |
| THR-18 | Test content leaks | ACT-03, ACT-05 | AST-05 | High | CTL-26, CTL-33 |
| THR-19 | A stand-in, another device or AI helps in a test | ACT-03 | AST-05, AST-04 | High | CTL-33, CTL-36 |
| THR-20 | A person is wrongly accused by an automatic signal | — | AST-05, AST-03 | High | CTL-33, CTL-41 |
| THR-21 | Fake job, fake employer, demand for fees | ACT-01 | AST-02, AST-06 | Critical | CTL-38, CTL-39, CTL-40 |
| THR-22 | Fake people, bought reviews, vote rings | ACT-10 | AST-04 | Medium | CTL-38, CTL-40 |
| THR-23 | Stolen cards, refund fraud, collusion of buyer and seller | ACT-08 | AST-10 | High | CTL-34, CTL-35, CTL-38 |
| THR-24 | Change of payout details by a thief | ACT-02, ACT-08 | AST-10, AST-06 | High | CTL-04, CTL-35 |
| THR-25 | Books and provider disagree, or an entry is changed | ACT-06 | AST-10 | High | CTL-34, CTL-49 |
| THR-26 | Instructions hidden in résumés, posts or files steer an AI feature | ACT-03, ACT-11 | AST-02, AST-03 | High | CTL-36, CTL-37 |
| THR-27 | An AI answer reveals data, invents facts or disadvantages a group | — | AST-02, AST-03 | High | CTL-36, CTL-37 |
| THR-28 | Bulk collection of profiles or contacts | ACT-09, ACT-01 | AST-02 | High | CTL-17, CTL-23, CTL-40 |
| THR-29 | Harassment, stalking, retaliation against a reporter | ACT-07 | AST-07, AST-11 | High | CTL-39, CTL-41, CTL-42 |
| THR-30 | An adult approaches a minor, or a false guardian takes control | ACT-07 | AST-09 | Critical | CTL-42, CTL-43, CTL-44 |
| THR-31 | A minor registers as an adult | — | AST-09 | High | CTL-43 |
| THR-32 | Staff read or change data without a reason | ACT-06 | All personal data | Critical | CTL-45, CTL-46, CTL-49 |
| THR-33 | A moderator or verifier favours an acquaintance | ACT-06 | AST-11, AST-04 | Medium | CTL-41, CTL-46 |
| THR-34 | Audit entries are removed or changed | ACT-06, ACT-11 | AST-12 | High | CTL-49 |
| THR-35 | Data is used for a purpose that the person did not agree to | — | AST-02, AST-03 | High | CTL-55, CTL-56 |
| THR-36 | Erased data returns or stays in a corner | — | All personal data | High | CTL-57, CTL-60 |
| THR-37 | A person can be found in "anonymous" figures | ACT-05 | AST-03, AST-08 | Medium | CTL-58 |
| THR-38 | An export or shared link reaches the wrong person | ACT-02, ACT-05 | AST-02, AST-03 | High | CTL-04, CTL-23, CTL-56 |
| THR-39 | A dependency, image or build step is poisoned | ACT-11 | AST-13 | Critical | CTL-51, CTL-52, CTL-53 |
| THR-40 | A supplier is breached | ACT-12 | AST-02, AST-06 | High | CTL-54, CTL-59 |
| THR-41 | Flood of requests, expensive queries or code runs | ACT-11 | AST-14 | High | CTL-17, CTL-27, CTL-50 |
| THR-42 | Ransom or destruction of data and backups | ACT-11, ACT-06 | All | Critical | CTL-28, CTL-46, CTL-60 |
| THR-43 | A configuration change or flag opens access by mistake | ACT-06 | AST-12, all | High | CTL-47, CTL-21 |
| THR-44 | Personal data or secrets reach logs or analytics | — | AST-01, AST-02 | High | CTL-50, CTL-58 |
| THR-45 | A malicious page makes a signed-in browser act | ACT-11 | AST-01, AST-10 | Medium | CTL-10, CTL-13 |
| THR-46 | Live room is entered or recorded without consent | ACT-07 | AST-07, AST-09 | High | CTL-42, CTL-61 |
| THR-47 | A lost device shows stored data | ACT-02 | AST-02, AST-03 | Medium | CTL-06, CTL-62 |
| THR-48 | A late notice or wrong contact makes a breach worse | — | All personal data | High | CTL-59 |
| THR-49 | A file of one type passes as another, or holds two types at once | ACT-11, ACT-01 | AST-02, AST-13 | High | CTL-15, CTL-67 |
| THR-50 | A stored file runs script in a reader's browser | ACT-11 | AST-01, AST-02 | High | CTL-16, CTL-67, CTL-68 |
| THR-51 | A small file unpacks or decodes into a very large one, or an archive writes outside its folder | ACT-11 | AST-13 | High | CTL-15, CTL-67 |
| THR-52 | A file link leaks or stays valid after access is withdrawn | ACT-02, ACT-11 | AST-02 | Medium | CTL-16, CTL-68 |
| THR-53 | A person attaches or reads another person's upload | ACT-01, ACT-11 | AST-02 | High | CTL-09, CTL-68 |
| THR-54 | Uploads fill storage, spend scanning budget or host material for others | ACT-11 | AST-13 | Medium | CTL-17, CTL-69 |

**Residual risks to accept knowingly.** Cheating with a second device cannot be excluded in an unsupervised test, so such a test is E3 at most. Lies in E0 and E1 claims are possible, and the label says so. A person who has seen data can photograph it. Age cannot be proved by a declared date of birth.

## 6. Controls

Verification names: **auto** (runs in the pipeline), **test** (scheduled or release test), **review** (a person examines), **pen** (outside specialist), **drill** (exercise), **monitor** (watched in operation).

| ID | Control | Requirement | From | Verification |
| --- | --- | --- | --- | --- |
| CTL-01 | Password policy | 12 to 128 characters, no composition rules, no forced change without cause, refused when on a list of leaked passwords (checked without sending the password). Stored with a memory-hard hash, own salt and a pepper in the key service | R0 | auto, review |
| CTL-02 | Strong factors | Passkeys for everyone. A second factor is required for `org_owner`, `org_admin`, `recruiter`, `agency_recruiter`, `billing_manager`, `people_admin`, `institution_admin`, `placement_officer`, `guardian`, every seller and anyone with an active payout account (IDN-B10). Staff use hardware-bound passkeys only | R0 | auto, test |
| CTL-03 | Sign-in protection | Limits by account, address and device; the same answer and time for known and unknown accounts; a delay that grows instead of a lock that others can cause; challenge only on suspicion, with an accessible form | R0 | auto, monitor |
| CTL-04 | Step-up | Second factor within 10 minutes (config) for the actions marked SU or P4. After a change of factor, e-mail, phone or payout details, payouts and exports wait 24 hours (config), and the old contact is told. After a change of payout details payouts wait 72 hours (config, PAY-F06.R7) | R0 | auto |
| CTL-05 | Recovery | Two independent proofs for immediate recovery, at least one of which is not a contact (IDN-F04.R2). SMS alone never recovers an account that has a stronger factor. Recovery ends other sessions and informs every known contact. Staff recovery needs two people | R0 | test, review |
| CTL-06 | Sessions | Opaque random cookie of at least 128 bits, `Secure`, `HttpOnly`, `SameSite=Lax`, host-bound. Ends after 30 days without use or 90 days in total; organization work needs a sign-in or step-up no older than 12 hours (an organization may set 1 to 12) and ends after 12 hours without use; staff after 15 minutes without use or 8 hours (config). New value at sign-in, step-up and context change. The person can end each session | R0 | auto, pen |
| CTL-07 | Unusual sign-in | New device or place produces a notice. High risk asks for a factor. Location is approximate and is not kept as a movement history | R0 | test |
| CTL-08 | Authorization | The nine steps of [access control](ACCESS_CONTROL.md#5-decision-order) for each request, denial by default, one decision function | R0 | auto, pen |
| CTL-09 | Record access tests | Generated calls with other persons, tenants, parents and roles for every operation | R0 | auto; a leak blocks release |
| CTL-10 | Request forgery | CSRF token and origin check on every changing request with a cookie; no change through GET | R0 | auto |
| CTL-11 | Input | Every field checked for type, length, range and unknown names on the server. Parameterized statements only. No user text in commands, file paths, templates or regular expressions | R0 | auto, pen |
| CTL-12 | Output | Context-aware escaping. Rich text is a restricted document format that is rendered from an allow-list, never stored HTML. Spreadsheet exports neutralize leading formula characters | R0 | auto |
| CTL-13 | Browser policy | Content security policy without inline script (nonces on pages made per request, hashes on pages cached at the edge), no framing by others, strict transport security, no type sniffing, limited referrer, limited device permissions. Third-party script only on a list with an owner and reason, and none on sign-in, test, staff and payment steps except the partner's | R0 | auto, monitor |
| CTL-14 | Outgoing requests | User-given addresses are fetched only by a separate fetch role: public addresses only, checked after name resolution and after each redirect, size and time limits, no credentials | R0 | auto, pen |
| CTL-15 | Upload | Allow-list per purpose, type taken from content, size and count limits, quarantine, malware scan, archives limited in depth and expanded size, macro files refused. Conversion in a fresh process without network | R0 | auto, test |
| CTL-16 | Delivery of files | Separate domain, random keys, signed address for 5 minutes (config), forced download for types that are not safe to show, hidden location, device and author data removed (CF-08) | R0 | auto |
| CTL-17 | Rate and cost limits | Classes RL- of the API by person, address, client and organization; limits on depth, page size and filter cost; extra limits on people search and contact views | R0 | auto, monitor |
| CTL-18 | Partner clients | OAuth 2.1 with PKCE, exact redirect addresses, narrow scopes, short access tokens (60 minutes) and rotating refresh tokens with reuse detection. Review before personal scopes | R4 | auto, review |
| CTL-19 | Incoming webhooks | Signature over the raw body, 5-minute time window, message ID stored once, and a query to the provider before money, identity or status changes | R2 | auto |
| CTL-20 | Outgoing webhooks | HMAC-SHA-256 signature, IDs only, address checked as in CTL-14, two active secrets, delivery log without content, automatic pause after repeated failure | R4 | auto |
| CTL-21 | Tenant isolation | `org_id` in path, context, query and cache key; row-level security forced on every tenant table; no role that serves requests may bypass it; a build fails when a tenant table lacks a policy | R0 | auto, pen |
| CTL-22 | Shared resources | Caches, queues, search, files, AI context and temporary stores carry tenant and audience and refuse a request without them | R0 | auto |
| CTL-23 | Exports | Step-up, reason, field choice, row count shown, notice to owners above 500 people (config), encrypted file, 7 days, one named receiver, every download logged. A policy can switch exports off | R1 | auto, monitor |
| CTL-24 | Leavers | Removal of a membership ends grants, sessions in that context, streams, delegations and tokens in the same transaction or within 5 seconds | R0 | auto |
| CTL-25 | Sandbox isolation | The layers of section 8.7 | R2 | auto, pen, monthly escape suite |
| CTL-26 | Hidden tests | Expected results never enter the machine that runs the program. Messages do not reveal hidden input | R2 | auto |
| CTL-27 | Sandbox limits | Time, memory, processes, output and runs per person set from outside; use for mining or relaying detected from load patterns; the account limited, not judged | R2 | auto, monitor |
| CTL-28 | Secrets | Only in the managed store; short-lived identities preferred; read by one role each; rotation and scan as in deployment and operations; a found secret is replaced, not only deleted | R0 | auto, monitor |
| CTL-29 | Encryption | TLS 1.2 or later outside and between parts; storage encryption; P4 fields encrypted in the application with one key per purpose | R0 | auto, review |
| CTL-30 | Signing keys | Created and used inside the key service, never exported; two people for rotation; separate keys per environment; list of past public keys published | R2 | review, drill |
| CTL-31 | Issuing | Only a verified organization with permission and a published template can issue. Bulk issue needs step-up, a preview and a waiting time of 30 minutes (config) in which it can be stopped | R2 | auto |
| CTL-32 | Credential status | The public page and the signed status list are the truth. Revocation reaches the public page within 60 seconds and the signed status list within 5 minutes. SKL is told through CRD-V02. A page shows issuer, date, status and what was checked | R2 | auto, monitor |
| CTL-33 | Assessment integrity | The rules of section 8.8 | R2 | test, review |
| CTL-34 | Payment truth | Card and account details only on the partner's pages or fields. State changes only from CTL-19. One attempt key per order. Daily reconciliation with a stop on payouts while a serious difference is open | R2 | auto, monitor |
| CTL-35 | Payout safety | Seller check before the first payout, step-up and waiting time on changed details, holding period that grows with risk, two people above a limit | R2 | auto |
| CTL-36 | AI gateway | Registered use cases only; data classes, consent, age and assessment lock checked before a call; no tool that changes data; output checked against a schema; label; person confirms | R2 | auto, test |
| CTL-37 | AI evaluation | Test set for quality, harmful output, hidden instructions, invented facts and differences between groups before each change of model or prompt | R2 | test, review |
| CTL-38 | Fraud signals | Signals open a review with an explanation. Automatic limits last 72 hours at most. Rules have an owner, a measured error rate and a second approver | R1 | test, monitor |
| CTL-39 | Contact safety | Warnings for fee demands, moving to other channels and suspicious links; link check at the time of opening; contact details shared by choice; report and block in one step | R1 | auto, test |
| CTL-40 | Organization and poster check | Verified organization before publishing; proof that the person may post for it; low limits for new accounts; no candidate fees; all applicants warned when a post is confirmed as false | R1 | review, monitor |
| CTL-41 | Fair moderation | Named decision with rule, evidence and reason; notice to both sides; appeal to a different person; sample check of 5% of decisions (config); no decision from a signal alone | R1 | review |
| CTL-42 | Personal safety | Blocks act everywhere at once; the reporter's identity is protected; urgent queue at all hours; safety material does not depend on the case result | R1 | auto, drill |
| CTL-43 | Age gate | Neutral question for the date of birth, no hint at the needed age, no second try on the same device for 24 hours (config). Stated age is checked again when signs contradict it | R0 | auto |
| CTL-44 | Protection of minors | The rules of section 8.14 in every domain | R3 | auto, pen, outside review |
| CTL-45 | Staff access | Separate host, managed device, access grants for one case, masking, log and notice to the person | R0 | auto, review |
| CTL-46 | Separation of duties | The list in access control, section 17, enforced by the system | R0 | auto |
| CTL-47 | Safe configuration | Typed values with allowed ranges, second person, start time, history, one-step return. A security setting cannot be weakened by a flag | R0 | auto |
| CTL-48 | Access reviews | As in access control, section 19 | R1 | review |
| CTL-49 | Audit log | Written with the change, append-only, hash chain, daily anchor in write-once storage, chain checked daily | R0 | auto, drill |
| CTL-50 | Logging and detection | Structured logs with an allow-list of fields; alerts for the cases in section 8.17; load shedding | R0 | auto, monitor |
| CTL-51 | Dependencies | Lock file, known source, age and licence check, list of components for each build, automatic scan daily | R0 | auto |
| CTL-52 | Secure development | Section 9.1 | R0 | auto, review |
| CTL-53 | Build integrity | Protected main branch, review by a second person, isolated builds without lasting credentials, signed artefacts, deployment only of signed ones | R0 | auto, review |
| CTL-54 | Suppliers | Section 9.3 | R0 | review |
| CTL-55 | Purpose and consent | Each use of personal data has a registered purpose. The owning domain checks consent at each release of data | R0 | auto |
| CTL-56 | Sharing | Shares name the receiver or are links with 128 bits of randomness, an end date, a view count and withdrawal. Private pages are not indexed | R1 | auto |
| CTL-57 | Erasure | Process in the data architecture, proof by search for the account ID, processors included | R0 | auto, drill |
| CTL-58 | Figures and analytics | Consent, no free text, pseudonymous keys, groups of at least 10, refusal of queries that isolate a small group | R1 | auto |
| CTL-59 | Incident management | Section 10 | R0 | drill |
| CTL-60 | Backup safety | Separate credentials and account, encrypted, write-once period of 35 days, weekly automatic restore, erasure register applied after each restore | R0 | auto, drill |
| CTL-61 | Live room access | Token for one person, room and role; lobby; host can remove; recording only with the consent of all, a constant sign and a stop on withdrawal; no recording of minors | R1 | auto |
| CTL-62 | Data on devices | The list of kept and not kept data in the system architecture; local data removed at sign-out; notices on a locked screen without content | R1 | auto |
| CTL-63 | Secret boundary | No secret is in browser or app code, bundles or build-time settings. Only values listed as public are built in. Calls that need a provider key are made by the service. Built bundles are scanned for secrets. No static API key for customers is specified: partners use CTL-18. Adding one needs a `DEC` entry that states hashing, scope, rotation and withdrawal | R0 | auto, review |
| CTL-64 | Content security policy. Learning packages run only on a separate content domain with no platform cookie, inside a sandboxed frame, allowed their own scripts and a progress message to the player and nothing else. | `default-src 'self'`; scripts by a fresh nonce on uncached pages and by hash on cached pages (CF-25); `object-src 'none'`; `base-uri 'none'`; `form-action 'self'` plus the listed identity and payment origins; `frame-ancestors 'none'` except named embeds; other sources list only needed origins. Violations are reported. The file domain has its own policy that runs no script | R0 | auto, monitor |
| CTL-65 | Transport | HTTP redirects to HTTPS. TLS 1.2 or later, 1.3 preferred, current cipher suites. HSTS for 1 year (config) with subdomains; preload only after every subdomain is checked. Certificates renew automatically and expiry raises an alert | R0 | auto, monitor |
| CTL-66 | Password hashing | Argon2id, starting at 19 MiB, 2 iterations, parallelism 1 (config), raised to what the service can bear and checked against current public guidance before release. Rehash at sign-in when parameters rise. One Unicode form before hashing; length limits as CTL-01. When the leaked-password check cannot answer, a local list is used and the full check runs at the next sign-in, where a hit forces a change (Assumption) | R0 | auto, review |
| CTL-67 | File inspection. Starting limits (config): 40 megapixels, 300 animation frames, 500 pages, 10,000 entries; archive depth and unpacked size follow the PLT-F06 table. Recordings are MP4 or WebM; exports ZIP, CSV, JSON or PDF; evidence files PDF, PNG or JPEG. | Type read from content and confirmed by a safe parser; files that do not parse or carry a second type are refused. Limits on bytes, pixels, frames, pages, unpacked size, entry count and nesting. Archive entries with absolute paths, `..` or links are refused. Images are decoded and encoded again, and other people are served only the new file; SVG is not accepted. Converters have processor, memory and time limits | R0 | auto, pen |
| CTL-68 | File answers | The service sets `Content-Type` from the detected type, `Content-Disposition` from the purpose (the caller cannot widen it), a safely encoded name and `nosniff`. Storage names are random, never the given name. A link is issued only after an ownership and permission check. Issued links live until they expire; this remaining risk is accepted only because the lifetime is short. A signed upload address writes one new object, within the stated type and size, for a short time (config). A public copy is removed and purged from the edge when its file is unpublished, quarantined or deleted | R0 | auto, pen |
| CTL-69 | Upload abuse and record. Starting limits (config): 100 uploads a day and 10 open uploads for each account. | Limits per account and organization on uploads per day, open uploads and stored bytes. The audit log records request, refusal with reason, scan result, download of P3 and P4 files and removal. When the scanner is unavailable or its signatures are old, files stay in quarantine | R0 | auto, monitor |
| CTL-70 | Patch priority | Known-exploited and reachable weaknesses first, on the clocks of §9.2. Operating system, base image and file parsers follow the same clocks. A part without support has an end date | R0 | review |
| CTL-71 | Third-party code and services | Every SDK and script, in browser, app and server, has a record of what data it sends, where, why, its owner and last review. Non-essential ones do not load before consent | R0 | auto, review |
| CTL-72 | Delivery callbacks | Mail and message delivery callbacks are verified and stored once from R0, to the standard of CTL-19 | R0 | auto |
| CTL-73 | Password-reset links (conditional) | If CF-22 is approved, use a 256-bit one-time token, hashed storage, a bounded lifetime, atomic single use, generic request responses, abuse limits, session revocation, notification and audit. This control does not approve link-based recovery; if CF-22 is declined, CTL-05 and the existing code-based flow remain authoritative | Only if approved under CF-22 | auto, test, monitor |

## 7. Data protection by class

| Matter | P0 Public | P1 Internal | P2 Personal | P3 Sensitive | P4 Restricted |
| --- | --- | --- | --- | --- | --- |
| Who may read | Everyone | Staff and system | By permission, audience and consent | P2 and field check | One module and named roles with step-up |
| Encryption | In transit | In transit, at rest | In transit, at rest | In transit, at rest | Also in the application, own key |
| Cache | Edge | Process, shared | Shared, with person or tenant in the key | In the process only | Never |
| Log and trace | Allowed | Allowed | IDs only | IDs only | Never, not even masked |
| Analytics | Allowed | Allowed | With consent, pseudonymous | Only group results from the owning domain | Never |
| AI gateway | Allowed | By use case | By use case, reduced | By use case and consent, named fields | Never |
| Notification text | Allowed | — | Name and object only | "You have an update" | Never |
| Staff view | Open | By role | Logged | Grant or case, logged, masked | Grant with approver, one field at a time |
| Test environments | Allowed | Allowed | Never real data | Never real data | Never real data |

## 8. Requirements by subject

### 8.1 Authentication

- Sign-in methods: e-mail or phone with a code, password, passkey, identity provider, and enterprise sign-in from R4.
- A one-time code has 6 digits, lives 10 minutes, allows 5 tries and works once (config). Only its hash is stored. Codes sent by SMS name the service and warn never to share them.
- An identity-provider account is joined to an existing one only after the person has signed in to the existing one. A matching e-mail address is not enough.
- When an organization enforces enterprise sign-in, it controls entry to its own context only. The person keeps an own way into the personal context.

#### Password-reset links (conditional on CF-22)

The product decision to offer a one-time reset link instead of relying only on the existing one-time-code and recovery flow remains open in [CF-22](../05-project-management/RISKS_AND_OPEN_DECISIONS.md#7-conflicts-between-documents-and-unresolved-source-items). This section specifies the minimum technical contract **only if the owner approves link-based reset**. It does not authorize enabling the flow.

- Generate 32 cryptographically random bytes (256 bits) for each token. Encode it as an opaque URL-safe value. Store only a one-way digest of the token, its account, creation and expiry times, purpose, and consumed/revoked state. Never store the usable token.
- Default expiry is 30 minutes (config); configuration must not exceed 60 minutes without a security decision. A token is bound to one account and one password-reset purpose. It is single-use.
- The request endpoint returns the same public status and response shape for known, unknown, unverified, restricted and ineligible accounts. Queue delivery asynchronously; apply limits by account, network and device without enabling an attacker to lock out the account.
- The GET that opens a link must not consume the token or change account state. The reset page must not load third-party resources. Use a no-referrer policy; redact token-bearing URL fragments/parameters from telemetry and logs. Exchange the token for the reset action through a same-origin POST.
- Consume the token atomically with the password change. A concurrent or repeated attempt can succeed at most once. Enforce CTL-01 and CTL-66; invalidate every other outstanding reset token for the account.
- A successful password reset revokes all active browser sessions and native refresh-token families, sends a notice to previously verified contact channels, and writes a security audit event. The audit event records the account, time, result and request ID, never the token, password or full reset URL.
- A reset link does not enrol, remove or bypass a passkey or other required second factor. It does not bypass organization or enterprise identity policy. Accounts that cannot reset a local password use the recovery path in CTL-05 or their identity provider.
- Expired, consumed, malformed, revoked or wrong-account tokens fail with the same safe user-facing message and do not disclose account existence.

| Verification case | Expected result |
| --- | --- |
| Known and unknown account request | Same public response; delivery only to an eligible verified destination |
| Token storage inspected | Only a digest is present; usable token is absent |
| Expiry boundary and clock skew | Expired token is refused; no grace period extends it |
| Two concurrent submissions with one token | At most one password change succeeds |
| Reuse after success or after a later reset | Refused; no second change |
| Reset after a leaked/expired link | Refused; existing credentials and sessions remain unchanged |
| Successful reset | All existing sessions and refresh-token families are revoked; verified contacts are notified; audit event contains no secret |
| Account with MFA/passkey or enterprise sign-in | Reset does not remove or bypass the required factor or organization sign-in policy |
| Rate and delivery abuse | Limits apply without revealing whether an account exists or allowing easy account lockout |

### 8.2 Sessions and tokens

- Sessions live on the server, so ending one works at once. The browser never holds a token that script can read.
- A session records creation, last use, device description and approximate place. The person sees the list and can end each.
- Native apps use short access tokens and rotating refresh tokens in the protected store of the device. Reuse of an old refresh token ends the whole family.

### 8.3 Authorization

Access control is a file of its own. Two rules matter most here. An operation without a declared rule does not start. And the most dangerous actions (offer, payout, export, staff access, erasure, key use) read permissions from the database each time, not from a cache.

### 8.4 Input, output and errors

- One schema defines each operation. It drives the server check, the client and the tests.
- Names, addresses and texts accept every script. Text that hides its direction or uses lookalike letters in an organization name or link is marked for review.
- An error gives a code, a plain text and the request ID. Stack traces, table names, provider messages and the existence of private records are never returned.
- Links in user content open with a notice when they leave the platform, and never pass the address of a private page.

### 8.5 Files

The upload path is described in the [system architecture](SYSTEM_ARCHITECTURE.md#12-files-and-media). Added requirements:

- Until a file is clean, only its owner sees it, as "Being checked". An infected file is removed at once, the person is told, and the event reaches `staff_security`.
- Document previews are images and text made by the converter. The original is opened by the receiver only on purpose, as a download.
- Identity documents go straight to the identity provider and the platform never stores one (CRD-B15). In the manual way the document is shown live in a video call with the provider and is not uploaded, copied or recorded. No file purpose accepts an identity document (pending counsel confirmation).

The upload threats are THR-11 and THR-49 to THR-54. A file name such as `photo.jpg` proves nothing: the name, the stated type and checks in the browser are never trusted.

| Test | Expected result |
| --- | --- |
| A script file renamed to an image | Refused; nothing reaches the private bucket |
| A file that is valid as two types | Refused |
| A huge pixel count in a small file; a deeply nested or huge archive | Refused within the converter's limits; other jobs are not delayed |
| An archive entry with `..`, an absolute path or a link | Refused |
| A document with macros | Refused |
| The standard antivirus test file | Kept from readers, removed, person told, event raised |
| Scanner unavailable | The file stays "Being checked" |
| Another account asks for a link to the file, or attaches its identifier | Refused and audited |
| A link after its lifetime | Refused |
| Headers of each served type | As CTL-68 |
| Quota or daily limit reached | Refused with a clear message |
| An SVG file; a file above the size limit, also when the stated size is smaller | Refused |
| A picture with location, device and author data | The served copy is newly encoded and carries none of them |
| A name with path parts, control characters or markup | Not used as storage name; shown safely |
| A later scan signature matches a file that was ready | Quarantined everywhere, public copies purged |
| A file is deleted, or its account erased | Object and copies gone within the time of PLT-F06.R8; no new link issued |
| Request, refusal, scan result, restricted download and removal | Each is in the audit log |

### 8.6 API, webhooks, secrets and keys

Controls CTL-10 to CTL-20 and CTL-28 to CTL-30 apply. In addition:

- The published OpenAPI document is compared with the running service. An operation that is not in it fails the build.
- Staff operations are not in the public document and do not exist on the public host.
- No secret is ever sent back by the API after it was created. It is shown once.
- Copyright complaints have one published address and form. A valid notice hides the content until it is decided, the uploader is told and can answer, and notice, decision and times are recorded.
- A test key and a live key look different and cannot be used in the other environment.

### 8.7 Isolation of submitted code

Every submitted program is assumed to be hostile. An attacker must break all layers to reach personal data.

| Layer | What stands in the way | If it fails |
| --- | --- | --- |
| 1 Admission | Size, language and rate limits; the run has a random ID and no name of the person | The next layers still hold |
| 2 Process | Unprivileged user, no extra rights, system-call filter, read-only image | The attacker is inside one microVM |
| 3 Machine | One microVM with its own kernel for each run, used once and destroyed | The attacker reaches the host agent |
| 4 Host | Minimal host, no personal data, no lasting credentials, replaced at least weekly (config) | The attacker sees other runs without names |
| 5 Network | No network device in the machine; host may reach only the controller | No way out |
| 6 Account | Separate cloud account without trust to the core | Core data is not reachable |
| 7 Return path | Result is checked for form and size and is treated as untrusted text | Harmful output is shown as text |

A suspected escape stops all runs, keeps the evidence, replaces the hosts and follows RB-09. An outside specialist tests the sandbox before R2 opens.

### 8.8 Assessment integrity

- The server decides start, end, order, time and score. Extra time for a disability is an adjustment and never a signal.
- Items carry exposure counts. A test version draws from equivalent items. An item seen in public is withdrawn, and past results are reviewed, not cancelled automatically.
- Signals are limited to what helps: leaving the page, large pastes, two active devices, very similar answers, impossible speed. Before the start the person reads which are used and why.
- Camera or screen recording is off by default. It is allowed only for a supervised exam at E4, with separate consent, another way to take the exam, human review and removal 30 days after the result is final (config). There is no recognition of emotion, no voice stress analysis and no biometric matching by the platform.
- A signal opens a review. A person decides with the test taker's answer in hand. The result says "confirmed", "not confirmed" or "cannot be decided", and the last one counts for the person. Appeals go to another reviewer.
- AI features are locked for the person in the whole product during a test that forbids them. The lock is held by the server.

### 8.9 Credentials

- A credential contains: issuer, holder reference, what was achieved, criteria, date, end date, evidence level and status address. It contains no birth date, contact details or score, unless the holder adds the score by choice.
- Verification works without an account and does not tell the issuer or the holder who looked.
- An organization that loses verification can no longer issue. Its earlier credentials stay with the note "Issuer no longer verified". They are not revoked unless they were false.
- If a signing key is exposed: stop issuing, mark credentials signed after the suspected time as "under check", sign valid ones again with a new key, and inform holders.

### 8.10 Payments

- **Card data never touches the platform.** Card, bank and UPI details are entered on the payment partner's page or in the partner's fields. They pass through no server, log, support tool or analytics of ours. We store the partner's reference and display data such as the last four digits.
- The aim is the smallest PCI DSS self-assessment for a redirect or hosted page. It is reported that this form has an added condition on script attacks, so CTL-13 is strict on every page that leads to payment. The partner and an assessor confirm the form.
- Amount, currency, seller and discount are computed by the server from the price version. The client sends IDs only.
- The platform holds no pooled money. The ledger is only added to.

### 8.11 AI

- **Data out.** Only fields that the use case names. Names, contact details, photo, age, gender, address and college are removed when the task does not need them. For work on applications they are always removed.
- **Text as data.** User text is passed separately and marked as content. An instruction in it has no effect, because the model has no tool that changes data and the output is checked. A résumé that contains hidden instructions is shown to the recruiter as it is, with the note "Contains hidden text".
- **Decisions.** Output is never the recorded reason for a rejection, grade, sanction or verification (GEN-B21).
- **Truth.** Statements about a person must point to a source in the person's data. A statement without one is removed or marked.
- **Suppliers.** No training on our data, processing region and storage time by contract, deletion on request.
- **Label.** AI text and media are labelled and carry machine-readable origin data where the format allows. People declare realistic synthetic media when uploading.
- **Off switch.** Each use case can be switched off within 5 minutes. The way without AI stays.

### 8.12 Fraud and abuse

| Pattern | Signals | First step | Decision |
| --- | --- | --- | --- |
| Fake employer | New domain, copied text, fee words, move to private channels | Post held before publishing until a named person decides (JOB-B07, CF-82), or a published post paused for at most 72 hours | `staff_moderator` or `staff_trust_analyst` |
| Fake candidate or stand-in | Same device for many people, identity result does not fit | New check asked for | `staff_trust_analyst` |
| Bought reviews and votes | Closed groups, bursts, new accounts | Weight removed from the count, without notice to outsiders | `staff_trust_analyst` |
| Card testing | Many small failed payments | Limits and challenge | Automatic limit, then `staff_finance` |
| Refund or seller fraud | Circular payments, no activity after sale | Payout held | `staff_finance` with a second person |
| Stolen account | New device, changed payout details, mass messages | Sessions ended, payouts wait | Owner proves access |

Signals never use protected characteristics, language, religion, caste, region of origin or name. People are told that a limit applies and how to object, without a manual for evading detection.

### 8.13 Moderation and reports

- Everything that people can publish or send can be reported by everybody who sees it, also without an account for public content.
- Queues are ordered by possible harm. Threat to life, child safety, sexual content without consent and impersonation go first and have a duty rota at all hours.
- **Clocks (config).** Reported Indian rules shorten some lawful removal orders to 3 hours and some complaints by affected people to 2 hours. The system measures both from receipt, and shows the remaining time in the queue. Other reports: the times for first action and decision are those of the severity table in the [trust specification](../features/trust-platform/SPEC.md), as product targets.
- A decision states the rule, the content, the action, whether automation was used, and the way to appeal.
- Orders from authorities are checked by `staff_privacy` with counsel, limited to what they demand, recorded, and published in number in the transparency report where law allows.

### 8.14 Safety of children

1. People under 13 are refused, and data entered during the attempt is not kept.
2. 13 to 17 only from R3, with a verified guardian. Before consent, the account can do nothing but wait and is removed after 14 days (config).
3. Defaults are the strictest: private profile, no people search, no recruitment, no contact from adults outside a shared institution, course or supervised booking, no public posts.
4. No behavioural analytics, no targeted recommendations, no advertising, no location, no messages that try to bring a child back.
5. The interface gives notices in words that a 13-year-old understands, and a help and report button on each screen with other people.
6. Adults who teach, mentor or supervise minors pass an identity check and a safeguarding check, and work only in visible group or programme settings. One-to-one sessions need a programme of the institution and the guardian's consent.
7. Reports about minors go to the first queue. A trained person looks at once. Danger is reported to the authorities as law requires.
8. Social and messaging features can be switched off by age band, country and state without a release.
9. An independent review of these rules is an opening condition of R3.

### 8.15 Consent, sharing, export and deletion

| Matter | Requirement |
| --- | --- |
| Notice | Before collection: what, why, who receives it, how long, rights and contact. Short text first, details one step away. English and Hindi first; more by configuration. Each version is kept |
| Consent | One purpose, one choice, never pre-selected, equal buttons, no loss of unrelated features. Research, partner sharing and pay insight are separate purposes; marketing is one purpose for each channel; training a model, own or external, is its own purpose. Stored with purpose, version, time, way and guardian if any |
| Withdrawal | As easy as giving. Stops use within 24 hours; the person sees what stays and why |
| Purposes | Running the service; hiring with a named employer; being found by recruiters; personalization; product measurement; marketing by channel; AI help with sensitive fields; research; sharing with a named partner. Each is separate |
| Sharing | The person sees every active share and connection in one place and can end each |
| Access and export | Self-service, ready within 72 hours at the latest (config), readable and machine-readable |
| Correction | Own data at once. Data that an organization stated: a request to it with an answer within 30 days (config), and a note of dispute meanwhile |
| Deletion | 14 days to change one's mind, complete within 30 days, backups gone 35 days after erasure |
| Nomination | A person can name someone who may act after death or incapacity. The nominee can ask, without an account, only for what the person allowed (closing, export or both). Two staff members check the proof first; the nominee gets no sign-in and no message text (proof: pending counsel confirmation) |
| Grievance | A named officer, receipt within 24 hours and answer within 7 days (config; pending counsel confirmation, OD-33) |
| Automated advice | The person can ask how it came about, correct the data, object and have a person look at it |

Consent is not used where someone cannot freely refuse, such as an employee toward an employer. Such uses need another ground, chosen with counsel, or are left out.

Also:

- Each field collected has a stated purpose; what no purpose needs is not asked for.
- Cookies and device storage are listed as essential or not. Non-essential ones start only after consent, which a visitor can give, refuse as easily, and change later. A visitor's choice is recorded without an account.
- Acceptance of a legal document is added, never overwritten: document, version, language, time and place of acceptance. A material change is shown for acceptance again, and what a person can do meanwhile is stated.
- Personal data is not used to train, fine-tune or evaluate a model except as GEN-B57 allows.

### 8.16 Retention

Classes are in the [data dictionary](DATA_DICTIONARY.md#5-retention-classes) and jobs in the [data architecture](DATA_ARCHITECTURE.md#13-life-cycle-and-retention). Principles: no class without an end; the shortest time that purpose and law allow; a legal hold names records, reason and review date of at most 6 months; a weekly count shows records past their time, and the expected number is zero.

### 8.17 Logging, audit and detection

- **Audit** answers "who did what to whom, and why". It holds actor, context, action, target, changed field names, reason, request ID and time. It never holds secrets, message text, documents or full values of P3 and P4 fields.
- **Logs** hold only allowed fields. An unknown field is dropped, not written.
- A copy of security logs is kept in India for at least the period of RT-LOG. Clocks are synchronized with an approved time source.
- Nobody can change the log that records their own acts.

| Detected case | Action |
| --- | --- |
| Many failed sign-ins, or many accounts from one source | Limit, alert |
| Many 404 or 403 answers on records by one person | Alert to `staff_security` |
| Bulk reading, unusual export, people search far above normal | Stop the action, alert |
| Staff view without a case, or outside working pattern | Alert to `staff_security` and the auditor's sample |
| Break-glass, new staff role, change of a security setting | Notice at once |
| Audit chain broken or anchor missing | SEV-1 |
| Tenant check of the database refuses a query that the application allowed | SEV-1, because one line has failed |
| Use of a signing or field key outside its module | SEV-1 |

## 9. Keeping it secure

### 9.1 Secure development

- A threat review for each feature with new personal data, money, credentials, files, code, AI or contact between strangers.
- Each change: review by a second person, static analysis, secret scan, dependency scan, access tests. Changes to IDN, PAY, keys, sandbox and row-level security also need a reviewer from security.
- Developers have no production data. Test data is made up.
- Known weaknesses become a test before they are corrected.
- Yearly training for everyone, with extra parts for developers, support and moderators.

### 9.2 Weaknesses

| Severity | Example | Contain | Correct (config) |
| --- | --- | --- | --- |
| Critical | Used in attacks, or gives access to data without sign-in | 24 hours | 7 days |
| High | Needs an account or a condition, serious effect | 72 hours | 30 days |
| Medium | Limited effect | — | 90 days |
| Low | Hardening | — | 180 days or accepted in writing |

- Sources: daily scans, outside tests before R1 opens, before each later release and at least yearly, and reports from the public.
- A `security.txt` file and a disclosure policy promise an answer within 3 working days and no legal steps against honest research. A paid programme is considered after R2.
- An overdue critical or high weakness stops feature releases of the affected part.

### 9.3 Suppliers

- Before use: what data, where, who else, security evidence, breach notice time, deletion, exit. Rated by data class. P3 and P4 suppliers are reviewed yearly.
- Contracts require notice of a breach within 24 hours after they learn of it (target for negotiation), no use for own purposes, and help with rights requests.
- A public list names suppliers that handle personal data. Organizations are told 30 days before a new one starts (config).
- Each supplier sits behind an adapter with a fallback, so that it can be switched off.

## 10. Incidents and personal data breaches

Severity, roles and general steps are in deployment and operations, with runbooks RB-06, RB-07, RB-09 and RB-11. This section adds the breach duties. A **personal data breach** is any loss, change, exposure or unavailability of personal data that was not intended, also when it was an accident and also at a supplier.

```mermaid
flowchart LR
  A["Suspicion"] --> B["Time of awareness recorded"]
  B --> C["Contain and keep evidence"]
  C --> D["Who, what, how many, since when"]
  D --> E{"Personal data concerned?"}
  E -- no --> F["Security incident only; check the 6-hour report"]
  E -- "yes or unclear" --> G["Privacy lead and counsel decide on notices"]
  G --> H["Authorities"]
  G --> I["People"]
  G --> J["Organizations whose data it is"]
  H --> K["Follow-up reports"]
  I --> K
  J --> K
  K --> L["Review, corrections, register"]
```

| Time after awareness | Step | Owner |
| --- | --- | --- |
| 0 to 1 hour | Record the time, name the lead, contain, keep evidence | Incident lead |
| Within 2 hours | First facts to `staff_privacy` and counsel; decide whether the incident is of a kind that must be reported to CERT-In | `staff_security` |
| Within 6 hours | Report to CERT-In if required. The first report may be incomplete and says so | `staff_security` |
| Without delay | First notice to the Data Protection Board and to affected people, once these duties apply | `staff_privacy` |
| Within 24 hours | Notice to organizations whose records are concerned | `staff_privacy` |
| Within 72 hours | Detailed report to the Board; other countries' authorities where they apply | `staff_privacy` |
| Within 5 working days | Review without blame, corrections with owner and date | Incident lead |

- A notice to people says what happened, which data, what may follow, what we did, what they can do and whom to ask. It does not hide behind "may have" when the fact is known.
- For minors the guardian is told, and the young person in suitable words.
- Every breach enters the register, with the reason when no notice was sent.
- Two exercises a year. One of them starts on a weekend, and one uses a supplier as the source.

## 11. Laws and rules that may apply

**How to read this table.** A limited primary-source check as of 2026-12-26 has been completed for the instruments identified in references [102]–[108] below. The remaining entries are issue-spotting notes from earlier secondary-source research and are not independently verified here. Numbers in brackets lead to source references. The design response is not a legal conclusion. **Qualified counsel must verify applicability, current consolidated text, amendments and TalentSphere's actual legal role before reliance. Nothing here claims that the platform complies.**

### 11.1 India

| Law or rule | May apply when | Reported content and status | Design response | Confidence, sources |
| --- | --- | --- | --- | --- |
| Digital Personal Data Protection Act 2023 and Rules 2025 | Personal data in digital form is processed in India | Staged commencement. G.S.R. 843(E) and G.S.R. 846(E) use publication-based one-year and eighteen-month tranches; Gazette date/e-Gazette identifier differ by one day, so exact anniversary dates require confirmation. Rule 4 is in the one-year tranche; Rules 3, 5–16, 22 and 23 are in the eighteen-month tranche | Keep processing-purpose, rights, security and retention design; verify each operative provision and date before launch | Primary text checked; publication date needs counsel [102][103] |
| Same, children | A person under 18 uses the service | Rule 10's verifiable-parental-consent requirement is in the eighteen-month Rules tranche. The Rules contain schedules/exceptions; do not assume the same treatment for every child, age, purpose or entity without legal analysis | Retain the product's conservative age/safeguarding controls; counsel maps statutory exceptions, age bands and role before enabling under-18 accounts | Primary text checked; applicability needs counsel [103] |
| Same, breach | A breach of personal data | Rule 7 sets notice to affected Data Principals without delay and Board notification, with detailed information within 72 hours subject to its terms; Rule 7 is in the eighteen-month tranche | Maintain an incident workflow capable of the stated timings; counsel confirms trigger, contents, staged disclosure and operative date | Primary text checked; commencement/applicability needs counsel [103] |
| Same, retention and logs | Personal data and security logs | Rule 6 includes specified safeguards and at least one-year retention for relevant security logs; Rule 8 and Schedule III set purpose/class-specific erasure requirements. Do not generalize a three-year inactivity rule or one universal retention term to all data | Keep the existing retention-class register; map each data class and processing purpose to the exact Schedule III entry and other applicable law | Primary text checked; class mapping needs counsel [103] |
| Same, consent managers | A registered Consent Manager is used | Rule 4 concerns Consent Managers and is in the one-year commencement tranche; the precise duties apply to the relevant registered entity and relationship | Keep consent records portable and auditable; decide integration only if product and legal analysis requires it | Primary text checked; applicability needs counsel [103] |
| IT Act and Intermediary Rules | TalentSphere hosts or otherwise intermediates user content, or offers resources enabling SGI | G.S.R. 120(E) is effective 20 February 2026. It introduces SGI definitions and intermediary due-diligence duties, with exclusions. Specific pre-publication user-declaration and verification provisions apply to significant social media intermediaries, not automatically every intermediary. Do not apply the 2-hour/3-hour clocks as a universal rule without checking the exact subclause | Classify TalentSphere and each relevant service; map labels, provenance, user declaration, notices, grievance and response clocks to the exact clause and content type | Primary text checked; classification needs counsel [104] |
| Same, synthetically generated information | An intermediary offers a computer resource enabling creation or dissemination of covered SGI | The amendment requires reasonable technical measures against unlawful SGI and prominent labels plus persistent metadata/provenance, to the extent technically feasible, for covered SGI; routine/good-faith and other specified exclusions apply | Define product controls by content type and actual intermediary role; do not equate all AI-assisted content with SGI | Primary text checked; scope needs counsel [104] |
| CERT-In directions 2022 | A listed cyber incident occurs | Report within 6 hours; logs for 180 days in India | Section 10; log copy in India | H on numbers, L on storage abroad [19][20] |
| Consumer Protection, E-Commerce Rules 2020 and 2026 change | TalentSphere or a relevant component meets the definition of an e-commerce entity or marketplace e-commerce entity | G.S.R. 789(E) is effective 1 January 2027. It adds requirements including sponsored-listing disclosures, non-misleading search ranking, prior-price display for discounts and an annual dark-pattern self-audit/certificate; certain provisions are marketplace-specific | Counsel classifies the business and maps each duty to the relevant product journey, listing, seller, checkout, data-use and grievance process | Primary text checked; entity/marketplace classification needs counsel [105][106][107] |
| RBI rules for payment aggregators | Money is collected for others | Authorization, separate account, checks of sellers; an aggregator may not run a marketplace | Licensed partner holds and splits; no pooled money | M [24][25][26] |
| RBI e-mandate framework 2026 | Plans renew by themselves | Notice at least 24 hours before a debit; no extra factor up to INR 15,000; right to stop one debit or all | Renewal notice, one-step cancel, path for larger amounts | M [30][31] |
| GST, tax collected and deducted | Sales by the platform and through it | 0.5% collection by the operator on net supplies; 0.1% deduction under the Income-tax Act 2025 reported | Rule table, tax details before payout | H on collection, M on deduction [32][33][36][37][38] |
| Company and tax records | Always for a company | Books 8 years; GST records 72 months | RT-FIN, kept from erasure with fewer fields | H [39][40][41] |
| Labour codes, gig and platform work | Freelance and mentoring services | Contribution by "aggregators"; whether we are one is open | Totals and days can be exported; decision before R5 | M, application open [42][43][44] |
| Apprentices Act 1961 | Apprenticeships are listed or managed | Registration, contract, minimum age 14 | Own listing type with required fields; our age limits are stricter | M [45][46] |
| Emigration Act 1983 | Work abroad is offered to people in India | Recruiting agents need registration; fees limited | Posts for work abroad blocked until counsel answers | M, application to job boards open [47][48][49] |
| UGC and AICTE rules | Degrees, credit, student internships | No franchise of degrees; warnings against such offers | The institution offers and awards; no degree claims by sellers; no fee for internships | M, internship terms L [50][51][52] |
| Rights of Persons with Disabilities Act 2016 and draft rules 2026 | Digital services to the public | Standard IS 17802; draft would make it a floor for all; not final | WCAG 2.2 AA, conformance report from R1 | M [53][54][55][56] |
| State limits on social media for under-16s | Minors use social features | Announcements in some states, status unknown | Social features switchable by age and state | L [57][58][59] |

### 11.2 Other countries

These matter only when the platform offers its service there or watches behaviour there. No such country opens before R5 (OD-24), but people abroad may sign up earlier. Counsel decides whether to refuse them.

| Law or rule | May apply when | Reported content and status | Design response | Confidence, sources |
| --- | --- | --- | --- | --- |
| EU GDPR | Service offered to people in the EU, or their behaviour is watched | Lawful ground, impact assessment, rights, transfers, limits on decisions made only by machines; changes proposed, not adopted | No decision by machine; impact assessments; records of processing | H, from background knowledge; proposal M [60][61] |
| EU AI Act | AI for hiring or education in the EU | Both are named as high risk; that part reported moved to 2027-12-02; transparency duties since 2026-08-02; ban on emotion recognition at work and in education | Fit is advice with reasons; logs; human oversight; no emotion analysis anywhere; country check before opening | M [62][63][64][65][66] |
| EU Digital Services Act | Platform with users in the EU | Notice and action, reasons for decisions, no profiling ads to minors, details of traders; relief for small firms | Section 8.13; seller details shown | M [67][68] |
| European Accessibility Act | Online sales to consumers in the EU | In force since 2025-06-28; relief for very small firms | WCAG 2.2 AA, statement | M [69][70] |
| UK GDPR and Data (Use and Access) Act 2025 | Service offered in the UK | New safeguards for automated decisions; complaints must be possible electronically, receipt within 30 days | Way to object and human review; complaint form | M [71][72] |
| UK Online Safety Act | User content is open to UK users | Duties on illegal content and children; possible limits for under-16s | Age rules by country; check before opening | M [73][74][75] |
| US COPPA | Children under 13 | Stronger parental consent, written security and retention programme | Under 13 refused everywhere | M [76][77] |
| US FERPA | US schools share student records | Use only for the school's purpose | Institution contract; no second use of student records | M [78][79] |
| New York City Local Law 144 | Tools that help decide on candidates or jobs there | Yearly independent bias audit, notice | Group figures that can be exported; not offered there before a decision | M [80][81] |
| Colorado SB 26-189 | Consequential decisions about people there | Notice, explanation, human review, records for 3 years; from 2027-01-01 | Decision record with reasons; retention by country pack | M [82][83] |
| Illinois HB 3773 | Hiring with AI there | No discriminatory effect, no use of postal code as a stand-in, notice | GEN-B22 | M [84] |
| California rules on automated decisions | Thresholds of the state law are met | Notice, opt-out, access; from 2027-01-01 | Way to object; notice texts by country | M [87][88] |

### 11.3 Standards that shape the design

| Standard | Use | Sources |
| --- | --- | --- |
| OWASP ASVS 5.0 | Verification list, level 2 and 3 as in section 1 | [98] |
| PCI DSS 4.0.1 | Smallest scope, through hosted payment pages | [99][100][101] |
| NIST SP 800-63B-4 | Guidance for passkeys: synced ones reported as suited to the middle level, not the highest. Staff therefore use hardware-bound ones | [96][97] |
| WCAG 2.2 AA | Accessibility | [89] |
| Open Badges 3.0 and W3C Verifiable Credentials 2.0 | Portable, signed credentials in R4 | [90][91][92] |

### 11.4 Sources

Accessed 2026-12-25 as search results only, except [102]–[108], which were checked on 2026-12-26. The numbers are those of the research notes, so there are gaps.

| No. | Address |
| --- | --- |
| 1 | <https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf> |
| 2 | <https://www.corpusjurislegal.com/resources/legal-updates/dpdp-rules-notification-2026> |
| 3 | <https://www.mondaq.com/india/privacy-protection/1715184/meity-notifies-dpdp-rules-enforcement-timelines-and-formation-of-the-board> |
| 4 | <https://www.business-standard.com/technology/tech-news/meity-may-cut-compliance-timeline-for-key-dpdp-rules-to-12-months-126012201293_1.html> |
| 5 | <https://www.minebrat.com/insights/business-transformation/dpdp-act-compliance-guide/> |
| 6 | <https://www.taxmann.com/post/blog/childrens-data-verifiable-parental-consent-dpdp> |
| 7 | <https://elplaw.in/wp-content/uploads/2025/12/Processing-of-childrens-personal-data-under-the-DPDP-Act-what-does-it-means-for-businesses.pdf> |
| 8 | <https://kavachprivacy.in/rules> |
| 9 | <https://www.digio.in/blog/the-dpdp-rules-2025-explained-rule-by-rule/> |
| 10 | <https://dpdprules.org/rules/fourth-schedule> |
| 11 | <https://devmixa.com/news/dpdp-consent-manager-rules-what-indian-businesses-should-prepare/> |
| 12 | <https://saralprivacy.com/learn/dpdp-rules-2025-plain-english-guide> |
| 14 | <https://www.livelaw.in/top-stories/centre-notifies-it-rules-amendment-to-regulate-ai-generated-and-synthetic-content-522623> |
| 15 | <https://www.medianama.com/2026/02/223-meity-amendments-it-rules-synthetic-media-deepfakes/> |
| 16 | <https://khaitanco.com/sites/default/files/2026-02/ERGO%20-%20IT%20Rules%20Amendment%20-%2016%20February%202026.pdf> |
| 17 | <https://www.mondaq.com/india/social-media/1747176/meity-notifies-the-it-amendment-rules-2026> |
| 18 | <https://veritect.ai/digital-data-ai-law/it-rules-synthetic-media-amendment-feb-2026> |
| 19 | <https://khaitanco.com/sites/default/files/2022-04/Ergo_30042022.pdf> |
| 20 | <https://www.linklaters.com/en/insights/blogs/digilinks/2022/may/india-new-and-onerous-cyber-security-framework-and-breach-reporting-obligations> |
| 21 | <https://www.pib.gov.in/PressReleasePage.aspx?PRID=2308759> |
| 22 | <https://chambers.com/articles/india-s-new-e-commerce-rules-what-the-consumer-protection-e-commerce-amendment-rules-2026> |
| 23 | <https://law.asia/india-e-commerce-rules-2026/> |
| 24 | <https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12896> |
| 25 | <https://www.mondaq.com/india/financial-services/1726232/rbi-master-directions-2025-compliance-and-operational-challenges-for-payment-aggregators> |
| 26 | <https://aytech.in/blog/escrow-payments-marketplace-apps/> |
| 30 | <https://www.taxmann.com/post/blog/rbi-e-mandate-framework-for-recurring-payments> |
| 31 | <https://www.indialaw.in/blog/banking-and-finance/rbi-e-mandate-framework-2026/> |
| 32 | <https://gstcouncil.gov.in/sites/default/files/2024-09/central-tax-15-2024-11072024.pdf> |
| 33 | <https://www.mondaq.com/india/sales-taxes-vat-gst/1516974/reduction-in-rate-of-gst-collected-by-the-e-commerce-operators> |
| 36 | <https://audcrix.com/income-tax-act-2025/section-194o> |
| 37 | <https://blog.saginfotech.com/tds-on-e-commerce-transactions> |
| 38 | <https://getapril.in/blog/194o-new-section-393> |
| 39 | <https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter8/section36_v1.00.html> |
| 40 | <https://www.incometaxindia.gov.in/w/section-128-81> |
| 41 | <https://www.mondaq.com/india/corporate-and-company-law/1326204/maintenance-of-records-an-analysis-of-various-laws> |
| 42 | <https://www.labour.gov.in/static/uploads/2026/02/83978455025732b99b0165def80ab171.pdf> |
| 43 | <https://blog.ipleaders.in/labour-codes-2026-implementation-complete-guide-to-what-is-in-force-what-changed-and-what-to-do-now/> |
| 44 | <https://getsleet.cloud/blog/gig-platform-workers-aggregator-registration-contribution> |
| 45 | <https://www.msde.gov.in/static/uploads/2024/04/Guidelines-for-NAPS.pdf> |
| 46 | <https://skilltraining.tn.gov.in/ATS-PDFs/ATS_NAPS_KEY_POINTS.pdf> |
| 47 | <https://mea.gov.in/overseas-employment.htm> |
| 48 | <https://www.tribuneindia.com/news/business/fimca-applauds-meas-crackdown-on-illegal-recruitment-with-reinforced-directive-on-mandatory-registration> |
| 49 | <https://www.mea.gov.in/images/pdf/Overseas-Mobility-2025.pdf> |
| 50 | <https://news.careers360.com/ugc-warns-of-action-against-institutions-offer-online-programmes-in-ties-edtech-firms> |
| 51 | <https://www.tribuneindia.com/news/jobscareers/ugc-aicte-warn-against-franchise-arrangement-between-colleges-ed-tech-companies-362042/amp> |
| 52 | <https://www.aicte.co.in/aicte-internship-portal/> |
| 53 | <https://www.indialaw.in/blog/regulatory/rpwd-amendment-rules-2026/> |
| 54 | <https://halfaccessible.com/rpwd-act-disability-rights-india-supreme-court/> |
| 55 | <https://accessibility.build/compliance/india> |
| 56 | <https://www.panxworld.com/blogs/posts/supreme_court_rpwd_digital_accessibility_india_2026.html> |
| 57 | <https://techcrunch.com/2026/03/06/indias-karnataka-signals-intent-to-ban-social-media-for-under-16s> |
| 58 | <https://www.business-standard.com/india-news/karnataka-plans-social-media-ban-for-children-under-16-126030601231_1.html> |
| 59 | <https://www.thenewsminute.com/karnataka/karnataka-yet-to-finalise-social-media-platforms-to-be-banned-for-under-16> |
| 60 | <https://www.europarl.europa.eu/legislative-train/spotlight-JD26/file-digital-package> |
| 61 | <https://www.whitecase.com/sites/default/files/2026-12/EU%20Digital%20Omnibus.pdf> |
| 62 | <https://ai-act-service-desk.ec.europa.eu/en/ai-act/annex-3> |
| 63 | <https://artificialintelligenceact.eu/annex/3/> |
| 64 | <https://fontvera.eu/intelligence/ai-act-omnibus-delay-failed> |
| 65 | <https://usercentrics.com/knowledge-hub/eu-ai-act-high-risk-delay-article-50-transparency-consent/> |
| 66 | <https://knowledge.dlapiper.com/dlapiperknowledge/globalemploymentlatestdevelopments/2026/The-Digital-AI-Omnibus-Proposed-deferral-of-high-risk-AI-obligations-under-the-AI-Act> |
| 67 | <https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-protection-minors> |
| 68 | <https://www.taylorwessing.com/en/insights-and-events/insights/2025/10/beyond-the-tech-giants> |
| 69 | <https://www.levelaccess.com/topics/laws-and-standards/european-union/european-accessibility-act> |
| 70 | <https://www.taylorwessing.com/en/interface/2025/accessibility/key-eu-accessibility-act-exemptions-and-the-challenges-they-pose> |
| 71 | <https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2026/06/one-year-on-marking-the-12-month-commencement-of-the-data-use-and-access-act/> |
| 72 | <https://bratby.law/data-use-and-access-act-2025-commencement/> |
| 73 | <https://www.ofcom.org.uk/online-safety/protecting-children/use-of-age-assurance-report-2026> |
| 74 | <https://www.ofcom.org.uk/online-safety/protecting-children/how-age-checks-at-age-16-can-work-to-underpin-uks-social-media-ban?language=en> |
| 75 | <https://www.gov.uk/government/publications/updates-to-the-illegal-content-and-protection-of-children-codes-of-practice/draft-amendments-no-2-to-the-protection-of-children-code-of-practice-for-user-to-user-services> |
| 76 | <https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule> |
| 77 | <https://www.davispolk.com/insights/client-update/ftc-prioritizes-coppa-enforcement-new-compliance-obligations-take-effect> |
| 78 | <https://studentprivacy.ed.gov/faq/who-school-official-under-ferpa> |
| 79 | <https://studentprivacy.ed.gov/resources/responsibilities-third-party-service-providers-under-ferpa> |
| 80 | <https://www.osc.ny.gov/state-agencies/audits/2025/12/02/enforcement-local-law-144-automated-employment-decision-tools> |
| 81 | <https://www.dlapiper.com/en/insights/publications/2026/01/critical-audit-of-nyc-ai-hiring-law-signals-increased-risk-for-employers> |
| 82 | <https://www.dwt.com/blogs/privacy--security-law-blog/2026/05/colorado-ai-act-repeal-new-transparency-law> |
| 83 | <https://www.finnegan.com/en/insights/articles/colorado-replaces-landmark-ai-act-an-overview-of-the-new-sb-26-189-framework.html> |
| 84 | <https://secureprivacy.ai/blog/illinois-ai-law-2026-guide> |
| 87 | <https://www.wiley.law/alert-California-Finalizes-Pivotal-CCPA-Regulations-on-AI-Cyber-Audits-and-Risk-Governance> |
| 88 | <https://www.legal500.com/intelligence/united-states/privacy/reminder-california-admt-rules-effective-january-1> |
| 89 | <https://www.w3.org/WAI/news/2025-10-21/wcag22-iso> |
| 90 | <https://www.1edtech.org/1edtech-article/new-open-badges-30-standard-provides-enhanced-security-and-mobility/411060> |
| 91 | <https://www.imsglobal.org/node/217986> |
| 92 | <https://www.w3.org/press-releases/2025/> |
| 96 | <https://pages.nist.gov/800-63-4/sp800-63b/syncable> |
| 97 | <https://mojoauth.com/blog/nist-800-63-4-synced-passkeys-aal2> |
| 98 | <https://www.smartsuite.com/frameworks/owasp-asvs-application-security-verification-standard> |
| 99 | <https://www.pcisecuritystandards.org/faqs/1588/> |
| 100 | <https://blog.pcisecuritystandards.org/faq-clarifies-new-saq-a-eligibility-criteria-for-e-commerce-merchants> |
| 101 | <https://www.akamai.com/blog/security/pci-dss-v4-0-1-changes-qualify-saq-a> |
| 102 | <https://egazette.gov.in/WriteReadData/2025/267647.pdf> |
| 103 | <https://egazette.gov.in/WriteReadData/2025/267650.pdf> |
| 104 | <https://www.meity.gov.in/static/uploads/2026/02/f55fe52418b03f58b0669f6a8bc03b6d.pdf> |
| 105 | <https://egazette.gov.in/WriteReadData/2026/276125.pdf> |
| 106 | <https://ccpa.doca.gov.in/files/The%20Guidelines%20for%20Prevention%20and%20Regulation%20of%20Dark%20Patterns%2C%202023_1732707717.pdf> |
| 107 | <https://ccpa.doca.gov.in/guidelines> |
| 108 | <https://egazette.gov.in/WriteReadData/2025/268455.pdf> |

Source 52 is not confirmed to be an official site. Sources [102]–[108] are official Gazette, Ministry or CCPA primary-source locations checked on 2026-12-26; they do not replace counsel's jurisdiction- and role-specific applicability review.

## 12. Legal documents that the platform needs

Drafted by counsel in plain words, in English and Hindi, versioned as `TRS-E11 PolicyDocument`. A person accepts a changed term again only when the change matters to them, with notice of 30 days (config).

| Document | For whom | Needed from |
| --- | --- | --- |
| Terms of use | Every person | R0 test users, final for R1 |
| Privacy notice, with short notices at the point of use | Every person | R0, final for R1 |
| Cookie and device storage notice | Visitors, every person | R1 |
| Community and content rules, with appeal rules | Every person | R1 |
| Organization terms and data processing agreement | Employers, institutions | R1 |
| Recruiter rules: no fees, fair treatment, data use, retention | Hiring organizations | R1 |
| Candidate notice on computed fit and human decisions | Candidates | R1 |
| Grievance officer notice and complaint procedure | Everyone | R1 |
| Accessibility statement | Everyone | R1 |
| Security disclosure policy | Researchers | R1 |
| Copyright complaint and counter-notice procedure. Where a country gives protection only to a registered agent, that registration (in the United States, a DMCA designated agent with the Copyright Office, 17 U.S.C. §512(c); not verified, counsel decides whether it applies) | Rights holders, uploaders | R1 |
| Records of processing, impact assessments, breach register, supplier list | Internal; list public | R0, complete for R1 |
| Purchase, subscription, cancellation and refund terms | Buyers | R2 |
| Seller terms: instructors, mentors, creators | Sellers | R2; mentors R3 |
| Assessment rules, integrity notice and appeal rules | Test takers | R2 |
| Credential issuer agreement | Issuing organizations | R2 |
| AI notice and list of uses | Everyone | R2 |
| Identity check notice | People who are checked | R2 |
| Notice to an outside contact named to confirm a claim or supervise a placement: who named them, why, how long the address is kept, and how to refuse (pending counsel confirmation) | Named contacts | R1 |
| Notice and consent for minors and guardians | Minors, guardians | R3 |
| Safeguarding policy | Mentors, instructors, institutions | R3 |
| Institution agreement: roles for student data, end of contract | Institutions | R3 |
| Recording consent text | Participants of rooms | R3 for teaching and mentoring, earlier if interviews are recorded |
| Service levels, enterprise annex, security annex | Enterprises | R4 |
| Agency terms and three-party notice | Agencies, clients, candidates | R4 |
| Developer terms | Partners | R4 |
| Service contract terms and dispute rules | Freelancers, clients | R5 |
| Transparency report | Public | Yearly from R1; more often if law asks |

A qualified lawyer checks the legal texts and these points for each country before public launch, and the result is recorded in the launch list of [deployment and operations](../04-engineering/DEPLOYMENT_AND_OPERATIONS.md#17-launch-readiness): privacy notice, cookie consent, terms, refund and cancellation terms, business identity and contact details, supplier list, service commitments, security and marketing claims, support channels, licences, copyright complaints, and rules for minors. For each country the record names the reviewer, the date, the texts and versions seen and the outcome. Nothing in this blueprint states that the product complies with a law. Counsel sets the outline of the privacy notice and terms (required sections, liability, termination, disputes, acceptable use). The data processing agreement states subject, duration, data, purpose, further suppliers, security, breach notice, help with rights requests, audit, and return or deletion at the end.

## 13. Security conditions for each release

| Release | Must be shown before it opens |
| --- | --- |
| R0 | Generated access tests pass; row-level security proven; audit chain checked; restore and erasure rehearsed; no open critical or high weakness |
| R1 | Outside test of sign-in, access and files; breach exercise done; duty rota for urgent reports staffed; notices approved by counsel; staff access reviewed |
| R2 | Outside test of sandbox, payment flow and credential signing; key rotation rehearsed; AI evaluation passed; payment scope confirmed by the partner |
| R3 | Independent review of the protection of minors; safeguarding team trained; institution agreements approved |
| R4 | Outside test of tenant isolation, enterprise sign-in, user sync and partner API; level 3 review of staff access repeated |
| R5 | Outside test of held funds and disputes; country check for each new country |

A condition that is not met is decided by the owner in writing, with `staff_security` heard. Protection of minors, tenant isolation and payment truth cannot be waived.
