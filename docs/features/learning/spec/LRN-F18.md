# LRN-F18 Learning-tool interoperability

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let institutions and employers keep the content and systems they have |
| Users | Institution and enterprise administrators; authors; partner systems |
| User story | LRN-F18.U1 As an author, I want to import a package and see what was lost, so that I can repair it.<br>LRN-F18.U2 As a university, I want to launch courses from our own system and get grades back, so that students use one place.<br>LRN-F18.U3 As an author, I want to export my course, so that I am not locked in |
| Preconditions | `learning.interop.manage` for tools; author rights for transfers |
| Trigger | Import, export, tool registration or a launch |
| Main flow | 1. The author uploads a package.<br>2. The system scans it, reads its structure and lists what maps, what changes and what is not supported.<br>3. The author accepts; lessons are added to a draft.<br>4. For tools: the administrator registers keys, addresses and data needs; a test launch must succeed.<br>5. Learners launch with a signed message.<br>6. Results return and update the item |
| Alternative flows | Platform as the tool: the university's system launches a course; the first launch links or creates an account with the learner's agreement. Activity statements go to an organization's record store if that is switched on and the learner was told |
| Result | Draft content, export file, active tool or returned result |
| Rules | LRN-B12, LRN-B16, LRN-B17, LRN-B42 |
| Input | Packages: SCORM 1.2, SCORM 2004 4th edition, cmi5 with xAPI, Common Cartridge. Tools: LTI 1.3 with Advantage services |
| Output | Mapping report; package; launch; score |
| Permissions | `learning.interop.manage` with step-up; transfer: `learning.course.update` |
| Validation | Package up to 500 MB and 5,000 files (config); keys and addresses by `https`; signature, nonce and time of every message |
| Errors | Unreadable package: file and reason. Tool does not answer: the lesson stays open with "Try again", and the administrator is told after 5 failures in an hour (config) |
| Edge cases | A package reports 100% in 3 seconds: basis `tool_reported`, E1 at most. Same package imported twice: warning and choice. Imported video without captions blocks publishing like any other |
| Depends on | LRN-F11; PLT-F10 |
| Integrations | INT-52 |
| Screens / Data / API | LRN-S35, LRN-S36 / LRN-E23, LRN-E04 / LRN-P14, LRN-P85, LRN-P86, LRN-P87, LRN-P88, LRN-P89 |

| ID | The system must |
| --- | --- |
| LRN-F18.R1 | Import the listed package types into a draft and report each unit as mapped, changed or not supported |
| LRN-F18.R2 | Run packages in a sandboxed origin and treat all their messages as untrusted |
| LRN-F18.R3 | Act as LTI 1.3 platform and tool, with deep linking, names and roles, and grade services, each switched on separately |
| LRN-F18.R4 | Send a tool only the claims stated in its registration, and a pseudonymous ID by default |
| LRN-F18.R5 | Reject a launch or result with an invalid signature, a used nonce or a time more than 5 minutes off |
| LRN-F18.R6 | Export an author's course as Common Cartridge and as SCORM 2004, with captions, transcripts and rubrics, except items whose licence forbids it |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F18.A1 | Given a launch message used before, when it arrives again, then it is refused and logged | LRN-F18.T1 | security |
| LRN-F18.A2 | Given a package with an unsupported activity, when it is imported, then the report names it and the rest is in the draft | LRN-F18.T2 | integration |
| LRN-F18.A3 | Given a tool registered without name and email, when a learner launches it, then neither is in the message | LRN-F18.T3 | security |
| LRN-F18.A4 | Given an exported Common Cartridge, when it is imported again, then outline, texts and captions are equal | LRN-F18.T4 | integration |
