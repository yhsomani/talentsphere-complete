# FRL-F07 Two-way reviews

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Give both sides honest, comparable feedback from real contracts |
| Users | Freelancers, clients; the public as readers |
| User story | **FRL-F07.U1** As a client, I want to rate the work without fear of a bad rating in return.<br>**FRL-F07.U2** As a freelancer, I want to warn others about late or unclear clients |
| Preconditions | A contract is `completed` or `ended_early`, with at least one milestone paid in part or in full |
| Trigger | The contract ends |
| Main flow | 1. Both get a short form.<br>2. Client rates result against criteria, communication and dates; freelancer rates clarity, communication and answers in time.<br>3. Each may add a public text and a private note to the platform.<br>4. When both are in, or after 14 days, reviews are published.<br>5. Each party may answer once |
| Alternative flows | **One side only:** published after 14 days alone.<br>**Not named client:** the review shows "Client in (industry)".<br>**Report:** a review that breaks rules goes to TRS |
| Result | Published reviews on the service page and client facts |
| Rules | FRL-B19, FRL-B25 |
| Input | Fields of FRL-S16 |
| Output | Ratings by dimension with count, texts, answers |
| Permissions | `freelance.review.create`, parties only |
| Validation | Ratings 1 to 5; text 30 to 1,500 characters, optional; no contact details |
| Errors | After publication: "The review period has ended" |
| Edge cases | Account erased: the text stays as "Former member" unless the author removed it. A review that offers or asks for money is withheld. Contracts between connected accounts of one person give no review |
| Depends on | FRL-F04 |
| Integrations | INT-35, INT-40; ratings do not become SKL evidence |
| Screens / Data / API | FRL-S16, FRL-S02 / FRL-E09 / FRL-P48, FRL-P49, FRL-P50, FRL-P51 |

| ID | The system must |
| --- | --- |
| FRL-F07.R1 | hide a submitted review, its rating and its existence beyond "submitted" until publication |
| FRL-F07.R2 | publish both in one transaction |
| FRL-F07.R3 | show averages only from at least 3 contracts, always with the count, and never as a badge of level |
| FRL-F07.R4 | allow no edit after publication and one public answer |
| FRL-F07.R5 | link every review to its contract and refuse one without it |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| FRL-F07.A1 | Given only the client has reviewed, when the freelancer opens the contract on day 3, then no rating or text is shown | FRL-F07.T1 | security |
| FRL-F07.A2 | Given both are in, when the second is saved, then both are public at the same time | FRL-F07.T2 | integration |
| FRL-F07.A3 | Given 14 days without the second review, when the job runs twice, then the first is published once | FRL-F07.T3 | integration |
| FRL-F07.A4 | Given a person without a contract, when they send a review, then 404 is returned | FRL-F07.T4 | API |
