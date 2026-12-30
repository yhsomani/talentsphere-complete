# REC-F09 Candidate search

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Find people who chose to be found, by what they have proved |
| Users | `recruiter`, `agency_recruiter` |
| User story | REC-F09.U1 As a recruiter I filter people by skill, evidence level, place and availability.<br>REC-F09.U2 As a professional I decide who finds me and see how often I appear |
| Preconditions | Verified organization; plan with candidate search; people with the consent |
| Trigger | "Find people" |
| Main flow | 1. The recruiter names the open job or purpose.<br>2. They filter by role, skills with minimum evidence level, experience, place, mode, language, notice period.<br>3. Results show headline, matching facts and unknowns.<br>4. They open a person's recruiter view.<br>5. They invite the person to a pool or send a first message |
| Alternative flows | Name hidden by choice: shown as "Name shared after you agree to talk".<br>Too few results: the narrowest filter is named.<br>Consent withdrawn: the person leaves results at once and pages answer "not available" |
| Result | A logged search with purpose; no copy of personal data |
| Rules | REC-B03, REC-B22, REC-B26 |
| Input | Filters, purpose or requisition |
| Output | List with facts, not a score; saved search (`PLT-E05`, in the organization context) |
| Permissions | `recruitment.search.use`; every opening is logged |
| Validation | At least one role or skill; at most 20 values per filter; at most 100 profile openings per recruiter and day (config) |
| Errors | Limit reached: when it resets; no plan: what the plan includes |
| Edge cases | Search by name finds nobody.<br>Filters that act as stand-ins for protected facts (graduation year, name origin, home address below city) do not exist.<br>Person works for the searching organization: excluded.<br>Copying at speed: a risk signal to TRS |
| Depends on | PRO-F07, PLT-F03, PAY-F04 |
| Integrations | INT-03, INT-37, INT-39, INT-41, INT-43; consumes PRO-V01, PRO-V02, PRO-V04, SKL-V01, SKL-V02, SOC-V03 |
| Screens / Data / API | REC-S14, REC-S16 / PLT-E04, PRO-E08 / REC-P43 |

| ID | The system must |
| --- | --- |
| REC-F09.R1 | return only people under REC-B22 and remove a person within 10 seconds after they switch discovery off |
| REC-F09.R2 | order by "availability confirmed most recently" by default, offer "distance" (never an order by number of skills, REC-B03), and state the order on the page |
| REC-F09.R3 | show why each person appears and what is not known, without a score |
| REC-F09.R4 | return no email, phone, exact address, pay expectation, age or photo. This rule covers search; PRO-F07.R7 governs what a recruiter sees elsewhere. |
| REC-F09.R5 | count for each person how often they appeared and were opened, by kind of organization, and show it to them |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F09.A1 | Given a person who works at company X / When X searches / Then the person is not returned and no count reveals them | REC-F09.T1 | security |
| REC-F09.A2 | Given discovery is switched off / When 10 seconds pass / Then search and the recruiter view answer as if the person did not exist | REC-F09.T2 | integration |
| REC-F09.A3 | Given a filter "SQL, at least E3" / When results load / Then each result names the evidence and its date | REC-F09.T3 | API |
| REC-F09.A4 | Given an account aged 17 / When any search runs / Then it is never returned | REC-F09.T4 | security |
