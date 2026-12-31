# PRJ-F01 Projects

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

One form serves every occupation. The person first picks a kind of work, and only the prompts change: a nurse sees "What was the situation?", a designer sees "What was the brief?". The stored fields are the same, so projects stay comparable.

| Aspect | Specification |
| --- | --- |
| Objective | Let anyone describe a piece of work so that a stranger understands the problem, the person's own part and the result. |
| Users | All individuals. Readers: recruiters, clients, mentors, the public where allowed. |
| User story | PRJ-F01.U1 As a shop supervisor I want to describe a stock-count improvement in my own words so that employers see work that has no file to upload.<br>PRJ-F01.U2 As an engineer under a confidentiality duty I want to describe the type of problem and my role without naming the client so that I can show experience safely.<br>PRJ-F01.U3 As a developer I want to state how I used AI tools so that readers trust the rest of the page. |
| Preconditions | Signed in. Fewer projects than the limit in PRJ-B15. |
| Trigger | "Add project" on the profile or project list, or a draft offered by a guided project, freelance contract or event result. |
| Main flow | 1. The person chooses the kind of work and enters title, summary, role and dates.<br>2. They write situation, own contribution and outcome with prompts for that kind.<br>3. They pick skills, and add files, links and text alternatives.<br>4. They answer the confidentiality and AI-use questions.<br>5. They choose visibility and preview the page as the chosen audience.<br>6. They give the rights confirmation and publish.<br>7. The system shows the page address and which skills gained E1 evidence. |
| Alternative flows | A. Save as draft at any point; drafts save automatically.<br>B. A draft from LRN, FRL or EVT opens prefilled with its source named. The person edits and publishes, or dismisses it.<br>C. Confidential work: files and links are kept out of others' view, a warning names the fields to check, and the page carries the label "Details limited by confidentiality".<br>D. Archive, publish again or delete later. |
| Result | The project is `published` with the chosen visibility. Search and SKL are told through the event. A draft changes nothing outside PRJ. |
| Rules | PRJ-B01, PRJ-B02, PRJ-B03, PRJ-B04, PRJ-B05, PRJ-B06, PRJ-B15, PRJ-B18 |
| Input | Kind, title, summary, situation, contribution, outcome, outcome figures with source, role, dates, organization or its description, skills, assets, links, confidentiality, AI use and note, visibility. |
| Output | Project page, profile card, E1 evidence for named skills. |
| Permissions | Owner: all actions. Accepted contributors with `edit` access: content, but not visibility, publishing or deletion. Others: read within visibility. |
| Validation | Title 5 to 120 characters. Summary 40 to 500. Contribution 40 to 3,000. End month not before start month and not in the future; empty means ongoing. At most 15 skills. Every image needs a text alternative or the mark "decorative". |
| Errors | Missing item at publish: a list linked to each field. Unsafe link: "This link was blocked by our safety check". File fails the scan: the file is removed and named. Limit reached: "You have 100 projects. Archived projects count too; delete one to add another." |
| Edge cases | The organization's name appears in the free text of a `limited` project: the person is warned with the found words, and decides. A named employer asks for removal: a report with reason "confidential information" opens a trust case. The profile's project section is hidden: the project keeps its own setting, and the narrower of the two applies. |
| Depends on | PRO-F02, PLT-F06. |
| Integrations (INT and event IDs) | INT-06, INT-14, INT-32, INT-35, INT-41; PRJ-V01, PRJ-V04; consumes LRN-V04, FRL-V03, EVT-V04, TRS-V01, TRS-V02; INT-36, INT-43 |
| Screens / Data / API | PRJ-S01, PRJ-S02, PRJ-S03 / PRJ-E01, PRJ-E03 / PRJ-P01, PRJ-P02, PRJ-P03, PRJ-P04, PRJ-P05, PRJ-P06, PRJ-P07, PRJ-P08, PRJ-P09, PRJ-P10, PRJ-P11, PRJ-P55 |

| ID | The system must |
| --- | --- |
| PRJ-F01.R1 | Offer these kinds of work: software, design, writing and media, research, business and operations, care and education, craft and trade, event or community, other; and change prompts, not stored fields, by kind. |
| PRJ-F01.R2 | Allow publishing without any file or link when every item in PRJ-B02 is present. |
| PRJ-F01.R3 | Refuse display to others of files, links, organization name and outcome figures on a `confidential` project, on the page, in search and through the API. |
| PRJ-F01.R4 | Store the rights confirmation with account, time and wording version at every change from `draft` or `archived` to `published`. |
| PRJ-F01.R5 | Require a note of 20 to 500 characters when AI use is `assisted` or `substantial`, and show the statement and note on every view of the project. |
| PRJ-F01.R6 | Offer visibility `only_me`, `link`, `signed_in` and `public`, with `only_me` as the default, and apply the narrower of this value and the profile rule. |
| PRJ-F01.R7 | Create at most one draft for each source record (guided project, contract, competition entry), even when the source event arrives twice. |
| PRJ-F01.R8 | Remove an archived, deleted or restricted project from search within 10 seconds and from public pages within 5 minutes (config) and publish PRJ-V04. |
| PRJ-F01.R9 | Keep a deleted project recoverable by its owner for 30 days, then remove its text and files, subject to the offer and the kept statements of PRJ-F05. |
| PRJ-F01.R10 | Refuse, on the server, any visibility other than `only_me` for an owner under 18 (PRJ-B18). |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRJ-F01.A1 | Given a project of kind "business and operations" with all required text and no file, when the owner publishes it, then it is `published`, readable by the chosen audience and no E1 evidence is created. | PRJ-F01.T1 | E2E |
| PRJ-F01.A2 | Given a `confidential` project with two files, when a visitor opens the public page or calls PRJ-P11, then no file, link, figure or organization name is returned and the label is shown. | PRJ-F01.T2 | security |
| PRJ-F01.A3 | Given AI use `assisted` with an empty note, when the owner publishes, then publishing is refused with an error on the note field. | PRJ-F01.T3 | API |
| PRJ-F01.A4 | Given the same LRN-V04 event is delivered twice, when both are processed, then one draft exists. | PRJ-F01.T4 | integration |
| PRJ-F01.A5 | Given a signed-in person who is not the owner, when they change a project they can read, then the answer is 403, or 404 when it is `only_me`. | PRJ-F01.T5 | security |
| PRJ-F01.A6 | Given a published project, when the owner deletes it, then the page answers "not found", the owner's evidence and all E1 evidence from it are withdrawn while other members' confirmed E2 stays, and the owner can restore it for 30 days unless a member has taken it over. | PRJ-F01.T6 | E2E |
| PRJ-F01.A7 | Given a keyboard and screen reader, when a person completes and publishes the form, then every step, upload and error is reachable and announced. | PRJ-F01.T7 | accessibility |
| PRJ-F01.A8 | Given an owner aged 13 to 17, when they set `link`, `signed_in` or `public` through PRJ-P04 or PRJ-P05, then the answer is 403 and the project stays `only_me`. | PRJ-F01.T8 | security |
