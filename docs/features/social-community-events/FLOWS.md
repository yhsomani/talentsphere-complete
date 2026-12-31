# Screen Flows — Social, Messaging, Communities and Events (SOC / MSG / COM / EVT)

**Status:** DRAFT · 48 source-derived screen diagrams · documentation-only.  
**Authority:** [Canonical screens](SCREENS.md), [feature specification](SPEC.md), [Access Control](../../02-architecture/ACCESS_CONTROL.md), [Business Rules](../../01-product/BUSINESS_RULES.md).  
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

**Source:** [SOC-S01 specification](SCREENS.md#soc-s01-people)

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

**Source:** [SOC-S02 specification](SCREENS.md#soc-s02-safety-and-contact-settings)
**Validation:** —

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

**Source:** [SOC-S03 specification](SCREENS.md#soc-s03-feed)
**Validation:** —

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

**Source:** [SOC-S04 specification](SCREENS.md#soc-s04-post-composer)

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

**Source:** [SOC-S05 specification](SCREENS.md#soc-s05-post)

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

**Source:** [SOC-S06 specification](SCREENS.md#soc-s06-share-an-achievement)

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

**Source:** [SOC-S07 specification](SCREENS.md#soc-s07-article-editor)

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

**Source:** [SOC-S08 specification](SCREENS.md#soc-s08-article)
**Validation:** —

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

**Source:** [SOC-S09 specification](SCREENS.md#soc-s09-newsletter-desk)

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

**Source:** [SOC-S10 specification](SCREENS.md#soc-s10-newsletter-page-confirmation-and-leaving)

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

**Source:** [SOC-S11 specification](SCREENS.md#soc-s11-topic)
**Validation:** —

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

**Source:** [SOC-S12 specification](SCREENS.md#soc-s12-organization-updates-desk)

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

**Source:** [SOC-S13 specification](SCREENS.md#soc-s13-organization-updates)
**Validation:** —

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

**Source:** [SOC-S14 specification](SCREENS.md#soc-s14-creator-studio)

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

**Source:** [SOC-S15 specification](SCREENS.md#soc-s15-introductions)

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

**Source:** [MSG-S01 specification](SCREENS.md#msg-s01-inbox)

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

**Source:** [MSG-S02 specification](SCREENS.md#msg-s02-conversation)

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

**Source:** [MSG-S03 specification](SCREENS.md#msg-s03-requests)
**Validation:** —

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

**Source:** [MSG-S04 specification](SCREENS.md#msg-s04-new-message-or-group)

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

**Source:** [MSG-S05 specification](SCREENS.md#msg-s05-message-settings)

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

**Source:** [MSG-S06 specification](SCREENS.md#msg-s06-conversation-details)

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

**Source:** [MSG-S07 specification](SCREENS.md#msg-s07-report-messages)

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

**Source:** [COM-S01 specification](SCREENS.md#com-s01-communities)
**Validation:** —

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

**Source:** [COM-S02 specification](SCREENS.md#com-s02-create-a-community)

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

**Source:** [COM-S03 specification](SCREENS.md#com-s03-community-home)
**Actions:** Join, ask, accept or decline an invitation, leave, notification level: COM-P03, COM-P07, COM-P10, COM-P12, COM-P36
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
 H --> I["User interaction: Join, ask, accept or decline an invitation, leave, notification level: COM-P03, COM-P07, COM-P10, COM-P12, COM-P36, export own content (COM-P42)"]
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

**Source:** [COM-S04 specification](SCREENS.md#com-s04-space)
**Validation:** —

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

**Source:** [COM-S05 specification](SCREENS.md#com-s05-thread-or-question)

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

**Source:** [COM-S06 specification](SCREENS.md#com-s06-new-thread-or-question)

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

**Source:** [COM-S07 specification](SCREENS.md#com-s07-library)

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

**Source:** [COM-S08 specification](SCREENS.md#com-s08-moderation)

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

**Source:** [COM-S09 specification](SCREENS.md#com-s09-community-settings)
**Actions:** COM-P04, COM-P05, COM-P06, COM-P11, COM-P13, COM-P14, COM-P34, COM-P38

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
 H --> I["User interaction: COM-P04, COM-P05, COM-P06, COM-P11, COM-P13, COM-P14, COM-P34, COM-P38, delete (COM-P41)"]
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

**Source:** [COM-S10 specification](SCREENS.md#com-s10-members-and-directory)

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

**Source:** [COM-S11 specification](SCREENS.md#com-s11-paid-membership)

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

**Source:** [EVT-S01 specification](SCREENS.md#evt-s01-events)
**Validation:** —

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

**Source:** [EVT-S02 specification](SCREENS.md#evt-s02-event)
**Validation:** —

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

**Source:** [EVT-S03 specification](SCREENS.md#evt-s03-register)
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

**Source:** [EVT-S04 specification](SCREENS.md#evt-s04-my-events)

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
 H --> I["User interaction: EVT-P13, EVT-P14, EVT-P15, EVT-P21, EVT-P58, EVT-P63, EVT-P65, EVT-P67"]
 I --> L["Perform action; recheck audience, membership and moderation state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/blocked| N["Explain failure without leaking restricted data; no false send/publish/paid state; safe retry"]
 M --> O["Next, depending on the action (screen inventory): EVT-S08, EVT-S09, EVT-S12, EVT-S14"]
 H --> P["Back/cancel: EVT-S01"]
```

### FLOW-EVT-S05 — EVT-S05: Event editor

**Source:** [EVT-S05 specification](SCREENS.md#evt-s05-event-editor)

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
 H --> I["User interaction: EVT-P02, EVT-P04, EVT-P05, EVT-P08, EVT-P09, EVT-P10, EVT-P11, EVT-P52, EVT-P55, EVT-P66"]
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

**Source:** [EVT-S06 specification](SCREENS.md#evt-s06-organizer-desk)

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
 H --> I["User interaction: EVT-P50, EVT-P16, EVT-P60, EVT-P20, EVT-P54, EVT-P06, EVT-P07, EVT-P64, EVT-P65, EVT-P68"]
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

**Source:** [EVT-S07 specification](SCREENS.md#evt-s07-check-in)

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

**Source:** [EVT-S08 specification](SCREENS.md#evt-s08-live-event-room)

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

**Source:** [EVT-S09 specification](SCREENS.md#evt-s09-team-and-entry)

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

**Source:** [EVT-S10 specification](SCREENS.md#evt-s10-judging)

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

**Source:** [EVT-S11 specification](SCREENS.md#evt-s11-results-desk)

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

**Source:** [EVT-S12 specification](SCREENS.md#evt-s12-contest)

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

**Source:** [EVT-S13 specification](SCREENS.md#evt-s13-results-and-leaderboard)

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

**Source:** [EVT-S14 specification](SCREENS.md#evt-s14-career-fair)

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

**Source:** [EVT-S15 specification](SCREENS.md#evt-s15-booth)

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
