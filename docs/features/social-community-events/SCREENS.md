# Screens: network, messaging, communities and events

Screens of SOC, MSG, COM and EVT. Layout codes, default states, field defaults, accessibility and analytics rules are in the [screen specifications](../../03-experience/SCREEN_SPECIFICATIONS.md); addresses are in the [information architecture](../../03-experience/INFORMATION_ARCHITECTURE.md). Pattern codes (PAT) are in the [UX specification](../../03-experience/UX_SPECIFICATION.md) and component codes (CMP) in the [design system](../../03-experience/DESIGN_SYSTEM.md). Every person, post, message, thread and event has "Report" in its menu (PAT-26), so entries do not repeat it.

## SOC — Professional network

```mermaid
flowchart LR
  S03[SOC-S03 Feed] --> S04[SOC-S04 Composer]
  S03 --> S05[SOC-S05 Post]
  S03 --> S11[SOC-S11 Topic]
  S04 --> S05
  S06[SOC-S06 Share achievement] --> S05
  S01[SOC-S01 People] --> S15[SOC-S15 Introductions]
  S01 --> S02[SOC-S02 Safety and contact settings]
  S07[SOC-S07 Article editor] --> S08[SOC-S08 Article]
  S14[SOC-S14 Creator studio] --> S07
  S14 --> S09[SOC-S09 Newsletter desk]
  S09 --> S10[SOC-S10 Newsletter page]
  S12[SOC-S12 Organization updates desk] --> S13[SOC-S13 Organization updates]
  S13 --> S05
```

### SOC-S01 People

| Aspect | Specification |
| --- | --- |
| Route | `/network` |
| Purpose | Handle requests and keep the own network |
| Persona and access | Signed-in adults |
| Reached from / leads to | [rail] Network, People; PLT-S01 request notification / PRO-S10, MSG-S04, SOC-S15 |
| Layout | LT-LIST; requests on top, then tabs Connections, Following, Sent, Suggestions (CMP-20) |
| Sections and components | Request card with note, shared contacts and account age; person cards (CMP-56); search (CMP-35) |
| Data | SOC-E01, SOC-E02 |
| Actions | Accept, decline, "I don't know this person", withdraw, remove, follow, unfollow, message: SOC-P01, SOC-P03, SOC-P04, SOC-P05, SOC-P06, SOC-P07, SOC-P08, SOC-P09, SOC-P10, SOC-P56. "Connect" opens the note dialog: SOC-P02 |
| Validation | Limits of SOC-B02 and SOC-B03 with the next possible date |
| Loading, empty, error, success | Empty: "People you connect with appear here. You can write to them directly. Find people you studied or worked with." Decline: the card leaves with "Declined. They won't be told" and Undo for 10 seconds (PAT-09) |
| Small screen | Tabs scroll; accept and decline are full-width buttons |
| Accessibility extras | After a decision focus moves to the next request and the number left is announced |
| Analytics events | `connection_requested`, `connection_accepted`, `suggestion_dismissed` |
| Features | SOC-F01, SOC-F11 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SOC-S01.note | Add a note (optional) | Text area | No | — | 300 characters, no links | "Remove the link from your note" | In the "Connect" dialog |

### SOC-S02 Safety and contact settings

| Aspect | Specification |
| --- | --- |
| Route | `/settings/safety/contact` (moved from `/settings/safety`, which TRS-S02 owns; UXF-021) |
| Purpose | See and undo blocks and mutes; decide who may connect, mention or introduce |
| Persona and access | Everyone signed in; the block list from R1, the rest from R3 |
| Reached from / leads to | [person menu] settings, TRS-S02 Blocked people tab, any block confirmation / PRO-S10, TRS-S02 |
| Layout | LT-SETTINGS |
| Sections and components | Blocked, Muted, "Show less" choices, Who can reach me (CMP-08, CMP-09), Feed and sharing |
| Data | SOC-E03, SOC-E14 |
| Actions | Unblock, unmute, undo "show less", save choices: SOC-P11, SOC-P12, SOC-P13, SOC-P14, SOC-P15, SOC-P17 |
| Validation | — |
| Loading, empty, error, success | Empty: "You haven't blocked or muted anyone. You can do both from any profile, post or message." Block dialog lists what ends and which shared work stays open (PAT-08) |
| Small screen | Each section is its own page |
| Accessibility extras | Unblock names the person in the button |
| Analytics events | `setting_changed` with setting name only; blocks are not measured per person |
| Features | SOC-F01, SOC-F02, SOC-F05, SOC-F08, SOC-F11 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SOC-S02.who_can_connect | Who can ask to connect | Radio | Yes | People with a shared contact or organization | 3 options | — | |
| SOC-S02.who_can_mention | Who can mention me | Radio | Yes | Connections | 3 options | — | |
| SOC-S02.connections_visible_to | Who sees my connections | Radio | Yes | Connections | 2 options | — | |
| SOC-S02.accept_introductions | Contacts may introduce people to me | Switch | Yes | On | — | — | |
| SOC-S02.suggest_sharing | Suggest sharing my results | Switch | Yes | On | — | — | A suggestion never posts |
| SOC-S02.feed_mode | Feed order | Radio | Yes | Relevant with consent, else Latest | "Relevant" needs consent | "Turn on personal suggestions to use Relevant" | Link to the consent centre |

### SOC-S03 Feed

| Aspect | Specification |
| --- | --- |
| Route | `/feed` |
| Purpose | Read a bounded list of professional updates |
| Persona and access | Signed in; ages 13 to 17 see "Latest" from followed organizations only |
| Reached from / leads to | [rail] Network, Feed / SOC-S04, SOC-S05, SOC-S08, SOC-S11, PRO-S10 |
| Layout | LT-DETAIL; list in the main column, followed topics in the side column |
| Sections and components | Order switch "Relevant / Latest"; post cards (CMP-24) with reason line, AI label, "Edited", audience; promoted job with CMP-55; end card |
| Data | SOC-E04, SOC-E09, SOC-E14 |
| Actions | Switch order, react, comment, repost, quote, "Why am I seeing this?", "Show less", mute, continue: SOC-P16, SOC-P17, SOC-P15, SOC-P24, SOC-P25, SOC-P18, SOC-P11 |
| Validation | — |
| Loading, empty, error, success | Empty: "Follow topics, people or organizations to see their updates here. Choose topics." End: "You are up to date. You've seen the last 60 updates." with "Keep reading", and links to plan and learning. Ranking failure: "Showing latest posts" |
| Small screen | One column; the order switch stays under the header |
| Accessibility extras | Feed role with item positions; no loading without a press after the end card; videos are still and muted until played |
| Analytics events | `feed_order_changed`, `feed_item_opened` with reason code, `feed_item_reduced`, `feed_end_reached` |
| Features | SOC-F02, SOC-F04 |

### SOC-S04 Post composer

| Aspect | Specification |
| --- | --- |
| Route | `/feed?compose=1` as a dialog; a full page on small screens |
| Purpose | Write and publish a post to a known audience |
| Persona and access | Adults; organization editors from SOC-S12 |
| Reached from / leads to | Feed, share buttons, SOC-S12 / SOC-S05 |
| Layout | LT-FORM in a dialog (CMP-17) |
| Sections and components | Identity line "Posting as …", text (CMP-05), attachment row, uploader (CMP-14), poll editor, audience preview (PAT-28), draft state |
| Data | SOC-E04, SOC-E08, SOC-E12 |
| Actions | Save draft, attach, preview, post, schedule: SOC-P18, SOC-P20, SOC-P44, SOC-P42, SOC-P47, SOC-P49 |
| Validation | One kind of attachment; text or attachment present |
| Loading, empty, error, success | Autosave. Success: the dialog closes and "Posted to your connections" links to the post. Held: "We are checking this post. You'll hear from us, usually within a day" |
| Small screen | Full page; "Post" fixed at the bottom |
| Accessibility extras | Poll options have move-up and move-down buttons; each file states its missing details in its label |
| Analytics events | `post_created` with kind and audience, `post_held` |
| Features | SOC-F03, SOC-F04, SOC-F08, SOC-F09, SOC-F10 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SOC-S04.body | What do you want to share? | Text area | Without attachment | — | 3,000 characters; 5 hashtags; 10 mentions | "Write something or add an attachment" | |
| SOC-S04.files | Image, video or document | File | No | — | 10 images of 10 MB; 1 video of 10 minutes, 500 MB; 1 PDF of 100 pages, 20 MB | "This file is larger than 20 MB" | Child `files` |
| SOC-S04.alt_text | Describe this image | Text field | Unless decorative | — | 500 | "Describe the image, or mark it as decorative" | Per image |
| SOC-S04.decorative | This image is decoration only | Checkbox | No | Off | — | — | Per image |
| SOC-S04.captions | Captions or a text summary | File or text | For video | — | WebVTT file, or 1,000 characters | "Add captions or a short summary" | |
| SOC-S04.ai_declared | Was this made or changed with AI? | Radio | For media | No default | No; made; changed | "Tell readers if AI made or changed this" | Shows the label at once |
| SOC-S04.download_allowed | Readers may download the document | Switch | No | Off | PDF only | — | |
| SOC-S04.link_url | Link | URL | No | — | Shared URL rule | "Enter a link that starts with https://" | |
| SOC-S04.poll_question | Poll question | Text field | For a poll | — | 140 | "Enter a question" | |
| SOC-S04.poll_options | Options | List of text | For a poll | 2 empty | 2 to 6 of 60 characters, all different | "Enter at least 2 different options" | |
| SOC-S04.poll_days | Open for | Select | For a poll | 7 days | 1 to 14 days | — | |
| SOC-S04.audience | Who can see this | Select | Yes | Last choice; first time Connections | Quotes: not wider than the original | "This can't be wider than the original post" | |
| SOC-S04.comment_setting | Who can comment | Select | Yes | Everyone who sees it | 3 options | — | |
| SOC-S04.publish_local | Date and time | Date and time | For a schedule | — | 10 minutes to 180 days ahead | "Choose a time at least 10 minutes from now" | R4 |
| SOC-S04.publish_tz | Time zone | Select | For a schedule | Own zone | IANA | — | R4 |

### SOC-S05 Post

| Aspect | Specification |
| --- | --- |
| Route | `/posts/{postId}` |
| Purpose | Read a post with its history and responses |
| Persona and access | Anyone in the audience; public posts without sign-in |
| Reached from / leads to | SOC-S03, [link] link, PLT-S01 / PRO-S10, SOC-S11, CRD-S07 proof page, PLT-S09 |
| Layout | LT-DETAIL |
| Sections and components | Post, labels, poll, document pages, reactions, comments with one reply level, "Edited" history (CMP-57); "More from this person" |
| Data | SOC-E04, SOC-E05, SOC-E06, SOC-E07, SOC-E08 |
| Actions | React, vote, comment, hide a comment, edit, narrow audience, delete, remove my mention: SOC-P19, SOC-P20, SOC-P21, SOC-P22, SOC-P23, SOC-P24, SOC-P25, SOC-P26, SOC-P27, SOC-P28, SOC-P29, SOC-P45; list of the person: SOC-P57 |
| Validation | Comment as SOC-S05.body |
| Loading, empty, error, success | No comments: "No comments yet. Add what you know." Gone: "This post is no longer available." Withdrawn, author only: "Hidden because the credential it shows was revoked" with "Remove card and post again" |
| Small screen | The comment field is fixed at the bottom |
| Accessibility extras | Reaction names, not icons alone; poll results as text and bars; document text layer is readable |
| Analytics events | `post_reacted`, `comment_created`, `poll_voted`, `proof_opened` |
| Features | SOC-F03, SOC-F04, SOC-F05, SOC-F08 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SOC-S05.body | Add a comment | Text area | Yes | — | 1 to 1,250 | "Write a comment first" | Reply uses the same field |
| SOC-S05.image | Image | File | No | — | 1 image of 10 MB with description and AI answer | As SOC-S04 | |

### SOC-S06 Share an achievement

| Aspect | Specification |
| --- | --- |
| Route | `/feed?share={proofType}:{proofId}` as a dialog |
| Purpose | Turn one checked result into a post, by choice |
| Persona and access | The adult who holds the result |
| Reached from / leads to | CRD-S02, ASM-S10, PRJ-S03, PLT-S03 optional suggestion / SOC-S05 |
| Layout | LT-FORM in a dialog |
| Sections and components | Fixed card (CMP-44, CMP-36), text, audience preview, "Not now", "Never suggest sharing" |
| Data | SOC-E04 with live proof from CRD, SKL, EVT or PRJ |
| Actions | SOC-P30, SOC-P31, SOC-P18, SOC-P15 |
| Validation | Proof is current |
| Loading, empty, error, success | Nothing to share: "Results you earn or prove appear here. You decide if anyone sees them." Not valid: "This credential is no longer valid, so it cannot be shared" |
| Small screen | Card above the text |
| Accessibility extras | The card is read as one sentence with issuer, date and level |
| Analytics events | `achievement_shared` with proof type, `achievement_suggestion_dismissed` |
| Features | SOC-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SOC-S06.body | Your words (optional) | Text area | No | Empty | 3,000 | — | No text is written for the person |
| SOC-S06.show_score | Show my score | Switch | No | Off | Only if a score exists | — | |
| SOC-S06.audience | Who can see this | Select | Yes | Connections | As SOC-S04 | — | |

### SOC-S07 Article editor

| Aspect | Specification |
| --- | --- |
| Route | `/articles/new`, `/articles/{articleId}/edit` |
| Purpose | Write, check and publish long text |
| Persona and access | Adults who write; organization editors |
| Reached from / leads to | Feed, SOC-S14, SOC-S12 / SOC-S08 |
| Layout | LT-FORM; editor in the centre, details in a side panel |
| Sections and components | Rich text (CMP-13), sources, declarations, check list before publishing, versions; "Delete" |
| Data | SOC-E09, SOC-E05, SOC-E12 |
| Actions | SOC-P32, SOC-P33, SOC-P34, SOC-P49, SOC-P51 |
| Validation | On publish; drafts accept anything |
| Loading, empty, error, success | Autosave (PAT-05); conflict view (PAT-23). Success: "Published" with the address to copy |
| Small screen | Details open as a second step |
| Accessibility extras | Editor warns about skipped heading levels and images without description |
| Analytics events | `article_published`, `article_corrected` |
| Features | SOC-F06, SOC-F10 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SOC-S07.title | Title | Text field | Yes | — | 10 to 150 | "Enter a title of at least 10 characters" | |
| SOC-S07.body | Text | Rich text | Yes | — | 300 to 100,000 | "Add at least 300 characters before you publish" | |
| SOC-S07.cover_file_id | Cover image (optional) | File | No | — | 10 MB, description, AI answer | As SOC-S04 | |
| SOC-S07.sources | Sources (optional) | List | No | — | 50; title and a link or citation | "Add a link or a citation" | |
| SOC-S07.topic_ids | Topics | Topic picker | No | — | 5 | "Choose up to 5 topics" | |
| SOC-S07.ai_help | Help from AI | Radio | Yes | No default | None; edited; drafted | "Say if AI helped you write this" | |
| SOC-S07.paid_interest | Paid interest (optional) | Text field | No | — | 300 | — | "Say who paid you or what you gain" |
| SOC-S07.audience | Who can read this | Select | Yes | Everyone | Everyone; members | — | |
| SOC-S07.correction_note | What did you change? | Text area | After large changes | — | 10 to 500 | "Tell readers what changed" | Published articles |
| SOC-S07.announce | Tell my followers | Checkbox | No | On | — | — | Creates an announcement post |
| SOC-S07.series_name | Series (optional) | Combobox | No | — | 80 | — | R4 |
| SOC-S07.series_position | Place in the series | Number | With a series | Next | 1 to 200, free | "This place is taken" | R4 |

### SOC-S08 Article

| Aspect | Specification |
| --- | --- |
| Route | `/articles/{articleId}/{slug}` |
| Purpose | Read an article and judge its basis |
| Persona and access | Public or members, by audience |
| Reached from / leads to | PLT-S04, SOC-S03, SOC-S11, [email] / SOC-S10, PRO-S10, SOC-S11 |
| Layout | LT-DETAIL |
| Sections and components | Author, dates, correction note, AI and paid statements, text, sources, series links, subscribe box, comments |
| Data | SOC-E09, SOC-E06, SOC-E07 |
| Actions | SOC-P35, SOC-P24, SOC-P26, SOC-P27, SOC-P39 |
| Validation | — |
| Loading, empty, error, success | Unpublished: "not found" |
| Small screen | Sources after the text |
| Accessibility extras | Contents list for more than 3 headings |
| Analytics events | `article_opened`, `source_opened` |
| Features | SOC-F06, SOC-F04, SOC-F07 |

### SOC-S09 Newsletter desk

| Aspect | Specification |
| --- | --- |
| Route | `/create/newsletters`, `/create/newsletters/{newsletterId}`; organizations `/o/{orgHandle}/page/newsletters/{newsletterId}` |
| Purpose | Set up a newsletter and send issues |
| Persona and access | `social.newsletter.publish` |
| Reached from / leads to | SOC-S14, SOC-S12 / SOC-S07, SOC-S10 |
| Layout | LT-DETAIL |
| Sections and components | Details, subscriber count and change, issues with delivery counts, send panel with email preview |
| Data | SOC-E10, SOC-E09 |
| Actions | Create, change, pause, close, test, send: SOC-P36, SOC-P37, SOC-P38 |
| Validation | One issue a day |
| Loading, empty, error, success | Empty: "Send your articles to people who ask for them. Create a newsletter." Send dialog: "Send to {n} subscribers? Emails can't be called back." Progress by PAT-25 |
| Small screen | Email preview on its own page |
| Accessibility extras | Email preview has a text version |
| Analytics events | `newsletter_created`, `issue_sent` |
| Features | SOC-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SOC-S09.name | Name | Text field | Yes | — | 3 to 80, unique for the owner | "You already have a newsletter with this name" | |
| SOC-S09.description | What readers get | Text area | Yes | — | 20 to 500 | "Describe it in at least 20 characters" | |
| SOC-S09.lang | Language | Select | Yes | Interface language | — | — | |
| SOC-S09.rhythm | How often | Select | Yes | Monthly | 4 options | — | A promise shown to readers |
| SOC-S09.article_id | Article to send | Select | To send | Latest unsent | Published, not yet an issue | "Choose an article" | |

### SOC-S10 Newsletter page, confirmation and leaving

| Aspect | Specification |
| --- | --- |
| Route | `/newsletters/{newsletterSlug}`, `/newsletters/confirm`, `/newsletters/leave` |
| Purpose | Subscribe with proof of consent, and leave with one press |
| Persona and access | Everyone, without account |
| Reached from / leads to | SOC-S08, [email] newsletter links / [stay] past issues on this screen; SOC-S08 |
| Layout | LT-FOCUS |
| Sections and components | Name, promise, past issues, subscribe form; result messages for confirm and leave; "Unsubscribe" for a signed-in subscriber |
| Data | SOC-E10, SOC-E11 |
| Actions | SOC-P58, SOC-P39, SOC-P40, SOC-P41 |
| Validation | Address form only |
| Loading, empty, error, success | After subscribing: "Check your inbox to confirm. The link works for 7 days." Old link: "This link has ended. Subscribe again." Left: "You're unsubscribed. No more issues will be sent." |
| Small screen | No difference |
| Accessibility extras | Results are announced; leaving needs one button and no sign-in |
| Analytics events | `newsletter_subscribed`, `newsletter_left`, without address |
| Features | SOC-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SOC-S10.channel | How to get it | Radio | Signed in | On TalentSphere | On TalentSphere; by email | — | Signed-out people get email only |
| SOC-S10.email | Email | Email | For email | Empty | Shared rule | "Enter an email address like name@example.com" | Never prefilled without a press |

### SOC-S11 Topic

| Aspect | Specification |
| --- | --- |
| Route | `/topics/{topicSlug}` |
| Purpose | Read and follow one subject |
| Persona and access | Everyone; public items when signed out |
| Reached from / leads to | SOC-S05 hashtag, SKL-S03, PLT-S04 / SOC-S05, SOC-S08, COM-S03 |
| Layout | LT-LIST |
| Sections and components | Topic name, follow, order switch, tabs Posts, Articles, Questions; link to the skill page |
| Data | SOC-E12, SOC-E04, SOC-E09, COM-E04 |
| Actions | SOC-P42, SOC-P43, SOC-P08, SOC-P09 |
| Validation | — |
| Loading, empty, error, success | Empty: "Nothing has been published on this topic yet. Write the first post." |
| Small screen | Tabs scroll |
| Accessibility extras | None beyond the default |
| Analytics events | `topic_followed` |
| Features | SOC-F08 |

### SOC-S12 Organization updates desk

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/page/updates` |
| Purpose | Prepare, approve and follow organization posts |
| Persona and access | `social.org_update.manage`; publishing `social.org_update.publish` |
| Reached from / leads to | [rail] Presence / SOC-S04, SOC-S13, SOC-S07, SOC-S09 |
| Layout | LT-LIST with preview |
| Sections and components | Tabs Drafts, To approve, Scheduled, Published; each row has editor and approver; acting line (PAT-27) |
| Data | SOC-E04 |
| Actions | New, edit, approve, return with a comment, remove: SOC-P46, SOC-P47, SOC-P59, SOC-P20, SOC-P21 |
| Validation | Approver differs from the editor |
| Loading, empty, error, success | Empty: "Updates you publish appear on your page and in your followers' feeds. Write an update." Not verified: "Your organization must be verified before it can publish updates. Start verification" |
| Small screen | Preview on its own page |
| Accessibility extras | None beyond the default |
| Analytics events | `org_update_published`, `org_update_returned` |
| Features | SOC-F09 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SOC-S12.comment | What should change? | Text area | To return | — | 10 to 500 | "Say what should change" | Goes to the editor only |

### SOC-S13 Organization updates

| Aspect | Specification |
| --- | --- |
| Route | `/organizations/{orgHandle}#updates`, a section of ORG's page |
| Purpose | Read an organization's posts and follow it |
| Persona and access | Everyone |
| Reached from / leads to | ORG-S10 / SOC-S05 |
| Layout | Section inside the LT-DETAIL page of ORG |
| Sections and components | Follow button with follower count, post list |
| Data | SOC-E04, SOC-E02 |
| Actions | SOC-P48, SOC-P08, SOC-P09, SOC-P11 |
| Validation | — |
| Loading, empty, error, success | Empty: "No updates yet. Follow to hear when there is one." |
| Small screen | No difference |
| Accessibility extras | None beyond the default |
| Analytics events | `organization_followed` |
| Features | SOC-F09 |

### SOC-S14 Creator studio

| Aspect | Specification |
| --- | --- |
| Route | `/create`, `/create/posts`, `/create/articles`, `/create/audience` |
| Purpose | Plan content and learn from its use |
| Persona and access | `creator` capability |
| Reached from / leads to | IDN-S09 context switcher / SOC-S07, SOC-S09, PAY-S11 |
| Layout | LT-DASH |
| Sections and components | Comments to answer, scheduled list, drafts, series order, reach by content and group (CMP-54) with definitions |
| Data | SOC-E04, SOC-E09, SOC-E10 |
| Actions | SOC-P49, SOC-P50, SOC-P51 |
| Validation | Schedule limits of SOC-S04 |
| Loading, empty, error, success | Empty: "Your drafts and planned posts appear here. Write an article." Small group: "Not enough people yet" |
| Small screen | Lists before charts |
| Accessibility extras | Each chart has a table; series order has move buttons |
| Analytics events | `content_scheduled`, `insight_opened` |
| Features | SOC-F10 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SOC-S14.period | Period | Select | Yes | Last 28 days | 7, 28 or 90 days, or own range up to 12 months | "Choose an end after the start" | Not saved |
| SOC-S14.split | Show by | Select | No | None | Industry, country, topic | — | Not saved |

### SOC-S15 Introductions

| Aspect | Specification |
| --- | --- |
| Route | `/network/introductions`; the request form opens on a profile |
| Purpose | Ask for, pass on and answer introductions |
| Persona and access | Adults; the three people concerned |
| Reached from / leads to | Profile, SOC-S01 / MSG-S02 |
| Layout | LT-LIST; tabs To answer, Asked |
| Sections and components | Request card with purpose, message, contact's note, expiry |
| Data | SOC-E13 |
| Actions | SOC-P52, SOC-P53, SOC-P54, SOC-P55, SOC-P60 |
| Validation | Limits of SOC-B28 |
| Loading, empty, error, success | Empty: "Ask someone you both know to introduce you. Open a profile to start." Refused or silent: "Not possible at this time" after expiry |
| Small screen | No difference |
| Accessibility extras | None beyond the default |
| Analytics events | `introduction_asked`, `introduction_accepted` |
| Features | SOC-F11 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SOC-S15.contact_id | Who could introduce you? | Radio list | Yes | — | One shared contact | "Choose one contact" | |
| SOC-S15.purpose | What is it about? | Select | Yes | — | 5 options | "Choose a purpose" | |
| SOC-S15.message | Your message | Text area | Yes | — | 50 to 1,000 | "Write at least 50 characters" | Contact and target read it |
| SOC-S15.contact_note | Add your own note (optional) | Text area | No | — | 500 | — | For the shared contact |

## MSG — Messaging

```mermaid
flowchart LR
  S01[MSG-S01 Inbox] --> S02[MSG-S02 Conversation]
  S01 --> S03[MSG-S03 Requests]
  S01 --> S04[MSG-S04 New message]
  S04 --> S02
  S03 --> S02
  S02 --> S06[MSG-S06 Details]
  S02 --> S07[MSG-S07 Report]
  S01 --> S05[MSG-S05 Message settings]
```

### MSG-S01 Inbox

| Aspect | Specification |
| --- | --- |
| Route | `/messages`; organization side `/o/{orgHandle}/messages` |
| Purpose | Find the conversation that needs an answer |
| Persona and access | Everyone; organization side with `messaging.org_thread.read` |
| Reached from / leads to | [header] messages / MSG-S02, MSG-S03, MSG-S04, MSG-S05 |
| Layout | LT-LIST with the conversation as preview |
| Sections and components | Search, filters (All, Unread, Work, People, Groups, Archived), rows (CMP-25) with context label, "Requests (n)" |
| Data | MSG-E01, MSG-E02 |
| Actions | Open, mute, archive, search: MSG-P01, MSG-P09, MSG-P10 |
| Validation | Search from 2 characters |
| Loading, empty, error, success | Empty: "Your conversations appear here. Apply for a job, book a mentor or write to someone you know." Offline: last list with its time |
| Small screen | List only; a conversation is its own page |
| Accessibility extras | A new message is announced as "New message from {name}", at most once in 10 seconds |
| Analytics events | `conversation_opened` with kind |
| Features | MSG-F01, MSG-F03 |

### MSG-S02 Conversation

| Aspect | Specification |
| --- | --- |
| Route | `/messages/{conversationId}` |
| Purpose | Read and write in one conversation |
| Persona and access | Participants |
| Reached from / leads to | MSG-S01, JOB-S06, MNT-S07, FRL-S10, LRN-S03, EVT-S02 / the linked record, MSG-S06, MSG-S07 |
| Layout | LT-LIST preview pane, or a page of its own |
| Sections and components | Header with people or context link and closing date; thread (CMP-53); role on each message; warning banners; writing field |
| Data | MSG-E01, MSG-E02, MSG-E03 |
| Actions | Send, reply, edit, delete, open link, show a collapsed message, report: MSG-P03, MSG-P04, MSG-P05, MSG-P06, MSG-P07, MSG-P08, MSG-P17, MSG-P23, MSG-P24 |
| Validation | As the fields |
| Loading, empty, error, success | Read-only: "This conversation is closed because the application ended on {date}." Warning: "Employers don't ask for money. Don't pay to get a job. Report this." Not sent: "Not sent yet. We will try again when you are online" |
| Small screen | Writing field above the keyboard; header shrinks |
| Accessibility extras | Log role for the thread; each message is read with sender, role and time; Enter sends or makes a line, by setting |
| Analytics events | `message_sent` with kind only, `safety_warning_shown`, `safety_warning_disputed` |
| Features | MSG-F01, MSG-F03, MSG-F04, MSG-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MSG-S02.body | Message | Text area | Without file | Draft kept on the device | 5,000 | "Messages can have up to 5,000 characters" | |
| MSG-S02.files | Attach files | File | No | — | 10 files of 25 MB; allowed types of MSG-B15 | "This type of file can't be sent" | |

### MSG-S03 Requests

| Aspect | Specification |
| --- | --- |
| Route | `/messages/requests` |
| Purpose | Decide on writing from people without a relationship |
| Persona and access | Adults |
| Reached from / leads to | MSG-S01 / MSG-S02 |
| Layout | LT-LIST; tabs Received, Sent |
| Sections and components | Card with text, who it is, what you share, account age; recruiter label with organization, job and pay; the named project; group invitations with "Join" and "Refuse" |
| Data | MSG-E04 |
| Actions | Accept, decline, decline and block, report, take back: MSG-P11, MSG-P12, MSG-P13, MSG-P25, MSG-P26 |
| Validation | — |
| Loading, empty, error, success | Empty: "People you don't know can ask to write to you. Their first message waits here until you decide." Note above the buttons: "They won't know that you have read this" |
| Small screen | Buttons full width |
| Accessibility extras | Focus moves to the next request |
| Analytics events | `message_request_decided` with source and result |
| Features | MSG-F02 |

### MSG-S04 New message or group

| Aspect | Specification |
| --- | --- |
| Route | `/messages/new?to={handle}` |
| Purpose | Start a conversation, a request or a group |
| Persona and access | Adults |
| Reached from / leads to | PRO-S10 Message, MSG-S01 / MSG-S02 |
| Layout | LT-FORM in the preview pane |
| Sections and components | People picker, line that says "You can write directly" or "This will be sent as a request" |
| Data | MSG-E01, MSG-E04 |
| Actions | MSG-P16, MSG-P02, MSG-P18 |
| Validation | Mode from MSG-P16 decides the limits |
| Loading, empty, error, success | None possible: "This person does not take message requests." Limit used: "You can send more requests tomorrow" |
| Small screen | No difference |
| Accessibility extras | The change between direct and request is announced |
| Analytics events | `message_request_sent`, `group_created` |
| Features | MSG-F01, MSG-F02, MSG-F04 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MSG-S04.recipient | To | People picker | Yes | From address | 1, or 2 to 49 for a group | "Choose who you want to write to" | |
| MSG-S04.title | Group name | Text field | For a group | — | 1 to 80 | "Give the group a name" | |
| MSG-S04.body | Message | Text area | Not for a group | — | Direct 5,000; request 20 to 500 without links | "A first message needs 20 to 500 characters and no links" | |
| MSG-S04.project_id | About which project? (optional) | Select | No | From the project page | Recipient's projects you can see; request only | "That project is not available" | |

### MSG-S05 Message settings

| Aspect | Specification |
| --- | --- |
| Route | `/settings/privacy#messages` |
| Purpose | Decide who may write and what others see |
| Persona and access | Everyone; fixed and explained for ages 13 to 17 |
| Reached from / leads to | MSG-S01, [person menu] settings / PRO-S12 |
| Layout | LT-SETTINGS |
| Sections and components | Choices and the note "Messages are stored safely, but they are not end-to-end encrypted. Staff see a message only when someone reports it, or with a logged approval" |
| Data | MSG-E05 |
| Actions | MSG-P14, MSG-P15 |
| Validation | Recruiter messages need open-to-work |
| Loading, empty, error, success | Saved line beside each change |
| Small screen | No difference |
| Accessibility extras | None beyond the default |
| Analytics events | `setting_changed` |
| Features | MSG-F02 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MSG-S05.requests_from | Who can ask to write to me | Radio | Yes | People with a shared contact or organization | 4 options | — | |
| MSG-S05.recruiter_outreach | Recruiters can write to me | Switch | Yes | Off | Needs open-to-work | "Turn on open to work first" | |
| MSG-S05.show_read_state | Show when I have read a message | Switch | Yes | On | — | — | Off hides both sides |
| MSG-S05.show_presence | Show when I am online | Switch | Yes | Off | — | — | |
| MSG-S05.notification_previews | Show message text in notifications | Switch | Yes | Off | — | — | |

### MSG-S06 Conversation details

| Aspect | Specification |
| --- | --- |
| Route | `/messages/{conversationId}/details` |
| Purpose | See people, files and rules of a conversation |
| Persona and access | Participants; changes for group administrators |
| Reached from / leads to | MSG-S02 / PRO-S10; the linked record, for example JOB-S06, REC-S04, FRL-S10 or MNT-S07 |
| Layout | Sheet (CMP-18) beside the conversation |
| Sections and components | Members with role, files, mute, archive, clear, leave; context with closing date; for a thread with a minor, "All teachers of this course can see this conversation" |
| Data | MSG-E01, MSG-E02 |
| Actions | MSG-P09, MSG-P19, MSG-P20, MSG-P21, MSG-P26 |
| Validation | 50 members |
| Loading, empty, error, success | Leaving asks once: "Leave this group? You won't see new messages." |
| Small screen | Own page |
| Accessibility extras | None beyond the default |
| Analytics events | `group_left` |
| Features | MSG-F03, MSG-F04 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MSG-S06.title | Group name | Text field | Yes | Current | 1 to 80 | "Give the group a name" | |
| MSG-S06.add_people | Add people | People picker | No | — | Up to 50 members in all | "This group is full" | |
| MSG-S06.mute | Mute for | Select | No | — | 1 hour, 8 hours, 1 week, always | — | |

### MSG-S07 Report messages

| Aspect | Specification |
| --- | --- |
| Route | Dialog on MSG-S02 |
| Purpose | Send exactly the needed evidence |
| Persona and access | Present and former participants |
| Reached from / leads to | MSG-S02 message menu, MSG-S02 warning / [stay] reference result; TRS-S02 to follow the report |
| Layout | Report dialog (CMP-48) in 3 steps: choose, reason, check |
| Sections and components | Message choice, preview "Staff will see only this", block offer |
| Data | MSG-E03, TRS-E01 |
| Actions | MSG-P22, SOC-P11 |
| Validation | 1 to 20 messages |
| Loading, empty, error, success | Success: "Reported. Reference {ref}. They won't be told who reported them." |
| Small screen | Full page |
| Accessibility extras | Chosen messages are check boxes with text; the count is announced |
| Analytics events | `message_reported` with reason class |
| Features | MSG-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MSG-S07.message_ids | Choose messages | Checkbox list | Yes | The one it started from | 1 to 20 | "Choose at least one message" | |
| MSG-S07.include_neighbours | Include up to 5 messages before and after | Checkbox | No | Off | — | — | Preview changes at once |
| MSG-S07.reason | What is wrong? | Radio | Yes | — | TRS reason list | "Choose a reason" | |
| MSG-S07.text | Anything else? (optional) | Text area | No | — | 1,000 | — | |
| MSG-S07.block | Also block this person | Checkbox | No | Off | — | — | Runs after the report |

## COM — Communities

```mermaid
flowchart LR
  S01[COM-S01 Communities] --> S03[COM-S03 Community home]
  S01 --> S02[COM-S02 Create]
  S02 --> S09[COM-S09 Settings]
  S03 --> S04[COM-S04 Space]
  S04 --> S05[COM-S05 Thread or question]
  S04 --> S06[COM-S06 New thread]
  S03 --> S07[COM-S07 Library]
  S03 --> S10[COM-S10 Members]
  S03 --> S11[COM-S11 Paid membership]
  S03 --> S08[COM-S08 Moderation]
```

### COM-S01 Communities

| Aspect | Specification |
| --- | --- |
| Route | `/communities` |
| Purpose | Find a community, or return to an own one |
| Persona and access | Everyone; ages 13 to 17 see those of their institution and courses only |
| Reached from / leads to | [rail] Network, Communities; PLT-S04, SKL-S03 / COM-S03, COM-S02 |
| Layout | LT-LIST; "My communities" first |
| Sections and components | Filters type, topic, free or paid; cards with purpose, owner, members, answered questions, price |
| Data | COM-E01, COM-E02 |
| Actions | COM-P01 |
| Validation | — |
| Loading, empty, error, success | Empty: "Communities are places to ask and share. Find one for a skill you are learning." |
| Small screen | Filters in a sheet |
| Accessibility extras | None beyond the default |
| Analytics events | `community_opened` |
| Features | COM-F01 |

### COM-S02 Create a community

| Aspect | Specification |
| --- | --- |
| Route | `/communities/new`; `/o/{orgHandle}/communities/new` |
| Purpose | Set purpose, type and rules |
| Persona and access | `community.community.create` |
| Reached from / leads to | COM-S01, organization Presence / COM-S03 with the list "Before others can find it" |
| Layout | LT-FORM, 3 steps: About, Who can join, Rules |
| Sections and components | Type cards that say who reads and writes; example rules to edit |
| Data | COM-E01 |
| Actions | COM-P02, COM-P11 |
| Validation | COM-B02; address checked while typing |
| Loading, empty, error, success | Success: "Your community is a draft. Write 3 threads, then list it." |
| Small screen | One step at a time |
| Accessibility extras | None beyond the default |
| Analytics events | `community_created` with type |
| Features | COM-F01 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| COM-S02.name | Name | Text field | Yes | — | 3 to 80 | "Enter a name of at least 3 characters" | |
| COM-S02.slug | Address | Text field | Yes | From name | 3 to 60, letters, digits, hyphens; unique | "This address is taken" | |
| COM-S02.purpose | What is it for? | Text area | Yes | — | 30 to 500 | "Describe the purpose in at least 30 characters" | |
| COM-S02.type | Who can join and read | Radio cards | Yes | Public | Institution type only for institutions | — | |
| COM-S02.topics | Topics | Topic picker | Yes | — | 1 to 5 | "Choose at least one topic" | |
| COM-S02.rules | Rules | List of text | Yes | 3 examples | 1 to 15 of 300 | "Add at least one rule" | |
| COM-S02.join_questions | Questions for people who ask to join | List of text | No | — | 3 of 200; private only | — | |
| COM-S02.cover_file_id | Cover image (optional) | File | No | — | 10 MB, with description | "Describe the image" | |

### COM-S03 Community home

| Aspect | Specification |
| --- | --- |
| Route | `/communities/{communitySlug}` |
| Purpose | Judge a community before joining; see what is new after |
| Persona and access | By type |
| Reached from / leads to | COM-S01, invitation / COM-S04, COM-S07, COM-S08, COM-S09, COM-S10, COM-S11, EVT-S02 for events, EVT-S05 |
| Layout | LT-DETAIL; before joining: purpose, rules, owner, activity; after: new threads and open questions |
| Sections and components | Join panel with rules, space list, pinned threads, owner's check list for a draft |
| Data | COM-E01, COM-E02, COM-E03, COM-E04 |
| Actions | Join, ask, accept or decline an invitation, leave, notification level, take over an ownerless community: COM-P03, COM-P05, COM-P06, COM-P07, COM-P10, COM-P12, COM-P36, COM-P42 |
| Validation | Rules accepted |
| Loading, empty, error, success | Requested: "Your request was sent. You'll hear when a moderator answers." Barred: "You can join again on {date}." Suspended: the end date and "Leave"; leaving does not shorten it. Archived: "This community is closed. You can still read it"; without an owner, a former moderator or member sees "Ask to take it over". Deletion scheduled: "This community will be deleted on {date}. Download your posts." (COM-P42). Offer: "This community has no owner. Will you take it over?" |
| Small screen | Join button fixed |
| Accessibility extras | None beyond the default |
| Analytics events | `community_joined`, `community_left` |
| Features | COM-F01, COM-F02 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| COM-S03.answers | Owner's questions | Text area each | Private | — | 10 to 500 | "Answer this question" | |
| COM-S03.rules_accepted | I will follow these rules | Checkbox | Yes | Off | — | "Accept the rules to join" | |
| COM-S03.notify_level | Tell me about | Select | Yes | My threads and mentions | 4 options | — | |
| COM-S03.keep_name | When I leave | Radio | To leave | Keep my name on what I wrote | Keep name; show "Former member" | — | |

### COM-S04 Space

| Aspect | Specification |
| --- | --- |
| Route | `/communities/{communitySlug}/spaces/{spaceId}` |
| Purpose | Scan threads or questions |
| Persona and access | As the community |
| Reached from / leads to | COM-S03 / COM-S05, COM-S06 |
| Layout | LT-LIST |
| Sections and components | Rows with title, author, replies, last activity, answer mark; filters skill, unanswered, accepted |
| Data | COM-E03, COM-E04 |
| Actions | COM-P15, COM-P12 |
| Validation | — |
| Loading, empty, error, success | Empty questions: "No questions yet. Ask the first one." Announcements for members: no write button, "Moderators write here" |
| Small screen | Filters in a sheet |
| Accessibility extras | Answer state in words |
| Analytics events | `thread_list_filtered` |
| Features | COM-F02, COM-F03 |

### COM-S05 Thread or question

| Aspect | Specification |
| --- | --- |
| Route | `/communities/{communitySlug}/threads/{threadId}` |
| Purpose | Read, answer, vote and accept |
| Persona and access | As the community |
| Reached from / leads to | COM-S04, search, notification / COM-S07, skill page |
| Layout | LT-DETAIL |
| Sections and components | Question, accepted answer first with "Accepted by the asker", answers with sources and AI mark, votes, side column with skills and similar threads; moderator menu |
| Data | COM-E04, COM-E05, COM-E06 |
| Actions | Reply, vote, accept, edit, delete, add to library, moderate, report: COM-P17, COM-P18, COM-P19, COM-P20, COM-P21, COM-P22, COM-P23, COM-P24, COM-P25, COM-P26, COM-P28, COM-P31 |
| Validation | As the fields |
| Loading, empty, error, success | Locked: "This thread is locked. You can read it but not reply." Answerer after acceptance: "Your answer was accepted. Count accepted answers as skill evidence?" with Yes and Not now |
| Small screen | Skills and similar threads below |
| Accessibility extras | Replies are nested lists; the accepted mark is text |
| Analytics events | `answer_posted`, `answer_accepted`, `vote_cast` |
| Features | COM-F02, COM-F03, COM-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| COM-S05.body | Your answer or reply | Rich text | Yes | Draft kept | Answer 30 to 20,000; reply 1 to 20,000 | "Write at least 30 characters" | Autosave on device |
| COM-S05.sources | Sources (optional) | List | No | — | 20 | "Add a link or a citation" | Answers |
| COM-S05.ai_written | I used AI to write this | Checkbox | No | Off | — | — | Shown beside the answer; no evidence |
| COM-S05.reason | What needs correction? | Text area | For that vote | — | 20 to 500 | "Say what is wrong" | Author and moderators read it |

### COM-S06 New thread or question

| Aspect | Specification |
| --- | --- |
| Route | `/communities/{communitySlug}/spaces/{spaceId}/new` |
| Purpose | Write a thread that can be answered |
| Persona and access | Members, by the space's rule |
| Reached from / leads to | COM-S04 / COM-S05 |
| Layout | LT-FORM with similar threads in the side column |
| Sections and components | Fields, similar threads after the title, preview |
| Data | COM-E04 |
| Actions | COM-P16, COM-P15 |
| Validation | As the fields |
| Loading, empty, error, success | Autosave. Similar found: "These may already answer you" |
| Small screen | Similar threads above the text |
| Accessibility extras | Similar threads are announced once |
| Analytics events | `thread_created`, `similar_thread_opened` |
| Features | COM-F02, COM-F03 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| COM-S06.title | Title | Text field | Yes | — | 10 to 150; question 15 to 150 | "Enter a longer title" | |
| COM-S06.body | Text | Rich text | Yes | — | 1 to 20,000; question 30 or more | "Describe what you tried" | |
| COM-S06.skill_ids | Skills | Skill picker | For a question | — | Up to 3 | "Choose at least one skill" | |
| COM-S06.file_ids | Files (optional) | File | No | — | 10 of 25 MB; media rules of SOC-S04 | As SOC-S04 | |

### COM-S07 Library

| Aspect | Specification |
| --- | --- |
| Route | `/communities/{communitySlug}/library`, `/library/{itemId}` below it |
| Purpose | Find and curate lasting resources |
| Persona and access | As the community; curating with `community.library.manage` |
| Reached from / leads to | COM-S03, COM-S05 / COM-S05 source thread |
| Layout | LT-LIST |
| Sections and components | Collections, items with date and "Outdated", proposals tab for curators, version history |
| Data | COM-E07 |
| Actions | COM-P27, COM-P28, COM-P29 |
| Validation | As the fields |
| Loading, empty, error, success | Empty: "The best guides and answers are kept here. Propose one." Proposal sent: "A curator will look at it" |
| Small screen | Collections as a select |
| Accessibility extras | None beyond the default |
| Analytics events | `library_item_opened` |
| Features | COM-F04 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| COM-S07.kind | What are you adding? | Radio | Yes | Link | Guide; link; file; answer | — | |
| COM-S07.title | Title | Text field | Yes | — | 5 to 150 | "Enter a title" | |
| COM-S07.summary | Why is it useful? | Text area | Yes | — | 20 to 500 | "Write at least 20 characters" | |
| COM-S07.content | Guide text, link, file or answer | By kind | Yes | — | Guide 50,000; file 25 MB | "Add the content" | Saved to the attribute of the kind |
| COM-S07.collection | Collection | Combobox | Yes | General | 60 | — | |
| COM-S07.level | Level | Select | Yes | Start | 3 options | — | |
| COM-S07.review_on | Check again on | Date | Curators | In 12 months | 1 to 24 months ahead | "Choose a date within 24 months" | |
| COM-S07.rights_confirmed | I may share this resource | Checkbox | Yes | Off | — | "Say that you may share this resource" | |

### COM-S08 Moderation

| Aspect | Specification |
| --- | --- |
| Route | `/communities/{communitySlug}/moderation` |
| Purpose | Decide reports by the community's rules |
| Persona and access | `community.content.moderate` |
| Reached from / leads to | COM-S03, notification / COM-S05 |
| Layout | LT-LIST with preview; tabs Reports, Appeals, Log |
| Sections and components | Item with copy at report time, context, broken rule, earlier actions, hours left; decision panel |
| Data | COM-E08, COM-E02, TRS-E01 |
| Actions | COM-P30, COM-P31, COM-P32, COM-P33, COM-P37, COM-P39 |
| Validation | Rule and reason for each action |
| Loading, empty, error, success | Empty: "No open reports. New ones appear here with the time left to answer." Serious: "Our safety team is handling this. The content is hidden." Second decider: "{Name} already decided this" |
| Small screen | Preview on its own page |
| Accessibility extras | Keyboard: next, previous, decide; hidden media stay covered until opened |
| Analytics events | `community_report_decided` with action and hours |
| Features | COM-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| COM-S08.action | Decision | Radio | Yes | — | No action, warn, hide, remove, lock, suspend, remove member, escalate | "Choose a decision" | |
| COM-S08.rule_no | Which rule? | Select | Unless no action | Reported rule | Own rules | "Choose the rule" | |
| COM-S08.reason | Reason the person will read | Text area | Yes | — | 20 to 1,000 | "Explain in at least 20 characters" | |
| COM-S08.days | Suspend for | Number | To suspend | 7 | 1 to 90 days | "Enter 1 to 90 days" | |
| COM-S08.appeal_text | Why should we look again? | Text area | To appeal | — | 20 to 1,000 | "Explain in at least 20 characters" | Shown to the person concerned on their notice |

### COM-S09 Community settings

| Aspect | Specification |
| --- | --- |
| Route | `/communities/{communitySlug}/settings` |
| Purpose | Keep rules, spaces, roles, plan and life cycle |
| Persona and access | `community.community.manage`; plan `community.plan.manage`; figures `community.analytics.read`; transfer and archive: owner |
| Reached from / leads to | COM-S03 / COM-S10, PAY seller account |
| Layout | LT-SETTINGS: About, Figures, Rules, Spaces, Invitations, Paid membership, Alumni, Transfer and close |
| Sections and components | Fields of COM-S02 to edit; space list with move buttons; invitation links; batches to invite; "Figures" with groups under 10 shown as "Fewer than 10" |
| Data | COM-E01, COM-E03 |
| Actions | COM-P04 (also reads figures), COM-P05, COM-P06, COM-P11, COM-P13, COM-P14, COM-P34, COM-P38, COM-P41 |
| Validation | A change from private to public states "Older threads stay visible to members only" |
| Loading, empty, error, success | Listing refused: the missing items as a list. Transfer: "Waiting for {name} to accept" |
| Small screen | Section list as its own page |
| Accessibility extras | Spaces can be ordered by buttons |
| Analytics events | `community_listed`, `membership_plan_set` |
| Features | COM-F01, COM-F02, COM-F06, COM-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| COM-S09.space_name | Space name | Text field | Yes | — | 2 to 60, unique | "This name is used already" | |
| COM-S09.space_kind | Kind | Select | Yes | Discussion | Fixed after the first thread | — | |
| COM-S09.who_can_write | Who can write | Select | Yes | Members | 3 options | — | |
| COM-S09.new_owner | New owner | Member picker | To transfer | — | Member for 30 days | "Choose a member of at least 30 days" | Second factor |
| COM-S09.batch_ids | Graduates to invite | Multi-select | Alumni | — | Batches with graduates | "Choose at least one batch" | Shows how many declined before |
| COM-S09.monthly_price | Price per month | Money | One of two | — | PAY limits | "Enter a monthly or a yearly price" | Second factor |
| COM-S09.yearly_price | Price per year | Money | One of two | — | PAY limits | As above | |
| COM-S09.contents | What members get | Text area | Paid | — | 30 to 500 | "Say what members get" | |
| COM-S09.refund_rule | Refund rule | Text area | Paid | Template | 20 to 500 | "State your refund rule" | |
| COM-S09.free_space_ids | Spaces everyone can read | Multi-select | No | None | Own spaces | — | |
| COM-S09.starts_on | Starts on | Date | Paid | In 30 days | 30 days or more when there are members | "Give members 30 days' notice" | |
| COM-S09.delete_confirm | Type the community name to delete it | Text field | To delete | — | Exact name; archived only | "Type the name exactly" | Second factor; shows member count, export end date and refunds |

### COM-S10 Members and directory

| Aspect | Specification |
| --- | --- |
| Route | `/communities/{communitySlug}/members` |
| Purpose | See members, handle requests and roles; find fellow graduates |
| Persona and access | Members; requests and roles with `community.member.manage` |
| Reached from / leads to | COM-S03 / profiles, MSG-S04 |
| Layout | LT-LIST; tabs Members, Requests, Directory (alumni) |
| Sections and components | Rows with role and join date; request answers; directory filters programme, year, city, mentoring; "What others see about me" |
| Data | COM-E02 |
| Actions | COM-P08, COM-P09, COM-P31, COM-P35, COM-P36 |
| Validation | Reason for the expert role |
| Loading, empty, error, success | Empty requests: "No one is waiting." Empty directory: "Members choose to appear here. Choose what others see about you." |
| Small screen | Row actions in a menu |
| Accessibility extras | None beyond the default |
| Analytics events | `join_request_decided`, `directory_searched` |
| Features | COM-F01, COM-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| COM-S10.role | Role | Select | Yes | Member | 4 roles | "A community needs an owner" | |
| COM-S10.role_reason | Why this person is an expert | Text field | For expert | — | 10 to 300 | "Give a reason" | |
| COM-S10.directory_fields | Show in the directory | Checkboxes | No | None | City, employer, role, open to mentoring, contact | — | Own entry |

### COM-S11 Paid membership

| Aspect | Specification |
| --- | --- |
| Route | `/communities/{communitySlug}/membership` |
| Purpose | Decide with full facts, pay, and leave as easily |
| Persona and access | Adults |
| Reached from / leads to | COM-S03 / PAY checkout, COM-S03 |
| Layout | LT-FOCUS |
| Sections and components | Contents, price summary (CMP-49), renewal date, refund rule, free spaces; for members: paid until, cancel |
| Data | COM-E01, COM-E02, PAY-E07 |
| Actions | COM-P40; cancelling in PAY |
| Validation | One period chosen |
| Loading, empty, error, success | After payment: "Confirming payment. This can take a minute." Cancelled: "You have access until {date}" |
| Small screen | Price and button fixed |
| Accessibility extras | Price read with period and tax |
| Analytics events | `membership_checkout_started` |
| Features | COM-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| COM-S11.period | Pay | Radio | Yes | Monthly | Offered periods | — | |

## EVT — Events and competitions

```mermaid
flowchart LR
  S01[EVT-S01 Events] --> S02[EVT-S02 Event]
  S02 --> S03[EVT-S03 Register]
  S03 --> S04[EVT-S04 My events]
  S04 --> S08[EVT-S08 Live room]
  S04 --> S09[EVT-S09 Team and entry]
  S04 --> S12[EVT-S12 Contest]
  S04 --> S14[EVT-S14 Career fair]
  S05[EVT-S05 Event editor] --> S06[EVT-S06 Organizer desk]
  S06 --> S07[EVT-S07 Check-in]
  S06 --> S11[EVT-S11 Results desk]
  S10[EVT-S10 Judging] --> S11
  S11 --> S13[EVT-S13 Results and board]
  S15[EVT-S15 Booth] --> S14
```

### EVT-S01 Events

| Aspect | Specification |
| --- | --- |
| Route | `/events` |
| Purpose | Find an event by subject, date and place |
| Persona and access | Everyone |
| Reached from / leads to | [rail] Network, Events; PLT-S04 / EVT-S02, EVT-S04 |
| Layout | LT-LIST; own events first |
| Sections and components | Filters kind, date, online or city, language, free; cards with reader's time, price, places left when under 10 |
| Data | EVT-E01, EVT-E02 |
| Actions | EVT-P01 |
| Validation | — |
| Loading, empty, error, success | Empty: "No events match. Clear filters, or follow a topic to hear of new ones." |
| Small screen | Filters in a sheet |
| Accessibility extras | Dates in words, not only in a calendar |
| Analytics events | `event_searched` |
| Features | EVT-F01 |

### EVT-S02 Event

| Aspect | Specification |
| --- | --- |
| Route | `/events/{eventId}/{slug}` |
| Purpose | Decide whether to take part |
| Persona and access | By audience |
| Reached from / leads to | EVT-S01, feed, community / EVT-S03, EVT-S13, ORG-S10 organizer, MSG-S02 |
| Layout | LT-DETAIL; register panel in the side column |
| Sections and components | State, times in own and local zone, agenda, speakers, access facts, price, refund rule, recording, rules, prizes, rubric |
| Data | EVT-E01, EVT-E02, EVT-E03, EVT-E04 |
| Actions | Register, add to calendar, ask a question of the organizer: EVT-P03, EVT-P12 |
| Validation | — |
| Loading, empty, error, success | Changed: "The start moved from {a} to {b}. You can cancel for a full refund until {date}." Cancelled: "This event was cancelled. Paid tickets are refunded in full." Past: "This event has ended" and similar ones |
| Small screen | Register button fixed |
| Accessibility extras | Access facts come before the register button; unknown is stated as unknown |
| Analytics events | `event_opened`, `registration_started` |
| Features | EVT-F01, EVT-F02 |

### EVT-S03 Register

| Aspect | Specification |
| --- | --- |
| Route | `/events/{eventId}/{slug}/register` |
| Purpose | Get a place, free or paid |
| Persona and access | Signed in; ages 13 to 17 by EVT-B28 |
| Reached from / leads to | EVT-S02, offer message / PAY-S02 checkout, EVT-S04, PLT-S20 |
| Layout | LT-FOCUS |
| Sections and components | Ticket types, questions with reason, price summary, hold time (CMP-58 without alarm) |
| Data | EVT-E03, EVT-E04 |
| Actions | EVT-P12, EVT-P15, EVT-P61 |
| Validation | As the fields |
| Loading, empty, error, success | Full: "All places are taken. Join the waiting list? We offer free places in order." Hold ended: "Your seat was held until {time}. Choose again." Approval needed: "The organizer answers by {date}. Without an answer the request is closed." Success: "You're registered" with calendar and ticket |
| Small screen | One step at a time |
| Accessibility extras | Time left is announced at 5 and 1 minutes; it can be held again once |
| Analytics events | `registration_completed`, `waitlist_joined` |
| Features | EVT-F02 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EVT-S03.ticket_type_id | Ticket | Radio | Yes | Only one if single | On sale | "Choose a ticket" | |
| EVT-S03.answers | Organizer's questions | By question | As set | — | 500 each | "Answer this question" | Each shows why it is asked |
| EVT-S03.access_needs | What do you need to take part? (optional) | Text area | No | — | 500 | — | Named staff only; deleted 7 days after |
| EVT-S03.coupon | Coupon (optional) | Text field | No | — | PAY rule | "This coupon can't be used here" | |
| EVT-S03.accept_waitlist | Join the waiting list if it is full | Checkbox | No | On | — | — | |

### EVT-S04 My events

| Aspect | Specification |
| --- | --- |
| Route | `/events?mine=1`, `/events/{eventId}/{slug}/ticket` |
| Purpose | Tickets, joining, cancelling, record |
| Persona and access | The registered person |
| Reached from / leads to | EVT-S01, calendar / EVT-S08, EVT-S09, EVT-S12, EVT-S14 |
| Layout | LT-LIST; Upcoming, Waiting, Past |
| Sections and components | Ticket with code, place in the waiting list, offer with end time, attendance record, dispute; organizer announcements with "Report"; removal reason with "Contest" (20 to 500, 14 days); per sponsor "Share my name and email with {sponsor}", off, with "Stop sharing" and "Already shared details cannot be taken back"; no sponsor choice under 18 |
| Data | EVT-E04, EVT-E05 |
| Actions | EVT-P13, EVT-P14, EVT-P15, EVT-P21, EVT-P58, EVT-P63, EVT-P65, EVT-P67 |
| Validation | Dispute text 20 to 500 |
| Loading, empty, error, success | Empty: "Events you register for appear here with your ticket. Find an event." Cancel dialog shows the exact refund. Postponed: "No new date yet. You can cancel for a full refund." |
| Small screen | Ticket fills the screen and works offline |
| Accessibility extras | The code has a text number that staff can type |
| Analytics events | `registration_cancelled`, `offer_accepted` |
| Features | EVT-F02, EVT-F03 |

### EVT-S05 Event editor

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/events/new`, `/o/{orgHandle}/events/{eventId}/edit`; personal host `/communities/{communitySlug}/events/new` |
| Purpose | Prepare, check and publish |
| Persona and access | `events.event.manage`; publish `events.event.publish` |
| Reached from / leads to | [rail] Presence, COM-S03 / EVT-S02, EVT-S06 |
| Layout | LT-FORM: About, Sessions, Tickets, People, Rules and results, Check |
| Sections and components | Sections by kind; list of missing facts; preview |
| Data | EVT-E01, EVT-E02, EVT-E03, EVT-E09 |
| Actions | EVT-P02, EVT-P04, EVT-P05, EVT-P08, EVT-P09, EVT-P10, EVT-P11, EVT-P52, EVT-P55, EVT-P62 (draft only), EVT-P66 |
| Validation | Full check on publish |
| Loading, empty, error, success | Autosave for drafts. After publishing, a change of time says "{n} people will be told" before saving. Postponing without a date says "Paid attendees can cancel for a full refund. Without a new date in 90 days the event is cancelled and refunded" |
| Small screen | One section at a time |
| Accessibility extras | None beyond the default |
| Analytics events | `event_published` with kind and format |
| Features | EVT-F01, EVT-F02, EVT-F05, EVT-F06, EVT-F08 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EVT-S05.kind | Kind of event | Radio cards | Yes | — | 6 kinds; EVT-B01 | "Your account can hold free events only" | Fixed after publishing |
| EVT-S05.sponsors | Sponsors | Organization picker | No | None | Verified organizations | "Choose a verified organization" | EVT-P66 |
| EVT-S05.format | Format | Radio | Yes | Online | 3 options | — | |
| EVT-S05.title | Title | Text field | Yes | — | 10 to 120 | "Enter a title of at least 10 characters" | |
| EVT-S05.description | Description | Rich text | Yes | — | 50 to 10,000 | "Describe the event" | |
| EVT-S05.skill_ids | Skills | Skill picker | No | — | 10 | — | Needed for evidence |
| EVT-S05.lang | Language | Select | Yes | Interface language | — | — | |
| EVT-S05.audience | Who can attend | Select | Yes | Everyone | 5 options | — | |
| EVT-S05.open_to_minors | Open to ages 13 to 17 | Checkbox | No | Off | Institution events only | — | |
| EVT-S05.safeguarding_contact | Safeguarding contact | Text field | If open to minors | — | 200 | "Name a safeguarding contact" | |
| EVT-S05.access_facts | Access | Yes, no or unknown each | Yes | Unknown | Step-free, captions, sign language, quiet room, contact | "Say whether the place has step-free access" | Step-free required in person |
| EVT-S05.session_title | Session title | Text field | Yes | Event title | 120 | "Enter a title" | Per session |
| EVT-S05.starts_local | Starts | Date and time | Yes | — | Future | "Choose a time in the future" | Per session |
| EVT-S05.ends_local | Ends | Date and time | Yes | — | After the start | "The end must be after the start" | Per session |
| EVT-S05.tz | Time zone | Select | Yes | Organization's | IANA | — | Per session |
| EVT-S05.place | Place | Address fields | In person | — | Name, address, country | "Enter the address" | |
| EVT-S05.capacity | Places | Number | In person | — | 1 to 100,000 | "Not below the {n} places taken" | |
| EVT-S05.is_recorded | Sessions are recorded | Switch | Yes | Off | — | — | Shown before joining |
| EVT-S05.staff_roles | Speakers, hosts, judges, door staff | People picker with role | No | — | Must accept | "A judge can't take part in this event" | |
| EVT-S05.ticket_name | Ticket name | Text field | Yes | General | 80, unique | "This name is used already" | Per ticket |
| EVT-S05.ticket_price | Price | Money | No | Free | PAY limits; seller account | "Finish your seller account first" | Per ticket |
| EVT-S05.ticket_quota | Places for this ticket | Number | No | All | Not above places | "More than the event has" | Per ticket |
| EVT-S05.sales_period | On sale | Two dates | No | Now to start | End after start | "Choose an end after the start" | `sales_from`, `sales_until` |
| EVT-S05.needs_approval | I approve each person | Switch | Yes | Off | — | — | Per ticket |
| EVT-S05.questions | Questions | List: text, why, type, required | No | — | 10 | "Say why you ask" | Refuses protected characteristics |
| EVT-S05.refund_rule | Refunds | Radio | Paid | Until 7 days before | 3 options | — | |
| EVT-S05.rules | Rules | Rich text | Contest, hackathon | Template | 20,000 | "Publish the rules first" | |
| EVT-S05.prizes | Prizes | List: name, value, giver, conditions | No | — | 20 | "Say who gives the prize" | "You deliver prizes yourself" |
| EVT-S05.submission_deadline | Submissions close | Date and time | Hackathon | — | Inside the event | "Choose a time during the event" | |
| EVT-S05.rubric | Judging criteria | List: name, weight, scale | Hackathon | 4 examples | Weights sum to 100 | "Weights must add up to 100" | Order breaks ties |
| EVT-S05.min_judges | Judges for each entry | Number | Hackathon | 3 | 3 to 9 | "At least 3" | |
| EVT-S05.assessment_version_id | Contest tasks | Select from ASM | Contest | — | Published version | "Choose published tasks" | |
| EVT-S05.contest_mode | Timing | Radio | Contest | Same time for all | Fixed; window | — | |
| EVT-S05.freeze_minutes | Freeze the board for the last | Number | No | 0 | 0 to 60 minutes | "Enter 0 to 60" | |
| EVT-S05.evidence_mark | Points needed for skill evidence | Percent | No | 60 | 1 to 100 | "Enter 1 to 100" | |
| EVT-S05.certificate_template_id | Certificate (optional) | Select | No | None | CRD template | — | |
| EVT-S05.board | Leaderboard: scope, series, period, size, method | Group | No | Off | Size 10 to 100; method 20 to 1,000 | "Explain the method" | Saved to EVT-E09 |

### EVT-S06 Organizer desk

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/events`, `/o/{orgHandle}/events/{eventId}` |
| Purpose | Run an event before, during and after |
| Persona and access | `events.registration.read` and event roles; sponsor staff with `events.registration.export` see only their consented contacts |
| Reached from / leads to | [rail] Presence / EVT-S05, EVT-S07, EVT-S08, EVT-S11 |
| Layout | LT-DASH; then table of registrations (CMP-26) |
| Sections and components | Needs action (approvals, disputes, scans to review), places taken, waiting list, registrations, attendance, change and cancel |
| Data | EVT-E01, EVT-E04, EVT-E05, EVT-E12, EVT-E13, EVT-E14 |
| Actions | EVT-P50, EVT-P16, EVT-P60, EVT-P20, EVT-P54, EVT-P06, EVT-P07, EVT-P64, EVT-P65, EVT-P68 |
| Validation | Reasons as below |
| Loading, empty, error, success | Empty: "No one has registered yet. Share the event." Cancel: "This cancels {n} registrations and refunds {amount}. It can't be undone" with second factor (PAT-08, PAT-16) |
| Small screen | Table becomes cards |
| Accessibility extras | None beyond the default |
| Analytics events | `event_cancelled`, `attendance_closed` |
| Features | EVT-F01, EVT-F02, EVT-F03 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EVT-S06.reason | Reason people will read | Text area | To cancel or decline | — | 20 to 500 | "Explain in at least 20 characters" | |
| EVT-S06.new_times | New date | Date and time per session | To postpone | — | Future, or "Not decided yet" | "Choose a new time" | |
| EVT-S06.export_purpose | Why do you need the list? | Text field | To export | — | 10 to 200 | "State the purpose" | Second factor, logged |
| EVT-S06.announce_states | Send to | Checkboxes | To announce | Confirmed | At least one | "Choose who gets it" | |
| EVT-S06.announce_text | Announcement | Text area | To announce | — | 20 to 1,000; 3 a day | "You can send 3 a day" | |
| EVT-S06.no_marketing | This is about the event, not marketing | Checkbox | To announce | Off | Must be on | "Confirm this" | Recipients get a report link |
| EVT-S06.contest_outcome | Contest: keep or reinstate, with reason | Radio and text | To decide | — | Not the remover; 20 to 500 | "Another person must decide" | |
| EVT-S06.sponsor_export_purpose | Why do you need the contacts? | Text field | Sponsor export | — | 10 to 200 | "State the purpose" | Sponsor staff, second factor; consented adults only |

### EVT-S07 Check-in

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/events/{eventId}/check-in` |
| Purpose | Admit people quickly, also offline |
| Persona and access | Accepted `check_in` staff |
| Reached from / leads to | EVT-S06 / [return] EVT-S06 |
| Layout | LT-FOCUS, large result area |
| Sections and components | Camera (PAT-14), number field, name search, counter, list to upload |
| Data | EVT-E05 |
| Actions | EVT-P17, EVT-P18, EVT-P19, EVT-P59 |
| Validation | Signature, event, state |
| Loading, empty, error, success | Before use: "Download the list so that you can work without a network." Good: name and ticket. "Already checked in at 09:12." "This ticket was cancelled." Offline: "{n} scans wait to be uploaded" |
| Small screen | Main use |
| Accessibility extras | Result by text, colour, sound and vibration; the number field works without a camera |
| Analytics events | `checkin_synced` with count |
| Features | EVT-F03 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EVT-S07.ticket_code | Ticket number | Text field | Or scan | — | Signed code | "This number isn't valid" | |
| EVT-S07.manual_reason | Reason for entry without ticket | Text field | Manual | — | 5 to 200 | "Give a reason" | |

### EVT-S08 Live event room

| Aspect | Specification |
| --- | --- |
| Route | `/events/{eventId}/{slug}/live/{sessionId}` |
| Purpose | Take part in or host a session |
| Persona and access | Registered; hosts with `events.session.host` |
| Reached from / leads to | EVT-S04, calendar / resources and recording on EVT-S02 |
| Layout | LT-PLAYER; stage, then tabs Questions, Resources, People |
| Sections and components | Entry check with recording notice, stage with captions, question list with "useful", host controls, sound-only switch |
| Data | EVT-E02, EVT-E05, PLT-E19 |
| Actions | EVT-P22, EVT-P23, EVT-P24, EVT-P56 |
| Validation | Recording notice seen |
| Loading, empty, error, success | Early: "This session opens at {time}." No questions: "Ask something. Others can mark it as useful." Host lost: "The host is reconnecting" |
| Small screen | Stage on top, tabs below |
| Accessibility extras | Captions on by one press; all controls by keyboard; chat announcements can be switched off |
| Analytics events | `session_joined`, `question_asked` |
| Features | EVT-F04 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EVT-S08.text | Your question | Text area | Yes | — | 10 to 500; 5 open | "Write at least 10 characters" | |
| EVT-S08.anonymous | Hide my name from attendees | Checkbox | No | Off | — | — | Hosts see the name |
| EVT-S08.answer | Written answer | Text area | Host | — | 2,000 | "Write an answer" | |

### EVT-S09 Team and entry

| Aspect | Specification |
| --- | --- |
| Route | `/events/{eventId}/{slug}/team` |
| Purpose | Form a team and submit in time |
| Persona and access | Registered participants |
| Reached from / leads to | EVT-S04 / team thread MSG-S02, EVT-S13, project |
| Layout | LT-DETAIL; entry in the main column, team in the side column |
| Sections and components | Deadline in own time, members, join code, board of teams, entry form, versions with time |
| Data | EVT-E06, EVT-E07 |
| Actions | EVT-P25, EVT-P26, EVT-P27, EVT-P28, EVT-P29 |
| Validation | Drafts accept anything; submit needs all |
| Loading, empty, error, success | No team: "Create a team or enter a join code. You can also work alone if the rules allow it." Submitted: "Received at 17:42:10. You can change it until 18:00." Late: "Submissions closed at 18:00. Your last complete version from 17:42 counts" |
| Small screen | Submit fixed |
| Accessibility extras | Time left announced at 60, 15 and 5 minutes |
| Analytics events | `team_created`, `entry_submitted` |
| Features | EVT-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EVT-S09.team_name | Team name | Text field | Yes | — | 2 to 60, unique | "This name is taken" | |
| EVT-S09.looking_for | We are looking for (optional) | Text field | No | — | 300 | — | Puts the team on the board |
| EVT-S09.join_code | Join code | Text field | To join | — | 8 characters | "This code doesn't work" | |
| EVT-S09.title | Entry title | Text field | Yes | — | 5 to 120 | "Enter a title" | |
| EVT-S09.summary | What did you build? | Text area | Yes | — | 100 to 3,000 | "Write at least 100 characters" | "Don't name your school or employer" |
| EVT-S09.links | Links | List of URL | Link or file | — | 10 | "Add a link or a file" | |
| EVT-S09.files | Files | File | Link or file | — | 10 of 100 MB | "This file is too large" | |
| EVT-S09.third_party | Work by others that you used | Text area | Yes | — | 1,000; "None" allowed | "Say what you used, or None" | |
| EVT-S09.ai_use | How you used AI | Text area | Yes | — | 1,000; "None" allowed | "Say how you used AI, or None" | |
| EVT-S09.contribution | My part | Text area | Each member | — | 20 to 500 | "Describe your part" | Each confirms own |

### EVT-S10 Judging

| Aspect | Specification |
| --- | --- |
| Route | `/events/{eventId}/{slug}/judging` |
| Purpose | Score assigned entries blind and independently |
| Persona and access | Accepted judges |
| Reached from / leads to | PLT-S01 invitation notification / EVT-S13 |
| Layout | LT-LIST with entry as preview |
| Sections and components | Entries by number, conflict question first, entry content, scorecard (CMP-43) beside the rubric |
| Data | EVT-E08, EVT-E07 |
| Actions | EVT-P30, EVT-P31, EVT-P32 |
| Validation | Every criterion scored before locking |
| Loading, empty, error, success | Empty: "No entries are assigned to you yet." Conflict declared: "Thank you. This entry goes to another judge." Locked: "Your scores are final. You can now see the others" |
| Small screen | Scorecard as a second step |
| Accessibility extras | Scores as number fields, not sliders only |
| Analytics events | `judgement_locked`, `judge_recused` |
| Features | EVT-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EVT-S10.conflict | Do you know this team or have an interest? | Radio | Yes | No default | No; yes | "Answer before you open the entry" | |
| EVT-S10.conflict_kind | What kind? | Select | If yes | — | 5 kinds | "Choose one" | Organizer sees it |
| EVT-S10.score | Score per criterion | Number | Yes | — | Inside the scale | "Enter 0 to {max}" | |
| EVT-S10.comment | Comment for the team | Text area | Below half | — | 30 to 1,000 | "Explain this score in at least 30 characters" | Shown without the judge's name |

### EVT-S11 Results desk

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/events/{eventId}/results` |
| Purpose | Assign judges, clear blockers, publish and correct |
| Persona and access | `events.result.publish`; corrections `events.result.change` |
| Reached from / leads to | EVT-S06 / EVT-S13 |
| Layout | LT-LIST with a status line of what blocks publishing |
| Sections and components | Judge plan with gaps, ranking preview, integrity reviews, appeals, versions, second approval |
| Data | EVT-E07, EVT-E08, EVT-E01 |
| Actions | EVT-P33, EVT-P34, EVT-P35, EVT-P40, EVT-P51, EVT-P53, EVT-P57 |
| Validation | No open review in a prize place; enough judgements |
| Loading, empty, error, success | Blocked: "1 review is open in a prize place. Decide it first." Judging again: "214 of 380 attempts judged again" |
| Small screen | Reading and approving; judge plan states that a wide screen is better |
| Accessibility extras | Ranking as a table with headers |
| Analytics events | `results_published` with stage, `results_corrected` |
| Features | EVT-F05, EVT-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EVT-S11.outcome | Decision | Radio | Yes | — | Review: clear, disqualify. Appeal: uphold, refuse | "Choose a decision" | After the participant answered, or after 48 hours |
| EVT-S11.reason | Reason | Text area | Yes | — | 20 to 1,000 | "Explain in at least 20 characters" | The participant reads it |
| EVT-S11.rejudge_question | Wrong task | Select | To judge again | — | Tasks of the contest | "Choose the task" | |
| EVT-S11.rejudge_action | What to do | Radio | To judge again | Judge again | Judge again; remove for all | — | |

### EVT-S12 Contest

| Aspect | Specification |
| --- | --- |
| Route | `/events/{eventId}/{slug}/contest` |
| Purpose | Enter, see time and standings |
| Persona and access | Registered participants; standings as the event |
| Reached from / leads to | EVT-S04 / ASM workspace `/attempts/{attemptId}`, EVT-S13 |
| Layout | LT-DASH before and after, board in a table |
| Sections and components | Rules, start time, system check, "Enter contest", standings around me, frozen mark, evaluations still running |
| Data | EVT-E07, ASM-E06 |
| Actions | EVT-P38, EVT-P39 |
| Validation | Rules accepted |
| Loading, empty, error, success | Before: "The contest starts at {time} your time." Judging again: "Task 3 is being judged again for everyone. Results wait." Private notice of a review: "We need to look at your entry. Nothing is decided. Tell us how you worked by {date}" with EVT-P37 |
| Small screen | Own row first |
| Accessibility extras | Board updates are not announced; own rank is on request |
| Analytics events | `contest_entered` |
| Features | EVT-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EVT-S12.rules_accepted | I accept the contest and AI rules | Checkbox | Yes | Off | — | "Accept the rules to enter" | |
| EVT-S12.statement | Your answer or appeal | Text area | To answer | — | 50 to 2,000 | "Write at least 50 characters" | |
| EVT-S12.files | Files (optional) | File | No | — | 5 of 25 MB | "This file is too large" | |

### EVT-S13 Results and leaderboard

| Aspect | Specification |
| --- | --- |
| Route | `/events/{eventId}/{slug}/results`, `/leaderboards/{leaderboardId}` |
| Purpose | Read results with their method; choose how to appear |
| Persona and access | Everyone by audience; own row in private |
| Reached from / leads to | EVT-S02, notification / SOC-S06, project |
| Layout | LT-DETAIL |
| Sections and components | Provisional or final mark, version with reason, table with names, aliases or "Participant", method, own result with scores by criterion |
| Data | EVT-E07, EVT-E09 |
| Actions | EVT-P36, EVT-P37, EVT-P41, EVT-P42, SOC-P31 |
| Validation | Alias rules |
| Loading, empty, error, success | Waiting: "Results appear after judging and checks." Small board: "This board opens when 10 people have results." Correction: "Changed on {date}: {reason}" |
| Small screen | Rank, name, points only |
| Accessibility extras | Shared ranks are read as "shared rank 1" |
| Analytics events | `leaderboard_choice_made`, `result_appealed` |
| Features | EVT-F05, EVT-F06, EVT-F08 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EVT-S13.display | Show me on the board | Radio | Yes | Don't show me | Not shown; name; alias | "People under 18 can't appear by name or alias" | |
| EVT-S13.alias | Alias | Text field | For alias | — | 3 to 30 | "Choose another alias" | |

### EVT-S14 Career fair

| Aspect | Specification |
| --- | --- |
| Route | `/events/{eventId}/{slug}/fair` |
| Purpose | Choose booths, queue, and meet |
| Persona and access | Registered adults |
| Reached from / leads to | EVT-S04 / JOB-S02, PLT-S21 |
| Layout | LT-LIST; "My places" fixed on top |
| Sections and components | Booth cards with jobs and expected wait, sharing dialog with audience preview, call panel with time left |
| Data | EVT-E10, EVT-E11, JOB-E01 |
| Actions | EVT-P45, EVT-P46, EVT-P47 |
| Validation | 3 places |
| Loading, empty, error, success | Empty places: "Join up to 3 queues. We call you when it's your turn." Called: "{Employer} is ready for you. Join within 3 minutes." Missed: "You missed the call and moved down 3 places" |
| Small screen | Call panel fills the screen |
| Accessibility extras | A call is announced at once and by notification; more time can be asked once, 3 minutes |
| Analytics events | `fair_queue_joined`, `fair_meeting_joined` |
| Features | EVT-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EVT-S14.share_profile | Share my name and profile | Checkbox | Yes | Off | — | "The employer needs your name to meet you" | |
| EVT-S14.share_resume_version_id | Share a résumé (optional) | Select | No | None | Own résumés | — | For this employer only |
| EVT-S14.share_contact | They may contact me later | Checkbox | No | Off | — | — | |
| EVT-S14.slot_at | Time | Slot picker (CMP-50) | Slot booths | — | Free slot | "This time was just taken" | |

### EVT-S15 Booth

| Aspect | Specification |
| --- | --- |
| Route | `/o/{orgHandle}/events/{eventId}/booth` |
| Purpose | Prepare a booth and meet visitors in order |
| Persona and access | `events.booth.manage` and booth staff |
| Reached from / leads to | PLT-S01 invitation, [rail] Presence / REC-S04 for candidate follow-up |
| Layout | LT-DASH; "Call next" as the main action |
| Sections and components | Queue count, current visitor with shared data only, timer, next step, pause, visitors who agreed to contact |
| Data | EVT-E10, EVT-E11 |
| Actions | EVT-P43, EVT-P44, EVT-P48, EVT-P49 |
| Validation | As the fields |
| Loading, empty, error, success | Empty: "No one is waiting. Visitors see your jobs and can join." Visitor did not come: "They have moved down the queue. Call the next person" |
| Small screen | Works for calling and notes |
| Accessibility extras | Timer in text; no alarm sound by default |
| Analytics events | `fair_meeting_completed` with next step |
| Features | EVT-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EVT-S15.name | Booth name | Text field | Yes | Organization name | 80 | "Enter a name" | |
| EVT-S15.pitch | Who are you looking for? | Text area | Yes | — | 50 to 1,000 | "Write at least 50 characters" | |
| EVT-S15.job_ids | Jobs | Multi-select | No | — | 20 open jobs | — | |
| EVT-S15.mode | How people meet you | Radio | Yes | Queue | Queue; booked times | — | |
| EVT-S15.meeting_minutes | Meeting length | Number | Yes | 8 | 5 to 20 | "Enter 5 to 20 minutes" | |
| EVT-S15.desk_label | Desk (in person) | Text field | In person | — | 40 | "Enter the desk" | |
| EVT-S15.staff | Staff | Member picker | Yes | Self | Members of the organization | "Add at least one person" | |
| EVT-S15.next_step | Next step | Radio | To finish | — | Invite to apply; contact later; no step | "Choose a next step" | "Contact later" needs the visitor's agreement |
| EVT-S15.note | Note (optional) | Text area | No | — | 500 | — | Your organization only |
