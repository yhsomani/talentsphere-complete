# CAM-F07 Employer and campus relations

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Keep an institution's contacts, visits, agreements and history with each employer in one shared place |
| Users | `placement_officer`; `recruiter` at registered employers |
| User story | **CAM-F07.U1** As a placement officer, I want to see what we agreed and who we spoke to last year.<br>**CAM-F07.U2** As a recruiter, I want campus invitations and visit dates in one list |
| Preconditions | Verified institution |
| Trigger | The officer adds an employer, or an employer asks for a campus visit |
| Main flow | 1. The officer adds an employer from the directory or by name.<br>2. An invitation goes to a registered employer.<br>3. The employer accepts and names a contact.<br>4. Both plan visits in a shared calendar.<br>5. Agreements are stored with start, end and owner.<br>6. Drives and outcomes appear in the history |
| Alternative flows | **Employer first:** a recruiter asks an institution that accepts requests; the officer accepts or declines.<br>**Unregistered employer:** the record is kept by the institution, with an invitation to register.<br>**End:** either side ends the relationship; running drives continue |
| Result | An `active` relationship with visits, agreements and drives |
| Rules | CAM-B01, CAM-B21, CAM-B26 |
| Input | Fields of CAM-S20 |
| Output | Directory, calendar, agreement list with expiry, history |
| Permissions | `campus.relationship.manage` on each side. Internal notes stay with the side that wrote them |
| Validation | One relationship per institution and employer; agreement file at most 20 MB; end after start |
| Errors | Duplicate employer: "This employer is already in your list" with a link |
| Edge cases | An unregistered employer registers later: the officer links the record, and the employer sees nothing written before. Two visits on one day are allowed with a warning. The contact person leaves: the record asks for another |
| Depends on | CAM-F05, ORG-F06 |
| Integrations | INT-40, INT-50; consumes ORG-V01, ORG-V02 |
| Screens / Data / API | CAM-S19, CAM-S20, CAM-S27 / CAM-E09 / CAM-P52, CAM-P53, CAM-P54, CAM-P55, CAM-P56 |

| ID | The system must |
| --- | --- |
| CAM-F07.R1 | keep one relationship record for each institution and employer pair |
| CAM-F07.R2 | show visits to both sides and offer them as calendar entries |
| CAM-F07.R3 | warn the owner 60 days and 14 days (config) before an agreement ends |
| CAM-F07.R4 | keep internal notes invisible to the other organization |
| CAM-F07.R5 | show an employer only student counts for drives it took part in, with the privacy floor |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAM-F07.A1 | Given an invited employer, when its recruiter accepts and names a contact, then both sides show the relationship as active | CAM-F07.T1 | E2E |
| CAM-F07.A2 | Given an existing relationship, when the officer adds the same employer, then 409 is returned with the existing record | CAM-F07.T2 | API |
| CAM-F07.A3 | Given an internal note by the institution, when the employer reads the relationship, then the note is not in the response | CAM-F07.T3 | security |
| CAM-F07.A4 | Given an agreement that ends in 14 days, when the daily job runs twice, then one reminder is sent | CAM-F07.T4 | integration |
