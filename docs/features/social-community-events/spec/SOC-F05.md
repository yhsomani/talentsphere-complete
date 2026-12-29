# SOC-F05 Achievement publishing

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

This feature gives a verified result reach. The card is read live from its owner (CRD, SKL, EVT or PRJ), so it cannot say more than the proof does.

| Aspect | Specification |
| --- | --- |
| Objective | Share a checked result in one step, by choice only |
| Users | All individuals aged 18 or older |
| User story | SOC-F05.U1 As a holder I share a certificate, contest result or finished project with its proof. <br>SOC-F05.U2 As a reader I open the proof from the post |
| Preconditions | A current credential, a published result or a published project that belongs to the person |
| Trigger | "Share" on the item, or the optional suggestion after an award |
| Main flow | 1. The person chooses the item. <br>2. The system prepares a card with title, issuer, date, evidence level and verification link. <br>3. The person writes or edits the text, and chooses audience and whether to show a score. <br>4. They see the preview. <br>5. They press "Post" |
| Alternative flows | "Not now" closes it; the same item is never suggested again. "Never suggest sharing" switches suggestions off. The credential is revoked later: the post is withdrawn |
| Result | A post that links to live proof |
| Rules | SOC-B15, SOC-B21, SOC-B22, SOC-B29 |
| Input | Item, text, audience, score choice |
| Output | Post of kind `achievement` with its proof reference |
| Permissions | `social.post.create`; the item must belong to the person |
| Validation | The item is current at the moment of posting |
| Errors | "This credential is no longer valid, so it cannot be shared" |
| Edge cases | Revocation while the composer is open; a team result (each member shares separately); a dispute in progress (the card shows "Under review"); a restored credential does not republish by itself |
| Depends on | SOC-F03, CRD-F01 |
| Integrations | INT-12, INT-13; consumes CRD-V01, CRD-V02, EVT-V04, PRJ-V01; produces SOC-V02, SOC-V04 |
| Screens / Data / API | SOC-S02, SOC-S05, SOC-S06 / SOC-E04, SOC-E14 / SOC-P30, SOC-P31, SOC-P18 |

| ID | The system must |
| --- | --- |
| SOC-F05.R1 | Create no post and no notification to other people when an achievement arises |
| SOC-F05.R2 | Fill the card from the owning domain's current record and allow no edit of issuer, title, date or evidence level |
| SOC-F05.R3 | Withdraw every post that relies on a revoked credential within 5 minutes of CRD-V02, and from search within 10 seconds, and tell the author why in private |
| SOC-F05.R4 | Suggest sharing at most once for each item and stop when the person says so |
| SOC-F05.R5 | Leave the score out unless the person adds it to this post |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SOC-F05.A1 | Given a new credential, when the holder does nothing, then no post exists and no connection is told | SOC-F05.T1 | integration |
| SOC-F05.A2 | Given a valid credential, when the holder posts it, then the card shows issuer, date, level and a working proof link | SOC-F05.T2 | E2E |
| SOC-F05.A3 | Given a posted credential, when it is revoked, then within 5 minutes other people cannot open the post and the author gets a private notice | SOC-F05.T3 | integration |
| SOC-F05.A4 | Given a credential of another person, when someone creates a draft from its ID, then the answer is 404 | SOC-F05.T4 | security |
