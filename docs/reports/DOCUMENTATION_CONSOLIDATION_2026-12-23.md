# Consolidation of the documents, 22 and 23 December 2026

> **Status.** Dated report. It says what was done, who checked it and what is left. It is not a specification. The rules that came out of it are in [GOVERNANCE §9](../governance/GOVERNANCE.md#9-decisions-about-documentation).

On 2026-12-22 the owner asked for the documents to be reduced to the smallest set that keeps all important knowledge, and gave a coordinating agent the authority to decide. Legal text, spending, credentials and facts about the real world stayed with the owner. All numbers below were measured in Git: "before" is `f53c57dc`, "after" is the commit that adds this report.

## 1. Result

| Measure | Before | After |
| --- | ---: | ---: |
| Tracked Markdown files | 241 | 115 |
| Words in them | 3,532,310 | about 1,537,000 |
| The same, without `docs/archive/target-blueprint` | 2,258,500 | about 263,000 |
| Current documents in `docs/` | 30 files, 206,648 words | 22 files, about 130,400 words |
| `SSOT.md` | 62,001 words | 25,611 words |
| Product roadmaps | 8 | 1 (PRD §8) |
| Release features with acceptance criteria | 8 of 21 had a contract | 21 of 21, 108 criteria |

One folder of 40 files, `docs/archive/target-blueprint`, holds 83% of the words that are left. The owner chose on 2026-12-15 to keep it. It was not touched, except that links to removed files became plain paths, and the owner has been asked again.

No application behaviour, database, workflow or dependency changed. The code changes are comments, a test that reads the API reference, a corrected erasure test, and the scripts that check the documents.

## 2. What happened to each file

| Group before | Files | Now |
| --- | ---: | --- |
| Agent instructions, skills, README, templates outside `docs/` | 37 | 35 kept, 4 of them corrected. `RETICLE.md` and `deploy/oracle/NEW_SUPABASE_PROJECT.md` merged |
| Current documents | 30 | 22 kept. 7 merged into them: APP_FLOW, STABILIZATION_WORK_PACKAGES, TRANSFORMATION_PLAN, DOCUMENT_AUTHORITY, DOCUMENT_REGISTRY, AUTONOMOUS_ENGINEERING_SYSTEM and TARGET_ARCHITECTURE. The route review moved to history |
| `docs/blueprint` (never approved) | 49 | Removed. Useful proposals are in the two registries |
| `docs/mindmap` (frozen map of old code) | 37 | Removed. What it alone held is in ARCHITECTURE |
| `docs/reports` | 24 | 7 kept, 17 removed after their open findings had gap rows. This report is the eighth |
| `docs/history` | 22 | 6 kept, 16 removed. CLOSED_WORK and the moved route review are new here, so 8 now |
| `docs/archive` | 42 | 42 kept |

That is 128 removed or merged, 1 moved and 2 added. [REMOVED_FILES §14](../archive/REMOVED_FILES.md#14-consolidation-of-2026-12-23) names every path, where its content went and how to read the old text.

**Rewritten or restructured:** ARCHITECTURE, API_CONTRACTS, DATABASE, UI_UX_DESIGN_SYSTEM, JOURNEY_REGISTRY, SECURITY, TESTING, OPERATIONS, PRD, FEATURE_REGISTRY, SSOT, GAP_REGISTER, IMPLEMENTATION_TRACKER, GOVERNANCE, IDENTIFIER_CROSSWALK, INDEX and HOSTED_SUPABASE.

## 3. What got better

- **One owner for each subject.** [INDEX](../INDEX.md#subjects-and-owners) lists them. SSOT holds intent, the PRD holds scope and the roadmap, the registries hold features, rules and journeys, and ARCHITECTURE and the engineering documents hold what is built.
- **Criteria that can be checked.** Each release feature has numbered criteria. Those known to fail say so and name the gap.
- **Access is written down.** Every one of the 297 API routes says who may call it, and a test compares the public ones with the code.
- **One launch list** with an owner for each item (OPERATIONS §8), in place of four partial ones.
- **Open work is visible.** The register shows only gaps with something left to do. Finished rows moved unchanged to CLOSED_WORK.

## 4. Who worked on it

Eight separate agents ran. The roles that the owner's brief names were combined, because sixteen agents would have read the same files.

| Agent | Work | Finished |
| --- | --- | --- |
| Product | Scope, features, criteria, plan for cutting SSOT | Yes |
| Experience | Journeys, screens, design, page text | Yes |
| Engineering | Architecture, API, database, route access | Yes |
| Quality | Security, tests, operations, traceability | Yes |
| Documentation | Inventory, links, duplicates, disposition of every file | Yes |
| Critic | Challenged ten provisional decisions | Yes |
| Accuracy check (wrote nothing) | 94 statements against the code | Yes |
| Loss check (wrote nothing) | Old text, IDs, links and contradictions | Yes |

All eight are models of the same family, so their agreement is weaker evidence than a review by people. The first four answered each other's questions in writing. The coordinating agent wrote the final text and settled the disagreements:

| Question | Positions | Decision and reason |
| --- | --- | --- |
| Archive or remove old files | Product, Experience and Quality: archive. Documentation and the critic: remove, with a commit to restore from | Remove. An archive keeps the volume that made the documents hard to use |
| Remove the October archive too | Documentation: ask the owner. First proposal: the owner decides by merging | Ask the owner in words. A general delegation should not undo a specific choice |
| Does erasure delete the skill freshness history | Register: no. Engineering: yes | Yes. A test run showed it, and the test and the register were corrected |
| Is company creation (F-56) accepted | Product: yes. Experience: the page promises what the server refuses | Not accepted for the screen (GAP-318) |
| What does the release promise about deletion | Quality: 14 days to cancel. Experience: the page deletes at once | What the page does: at once, after the password |
| Is there a limit for the size of page scripts | Experience: decide one. Engineering: record the size only | Record only, as the owner chose in GAP-278 |
| Does a rule number in an error message reach people | Critic: yes. Experience: no | No. The web app removes it, and a test covers that |

## 5. Checks

- **Accuracy.** 76 of 94 statements were right, 16 partly right and 2 wrong. The 18 were corrected, or marked as failing with a gap. No planned feature was described as built.
- **Loss.** No serious loss. All 256 rows of rules, and every gap, task, roadmap and conflict number, still have a row. Eight medium findings (for example two pointers whose target did not hold the text, and one rule about merging that two documents told differently) were corrected or recorded.
- **Scripts.** `docs_governance.py`, `documentation_integrity.py --strict-links` and `validate-agent-governance.mjs` report no error; the script tests pass.

**Not checked.** The text of the blueprint and the code map was read in part only: ten blueprint modules (ANL, BGV, BIL, ENT, EVT, GIG, INS, INT, MEN, REP) were compared by their headings. Most individual cells of the route access table were read by one agent and not a second time. Real email, the hosted database, Stripe and GitHub's own settings were not looked at.

## 6. Problems in the product that this work found

They are recorded, not fixed. The most serious:

| Gap | Problem |
| --- | --- |
| GAP-302 | A company member who also has a candidate account can hire themselves |
| GAP-303 | A member cannot be removed from a company, so access to applicants does not end |
| GAP-304 | Accounts deleted after a backup return when that backup is restored |
| GAP-313 | When the only owner of a company deletes their account, its jobs stay open |
| GAP-318 | Public pages promise steps that a person cannot take |
| GAP-320 | One admin can block an account alone, and the person cannot appeal |

GAP-302 to GAP-320 are all in the [register](../governance/GAP_REGISTER.md); T-107 to T-109 plan the work.

## 7. Waiting for the owner

1. Remove `docs/archive/target-blueprint`, or keep it?
2. Approve the fixes for GAP-302, GAP-303, GAP-304, GAP-313 and GAP-320. They touch access control or personal data.
3. Which database is used at launch: PostgreSQL on the Oracle host, or hosted Supabase?
4. May an agent ever merge (C-28), and may agents install and build freely (C-27)?
5. Questions for counsel: the [twelve in SECURITY §14](../quality/SECURITY.md#questions-for-counsel-t-002).
6. Confirm three changes made under the delegation: SSOT Amendment A now names the chosen stack; F-95 (career goal) is in `NEXT`; jobs need no approval before they are published.

The full lists are in the [gap register](../governance/GAP_REGISTER.md), the [launch list](../quality/OPERATIONS.md#launch-list) and SSOT §27.8.
