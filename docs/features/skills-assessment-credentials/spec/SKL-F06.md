# SKL-F06 Role and skill requirement maps

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | State what a role needs, from a curated profile and from live posts, so that people and employers use the same terms |
| Users | Job seekers, employers, institutions; CAR and JOB domains |
| User story | SKL-F06.U1 As a career switcher, I want to see what a data analyst role usually asks for, so that I can compare it with my record.<br>SKL-F06.U2 As a recruiter, I want a starting list of requirements, so that I write a fair and short post |
| Preconditions | A role profile exists in the published release, or an organization has its own |
| Trigger | Opening a role page; writing a post; setting a career goal |
| Main flow | 1. The person opens a role.<br>2. They see required and useful skills with levels, and for each the share of recent posts that ask for it when the sample is large enough.<br>3. Signed in, they see beside each skill their own proof level or "Not on your record".<br>4. A recruiter copies the list into a post and edits it |
| Alternative flows | An organization keeps its own role profile, copied from the platform's or written new, for its posts and internal roles. A post text gives suggested skills that the recruiter confirms one by one |
| Result | A requirement list with IDs that JOB and CAR can use |
| Rules | SKL-B01, SKL-B17, SKL-B18 |
| Input | Role, country, post text (for suggestions), requirement edits |
| Output | Requirement map with importance, level, observed share and sample size |
| Permissions | Platform role pages are public. Organization profiles: `skills.role_profile.manage` to edit, members to read |
| Validation | 1 to 30 requirements; at most 8 marked "must have" (config) with a warning above 6. Level 1 to 4 |
| Errors | "Choose at most 8 must-have skills. Long lists put good people off" |
| Edge cases | A requirement was merged: the map shows the new skill and the change note. Too few posts: curated map only, with "Not enough recent posts" |
| Depends on | SKL-F01, JOB-F01 |
| Integrations | INT-15, INT-43; JOB-V01 |
| Screens / Data / API | SKL-S04, SKL-S06 / SKL-E03, SKL-E08 / SKL-P04, SKL-P05, SKL-P20, SKL-P21, SKL-P22, SKL-P23 |

| ID | The system must |
| --- | --- |
| SKL-F06.R1 | Show each requirement with skill, importance (must have or useful), minimum level and origin (curated, observed or organization) |
| SKL-F06.R2 | Show an observed share only with its period, country and sample size, and only above the floor in SKL-B18 |
| SKL-F06.R3 | Suggest skills from post text as unconfirmed items; none enters a post without the recruiter's action. Release R1 matches names and synonyms; the AI service is used only from R2 |
| SKL-F06.R4 | Let an organization create, version and retire its own role profiles, visible only inside the organization until used in a post |
| SKL-F06.R5 | Leave published posts unchanged when a role profile changes |
| SKL-F06.R6 | Compare a signed-in person's record with the map one skill at a time and give no total or percentage |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SKL-F06.A1 | Given a role with 12 recent posts, when its page opens, then only the curated map is shown with "Not enough recent posts" | SKL-F06.T1 | API |
| SKL-F06.A2 | Given a signed-in person, when they compare, then each skill shows their proof level and no overall score appears | SKL-F06.T2 | UI |
| SKL-F06.A3 | Given a published post made from a profile, when the profile changes, then the post's requirements stay the same | SKL-F06.T3 | integration |
| SKL-F06.A4 | Given a member of another organization, when they request an organization's profile, then the answer is 404 | SKL-F06.T4 | security |
| SKL-F06.A5 | Given nine must-have skills, when the profile is saved, then it is refused with the limit message | SKL-F06.T5 | API |
