# MSG-F01 Direct conversations

Messages take no reactions.

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let two people with a relationship write privately and reliably |
| Users | All individuals aged 18 or older |
| User story | MSG-F01.U1 As a person I write to someone I know and see that it arrived. <br>MSG-F01.U2 As a person I send a file and find it later. <br>MSG-F01.U3 As a person I correct or remove what I sent |
| Preconditions | The relationship table allows direct writing |
| Trigger | "Message" on a person, or an open conversation |
| Main flow | 1. The person opens or starts the conversation. <br>2. They write text and may attach files. <br>3. The system checks the relationship, stores the message and shows "Sent". <br>4. The recipient's device confirms "Delivered". <br>5. The recipient reads and answers |
| Alternative flows | Offline: the message waits on the device with "Not sent yet". Edit within 15 minutes. Delete for me or for everyone. Mute, archive, search. No relationship: the action becomes a request (MSG-F02) |
| Result | One conversation for each pair, with ordered messages |
| Rules | MSG-B01, MSG-B06, MSG-B07, MSG-B08, MSG-B11, MSG-B12, MSG-B14, MSG-B15 |
| Input | Text, files, reply reference |
| Output | Messages in order with state; unread count; search results |
| Permissions | `messaging.message.send`; reading needs only participation |
| Validation | Text up to 5,000 characters, or at least one file |
| Errors | "Not sent. You can no longer write in this conversation." "Not sent yet. We will try again when you are online" |
| Edge cases | Two devices send at once: order is by server time and both show the same. The recipient blocks between typing and sending: the send is refused without a reason. The recipient is erased: the conversation turns read-only |
| Depends on | PLT-F06 |
| Integrations | INT-34, INT-40; produces MSG-V01; consumes SOC-V01, SOC-V03, PLT-V01, IDN-V02, IDN-V04 |
| Screens / Data / API | MSG-S01, MSG-S02, MSG-S04 / MSG-E01, MSG-E02, MSG-E03 / MSG-P01, MSG-P02, MSG-P03, MSG-P04, MSG-P05, MSG-P06, MSG-P07, MSG-P08, MSG-P09, MSG-P10, MSG-P16, MSG-P24 |

| ID | The system must |
| --- | --- |
| MSG-F01.R1 | Keep one direct conversation for each pair of people |
| MSG-F01.R2 | Store a message once when the client sends it again with the same key, and show the same order on every device |
| MSG-F01.R3 | Deliver a message to a connected recipient within 2 seconds for 95% of messages (config) and fall back to a notification |
| MSG-F01.R4 | Show "Read" only when both people allow read state |
| MSG-F01.R5 | Allow editing for 15 minutes and deletion for everyone for 24 hours, each with a visible mark |
| MSG-F01.R6 | Search only conversations the person takes part in, by word, person, file name and date |
| MSG-F01.R7 | Keep an unsent message on the device and send it once when the connection returns |
| MSG-F01.R8 | Keep message text out of logs, events, analytics and notification emails unless the person switched previews on for their own notifications |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| MSG-F01.A1 | Given two connected adults, when A sends a message, then B receives it and A sees "Delivered" | MSG-F01.T1 | E2E |
| MSG-F01.A2 | Given the network fails after sending, when the client repeats the call with the same key, then one message exists | MSG-F01.T2 | API |
| MSG-F01.A3 | Given B switched read state off, when B reads, then A sees "Delivered" and B does not see A's read state | MSG-F01.T3 | API |
| MSG-F01.A4 | Given a message 16 minutes old, when its sender edits it, then it is refused | MSG-F01.T4 | unit |
| MSG-F01.A5 | Given a person outside a conversation, when they read it by ID, then the answer is 404 | MSG-F01.T5 | security |
| MSG-F01.A6 | Given a sent message, when logs and event payloads are inspected, then no message text is present | MSG-F01.T6 | security |
