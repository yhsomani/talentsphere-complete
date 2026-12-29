# FRL-F01 Service profile and packages

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let a freelancer present services with clear scope, price, time and proof, so that a client can start without a long exchange |
| Users | Freelancers, consultants; clients as readers |
| User story | **FRL-F01.U1** As a freelancer, I want to describe a service in up to three packages, so that clients know what they get.<br>**FRL-F01.U2** As a client, I want to see proof and price before I write, so that I contact the right person |
| Preconditions | `freelancer` capability is active |
| Trigger | The freelancer chooses "New service" |
| Main flow | 1. The freelancer writes title, summary, category and skills.<br>2. They add 1 to 3 packages with deliverables, price, days and change rounds.<br>3. They attach portfolio projects and choose evidence to show.<br>4. They preview and publish.<br>5. A client filters services, opens one and chooses "Request this package".<br>6. A contract draft opens with the package as its first milestone |
| Alternative flows | **Price on request:** allowed for one package, with a starting price.<br>**Away:** pausing hides requests and keeps the page readable.<br>**Agency:** an organization publishes under its own name with `freelance.service.publish` |
| Result | A `published` service in search |
| Rules | FRL-B01, FRL-B07, FRL-B20, FRL-B21 |
| Input | Fields of FRL-S03 |
| Output | Service page with packages, evidence levels, completed contracts, reviews and usual reply time |
| Permissions | `freelance.service.publish`; read: public |
| Validation | Title 10 to 80 characters; 1 to 3 packages; price above 0; 1 to 180 days; at most 10 skills; no prices in the title |
| Errors | Publishing without a seller account: "Finish your payout details before clients can buy" |
| Edge cases | Evidence is revoked: it leaves the page at once and the owner is told. A package changes while a client drafts a contract: the draft keeps the old version and says so. More than 10 published services (config) is refused |
| Depends on | PRO-F06, PRJ-F02 |
| Integrations | INT-41; consumes SKL-V02, TRS-V01, PAY-V03; INT-43 |
| Screens / Data / API | FRL-S01, FRL-S02, FRL-S03, FRL-S17 / FRL-E01 / FRL-P01, FRL-P02, FRL-P03, FRL-P04, FRL-P05, FRL-P06, FRL-P07 |

| ID | The system must |
| --- | --- |
| FRL-F01.R1 | publish a service only for an account with a passed identity check and a usable seller account |
| FRL-F01.R2 | show for each package the freelancer's price, the platform fee on top and the total that the client pays with known tax |
| FRL-F01.R3 | show evidence with its level and source, and claims without evidence as "Claimed" |
| FRL-F01.R4 | order search results by relevance and stated filters, and label paid placement "Promoted" |
| FRL-F01.R5 | copy the chosen package version into the contract draft |
| FRL-F01.R6 | show usual reply time only from at least 10 requests in the last 90 days, otherwise "Not enough data yet" |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| FRL-F01.A1 | Given a checked freelancer with a valid draft, when they publish, then the service is found in search and shows packages with fees | FRL-F01.T1 | E2E |
| FRL-F01.A2 | Given no seller account, when publishing is tried, then it is refused with the missing step | FRL-F01.T2 | API |
| FRL-F01.A3 | Given a client drafting from version 2, when the freelancer publishes version 3, then the draft keeps version 2 | FRL-F01.T3 | integration |
| FRL-F01.A4 | Given another person's service, when a user changes it by ID, then 404 is returned | FRL-F01.T4 | security |
| FRL-F01.A5 | Given revoked evidence, when 5 minutes have passed, then the service page no longer shows it | FRL-F01.T5 | integration |
