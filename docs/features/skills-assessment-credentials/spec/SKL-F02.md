# SKL-F02 Personal skill record

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | One list of the skills a person says they have, each with level, recency and proof status |
| Users | All individuals; viewers allowed by the profile's visibility |
| User story | SKL-F02.U1 As a graduate, I want to add skills quickly and see which have proof, so that I know what to strengthen.<br>SKL-F02.U2 As a recruiter, I want claims and proof shown apart, so that I can judge them |
| Preconditions | An account with a profile. The taxonomy has a published release |
| Trigger | The person opens "Skills", adds one during onboarding, confirms one from a résumé import, or evidence arrives for a skill not yet listed |
| Main flow | 1. The person searches and picks a skill.<br>2. They choose a level by reading four descriptors and, if they wish, years of use and last used year.<br>3. The skill is saved as "Claimed".<br>4. If evidence for that skill already exists, it is linked and the proof level appears.<br>5. The person orders skills and features up to 10 |
| Alternative flows | Evidence arrives first: the skill is offered as a suggestion ("Your exam supports SQL. Add it?") and is not added without consent. A term is not found: the person proposes it (SKL-F01). A résumé import gives a list to confirm |
| Result | The record is saved, the profile shows it according to its visibility, and SKL-V03 is sent |
| Rules | SKL-B05, SKL-B06, SKL-B07, SKL-B09, SKL-B16 |
| Input | Skill, claimed level, years of use, last used year, featured flag, order, visibility |
| Output | Skill list with claimed level, proof level, freshness and count of proof items |
| Permissions | The owner edits. Others read what PRO visibility allows |
| Validation | Level required. Years 0 to 60. Last used year from 1950 to the current year. No duplicate skill |
| Errors | "You already have this skill" with a link. "You can list 100 skills. Remove one to add another" |
| Edge cases | Removing a skill with evidence hides the evidence but keeps it in the ledger; adding the skill again links it back. A retired skill can stay but cannot be newly added. Two devices edit the order: the later save with a stale version gets the conflict choice |
| Depends on | SKL-F01, PRO-F02 |
| Integrations | INT-03, INT-15; SKL-V03, PRO-V03 |
| Screens / Data / API | SKL-S01, SKL-S02 / SKL-E04 / SKL-P06, SKL-P07, SKL-P08, SKL-P09, SKL-P14 |

| ID | The system must |
| --- | --- |
| SKL-F02.R1 | Let a person add, change, order, feature and remove skills, up to 100 skills and 10 featured (config) |
| SKL-F02.R2 | Show the descriptor of each level before the person chooses one |
| SKL-F02.R3 | Show the claimed level and the proof level as separate, worded facts wherever a skill appears |
| SKL-F02.R4 | Offer, but not add, a skill for which evidence arrives and which the person has not listed |
| SKL-F02.R5 | Recompute the proof level within 60 seconds after evidence is recorded, suspended, expired or revoked |
| SKL-F02.R6 | Hide a removed skill from every other person at once and keep its evidence in the owner's ledger |
| SKL-F02.R7 | Refuse a second record for the same person and skill, including after a merge |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SKL-F02.A1 | Given no evidence, when a person adds SQL at level 2, then it shows "Working, claimed" and proof level E0 | SKL-F02.T1 | UI |
| SKL-F02.A2 | Given five E1 items on a skill, when the proof level is computed, then it is E1 | SKL-F02.T2 | unit |
| SKL-F02.A3 | Given 100 skills, when another is added, then it is refused with the limit message | SKL-F02.T3 | API |
| SKL-F02.A4 | Given two requests that add the same skill at the same time, when both finish, then one record exists and one request gets `duplicate` | SKL-F02.T4 | integration |
| SKL-F02.A5 | Given a skill hidden by its owner, when another person reads the profile, then neither the skill nor its proof level is returned | SKL-F02.T5 | security |
| SKL-F02.A6 | Given an exam supports an unlisted skill, when the owner opens the list, then a suggestion appears and the public profile is unchanged | SKL-F02.T6 | E2E |
