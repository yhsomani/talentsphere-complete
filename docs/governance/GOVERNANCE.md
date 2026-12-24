# TalentSphere documentation and change governance

The rules for documents, identifiers, status words and changes. [AGENTS.md](../../AGENTS.md) owns what an agent may do, risk classes R0–R4 and merging; [CODE_REVIEW_SPEC.md](../engineering/CODE_REVIEW_SPEC.md) owns how a change is reviewed.

## 1. Authority

Ask two questions of every statement:

1. **What exists?** The code decides, then the migrations and configuration, then a test or deployment run that names its commit, then [ARCHITECTURE.md](../ARCHITECTURE.md). A route in the code does not prove that a person can reach it from a screen. A passing test proves only what it asserts.
2. **What is intended?** [SSOT.md](../SSOT.md) decides, through the document that owns each subject. One document owns a subject; the others link to it. The owners are in [INDEX, "Subjects and owners"](../INDEX.md#subjects-and-owners).

Where the two answers differ, record the difference in the [gap register](GAP_REGISTER.md). Do not change either side silently.

### Authority classification

The class says how a text may be used. It does not create a second owner.

| Class | What it is | Limit |
| --- | --- | --- |
| `APPROVED_REQUIREMENT` | Approved requirements, business rules and acceptance criteria | Approval is explicit and covers only the scope it names |
| `AS_BUILT_EVIDENCE` | What the source, migrations, configuration or a measured environment show | Describes reality; does not change the intent |
| `DECISION_RECORD` | A decision with its reasons and status | Only an accepted decision authorizes its scope |
| `EXECUTION_STATE` | State and next step of a work item | Not product approval |
| `GAP_OR_RISK` | A known defect, uncertainty or risk | Does not authorize the fix |
| `PROPOSAL` | A design or recommendation that nobody approved | No authority to build it |
| `GENERATED` | Views written by the generators that were removed on 2026-12-21 | Frozen at the commit they name. No new document may be generated |
| `HISTORICAL` | Dated audits, reports and replaced decisions | Evidence of what happened. Check again before using it as current |

Do not read approval into a document's place, version, length or a green CI run.

## 2. No Duplication

A definition belongs in one place. Other documents link to it.

### Documentation creation minimisation

Update an existing document before you create one. A new file needs one of these: the user asks for a separate file, a tool needs a fixed path, or the subject has its own lasting purpose, reader and owner that no existing document can serve. Progress notes, work tracking and summaries are not reasons.

A new document is added to [INDEX.md](../INDEX.md) in the same change (`scripts/documentation_integrity.py` checks this). A link to a heading must name a heading that exists; the same script checks it, and its test fails in CI when a document has a broken link. Leave dates out of a heading that other files link to. Diagrams are Mermaid blocks inside the document they explain; there are no separate `.mmd` or `.svg` files.

### Manual semantic deduplication (required)

A person or agent who reads both passages decides whether they mean the same. A tool may find paths, headings, links and identical text; it may not decide that two passages are equal, choose the owner, rewrite or delete.

| Class | Meaning | What to do |
| --- | --- | --- |
| Exact duplicate | Same text, same meaning | Keep the owner's copy; link to it |
| Semantic duplicate | Other words, same rule | Merge into the owner; keep what is different for another reader |
| Partial overlap | Some shared, some unique | Merge only what is shared; keep every unique part |
| Contradiction | They disagree | Do not merge or choose. Record it in [open conflicts](GAP_REGISTER.md#4-open-conflicts) |
| Intentional repetition | A second reader or tool needs its own copy | Keep it and name the owner |

Steps:

1. Read both passages with their surrounding sections. Establish each document's subject, status and reader.
2. Compare actors, conditions, exceptions, failure behaviour, dates and evidence. Separate intent, fact and history.
3. Choose the class. If you cannot establish authority or evidence, it is a contradiction.
4. Merge into the document that owns the subject. An unapproved proposal, a generated view or an old report never replaces an approved source.
5. Before removing anything, find every link, heading anchor, identifier, test, script, skill and workflow that depends on it, and change them in the same change.
6. Read the result again: no requirement, exception, limit or evidence note is lost, and nothing gained authority it did not have.
7. Record the removal in [REMOVED_FILES.md](../archive/REMOVED_FILES.md) with the commit to restore from.

Limits: no similarity scores, embeddings or fuzzy matching decide anything. A file is not removed because it was mapped, summarized or looks redundant. Removal needs a decision by someone entitled to make it, a named replacement or a reason why none is needed, and the checks above.

### Documentation is authored by hand (no generators)

Owner rule, 2026-12-21. Someone who understands the subject writes every document. No script, template or CI job generates, rewrites or synchronizes one, in any language or location, and `reticle init` and `reticle heal` may not write managed blocks into a document.

Allowed: read-only checks (`scripts/docs_governance.py`, `scripts/documentation_integrity.py`, `scripts/validate-agent-governance.mjs`), search, parsers and test runs used for research; and editing tools used by an agent to apply text it has written, one deliberate change at a time.

To write or change a document: read the source first, find every affected document, describe what the code does and not what is planned, check each claim, cite code by file and symbol, and run the checks. Put an inconsistency in the gap register instead of smoothing it over. No placeholder text.

`scripts/documentation_integrity.py` fails when a script file is tracked under `docs/`.

### Code references (no line numbers)

Owner rule, 2026-12-21. Never cite a line number of a code file in a document: the next edit makes it wrong. Name the file and the symbol, route, setting or table, for example `apps/api/src/server.ts` (`buildApp`) or `POST /api/v1/settings/export`. A pull-request comment on an exact head may point at a line; a finding copied into a document may not. `scripts/documentation_integrity.py` reports line references as errors.

### Identifier ownership and citation

Each identifier family has one owner, listed in the [identifier crosswalk](IDENTIFIER_CROSSWALK.md). A number is never reused, renumbered, padded or merged. Outside SSOT, `GAP-nnn` means the gap register; the older SSOT series is `SSOT GAP-nnn`. Write `SSOT ADR-nnn` or `ARCHITECTURE ADR-nnn` for the two early decision series (001 to 013). Applied migrations cite some of these numbers, so they cannot change.

## 3. Change classes

C1 to C7 are older categories; SSOT §24.8.2 maps them to R0–R4. Use the R classes in [AGENTS.md](../../AGENTS.md). The class follows from the effect of the change, not from its label. Every SQL migration is R3; production and destructive work is R4. No class lets an agent approve or merge.

## 4. Traceability

For a release feature, a reader must be able to follow: feature ID, journey, rules and permissions, acceptance criteria, screens, API and data, source, test assertion, exact-run evidence. The feature and its criteria are in [FEATURE_REGISTRY](../registries/FEATURE_REGISTRY.md#first-release-acceptance-criteria-21-features), the journey in [JOURNEY_REGISTRY](../experience/JOURNEY_REGISTRY.md), the tests in [TESTING §5](../quality/TESTING.md). Mark a link that does not apply `NOT_APPLICABLE` with a reason. Never invent an ID to fill a blank.

- **Release scope is explicit.** Only the features and the journey in [PRD §8](../product/PRD.md#approved-first-release-2026-12-22) are committed. Priority, phase, implementation and tests do not put a feature in the release.
- **A journey is accepted** only under the [conditions in TESTING](../quality/TESTING.md#when-a-journey-is-accepted). A screen, an endpoint or a green route test is not acceptance.
- `PATH_LEVEL` evidence (a test runs through the code) is not proof of a criterion. The test must assert it.

## 5. Status

A feature has four separate states. One never implies another.

| State | Values | Where |
| --- | --- | --- |
| Requirement maturity | `PROPOSED`, `DRAFT`, `APPROVED`, `REJECTED`, `SUPERSEDED` | SSOT, PRD, FEATURE_REGISTRY |
| Implementation | `NOT_STARTED`, `IN_PROGRESS`, `PARTIAL`, `IMPLEMENTED`, `NOT_APPLICABLE` | FEATURE_REGISTRY, read from the source at a named commit |
| Verification | `UNTESTED`, `PARTIALLY_VERIFIED`, `VERIFIED`, `FAILED`, `BLOCKED` | TESTING and the exact run. `VERIFIED` needs a passing assertion for every criterion on that source |
| Release readiness | `BLOCKED`, `ELIGIBLE`, `RELEASED`, `WITHDRAWN` | The [launch list](../quality/OPERATIONS.md#launch-list). `RELEASED` needs a deployment record for a named environment |

Work items use the tracker's own words. Do not mix the two sets.

## 6. Documentation Sync

A change that alters behaviour updates its document in the same change. Name the commit and the run behind a measured claim; an old run is history, not proof for newer source.

| When this changes | Update with it |
| --- | --- |
| A gap is added | The row in GAP_REGISTER and its summary, the counts in `scripts/docs_governance.py` and its test, and the count and range lines in IDENTIFIER_CROSSWALK. The check fails otherwise |
| A gap is closed | Move the row unchanged to [CLOSED_WORK](../history/CLOSED_WORK.md) once nothing in it is left to do; the total does not change |
| A work item is added or finished | The tracker row, the summary, and the range in IDENTIFIER_CROSSWALK. A finished row moves to CLOSED_WORK; what is left over goes to the tracker's "Left over" table |
| A route, migration or another counted fact | The owning document, measured again and dated |
| A document is moved, merged or removed | Its links and dependents, INDEX, and a row in REMOVED_FILES |
| Two sources disagree | A row in [open conflicts](GAP_REGISTER.md#4-open-conflicts) |
| A claim has no source | Say that it is an inference or an open question |
| An agent instruction file or adapter | `.agents/` and its `.claude/` mirror together; AGENTS.md stays under 8 KB |

`.github/CODEOWNERS` asks the owner to review instruction files, workflows, migrations and the governance documents. It does not enforce that until the Main ruleset is active (GAP-263). No review calendar is set.

## 7. Historical Material

Old editions are evidence only and cannot override a current decision. [REMOVED_FILES.md](../archive/REMOVED_FILES.md) lists every removed path and how to read it from Git.

## 8. What agent automation can and cannot do

Moved here on 2026-12-23 from `AUTONOMOUS_ENGINEERING_SYSTEM.md`. The aim is one accountable agent that uses bounded specialist reviews and proves its work, not many agents. The procedure is the autonomous-engineering skill; it grants no authority.

On 2026-12-24 the owner decided that this procedure is a baseline and not a limit: its steps, specialists, audit subjects, tools and documents may be extended, reordered or retired when the product needs it. The owner's order of priority is product outcome, evidence and truth, user and business requirements, security and integrity, adaptive lifecycle, agent organization, tools and technology, documentation and governance. The skill holds the working rules. The decision removes no approval: R3 and R4, the release scope in PRD §8, the merge gates and the rules of §2 stand, and a proposal still does not authorize building it (§1).

- Nothing runs between sessions: there is no dispatcher, job queue or guaranteed wake-up. Assigning an issue or writing a mention does not start an agent.
- The review gate runs from the default branch after CI and checks the exact head and base. It blocks a merge only if the repository ruleset requires it, and the Main ruleset was off when last read (2026-12-20, GAP-263).
- `.claude/settings.json` limits one client. It is a second line of defence, not a sandbox.
- A committed adapter does not prove that a tool loaded it. Test each client.
- Secrets, rulesets, production access and merging stay with the owner.
- Judge the setup by results (escaped defects, repeated findings, time to a verified fix), not by activity. The only baseline is 50 findings in 41 pull requests, measured in December 2026.

## 9. Decisions about documentation

Decided on 2026-12-23 under the authority the owner gave the documentation work on 2026-12-22:

| Decision | Reason |
| --- | --- |
| Four governance files: this one, GAP_REGISTER, IMPLEMENTATION_TRACKER, IDENTIFIER_CROSSWALK. The unapproved DOCUMENT_AUTHORITY and DOCUMENT_REGISTRY are merged into this file and INDEX | They repeated the other files, and every owner in them read "unassigned" |
| Finished gaps, tasks and settled conflicts live in one history file | They hid the open work |
| PRD §8 is the only product roadmap | There were eight |
| FEATURE_REGISTRY owns feature identity, status and criteria; BUSINESS_RULE_REGISTRY owns rule text (closes C-9 and C-20) | SSOT held a second copy of both, with differences |
| The migrated schema (119 tables) and the 10 roles of `Role` in `packages/domain/src/core.ts` are what exists. The 50-table and 24-role models in SSOT are long-term ideas, not a plan (closes C-17 and C-21) | Nothing in the first release needs more |
| Outside SSOT a bare `GAP-nnn` is the register's (closes C-23) | It is how every document already cites them |
| Documents keep their paths; no numbered folders | Applied migrations and base-branch workflows name the paths |
| SSOT keeps only what it alone holds: intent, principles, limits, users and permissions, 46 feature contracts, workflows, AI and assessment rules, and open questions. Features, journeys, rules, early decisions and early gaps are read in their own documents. No number or count changed, so the register rule of SSOT §24.8.3 is kept | It held second copies that had drifted, and targets that later decisions replaced. It fell from 62,001 words to about 25,600 |
| SSOT now names the chosen stack: PostgreSQL, one job queue, sessions issued by the API (settles C-5) | ADR-017, ADR-019, ADR-035, ADR-049 and TPD-06 had already decided it |
| Jobs have the seven states of the code. No approval before publishing, no scheduled publishing and no moderation state in the first release (settles C-25 and CF-15) | With the default setting only a platform admin can create a company in a deployed system (ADR-041), so employers are known, and a published job can be reported. If `ORGANIZATION_CREATION=self_serve` is ever used, decide this again |
| The product blueprint of November 2026 (30 modules, about 1,144 features) is not approved and is removed. It answers its own question OD-PRD-31 with "no" | It conflicts with owner decisions (a 90-day wait before applying again, a 70% profile, a 7-day cancel window), and no code, test or workflow read it. What the first release or `NEXT` needs from it is kept as proposals in the registries |
| Removed files stay readable in Git, with the commit recorded; no archive copy. The owner approved removing `docs/archive/target-blueprint` too, on 2026-12-23 | Most of the documentation was old copies |

Still the owner's to decide:

- whether each document gets a named responsible person;
- which security standard and level to measure against (for example an ASVS level);
- whether an agent may ever merge (C-28); until then a person does;
- the open conflicts listed in the [gap register](GAP_REGISTER.md#4-open-conflicts).
