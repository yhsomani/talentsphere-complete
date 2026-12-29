# LRN-F01 Course catalogue and discovery

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

The catalogue competes with sites where every course claims to be the best. Its value is that figures are comparable and that "we do not know yet" is an allowed answer.

| Aspect | Specification |
| --- | --- |
| Objective | Help a person find the shortest honest route to a skill and compare options on equal facts |
| Users | Learners; visitors; people sent by a career plan (CAR) |
| User story | LRN-F01.U1 As a learner, I want to filter courses by skill, language, effort, price and proof, so that I look only at those that fit me.<br>LRN-F01.U2 As a career switcher, I want to compare up to four courses side by side, so that I choose on facts.<br>LRN-F01.U3 As a person with little data, I want to know the download size before I start, so that I can plan |
| Preconditions | At least one course is `published`. No sign-in needed |
| Trigger | Opening the catalogue, a search from any page, or a link from a gap in a career plan |
| Main flow | 1. The person enters words or picks a skill.<br>2. The system lists courses and paths with their facts.<br>3. The person filters and sorts.<br>4. The person marks 2 to 4 courses and opens the comparison.<br>5. The person opens a course page |
| Alternative flows | From a gap: the skill filter is set and a line says why the list is shown. No result: the system names the filter that removes most results and offers the nearest skill in the taxonomy |
| Result | A course is chosen, or the search is saved through PLT-F03 |
| Rules | LRN-B02, LRN-B03, LRN-B04, LRN-B05, LRN-B37 |
| Input | Words, skill, language, level, effort range, price range, format, provider type, caption language, graded proof, credit-bearing, updated after |
| Output | Result cards; comparison table; reason for each promoted or recommended position |
| Permissions | Public. Personal reasons only when signed in with consent for recommendations |
| Validation | Words up to 100 characters; effort 0 to 1,000 hours; comparison 2 to 4 items |
| Errors | Search service down: a list by skill is shown with a notice. A course withdrawn since listing: "No longer offered" |
| Edge cases | New course without figures; a price in another currency is shown in the seller's currency and marked, never converted silently; a course in two languages is one result with a language choice |
| Depends on | PLT-F03; SKL-F01 |
| Integrations | INT-41, INT-16, INT-43; publishes LRN-V01 and LRN-V07 |
| Screens / Data / API | LRN-S01, LRN-S02, LRN-S03 / LRN-E01, LRN-E02, LRN-E10, LRN-E15 / LRN-P01, LRN-P02, LRN-P05 |

| ID | The system must |
| --- | --- |
| LRN-F01.R1 | Return courses and paths filtered by any combination of the input filters, sorted by relevance, newest update, effort, price or rating |
| LRN-F01.R2 | Show on every card: title, provider, main outcome, effort range, price or "Free", spoken language, caption languages, last-updated date, completion rate or "Not enough learners yet", and rating or "No rating yet" |
| LRN-F01.R3 | Link each computed figure to a one-paragraph definition and its period |
| LRN-F01.R4 | Label paid positions "Promoted" in text, limit them to 1 in every 10 results (config), and leave all their figures unchanged |
| LRN-F01.R5 | Compare 2 to 4 courses by outcomes, skills covered, effort, graded work, evidence level it can give, language, price, access length, last update, completion rate and rating |
| LRN-F01.R6 | Show the total media size in each offered quality on the comparison and course page |
| LRN-F01.R7 | Remove a withdrawn course from results within 10 seconds, and a sales-paused course from promoted positions at once |
| LRN-F01.R8 | Return to CAR at most 5 options for a skill (config), graded proof first, at least one free option when one exists, and no promoted position |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F01.A1 | Given 3 courses of which 1 has Hindi captions, when the person filters by Hindi captions, then only that course is listed | LRN-F01.T1 | integration |
| LRN-F01.A2 | Given a course with 9 starters in the period, when its card is shown, then it says "Not enough learners yet" and the API returns no number | LRN-F01.T2 | API |
| LRN-F01.A3 | Given a promoted course, when the list is read by a screen reader, then "Promoted" is announced with its title | LRN-F01.T3 | accessibility |
| LRN-F01.A4 | Given a patch published today and a minor version published in June, when the card is shown, then "last updated" shows June | LRN-F01.T4 | unit |
| LRN-F01.A5 | Given a course withdrawn by trust staff, when 10 seconds have passed, then it is absent from search and its old address explains that it is no longer offered | LRN-F01.T5 | E2E |
| LRN-F01.A6 | Given the search service is unavailable, when the catalogue opens, then a list by skill is shown with a notice | LRN-F01.T6 | integration |
