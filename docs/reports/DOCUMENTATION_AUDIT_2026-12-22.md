# Documentation audit, 2026-12-22

> **Status.** Dated snapshot of `main` at `58ab2c7d` plus the changes made in the same pull request. Live state belongs to the owning documents, which are listed in [SSOT, "Where each subject is defined"](../SSOT.md#where-each-subject-is-defined).
>
> **What this file holds.** What was checked and how, every contradiction found with its resolution, what was merged or removed, where code and documents still differ, and what is left for the owner. It was requested by the owner as a separate report.

## 1. Scope and method

The repository had 242 tracked Markdown files with about 274,000 lines. Every file was covered by the automated link, heading and structure checks in section 6. **Not every file was read.** From the session log:

| Depth | Files | Which |
| --- | ---: | --- |
| Read from start to end (very long table rows were sometimes cut off on screen) | 45 | README, the agent policy files, ARCHITECTURE, PRICING, DATABASE, SECURITY, TESTING, OPERATIONS, PRD, journeys, application flow, flow maps, route authorization, UI design, governance, the feature registry, the deploy runbooks, folder READMEs |
| Read in part, by section and by search | 19 | Among them the decisions, gap register, tracker, transformation plan, stabilization packet, business rules, API contracts and `SSOT.md` |
| Searched and link-checked only | 178 | Almost all of `blueprint/`, `mindmap/`, `reports/`, `history/` and `archive/`, plus the skills and their mirrors |

**The largest gap is `SSOT.md`.** Only about 3% of its 6,900 lines were read closely; the rest was searched for known stale claims. It describes intent, so an unread error there would be a wrong requirement and not a wrong status, but it has not been audited line by line.

**Update, later on 2026-12-22:** lines 1 to 3560 of `SSOT.md` (sections 1 to 12.12) have now been read, except that a few very long paragraphs in sections 10 to 12 were read only in part. All 248 business rules were compared one by one with the registry. The errors found were questions still marked open that ADR-018, ADR-019, ADR-024, ADR-028, ADR-032 or ADR-041 had already decided, one rule (BR-135) that still gave the old minimum of 5 reports, and three features that cite rule ids which do not exist. They were corrected, and §27.8 now lists which owner decisions are settled. One new contradiction is recorded as open in F-145 (demographics against protected attributes).

**Update, second reading, 2026-12-22:** lines 3560 to the end (sections 12.12 to 27, Appendices A to E, the research basis and the end state) and the few long paragraphs named above have now been read too, so the whole file has been read once. The main error was again questions marked open that later decisions had settled, now noted beside the text in §10, §12 to §15, §20, §22, §24 and Appendices D and E. Section 15.10.5 still gave fixed AI confidence thresholds that BR-065, BR-066 and ADR-029 reject; it is now marked superseded. The register rows and table lists that can be counted match the counts the file gives for them. The external research facts were not checked again. Not changed, because only the owner can amend SSOT intent: the Supabase stack rows (C-5).

Facts were taken from the source, in this order: route registrations and their durability and parked lists, migrations, domain code, web pages and the API calls they make, tests, workflows, then accepted decisions. Existing documents were treated as evidence to test, not as proof. No test suite was run for this audit, because no application code changed; the last full local run was at `dd1a8cb` ([TESTING](../quality/TESTING.md)).

## 2. Contradiction register

"Fixed" means the wrong text was corrected from evidence. "Owner" means the evidence cannot settle it, so both statements stay and the question is in the [conflict register](../governance/GOVERNANCE.md#documentation-conflicts-open-2026-10-21).

| ID | Documents | Contradiction | Evidence | Resolution | Status |
| --- | --- | --- | --- | --- | --- |
| DA-01 | FEATURE_REGISTRY, INDEX, FEATURE_STATUS_2026-10-21, mind map, system-model 01 | Five places gave feature status and disagreed: F-08 "broken", F-36 "no UI", F-26 "memory only", F-85 "CareerPaths UI exists" | `JobDetailPage.tsx`, `portfolio-store.ts`, `challenge-routes.ts`; no `CareerPaths` in the web app | One [current status](../registries/FEATURE_REGISTRY.md#implementation-status-2026-12-22) for all 173 features; the others are marked dated | Fixed |
| DA-02 | GAP_REGISTER rows and closure notes | 24 rows were labelled VERIFIED or PARTIALLY VERIFIED, which records evidence and not state; the summary told readers to treat them as unknown | Closure notes §2.11 to §2.14; code re-read per row | Each row has a state; summary recounted to 161 | Fixed |
| DA-03 | GAP_REGISTER §3 | The roadmap listed 54 items as work to do; 28 were finished | States of the gaps each item closes | Status column added | Fixed |
| DA-04 | IDEAL_STATE_GAP_ANALYSIS, TRANSFORMATION_PLAN | One called the plan "the owner's approved plan"; the plan calls itself proposed | Plan header and §16 | Wording corrected; approval of the whole plan is C-24 | Fixed |
| DA-05 | SSOT §23, GOVERNANCE, TRANSFORMATION_PLAN §15, GAP_REGISTER §3, stabilization packet, blueprint | Several roadmaps reuse "Phase 1" and "P1" for different things | The documents themselves | [INDEX says which one answers which question](../INDEX.md#which-roadmap-to-use) | Owner (C-24) |
| DA-06 | BUSINESS_RULE_REGISTRY BR-11, SSOT, code | Three different job lifecycles | `jobs.ts` (`JobStatus`) | Recorded | Owner (C-25) |
| DA-07 | ADR-028, BR-178, BR-180, privacy page | 10 people everywhere, or 3 for company pay; the page also promises noise that no code adds | `salary-intelligence.ts`; `PrivacyPage.tsx` | Recorded; C-8 no longer reads as fully resolved | Owner (C-26) |
| DA-08 | AGENTS, TESTING, ARCHITECTURE, OPERATIONS, GOVERNANCE | Whether agents may install and build | `AGENTS.md` "Commands and side effects" | Recorded and left as written, because the text limits agents | Owner (C-27) |
| DA-09 | SSOT §12.2, ARCHITECTURE, ADR-017, ADR-019, TPD-06 | SSOT still lists Supabase Auth, Queues, Storage and TanStack Query | Package manifests; ADR status lines | C-5 narrowed to what is still undecided | Owner (C-5) |
| DA-10 | ARCHITECTURE, FLOWMINDMAP, deploy README, ADR-039, RECOVERY, OPERATIONS | Whether `backup.sh` covers uploaded files | `deploy/oracle/backup.sh` | It does with local storage | Fixed (PR #409) |
| DA-11 | API_CONTRACTS, system-model 02, SECURITY | Bearer token or cookie for browsers | `session-cookie.ts` | Cookie | Fixed (PR #409) |
| DA-12 | OPERATIONS, SECURITY, API_CONTRACTS | Sign-up limit 10 or 20 | `server.ts` (`registerRateLimit`) | 20 | Fixed (PR #409) |
| DA-13 | DATABASE, SECURITY, ADR-045 | Erasure deletes the row or the object first | `eraseUserFiles` | Object first | Fixed (PR #409) |
| DA-14 | SECURITY (two sections) | Password reset without email delivery; Stripe names in the secret scan; refunds | `server.ts`, `check-client-secrets.mjs`, `billing-stripe.ts` | Later section corrected | Fixed (PR #409) |
| DA-15 | FLOWMINDMAP, OPERATIONS, ADR-042, ADR-044 | Erasure executor "planned", maintenance mode "display only" | `runDueErasures`, `SYSTEM_MAINTENANCE` | Both built | Fixed (PR #409) |
| DA-16 | system-model 02 and 06, ADR-032, PRICING | Organization role "not checked"; free AI quota 20 or 5; résumés in memory; no service worker | `org-roles.ts`, `billing.ts`, `durability.ts`, `main.tsx` | Corrected | Fixed (PR #409) |
| DA-17 | TESTING, offer-to-hire test | "No journey reaches its end state in a browser" | `tests/e2e/offer-to-hire.spec.ts` | J-02 does | Fixed (PR #409) |
| DA-18 | DATABASE, HOSTED_SUPABASE | Hosted database at 00038, 00054 or 00055 | HOSTED_SUPABASE status line | 00055, last recorded 2026-10-23 | Fixed (PR #409) |
| DA-19 | GOVERNANCE C-2, C-3, C-4, C-15 to C-17 | October counts (51 migrations, 111 tables, Resend) stood as current | Migrations; `apps/worker/src/email` | Marked superseded with today's figures | Fixed |
| DA-20 | System-model conflict record | CF-17, CF-18, CF-20, CF-24, CF-26 and CF-28 listed as open after being fixed | `admin.ts`, `background-jobs.ts`, `SettingsPage.tsx`, `Layout.tsx` | Statuses updated; CF-26 stays partly open | Fixed |
| DA-21 | UI_UX_DESIGN_SYSTEM, `tokens.ts` | "No z-index or focus tokens" | `packages/ui/src/tokens.ts` | They exist | Fixed |
| DA-22 | ADR-020, ADR-039 | "No screen uses uploads yet" | `ResumeFiles.tsx` | Update note added; the decision text is kept | Fixed |
| DA-23 | System-model 02, Settings page | "Settings offers email and summary toggles" | `SettingsPage.tsx` | It no longer does | Fixed |
| DA-24 | T-012, feature registry | "105 features with no code" counted features whose ID is not cited | The status section | 82 are not implemented | Fixed |
| DA-25 | GAP-280, `ci.yml` | A pull-request edit cancels CI | PR #408 | Partly fixed; the review-gate part is open | Fixed |
| DA-26 | GAP-290, GAP-271, BR-15, BR-154 | A 90-day re-apply wait and the appeal rule differ from the code | `applications.ts`, `moderation.ts` | Already recorded; now labelled open and waiting for the owner | Owner |
| DA-27 | TRANSFORMATION_PLAN §15.3, tracker, ADR-021, ADR-038, ADR-039 | The plan listed TS-01 as in progress, the ClamAV container as missing and TS-14 as undecided | `resume-store.ts`, `sw.js`, `deploy/oracle/compose.yaml`; ADR-021 accepted | Slice statuses corrected; older sections marked as dated | Fixed |

Older conflicts that stay open for the owner: C-9 (rule numbers past BR-248), C-13 (three ADR lists), C-17, C-18, C-20, C-21 and C-23.

## 3. Documentation structure

- **One map of owners.** `SSOT.md` now opens with a table naming the one owning document for each subject. `INDEX.md` stays the full list and reading order, and defers to SSOT on ownership.
- **Four kinds of document.** Living documents (product, engineering, quality, experience, registries, governance), an unratified proposal (`blueprint/`), dated records (`reports/`, `history/`, `archive/`, `system-model/`) and frozen snapshots (`mindmap/`, `architecture/`). The living documents that did not say what they were now have a status line.
- **Feature status has one home**, the feature registry. Roadmaps keep their own files because they answer different questions, and the index says which to use.

## 4. Merged, removed and kept

| Action | Files | Why |
| --- | --- | --- |
| Merged into [`DOCUMENTATION_REMEDIATION_2026-12-19.md`](DOCUMENTATION_REMEDIATION_2026-12-19.md) | `DOCUMENTATION_AUDIT_REPORT.md`, `FINAL_DOCUMENTATION_AUDIT.md`, `DOCUMENTATION_REMEDIATION_TRACKER.md`, `DOCUMENTATION_GAP_REGISTER.md`, `MARKDOWN_MIGRATION_REGISTER.md` (all from `docs/governance/`) | One audit described five times, with two extra registers competing with the live ones. Text kept; open rows mapped to their live owners |
| Kept: `mindmap/` and `architecture/` | Two frozen views of largely the same code | They overlap, but together they hold detail found nowhere else. Removing either is an owner decision |
| Kept: `archive/target-blueprint/` | 40 files | Owner decision D1 (2026-12-15) |
| Kept: `DOCUMENT_AUTHORITY.md`, `DOCUMENT_REGISTRY.md` | Unratified proposals | `scripts/documentation_integrity.py` reads both |
| Kept: SSOT §7 and the feature registry | The same 173 rows | Which one owns the list is conflict C-20 |

No file was renamed: tests, scripts and frozen pages read or cite the current names.

## 5. Code and documentation gap

Per feature: [status section of the registry](../registries/FEATURE_REGISTRY.md#implementation-status-2026-12-22). In short, of 173 features 8 are implemented but not fully verified, 77 partly implemented, 82 not implemented, 2 blocked and 4 deprecated or rejected. None is accepted against its full contract, and no whole feature is formally planned, because PRD §8 has no approved list.

- **Most partial features have no screen.** 44 are reachable only through the API, and 39 of those are parked, so a deployed user cannot reach them.
- **Everything built is documented.** All 297 routes are in API_CONTRACTS and all 118 tables in DATABASE.
- **The product says something the code does not do.** The privacy page's noise promise (DA-07) is the clearest case found where users, not only developers, read a wrong claim.

Roadmap: 28 of the 54 engineering items are done, 14 partly or mostly, 1 in progress, 11 open. The product plan's open slices are TS-11 (PDF, DOCX, LinkedIn and GitHub import), TS-12 (splitting `server.ts`, in progress) and TS-14 (running submitted code).

## 6. Validation

Results are for the final state of this change.

| Check | Result |
| --- | --- |
| `scripts/docs_governance.py`, `scripts/documentation_integrity.py`, `scripts/validate-agent-governance.mjs` | Pass |
| Unit tests of the two documentation validators | 30 of 30 pass |
| File links in every Markdown file | None broken. Six matches in `history/AGENT_TEAMWORK_*` are code fragments, not links |
| Heading links | 9 broken, all in one file of `archive/target-blueprint/`, kept by decision D1 |
| Mermaid blocks in changed files | 81 parse, 0 fail (Mermaid 11, syntax only) |
| Feature status list | Each of the 173 IDs appears exactly once |
| Gap states | Add up to 161, the number of gaps |
| `git diff --check` | One hit, the intended line break in the SSOT header |
| Application tests, typecheck and lint | Not run locally: no application code changed. CI runs them on the pull request |

## 7. Decisions and risks left

**For the owner**

1. Approve the feature and journey list for the first release (PRD §8, C-24). Until then nothing is formally planned.
2. Correct the privacy page's promise and settle the threshold for company pay (C-26). This one can mislead users.
3. Decide the job lifecycle (C-25), the re-apply wait (GAP-290) and the appeal rule (GAP-271).
4. Say whether the build-file restriction still applies to agents (C-27).
5. Update the SSOT stack to the ratified one (C-5), pick one ADR list (C-13) and one feature list owner (C-20).
6. Decide whether `architecture/` and `mindmap/` should both be kept.

**Risks**

- Status written by hand goes stale. The registry asks for a row to change in the same pull request as the code; nothing enforces it.
- The blueprint and the older reports may still hold wrong statements, because they were searched and not read in full (section 1). `SSOT.md` has been read once from start to end, and still holds many questions only the owner can answer.
- GitHub settings such as merge protection were not checked, so statements about them keep their dates.
