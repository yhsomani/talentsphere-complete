# Data dictionary

This file owns the conventions of the logical data model and the index of its parts. Each part describes the entities of its domains. The model is a target design. Physical choices (partitioning, storage, replicas) are in the [data architecture](DATA_ARCHITECTURE.md); the one list of entity names and owners is in the [domain architecture](DOMAIN_ARCHITECTURE.md#4-entity-ownership-register).

## 1. Parts

| Part | Domains |
| --- | --- |
| [identity-profile](../features/identity-profile/DATA.md) | IDN, PRO |
| [skills-assessment-credentials](../features/skills-assessment-credentials/DATA.md) | SKL, ASM, CRD |
| [learning](../features/learning/DATA.md) | LRN |
| [social-community-events](../features/social-community-events/DATA.md) | SOC, MSG, COM, EVT |
| [jobs-recruitment](../features/jobs-recruitment/DATA.md) | JOB, REC |
| [campus-freelance-ventures](../features/campus-freelance-ventures/DATA.md) | CAM, FRL, VEN |
| [portfolio-career-mentorship](../features/portfolio-career-mentorship/DATA.md) | PRJ, CAR, MNT |
| [organizations-commerce](../features/organizations-commerce/DATA.md) | ORG, PAY |
| [trust-platform](../features/trust-platform/DATA.md) | TRS, PLT |

## 2. What every entity has

Unless its entry says otherwise, every entity has these attributes and rules. Entries list only what is particular to them.

| Attribute | Type | Rule |
| --- | --- | --- |
| `id` | uuid (version 7) | Primary key, created by the application |
| `created_at` | timestamptz | Required, set once |
| `updated_at` | timestamptz | Required, set on every change |
| `version` | integer | Starts at 1 and rises with each change; used for `ETag` |
| `created_by` | uuid → Account | Empty for system work |
| `org_id` | uuid → Organization | Required on every record that belongs to an organization, and part of every unique rule and index on it |

- Index on every foreign key, and on `(org_id, …)` first for organization records.
- Foreign keys are enforced inside a domain. A reference to another domain is an ID marked **ref** and is checked by the owning domain's interface.
- Status columns hold only the values listed. A change outside the listed transitions is refused.
- Text is Unicode NFC, trimmed. Lengths count characters. Rich text is stored in a restricted document format, never as raw HTML.
- Deleting is a state change first (`deleted_at`), then physical removal by the retention job.

## 3. Type names

| Name | Meaning |
| --- | --- |
| `uuid`, `text(n)`, `int`, `bigint`, `decimal(p,s)`, `bool`, `date`, `timestamptz`, `json` | Usual meaning; `text(n)` has a maximum length |
| `enum(a,b)` | Closed list, stored as text with a check |
| `money` | Two columns: `*_minor` bigint and `*_currency` char(3) |
| `lang`, `country`, `tz` | BCP 47 tag, ISO 3166-1 alpha-2, IANA name |
| `richtext` | Restricted document format, with length counted on visible characters |
| `ref(X)` | ID of entity X in another domain |
| `fk(X)` | Enforced foreign key to entity X in the same domain |
| `x[]` | List; kept in a child table when it is searched or has rules of its own |

`?` after an attribute name means optional. Everything else is required.

## 4. Privacy classes

| Class | Meaning | Handling |
| --- | --- | --- |
| P0 Public | Published by choice | May be cached publicly |
| P1 Internal | Operational, not personal | Staff and system use |
| P2 Personal | Identifies or describes a person | Purpose, access check, erasure and export apply |
| P3 Sensitive | Harm if exposed: pay, scores, application decisions, reports, location, minors' data | P2 plus field-level access, no analytics copy, access to staff is logged |
| P4 Restricted | Secrets, payout details, health or disability adjustments | P3 plus separate encryption key, no display after entry, step-up for access |

An entity's class is the highest class of its attributes. An attribute with another class is marked.

Where an audience value here, in an API or in INT-03 differs from [access control](ACCESS_CONTROL.md), the access control set applies.

## 5. Retention classes

Periods are assumptions until counsel confirms them ([open decisions](../05-project-management/RISKS_AND_OPEN_DECISIONS.md)). They are configuration, not code.

| Class | Rule |
| --- | --- |
| RT-ACC | Kept while the account exists. Removed within 30 days after deletion is confirmed. An account unused for the VAL-007 period is closed through the same path |
| RT-HIRE | Kept 24 months after the application closes, then anonymized. Removed earlier when the person asks and no legal duty prevents it |
| RT-EDU | Institution records follow the institution's contract. Default 7 years after leaving, then removed or returned |
| RT-FIN | Kept 8 years after the financial year, with personal fields reduced to what tax law needs |
| RT-CRED | A credential and its status history are kept while the issuer supports verification. The holder can hide it; erasure leaves a status record without personal data |
| RT-AUD | Audit entries, 24 months; financial and staff access entries, 8 years |
| RT-LOG | Security and system logs, kept 12 months, deleted within 13 months |
| RT-EPH | Drafts, imports, code runs, temporary files, 30 days unless stated |
| RT-TRS | Reports and cases, 24 months after closing; serious harm cases as law requires |
| RT-HOLD | A legal hold suspends every rule above for the named records |

## 6. Deletion rules

| Code | On account erasure |
| --- | --- |
| DEL-ERASE | Row removed |
| DEL-ANON | Kept without personal data; author shown as "Former member" |
| DEL-KEEP | Kept for a stated legal reason, access restricted, removed when the reason ends |
| DEL-OWNER | Belongs to an organization; the organization decides, within its contract and the law |

## 7. Core model

```mermaid
erDiagram
  ACCOUNT ||--|| PROFILE : has
  ACCOUNT ||--o{ MEMBERSHIP : holds
  ORGANIZATION ||--o{ MEMBERSHIP : has
  ORGANIZATION ||--o{ ORG_UNIT : contains
  PROFILE ||--o{ EXPERIENCE_ENTRY : lists
  ACCOUNT ||--o{ PERSON_SKILL : claims
  SKILL ||--o{ PERSON_SKILL : names
  PERSON_SKILL ||--o{ EVIDENCE : "is backed by"
  CREDENTIAL ||--o{ EVIDENCE : supports
  ATTEMPT ||--o{ EVIDENCE : supports
  CONTRIBUTION ||--o{ EVIDENCE : supports
  COURSE ||--o{ ENROLMENT : has
  ACCOUNT ||--o{ ENROLMENT : takes
  ENROLMENT ||--o| CREDENTIAL : "can earn"
  ORGANIZATION ||--o{ JOB_POSTING : publishes
  JOB_POSTING ||--o{ APPLICATION : receives
  ACCOUNT ||--o{ APPLICATION : submits
  APPLICATION ||--|| APPLICATION_SNAPSHOT : freezes
  APPLICATION ||--o| CANDIDATE_RECORD : "is worked as"
  CANDIDATE_RECORD ||--o{ INTERVIEW : has
  CANDIDATE_RECORD ||--o{ OFFER : receives
  ACCOUNT ||--o{ CAREER_GOAL : sets
  CAREER_GOAL ||--o{ PLAN_ITEM : needs
  ORDER ||--|{ ORDER_LINE : has
  ORDER_LINE ||--o{ ENTITLEMENT : grants
  ORDER ||--o{ LEDGER_ENTRY : posts
```

## 8. Lifecycle of personal data

```mermaid
stateDiagram-v2
  [*] --> Collected: purpose and notice shown
  Collected --> Used: access and consent checked
  Used --> Used
  Used --> Restricted: consent withdrawn, dispute or sanction
  Restricted --> Used: restored
  Used --> Expired: retention ends
  Restricted --> Expired
  Used --> ErasureRequested: person asks
  ErasureRequested --> Held: legal hold or duty
  Held --> Erased: duty ends
  ErasureRequested --> Erased: every domain confirms
  Expired --> Erased
  Expired --> Anonymized
  Erased --> [*]
  Anonymized --> [*]
```
