# Engineering standards

This file owns how software, data and these documents are changed. The structure of the system is in the [system architecture](../02-architecture/SYSTEM_ARCHITECTURE.md), verification in the [test strategy](TEST_STRATEGY.md), release and incidents in [deployment and operations](DEPLOYMENT_AND_OPERATIONS.md). These are target rules for a system that is yet to be built.

## 1. Principles

1. The simplest design that meets the requirement. A general solution needs three real uses.
2. Boundaries are enforced by tools, not by memory.
3. A change is small, reversible and complete: behaviour, tests, signals, text and documents together.
4. Failure is designed. Every call that can fail has a time limit and a decision about what follows.
5. The person's data is handled by the shortest path and the fewest hands.

## 2. Structure

One repository holds the application, the separately deployed parts, shared contracts and infrastructure definitions, so that a change across them is one review.

| Part | Holds | May depend on |
| --- | --- | --- |
| Domain module (one per domain code) | Rules, use cases, storage, handlers of that domain | Its own files, platform interfaces, published interfaces and contracts of other domains |
| Published interface of a domain | The functions, types and events that others may use | Nothing internal |
| Contracts | API and event schemas, generated clients | Nothing |
| Platform library | Outbox, access decision, errors, idempotency, logging, time, money | Nothing in a domain |
| Web application | Screens grouped by domain | Contracts, design system |
| Design system | Tokens and components | Nothing in a domain |
| Execution sandbox, media, workers, live rooms | Their own process | Contracts, platform library |

Inside a domain module:

| Layer | Holds | Rule |
| --- | --- | --- |
| Interface | HTTP and event handlers | Parses, authorizes, calls one use case, maps the result. No rules |
| Application | Use cases and transactions | One use case, one transaction, one place for the access decision |
| Domain | Entities, rules, state machines, calculations | Pure: no storage, clock or network. Time and IDs are passed in |
| Infrastructure | Storage and provider adapters | Replaceable; contains provider names and nothing else does |

Checks that fail the build: a domain imports another domain's internals; a query touches another domain's schema; domain code uses the clock, network or storage; a cycle between modules; the web application imports server code.

## 3. Code

- Strict static types. No untyped value passes a boundary: input is parsed into a type or refused.
- Names use the [glossary](../GLOSSARY.md). A term that is missing is added there first.
- Money, time, language and IDs use the platform types. Money is never a floating-point number. Durations carry their unit.
- State changes go through the entity's state machine. No code sets a status directly.
- A function that enforces a business rule names the rule's ID in a comment, so that the rule can be found from both sides.
- Errors are typed values with a code from the [API specification](../02-architecture/API_SPECIFICATION.md#6-errors). An unexpected error is reported once, with its trace, and gives the person a neutral message.
- Comments explain why. Code that is not used is removed.
- Formatting and lint rules are automatic and not discussed in review.

## 4. Calls, retries and work in the background

| Matter | Rule |
| --- | --- |
| Time limit | Every network, storage and lock wait has one. It is shorter than the caller's |
| Retry | Only when the operation is idempotent and the failure can pass. At most 3 attempts inside a request, with jitter |
| Circuit | An adapter stops calling a failing provider and uses the behaviour stated in the integration contract |
| Provider call | Never inside a database transaction |
| Job | Can run twice, can be stopped, reports progress, has a time limit and a dead-letter rule |
| Schedule | Says what happens when a run is missed or overlaps |
| Shutdown | Stops taking work, finishes or returns what it holds within 30 seconds |
| Client limits | Browser and apps give every request a time limit, retry only safe or keyed requests with growing, randomly spread waits, and honour `Retry-After` |
| Dead letters | A job or provider message that fails for good is kept and alerted; replay follows RC-1 of the [integration specification](../02-architecture/INTEGRATION_SPECIFICATION.md) |

## 5. Data changes

1. Describe the change in the data dictionary part first.
2. Expand: add what is new, optional and unused.
3. Deploy code that writes both and reads the old.
4. Backfill in small batches that can stop and continue.
5. Switch reads, watch, and only in a later release contract.

Applied migrations are never edited. Each migration states its lock, its expected duration on production-sized data, and how to go back. A new table states its owner, tenant rule, access policy, privacy class, retention and erasure rule before review. A second person who knows the data approves every migration.

## 6. API and event changes

- The schema changes first, and the implementation is checked against it.
- Additive only, inside a version. A removed or renamed field, a stricter rule, a new required input or a changed meaning is a breaking change and follows the [versioning rule](../02-architecture/API_SPECIFICATION.md#9-versioning).
- An event's consumers are asked before its meaning changes. The register in the [domain architecture](../02-architecture/DOMAIN_ARCHITECTURE.md#5-event-register) is updated in the same change.

## 7. Risk of a change

| Class | Examples | Needs |
| --- | --- | --- |
| Low | Text, style, internal cleanup with the same behaviour | One reviewer; automated checks |
| Normal | Behaviour inside one domain | One reviewer from the domain; tests for each criterion |
| High | Access, consent, money, evidence levels, hiring decisions, assessment scoring, minors, migrations, sandbox, encryption, public contracts | Two reviewers, one from security, finance or the owning specialism; a written failure analysis; a flag; a rehearsed way back |
| Critical | Production data by hand, key rotation, emergency access | The procedure in deployment and operations; two people present |

The class follows the effect, not the size.

## 8. Branches and review

- Short-lived branches from the main line, merged within 3 working days. Unfinished behaviour hides behind a flag with an owner and an end date.
- A change request says what a person can now do or what is prevented, links the feature and task IDs, shows the evidence, and names what was not tested.
- The author never approves. The reviewer checks, in this order: is it the right behaviour, can it harm someone, does it fail well, is it in the right place, can it be read.
- Review starts within one working day. A discussion that lasts more than two rounds moves to a conversation, and its result is written down.
- Automated tools, AI included, may write code and may comment. A person answers for each change and approves it.

## 9. Secure development

- Threats are reviewed when a feature of class High is designed, with the [security specification](../02-architecture/SECURITY_SPECIFICATION.md).
- Secrets live in the secret store, are given at run time and never appear in code, logs, tickets or test data.
- Input is checked at the edge, output is encoded for its place, queries have parameters, files are untrusted until scanned.
- Build steps are pinned, artefacts are signed, and a list of components is stored with each release.

## 10. Dependencies

A new dependency states: what it saves, its licence, who maintains it, its last releases, its size and transitive parts, its known faults, and how to remove it. Prefer the platform and existing parts. Versions are locked, updated weekly in small steps, and an unmaintained dependency gets a replacement plan within a quarter. Licences that require publishing the platform's source are not used in distributed code without counsel's approval.

## 11. Interface

- Use the design system. A new component goes through its governance.
- Text is in message files with a comment on context, never joined from parts. Plurals, gender and order follow the language.
- Each screen works by keyboard, with a screen reader, at 400% zoom, in both launch languages and on a small phone before review.
- Page weight has a budget, checked in the pipeline, that follows the [NFR](../01-product/NFR.md).
- Each screen handles every state in the [screen conventions](../03-experience/SCREEN_SPECIFICATIONS.md#3-states-every-screen-has).

## 12. Signals

A feature is not complete until its operation, business outcome and failures can be seen: logs with the request ID, metrics by outcome, traces across parts, an alert that asks for action, and a runbook. Personal data does not enter signals. The rules are in [observability and reliability](OBSERVABILITY_AND_RELIABILITY.md).

## 13. Decision records

A decision that is costly to change is written in the [system architecture](../02-architecture/SYSTEM_ARCHITECTURE.md) with an ID (`DEC-nn`): context, options with doing nothing, decision, consequences, and what would make us reconsider. When a decision changes, its text is replaced and the ID kept if the question is the same. The previous text is in Git.

A new record uses these parts:

```markdown
### DEC-nn Title

- Status: proposed, accepted or replaced; date; who decides
- Context and problem:
- Constraints:
- Options, including doing nothing:
- Decision:
- Consequences and risks:
- How we will check it:
- What would make us reconsider:
```

## 14. Documents

1. Each subject has one owner document, listed in the [SSOT](../../SSOT.md). Others link to it.
2. Documents are written by a person or an agent who understands the subject, not produced from code or templates. Tools may check IDs, links and format.
3. Documents describe the current blueprint. No archives, status reports, meeting notes or dated copies.
4. A change of behaviour changes its specification first or in the same change: feature, data, API, screen, backlog, traceability.
5. IDs are never reused or renumbered. New items take the next number. A removed item keeps its row, marked Dropped with a reason, only in the register that defines it.
6. No statement that something is built, tested or compliant. That evidence belongs to the build and release records.
7. A new document needs a subject, a reader and a lifetime that no existing document can serve, and a row in the SSOT.
8. Plain words, short sentences, exact values. Assumptions are marked.

Checked automatically: every ID that is used is defined once; links and headings exist; every feature has a specification, screens or a stated reason for none, data, operations, criteria, tests, tasks and a traceability row.

## 15. Ready and done

| Ready to start | Done |
| --- | --- |
| The feature's specification has no open question that changes behaviour | Every criterion has a passing test on the merged build |
| Dependencies are available or their contract is fixed | Access, consent, retention and erasure behave as specified |
| Data, API and screen parts agree | Failure and repeat cases are tested |
| The risk class is set and reviewers are known | Works by keyboard and screen reader, in both launch languages |
| The task is at most 5 days | Signals, alert and runbook exist |
| It is known how success will be measured | Text, help and support notes are ready |
| | Documents are updated; the flag has an owner and an end date |

## 16. Deviations

A team may deviate for a stated reason, with an end date and an owner, recorded beside the code and approved by the architecture lead. Rules about isolation, money, minors, secrets and access have no deviations.
