# SOC-F01 Connections and follows

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let people build a network they chose, and leave any contact at once |
| Users | All individuals; the block tools serve everyone from R1 |
| User story | SOC-F01.U1 As a professional I connect with people I know so that we can write to each other. <br>SOC-F01.U2 As a member I follow people and organizations without asking them. <br>SOC-F01.U3 As a member I block or mute someone and it takes effect everywhere |
| Preconditions | Signed in, 18 or older for connections, account not restricted |
| Trigger | "Connect", "Follow", "Mute" or "Block" on a profile, post, message, community member or suggestion |
| Main flow | 1. The person opens a profile and presses "Connect". <br>2. They may add a note of up to 300 characters. <br>3. The system checks limits, waiting time, settings and blocks. <br>4. The recipient is notified and sees the note and the shared contacts. <br>5. The recipient accepts. <br>6. Both appear in each other's connections and can write directly |
| Alternative flows | Decline, ignore, withdraw, expire. The recipient asks the sender first: the two requests become one accepted connection. Follow without connecting. Block or mute from any place. "I don't know this person" declines and offers a report |
| Result | One connection record per pair in a final state; the messaging rule follows it |
| Rules | SOC-B01, SOC-B02, SOC-B03, SOC-B04, SOC-B05, SOC-B06, SOC-B07, SOC-B08, SOC-B29 |
| Input | Target person or organization; optional note; for a block an optional report |
| Output | Connection state, connection and follow lists, block and mute list |
| Permissions | `social.connection.create` to connect and follow; `trust.report.create` to block and mute |
| Validation | Target exists and is visible; not the same person; note up to 300 characters without links |
| Errors | Limit used: "You have sent the most requests allowed for now. You can send more on {date}." Waiting time: "You can ask again on {date}." Blocked pair: the profile is not found |
| Edge cases | Two requests crossing at the same moment; block while a request is being accepted (the block wins); recipient restricted or erased; person blocks a colleague in the same organization (work threads stay, by SOC-B06) |
| Depends on | PRO-F06 |
| Integrations | INT-34; produces SOC-V01, SOC-V03; consumes PRO-V02, IDN-V02, IDN-V04 |
| Screens / Data / API | SOC-S01, SOC-S02 / SOC-E01, SOC-E02, SOC-E03, SOC-E14 / SOC-P01, SOC-P02, SOC-P03, SOC-P04, SOC-P05, SOC-P06, SOC-P07, SOC-P08, SOC-P09, SOC-P10, SOC-P11, SOC-P12, SOC-P13, SOC-P14, SOC-P15, SOC-P56 |

| ID | The system must |
| --- | --- |
| SOC-F01.R1 | Keep at most one open or accepted connection for a pair of people, whichever side asked |
| SOC-F01.R2 | Refuse a request over the limits of SOC-B02 or inside the waiting time of SOC-B03, and state the date when it becomes possible |
| SOC-F01.R3 | Turn two crossing requests into one accepted connection |
| SOC-F01.R4 | Apply every effect of SOC-B05 for reads in SOC, MSG, COM, PLT search and suggestions within 5 seconds of the block |
| SOC-F01.R5 | Never tell the other person about a decline, mute, unfollow, removal or block |
| SOC-F01.R6 | Let a person see, search and undo their own blocks and mutes in one list |
| SOC-F01.R7 | Suggest people only from shared connections, employer, institution, course, community or event, state which one, and never from contacts uploaded by others or profile views |
| SOC-F01.R8 | Let a person limit who may send them requests: anyone, people with a shared contact or organization, or nobody |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SOC-F01.A1 | Given two adults who are not connected, when A asks and B accepts, then both lists show the other and each can start a direct conversation | SOC-F01.T1 | E2E |
| SOC-F01.A2 | Given A has sent 100 requests in 7 days, when A sends another, then it is refused with the next possible date and B is not notified | SOC-F01.T2 | API |
| SOC-F01.A3 | Given A and B ask each other at the same moment, when both calls finish, then exactly one accepted connection exists | SOC-F01.T3 | integration |
| SOC-F01.A4 | Given B declined A, when A looks at sent requests, then the request shows "Sent" and its expiry date | SOC-F01.T4 | API |
| SOC-F01.A5 | Given A and B are connected and share a community, when A blocks B, then within 5 seconds B cannot find A's profile, both see "Hidden content" in the community, and the connection has ended | SOC-F01.T5 | E2E |
| SOC-F01.A6 | Given a signed-in person aged 15, when they call the connection request operation, then the answer is 403 `account_restricted` | SOC-F01.T6 | security |
