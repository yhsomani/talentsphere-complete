# Screen Navigation Reference Audit

**Status:** Source-reference audit · documentation-only · first pass 26 December 2026; entry/exit closure and reciprocity passes 27 December 2026.  
**Authority:** Nine screen-specification files own the navigation rows (`Reached from / leads to`, `From / to` or `Path`). This audit records how they were checked and changed; it does not replace them.

## Results

| Check | 26 Dec 2026 | 27 Dec 2026 |
|---|---:|---:|
| Canonical screen specifications checked | 405 | 405 |
| Navigation row forms parsed | 2 of 3 (`Path` rows of CAM, FRL and VEN were missed) | 3 of 3 |
| Rows with no screen ID anywhere in the row | 47 | **0** |
| Rows with no screen ID in the exit half | not measured (93) | **0 without an ID or a defined tag**; 12 exit by tag only |
| Rows with no screen ID in the entry half | not measured (158) | **0 without an ID or a defined tag** |
| Screens no other row names as a source or destination | not measured (93) | **20**, each entered from a tagged global surface (header, footer, any page, switcher, external app) |
| Unknown screen IDs in any navigation row | 0 | **0** |
| Screen-to-screen candidate edges | 428 | **927** (894 exit-declared, 33 through the PLT-S01 notification rule), registered in the [transition catalogue](MASTER_SCREEN_TRANSITION_CATALOGUE.md) |
| Exact duplicate full-page routes | not measured | 1 found (`/settings/safety` on SOC-S02 and TRS-S02) and resolved (UXF-021) |

**What changed on 27 December 2026.** The first pass counted only rows with no screen ID anywhere, so it reported 47. Measured per half and across all three row forms, 93 rows had no screen ID in their exit and 158 none in their entry, and 93 screens were named by no other row. 150 screens had a missing exit or no incoming reference; 53 more were reachable but named their entry only in words ("Navigation", "Person menu"). All 203 rows were rewritten in their owning screen file. A second pass the same day (increment 2, UXF-023) added 164 edges that only the destination named to 83 source exit rows, and replaced leftover words such as "checkout" and "thread" with screen IDs. No screen ID that a row named before was removed; a scripted comparison against `main` at `49139f9` found none lost.

## Destination and entry tags

A navigation half that is not one fixed screen uses one of these tags. A tag is a documented destination type, not a new ID family. Global surfaces are defined in the [information architecture](INFORMATION_ARCHITECTURE.md) §3, §4 and §9.

| Tag | Half | Meaning | Rule that defines the target |
|---|---|---|---|
| `[return]` | Exit | Back to the screen or state that opened this one, with filters, position and selection kept | Information architecture §3 rule 4 |
| `[stay]` | Exit | Terminal result shown on the same screen (saved, sent, reference number) | The screen's own States row |
| `[next]` | Exit | Next item of the same queue; the queue screen named in the row when none waits | The queue's order and assignment rules |
| `[external]` | Both | A provider or partner outside TalentSphere, with the return written beside the tag | [Integration specification §7.2](../02-architecture/INTEGRATION_SPECIFICATION.md#72-screen-hand-offs-to-outside-services), which names the contract, data, consent, return and failure for each |
| `[exit]` | Exit | Safety quick exit to a neutral page outside TalentSphere | CAM-S07 |
| `[any]` | Both | Any page, or a target chosen at run time by a stated rule | The rule named in the row (home blocks, command menu, item menu) |
| `[rail]` | Entry | First-level or second-level navigation of the active context | Information architecture §2.3–§2.5 and §3 |
| `[header]` | Entry | Header element: search, create, messages, bell, calendar, help, switcher | Information architecture §3, §4 |
| `[person menu]` | Entry | Person menu and its settings | Information architecture §2.3 |
| `[staff rail]`, `[staff sign-in]` | Both | Staff console navigation and its separate sign-in | Information architecture §2.6 |
| `[footer]` | Entry | Public footer links | Information architecture §2.7 |
| `[email]`, `[link]` | Entry | A message or a shared or direct address | Information architecture §6, §9 |
| `[system]` | Entry | The platform opens the screen (age change, ended session) | The owning feature specification |

## Former text-only rows (the 47 of 26 December)

| Screen ID | Former wording | Resolved exit | Exit type |
|---|---|---|---|
| CAM-S03 | From job editing → preview; unpaid → waiting state | the preview step of JOB-S13; unpaid → [stay] waiting state until the staff decision on the staff block of this screen, then JOB-S14 | screen ID, stay |
| FRL-S15 | From the staff queue → queue | [next] next case in TRS-S04, or TRS-S04 when none waits; the decision appears on FRL-S14 and FRL-S10 for both sides | screen ID, next |
| VEN-S10 | From a share or link → message request | MSG-S04, which sends a message request; [return] the referring page | screen ID, return |
| IDN-S09 | Header, person menu / home of the chosen context, application pages of LRN, MNT, FRL | PLT-S03 for the chosen context (REC-S01, LRN-S27, MNT-S10, FRL-S17, VEN-S01, SOC-S14 or IDN-S18 for a space); adding a capability [stay] lists its duties on this screen, then opens that space home, or MNT-S01 where MNT checks conditions first | screen ID, stay |
| IDN-S13 | Person menu in an organization, notice / back | [return] the previous page | return |
| JOB-S17 | Cases queue / next case | [next] next case in TRS-S04, or TRS-S04 when none waits; JOB-S14 shows the decision to the employer | screen ID, next |
| ORG-S02 | Sign-in, switcher / every ORG screen | [rail] organization navigation by type: ORG-S03, ORG-S08, ORG-S11, ORG-S07, REC-S01, LRN-S19, CAM-S11; closing in ORG-S07 | screen ID, rail |
| ORG-S09 | Staff home / next case | [next] next verification case, or the queue when none waits; ORG-S08 shows the decision to the organization | screen ID, next |
| ORG-S10 | Jobs, credentials, search / job, course, event, person pages | JOB-S02, LRN-S03, EVT-S02, PRO-S10 | screen ID |
| ORG-S15 | Invitation, profile / CAM-F06 workspace | CAM-S15 | screen ID |
| ORG-S18 | Notification, home / course player | LRN-S06 | screen ID |
| ORG-S20 | One invitation, privacy settings / — | [stay] saved on this screen; [return] IDN-S14 | screen ID, return, stay |
| ORG-S21 | People menu, notification with a neutral text / own interests | [stay] the own interests tab of this screen | stay |
| ORG-S23 | Reports / topic pages of other domains | REC-S18 for hiring, ORG-S17 for training, CAM-S21 for placement, LRN-S32 for courses | screen ID |
| PAY-S14 | Finance home / — | [stay] saved and approved products; PAY-S01 shows released prices | screen ID, stay |
| PAY-S15 | Finance home / — | [stay] saved rules; PAY-S02 applies them at checkout | screen ID, stay |
| PAY-S17 | Finance home / seller record | [stay] the seller record tab of this screen; PAY-S11 shows the seller their payouts | screen ID, stay |
| PAY-S18 | Finance home / chain of one payment | [stay] the chain view of one payment on this screen | stay |
| CAR-S10 | Offer page, applications / offer page | REC-S12 | screen ID |
| MNT-S17 | Staff navigation, case / case, audit | TRS-S05, TRS-S15 | screen ID |
| SKL-S06 | Job editor, internal roles / job editor | JOB-S13 | screen ID |
| ASM-S14 | Notification / next case | [next] next case; ASM-S15 asks the test taker for an explanation | screen ID, next |
| ASM-S19 | Interview page / scorecard in REC | REC-S09 scorecard | screen ID |
| ASM-S23 | Configuration / audit | TRS-S15 | screen ID |
| CRD-S09 | Notice, home / next request | [next] next request, or the empty inbox when none waits | next |
| CRD-S10 | Email / thank-you page, organization sign-up | [stay] thank-you state; ORG-S01 for organization sign-up | screen ID, stay |
| CRD-S14 | Console home / next item | [next] next item, or the desk when none waits | next |
| SOC-S02 | Settings, any block confirmation / profiles, reports of TRS | PRO-S10, TRS-S02 | screen ID |
| SOC-S10 | Article, email links / past issues | [stay] past issues on this screen; SOC-S08 | screen ID, stay |
| SOC-S11 | Hashtag, skill page, search / posts, articles, communities | SOC-S05, SOC-S08, COM-S03 | screen ID |
| MSG-S05 | Inbox, settings / PRO work preferences | PRO-S12 | screen ID |
| MSG-S07 | Message menu, warning / reference page of TRS | [stay] reference result; TRS-S02 to follow the report | screen ID, stay |
| EVT-S15 | Invitation, Presence menu / candidate follow-up in REC | REC-S04 for candidate follow-up | screen ID |
| TRS-S21 | Sign-in / every staff screen | [staff rail] by role: TRS-S04, TRS-S06, TRS-S11, TRS-S12, TRS-S14, TRS-S15, TRS-S16, TRS-S22, TRS-S25, LRN-S24, ORG-S09, CRD-S14, MNT-S17, SKL-S08, PAY-S14 to PAY-S19, PLT-S14, PLT-S27, PLT-S28, PLT-S29 | screen ID, staff rail |
| TRS-S24 | Footer / reference page | [stay] complaint reference and transparency report on this screen; TRS-S18 for policy text | screen ID, stay |
| PLT-S03 | Sign-in, switcher / any task | [any] the task of each home block (information architecture §5), for example JOB-S06, REC-S08, REC-S12, LRN-S06 or CAR-S04 | screen ID, any |
| PLT-S04 | `/`, `Ctrl+K` / object pages | JOB-S02, LRN-S03, PRO-S10, ORG-S10, SKL-S03, COM-S03, EVT-S02, MNT-S04, SOC-S05; PLT-S05 | screen ID |
| PLT-S06 | Item menu / IDN consent centre | IDN-S14 | screen ID |
| PLT-S07 | Any page / any page | [any] the screen of the chosen action; PLT-S04 when Enter finds no action | screen ID, any |
| PLT-S10 | A button that names the task / the form | [return] the form | return |
| PLT-S13 | Player, banner / the item | [return] the item | return |
| PLT-S15 | Settings / provider sign-in | [external] provider sign-in, then [return] this screen; PLT-S16 | screen ID, external, return |
| PLT-S18 | Partner app / partner app | [external] partner app callback with the grant or the refusal | external |
| PLT-S20 | JOB, REC, MNT, EVT / confirmation | [stay] confirmation step; PLT-S19 | screen ID, stay |
| PLT-S21 | Reminder, calendar / the owner's follow-up page | the owner's follow-up page: MNT-S09, REC-S09, LRN-S16 or EVT-S06 | screen ID |
| PLT-S22 | Person menu / — | [stay] saved on this screen | stay |
| PLT-S26 | App, link, push / the target | the linked screen, or PLT-S03 | screen ID |

## Exits with no fixed screen

These 12 rows exit by tag only. Each is a deliberate return, terminal, queue or external exit, not a dead end.

| Screen ID | Exit | Why no fixed screen |
|---|---|---|
| IDN-S13 | [return] the previous page | returns to the opener |
| PRO-S09 | [return] the screen that opened it | returns to the opener |
| PAY-S18 | [stay] the chain view of one payment on this screen | terminal result on the same screen |
| ASM-S22 | [return] the screen that opened it | returns to the opener |
| CRD-S09 | [next] next request, or the empty inbox when none waits | next item of a queue |
| CRD-S11 | [external] the identity provider, then [return] the screen that opened it | leaves TalentSphere with a stated return; returns to the opener |
| CRD-S12 | [stay] the dispute and its state on this screen | terminal result on the same screen |
| CRD-S14 | [next] next item, or the desk when none waits | next item of a queue |
| PLT-S09 | [return] the page before | returns to the opener |
| PLT-S13 | [return] the item | returns to the opener |
| PLT-S18 | [external] partner app callback with the grant or the refusal | leaves TalentSphere with a stated return |
| PLT-S22 | [stay] saved on this screen | terminal result on the same screen |

## Product corrections made in this pass

| Item | Finding | Change | Status |
|---|---|---|---|
| UXF-021 | SOC-S02 and TRS-S02 both claimed `/settings/safety`, and both listed blocked people; TRS-S02's "Unblock" had no action ID | SOC-S02 moved to `/settings/safety/contact` and owns the block list; TRS-S02 links to it. Information architecture §2.3 updated | PROPOSED — owner review |
| UXF-022 | PAY-S14 to PAY-S19 were reached from a "Finance home" that no screen owned; the information architecture listed `/finance` with no screen | `/finance` opens the finance section of TRS-S21; the six PAY rows name TRS-S21. Information architecture §2.6 updated | PROPOSED — owner review |
| UXF-023 | 197 edges were named only in the destination's entry half | 164 added to their source exit rows in increment 2; the other 33 leave PLT-S01 and are covered by its notification rule | RESOLVED |

## Method

1. Parse every `### XXX-Snn` section of the nine screen files and read its one navigation row in any of the three forms. `Path` rows split on `From … →`; the other two split on the first ` / `.
2. Extract screen IDs from each half and check them against the 405 headings.
3. For each row with no screen ID in a half, read the screen's route, purpose, access, sections and states, the [information architecture](INFORMATION_ARCHITECTURE.md) and the owning feature specification, then write the exact screen IDs or a tag from the table above.
4. Re-run the extraction, compare every row with `main` to confirm no screen ID was dropped, and regenerate the edge counts.

The script used for steps 1, 2 and 4 lived in the working session and is not part of the repository, because this pass changed documentation only.

## Audit boundary

- This pass checks that every row names its entries and exits. It does not validate role permissions, direct URL access, browser back behavior, deep-link restoration or rendered diagrams.
- A tag is not an edge. Tagged exits still need full transition contracts (UXF-012). `[external]` hand-offs are registered in integration specification §7.2.
- The module maps at the top of each screen file were not redrawn in this pass; they still show a subset of the edges.
- No flow moves out of DRAFT because of this audit.
