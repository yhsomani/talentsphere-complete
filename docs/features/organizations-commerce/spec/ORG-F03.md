# ORG-F03 Units and workspaces

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

Before R4 an organization works only with its root unit. All records already carry a unit, so the tree can be added without changing them.

| Aspect | Specification |
| --- | --- |
| Objective | Large organizations separate campuses, departments, teams and client accounts without separate tenants |
| Users | Owners, admins, unit admins |
| User story | **ORG-F03.U1** As an admin I want units that match our structure so that people see only their part. **ORG-F03.U2** As an agency admin I want one unit per client so that client data never mixes |
| Preconditions | Verified organization; plan includes units |
| Trigger | "Units" in settings; directory sync |
| Main flow | 1. Admin adds a unit: name, kind, parent, code<br>2. Admin gives members a role at that unit<br>3. System applies the role to the unit and those below<br>4. Records created in the unit carry its ID<br>5. Members switch units from the workspace header if they hold more than one |
| Alternative flows | **Move a unit:** system shows how many people gain or lose access, then applies at once. **Archive:** requires that members, open posts and active batches are moved first. **Client unit:** kind `client` turns off inheritance from the parent; access is given by name |
| Result | Access follows the tree; reports can be cut by unit |
| Rules | ORG-B04, ORG-B06, ORG-B08, ORG-B09 |
| Input | Name, kind, parent, code, cost centre |
| Output | Tree with member and record counts |
| Permissions | `organizations.unit.manage` at or above the unit |
| Validation | Name 2 to 80 characters, unique among siblings; code unique in the organization; at most 6 levels and 2,000 units (config); no loops |
| Errors | "Move or archive the 3 units below this one first." Loop: "A unit cannot sit inside itself." |
| Edge cases | Two admins move units so that together they would form a loop: a tree lock lets one through. An archived unit's records stay readable to those who could read them. A unit admin cannot move a unit out of their own scope |
| Depends on | ORG-F02 |
| Integrations | INT-38, INT-48, ORG-V03 when scope changes |
| Screens / Data / API | ORG-S06 / ORG-E02, ORG-E03 / ORG-P20, ORG-P21, ORG-P22, ORG-P23 |

| ID | The system must |
| --- | --- |
| ORG-F03.R1 | Keep one tree per organization with exactly one root that cannot be moved or archived |
| ORG-F03.R2 | Apply a unit role to all units below, except through a `client` unit unless the role was granted there by name |
| ORG-F03.R3 | Show before a move the number of people who gain and lose access, and publish ORG-V03 for each after the move |
| ORG-F03.R4 | Refuse to archive a unit with active members, sub-units, open posts, active batches or running assignments |
| ORG-F03.R5 | Return only records of units in the caller's scope from every list, search and export |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ORG-F03.A1 | Given a role at "North campus", when the person lists students, then only those of North campus and its departments appear | ORG-F03.T1 | API |
| ORG-F03.A2 | Given a client unit, when a recruiter with a role only at the root opens it, then the answer is 404 | ORG-F03.T2 | security |
| ORG-F03.A3 | Given two concurrent moves that would form a loop, when both run, then one is refused | ORG-F03.T3 | integration |
| ORG-F03.A4 | Given a unit with an open post, when it is archived, then the request is refused and the post is named | ORG-F03.T4 | API |
