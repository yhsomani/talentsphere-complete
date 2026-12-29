# PLT-F03 Search

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Find any permitted object from one field, with results people can trust |
| Users | Everyone, including visitors for public content |
| User story | PLT-F03.U1 As a job seeker, I type "data analyst pune" and get jobs, the role and courses in groups.<br>PLT-F03.U2 As a Hindi speaker, I search in Devanagari or in Latin letters and reach the same skill.<br>PLT-F03.U3 As a recruiter, I search my organization's records first.<br>PLT-F03.U4 As a person who changed visibility, I am out of search at once.<br>PLT-F03.U5 As any member, I save a search and return to it. |
| Preconditions | None for public content |
| Trigger | Search field, `/`, `Ctrl+K`, a link with `?q=` |
| Main flow | 1. After 2 characters suggestions appear: skills and roles first, then up to 3 groups.<br>2. The person opens a suggestion or all results.<br>3. Results show type, title, one line of context and why it matched.<br>4. They choose a type and its filters.<br>5. They open, save or refine. |
| Alternative flows | a. **No result:** the page names the search, offers to drop the narrowest filter, a corrected spelling, a wider skill and a saved search.<br>b. **Index not available:** domain lists work with basic filters, and the page says so.<br>c. **Saved search:** up to 50 for each person; jobs use JOB-F04 for alerts. |
| Result (postconditions) | An object opened, or a clear next step |
| Rules (IDs) | PLT-B12, PLT-B13, PLT-B14, PLT-B15, PLT-B46 |
| Input | Text up to 200 characters, type, filters, sort |
| Output | Results, facet counts, corrections, reason for a match |
| Permissions | `platform.search.use`; the access filter of the reader; searches for people by recruiters belong to REC-F09 |
| Validation | Empty search shows recent searches and quick actions; unknown filters are refused |
| Errors (user-visible outcome) | Slow answer over 5 seconds: a message with "Try again"; the words typed stay |
| Edge cases | A name shared by many people; a blocked person (never listed to the other); mixed script; emoji only; a post that closes between listing and opening; a person searching their own hidden profile (shown only to them, marked "Only you see this") |
| Depends on | PRO-F05 |
| Integrations (INT and event IDs) | INT-41, INT-03, INT-43; consumes PRO-V01, PRO-V02, JOB-V01, JOB-V02, LRN-V01, SOC-V02, SOC-V03, EVT-V01, PRJ-V01, ORG-V01, SKL-V04, TRS-V01, TRS-V02, IDN-V04 |
| Screens / Data / API (IDs) | PLT-S04, PLT-S05, PLT-S28 / PLT-E04, PLT-E05 / PLT-P13, PLT-P14, PLT-P15, PLT-P16, PLT-P17, PLT-P18, PLT-P19, PLT-P20, PLT-P21 |

**Order of results.** The score has four parts with stated weights (config): match in title or skill 50, match in other text 25, recency within the type 15, completeness of the item's facts 10. Popularity and payment have no weight. Each type has a set of at least 200 judged queries; a change of weights needs a result that is not worse on that set.

| ID | The system must |
| --- | --- |
| PLT-F03.R1 | Return suggestions within 200 ms and results within 500 ms, as NFR-PERF-07 (95th percentile targets) |
| PLT-F03.R2 | Add the reader's audience, block list, age rule and organization to every query, and compute counts after that filter |
| PLT-F03.R3 | Remove an item within 10 seconds of removal, block, restriction or narrower visibility, and hide it first when several changes wait |
| PLT-F03.R4 | Treat taxonomy synonyms and Hindi and Latin spellings of a skill as the same skill |
| PLT-F03.R5 | Offer at least one next step on an empty result, and record the empty search without the person's identity for the taxonomy team, with words that look like a person's name removed |
| PLT-F03.R6 | Rebuild the index beside the running one, compare counts and samples, and switch without a pause |
| PLT-F03.R7 | Compare people and job entries daily with their source by version and repair differences |
| PLT-F03.R8 | Let a person clear recent searches and stop their storage |
| PLT-F03.R9 | At R1 search jobs, organizations and skills only, and add each other object type in the release of its owning feature (GAP-527) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PLT-F03.A1 | Given a private community, when a non-member searches a word that is only used there, then neither a result nor a count reveals it | PLT-F03.T1 | security |
| PLT-F03.A2 | Given a profile set to private, when 10 seconds have passed, then no search by another person returns it | PLT-F03.T2 | integration |
| PLT-F03.A3 | Given the query "डेटा विश्लेषण", when it is sent, then the skill and its jobs are the same as for "data analysis" | PLT-F03.T3 | integration |
| PLT-F03.A4 | Given a rebuild is running, when people search, then results come from the complete old index | PLT-F03.T4 | integration |
| PLT-F03.A5 | Given a stale entry for a closed job, when it is opened, then the job page says that it is closed and offers similar open jobs | PLT-F03.T5 | E2E |
| PLT-F03.A6 | Given an erased account, when the erasure is confirmed, then no search document refers to it | PLT-F03.T6 | integration |
| PLT-F03.A7 | Given 1 million documents and 200 searches a second, when load runs for 30 minutes, then the targets of PLT-F03.R1 hold | PLT-F03.T7 | performance |
| PLT-F03.A8 | Given an R1 search, when a person types a query, then only jobs, organizations and skills are returned | PLT-F03.T8 | integration |
