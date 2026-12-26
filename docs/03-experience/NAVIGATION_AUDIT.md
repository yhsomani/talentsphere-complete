# Screen Navigation Reference Audit

**Status:** Source-reference audit · documentation-only · 26 December 2026.  
**Authority:** Nine screen-specification files own the Path / From-to text. This audit does not change those specifications or invent destinations.

## Results

| Check | Result |
|---|---:|
| Canonical screen specifications checked | 405 |
| Screens with a Path / From-to row | 405 / 405 |
| Rows containing one or more explicit screen IDs | 358 / 405 |
| Rows with no explicit screen ID in the destination text | **47** |
| Unknown screen IDs found in any Path / From-to reference | **0** |
| Canonical screen IDs in inventory | 405 unique |

**Interpretation:** The 47 rows are unresolved destination mappings, not proof of 47 broken links. Some describe context navigation, dynamic queues, external destinations, a return path, or terminal state rather than one fixed screen. They need an explicit destination type or canonical screen ID. The 0 unknown-ID result means every screen ID already used in the source screen navigation rows resolves against the inventory; it does not prove all textual destinations are sufficiently specific.

## Text-only / non-screen-ID destination register

| Screen ID | Domain group | Source Path / From-to wording | Audit result |
|---|---|---|---|
| CAM-S03 | CAM/FRL/VEN | From job editing → preview; unpaid → waiting state | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| FRL-S15 | CAM/FRL/VEN | From the staff queue → queue | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| VEN-S10 | CAM/FRL/VEN | From a share or link → message request | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| IDN-S09 | IDN/PRO | Header, person menu / home of the chosen context, application pages of LRN, MNT, FRL | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| IDN-S13 | IDN/PRO | Person menu in an organization, notice / back | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| JOB-S17 | JOB/REC | Cases queue / next case | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| ORG-S02 | ORG/PAY | Sign-in, switcher / every ORG screen | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| ORG-S09 | ORG/PAY | Staff home / next case | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| ORG-S10 | ORG/PAY | Jobs, credentials, search / job, course, event, person pages | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| ORG-S15 | ORG/PAY | Invitation, profile / CAM-F06 workspace | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| ORG-S18 | ORG/PAY | Notification, home / course player | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| ORG-S20 | ORG/PAY | One invitation, privacy settings / — | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| ORG-S21 | ORG/PAY | People menu, notification with a neutral text / own interests | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| ORG-S23 | ORG/PAY | Reports / topic pages of other domains | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| PAY-S14 | ORG/PAY | Finance home / — | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| PAY-S15 | ORG/PAY | Finance home / — | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| PAY-S17 | ORG/PAY | Finance home / seller record | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| PAY-S18 | ORG/PAY | Finance home / chain of one payment | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| CAR-S10 | PRJ/CAR/MNT | Offer page, applications / offer page | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| MNT-S17 | PRJ/CAR/MNT | Staff navigation, case / case, audit | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| SKL-S06 | SKL/ASM/CRD | Job editor, internal roles / job editor | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| ASM-S14 | SKL/ASM/CRD | Notification / next case | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| ASM-S19 | SKL/ASM/CRD | Interview page / scorecard in REC | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| ASM-S23 | SKL/ASM/CRD | Configuration / audit | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| CRD-S09 | SKL/ASM/CRD | Notice, home / next request | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| CRD-S10 | SKL/ASM/CRD | Email / thank-you page, organization sign-up | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| CRD-S14 | SKL/ASM/CRD | Console home / next item | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| SOC-S02 | SOC/MSG/COM/EVT | Settings, any block confirmation / profiles, reports of TRS | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| SOC-S10 | SOC/MSG/COM/EVT | Article, email links / past issues | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| SOC-S11 | SOC/MSG/COM/EVT | Hashtag, skill page, search / posts, articles, communities | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| MSG-S05 | SOC/MSG/COM/EVT | Inbox, settings / PRO work preferences | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| MSG-S07 | SOC/MSG/COM/EVT | Message menu, warning / reference page of TRS | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| EVT-S15 | SOC/MSG/COM/EVT | Invitation, Presence menu / candidate follow-up in REC | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| TRS-S21 | TRS/PLT | Sign-in / every staff screen | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| TRS-S24 | TRS/PLT | Footer / reference page | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| PLT-S03 | TRS/PLT | Sign-in, switcher / any task | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| PLT-S04 | TRS/PLT | `/`, `Ctrl+K` / object pages | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| PLT-S06 | TRS/PLT | Item menu / IDN consent centre | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| PLT-S07 | TRS/PLT | Any page / any page | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| PLT-S10 | TRS/PLT | A button that names the task / the form | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| PLT-S13 | TRS/PLT | Player, banner / the item | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| PLT-S15 | TRS/PLT | Settings / provider sign-in | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| PLT-S18 | TRS/PLT | Partner app / partner app | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| PLT-S20 | TRS/PLT | JOB, REC, MNT, EVT / confirmation | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| PLT-S21 | TRS/PLT | Reminder, calendar / the owner's follow-up page | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| PLT-S22 | TRS/PLT | Person menu / — | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |
| PLT-S26 | TRS/PLT | App, link, push / the target | OPEN — classify as screen ID, parent return, dynamic destination, external destination or terminal state |

## Resolution rules

For every OPEN row, update the owning screen spec only after determining one of these:

1. **Canonical screen:** add exact canonical screen ID and verify it exists.
2. **Dynamic collection/queue:** name the collection screen, item selection behavior and empty/next-item resolution.
3. **Parent return:** name the originating screen or state that browser history is the destination.
4. **External destination:** assign a stable external destination ID, name provider/site, consent/authentication, return/callback and failure path.
5. **Terminal state:** state that the action closes, completes or stays in place; do not leave a dash unexplained.
6. **Open product decision:** link the existing Decision Register / Risks and Open Decisions ID; do not guess.

## Audit boundary

- The 405 screens and 405 Path rows were counted from the nine canonical screen-specification files.
- The unique screen-ID inventory is 405 and all IDs referenced inside source Path rows resolved to that inventory.
- This pass does not validate role permissions, direct URL access, dynamic routing, external URL security, browser back behavior, tab/deep-link restoration, or whether destination screens are reachable.
- Module maps draw only explicit screen-ID edges. These 47 rows are not represented as guessed edges.
- This audit is not a rendered diagram test and does not change the status of any flow from DRAFT.
