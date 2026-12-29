# Screen Flows — Social, Messaging, Communities and Events (SOC / MSG / COM / EVT)

**Status:** DRAFT · 48 source-derived screen diagrams · documentation-only.  
**Authority:** [Canonical screens](../screens/social-community-events.md), [feature specification](../../01-product/features/social-community-events.md), [Access Control](../../02-architecture/ACCESS_CONTROL.md), [Business Rules](../../01-product/BUSINESS_RULES.md).  
**Validation:** DRAFT only. Public/private visibility, contact permissions, content moderation, paid membership, ticketing, contests/judging, result publication, report/appeal and messaging need detailed policy/state review.

## Module maps

### SOC

```mermaid
flowchart TD
 SOC_S01["SOC-S01 People"]
 SOC_S02["SOC-S02 Safety and contact settings"]
 SOC_S03["SOC-S03 Feed"]
 SOC_S04["SOC-S04 Post composer"]
 SOC_S05["SOC-S05 Post"]
 SOC_S06["SOC-S06 Share an achievement"]
 SOC_S07["SOC-S07 Article editor"]
 SOC_S08["SOC-S08 Article"]
 SOC_S09["SOC-S09 Newsletter desk"]
 SOC_S10["SOC-S10 Newsletter page, confirmation and leaving"]
 SOC_S11["SOC-S11 Topic"]
 SOC_S12["SOC-S12 Organization updates desk"]
 SOC_S13["SOC-S13 Organization updates"]
 SOC_S14["SOC-S14 Creator studio"]
 SOC_S15["SOC-S15 Introductions"]
 SOC_S01 --> MSG_S04
 SOC_S01 --> SOC_S15
 SOC_S03 --> SOC_S04
 SOC_S03 --> SOC_S05
 SOC_S03 --> SOC_S08
 SOC_S03 --> SOC_S11
 SOC_S04 --> SOC_S05
 SOC_S05 --> SOC_S11
 SOC_S06 --> SOC_S05
 SOC_S07 --> SOC_S08
 SOC_S08 --> SOC_S10
 SOC_S08 --> SOC_S11
 SOC_S09 --> SOC_S07
 SOC_S09 --> SOC_S10
 SOC_S12 --> SOC_S04
 SOC_S12 --> SOC_S13
 SOC_S13 --> SOC_S05
 SOC_S14 --> SOC_S07
 SOC_S14 --> SOC_S09
 SOC_S15 --> MSG_S02
```

### MSG

```mermaid
flowchart TD
 MSG_S01["MSG-S01 Inbox"]
 MSG_S02["MSG-S02 Conversation"]
 MSG_S03["MSG-S03 Requests"]
 MSG_S04["MSG-S04 New message or group"]
 MSG_S05["MSG-S05 Message settings"]
 MSG_S06["MSG-S06 Conversation details"]
 MSG_S07["MSG-S07 Report messages"]
 MSG_S01 --> MSG_S02
 MSG_S01 --> MSG_S03
 MSG_S01 --> MSG_S04
 MSG_S01 --> MSG_S05
 MSG_S02 --> MSG_S06
 MSG_S02 --> MSG_S07
 MSG_S03 --> MSG_S02
 MSG_S04 --> MSG_S02
```

### COM

```mermaid
flowchart TD
 COM_S01["COM-S01 Communities"]
 COM_S02["COM-S02 Create a community"]
 COM_S03["COM-S03 Community home"]
 COM_S04["COM-S04 Space"]
 COM_S05["COM-S05 Thread or question"]
 COM_S06["COM-S06 New thread or question"]
 COM_S07["COM-S07 Library"]
 COM_S08["COM-S08 Moderation"]
 COM_S09["COM-S09 Community settings"]
 COM_S10["COM-S10 Members and directory"]
 COM_S11["COM-S11 Paid membership"]
 COM_S01 --> COM_S03
 COM_S01 --> COM_S02
 COM_S02 --> COM_S03
 COM_S03 --> COM_S04
 COM_S03 --> COM_S07
 COM_S03 --> COM_S08
 COM_S03 --> COM_S09
 COM_S03 --> COM_S10
 COM_S03 --> COM_S11
 COM_S04 --> COM_S05
 COM_S04 --> COM_S06
 COM_S05 --> COM_S07
 COM_S06 --> COM_S05
 COM_S08 --> COM_S05
 COM_S09 --> COM_S10
 COM_S10 --> MSG_S04
 COM_S11 --> COM_S03
```

### EVT

```mermaid
flowchart TD
 EVT_S01["EVT-S01 Events"]
 EVT_S02["EVT-S02 Event"]
 EVT_S03["EVT-S03 Register"]
 EVT_S04["EVT-S04 My events"]
 EVT_S05["EVT-S05 Event editor"]
 EVT_S06["EVT-S06 Organizer desk"]
 EVT_S07["EVT-S07 Check-in"]
 EVT_S08["EVT-S08 Live event room"]
 EVT_S09["EVT-S09 Team and entry"]
 EVT_S10["EVT-S10 Judging"]
 EVT_S11["EVT-S11 Results desk"]
 EVT_S12["EVT-S12 Contest"]
 EVT_S13["EVT-S13 Results and leaderboard"]
 EVT_S14["EVT-S14 Career fair"]
 EVT_S15["EVT-S15 Booth"]
 EVT_S01 --> EVT_S02
 EVT_S02 --> EVT_S03
 EVT_S02 --> EVT_S13
 EVT_S03 --> EVT_S04
 EVT_S04 --> EVT_S08
 EVT_S04 --> EVT_S09
 EVT_S04 --> EVT_S12
 EVT_S04 --> EVT_S14
 EVT_S05 --> EVT_S02
 EVT_S05 --> EVT_S06
 EVT_S06 --> EVT_S05
 EVT_S06 --> EVT_S07
 EVT_S06 --> EVT_S08
 EVT_S06 --> EVT_S11
 EVT_S08 --> EVT_S02
 EVT_S09 --> MSG_S02
 EVT_S09 --> EVT_S13
 EVT_S10 --> EVT_S13
 EVT_S11 --> EVT_S13
 EVT_S12 --> EVT_S13
 EVT_S13 --> SOC_S06
```

## Individual screen flows

### FLOW-SOC-S01 — SOC-S01: People

**Source:** [SOC-S01 specification](../screens/social-community-events.md#soc-s01-people)  
**Purpose:** Handle requests and keep the own network  
**Access:** Signed-in adults  
**Entry / exits:** [rail] Network, People; PLT-S01 request notification / PRO-S10, MSG-S04, SOC-S15  
**Route:** /network · **Features:** SOC-F01, SOC-F11 · **Actions:** Accept, decline, 'I don't know this person', withdraw, remove, follow, unfollow, message: SOC-P01, SOC-P03, SOC-P04, SOC-P05, SOC-P06, SOC-P07, SOC-P08, SOC-P09, SOC-P10, SOC-P56. 'Connect' opens the note dialog: SOC-P02  
**Inputs:** 1 field(s) · **Validation:** Limits of SOC-B02 and SOC-B03 with the next possible date  
**States:** Empty: 'People you connect with appear here. You can write to them directly. Find people you studied or worked with.' Decline: the card leaves with 'Declined. They won't be told' and Undo for 10 seconds (PAT-09)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Network, People; PLT-S01 request notification"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["SOC-S01 — People"]
 H --> I["User interaction: Accept, decline, 'I don't know this person', withdraw, remove, follow, unfollow, message: SOC-P01, SOC-P03, SOC-P04, SOC-P05, SOC-P06, SOC-P07, SOC-P08, SOC-P09, SOC-P10, SOC-P56. 'Connect' opens the note dialog: SOC-P02"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): PRO-S10, MSG-S04, SOC-S15"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Report, block, sanction, appeal or ownership change affects access?}
 Q -->|Yes| R["Apply canonical trust/contact policy; preserve evidence and notify only as policy allows"]
 Q -->|No| S["Continue current screen flow"]
 R --> T["Check current access and object state before further action"]
```

### FLOW-SOC-S02 — SOC-S02: Safety and contact settings

**Source:** [SOC-S02 specification](../screens/social-community-events.md#soc-s02-safety-and-contact-settings)  
**Purpose:** See and undo blocks and mutes; decide who may connect, mention or introduce  
**Access:** Everyone signed in; the block list from R1, the rest from R3  
**Entry / exits:** [person menu] settings, TRS-S02 Blocked people tab, any block confirmation / PRO-S10, TRS-S02  
**Route:** /settings/safety/contact (moved from /settings/safety, which TRS-S02 owns; UXF-021) · **Features:** SOC-F01, SOC-F02, SOC-F05, SOC-F08, SOC-F11 · **Actions:** Unblock, unmute, undo 'show less', save choices: SOC-P11, SOC-P12, SOC-P13, SOC-P14, SOC-P15, SOC-P17  
**Inputs:** 6 field(s) · **Validation:** —  
**States:** Empty: 'You haven't blocked or muted anyone. You can do both from any profile, post or message.' Block dialog lists what ends and which shared work stays open (PAT-08)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [person menu] settings, TRS-S02 Blocked people tab, any block confirmation"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["SOC-S02 — Safety and contact settings"]
 H --> I["User interaction: Unblock, unmute, undo 'show less', save choices: SOC-P11, SOC-P12, SOC-P13, SOC-P14, SOC-P15, SOC-P17"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): PRO-S10, TRS-S02"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Report, block, sanction, appeal or ownership change affects access?}
 Q -->|Yes| R["Apply canonical trust/contact policy; preserve evidence and notify only as policy allows"]
 Q -->|No| S["Continue current screen flow"]
 R --> T["Check current access and object state before further action"]
```

### FLOW-SOC-S03 — SOC-S03: Feed

**Source:** [SOC-S03 specification](../screens/social-community-events.md#soc-s03-feed)  
**Purpose:** Read a bounded list of professional updates  
**Access:** Signed in; ages 13 to 17 see 'Latest' from followed organizations only  
**Entry / exits:** [rail] Network, Feed / SOC-S04, SOC-S05, SOC-S08, SOC-S11, PRO-S10  
**Route:** /feed · **Features:** SOC-F02, SOC-F04 · **Actions:** Switch order, react, comment, repost, quote, 'Why am I seeing this?', 'Show less', mute, continue: SOC-P16, SOC-P17, SOC-P15, SOC-P24, SOC-P25, SOC-P18, SOC-P11  
**Inputs:** 0 field(s) · **Validation:** —  
**States:** Empty: 'Follow topics, people or organizations to see their updates here. Choose topics.' End: 'You are up to date. You've seen the last 60 updates.' with 'Keep reading', and links to plan and learning. Ranking failure: 'Showing latest posts'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Network, Feed"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["SOC-S03 — Feed"]
 H --> I["User interaction: Switch order, react, comment, repost, quote, 'Why am I seeing this?', 'Show less', mute, continue: SOC-P16, SOC-P17, SOC-P15, SOC-P24, SOC-P25, SOC-P18, SOC-P11"]
 I --> L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): SOC-S04, SOC-S05, SOC-S08, SOC-S11, PRO-S10"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-SOC-S04 — SOC-S04: Post composer

**Source:** [SOC-S04 specification](../screens/social-community-events.md#soc-s04-post-composer)  
**Purpose:** Write and publish a post to a known audience  
**Access:** Adults; organization editors from SOC-S12  
**Entry / exits:** Feed, share buttons, SOC-S12 / SOC-S05  
**Route:** /feed?compose=1 as a dialog; a full page on small screens · **Features:** SOC-F03, SOC-F04, SOC-F08, SOC-F09, SOC-F10 · **Actions:** Save draft, attach, preview, post, schedule: SOC-P18, SOC-P20, SOC-P44, SOC-P42, SOC-P47, SOC-P49  
**Inputs:** 15 field(s) · **Validation:** One kind of attachment; text or attachment present  
**States:** Autosave. Success: the dialog closes and 'Posted to your connections' links to the post. Held: 'We are checking this post. You'll hear from us, usually within a day'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): Feed, share buttons, SOC-S12"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["SOC-S04 — Post composer"]
 H --> I["User interaction: Save draft, attach, preview, post, schedule: SOC-P18, SOC-P20, SOC-P44, SOC-P42, SOC-P47, SOC-P49"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): SOC-S05"]
 H --> P["Back/cancel: SOC-S12"]
```

### FLOW-SOC-S05 — SOC-S05: Post

**Source:** [SOC-S05 specification](../screens/social-community-events.md#soc-s05-post)  
**Purpose:** Read a post with its history and responses  
**Access:** Anyone in the audience; public posts without sign-in  
**Entry / exits:** SOC-S03, [link] link, PLT-S01 / PRO-S10, SOC-S11, CRD-S07 proof page, PLT-S09  
**Route:** /posts/{postId} · **Features:** SOC-F03, SOC-F04, SOC-F05, SOC-F08 · **Actions:** React, vote, comment, hide a comment, edit, narrow audience, delete, remove my mention: SOC-P19, SOC-P20, SOC-P21, SOC-P22, SOC-P23, SOC-P24, SOC-P25, SOC-P26, SOC-P27, SOC-P28, SOC-P29, SOC-P45; list of the person: SOC-P57  
**Inputs:** 2 field(s) · **Validation:** Comment as SOC-S05.body  
**States:** No comments: 'No comments yet. Add what you know.' Gone: 'This post is no longer available.' Withdrawn, author only: 'Hidden because the credential it shows was revoked' with 'Remove card and post again'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): SOC-S03, [link] link, PLT-S01"]
 B --> E["Load public content; sign-in required only for protected interactions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["SOC-S05 — Post"]
 H --> I["User interaction: React, vote, comment, hide a comment, edit, narrow audience, delete, remove my mention: SOC-P19, SOC-P20, SOC-P21, SOC-P22, SOC-P23, SOC-P24, SOC-P25, SOC-P26, SOC-P27, SOC-P28, SOC-P29, SOC-P45; list of the person: SOC-P57"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform action; recheck audience, membership and moderation state"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): PRO-S10, SOC-S11, CRD-S07 proof page, PLT-S09"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-SOC-S06 — SOC-S06: Share an achievement

**Source:** [SOC-S06 specification](../screens/social-community-events.md#soc-s06-share-an-achievement)  
**Purpose:** Turn one checked result into a post, by choice  
**Access:** The adult who holds the result  
**Entry / exits:** CRD-S02, ASM-S10, PRJ-S03, PLT-S03 optional suggestion / SOC-S05  
**Route:** /feed?share={proofType}:{proofId} as a dialog · **Features:** SOC-F05 · **Actions:** SOC-P30, SOC-P31, SOC-P18, SOC-P15  
**Inputs:** 3 field(s) · **Validation:** Proof is current  
**States:** Nothing to share: 'Results you earn or prove appear here. You decide if anyone sees them.' Not valid: 'This credential is no longer valid, so it cannot be shared'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): CRD-S02, ASM-S10, PRJ-S03, PLT-S03 optional suggestion"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["SOC-S06 — Share an achievement"]
 H --> I["User interaction: SOC-P30, SOC-P31, SOC-P18, SOC-P15"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): SOC-S05"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-SOC-S07 — SOC-S07: Article editor

**Source:** [SOC-S07 specification](../screens/social-community-events.md#soc-s07-article-editor)  
**Purpose:** Write, check and publish long text  
**Access:** Adults who write; organization editors  
**Entry / exits:** Feed, SOC-S14, SOC-S12 / SOC-S08  
**Route:** /articles/new, /articles/{articleId}/edit · **Features:** SOC-F06, SOC-F10 · **Actions:** SOC-P32, SOC-P33, SOC-P34, SOC-P49, SOC-P51  
**Inputs:** 12 field(s) · **Validation:** On publish; drafts accept anything  
**States:** Autosave (PAT-05); conflict view (PAT-23). Success: 'Published' with the address to copy

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): Feed, SOC-S14, SOC-S12"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["SOC-S07 — Article editor"]
 H --> I["User interaction: SOC-P32, SOC-P33, SOC-P34, SOC-P49, SOC-P51"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): SOC-S08"]
 H --> P["Back/cancel: SOC-S14, SOC-S12"]
```

### FLOW-SOC-S08 — SOC-S08: Article

**Source:** [SOC-S08 specification](../screens/social-community-events.md#soc-s08-article)  
**Purpose:** Read an article and judge its basis  
**Access:** Public or members, by audience  
**Entry / exits:** PLT-S04, SOC-S03, SOC-S11, [email] / SOC-S10, PRO-S10, SOC-S11  
**Route:** /articles/{articleId}/{slug} · **Features:** SOC-F06, SOC-F04, SOC-F07 · **Actions:** SOC-P35, SOC-P24, SOC-P26, SOC-P27, SOC-P39  
**Inputs:** 0 field(s) · **Validation:** —  
**States:** Unpublished: 'not found'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PLT-S04, SOC-S03, SOC-S11, [email]"]
 B --> E["Load public content; sign-in required only for protected interactions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["SOC-S08 — Article"]
 H --> I["User interaction: SOC-P35, SOC-P24, SOC-P26, SOC-P27, SOC-P39"]
 I --> NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform action; recheck audience, membership and moderation state"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): SOC-S10, PRO-S10, SOC-S11"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-SOC-S09 — SOC-S09: Newsletter desk

**Source:** [SOC-S09 specification](../screens/social-community-events.md#soc-s09-newsletter-desk)  
**Purpose:** Set up a newsletter and send issues  
**Access:** social.newsletter.publish  
**Entry / exits:** SOC-S14, SOC-S12 / SOC-S07, SOC-S10  
**Route:** /create/newsletters, /create/newsletters/{newsletterId}; organizations /o/{orgHandle}/page/newsletters/{newsletterId} · **Features:** SOC-F07 · **Actions:** Create, change, pause, close, test, send: SOC-P36, SOC-P37, SOC-P38  
**Inputs:** 5 field(s) · **Validation:** One issue a day  
**States:** Empty: 'Send your articles to people who ask for them. Create a newsletter.' Send dialog: 'Send to {n} subscribers? Emails can't be called back.' Progress by PAT-25

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): SOC-S14, SOC-S12"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["SOC-S09 — Newsletter desk"]
 H --> I["User interaction: Create, change, pause, close, test, send: SOC-P36, SOC-P37, SOC-P38"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): SOC-S07, SOC-S10"]
 H --> P["Back/cancel: SOC-S14, SOC-S12"]
```

### FLOW-SOC-S10 — SOC-S10: Newsletter page, confirmation and leaving

**Source:** [SOC-S10 specification](../screens/social-community-events.md#soc-s10-newsletter-page-confirmation-and-leaving)  
**Purpose:** Subscribe with proof of consent, and leave with one press  
**Access:** Everyone, without account  
**Entry / exits:** SOC-S08, [email] newsletter links / [stay] past issues on this screen; SOC-S08  
**Route:** /newsletters/{newsletterSlug}, /newsletters/confirm, /newsletters/leave · **Features:** SOC-F07 · **Actions:** SOC-P58, SOC-P39, SOC-P40, SOC-P41  
**Inputs:** 2 field(s) · **Validation:** Address form only  
**States:** After subscribing: 'Check your inbox to confirm. The link works for 7 days.' Old link: 'This link has ended. Subscribe again.' Left: 'You're unsubscribed. No more issues will be sent.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): SOC-S08, [email] newsletter links"]
 B --> E["Load public content; sign-in required only for protected interactions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["SOC-S10 — Newsletter page, confirmation and leaving"]
 H --> I["User interaction: SOC-P58, SOC-P39, SOC-P40, SOC-P41"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform action; recheck audience, membership and moderation state"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): [stay] past issues on this screen; SOC-S08"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-SOC-S11 — SOC-S11: Topic

**Source:** [SOC-S11 specification](../screens/social-community-events.md#soc-s11-topic)  
**Purpose:** Read and follow one subject  
**Access:** Everyone; public items when signed out  
**Entry / exits:** SOC-S05 hashtag, SKL-S03, PLT-S04 / SOC-S05, SOC-S08, COM-S03  
**Route:** /topics/{topicSlug} · **Features:** SOC-F08 · **Actions:** SOC-P42, SOC-P43, SOC-P08, SOC-P09  
**Inputs:** 0 field(s) · **Validation:** —  
**States:** Empty: 'Nothing has been published on this topic yet. Write the first post.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): SOC-S05 hashtag, SKL-S03, PLT-S04"]
 B --> E["Load public content; sign-in required only for protected interactions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["SOC-S11 — Topic"]
 H --> I["User interaction: SOC-P42, SOC-P43, SOC-P08, SOC-P09"]
 I --> NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform action; recheck audience, membership and moderation state"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): SOC-S05, SOC-S08, COM-S03"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-SOC-S12 — SOC-S12: Organization updates desk

**Source:** [SOC-S12 specification](../screens/social-community-events.md#soc-s12-organization-updates-desk)  
**Purpose:** Prepare, approve and follow organization posts  
**Access:** social.org_update.manage; publishing social.org_update.publish  
**Entry / exits:** [rail] Presence / SOC-S04, SOC-S13, SOC-S07, SOC-S09  
**Route:** /o/{orgHandle}/page/updates · **Features:** SOC-F09 · **Actions:** New, edit, approve, return with a comment, remove: SOC-P46, SOC-P47, SOC-P59, SOC-P20, SOC-P21  
**Inputs:** 1 field(s) · **Validation:** Approver differs from the editor  
**States:** Empty: 'Updates you publish appear on your page and in your followers' feeds. Write an update.' Not verified: 'Your organization must be verified before it can publish updates. Start verification'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Presence"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["SOC-S12 — Organization updates desk"]
 H --> I["User interaction: New, edit, approve, return with a comment, remove: SOC-P46, SOC-P47, SOC-P59, SOC-P20, SOC-P21"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): SOC-S04, SOC-S13, SOC-S07, SOC-S09"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-SOC-S13 — SOC-S13: Organization updates

**Source:** [SOC-S13 specification](../screens/social-community-events.md#soc-s13-organization-updates)  
**Purpose:** Read an organization's posts and follow it  
**Access:** Everyone  
**Entry / exits:** ORG-S10 / SOC-S05  
**Route:** /organizations/{orgHandle}#updates, a section of ORG's page · **Features:** SOC-F09 · **Actions:** SOC-P48, SOC-P08, SOC-P09, SOC-P11  
**Inputs:** 0 field(s) · **Validation:** —  
**States:** Empty: 'No updates yet. Follow to hear when there is one.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): ORG-S10"]
 B --> E["Load public content; sign-in required only for protected interactions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["SOC-S13 — Organization updates"]
 H --> I["User interaction: SOC-P48, SOC-P08, SOC-P09, SOC-P11"]
 I --> NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform action; recheck audience, membership and moderation state"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): SOC-S05"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-SOC-S14 — SOC-S14: Creator studio

**Source:** [SOC-S14 specification](../screens/social-community-events.md#soc-s14-creator-studio)  
**Purpose:** Plan content and learn from its use  
**Access:** creator capability  
**Entry / exits:** IDN-S09 context switcher / SOC-S07, SOC-S09, PAY-S11  
**Route:** /create, /create/posts, /create/articles, /create/audience · **Features:** SOC-F10 · **Actions:** SOC-P49, SOC-P50, SOC-P51  
**Inputs:** 2 field(s) · **Validation:** Schedule limits of SOC-S04  
**States:** Empty: 'Your drafts and planned posts appear here. Write an article.' Small group: 'Not enough people yet'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): IDN-S09 context switcher"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["SOC-S14 — Creator studio"]
 H --> I["User interaction: SOC-P49, SOC-P50, SOC-P51"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): SOC-S07, SOC-S09, PAY-S11"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-SOC-S15 — SOC-S15: Introductions

**Source:** [SOC-S15 specification](../screens/social-community-events.md#soc-s15-introductions)  
**Purpose:** Ask for, pass on and answer introductions  
**Access:** Adults; the three people concerned  
**Entry / exits:** Profile, SOC-S01 / MSG-S02  
**Route:** /network/introductions; the request form opens on a profile · **Features:** SOC-F11 · **Actions:** SOC-P52, SOC-P53, SOC-P54, SOC-P55, SOC-P60  
**Inputs:** 4 field(s) · **Validation:** Limits of SOC-B28  
**States:** Empty: 'Ask someone you both know to introduce you. Open a profile to start.' Refused or silent: 'Not possible at this time' after expiry

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): Profile, SOC-S01"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["SOC-S15 — Introductions"]
 H --> I["User interaction: SOC-P52, SOC-P53, SOC-P54, SOC-P55, SOC-P60"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): MSG-S02"]
 H --> P["Back/cancel: SOC-S01"]
```

### FLOW-MSG-S01 — MSG-S01: Inbox

**Source:** [MSG-S01 specification](../screens/social-community-events.md#msg-s01-inbox)  
**Purpose:** Find the conversation that needs an answer  
**Access:** Everyone; organization side with messaging.org_thread.read  
**Entry / exits:** [header] messages / MSG-S02, MSG-S03, MSG-S04, MSG-S05  
**Route:** /messages; organization side /o/{orgHandle}/messages · **Features:** MSG-F01, MSG-F03 · **Actions:** Open, mute, archive, search: MSG-P01, MSG-P09, MSG-P10  
**Inputs:** 0 field(s) · **Validation:** Search from 2 characters  
**States:** Empty: 'Your conversations appear here. Apply for a job, book a mentor or write to someone you know.' Offline: last list with its time

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [header] messages"]
 B --> C{"Signed in, and the inbox is the viewer own or covered by messaging.org_thread.read?"}
 C -->|No| D["Deny safely; disclose no conversation or setting"]
 C -->|Yes| E["Load the viewer own data and current permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["MSG-S01 — Inbox"]
 H --> I["User interaction: Open, mute, archive, search: MSG-P01, MSG-P09, MSG-P10"]
 I --> L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): MSG-S02, MSG-S03, MSG-S04, MSG-S05"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-MSG-S02 — MSG-S02: Conversation

**Source:** [MSG-S02 specification](../screens/social-community-events.md#msg-s02-conversation)  
**Purpose:** Read and write in one conversation  
**Access:** Participants  
**Entry / exits:** MSG-S01, JOB-S06, MNT-S07, FRL-S10, LRN-S03, EVT-S02 / the linked record, MSG-S06, MSG-S07  
**Route:** /messages/{conversationId} · **Features:** MSG-F01, MSG-F03, MSG-F04, MSG-F05 · **Actions:** Send, reply, edit, delete, open link, show a collapsed message, report: MSG-P03, MSG-P04, MSG-P05, MSG-P06, MSG-P07, MSG-P08, MSG-P17, MSG-P23, MSG-P24  
**Inputs:** 2 field(s) · **Validation:** As the fields  
**States:** Read-only: 'This conversation is closed because the application ended on {date}.' Warning: 'Employers don't ask for money. Don't pay to get a job. Report this.' Not sent: 'Not sent yet. We will try again when you are online'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): MSG-S01, JOB-S06, MNT-S07, FRL-S10, LRN-S03, EVT-S02"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["MSG-S02 — Conversation"]
 H --> I["User interaction: Send, reply, edit, delete, open link, show a collapsed message, report: MSG-P03, MSG-P04, MSG-P05, MSG-P06, MSG-P07, MSG-P08, MSG-P17, MSG-P23, MSG-P24"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): the linked record, MSG-S06, MSG-S07"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Report, block, sanction, appeal or ownership change affects access?}
 Q -->|Yes| R["Apply canonical trust/contact policy; preserve evidence and notify only as policy allows"]
 Q -->|No| S["Continue current screen flow"]
 R --> T["Check current access and object state before further action"]
```

### FLOW-MSG-S03 — MSG-S03: Requests

**Source:** [MSG-S03 specification](../screens/social-community-events.md#msg-s03-requests)  
**Purpose:** Decide on writing from people without a relationship  
**Access:** Adults  
**Entry / exits:** MSG-S01 / MSG-S02  
**Route:** /messages/requests · **Features:** MSG-F02 · **Actions:** Accept, decline, decline and block, report, take back: MSG-P11, MSG-P12, MSG-P13, MSG-P25, MSG-P26  
**Inputs:** 0 field(s) · **Validation:** —  
**States:** Empty: 'People you don't know can ask to write to you. Their first message waits here until you decide.' Note above the buttons: 'They won't know that you have read this'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): MSG-S01"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["MSG-S03 — Requests"]
 H --> I["User interaction: Accept, decline, decline and block, report, take back: MSG-P11, MSG-P12, MSG-P13, MSG-P25, MSG-P26"]
 I --> L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): MSG-S02"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Report, block, sanction, appeal or ownership change affects access?}
 Q -->|Yes| R["Apply canonical trust/contact policy; preserve evidence and notify only as policy allows"]
 Q -->|No| S["Continue current screen flow"]
 R --> T["Check current access and object state before further action"]
```

### FLOW-MSG-S04 — MSG-S04: New message or group

**Source:** [MSG-S04 specification](../screens/social-community-events.md#msg-s04-new-message-or-group)  
**Purpose:** Start a conversation, a request or a group  
**Access:** Adults  
**Entry / exits:** PRO-S10 Message, MSG-S01 / MSG-S02  
**Route:** /messages/new?to={handle} · **Features:** MSG-F01, MSG-F02, MSG-F04 · **Actions:** MSG-P16, MSG-P02, MSG-P18  
**Inputs:** 3 field(s) · **Validation:** Mode from MSG-P16 decides the limits  
**States:** None possible: 'This person does not take message requests.' Limit used: 'You can send more requests tomorrow'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PRO-S10 Message, MSG-S01"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["MSG-S04 — New message or group"]
 H --> I["User interaction: MSG-P16, MSG-P02, MSG-P18"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): MSG-S02"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Report, block, sanction, appeal or ownership change affects access?}
 Q -->|Yes| R["Apply canonical trust/contact policy; preserve evidence and notify only as policy allows"]
 Q -->|No| S["Continue current screen flow"]
 R --> T["Check current access and object state before further action"]
```

### FLOW-MSG-S05 — MSG-S05: Message settings

**Source:** [MSG-S05 specification](../screens/social-community-events.md#msg-s05-message-settings)  
**Purpose:** Decide who may write and what others see  
**Access:** Everyone; fixed and explained for ages 13 to 17  
**Entry / exits:** MSG-S01, [person menu] settings / PRO-S12  
**Route:** /settings/privacy#messages · **Features:** MSG-F02 · **Actions:** MSG-P14, MSG-P15  
**Inputs:** 5 field(s) · **Validation:** Recruiter messages need open-to-work  
**States:** Saved line beside each change

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): MSG-S01, [person menu] settings"]
 B --> C{"Signed in, with their own settings?"}
 C -->|No| D["Deny safely; disclose no conversation or setting"]
 C -->|Yes| E["Load the viewer own data and current permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["MSG-S05 — Message settings"]
 H --> I["User interaction: MSG-P14, MSG-P15"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): PRO-S12"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Report, block, sanction, appeal or ownership change affects access?}
 Q -->|Yes| R["Apply canonical trust/contact policy; preserve evidence and notify only as policy allows"]
 Q -->|No| S["Continue current screen flow"]
 R --> T["Check current access and object state before further action"]
```

### FLOW-MSG-S06 — MSG-S06: Conversation details

**Source:** [MSG-S06 specification](../screens/social-community-events.md#msg-s06-conversation-details)  
**Purpose:** See people, files and rules of a conversation  
**Access:** Participants; changes for group administrators  
**Entry / exits:** MSG-S02 / PRO-S10; the linked record, for example JOB-S06, REC-S04, FRL-S10 or MNT-S07  
**Route:** /messages/{conversationId}/details · **Features:** MSG-F03, MSG-F04 · **Actions:** MSG-P09, MSG-P19, MSG-P20, MSG-P21, MSG-P26  
**Inputs:** 3 field(s) · **Validation:** 50 members  
**States:** Leaving asks once: 'Leave this group? You won't see new messages.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): MSG-S02"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["MSG-S06 — Conversation details"]
 H --> I["User interaction: MSG-P09, MSG-P19, MSG-P20, MSG-P21, MSG-P26"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): PRO-S10; the linked record, for example JOB-S06, REC-S04, FRL-S10 or MNT-S07"]
 H --> P["Back/cancel: MSG-S02"]
```

### FLOW-MSG-S07 — MSG-S07: Report messages

**Source:** [MSG-S07 specification](../screens/social-community-events.md#msg-s07-report-messages)  
**Purpose:** Send exactly the needed evidence  
**Access:** Present and former participants  
**Entry / exits:** MSG-S02 message menu, MSG-S02 warning / [stay] reference result; TRS-S02 to follow the report  
**Route:** Dialog on MSG-S02 · **Features:** MSG-F05 · **Actions:** MSG-P22, SOC-P11  
**Inputs:** 5 field(s) · **Validation:** 1 to 50 messages  
**States:** Success: 'Reported. Reference {ref}. They won't be told who reported them.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): MSG-S02 message menu, MSG-S02 warning"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["MSG-S07 — Report messages"]
 H --> I["User interaction: MSG-P22, SOC-P11"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): [stay] reference result; TRS-S02 to follow the report"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Report, block, sanction, appeal or ownership change affects access?}
 Q -->|Yes| R["Apply canonical trust/contact policy; preserve evidence and notify only as policy allows"]
 Q -->|No| S["Continue current screen flow"]
 R --> T["Check current access and object state before further action"]
```

### FLOW-COM-S01 — COM-S01: Communities

**Source:** [COM-S01 specification](../screens/social-community-events.md#com-s01-communities)  
**Purpose:** Find a community, or return to an own one  
**Access:** Everyone; ages 13 to 17 see those of their institution and courses only  
**Entry / exits:** [rail] Network, Communities; PLT-S04, SKL-S03 / COM-S03, COM-S02  
**Route:** /communities · **Features:** COM-F01 · **Actions:** COM-P01  
**Inputs:** 0 field(s) · **Validation:** —  
**States:** Empty: 'Communities are places to ask and share. Find one for a skill you are learning.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Network, Communities; PLT-S04, SKL-S03"]
 B --> E["Load public content; sign-in required only for protected interactions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["COM-S01 — Communities"]
 H --> I["User interaction: COM-P01"]
 I --> NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform action; recheck audience, membership and moderation state"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): COM-S03, COM-S02"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-COM-S02 — COM-S02: Create a community

**Source:** [COM-S02 specification](../screens/social-community-events.md#com-s02-create-a-community)  
**Purpose:** Set purpose, type and rules  
**Access:** community.community.create  
**Entry / exits:** COM-S01, organization Presence / COM-S03 with the list 'Before others can find it'  
**Route:** /communities/new; /o/{orgHandle}/communities/new · **Features:** COM-F01 · **Actions:** COM-P02, COM-P11  
**Inputs:** 8 field(s) · **Validation:** COM-B02; address checked while typing  
**States:** Success: 'Your community is a draft. Write 3 threads, then list it.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): COM-S01, organization Presence"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["COM-S02 — Create a community"]
 H --> I["User interaction: COM-P02, COM-P11"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): COM-S03 with the list 'Before others can find it'"]
 H --> P["Back/cancel: COM-S01"]
```

### FLOW-COM-S03 — COM-S03: Community home

**Source:** [COM-S03 specification](../screens/social-community-events.md#com-s03-community-home)  
**Purpose:** Judge a community before joining; see what is new after  
**Access:** By type  
**Entry / exits:** COM-S01, invitation / COM-S04, COM-S07, COM-S08, COM-S09, COM-S10, COM-S11, EVT-S02 for events, EVT-S05  
**Route:** /communities/{communitySlug} · **Features:** COM-F01, COM-F02 · **Actions:** Join, ask, accept or decline an invitation, leave, notification level: COM-P03, COM-P07, COM-P10, COM-P12, COM-P36  
**Inputs:** 4 field(s) · **Validation:** Rules accepted  
**States:** Requested: 'Your request was sent. You'll hear when a moderator answers.' Barred: 'You can join again on {date}.' Archived: 'This community is closed. You can still read it'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): COM-S01, invitation"]
 B --> C{"Is it true that the community type lets this viewer see it?"}
 C -->|No| D["Show not found or unavailable; disclose nothing"]
 C -->|Yes| E["Load public content; sign-in required only for protected actions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["COM-S03 — Community home"]
 H --> I["User interaction: Join, ask, accept or decline an invitation, leave, notification level: COM-P03, COM-P07, COM-P10, COM-P12, COM-P36"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform action; recheck audience, membership and moderation state"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): COM-S04, COM-S07, COM-S08, COM-S09, COM-S10, COM-S11, EVT-S02 for events, EVT-S05"]
 H --> P["Back/cancel: COM-S01"]
```

### FLOW-COM-S04 — COM-S04: Space

**Source:** [COM-S04 specification](../screens/social-community-events.md#com-s04-space)  
**Purpose:** Scan threads or questions  
**Access:** As the community  
**Entry / exits:** COM-S03 / COM-S05, COM-S06  
**Route:** /communities/{communitySlug}/spaces/{spaceId} · **Features:** COM-F02, COM-F03 · **Actions:** COM-P15, COM-P12  
**Inputs:** 0 field(s) · **Validation:** —  
**States:** Empty questions: 'No questions yet. Ask the first one.' Announcements for members: no write button, 'Moderators write here'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): COM-S03"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["COM-S04 — Space"]
 H --> I["User interaction: COM-P15, COM-P12"]
 I --> L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): COM-S05, COM-S06"]
 H --> P["Back/cancel: COM-S03"]
```

### FLOW-COM-S05 — COM-S05: Thread or question

**Source:** [COM-S05 specification](../screens/social-community-events.md#com-s05-thread-or-question)  
**Purpose:** Read, answer, vote and accept  
**Access:** As the community  
**Entry / exits:** COM-S04, search, notification / COM-S07, skill page  
**Route:** /communities/{communitySlug}/threads/{threadId} · **Features:** COM-F02, COM-F03, COM-F05 · **Actions:** Reply, vote, accept, edit, delete, add to library, moderate, report: COM-P17, COM-P18, COM-P19, COM-P20, COM-P21, COM-P22, COM-P23, COM-P24, COM-P25, COM-P26, COM-P28, COM-P31  
**Inputs:** 4 field(s) · **Validation:** As the fields  
**States:** Locked: 'This thread is locked. You can read it but not reply.' Answerer after acceptance: 'Your answer was accepted. Count accepted answers as skill evidence?' with Yes and Not now

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): COM-S04, search, notification"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["COM-S05 — Thread or question"]
 H --> I["User interaction: Reply, vote, accept, edit, delete, add to library, moderate, report: COM-P17, COM-P18, COM-P19, COM-P20, COM-P21, COM-P22, COM-P23, COM-P24, COM-P25, COM-P26, COM-P28, COM-P31"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): COM-S07, skill page"]
 H --> P["Back/cancel: COM-S04"]
 H --> Q{Report, block, sanction, appeal or ownership change affects access?}
 Q -->|Yes| R["Apply canonical trust/contact policy; preserve evidence and notify only as policy allows"]
 Q -->|No| S["Continue current screen flow"]
 R --> T["Check current access and object state before further action"]
```

### FLOW-COM-S06 — COM-S06: New thread or question

**Source:** [COM-S06 specification](../screens/social-community-events.md#com-s06-new-thread-or-question)  
**Purpose:** Write a thread that can be answered  
**Access:** Members, by the space's rule  
**Entry / exits:** COM-S04 / COM-S05  
**Route:** /communities/{communitySlug}/spaces/{spaceId}/new · **Features:** COM-F02, COM-F03 · **Actions:** COM-P16, COM-P15  
**Inputs:** 4 field(s) · **Validation:** As the fields  
**States:** Autosave. Similar found: 'These may already answer you'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): COM-S04"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["COM-S06 — New thread or question"]
 H --> I["User interaction: COM-P16, COM-P15"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): COM-S05"]
 H --> P["Back/cancel: COM-S04"]
```

### FLOW-COM-S07 — COM-S07: Library

**Source:** [COM-S07 specification](../screens/social-community-events.md#com-s07-library)  
**Purpose:** Find and curate lasting resources  
**Access:** As the community; curating with community.library.manage  
**Entry / exits:** COM-S03, COM-S05 / COM-S05 source thread  
**Route:** /communities/{communitySlug}/library, /library/{itemId} below it · **Features:** COM-F04 · **Actions:** COM-P27, COM-P28, COM-P29  
**Inputs:** 8 field(s) · **Validation:** As the fields  
**States:** Empty: 'The best guides and answers are kept here. Propose one.' Proposal sent: 'A curator will look at it'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): COM-S03, COM-S05"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["COM-S07 — Library"]
 H --> I["User interaction: COM-P27, COM-P28, COM-P29"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): COM-S05 source thread"]
 H --> P["Back/cancel: COM-S03, COM-S05"]
```

### FLOW-COM-S08 — COM-S08: Moderation

**Source:** [COM-S08 specification](../screens/social-community-events.md#com-s08-moderation)  
**Purpose:** Decide reports by the community's rules  
**Access:** community.content.moderate  
**Entry / exits:** COM-S03, notification / COM-S05  
**Route:** /communities/{communitySlug}/moderation · **Features:** COM-F05 · **Actions:** COM-P30, COM-P31, COM-P32, COM-P33, COM-P37, COM-P39  
**Inputs:** 5 field(s) · **Validation:** Rule and reason for each action  
**States:** Empty: 'No open reports. New ones appear here with the time left to answer.' Serious: 'Our safety team is handling this. The content is hidden.' Second decider: '{Name} already decided this'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): COM-S03, notification"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["COM-S08 — Moderation"]
 H --> I["User interaction: COM-P30, COM-P31, COM-P32, COM-P33, COM-P37, COM-P39"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): COM-S05"]
 H --> P["Back/cancel: COM-S03"]
 H --> Q{Report, block, sanction, appeal or ownership change affects access?}
 Q -->|Yes| R["Apply canonical trust/contact policy; preserve evidence and notify only as policy allows"]
 Q -->|No| S["Continue current screen flow"]
 R --> T["Check current access and object state before further action"]
```

### FLOW-COM-S09 — COM-S09: Community settings

**Source:** [COM-S09 specification](../screens/social-community-events.md#com-s09-community-settings)  
**Purpose:** Keep rules, spaces, roles, plan and life cycle  
**Access:** community.community.manage; plan community.plan.manage; figures community.analytics.read; transfer and archive: owner  
**Entry / exits:** COM-S03 / COM-S10, PAY seller account  
**Route:** /communities/{communitySlug}/settings · **Features:** COM-F01, COM-F02, COM-F06, COM-F07 · **Actions:** COM-P04, COM-P05, COM-P06, COM-P11, COM-P13, COM-P14, COM-P34, COM-P38  
**Inputs:** 11 field(s) · **Validation:** A change from private to public states 'Older threads stay visible to members only'  
**States:** Listing refused: the missing items as a list. Transfer: 'Waiting for {name} to accept'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): COM-S03"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["COM-S09 — Community settings"]
 H --> I["User interaction: COM-P04, COM-P05, COM-P06, COM-P11, COM-P13, COM-P14, COM-P34, COM-P38"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): COM-S10, PAY seller account"]
 H --> P["Back/cancel: COM-S03"]
```

### FLOW-COM-S10 — COM-S10: Members and directory

**Source:** [COM-S10 specification](../screens/social-community-events.md#com-s10-members-and-directory)  
**Purpose:** See members, handle requests and roles; find fellow graduates  
**Access:** Members; requests and roles with community.member.manage  
**Entry / exits:** COM-S03 / profiles, MSG-S04  
**Route:** /communities/{communitySlug}/members · **Features:** COM-F01, COM-F06 · **Actions:** COM-P08, COM-P09, COM-P31, COM-P35, COM-P36  
**Inputs:** 3 field(s) · **Validation:** Reason for the expert role  
**States:** Empty requests: 'No one is waiting.' Empty directory: 'Members choose to appear here. Choose what others see about you.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): COM-S03"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["COM-S10 — Members and directory"]
 H --> I["User interaction: COM-P08, COM-P09, COM-P31, COM-P35, COM-P36"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): profiles, MSG-S04"]
 H --> P["Back/cancel: COM-S03"]
 H --> Q{Report, block, sanction, appeal or ownership change affects access?}
 Q -->|Yes| R["Apply canonical trust/contact policy; preserve evidence and notify only as policy allows"]
 Q -->|No| S["Continue current screen flow"]
 R --> T["Check current access and object state before further action"]
```

### FLOW-COM-S11 — COM-S11: Paid membership

**Source:** [COM-S11 specification](../screens/social-community-events.md#com-s11-paid-membership)  
**Purpose:** Decide with full facts, pay, and leave as easily  
**Access:** Adults  
**Entry / exits:** COM-S03 / PAY checkout, COM-S03  
**Route:** /communities/{communitySlug}/membership · **Features:** COM-F07 · **Actions:** COM-P40; cancelling in PAY  
**Inputs:** 1 field(s) · **Validation:** One period chosen  
**States:** After payment: 'Confirming payment. This can take a minute.' Cancelled: 'You have access until {date}'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): COM-S03"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["COM-S11 — Paid membership"]
 H --> I["User interaction: COM-P40; cancelling in PAY"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): PAY checkout, COM-S03"]
 H --> P["Back/cancel: COM-S03"]
 H --> Q{Report, block, sanction, appeal or ownership change affects access?}
 Q -->|Yes| R["Apply canonical trust/contact policy; preserve evidence and notify only as policy allows"]
 Q -->|No| S["Continue current screen flow"]
 R --> T["Check current access and object state before further action"]
```

### FLOW-EVT-S01 — EVT-S01: Events

**Source:** [EVT-S01 specification](../screens/social-community-events.md#evt-s01-events)  
**Purpose:** Find an event by subject, date and place  
**Access:** Everyone  
**Entry / exits:** [rail] Network, Events; PLT-S04 / EVT-S02, EVT-S04  
**Route:** /events · **Features:** EVT-F01 · **Actions:** EVT-P01  
**Inputs:** 0 field(s) · **Validation:** —  
**States:** Empty: 'No events match. Clear filters, or follow a topic to hear of new ones.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Network, Events; PLT-S04"]
 B --> E["Load public content; sign-in required only for protected interactions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["EVT-S01 — Events"]
 H --> I["User interaction: EVT-P01"]
 I --> NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform action; recheck audience, membership and moderation state"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): EVT-S02, EVT-S04"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-EVT-S02 — EVT-S02: Event

**Source:** [EVT-S02 specification](../screens/social-community-events.md#evt-s02-event)  
**Purpose:** Decide whether to take part  
**Access:** By audience  
**Entry / exits:** EVT-S01, feed, community / EVT-S03, EVT-S13, ORG-S10 organizer, MSG-S02  
**Route:** /events/{eventId}/{slug} · **Features:** EVT-F01, EVT-F02 · **Actions:** Register, add to calendar, ask a question of the organizer: EVT-P03, EVT-P12  
**Inputs:** 0 field(s) · **Validation:** —  
**States:** Changed: 'The start moved from {a} to {b}. You can cancel for a full refund until {date}.' Cancelled: 'This event was cancelled. Paid tickets are refunded in full.' Past: 'This event has ended' and similar ones

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): EVT-S01, feed, community"]
 B --> C{"Is it true that the viewer is in the event audience?"}
 C -->|No| D["Show not found or unavailable; disclose nothing"]
 C -->|Yes| E["Load public content; sign-in required only for protected actions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["EVT-S02 — Event"]
 H --> I["User interaction: Register, add to calendar, ask a question of the organizer: EVT-P03, EVT-P12"]
 I --> NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform action; recheck audience, membership and moderation state"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): EVT-S03, EVT-S13, ORG-S10 organizer, MSG-S02"]
 H --> P["Back/cancel: EVT-S01"]
```

### FLOW-EVT-S03 — EVT-S03: Register

**Source:** [EVT-S03 specification](../screens/social-community-events.md#evt-s03-register)  
**Purpose:** Get a place, free or paid  
**Access:** Signed in; ages 13 to 17 by EVT-B28  
**Entry / exits:** EVT-S02, offer message / PAY-S02 checkout, EVT-S04, PLT-S20  
**Route:** /events/{eventId}/{slug}/register · **Features:** EVT-F02 · **Actions:** EVT-P12, EVT-P15, EVT-P61  
**Inputs:** 5 field(s) · **Validation:** As the fields  
**States:** Full: 'All places are taken. Join the waiting list? We offer free places in order.' Hold ended: 'Your seat was held until {time}. Choose again.' Success: 'You're registered' with calendar and ticket

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): EVT-S02, offer message"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["EVT-S03 — Register"]
 H --> I["User interaction: EVT-P12, EVT-P15, EVT-P61"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): PAY-S02 checkout, EVT-S04, PLT-S20"]
 H --> P["Back/cancel: EVT-S02"]
```

### FLOW-EVT-S04 — EVT-S04: My events

**Source:** [EVT-S04 specification](../screens/social-community-events.md#evt-s04-my-events)  
**Purpose:** Tickets, joining, cancelling, record  
**Access:** The registered person  
**Entry / exits:** EVT-S01, calendar / EVT-S08, EVT-S09, EVT-S12, EVT-S14  
**Route:** /events?mine=1, /events/{eventId}/{slug}/ticket · **Features:** EVT-F02, EVT-F03 · **Actions:** EVT-P13, EVT-P14, EVT-P15, EVT-P21, EVT-P58  
**Inputs:** 0 field(s) · **Validation:** Dispute text 20 to 500  
**States:** Empty: 'Events you register for appear here with your ticket. Find an event.' Cancel dialog shows the exact refund

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): EVT-S01, calendar"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["EVT-S04 — My events"]
 H --> I["User interaction: EVT-P13, EVT-P14, EVT-P15, EVT-P21, EVT-P58"]
 I --> L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): EVT-S08, EVT-S09, EVT-S12, EVT-S14"]
 H --> P["Back/cancel: EVT-S01"]
```

### FLOW-EVT-S05 — EVT-S05: Event editor

**Source:** [EVT-S05 specification](../screens/social-community-events.md#evt-s05-event-editor)  
**Purpose:** Prepare, check and publish  
**Access:** events.event.manage; publish events.event.publish  
**Entry / exits:** [rail] Presence, COM-S03 / EVT-S02, EVT-S06  
**Route:** /o/{orgHandle}/events/new, /o/{orgHandle}/events/{eventId}/edit; personal host /communities/{communitySlug}/events/new · **Features:** EVT-F01, EVT-F02, EVT-F05, EVT-F06, EVT-F08 · **Actions:** EVT-P02, EVT-P04, EVT-P05, EVT-P08, EVT-P09, EVT-P10, EVT-P11, EVT-P52, EVT-P55  
**Inputs:** 36 field(s) · **Validation:** Full check on publish  
**States:** Autosave for drafts. After publishing, a change of time says '{n} people will be told' before saving

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Presence, COM-S03"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["EVT-S05 — Event editor"]
 H --> I["User interaction: EVT-P02, EVT-P04, EVT-P05, EVT-P08, EVT-P09, EVT-P10, EVT-P11, EVT-P52, EVT-P55"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): EVT-S02, EVT-S06"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-EVT-S06 — EVT-S06: Organizer desk

**Source:** [EVT-S06 specification](../screens/social-community-events.md#evt-s06-organizer-desk)  
**Purpose:** Run an event before, during and after  
**Access:** events.registration.read and event roles  
**Entry / exits:** [rail] Presence / EVT-S05, EVT-S07, EVT-S08, EVT-S11  
**Route:** /o/{orgHandle}/events, /o/{orgHandle}/events/{eventId} · **Features:** EVT-F01, EVT-F02, EVT-F03 · **Actions:** EVT-P50, EVT-P16, EVT-P60, EVT-P20, EVT-P54, EVT-P06, EVT-P07  
**Inputs:** 3 field(s) · **Validation:** Reasons as below  
**States:** Empty: 'No one has registered yet. Share the event.' Cancel: 'This cancels {n} registrations and refunds {amount}. It can't be undone' with second factor (PAT-08, PAT-16)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Presence"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["EVT-S06 — Organizer desk"]
 H --> I["User interaction: EVT-P50, EVT-P16, EVT-P60, EVT-P20, EVT-P54, EVT-P06, EVT-P07"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): EVT-S05, EVT-S07, EVT-S08, EVT-S11"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-EVT-S07 — EVT-S07: Check-in

**Source:** [EVT-S07 specification](../screens/social-community-events.md#evt-s07-check-in)  
**Purpose:** Admit people quickly, also offline  
**Access:** Accepted check_in staff  
**Entry / exits:** EVT-S06 / [return] EVT-S06  
**Route:** /o/{orgHandle}/events/{eventId}/check-in · **Features:** EVT-F03 · **Actions:** EVT-P17, EVT-P18, EVT-P19, EVT-P59  
**Inputs:** 2 field(s) · **Validation:** Signature, event, state  
**States:** Before use: 'Download the list so that you can work without a network.' Good: name and ticket. 'Already checked in at 09:12.' 'This ticket was cancelled.' Offline: '{n} scans wait to be uploaded'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): EVT-S06"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["EVT-S07 — Check-in"]
 H --> I["User interaction: EVT-P17, EVT-P18, EVT-P19, EVT-P59"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): [return] EVT-S06"]
 H --> P["Back/cancel: EVT-S06"]
```

### FLOW-EVT-S08 — EVT-S08: Live event room

**Source:** [EVT-S08 specification](../screens/social-community-events.md#evt-s08-live-event-room)  
**Purpose:** Take part in or host a session  
**Access:** Registered; hosts with events.session.host  
**Entry / exits:** EVT-S04, calendar / resources and recording on EVT-S02  
**Route:** /events/{eventId}/{slug}/live/{sessionId} · **Features:** EVT-F04 · **Actions:** EVT-P22, EVT-P23, EVT-P24, EVT-P56  
**Inputs:** 3 field(s) · **Validation:** Recording notice seen  
**States:** Early: 'This session opens at {time}.' No questions: 'Ask something. Others can mark it as useful.' Host lost: 'The host is reconnecting'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): EVT-S04, calendar"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["EVT-S08 — Live event room"]
 H --> I["User interaction: EVT-P22, EVT-P23, EVT-P24, EVT-P56"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): resources and recording on EVT-S02"]
 H --> P["Back/cancel: EVT-S04"]
```

### FLOW-EVT-S09 — EVT-S09: Team and entry

**Source:** [EVT-S09 specification](../screens/social-community-events.md#evt-s09-team-and-entry)  
**Purpose:** Form a team and submit in time  
**Access:** Registered participants  
**Entry / exits:** EVT-S04 / team thread MSG-S02, EVT-S13, project  
**Route:** /events/{eventId}/{slug}/team · **Features:** EVT-F05 · **Actions:** EVT-P25, EVT-P26, EVT-P27, EVT-P28, EVT-P29  
**Inputs:** 10 field(s) · **Validation:** Drafts accept anything; submit needs all  
**States:** No team: 'Create a team or enter a join code. You can also work alone if the rules allow it.' Submitted: 'Received at 17:42:10. You can change it until 18:00.' Late: 'Submissions closed at 18:00. Your last complete version from 17:42 counts'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): EVT-S04"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["EVT-S09 — Team and entry"]
 H --> I["User interaction: EVT-P25, EVT-P26, EVT-P27, EVT-P28, EVT-P29"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): team thread MSG-S02, EVT-S13, project"]
 H --> P["Back/cancel: EVT-S04"]
```

### FLOW-EVT-S10 — EVT-S10: Judging

**Source:** [EVT-S10 specification](../screens/social-community-events.md#evt-s10-judging)  
**Purpose:** Score assigned entries blind and independently  
**Access:** Accepted judges  
**Entry / exits:** PLT-S01 invitation notification / EVT-S13  
**Route:** /events/{eventId}/{slug}/judging · **Features:** EVT-F05 · **Actions:** EVT-P30, EVT-P31, EVT-P32  
**Inputs:** 4 field(s) · **Validation:** Every criterion scored before locking  
**States:** Empty: 'No entries are assigned to you yet.' Conflict declared: 'Thank you. This entry goes to another judge.' Locked: 'Your scores are final. You can now see the others'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PLT-S01 invitation notification"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["EVT-S10 — Judging"]
 H --> I["User interaction: EVT-P30, EVT-P31, EVT-P32"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): EVT-S13"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-EVT-S11 — EVT-S11: Results desk

**Source:** [EVT-S11 specification](../screens/social-community-events.md#evt-s11-results-desk)  
**Purpose:** Assign judges, clear blockers, publish and correct  
**Access:** events.result.publish; corrections events.result.change  
**Entry / exits:** EVT-S06 / EVT-S13  
**Route:** /o/{orgHandle}/events/{eventId}/results · **Features:** EVT-F05, EVT-F06 · **Actions:** EVT-P33, EVT-P34, EVT-P35, EVT-P40, EVT-P51, EVT-P53, EVT-P57  
**Inputs:** 4 field(s) · **Validation:** No open review in a prize place; enough judgements  
**States:** Blocked: '1 review is open in a prize place. Decide it first.' Judging again: '214 of 380 attempts judged again'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): EVT-S06"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["EVT-S11 — Results desk"]
 H --> I["User interaction: EVT-P33, EVT-P34, EVT-P35, EVT-P40, EVT-P51, EVT-P53, EVT-P57"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): EVT-S13"]
 H --> P["Back/cancel: EVT-S06"]
 H --> Q{Report, block, sanction, appeal or ownership change affects access?}
 Q -->|Yes| R["Apply canonical trust/contact policy; preserve evidence and notify only as policy allows"]
 Q -->|No| S["Continue current screen flow"]
 R --> T["Check current access and object state before further action"]
```

### FLOW-EVT-S12 — EVT-S12: Contest

**Source:** [EVT-S12 specification](../screens/social-community-events.md#evt-s12-contest)  
**Purpose:** Enter, see time and standings  
**Access:** Registered participants; standings as the event  
**Entry / exits:** EVT-S04 / ASM workspace /attempts/{attemptId}, EVT-S13  
**Route:** /events/{eventId}/{slug}/contest · **Features:** EVT-F06 · **Actions:** EVT-P38, EVT-P39  
**Inputs:** 3 field(s) · **Validation:** Rules accepted  
**States:** Before: 'The contest starts at {time} your time.' Judging again: 'Task 3 is being judged again for everyone. Results wait.' Private notice of a review: 'We need to look at your entry. Nothing is decided. Tell us how you worked by {date}' with EVT-P37

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): EVT-S04"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["EVT-S12 — Contest"]
 H --> I["User interaction: EVT-P38, EVT-P39"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): ASM workspace /attempts/{attemptId}, EVT-S13"]
 H --> P["Back/cancel: EVT-S04"]
```

### FLOW-EVT-S13 — EVT-S13: Results and leaderboard

**Source:** [EVT-S13 specification](../screens/social-community-events.md#evt-s13-results-and-leaderboard)  
**Purpose:** Read results with their method; choose how to appear  
**Access:** Everyone by audience; own row in private  
**Entry / exits:** EVT-S02, notification / SOC-S06, project  
**Route:** /events/{eventId}/{slug}/results, /leaderboards/{leaderboardId} · **Features:** EVT-F05, EVT-F06, EVT-F08 · **Actions:** EVT-P36, EVT-P37, EVT-P41, EVT-P42, SOC-P31  
**Inputs:** 2 field(s) · **Validation:** Alias rules  
**States:** Waiting: 'Results appear after judging and checks.' Small board: 'This board opens when 10 people have results.' Correction: 'Changed on {date}: {reason}'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): EVT-S02, notification"]
 B --> E["Load public content; sign-in required only for protected interactions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["EVT-S13 — Results and leaderboard"]
 H --> I["User interaction: EVT-P36, EVT-P37, EVT-P41, EVT-P42, SOC-P31"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform action; recheck audience, membership and moderation state"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): SOC-S06, project"]
 H --> P["Back/cancel: EVT-S02"]
 H --> Q{Report, block, sanction, appeal or ownership change affects access?}
 Q -->|Yes| R["Apply canonical trust/contact policy; preserve evidence and notify only as policy allows"]
 Q -->|No| S["Continue current screen flow"]
 R --> T["Check current access and object state before further action"]
```

### FLOW-EVT-S14 — EVT-S14: Career fair

**Source:** [EVT-S14 specification](../screens/social-community-events.md#evt-s14-career-fair)  
**Purpose:** Choose booths, queue, and meet  
**Access:** Registered adults  
**Entry / exits:** EVT-S04 / JOB-S02, PLT-S21  
**Route:** /events/{eventId}/{slug}/fair · **Features:** EVT-F07 · **Actions:** EVT-P45, EVT-P46, EVT-P47  
**Inputs:** 4 field(s) · **Validation:** 3 places  
**States:** Empty places: 'Join up to 3 queues. We call you when it's your turn.' Called: '{Employer} is ready for you. Join within 3 minutes.' Missed: 'You missed the call and moved down 3 places'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): EVT-S04"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["EVT-S14 — Career fair"]
 H --> I["User interaction: EVT-P45, EVT-P46, EVT-P47"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): JOB-S02, PLT-S21"]
 H --> P["Back/cancel: EVT-S04"]
```

### FLOW-EVT-S15 — EVT-S15: Booth

**Source:** [EVT-S15 specification](../screens/social-community-events.md#evt-s15-booth)  
**Purpose:** Prepare a booth and meet visitors in order  
**Access:** events.booth.manage and booth staff  
**Entry / exits:** PLT-S01 invitation, [rail] Presence / REC-S04 for candidate follow-up  
**Route:** /o/{orgHandle}/events/{eventId}/booth · **Features:** EVT-F07 · **Actions:** EVT-P43, EVT-P44, EVT-P48, EVT-P49  
**Inputs:** 9 field(s) · **Validation:** As the fields  
**States:** Empty: 'No one is waiting. Visitors see your jobs and can join.' Visitor did not come: 'They have moved down the queue. Call the next person'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PLT-S01 invitation, [rail] Presence"]
 B --> C{Identity, membership, visibility, contact consent and scope permit?}
 C -->|No| D["Deny safely; do not disclose private content, conversations, attendee or member information"]
 C -->|Yes| E["Load current content/object state and viewer permissions"]
 E --> F{Content and dependent service available?}
 F -->|No| G["Loading/offline/timeout/error; preserve draft and retry safely"]
 G -->|Retry| E
 F -->|Yes| H["EVT-S15 — Booth"]
 H --> I["User interaction: EVT-P43, EVT-P44, EVT-P48, EVT-P49"]
 I --> J{Input, visibility and business rules valid?}
 J -->|No| K["Show field-specific errors; retain safe entries; no publication/send"]
 K --> H
 J -->|Yes| L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): REC-S04 for candidate follow-up"]
 H --> P["Back/cancel to prior safe context"]
```

## Batch notes

- 48/48 first-class screens have DRAFT diagrams.
- Content visibility is not equivalent to contact permission. Private messages, recipient lists, community member directories, event attendance and judging records require resource-level and relationship checks.
- Report, block, mute, moderation, appeal and support are separate actor/state paths; staff access remains governed by Access Control and cannot be inferred from a shared navigation menu.
- Paid memberships, tickets, refunds and payouts link to PAY flows and require approved payment/consumer rules; this diagram set does not create those rights.
- Contest judging and leaderboard/result publication need conflict-of-interest, rubric, appeal and release-state models.
