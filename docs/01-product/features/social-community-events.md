# Network, messaging, communities and events

This group covers how people meet, talk, share knowledge and take part in events: the professional network (SOC), private messaging (MSG), communities (COM), and events and competitions (EVT). It exists to help people reach work, knowledge and help. It is not built to hold attention for its own sake. Entities are in the [data part](../../02-architecture/data/social-community-events.md), operations in the [API part](../../02-architecture/api/social-community-events.md), and screens in the [screen part](../../03-experience/screens/social-community-events.md). Values marked "(config)" are starting assumptions.

Behaviour that a review proposes but the owner has not accepted is not in this file. It is listed in the [gap register](../GAP_REGISTER.md#5-proposed-product-behaviour).

## SOC — Professional network

SOC decides who is connected to whom, what people publish, and in which order a feed shows it. It gives a verified result a voice, and it gives an organization a public one. It does not decide whether a claim is true (SKL, CRD), and it does not remove content for policy reasons on its own authority: TRS decides and SOC carries it out. The page of an organization belongs to ORG (ORG-E07); SOC supplies only its posts and followers.

Blocking and muting ship in R1, with TRS-F01 and MSG-F02, because private messages open in R1. Connections, posts and the feed follow in R3. SOC owns the block record in both releases.

### Business rules

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| SOC-B01 | A connection is mutual and needs acceptance. A request stays pending until it is accepted, declined, withdrawn or 90 days old (config), then it expires | Old requests carry no real intent |
| SOC-B02 | A person sends at most 100 requests in any 7 days, or 30 while the account is younger than 30 days, and has at most 500 pending sent requests (config) | Limits mass contact |
| SOC-B03 | A decline is silent: the sender keeps seeing "Sent" until the expiry date. After a decline, withdrawal or expiry the same sender waits 90 days (config). After two declines only the other person can ask | Protects the person who declines |
| SOC-B04 | A person has at most 10,000 connections and 5,000 follows (config) | A bound for storage and for feed cost |
| SOC-B05 | A block works both ways at once and is never announced. Neither person sees the other's profile, posts, comments, reactions, search result, suggestion, presence, mention or community activity. The connection, both follows, pending requests and pending introductions end. Unblocking restores none of them | Stops contact without starting a dispute |
| SOC-B06 | A block does not cancel an application, booking, contract, enrolment or event place. In a shared context thread the blocked person's messages arrive collapsed as "Message from someone you blocked". The blocker can end the context by its own rules. In shared communities both see "Hidden content" in place of the other's text | A block must not break a duty that a third party relies on |
| SOC-B07 | Blocking an organization hides its posts, promoted items and outreach. Its active applications continue | A person may refuse marketing and still finish an application |
| SOC-B08 | A mute is one-way and silent. It hides a person, organization or topic from the feed and from notifications. It does not change access or messages | A lighter tool than a block |
| SOC-B09 | Feed ranking may use only: age of the post; relationship (connected, followed, shared community); topics the person follows; the person's stated career goal and skills, with personalization consent; useful reactions by people they follow; "show less" choices; and variety of authors and topics | Signals a person can understand and change |
| SOC-B10 | Feed ranking must not use: message content; job search, applications or rejections; assessment scores; protected characteristics or guesses about them; health, mood or personality inference; precise location; time spent looking at a post; money paid by the author; or activity outside the platform | Privacy, fairness and the rule against paid credibility |
| SOC-B11 | Every feed offers "Latest", which lists posts from connections and follows by time with no ranking. The choice is remembered. It is the default when personalization consent is missing | Control over ranking |
| SOC-B12 | Every ranked item states one true reason, chosen from the signals that placed it | A reason that is not the real one misleads |
| SOC-B13 | The feed loads 20 items at a time and stops after 60 items or when nothing newer is left, whichever is first (config). The stop shows "You are up to date". Going on needs a deliberate choice. There is no autoplay with sound, streak, countdown or badge for time spent | The feed serves a purpose and then ends |
| SOC-B14 | Promoted items come only from JOB-F10, carry the label "Promoted", are at most 1 in 10 items and never the first (config), and never appear for people under 18 | Labelled paid placement |
| SOC-B15 | Post audiences are `public` (anyone, also signed out), `members` (signed in), `connections`, and `organization` (members of the posting organization). After publishing an audience can be narrowed, never widened | People respond to a known audience |
| SOC-B16 | A published post can be edited at any time. Each saved change adds a revision. The post shows "Edited" and anyone who can see the post can see its earlier text. A poll cannot be edited after its first vote | Responses must stay honest in context |
| SOC-B17 | Deleting a post hides it at once with its comments, reactions and plain reposts, and erases it after 30 days. A quote stays and shows "This post was deleted". Deleting a comment that has replies leaves "Comment deleted". A copy held as evidence for an open case stays with TRS only | The author controls their words; others keep theirs |
| SOC-B18 | A person who adds an image, audio or video must say whether it was made or materially changed with AI. The label "Made or changed with AI" is then shown on every surface. Media made by the platform's AI service gets the label automatically. File provenance data is kept. Only staff can remove a label | Viewers must be able to judge media |
| SOC-B19 | Synthetic media that shows a real person saying or doing something they did not, without their stated consent, is not allowed, labelled or not | Protects people from impersonation |
| SOC-B20 | A poll has 2 to 6 options and runs 1 to 14 days. One vote per account, changeable until it closes. Nobody, including the author, sees who voted for what. The split appears only from 10 votes | Privacy floor for group statistics |
| SOC-B21 | Nothing is posted automatically. An achievement is shared only when the person presses "Post" on a preview, each time. A score is included only if the person adds it | A result belongs to the person |
| SOC-B22 | When a credential is revoked, every achievement post that relies on it is withdrawn from everyone but its author within 5 minutes. When it is suspended or expired, the card shows the new status. The author may republish the text without the card | Revoked proof must stop counting everywhere |
| SOC-B23 | One reaction per person and subject, from: Useful, Congratulations, Support, Interesting. There is no negative reaction. Replies have one level | Simple and calm responses |
| SOC-B24 | A post carries at most 5 hashtags and 10 mentions (config). A mentioned person can limit who mentions them (anyone, connections, nobody) and can remove a mention of themselves | Mentions must not become a way to harass |
| SOC-B25 | Newsletter email needs double opt-in: a request, then a confirmation from the mailbox within 7 days. Every email has a one-click unsubscribe in the message header and a visible link; both work without signing in, and nothing is sent after them | Consent that can be proven and withdrawn |
| SOC-B26 | A newsletter author never sees subscriber addresses and cannot import a list. A newsletter sends at most 1 issue a day (config) | Consent belongs to the platform relationship, not to a file |
| SOC-B27 | Only a verified organization publishes updates. The post shows the organization as its author. The name of the person who posted is visible to that organization's administrators only | Accountability inside, one voice outside |
| SOC-B28 | An introduction needs a shared contact who is connected to both sides, and the target's consent before any conversation opens. At most 5 open and 10 new in 30 days; an unanswered request expires after 14 days (config). A refusal is reported only as "Not possible at this time" | Nobody is put under pressure or exposed |
| SOC-B29 | Ages 13 to 17 cannot publish posts, connect, be suggested or ask for introductions. They can follow their own institution and verified organizations and read a "Latest" feed without recommendations. The whole domain can be switched off by age band and region | Shared rule on minors; regional law changes quickly |
| SOC-B30 | Insight figures about audiences appear only for groups of at least 10 people and never name a viewer | Privacy floor |

### Life cycles

Connection request:

```mermaid
stateDiagram-v2
  [*] --> pending: request sent
  pending --> accepted: recipient accepts
  pending --> declined: recipient declines
  pending --> withdrawn: sender withdraws
  pending --> expired: 90 days
  pending --> ended: block
  accepted --> ended: removed or blocked
  declined --> [*]
  withdrawn --> [*]
  expired --> [*]
  ended --> [*]
```

Post and article:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> held: risk check
  held --> published: cleared
  held --> draft: returned
  draft --> scheduled: choose a time
  scheduled --> draft: cancel or recheck fails
  draft --> published: post
  scheduled --> published: time reached
  published --> withdrawn: proof revoked or author unpublishes
  withdrawn --> published: author republishes a valid version
  published --> restricted: TRS action
  restricted --> published: TRS reversal
  published --> deleted: author deletes
  withdrawn --> deleted
  restricted --> deleted
  draft --> deleted
  deleted --> [*]
```

Introduction and newsletter subscription:

```mermaid
stateDiagram-v2
  state "Introduction" as I {
    [*] --> asked
    asked --> forwarded: contact forwards
    forwarded --> accepted: target accepts
    asked --> declined
    forwarded --> declined
    asked --> expired: 14 days
    forwarded --> expired: 14 days
    asked --> cancelled
    forwarded --> cancelled
  }
  state "Subscription" as N {
    [*] --> pending
    pending --> active: confirmed from mailbox
    pending --> lapsed: 7 days
    active --> unsubscribed
    active --> suppressed: address rejects mail
  }
```

### SOC-F01 Connections and follows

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

### SOC-F02 Feed

The feed is a bounded reading list. It favours items a person can act on, and it ends. Ranking happens in three open steps: collect posts no older than 14 days (config) from connections, follows, followed topics and communities; order them by the allowed signals; then apply limits (at most 2 items in a row and 3 in 20 from one author, at most 20% from outside the person's own choices).

| Aspect | Specification |
| --- | --- |
| Objective | Show a short, relevant list of professional updates with a true reason for each |
| Users | All individuals |
| User story | SOC-F02.U1 As a member I see useful posts and why I see them. <br>SOC-F02.U2 As a member I switch to "Latest" and it stays that way. <br>SOC-F02.U3 As a member I tell the feed what I want less of |
| Preconditions | Signed in. Ranking needs personalization consent |
| Trigger | Opening the feed, or loading more |
| Main flow | 1. The person opens the feed. <br>2. The system collects posts the person may see and removes blocked, muted, hidden and restricted items. <br>3. It orders them by the chosen mode. <br>4. Each ranked item shows its reason. <br>5. The person reads, responds or hides an item. <br>6. At the end of the session limit the feed says "You are up to date" and offers other useful pages |
| Alternative flows | No consent, or "Latest" chosen: time order without reasons. New member: suggested topics and organizations to follow, labelled as suggestions. "Show less of this" on author or topic. "Keep reading" after the stop loads 20 more on request |
| Result | A list the person can explain and change |
| Rules | SOC-B05, SOC-B08, SOC-B09, SOC-B10, SOC-B11, SOC-B12, SOC-B13, SOC-B14, SOC-B29 |
| Input | Mode, cursor, feedback choice |
| Output | Ordered posts, reason code and text per item, promoted label, end marker |
| Permissions | Any signed-in person, own feed only |
| Validation | Mode is `relevant` or `latest` |
| Errors | Ranking not available: the feed falls back to "Latest" and says "Showing latest posts" |
| Edge cases | A post is deleted or its audience narrowed while the page is open: the next read or action shows "No longer available"; a person follows nobody; a burst of posts from one organization |
| Depends on | SOC-F01, SOC-F03 |
| Integrations | INT-41; consumes CAR-V01, IDN-V05, LRN-V01, EVT-V01, PRJ-V01, TRS-V01, TRS-V02; reads promoted jobs through the JOB interface |
| Screens / Data / API | SOC-S02, SOC-S03 / SOC-E02, SOC-E04, SOC-E14 / SOC-P16, SOC-P17, SOC-P14, SOC-P15 |

| ID | The system must |
| --- | --- |
| SOC-F02.R1 | Return only posts the reader may see at the moment of reading, whatever the ranking cache holds |
| SOC-F02.R2 | Offer "Relevant" and "Latest", keep the choice across devices, and use "Latest" while personalization consent is missing |
| SOC-F02.R3 | Attach to each ranked item one reason that names the signal that added most to its place |
| SOC-F02.R4 | Accept ranking inputs only from the list in SOC-B09, held as versioned configuration that is approved through TRS-F07, with a published description |
| SOC-F02.R5 | End the session list after 60 items or when no unseen item is left, and continue only after a deliberate action |
| SOC-F02.R6 | Label promoted items, keep them to 1 in 10, never place one first, and show none to people under 18 |
| SOC-F02.R7 | Apply "show less" to the next load and list each such choice where the person can undo it |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SOC-F02.A1 | Given a person with consent, when the feed loads, then each ranked item shows a reason that matches its stored top signal | SOC-F02.T1 | integration |
| SOC-F02.A2 | Given a person chose "Latest", when they open the feed on another device, then posts are in time order and no post from an unfollowed author appears | SOC-F02.T2 | E2E |
| SOC-F02.A3 | Given a person withdraws personalization consent, when they next open the feed, then it is in "Latest" mode | SOC-F02.T3 | integration |
| SOC-F02.A4 | Given 60 items were shown, when the person scrolls on, then no item loads until they press "Keep reading" | SOC-F02.T4 | UI |
| SOC-F02.A5 | Given a cached list with a post whose author has just blocked the reader, when the reader loads the feed, then the post is absent | SOC-F02.T5 | security |
| SOC-F02.A6 | Given a ranking configuration that names a signal outside SOC-B09, when it is submitted, then it is refused | SOC-F02.T6 | unit |

### SOC-F03 Post composer

| Aspect | Specification |
| --- | --- |
| Objective | Publish a professional update to a known audience |
| Users | Individuals aged 18 or older; organization editors through SOC-F09 |
| User story | SOC-F03.U1 As a professional I post text with an image, video, document, link or poll. <br>SOC-F03.U2 As an author I choose who sees a post and who may comment. <br>SOC-F03.U3 As an author I correct or delete a post |
| Preconditions | Account not restricted; files passed the safety scan |
| Trigger | "Write a post", or "Share" on platform content |
| Main flow | 1. The person writes text and adds one kind of attachment. <br>2. For media they add a text alternative and answer the AI question. <br>3. They choose audience and comment setting; the last choice is suggested. <br>4. They read the preview. <br>5. They post. <br>6. The system stores the post, starts checks and offers it to the feeds of its audience |
| Alternative flows | Save as draft. Edit with visible history. Narrow the audience. Delete. A high-risk check result holds the post for review and tells the author. The media check suspects undeclared AI media: the author is asked to confirm or explain |
| Result | A published post with revision 1, or a draft, or a held post |
| Rules | SOC-B15, SOC-B16, SOC-B17, SOC-B18, SOC-B19, SOC-B20, SOC-B24, SOC-B29 |
| Input | Text, attachment, text alternative, AI declaration, audience, comment setting, hashtags, mentions |
| Output | Post with state, revision count and labels |
| Permissions | `social.post.create` |
| Validation | Text up to 3,000 characters; required when there is no attachment. Up to 10 images of 10 MB. One video up to 10 minutes and 500 MB. One PDF up to 100 pages and 20 MB. A poll question up to 140 and options up to 60 characters (config) |
| Errors | File refused: "This file did not pass the safety check." Text alternative missing: "Describe the image, or mark it as decorative." Editing a voted poll: "A poll cannot change after the first vote" |
| Edge cases | A link target becomes unsafe later: the link is disabled with a notice. A video is still converting: the post is visible to its author only until ready. An edit while someone comments: the comment keeps the revision number it answered |
| Depends on | PLT-F06, TRS-F02 |
| Integrations | INT-35, INT-41, INT-42; produces SOC-V02, SOC-V04; consumes PLT-V01, TRS-V01, TRS-V02 |
| Screens / Data / API | SOC-S04, SOC-S05 / SOC-E04, SOC-E05, SOC-E08 / SOC-P18, SOC-P19, SOC-P20, SOC-P21, SOC-P22, SOC-P23, SOC-P57 |

| ID | The system must |
| --- | --- |
| SOC-F03.R1 | Require an audience on every post and show it beside the author's name |
| SOC-F03.R2 | Refuse to widen the audience of a published post |
| SOC-F03.R3 | Keep each earlier text of a post as a revision that readers of the post can open |
| SOC-F03.R4 | Require an AI declaration for each image, audio and video file, show the label on post, quote, feed and preview, and keep the file's provenance data |
| SOC-F03.R5 | Require a text alternative for each image or a "decorative" mark, and captions or a text summary for each video |
| SOC-F03.R6 | Show a PDF as accessible pages without running scripts or active content, with download off unless the author allows it |
| SOC-F03.R7 | Accept one vote per account in a poll, allow a change until it closes, and hide the split below 10 votes |
| SOC-F03.R8 | On deletion hide the post, its comments and plain reposts from all reads within 5 seconds and erase them after 30 days |
| SOC-F03.R9 | Publish once when the same request is sent twice |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SOC-F03.A1 | Given an author with a scanned image, when they post to `connections`, then a connection sees it and another member gets "not found" | SOC-F03.T1 | API |
| SOC-F03.A2 | Given a published post with audience `connections`, when the author sets `public`, then the change is refused with rule SOC-B15 | SOC-F03.T2 | API |
| SOC-F03.A3 | Given an edited post, when a reader opens "Edited", then every earlier text and its time is shown | SOC-F03.T3 | UI |
| SOC-F03.A4 | Given a video without an AI declaration, when the author posts, then the post is refused and the question is focused | SOC-F03.T4 | UI |
| SOC-F03.A5 | Given a poll with 9 votes, when anyone reads it, then only "Fewer than 10 votes" is shown; with the 10th vote the split appears | SOC-F03.T5 | unit |
| SOC-F03.A6 | Given a post with comments, a plain repost and a quote, when it is deleted, then the comments and the plain repost are gone and the quote shows "This post was deleted" | SOC-F03.T6 | integration |
| SOC-F03.A7 | Given a slow network, when the same create request arrives twice with one key, then one post exists | SOC-F03.T7 | API |

### SOC-F04 Reactions, comments and reposts

| Aspect | Specification |
| --- | --- |
| Objective | Let people respond in a way that adds to the topic |
| Users | All individuals aged 18 or older |
| User story | SOC-F04.U1 As a reader I react or comment. <br>SOC-F04.U2 As a reader I share a post with or without my own words. <br>SOC-F04.U3 As an author I control who comments and hide a comment |
| Preconditions | The person can see the post; comments are open to them |
| Trigger | A press on a response control |
| Main flow | 1. The reader chooses a reaction, or writes a comment. <br>2. The system checks audience, blocks, comment setting and limits. <br>3. The response appears for the post's audience. <br>4. The author gets one grouped notification |
| Alternative flows | Change or remove a reaction. Reply to a comment. Repost as it is. Quote with own text and audience. The author hides a comment or closes comments. Any reader reports |
| Result | A stored response that follows the post's life |
| Rules | SOC-B05, SOC-B15, SOC-B17, SOC-B23, SOC-B24, SOC-B29 |
| Input | Reaction kind; comment text; quote text and audience |
| Output | Counts by reaction kind, comment list, repost |
| Permissions | `social.comment.create`; quotes also need `social.post.create`. The author of a post can hide comments on it |
| Validation | Comment 1 to 1,250 characters; at most one image, with the media rules of SOC-F03; one reply level |
| Errors | Comments closed: "The author has closed comments." Post not visible any more: "This post is no longer available" |
| Edge cases | Two devices react at once: the last write wins and one row stays. The commenter is erased: the comment stays as "Former member" without its text only when it has replies. A repost of a repost points to the original |
| Depends on | SOC-F03 |
| Integrations | INT-35, INT-40; produces SOC-V02 for quotes and reposts; consumes IDN-V04, TRS-V01, TRS-V02 |
| Screens / Data / API | SOC-S03, SOC-S04, SOC-S05, SOC-S08 / SOC-E06, SOC-E07, SOC-E04 / SOC-P24, SOC-P25, SOC-P26, SOC-P27, SOC-P28, SOC-P29, SOC-P18 |

| ID | The system must |
| --- | --- |
| SOC-F04.R1 | Keep one reaction per person and subject and replace it when the person chooses another |
| SOC-F04.R2 | Apply the author's comment setting (`audience`, `connections`, `nobody`) on every write |
| SOC-F04.R3 | Allow reposts and quotes only of `public` and `members` posts, with an audience no wider than the original |
| SOC-F04.R4 | Let an author hide a comment on their post from everyone except the commenter, who sees "Hidden by the author" |
| SOC-F04.R5 | Show "Edited" on a changed comment and allow changes for 24 hours (config) |
| SOC-F04.R6 | Group notifications so that one post sends its author at most one response notification an hour (config) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SOC-F04.A1 | Given a visible post, when a reader reacts "Useful" and then "Interesting", then one reaction "Interesting" is counted | SOC-F04.T1 | API |
| SOC-F04.A2 | Given comments limited to connections, when another member comments, then the answer is 403 and nothing is stored | SOC-F04.T2 | API |
| SOC-F04.A3 | Given a comment with replies, when its writer deletes it, then "Comment deleted" remains with the replies | SOC-F04.T3 | integration |
| SOC-F04.A4 | Given a `members` post, when a person quotes it as `public`, then the audience is refused | SOC-F04.T4 | API |
| SOC-F04.A5 | Given a keyboard user, when they open the reaction control, then every reaction can be reached, named and chosen | SOC-F04.T5 | accessibility |

### SOC-F05 Achievement publishing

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

### SOC-F06 Articles

| Aspect | Specification |
| --- | --- |
| Objective | Publish long-form professional writing with its sources |
| Users | Creators, experts, organization editors |
| User story | SOC-F06.U1 As an expert I write, save and publish an article with sources. <br>SOC-F06.U2 As a reader I see who wrote it, when it changed and what it rests on |
| Preconditions | 18 or older, account not restricted |
| Trigger | "Write an article" |
| Main flow | 1. The author writes in the editor, which saves by itself. <br>2. They add a cover, sources, topics and a declaration of AI help and of paid interest. <br>3. They preview. <br>4. They publish; a short post announces it to their followers |
| Alternative flows | Schedule (SOC-F10). Unpublish. Change after publishing, with a correction note when much of the text changes. Send as a newsletter issue (SOC-F07) |
| Result | A public or members-only page with a stable address |
| Rules | SOC-B15, SOC-B16, SOC-B17, SOC-B18, SOC-B24, SOC-B29 |
| Input | Title, body, cover, sources, topics, declarations |
| Output | Article page, announcement post, revision list |
| Permissions | `social.article.publish`, or `social.org_update.publish` for an organization |
| Validation | Title 10 to 150 characters; body 300 to 100,000 characters; up to 50 sources, each with a title and an address or citation |
| Errors | "Add at least 300 characters before you publish" |
| Edge cases | Two tabs edit one draft (conflict view); the address stays when the title changes; an unpublished article answers "not found" |
| Depends on | SOC-F03 |
| Integrations | INT-41, INT-35; produces SOC-V02, SOC-V04 |
| Screens / Data / API | SOC-S07, SOC-S08 / SOC-E09, SOC-E05 / SOC-P32, SOC-P33, SOC-P34, SOC-P35 |

| ID | The system must |
| --- | --- |
| SOC-F06.R1 | Save a draft 2 seconds after typing stops and never publish without a deliberate action |
| SOC-F06.R2 | Show author, publish date, last change, sources, AI help and paid interest on the article page |
| SOC-F06.R3 | Ask for a correction note when a published body changes by more than 10% of its characters (config), and show the note at the top |
| SOC-F06.R4 | Keep the address of a published article when its title changes |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SOC-F06.A1 | Given a draft of 500 characters with one source, when the author publishes it as `public`, then the page opens for a signed-out reader with the source listed | SOC-F06.T1 | E2E |
| SOC-F06.A2 | Given a draft open in two tabs, when the older tab saves, then the author sees both versions and chooses | SOC-F06.T2 | UI |
| SOC-F06.A3 | Given a published article, when its body changes by 30% without a note, then the change is refused until a note is given | SOC-F06.T3 | API |

### SOC-F07 Newsletters

| Aspect | Specification |
| --- | --- |
| Objective | Reach people who asked to be reached, on and off the platform |
| Users | Creators, organizations, subscribers with or without an account |
| User story | SOC-F07.U1 As a creator I send issues to subscribers. <br>SOC-F07.U2 As a reader I subscribe by email only after I confirm it. <br>SOC-F07.U3 As a subscriber I leave with one press |
| Preconditions | The author has published at least one article; an organization is verified |
| Trigger | "Create newsletter"; "Subscribe" |
| Main flow | 1. The author sets name, description, language and rhythm. <br>2. A reader enters an email address. <br>3. The system sends a confirmation message. <br>4. The reader confirms from the mailbox. <br>5. The author sends an article as an issue. <br>6. The system delivers it to active subscribers with a one-click unsubscribe |
| Alternative flows | A signed-in person subscribes to delivery inside the platform only; no email step is needed. An address bounces: suppressed. The author sends a test to themselves, pauses or closes the newsletter |
| Result | One delivery for each active subscriber and issue |
| Rules | SOC-B25, SOC-B26, SOC-B29 |
| Input | Newsletter details; address; issue |
| Output | Issue, delivery counts, subscriber count |
| Permissions | `social.newsletter.publish`, in personal or organization context |
| Validation | Name 3 to 80 characters, unique for the owner; address in valid form |
| Errors | The subscribe form always answers "Check your inbox to confirm", so it does not reveal whether an address is known |
| Edge cases | The mail provider retries: no second copy. Unsubscribe during a send: messages not yet handed over are dropped. The same address subscribes twice. An issue is deleted: the online copy goes, sent mail cannot be recalled, and the author is told so |
| Depends on | SOC-F06, PLT-F01 |
| Integrations | INT-40, INT-37; consumes PLT-V02 routed by PLT, IDN-V04, IDN-V05 |
| Screens / Data / API | SOC-S08, SOC-S09, SOC-S10 / SOC-E10, SOC-E11, SOC-E09 / SOC-P36, SOC-P37, SOC-P38, SOC-P39, SOC-P40, SOC-P41, SOC-P58 |

| ID | The system must |
| --- | --- |
| SOC-F07.R1 | Send no issue to an email address before its owner has confirmed from that mailbox |
| SOC-F07.R2 | Put a one-click unsubscribe header and a visible link in each email, both working without sign-in and taking effect at once |
| SOC-F07.R3 | Record time, wording and source of each confirmation and withdrawal |
| SOC-F07.R4 | Deliver an issue at most once to each subscriber, also after retries |
| SOC-F07.R5 | Hide subscriber addresses from the author on every surface and in every export |
| SOC-F07.R6 | Remove an address that was not confirmed after 7 days |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SOC-F07.A1 | Given an address that was entered and not confirmed, when an issue is sent, then the address receives nothing | SOC-F07.T1 | integration |
| SOC-F07.A2 | Given an active subscriber, when their mail program calls the one-click address, then the subscription ends and the next issue skips them | SOC-F07.T2 | API |
| SOC-F07.A3 | Given a send that fails half way, when the job runs again, then nobody gets two copies | SOC-F07.T3 | integration |
| SOC-F07.A4 | Given an author, when they read any newsletter operation or export, then no address appears | SOC-F07.T4 | security |

### SOC-F08 Topics, mentions and hashtags

| Aspect | Specification |
| --- | --- |
| Objective | Follow subjects and bring the right people in |
| Users | All individuals |
| User story | SOC-F08.U1 As a member I follow a topic such as "Data engineering". <br>SOC-F08.U2 As a writer I mention a person or organization. <br>SOC-F08.U3 As a mentioned person I control and remove mentions |
| Preconditions | Topics exist, seeded from the skill taxonomy |
| Trigger | "#" or "@" in a text field; the topic page |
| Main flow | 1. The writer types "#" and picks a topic. <br>2. They type "@" and pick from people they may mention. <br>3. On posting, the topic page lists the post and the mentioned person is notified |
| Alternative flows | An unknown hashtag stays plain text and is proposed as a topic after 20 different authors used it (config); staff approve it. A mentioned person removes the link; the name becomes plain text |
| Result | Posts that can be found by subject |
| Rules | SOC-B05, SOC-B08, SOC-B24 |
| Input | Topic, person or organization |
| Output | Topic page, mention notification |
| Permissions | `social.connection.create` to follow; `social.topic.manage` for `staff_platform_admin` |
| Validation | At most 5 hashtags and 10 mentions |
| Errors | "You can mention up to 10 people" |
| Edge cases | Two topics are merged in a taxonomy release: followers move once. A mention in a post the person cannot see sends no notification. A person who blocked the writer never appears in suggestions |
| Depends on | SOC-F03, SKL-F01 |
| Integrations | INT-43, INT-40; consumes SKL-V04 |
| Screens / Data / API | SOC-S02, SOC-S04, SOC-S05, SOC-S11 / SOC-E12, SOC-E02 / SOC-P42, SOC-P43, SOC-P44, SOC-P45, SOC-P08, SOC-P09 |

| ID | The system must |
| --- | --- |
| SOC-F08.R1 | Map a hashtag and its synonyms to one topic |
| SOC-F08.R2 | Suggest for a mention only people who allow it from this writer |
| SOC-F08.R3 | Let the mentioned person remove their mention without telling the writer |
| SOC-F08.R4 | Offer the topic page in "Latest" and "Relevant" order under the rules of the feed |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SOC-F08.A1 | Given two synonyms of one skill, when posts use either, then one topic page lists both | SOC-F08.T1 | integration |
| SOC-F08.A2 | Given a person who allows mentions from connections only, when a stranger types their name, then they are not suggested, and a forced request is refused | SOC-F08.T2 | API |
| SOC-F08.A3 | Given a mentioned person, when they remove the mention, then the name is plain text and the post stays | SOC-F08.T3 | UI |

### SOC-F09 Organization updates and followers

ORG-F06 owns the page and its facts. This feature adds the organization's posts, its followers and the desk where editors prepare updates.

| Aspect | Specification |
| --- | --- |
| Objective | Give a verified organization a public voice with internal control |
| Users | `org_admin`, `community_manager`, `content_author`; visitors and followers |
| User story | SOC-F09.U1 As an editor I publish an update for my organization. <br>SOC-F09.U2 As an administrator I see who published what. <br>SOC-F09.U3 As a visitor I follow an organization |
| Preconditions | The organization is verified (ORG-F05); the editor's active context is that organization |
| Trigger | "New update" in the organization workspace; "Follow" on the page |
| Main flow | 1. The editor writes an update with the same tools as SOC-F03. <br>2. If the organization's policy requires approval, a second person approves. <br>3. The update appears on the page and in followers' feeds. <br>4. The desk shows the named editor and approver |
| Alternative flows | Schedule. Save as a draft for a colleague. Post to members only (`organization`). Reply to comments as the organization |
| Result | A post whose author is the organization |
| Rules | SOC-B07, SOC-B15, SOC-B16, SOC-B17, SOC-B18, SOC-B27, SOC-B30 |
| Input | As SOC-F03 |
| Output | Organization post, follower count, desk history |
| Permissions | `social.org_update.manage` to draft, edit and see the desk; `social.org_update.publish` to publish and to approve |
| Validation | As SOC-F03; `connections` is not an audience for organizations |
| Errors | "Your organization must be verified before it can publish updates" |
| Edge cases | Verification is lost: posts are hidden from the public and editing stops until it is restored. The editor leaves: posts stay with the organization. An editor is in the wrong context: the composer names the publishing identity before posting |
| Depends on | ORG-F05, SOC-F03 |
| Integrations | INT-38, INT-35; consumes ORG-V02, ORG-V03; produces SOC-V02, SOC-V04 |
| Screens / Data / API | SOC-S04, SOC-S12, SOC-S13 / SOC-E04, SOC-E02 / SOC-P46, SOC-P47, SOC-P48, SOC-P59, SOC-P08, SOC-P09 |

| ID | The system must |
| --- | --- |
| SOC-F09.R1 | Publish as an organization only for a verified organization and a person with `social.org_update.publish` in that active context |
| SOC-F09.R2 | Store the acting person and show them only in the organization's desk |
| SOC-F09.R3 | Require a different person's approval when the organization's policy asks for it |
| SOC-F09.R4 | Name the publishing identity in the composer and in the final button, for example "Post as Acme Labs" |
| SOC-F09.R5 | Hide the organization's posts from the public within 5 minutes, and from search within 10 seconds, when ORG-V02 restricts it |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SOC-F09.A1 | Given a verified organization and an editor, when they publish, then followers see the organization as author and no personal name | SOC-F09.T1 | E2E |
| SOC-F09.A2 | Given the same editor in personal context, when they call the organization operation, then the answer is 403 | SOC-F09.T2 | security |
| SOC-F09.A3 | Given a policy that needs approval, when the author approves their own update, then it is refused | SOC-F09.T3 | API |
| SOC-F09.A4 | Given a restricted organization, when a visitor opens its updates, then none is shown and the desk explains why | SOC-F09.T4 | integration |

### SOC-F10 Creator tools

| Aspect | Specification |
| --- | --- |
| Objective | Help creators publish on a steady plan and learn from it |
| Users | `creator` capability; organization editors |
| User story | SOC-F10.U1 As a creator I schedule posts and group articles in a series. <br>SOC-F10.U2 As a creator I see who my work reaches, in groups. <br>SOC-F10.U3 As a creator I find my earnings |
| Preconditions | Creator capability active |
| Trigger | Opening the creator studio |
| Main flow | 1. The creator prepares a post or article. <br>2. They choose date, time and time zone. <br>3. The system publishes at that time. <br>4. The studio shows reach, useful responses, follows and subscriptions by content and period |
| Alternative flows | Move or cancel a schedule. Order a series. Open earnings, which leads to PAY-F06 |
| Result | Published content and an honest picture of its use |
| Rules | SOC-B10, SOC-B15, SOC-B30 |
| Input | Schedule, series, period |
| Output | List of planned content, insight figures with definitions |
| Permissions | `social.series.manage`, `social.audience.read` |
| Validation | Schedule 10 minutes to 180 days ahead; at most 50 scheduled items (config) |
| Errors | "Choose a time at least 10 minutes from now" |
| Edge cases | At the publishing time the account is restricted or the attached credential is revoked: the item goes back to draft with a notice. A clock change: the local time holds |
| Depends on | SOC-F06, PLT-F09 |
| Integrations | INT-40; reads metrics from PLT and links to PAY for earnings |
| Screens / Data / API | SOC-S04, SOC-S07, SOC-S14 / SOC-E04, SOC-E09, SOC-E10 / SOC-P49, SOC-P50, SOC-P51 |

| ID | The system must |
| --- | --- |
| SOC-F10.R1 | Publish a scheduled item once, within 60 seconds of its time, after checking permission and content again |
| SOC-F10.R2 | Show each insight with its definition and period, and "Not enough people yet" for groups under 10 |
| SOC-F10.R3 | Order articles in a series and link the previous and next one |
| SOC-F10.R4 | Never show or imply who viewed an item |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SOC-F10.A1 | Given an item scheduled for 09:00 in Asia/Kolkata, when the time comes, then it is published once within 60 seconds | SOC-F10.T1 | integration |
| SOC-F10.A2 | Given a scheduled item and an account restricted before its time, when the time comes, then it is not published and returns to draft | SOC-F10.T2 | integration |
| SOC-F10.A3 | Given 7 readers from one industry, when the creator opens the split by industry, then that group is not shown | SOC-F10.T3 | API |

### SOC-F11 Warm introductions

| Aspect | Specification |
| --- | --- |
| Objective | Reach someone through a person both sides know, with everyone's agreement |
| Users | Job seekers, founders, professionals aged 18 or older |
| User story | SOC-F11.U1 As a job seeker I ask a shared contact to introduce me. <br>SOC-F11.U2 As the shared contact I pass it on with my own note, or refuse without a scene. <br>SOC-F11.U3 As the target I decide before any contact |
| Preconditions | The contact is connected to both; the target accepts introductions |
| Trigger | "Ask for an introduction" on a profile |
| Main flow | 1. The person chooses one shared contact and states purpose and message. <br>2. The contact reads it and forwards it with their own note. <br>3. The target reads both and accepts. <br>4. A group conversation of the three opens |
| Alternative flows | The contact or target refuses or stays silent: the asker sees "Not possible at this time" at expiry. The asker cancels |
| Result | A conversation all three agreed to, or nothing |
| Rules | SOC-B05, SOC-B28, SOC-B29 |
| Input | Contact, target, purpose, message, contact's note |
| Output | Request state; conversation |
| Permissions | `social.introduction.request` |
| Validation | Message 50 to 1,000 characters; purpose from the list job, advice, venture, collaboration, other |
| Errors | "You already have 5 open requests" |
| Edge cases | A connection ends before forwarding: the request expires. A second contact cannot be asked for the same target while the first request is open. A block at any stage ends it silently |
| Depends on | SOC-F01, MSG-F01 |
| Integrations | INT-34, INT-40 |
| Screens / Data / API | SOC-S01, SOC-S02, SOC-S15 / SOC-E13, SOC-E14 / SOC-P52, SOC-P53, SOC-P54, SOC-P55, SOC-P60 |

| ID | The system must |
| --- | --- |
| SOC-F11.R1 | List only shared contacts whose connection list the asker may see |
| SOC-F11.R2 | Contact the target only after the shared contact forwards the request |
| SOC-F11.R3 | Open a conversation only after the target accepts |
| SOC-F11.R4 | Report a refusal and a missing answer with the same words and at the same moment, the expiry date |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SOC-F11.A1 | Given a shared contact, when the request is forwarded and accepted, then one conversation with three people exists | SOC-F11.T1 | E2E |
| SOC-F11.A2 | Given the contact refuses, when the asker looks before the expiry date, then the state is "Waiting" | SOC-F11.T2 | API |
| SOC-F11.A3 | Given a target who does not accept introductions, when the asker opens the profile, then no introduction action is offered and a forced call is refused | SOC-F11.T3 | security |

## MSG — Messaging

MSG carries private conversations between people, and decides who may write to whom. Hiring, mentoring, learning and freelance work need it before any feed exists, so it opens in R1. It does not decide whom a recruiter may find (REC, PRO), and it does not send notices or marketing (PLT). Messages are encrypted in transit and at rest but not end to end, because reports, retention duties and business threads need the server to read a message when a rule allows it. The product says this in plain words in the message settings and never calls conversations "secret".

### Who may write to whom

The first matching row decides. Age is that of the two people at the moment of writing.

| Order | Relationship | May write | Form |
| --- | --- | --- | --- |
| 1 | Either has blocked the other | No direct message or request | Existing context threads only, collapsed (SOC-B06) |
| 2 | One is under 18 and the other is an adult | Only while they share an institution, course or booking | Context thread of that relationship only, never a direct conversation |
| 3 | Both are under 18 | Only while they share an institution or course | Context thread, or a group made by a teacher in it |
| 4 | Parties to an application, booking, contract, course, event or venture | Yes | Context thread, open until its closing date |
| 5 | Connected adults | Yes | Direct conversation |
| 6 | Adult members of the same organization | Yes | Direct conversation |
| 7 | A recruiter writing to an adult who chose to be found | One outreach message under REC limits | Message request marked "Recruiter" with organization and job |
| 8 | Any other two adults | One request, if the recipient's contact rule allows it | Message request |
| 9 | Platform staff | Yes, from the official identity | Thread marked "TalentSphere"; no other account can use that name or mark |

### Business rules

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| MSG-B01 | The table "Who may write to whom" is checked at every send, not only when a conversation starts | Relationships change |
| MSG-B02 | A message request is one text of 20 to 500 characters without links or files. No second message is possible before it is accepted | Limits the harm a stranger can do |
| MSG-B03 | A person sends at most 10 requests a day, or 3 while the account is younger than 30 days (config). Five declines or reports in 7 days stop new requests for 7 days and create a risk signal (config) | Mass contact is the main misuse |
| MSG-B04 | A request expires after 30 days (config). A decline is silent. The same sender cannot ask again for 90 days | Same principle as connections |
| MSG-B05 | A contact rule offers: anyone, people with a shared contact or organization, connections only, nobody. Recruiter outreach has its own switch, on only with open-to-work (PRO-F07). The default for others is people with a shared contact or organization | Private by default, reachable by choice |
| MSG-B06 | The delivery states are Sent, Delivered and Read. Read is shown only when both people allow it. Presence is off by default | Pressure to answer is a harm |
| MSG-B07 | A sender can edit a message for 15 minutes and delete it for everyone for 24 hours (config). An edited message says "Edited"; a deleted one leaves "Message deleted". Earlier text is kept for 30 days for reports only | Correct mistakes, keep evidence of abuse |
| MSG-B08 | "Delete for me" removes a message or conversation from one person's view only | Each side owns its own view |
| MSG-B09 | A context thread is opened by the domain that owns the context. Its members follow that record. A person can mute it but leaves it only when the owning domain ends their part | Work duties need a reliable channel |
| MSG-B10 | A context thread becomes read-only this many days after the context ends: application 30, booking 14, contract 60, course 30, event 14, venture 0 (config). Reopening the context reopens the thread | Contact ends with its purpose |
| MSG-B11 | Retention: direct and group messages are kept while the conversation and at least one participant account exist; application threads follow RT-HIRE; contract and booking threads 24 months after closing (config); other context threads 12 months after closing (config); requests 90 days after their end | Data is kept only while it serves someone |
| MSG-B12 | On erasure, the person's direct and group messages lose their text. In application, contract and booking threads the text stays for the other party until that class ends, with the sender shown as "Former member" | Balances erasure with the other party's records |
| MSG-B13 | A report contains only messages the reporter selects, 1 to 50, plus up to 5 before and 5 after if the reporter agrees. The copies are frozen when reported. Staff see those messages and nothing else of the conversation | Evidence without surveillance |
| MSG-B14 | Automatic checks look for unsafe links, harmful files and known scam patterns. They may warn, hold a message for the sender to confirm, or disable a link. They never sanction. Their input is not used for ranking, advertising or profiling | Proportionate protection |
| MSG-B15 | A file message shows only after the safety scan. Allowed: images, PDF, office documents and text, with no archives or programs (PLT-F06), up to 25 MB each and 10 a message (config) | Files are a common attack |
| MSG-B16 | A group has 3 to 50 members (config). Adding a person needs a direct relationship with the person who adds them; others receive an invitation. Anyone can leave | No forced groups |
| MSG-B17 | A guardian sees the names of adults in the child's threads and the context of each, not the text. The child is told what the guardian sees | Protection with the least intrusion; an assumption for counsel to confirm |
| MSG-B18 | Asking a person for a payment to get work, a password, a one-time code, or to move an application to another channel triggers a warning to the recipient | The scams that hurt job seekers most |

### Life cycles

Message request:

```mermaid
stateDiagram-v2
  [*] --> pending
  pending --> accepted: recipient accepts
  pending --> declined: recipient declines
  pending --> expired: 30 days
  pending --> cancelled: sender cancels, block or restriction
  accepted --> [*]
  declined --> [*]
  expired --> [*]
  cancelled --> [*]
```

Conversation:

```mermaid
stateDiagram-v2
  [*] --> open
  open --> read_only: closing date passed, relationship lost or block
  read_only --> open: context reopened or relationship restored
  open --> restricted: TRS action
  restricted --> open: TRS reversal
  read_only --> removed: retention ends
  open --> removed: no participant left
  removed --> [*]
```

A message moves `held` → `sent` → `deleted`; a held message can also end as `discarded` by its sender.

### MSG-F01 Direct conversations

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

### MSG-F02 Message requests and contact rules

| Aspect | Specification |
| --- | --- |
| Objective | Let strangers ask politely and let people decide who may ask |
| Users | All individuals aged 18 or older; recruiters |
| User story | MSG-F02.U1 As a professional I ask to write to someone I do not know. <br>MSG-F02.U2 As a recipient I read a request safely and decide. <br>MSG-F02.U3 As a member I set who may contact me |
| Preconditions | Both are 18 or older; the recipient's contact rule allows a request |
| Trigger | "Message" on a person without a relationship; opening "Requests" |
| Main flow | 1. The sender writes one text. <br>2. The system checks age, contact rule, limits, blocks and risk. <br>3. The recipient sees the request in its own list, with who the sender is and what they share. <br>4. The recipient accepts. <br>5. The conversation opens with that text as its first message |
| Alternative flows | Decline; decline and block; report; no answer. A recruiter's outreach arrives with organization, job and pay range. Changing the contact rule applies to new requests only |
| Result | An accepted conversation, or a silent end |
| Rules | MSG-B01, MSG-B02, MSG-B03, MSG-B04, MSG-B05, MSG-B14, MSG-B18 |
| Input | Text; contact rule choices |
| Output | Request list, contact rule, answer to "can I write to this person" |
| Permissions | `messaging.request.send`; the contact rule is the person's own record |
| Validation | 20 to 500 characters, no links or files |
| Errors | "This person does not take message requests." The same words are used for a block and for an age rule. "You can send more requests tomorrow" |
| Edge cases | The two connect while a request is open: it is accepted. Two people ask each other: one conversation opens. The sender is restricted: open requests are cancelled. A recipient turned 18 today: the adult rules apply from that date in their time zone |
| Depends on | MSG-F01, TRS-F01 |
| Integrations | INT-34, INT-35, INT-40; consumes SOC-V01, SOC-V03, PRO-V04, IDN-V02 |
| Screens / Data / API | MSG-S03, MSG-S04, MSG-S05 / MSG-E04, MSG-E05 / MSG-P02, MSG-P11, MSG-P12, MSG-P13, MSG-P14, MSG-P15, MSG-P16, MSG-P25 |

| ID | The system must |
| --- | --- |
| MSG-F02.R1 | Decide each send by the table "Who may write to whom", on the server |
| MSG-F02.R2 | Accept no second message in a request that is not accepted |
| MSG-F02.R3 | Refuse a request over the limits of MSG-B03 and stop new requests after repeated declines or reports |
| MSG-F02.R4 | Let the recipient open a request without telling the sender |
| MSG-F02.R5 | Answer a block, a closed contact rule and an age restriction with the same words |
| MSG-F02.R6 | Create no direct conversation or request in which either person is under 18 |
| MSG-F02.R7 | Mark recruiter outreach with organization and job, and refuse it when the person has the recruiter switch off |
| MSG-F02.R8 | Let a message request name one project of the recipient that the sender can see, and show it to the recipient (GAP-511) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| MSG-F02.A1 | Given two adults without a relationship, when A sends a request and B accepts, then a direct conversation opens with A's text | MSG-F02.T1 | E2E |
| MSG-F02.A2 | Given a pending request, when A sends more text, then it is refused | MSG-F02.T2 | API |
| MSG-F02.A3 | Given B is 16, when an adult sends a request, then it is refused with the general words and B learns nothing | MSG-F02.T3 | security |
| MSG-F02.A4 | Given B blocked A, when A sends a request, then the answer equals the answer for a closed contact rule | MSG-F02.T4 | security |
| MSG-F02.A5 | Given an account 5 days old with 3 requests today, when it sends a fourth, then it is refused with the time of the next one | MSG-F02.T5 | unit |
| MSG-F02.A6 | Given A and B connect while a request is open, when either opens messages, then one direct conversation is open | MSG-F02.T6 | integration |
| MSG-F02.A7 | Given a public project, when a visitor sends a request about it, then the recipient sees the project name | MSG-F02.T7 | API |

### MSG-F03 Context threads

| Aspect | Specification |
| --- | --- |
| Objective | Keep the talk about a piece of work beside that work |
| Users | Candidates, recruiters, mentors, mentees, clients, freelancers, learners, instructors, event teams |
| User story | MSG-F03.U1 As a candidate I talk with the hiring team in the thread of my application. <br>MSG-F03.U2 As a recruiter I hand a thread to a colleague without losing it. <br>MSG-F03.U3 As a mentee I prepare a session in its thread |
| Preconditions | The owning domain confirms the context and its parties |
| Trigger | An application, booking, contract, course enrolment, event registration, event team or venture membership is created |
| Main flow | 1. The owning domain asks MSG to open a thread with context, parties and title. <br>2. MSG opens one thread for that context. <br>3. The parties write. <br>4. Each message shows the role in which it was written, for example "Recruiter at Acme Labs". <br>5. The context ends. <br>6. The thread turns read-only at its closing date |
| Alternative flows | The hiring team changes: new members see the thread from its start, former ones lose it. System notes such as "Interview moved to 10:00" appear in the thread without counting as messages. The context is reopened |
| Result | One thread for each context, with a known end |
| Rules | MSG-B01, MSG-B09, MSG-B10, MSG-B11, MSG-B12, MSG-B17, SOC-B06 |
| Input | Context type and ID, parties and roles (internal call); messages |
| Output | Thread with a header that links to the record |
| Permissions | Party in the owning domain. The organization side needs `messaging.org_thread.read` and `messaging.org_thread.reply` for a record in scope |
| Validation | As MSG-F01 |
| Errors | "This conversation is closed because the application ended on {date}" |
| Edge cases | The same person is candidate and employee of the organization: roles stay separate by acting context. The opening call arrives twice: one thread. An organization is restricted: its side cannot write, the other side can read. A minor and an adult share a course: all teachers of that course can see the thread, and the header says so |
| Depends on | MSG-F01 |
| Integrations | INT-21; consumes REC-V02, FRL-V01, VEN-V01, MNT-V01, COM-V01, ORG-V03; opened by interface calls from JOB, REC, LRN, EVT, FRL, VEN and MNT |
| Screens / Data / API | MSG-S01, MSG-S02, MSG-S06 / MSG-E01, MSG-E02, MSG-E03 / MSG-P01, MSG-P03, MSG-P04, MSG-P05, MSG-P17 |

| ID | The system must |
| --- | --- |
| MSG-F03.R1 | Keep one thread for each context type and context ID, also when the opening call is repeated |
| MSG-F03.R2 | Ask the owning domain for the party check at each send and at each read on an organization's side |
| MSG-F03.R3 | Show the acting role and organization on each message |
| MSG-F03.R4 | Close the thread on the date of MSG-B10 and show that date 7 days before |
| MSG-F03.R5 | Remove access within 60 seconds when a person leaves the organization or hiring team |
| MSG-F03.R6 | Keep system notes free of confidential facts such as scores or internal comments |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| MSG-F03.A1 | Given a submitted application, when its thread is opened twice by retry, then one thread exists | MSG-F03.T1 | integration |
| MSG-F03.A2 | Given a recruiter who left the hiring team, when they open the thread, then the answer is 404 | MSG-F03.T2 | security |
| MSG-F03.A3 | Given an application that ended 31 days ago, when either side writes, then it is refused and the history is readable | MSG-F03.T3 | API |
| MSG-F03.A4 | Given a candidate blocked the recruiter personally, when the recruiter writes about the active application, then the message arrives collapsed | MSG-F03.T4 | E2E |
| MSG-F03.A5 | Given a colleague joins the hiring team, when they open the thread, then the full history is shown with roles | MSG-F03.T5 | UI |

### MSG-F04 Group conversations

| Aspect | Specification |
| --- | --- |
| Objective | Let a small named group talk without a community |
| Users | Teams, cohorts, colleagues |
| User story | MSG-F04.U1 As a member I start a group with people I know. <br>MSG-F04.U2 As a person I choose whether to join and I can leave |
| Preconditions | 18 or older, or a group that a teacher makes inside a course or institution |
| Trigger | "New group" |
| Main flow | 1. The person names the group and picks people. <br>2. Those with a direct relationship are added; others get an invitation. <br>3. Members write. <br>4. The creator is administrator and can name others |
| Alternative flows | Remove a member, leave, rename. The last administrator leaves: the longest member becomes administrator |
| Result | A group with a known member list |
| Rules | MSG-B01, MSG-B11, MSG-B15, MSG-B16, SOC-B05 |
| Input | Name, members |
| Output | Conversation of kind `group` |
| Permissions | `messaging.group.create`; group administrators change name and members |
| Validation | Name 1 to 80 characters; 3 to 50 members |
| Errors | "{Name} needs to accept an invitation first", shown for every person without a relationship |
| Edge cases | Two members have blocked each other: each sees the other's messages collapsed, and neither can add the other to a new group. New members see messages only from their joining time |
| Depends on | MSG-F01 |
| Integrations | INT-40; consumes SOC-V03; used by SOC-F11 and PRJ-F05 |
| Screens / Data / API | MSG-S02, MSG-S04, MSG-S06 / MSG-E01, MSG-E02 / MSG-P18, MSG-P19, MSG-P20, MSG-P21, MSG-P26 |

| ID | The system must |
| --- | --- |
| MSG-F04.R1 | Add directly only people whom the adder may write to, and invite all others |
| MSG-F04.R2 | Show a new member only messages sent after they joined |
| MSG-F04.R3 | Let every member leave at any time and always keep one administrator |
| MSG-F04.R4 | Refuse a group that mixes adults and minors, except one made by a teacher in a shared course or institution |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| MSG-F04.A1 | Given A picks two connections and a stranger, when the group is made, then the connections are members and the stranger has an invitation | MSG-F04.T1 | API |
| MSG-F04.A2 | Given a member who joined today, when they scroll back, then earlier messages are not shown | MSG-F04.T2 | API |
| MSG-F04.A3 | Given a group with 49 members, when two people are added at once by two administrators, then one is added and the other call is refused | MSG-F04.T3 | integration |

### MSG-F05 Message safety

| Aspect | Specification |
| --- | --- |
| Objective | Warn early, stop harm, and give staff exactly the evidence they need |
| Users | All individuals; `staff_moderator`, `staff_trust_analyst` |
| User story | MSG-F05.U1 As a candidate I am warned when a message looks like a job scam. <br>MSG-F05.U2 As a recipient I report messages with evidence I choose. <br>MSG-F05.U3 As a moderator I see the reported messages and nothing else |
| Preconditions | The reporter is or was a participant |
| Trigger | A message matches a pattern; a link is pressed; "Report" |
| Main flow | 1. A message with a risky request arrives. <br>2. The recipient sees a warning that names the risk and what to do. <br>3. They press "Report" and select messages. <br>4. They see exactly what will be shared and confirm. <br>5. A frozen copy goes to TRS and the reporter gets a reference. <br>6. They are offered a block |
| Alternative flows | The sender is asked "This looks like a one-time code. Send anyway?" A link found unsafe later is disabled in old messages. The warning was wrong: "This is not a scam" sends feedback |
| Result | A report with evidence, a safer reader |
| Rules | MSG-B13, MSG-B14, MSG-B15, MSG-B17, MSG-B18 |
| Input | Selected messages, reason, optional text |
| Output | Report reference, warning, link state |
| Permissions | `trust.report.create`; staff read with `messaging.reported_message.read` |
| Validation | 1 to 50 messages from one conversation |
| Errors | "Choose at least one message" |
| Edge cases | The sender deletes the message before the report: its text is still available for 30 days. The reporter deletes their account: the evidence stays with the case. Pattern checks are down: messages are delivered and links are checked when pressed |
| Depends on | MSG-F01, TRS-F02 |
| Integrations | INT-35; produces MSG-V01; consumes TRS-V01, TRS-V02, PLT-V01 |
| Screens / Data / API | MSG-S02, MSG-S07 / MSG-E03 / MSG-P22, MSG-P23 |

| ID | The system must |
| --- | --- |
| MSG-F05.R1 | Check every link before it opens and block one that is known to be unsafe |
| MSG-F05.R2 | Show a warning for the patterns of MSG-B18 beside the message, in the reader's language |
| MSG-F05.R3 | Copy only the selected messages and agreed neighbours into the report, with sender, time and earlier text |
| MSG-F05.R4 | Give staff no way to open the rest of a conversation without an access grant (TRS-E07) that a second person approved |
| MSG-F05.R5 | Never tell the reported person who reported them |
| MSG-F05.R6 | Create a report with top priority when a minor takes part in the conversation |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| MSG-F05.A1 | Given a recruiter message that asks for a fee, when the candidate opens it, then a warning names the risk and offers "Report" | MSG-F05.T1 | E2E |
| MSG-F05.A2 | Given a report with 3 selected messages, when a moderator opens the case, then only those and the agreed neighbours are shown | MSG-F05.T2 | security |
| MSG-F05.A3 | Given a message deleted for everyone 2 hours ago, when the recipient reports it, then the evidence holds its text | MSG-F05.T3 | integration |
| MSG-F05.A4 | Given a link marked unsafe after sending, when it is pressed, then it does not open and the reason is shown | MSG-F05.T4 | integration |
| MSG-F05.A5 | Given a person who never took part, when they report by message ID, then the answer is 404 | MSG-F05.T5 | security |

## COM — Communities

COM owns places where many people share knowledge over time: groups, forums, question spaces and libraries. It decides membership, local rules and local moderation. It does not decide platform sanctions (TRS) and does not hold payment state (PAY). Each community names an owner who is responsible for it. Its worth is measured by answered questions and useful resources, not by time spent.

### Community roles

| Role | Can do |
| --- | --- |
| `owner` | Everything, including settings, roles, membership plan, archive and transfer. 1 to 5 people |
| `moderator` | Approve members, handle the queue, remove or lock content, suspend a member locally, accept answers |
| `expert` | Has a mark beside answers; may accept an answer to another person's question. Named by an owner with a stated reason |
| `member` | Read, write and vote as the space allows |

In a community that belongs to an organization, its `community_manager` has the rights of an owner. Each role is a bundle of the `community.*` permissions limited to one community.

### Business rules

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| COM-B01 | Community types are `public` (anyone reads, members write), `private` (listed, members read, joining by request or invitation), `unlisted` (invitation only, not listed) and `institution` (membership from the institution's or a course's records) | Clear expectations before joining |
| COM-B02 | A person can create a community with a verified contact, an account older than 30 days and fewer than 3 communities owned. An organization must be verified (config) | Reduces throwaway communities |
| COM-B03 | A community is listed only with a purpose, at least one rule, an owner and 3 starting threads (config) | An empty place helps nobody |
| COM-B04 | A community always has an owner. When the last one is erased or restricted, or no owner answers for 60 days (config), moderators are offered ownership for 14 days (config) in order of service and then members are asked. If nobody has taken over 30 days (config) after the offers began, it is archived read-only and not deleted for that reason. An owner who answers first ends the offers. Within 12 months a former moderator or member of an ownerless archived community who meets COM-B02 and is not suspended or removed may ask to take it over; `staff_moderator` confirms, and it is active again with that person as owner | Unowned places become unsafe |
| COM-B05 | When a community changes from `private` to `public`, only new content is public. Old content stays readable by members only | People wrote for a known audience |
| COM-B06 | A space is of kind `discussion`, `questions` or `announcements`. It states who may write: members, experts and moderators, or moderators. At most 50 spaces (config) | Structure follows purpose |
| COM-B07 | A thread has replies with one further level | Readable on small screens |
| COM-B08 | A vote is "Useful" or "Needs correction". A person cannot vote on their own content. "Needs correction" asks for a reason that goes to the author and moderators and is not counted in public | Votes improve answers; they do not punish |
| COM-B09 | The asker, an expert or a moderator accepts one answer. An asker may mark their own answer; it shows "Answered by the asker" and gives no evidence. Nobody else accepts their own answer | Honest acceptance |
| COM-B10 | An accepted answer becomes evidence at level E1 only if the answerer switched this on, the thread names 1 to 3 skills, someone else accepted it, and the acceptance has stood for 7 days (config) | Low-strength proof must be real |
| COM-B11 | At most 3 accepted answers between the same two people in 90 days count as evidence (config). SKL limits how many are listed for one skill. Unusual patterns go to TRS as a risk signal | Prevents trading of acceptances |
| COM-B12 | A withdrawn acceptance, a removed answer, a switched-off consent or a sanction for manipulation withdraws the evidence | Evidence follows the truth |
| COM-B13 | Moderators may remove content, lock a thread, warn, suspend for 1 to 90 days or remove a member, in their community only. Each action names a rule, gives a reason to the person and is logged | Fair and traceable |
| COM-B14 | Reports about child safety, threats, self-harm, intimate images, illegal goods, fraud, impersonation or exposed personal data go to TRS at once. Community moderators can hide such content but cannot close the report | Serious harm needs trained staff |
| COM-B15 | A report for a local rule that nobody handles in 72 hours, and any report against a moderator or owner, goes to TRS (config) | A queue must not be a dead end |
| COM-B16 | A member can appeal a local action once, within 30 days (config), to an owner or moderator who did not take it. A community with a single moderator sends appeals to TRS | A second pair of eyes |
| COM-B17 | A removed member may not rejoin for 90 days, or ever if the action says so; the end date is shown (config) | Predictable outcome |
| COM-B18 | People aged 13 to 17 can join only communities of their own institution or course, are not shown in member lists to people outside it, and cannot join paid communities | Shared rule on minors |
| COM-B19 | A leaving member chooses whether their threads and replies stay under their name or as "Former member". Deleted text leaves a placeholder where replies exist | Knowledge survives, names need not |
| COM-B20 | Graduates are invited to an alumni community when the institution records graduation; they are never enrolled automatically. The directory shows only fields each person switched on | Consent for contact |
| COM-B21 | A paid community states price, period, contents and refund rule before payment. Its owner needs an active seller account. Existing members get 30 days' notice of a price rise or of a change from free to paid (config) | Fair dealing |
| COM-B22 | Paid access ends at the end of the paid period after cancellation, and at once on refund. The person can still export and delete their own content | A clear end |

### Life cycles

Community:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> active: listing conditions met
  active --> restricted: TRS action
  restricted --> active: TRS reversal
  active --> archived: owner archives or no owner
  archived --> active: owner restores, or takeover confirmed, within 12 months
  archived --> deleted: owner deletes or 12 months
  restricted --> deleted: TRS decision
  deleted --> [*]
```

Membership:

```mermaid
stateDiagram-v2
  [*] --> requested: private community
  [*] --> invited
  [*] --> active: public or institution record
  requested --> active: approved
  requested --> declined
  invited --> active: accepted
  invited --> declined
  invited --> lapsed: 30 days
  active --> suspended: moderator action
  suspended --> active: time over or appeal
  suspended --> left: member leaves, end date kept
  suspended --> removed: moderator action or record ended
  left --> suspended: joins again before the end date
  active --> left
  active --> removed: moderator action or record ended
  active --> payment_ended: paid period over
  payment_ended --> active: paid again
  payment_ended --> left
  requested --> left: taken back
  left --> active: joins again, public community
  left --> requested: asks again, private community
  declined --> requested: asks again
  lapsed --> invited: invited again
  removed --> active: joins again, public community, when COM-B17 allows
  removed --> requested: asks again, private community, when COM-B17 allows
```

A thread is `open`, `locked`, `hidden` or `deleted`. A question also has an answer state: `unanswered`, `answered` or `accepted`. A local action is `active`, `under_appeal`, `upheld`, `reversed` or `ended`.

### COM-F01 Community creation and membership

| Aspect | Specification |
| --- | --- |
| Objective | Give people with a shared purpose a governed place |
| Users | Community owners, `community_manager`, members |
| User story | COM-F01.U1 As an owner I create a community with purpose, type and rules. <br>COM-F01.U2 As a person I find a community and join or ask to join. <br>COM-F01.U3 As a member I leave and decide what happens to my words |
| Preconditions | COM-B02 is met |
| Trigger | "Create a community"; "Join" |
| Main flow | 1. The owner enters name, purpose, type, topics and rules. <br>2. The system creates default spaces. <br>3. The owner writes the starting threads and invites people. <br>4. The owner lists the community. <br>5. A person reads purpose and rules, agrees and joins. <br>6. They choose a notification level |
| Alternative flows | Private: request with answers to up to 3 questions; a moderator approves. Invitation by link or name. Institution: members come from records. Transfer ownership, archive, restore |
| Result | An active community with an accountable owner |
| Rules | COM-B01, COM-B02, COM-B03, COM-B04, COM-B05, COM-B17, COM-B18, COM-B19 |
| Input | Community details, questions, invitations, role changes |
| Output | Community page, member list, role list |
| Permissions | `community.community.create`, `community.membership.join`; through the role `community.community.manage`, `community.member.manage` |
| Validation | Name 3 to 80 characters, unique address; purpose 30 to 500; 1 to 15 rules of up to 300 characters |
| Errors | "This address is taken." "You can join again on {date}" |
| Edge cases | A join request is approved twice: one membership. The last owner tries to leave: they must name a successor or archive. A moderator personally blocks a member: another moderator handles that member |
| Depends on | SOC-F03 |
| Integrations | INT-38, INT-40, INT-41; produces COM-V01, COM-V03; consumes ORG-V03, ORG-V05, IDN-V04, TRS-V01, TRS-V02 |
| Screens / Data / API | COM-S01, COM-S02, COM-S03, COM-S09, COM-S10 / COM-E01, COM-E02 / COM-P01, COM-P02, COM-P03, COM-P04, COM-P05, COM-P06, COM-P07, COM-P08, COM-P09, COM-P10, COM-P11, COM-P36 |

| ID | The system must |
| --- | --- |
| COM-F01.R1 | Show type, purpose, rules, owner, activity and price before a person joins |
| COM-F01.R2 | List a community only when the conditions of COM-B03 are met, and name what is missing |
| COM-F01.R3 | Keep one membership record per person and community |
| COM-F01.R4 | Refuse any change that would leave an active community without an owner |
| COM-F01.R5 | Answer "not found" for an unlisted community to anyone without a membership or invitation |
| COM-F01.R6 | Keep content written while a community was private readable by members only after it becomes public |
| COM-F01.R7 | Add and remove members of an institution community within 5 minutes of the record change |
| COM-F01.R8 | Ask moderators and then members to take over a community without an answering owner before archiving it, and reactivate an ownerless archived community for a former moderator or member only after `staff_moderator` confirms, within 12 months |
| COM-F01.R9 | Show the owner of a community the figures of members, active members, share of questions with an accepted answer, time to first answer, returning members and removals upheld on appeal, suppressing every group under 10 and every total that would reveal one |
| COM-F01.R10 | Let a suspended member leave, keep the end date of the suspension on the record, and apply it again when the person joins before that date |
| COM-F01.R11 | Let an owner delete an archived community after step-up, member notice, a 14-day export window (config) and refunds of unused paid time (GAP-500) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| COM-F01.A1 | Given a new community without starting threads, when the owner lists it, then it stays a draft and the missing items are named | COM-F01.T1 | API |
| COM-F01.A2 | Given a private community, when a moderator approves a request, then the person can read and write | COM-F01.T2 | E2E |
| COM-F01.A3 | Given a single owner, when they leave, then it is refused with the choices "name a successor" and "archive" | COM-F01.T3 | API |
| COM-F01.A4 | Given an unlisted community, when an outsider opens its address, then the answer is 404 and search does not show it | COM-F01.T4 | security |
| COM-F01.A5 | Given a private community becomes public, when a visitor reads it, then old threads are absent | COM-F01.T5 | security |
| COM-F01.A6 | Given a member is erased, when others open their threads, then the author is "Former member" and no personal data of the author remains | COM-F01.T6 | integration |
| COM-F01.A7 | Given a removed member of a public community whose time under COM-B17 is over, when they join, then the same membership record is active with role `member`; before that time the answer is 422 with the date | COM-F01.T7 | API |
| COM-F01.A8 | Given a community whose only owner is erased and whose moderators do not accept, when a member accepts within 30 days, then the community stays active with that member as owner; when nobody accepts, it is archived read-only | COM-F01.T8 | integration |
| COM-F01.A9 | Given an ownerless archived community, when a former moderator asks in month 3 and staff confirm, then it is `active` with that person as owner | COM-F01.T9 | integration |
| COM-F01.A10 | Given a community with 9 active members, when the owner opens the figures, then the number is suppressed | COM-F01.T10 | API |
| COM-F01.A11 | Given a member suspended for 10 more days who left, when they join again, then they are suspended until the same date | COM-F01.T11 | API |
| COM-F01.A12 | Given an archived paid community, when the owner deletes it, then members are told, can export and get refunds | COM-F01.T12 | E2E |

### COM-F02 Discussion spaces

| Aspect | Specification |
| --- | --- |
| Objective | Keep conversations findable by subject |
| Users | Members, moderators |
| User story | COM-F02.U1 As a moderator I arrange spaces by subject. <br>COM-F02.U2 As a member I start a thread and follow it. <br>COM-F02.U3 As a member I get a digest instead of constant alerts |
| Preconditions | Active membership; the space allows writing |
| Trigger | "New thread"; "Reply" |
| Main flow | 1. The member opens a space. <br>2. They write a title and text and may add skills and files. <br>3. Similar threads are offered. <br>4. They post. <br>5. Followers are told by their chosen level. <br>6. Others reply |
| Alternative flows | Pin, lock, move to another space. Edit with a mark. Delete. Announcement space: only moderators write |
| Result | An ordered, searchable thread |
| Rules | COM-B06, COM-B07, COM-B13, COM-B19, SOC-B05, SOC-B18 |
| Input | Title, text, files, skills, notification level |
| Output | Thread list by activity or date; unread marks |
| Permissions | `community.thread.create`; spaces `community.community.manage`; pin, lock, move `community.content.moderate` |
| Validation | Title 10 to 150 characters; text up to 20,000; up to 10 files of 25 MB |
| Errors | "This thread is locked. You can read it but not reply" |
| Edge cases | A thread is moved while someone writes a reply: the reply arrives in the new space. A thread is locked meanwhile: the text is kept as a draft |
| Depends on | COM-F01 |
| Integrations | INT-40, INT-41; produces COM-V03; consumes PLT-V01, TRS-V01, TRS-V02 |
| Screens / Data / API | COM-S03, COM-S04, COM-S05, COM-S06, COM-S09 / COM-E03, COM-E04, COM-E05 / COM-P12, COM-P13, COM-P14, COM-P15, COM-P16, COM-P17, COM-P18, COM-P19, COM-P20, COM-P21, COM-P22 |

| ID | The system must |
| --- | --- |
| COM-F02.R1 | Enforce on the server who may write in each space |
| COM-F02.R2 | Offer up to 5 similar threads before a new one is posted |
| COM-F02.R3 | Offer the notification levels all, my threads and mentions (default), daily digest and none |
| COM-F02.R4 | Keep the text as a draft when a post is refused because the thread was locked, moved or removed |
| COM-F02.R5 | Replace the text of a deleted post that has replies by a placeholder |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| COM-F02.A1 | Given a member in a discussion space, when they post a thread, then members see it at the top of the list and can find it by search | COM-F02.T1 | E2E |
| COM-F02.A2 | Given an announcement space, when a member calls the create operation, then the answer is 403 | COM-F02.T2 | security |
| COM-F02.A3 | Given a thread locked while a reply is being written, when it is sent, then it is refused and the text is kept | COM-F02.T3 | UI |
| COM-F02.A4 | Given the level "daily digest", when 12 threads appear in a day, then one digest is sent | COM-F02.T4 | integration |

### COM-F03 Questions and accepted answers

| Aspect | Specification |
| --- | --- |
| Objective | Produce answers that others can reuse, and credit those who help |
| Users | Members, experts |
| User story | COM-F03.U1 As a member I ask a question and accept the answer that worked. <br>COM-F03.U2 As an expert I answer with sources. <br>COM-F03.U3 As a helper I let accepted answers support my skill |
| Preconditions | A space of kind `questions` |
| Trigger | "Ask a question" |
| Main flow | 1. The asker writes a question and what they tried, and names 1 to 3 skills. <br>2. Members answer and add sources. <br>3. Members vote "Useful". <br>4. The asker accepts one answer. <br>5. The answer moves to the top. <br>6. After 7 days it becomes E1 evidence if COM-B10 is met |
| Alternative flows | An expert or moderator accepts when the asker is silent for 14 days (config). Acceptance moves to a better answer. "Needs correction" with a reason. A question without an answer for 3 days is shown to experts |
| Result | A question with a marked answer, and evidence by choice |
| Rules | COM-B08, COM-B09, COM-B10, COM-B11, COM-B12 |
| Input | Question, answer, sources, vote, acceptance |
| Output | Ordered answers; mark with who accepted; evidence state for the answerer |
| Permissions | `community.thread.create` to ask, answer and vote; acceptance by the asker, or by role `expert`, `moderator` or `owner` |
| Validation | Title 15 to 150 characters; question and answer 30 to 20,000; a source has an address or citation |
| Errors | "You cannot accept your own answer to someone else's question" |
| Edge cases | Two accept at the same moment: one accepted answer, the asker's choice wins. The accepted answer is edited afterwards: "Edited after acceptance". An answer written with AI must be declared and gives no evidence |
| Depends on | COM-F02 |
| Integrations | INT-44; produces COM-V02 |
| Screens / Data / API | COM-S04, COM-S05, COM-S06 / COM-E02, COM-E04, COM-E05, COM-E06 / COM-P16, COM-P20, COM-P23, COM-P24, COM-P25, COM-P26, COM-P36 |

| ID | The system must |
| --- | --- |
| COM-F03.R1 | Keep at most one accepted answer for a question and show who accepted it |
| COM-F03.R2 | Order answers by accepted first, then useful votes, then time |
| COM-F03.R3 | Publish COM-V02 with state `accepted` only when every condition of COM-B10 and COM-B11 is met, and with state `unaccepted` when one ends |
| COM-F03.R4 | Refuse a vote on one's own content and keep one vote per person and answer |
| COM-F03.R5 | Ask for a declaration when an answer was written with AI, show it, and exclude the answer from evidence |
| COM-F03.R6 | Show the answerer which answers count as evidence and let them switch this off, which withdraws them |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| COM-F03.A1 | Given an accepted answer with a named skill and the switch on, when 7 days pass, then one E1 evidence record exists for that skill | COM-F03.T1 | integration |
| COM-F03.A2 | Given that evidence, when the acceptance is withdrawn, then the evidence is withdrawn | COM-F03.T2 | integration |
| COM-F03.A3 | Given 3 counted answers between the same two people in 90 days, when a fourth is accepted, then it shows as accepted and gives no evidence | COM-F03.T3 | unit |
| COM-F03.A4 | Given a member who is neither asker, expert nor moderator, when they accept an answer, then the answer is 403 | COM-F03.T4 | security |
| COM-F03.A5 | Given asker and expert accept different answers at once, when both calls end, then the asker's choice is the only accepted answer | COM-F03.T5 | integration |

### COM-F04 Knowledge library

| Aspect | Specification |
| --- | --- |
| Objective | Keep the best guides and resources of a community in one maintained place |
| Users | Owners, moderators, experts, members |
| User story | COM-F04.U1 As an owner I curate guides and resources by subject. <br>COM-F04.U2 As a member I find the current version |
| Preconditions | Active community |
| Trigger | "Add to library", also from a thread or answer |
| Main flow | 1. A curator adds a guide, link, file or accepted answer. <br>2. They set collection, summary, level and review date. <br>3. Members find it by collection and search. <br>4. The curator is reminded at the review date |
| Alternative flows | A member proposes an item; a curator accepts or declines it with a reason. An item is marked "Outdated". The source thread is deleted: the item is withdrawn unless its author agreed to keep it |
| Result | A dated, owned collection |
| Rules | COM-B05, COM-B13, COM-B19 |
| Input | Item kind, title, summary, source, collection, review date |
| Output | Library list with version and date |
| Permissions | `community.library.manage`; any member may propose |
| Validation | Title 5 to 150, summary 20 to 500 characters; the person states the right to share |
| Errors | "Say that you may share this resource" |
| Edge cases | A linked page is gone: a weekly check marks it. A copyright report hides the file until TRS decides |
| Depends on | COM-F02 |
| Integrations | INT-35, INT-41; consumes PLT-V01, TRS-V01, TRS-V02 |
| Screens / Data / API | COM-S07 / COM-E07 / COM-P27, COM-P28, COM-P29 |

| ID | The system must |
| --- | --- |
| COM-F04.R1 | Show owner, last change and review date on each item |
| COM-F04.R2 | Keep versions of guides and let a curator restore one |
| COM-F04.R3 | Remind the curator at the review date and mark the item "Outdated" 30 days later if nobody reviewed it (config) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| COM-F04.A1 | Given an accepted answer, when a curator adds it, then the item links to its thread and names its author | COM-F04.T1 | API |
| COM-F04.A2 | Given an item 30 days past its review date, when a member opens it, then "Outdated" is shown | COM-F04.T2 | unit |
| COM-F04.A3 | Given a member without curator rights, when they add an item, then it is stored as a proposal | COM-F04.T3 | API |

### COM-F05 Community moderation

| Aspect | Specification |
| --- | --- |
| Objective | Let communities keep their own order, with a sure path to the platform |
| Users | Owners, moderators, members, `staff_moderator` |
| User story | COM-F05.U1 As a member I report content and learn the result. <br>COM-F05.U2 As a moderator I work a queue with rules and history. <br>COM-F05.U3 As a member I appeal a local action |
| Preconditions | The community has written rules |
| Trigger | A report, an automatic flag, or a moderator's own finding |
| Main flow | 1. A member reports and chooses "breaks a community rule" or "breaks a platform rule". <br>2. A local report enters the queue; a platform report goes to TRS. <br>3. A moderator opens it and sees content, context, the rule and earlier actions here. <br>4. They choose an action and write a reason. <br>5. The person is told, with the right to appeal. <br>6. The reporter is told that it was handled |
| Alternative flows | Escalate at any time. Serious category: hidden and sent to TRS automatically. Nobody acts in 72 hours: escalated. Appeal: another moderator upholds or reverses. TRS decides differently: its decision replaces the local one |
| Result | A logged local decision or a platform case |
| Rules | COM-B13, COM-B14, COM-B15, COM-B16, COM-B17 |
| Input | Report, rule, action, reason, duration |
| Output | Queue, action log, notices |
| Permissions | `community.content.moderate`, `community.member.manage`, `community.case.escalate`; members report with `trust.report.create` |
| Validation | Reason 20 to 1,000 characters; suspension 1 to 90 days |
| Errors | "You cannot act on a report about yourself" |
| Edge cases | Two moderators act on one item: the first action stands and the second sees it. A moderator tries to act on an owner: refused, with "Escalate" offered. The content was edited after the report: the copy at report time is shown |
| Depends on | COM-F01, TRS-F02 |
| Integrations | INT-35; a report is a TRS-E01 record with a community route; consumes TRS-V01, TRS-V02 |
| Screens / Data / API | COM-S05, COM-S08 / COM-E02, COM-E08 / COM-P30, COM-P31, COM-P32, COM-P33, COM-P37, COM-P39 |

| ID | The system must |
| --- | --- |
| COM-F05.R1 | Send reports of the categories in COM-B14 to TRS within 60 seconds and hide the content until TRS decides |
| COM-F05.R2 | Escalate a local report that is open for 72 hours, once |
| COM-F05.R3 | Require a rule and a reason for each action and send both to the person |
| COM-F05.R4 | Refuse a decision by a person who is the subject, the reporter, or, for an appeal, the first decider |
| COM-F05.R5 | Never show moderators who reported an item |
| COM-F05.R6 | Limit every local action to its own community |
| COM-F05.R7 | Let TRS override a local decision and refuse a local action that contradicts it |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| COM-F05.A1 | Given a report of a threat, when it is sent, then the content is hidden, a TRS case exists, and the moderator cannot close it | COM-F05.T1 | integration |
| COM-F05.A2 | Given a local report without action, when 72 hours pass, then it is escalated once | COM-F05.T2 | integration |
| COM-F05.A3 | Given a removed reply, when the author appeals, then the first moderator cannot decide the appeal | COM-F05.T3 | API |
| COM-F05.A4 | Given a moderator of community X, when they act on content of community Y, then the answer is 404 | COM-F05.T4 | security |
| COM-F05.A5 | Given two moderators act at once, when both calls end, then one action exists and the second gets 409 | COM-F05.T5 | integration |

### COM-F06 Alumni communities

| Aspect | Specification |
| --- | --- |
| Objective | Keep graduates in touch with their institution and each other, by choice |
| Users | Alumni, `institution_admin`, `placement_officer`, `community_manager` |
| User story | COM-F06.U1 As a graduate I accept an invitation and choose what others see. <br>COM-F06.U2 As an institution I invite graduates and offer mentoring, jobs and events |
| Preconditions | An institution community of the alumni kind; student records with a graduated status |
| Trigger | ORG-V05 reports graduation, or a bulk invitation |
| Main flow | 1. Graduation is recorded. <br>2. The graduate gets one invitation and one reminder. <br>3. They accept and choose directory fields. <br>4. They are placed in the spaces of their programme and year |
| Alternative flows | A graduate from before the platform asks to join; the institution confirms, or a verified education entry is accepted. A decline ends all invitations |
| Result | An active alumni membership with a chosen directory entry |
| Rules | COM-B01, COM-B20 |
| Input | Batches to invite; directory choices |
| Output | Directory, membership figures |
| Permissions | `community.member.manage` in the institution's context to invite; members read the directory |
| Validation | At most 2 messages per graduate for one invitation |
| Errors | "We could not confirm this degree. Ask the institution, or add a verified education entry" |
| Edge cases | Graduation is corrected: an unused invitation is cancelled and an accepted membership goes to the institution for review. A person graduates twice: one membership with two programmes |
| Depends on | COM-F01, ORG-F07 |
| Integrations | INT-40; consumes ORG-V05, CRD-V03 |
| Screens / Data / API | COM-S09, COM-S10 / COM-E01, COM-E02 / COM-P34, COM-P35, COM-P36 |

| ID | The system must |
| --- | --- |
| COM-F06.R1 | Invite and never enrol a graduate automatically |
| COM-F06.R2 | Show in the directory only name, programme and the fields the person switched on; the others are off at first |
| COM-F06.R3 | Stop all invitations of that institution after a decline |
| COM-F06.R4 | Show the institution figures only for groups of 10 or more |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| COM-F06.A1 | Given a recorded graduation, when the event arrives twice, then one invitation is sent | COM-F06.T1 | integration |
| COM-F06.A2 | Given a member who switched on only "city", when another member opens the directory, then employer and contact are absent | COM-F06.T2 | security |
| COM-F06.A3 | Given a graduate declined, when the institution sends a bulk invitation, then they are left out and counted as "declined" | COM-F06.T3 | API |
| COM-F06.A4 | Given an alumni programme with 9 members, when the institution opens the figures, then that group is suppressed and cannot be worked out from the total | COM-F06.T4 | security |

### COM-F07 Paid memberships

| Aspect | Specification |
| --- | --- |
| Objective | Let owners earn from a community they run well |
| Users | Creators, professional bodies, members aged 18 or older |
| User story | COM-F07.U1 As an owner I charge a monthly or yearly price. <br>COM-F07.U2 As a member I know what I pay for and can cancel easily |
| Preconditions | The owner has an active seller account; the community has been active for 30 days (config) |
| Trigger | "Set up paid membership"; "Join for {price}" |
| Main flow | 1. The owner sets plan, price, free parts and refund rule. <br>2. PAY creates the product. <br>3. A person sees price, renewal date and contents. <br>4. They pay in PAY's checkout. <br>5. PAY confirms the entitlement. <br>6. The membership becomes active |
| Alternative flows | Cancel: access until the period ends. Payment fails: grace by PAY's rules, then access ends. The community is archived: PAY refunds the remaining time |
| Result | A membership backed by an entitlement |
| Rules | COM-B18, COM-B21, COM-B22 |
| Input | Plan, price, checkout |
| Output | Membership state; owner's member count and earnings link |
| Permissions | `community.plan.manage` for the owner; `payments.order.create` for the buyer |
| Validation | One active plan with a monthly price, a yearly price or both, within PAY limits |
| Errors | "Finish your seller account first" |
| Edge cases | The payment succeeds and the event is late: the member sees "Confirming payment" and gets access on arrival. TRS restricts a paid community: renewals stop and unused time is refunded. A removed member: refund follows the stated rule |
| Depends on | COM-F01, PAY-F04, PAY-F06 |
| Integrations | INT-39; consumes PAY-V01, PAY-V02, PAY-V03; INT-57 |
| Screens / Data / API | COM-S09, COM-S11 / COM-E01, COM-E02 / COM-P38, COM-P40 |

| ID | The system must |
| --- | --- |
| COM-F07.R1 | Grant paid access only from an entitlement confirmed by PAY |
| COM-F07.R2 | Show price, period, renewal date, contents and refund rule before payment |
| COM-F07.R3 | End access at the end of the paid period after cancellation and at once after a refund |
| COM-F07.R4 | Give 30 days' notice before a price rise or a change from free to paid takes effect for members |
| COM-F07.R5 | Refuse paid membership to a person under 18 |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| COM-F07.A1 | Given a paid order, when PAY-V03 arrives twice, then one active membership exists | COM-F07.T1 | integration |
| COM-F07.A2 | Given a cancelled membership with 12 days left, when the member opens the community, then access works and the end date is shown | COM-F07.T2 | E2E |
| COM-F07.A3 | Given a client that calls "join" without an entitlement, when the community is paid, then the answer is 402 | COM-F07.T3 | security |

## EVT — Events and competitions

EVT owns events from first draft to final result: webinars, workshops, hackathons, coding contests and career fairs. It decides places, attendance and rankings. It does not score contest attempts (ASM), move money (PAY) or decide hiring (REC). Its value is that being present, taking part and winning are recorded as three different things, each with a fair method behind it.

### Business rules

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| EVT-B01 | A verified organization can run every kind of event. A person can run a free webinar, workshop or meeting for up to 100 places, for a community they own (config). Paid tickets, contests, hackathons and fairs need a verified organization | Accountability grows with risk |
| EVT-B02 | A session stores its local date and time, its IANA time zone and the resulting UTC time. If the zone's rules change, the local time holds and the UTC time is computed again. Every reader sees their own time and, for places, the local time | A door opens at local time |
| EVT-B03 | A published event states organizer, format, times, language, price, refund rule, access needs that are met, whether it is recorded, and who can attend | People plan from facts |
| EVT-B04 | A change of start by more than 15 minutes, of place, of format or of price tells every registered person. Paid attendees may cancel with a full refund for 7 days or until the start, whichever is first (config). After a postponement without a date this right stays open until 7 days after a new date is announced, or until the new start if that is earlier (config). A postponed event with no date after 90 days (config) is cancelled and refunded in full. Pending finance confirmation | They bought something else |
| EVT-B05 | Capacity counts confirmed registrations, held seats and open waiting-list offers. It never goes below zero free seats, whatever arrives at once | No overbooking by accident |
| EVT-B06 | A seat is held for 15 minutes during payment (config). The person can extend it once by 15 minutes, for accessibility. A paid seat held after an organizer's approval is held for 24 hours instead (config), or until the start if earlier. A payment that arrives after the hold ended takes a seat if one is free; otherwise it is refunded in full at once | Fair to buyers and to the queue |
| EVT-B07 | The waiting list is served in order of joining for each ticket type. An offer lasts 24 hours, or 2 hours when the event starts within 48 hours; no offers are made in the last 2 hours (config) | Predictable and quick |
| EVT-B08 | An organizer chooses one refund rule: full until 7 days before, full until 24 hours before, or none. A cancelled event is always refunded in full, without a request | Clear before payment |
| EVT-B09 | The organizer's payout waits until the event has ended (INT-30) | Money for refunds stays available |
| EVT-B10 | Check-in uses a signed ticket code. A device may work offline with a list that holds only name, ticket type and code hash, encrypted, and erased 24 hours after the event ends (config) | Works at a door without network, with little data |
| EVT-B11 | When two devices scan one ticket, the earliest scan time counts and the second is shown as "Already checked in". Late uploads are accepted for 7 days and use the scan time (config) | One truth after an offline day |
| EVT-B12 | Attendance needs a check-in, or online presence for at least 70% of the session time (config). It gives E1 at most and is private to the person | Presence is not skill |
| EVT-B13 | A recording needs notice before joining and a visible sign during it. Attendees may take part without camera, microphone or shown name | Consent |
| EVT-B14 | A hackathon team has 1 to 5 members (config). A person is in one team of an event. Teams are fixed when the submission time ends | Clear credit |
| EVT-B15 | The server's time decides whether a submission is in time. An upload started before the deadline may finish within 5 minutes (config). The last complete submission counts | Weak connections should not decide |
| EVT-B16 | Teams keep ownership of what they build. An organizer who wants rights says so in the event rules before registration | Fair terms |
| EVT-B17 | Judging is blind where the format allows: names, photos, schools and employers are hidden until scores are locked. At least 3 judges score each entry against a published rubric, before they see each other's scores (config) | Reduces bias and copying |
| EVT-B18 | A judge declares conflicts for each assigned entry: family, same team or employer, teaching or mentoring, or a financial interest. The system proposes known ones. A conflicted judge neither sees nor scores that entry. Judges, organizers' staff and sponsors' staff do not compete for prizes | Fairness that can be shown |
| EVT-B19 | An entry's result is the mean of the judges' weighted scores. If two judges differ by more than 30% of the scale, one more judge scores it (config). Ties are broken by the rubric's criteria in published order, then stay equal | A stated method |
| EVT-B20 | A contest ranks by points, then lower penalty time. Equal entries share a rank and the next rank is skipped (1, 1, 3) | Same rule as INT-11 |
| EVT-B21 | When a task or its test data is wrong, every affected attempt is judged again by the same version. The board shows "Being judged again", results wait, and each person sees what changed for them | One correction for all |
| EVT-B22 | Final results wait until every open integrity review of an entry in a prize place is decided. Other places are published with the note "Under review" where it applies. A similarity signal alone removes nobody; a named person decides after hearing the participant | A signal is not proof |
| EVT-B23 | Results are provisional for 48 hours (config). A participant can appeal in that time. Afterwards results are final, and a correction needs a reason and a second person | Errors are found before prizes are given |
| EVT-B24 | A public ranking shows only people who chose to appear, by name or alias. Others see their own rank in private. Their places stay visible as "Participant". People under 18 never appear by name | Recognition by choice |
| EVT-B25 | A leaderboard belongs to one event or a named series, states its method and period, needs at least 10 participants, and is never a general score of a person | No single person score |
| EVT-B26 | A person holds at most 3 places in booth queues at once and one meeting at a time. When called they have 3 minutes and can ask once for 3 more. The first miss moves them down 3 places, the second removes them (config) | Queues keep moving |
| EVT-B27 | A booth sees a visitor's name and shared profile only after the person joins its queue and agrees. A résumé is shared by a separate choice for each employer. A meeting is not an application | Consent; no hidden screening |
| EVT-B28 | People aged 13 to 17 join only events of their own institution or course that are marked open to them and name a safeguarding contact. They cannot buy tickets, join a fair queue or team up with unknown adults | Shared rule on minors |
| EVT-B29 | Prizes are described with value, conditions and who gives them. The organizer delivers them; the platform does not hold or pay prize money | The platform does not pool funds |

### Life cycles

Event:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> published: checks pass
  published --> postponed: no new date yet
  postponed --> published: new date set
  published --> live: first session starts
  live --> ended: last session ends
  ended --> completed: attendance and results closed
  published --> cancelled
  postponed --> cancelled: by the organizer, or no date in 90 days
  live --> cancelled: stopped before the end
  published --> restricted: TRS action
  postponed --> restricted: TRS action
  live --> restricted: TRS action
  restricted --> published: TRS reversal, back to the state before
  restricted --> cancelled: TRS decision
  completed --> [*]
  cancelled --> [*]
```

Registration:

```mermaid
stateDiagram-v2
  [*] --> held: paid ticket chosen
  [*] --> awaiting_approval: organizer approves
  [*] --> confirmed: free place
  [*] --> waitlisted: full
  held --> confirmed: paid
  held --> released: hold time over or payment failed
  waitlisted --> offered: seat free
  offered --> confirmed: accepted
  offered --> held: accepted and payment due
  offered --> released: time over
  awaiting_approval --> confirmed: approved, free ticket
  awaiting_approval --> held: approved, payment due
  awaiting_approval --> declined: refused, or no answer in time
  awaiting_approval --> cancelled: by the person
  confirmed --> cancelled: person or organizer
  waitlisted --> cancelled
  waitlisted --> released: offers have ended
  cancelled --> [*]
  released --> [*]
  declined --> [*]
```

Competition entry and its result:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> submitted: before deadline
  submitted --> draft: reopened before deadline
  submitted --> under_review: integrity review
  submitted --> scored: judged or evaluated
  under_review --> scored: cleared
  under_review --> disqualified: named decision
  scored --> under_review
  scored --> provisional: results published
  provisional --> final: 48 hours without open appeal
  provisional --> scored: judged again
  disqualified --> scored: appeal upheld
  final --> provisional: correction by two people
  final --> [*]
```

A judgement moves `assigned` → `in_progress` → `locked`, or ends as `recused`. A place in a booth queue moves `waiting` → `called` → `meeting` → `done`, or ends as `left` or `missed`.

### EVT-F01 Event creation and pages

| Aspect | Specification |
| --- | --- |
| Objective | Publish an event that a person can judge and plan for |
| Users | `event_organizer`, community owners, visitors |
| User story | EVT-F01.U1 As an organizer I create an event with agenda, speakers and access facts. <br>EVT-F01.U2 As a visitor I find events by subject, date, place and language and see them in my time |
| Preconditions | EVT-B01 is met |
| Trigger | "Create an event" |
| Main flow | 1. The organizer picks kind and format. <br>2. They enter title, description, skills, language and access facts. <br>3. They add sessions with time zone, place or online room, and speakers. <br>4. They set places and tickets (EVT-F02). <br>5. A check names what is missing. <br>6. They preview and publish |
| Alternative flows | Copy an earlier event. Postpone, change or cancel after publishing. Host for a community. Limit to members, institution or invitation |
| Result | A page with one address and calendar entries |
| Rules | EVT-B01, EVT-B02, EVT-B03, EVT-B04, EVT-B08, EVT-B28, EVT-B29 |
| Input | Event, sessions, speakers, access facts, audience |
| Output | Event page, list entry, calendar file |
| Permissions | `events.event.manage`, `events.event.publish`, `events.event.cancel` |
| Validation | Title 10 to 120, description 50 to 10,000 characters; 1 to 100 sessions; end after start; start in the future; a place or an online room for each session |
| Errors | "This session starts before the event opens." "Say whether the place has step-free access" |
| Edge cases | A speaker did not agree: the name shows only after they confirm. A clock change falls inside the event. The organizer loses verification: sales stop and TRS decides |
| Depends on | ORG-F02 |
| Integrations | INT-40, INT-41, INT-50; produces EVT-V01, EVT-V05, EVT-V06; consumes ORG-V02, TRS-V01, TRS-V02 |
| Screens / Data / API | EVT-S01, EVT-S02, EVT-S05, EVT-S06 / EVT-E01, EVT-E02 / EVT-P01, EVT-P02, EVT-P03, EVT-P04, EVT-P05, EVT-P06, EVT-P07, EVT-P08, EVT-P09, EVT-P50, EVT-P52 |

| ID | The system must |
| --- | --- |
| EVT-F01.R1 | Store local time, zone and UTC time for each session and show the reader's time with the zone name |
| EVT-F01.R2 | Refuse to publish an event that lacks a fact named in EVT-B03 |
| EVT-F01.R3 | Tell every registered person within 10 minutes of a change named in EVT-B04, and open the refund right |
| EVT-F01.R4 | On cancellation stop registration at once, publish EVT-V05 and show "Cancelled" on the page; cancel by itself, with full refunds, an event still without a date 90 days (config) after its postponement |
| EVT-F01.R5 | Show a speaker's or judge's name only after that person agreed |
| EVT-F01.R6 | Keep the page of a past event with its status, and offer similar open events |
| EVT-F01.R7 | When an event is restricted stop sales, tell registrants, give paid ones a refund right, and cancel with full refunds if the restriction is not lifted before the start (GAP-493) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| EVT-F01.A1 | Given a session at 18:00 Asia/Kolkata, when a reader in Europe/Berlin opens the page in January, then it shows 13:30 with their zone and the local time | EVT-F01.T1 | unit |
| EVT-F01.A2 | Given a draft without an access statement, when it is published, then it is refused and the field is named | EVT-F01.T2 | API |
| EVT-F01.A3 | Given 50 registered people, when the start moves by one hour, then each gets one message and paid ones may cancel for a full refund | EVT-F01.T3 | integration |
| EVT-F01.A4 | Given an event with sold tickets, when it is cancelled without a recent second factor, then the answer is 401 `step_up_required` | EVT-F01.T4 | security |
| EVT-F01.A5 | Given a person without organization, when they publish a paid event, then it is refused with rule EVT-B01 | EVT-F01.T5 | API |
| EVT-F01.A6 | Given an event postponed without a date 40 days ago, when a paid attendee cancels, then the refund is 100% | EVT-F01.T6 | integration |
| EVT-F01.A7 | Given an event postponed 90 days ago with no new date, when the timer runs, then it is cancelled, every paid attendee is refunded in full and each is told once | EVT-F01.T7 | integration |
| EVT-F01.A8 | Given a restricted event with paid registrations, when its start arrives, then it is cancelled and every payment is refunded | EVT-F01.T8 | integration |

### EVT-F02 Registration and ticketing

| Aspect | Specification |
| --- | --- |
| Objective | Give out places fairly and correctly, free or paid |
| Users | Attendees, organizers |
| User story | EVT-F02.U1 As a visitor I register or buy a ticket. <br>EVT-F02.U2 As a person on the waiting list I get a fair offer. <br>EVT-F02.U3 As an organizer I manage registrations |
| Preconditions | Event published; registration open |
| Trigger | "Register" or "Get ticket" |
| Main flow | 1. The person picks a ticket type. <br>2. They answer up to 10 questions; each states why it is asked. <br>3. The system takes or holds a seat. <br>4. A paid ticket goes through PAY's checkout. <br>5. The registration is confirmed. <br>6. The person gets a ticket code, a calendar entry and reminders |
| Alternative flows | Full: join the waiting list. Approval by the organizer. Coupon or sponsored place. Cancel by the refund rule. Transfer of a ticket to another person is not offered; cancel and register again |
| Result | A registration with one state and one seat |
| Rules | EVT-B04, EVT-B05, EVT-B06, EVT-B07, EVT-B08, EVT-B09, EVT-B28 |
| Input | Ticket type, answers, coupon |
| Output | Ticket code, order reference, place in the waiting list |
| Permissions | `events.registration.create`; organizer `events.ticket.manage`, `events.registration.read`, `events.registration.manage`, `events.registration.export` |
| Validation | One registration for each person and event; ticket type on sale; questions must not ask for protected characteristics except optional access needs |
| Errors | "Only the waiting list is open. You are number 4." "Your seat was held until 14:20. Choose again" |
| Edge cases | Two people take the last seat at once; payment arrives late; capacity is lowered below the confirmed number (refused); an offer and a cancellation cross; the person is erased (seat freed, order kept by PAY) |
| Depends on | EVT-F01, PAY-F02 |
| Integrations | INT-30, INT-40, INT-50; produces EVT-V02; consumes PAY-V01, PAY-V02, IDN-V04 |
| Screens / Data / API | EVT-S02, EVT-S03, EVT-S04, EVT-S05, EVT-S06 / EVT-E03, EVT-E04 / EVT-P10, EVT-P11, EVT-P12, EVT-P13, EVT-P14, EVT-P15, EVT-P16, EVT-P54, EVT-P60, EVT-P61 |

| ID | The system must |
| --- | --- |
| EVT-F02.R1 | Take or hold a seat in one atomic step, so that confirmed, held and offered seats never exceed capacity |
| EVT-F02.R2 | Release a held seat after 15 minutes, or 30 when extended, or 24 hours (config) after an organizer's approval, and offer it to the first person on the waiting list |
| EVT-F02.R3 | Confirm a paid registration only from PAY-V01 |
| EVT-F02.R4 | Refund at once and in full a payment for which no seat is left |
| EVT-F02.R5 | Show the full price with tax and the refund rule before payment |
| EVT-F02.R6 | Show the person their waiting-list place and the end of an offer |
| EVT-F02.R7 | Give organizers answers only for the stated purpose and delete them 90 days after the event (config) |
| EVT-F02.R8 | Show an applicant for a ticket that needs approval the date by which the organizer must answer, and decline the request with the reason "no answer" after 7 days or 24 hours before the start, whichever is first (config), telling the person; take no request that needs approval later than that |
| EVT-F02.R9 | When an organizer removes a paid registration, refund it in full, give the reason and offer a way to contest (GAP-494) |
| EVT-F02.R10 | Let organizers send announcements by registration state, at most 3 a day (config), without marketing content and with a report link (GAP-498) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| EVT-F02.A1 | Given one free seat, when 100 people register at the same moment, then one is confirmed or held and 99 are offered the waiting list | EVT-F02.T1 | performance |
| EVT-F02.A2 | Given a held seat, when 15 minutes pass without payment, then the first person on the waiting list has an offer | EVT-F02.T2 | integration |
| EVT-F02.A3 | Given a payment that arrives after the hold ended and no free seat, when PAY-V01 is handled, then a full refund starts and the person is told | EVT-F02.T3 | integration |
| EVT-F02.A4 | Given PAY-V01 arrives twice, when both are handled, then one confirmed registration exists | EVT-F02.T4 | integration |
| EVT-F02.A5 | Given a buyer inside the refund period, when they cancel, then the refund amount is shown before confirming and the seat is freed | EVT-F02.T5 | E2E |
| EVT-F02.A6 | Given a member of another organization, when they read the registrations, then the answer is 404 | EVT-F02.T6 | security |
| EVT-F02.A7 | Given a paid ticket that needs approval, when the organizer approves, then the registration is `held`, not `confirmed`, and becomes `confirmed` only from PAY-V01 and the seat is held for 24 hours (config) | EVT-F02.T7 | integration |
| EVT-F02.A8 | Given 5 people waiting when offers end before the start (EVT-B07), then each registration is `released` and each person is told once | EVT-F02.T8 | integration |
| EVT-F02.A9 | Given a request without an answer for 7 days, when the timer runs, then it is `declined` with the reason "no answer" and the person is told | EVT-F02.T9 | integration |
| EVT-F02.A10 | Given a paid registration, when the organizer removes it, then the person is refunded and can contest | EVT-F02.T10 | integration |
| EVT-F02.A11 | Given a registered and a waiting person, when the organizer announces to registered people, then only registered people get it | EVT-F02.T11 | integration |

### EVT-F03 Attendance and participation record

| Aspect | Specification |
| --- | --- |
| Objective | Record who was there, with or without a network, and give the person proof of it |
| Users | Attendees, check-in staff, organizers |
| User story | EVT-F03.U1 As door staff I scan tickets offline. <br>EVT-F03.U2 As an attendee I get a private record that I can show. <br>EVT-F03.U3 As an organizer I close attendance with corrections |
| Preconditions | Confirmed registration; staff hold a role for this event |
| Trigger | A scan, a name search at the door, or joining an online session |
| Main flow | 1. Staff download the list on a device. <br>2. They scan a code. <br>3. The device checks signature and list, and shows name and ticket type. <br>4. It stores the scan with time and device. <br>5. It uploads when online. <br>6. The organizer closes attendance. <br>7. Records are published and evidence is made |
| Alternative flows | Manual entry with a reason. Walk-in registration when seats are free. Undo a wrong scan. Online presence counted from the room. The attendee disputes a missing record within 14 days (config) |
| Result | One attendance record for each person and session |
| Rules | EVT-B10, EVT-B11, EVT-B12 |
| Input | Ticket code, scan time, device; room presence |
| Output | Attendance list; private record; E1 evidence |
| Permissions | `events.attendance.record` |
| Validation | Code signature valid; scan time not in the future and inside the session window plus 2 hours |
| Errors | "Already checked in at 09:12." "This ticket is for another event." "This ticket was cancelled" |
| Edge cases | A cancelled ticket is scanned by a device that is offline: accepted at the door and marked for review after upload. The device clock is wrong: the offset measured at download corrects the time. A device is lost: its list is revoked and expires by itself |
| Depends on | EVT-F02, SKL-F03 |
| Integrations | INT-33; produces EVT-V03; consumes PLT-V03 |
| Screens / Data / API | EVT-S04, EVT-S06, EVT-S07 / EVT-E05 / EVT-P17, EVT-P18, EVT-P19, EVT-P20, EVT-P21, EVT-P58, EVT-P59 |

| ID | The system must |
| --- | --- |
| EVT-F03.R1 | Check in a ticket without a network and upload the scans once when the network returns |
| EVT-F03.R2 | Keep one check-in for each registration and session, with the earliest valid scan time |
| EVT-F03.R3 | Hold on the device no more than EVT-B10 allows and erase it 24 hours after the event ends |
| EVT-F03.R4 | Publish EVT-V03 only after the organizer closed attendance or 7 days after the end |
| EVT-F03.R5 | Keep the attendance record visible to the attendee and the organizer only, unless the attendee shares it |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| EVT-F03.A1 | Given a device without network, when 200 tickets are scanned and the network returns, then 200 check-ins exist with their scan times | EVT-F03.T1 | E2E |
| EVT-F03.A2 | Given two offline devices scan one ticket at 09:10 and 09:12, when both upload, then one check-in at 09:10 exists and the second is noted as a duplicate | EVT-F03.T2 | integration |
| EVT-F03.A3 | Given an online attendee present for 69% of the time, when attendance is closed, then no evidence is made; with 70% it is E1 | EVT-F03.T3 | unit |
| EVT-F03.A4 | Given a ticket code with a changed character, when it is scanned offline, then it is refused | EVT-F03.T4 | security |

### EVT-F04 Webinars and workshops

| Aspect | Specification |
| --- | --- |
| Objective | Run a live online session in which people can take part |
| Users | Organizers, hosts, speakers, attendees |
| User story | EVT-F04.U1 As a host I present, answer questions and run a poll. <br>EVT-F04.U2 As an attendee I ask, follow captions and get the resources |
| Preconditions | An online session with a room; the person is registered |
| Trigger | "Join", from 15 minutes before the start |
| Main flow | 1. The attendee tests sound and picture, sees the recording notice and joins muted. <br>2. The host opens the session. <br>3. Attendees write questions and mark questions as useful. <br>4. The host answers live or in text. <br>5. Resources are shared. <br>6. The session ends and the follow-up page opens |
| Alternative flows | Workshop with breakout groups. Weak network: sound only, or slides with captions. The host loses the connection: a co-host takes over. The room fails: a replacement link is sent to all |
| Result | A held session with questions, resources and, if announced, a recording |
| Rules | EVT-B12, EVT-B13, SOC-B18 |
| Input | Questions, poll answers, resources |
| Output | Question list with answers, presence time, recording |
| Permissions | `events.session.host` for hosts; attendees need a confirmed registration |
| Validation | Question 10 to 500 characters; 5 open questions for each person |
| Errors | "This session opens at 17:45." "The host has closed questions" |
| Edge cases | An attendee joins from two devices: presence is counted once. A question may be sent without a public name; hosts see the name. A removed attendee cannot rejoin that session |
| Depends on | EVT-F01, PLT-F11 |
| Integrations | Uses PLT-E19 rooms; INT-40; consumes PLT-V03, PLT-V01 |
| Screens / Data / API | EVT-S08 / EVT-E02, EVT-E05 / EVT-P22, EVT-P23, EVT-P24, EVT-P56 |

| ID | The system must |
| --- | --- |
| EVT-F04.R1 | Admit only registered people and give each a room token that ends with the session |
| EVT-F04.R2 | Show the recording notice before joining and a recording sign during the session |
| EVT-F04.R3 | Offer captions, keyboard use of all controls and a text way to ask |
| EVT-F04.R4 | Count presence time once for each person across devices and reconnections |
| EVT-F04.R5 | Publish recording and resources to registered people within 24 hours, for as long as the page states |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| EVT-F04.A1 | Given a registered attendee, when they join 10 minutes early, then they enter the waiting area and see the recording notice | EVT-F04.T1 | E2E |
| EVT-F04.A2 | Given a forwarded link, when an unregistered person uses it, then they are sent to registration | EVT-F04.T2 | security |
| EVT-F04.A3 | Given one person on two devices for the same 30 minutes, when presence is counted, then it is 30 minutes | EVT-F04.T3 | unit |
| EVT-F04.A4 | Given a screen reader user, when they open the room, then they can ask a question and hear that it was answered | EVT-F04.T4 | accessibility |

### EVT-F05 Hackathons

| Aspect | Specification |
| --- | --- |
| Objective | Let teams build something in limited time and be judged fairly |
| Users | Builders, judges, organizers, sponsors |
| User story | EVT-F05.U1 As a builder I form a team and submit our work. <br>EVT-F05.U2 As a judge I score blind against a rubric and step back on a conflict. <br>EVT-F05.U3 As an organizer I publish results that hold up to questions |
| Preconditions | Rules, rubric, deadlines, prizes and judge plan are published before registration opens |
| Trigger | "Create a team"; "Submit"; "Start judging" |
| Main flow | 1. Participants register and form teams by invitation or code. <br>2. The team works; a team thread and a draft entry are open. <br>3. The team submits before the deadline. <br>4. Judges declare conflicts and score. <br>5. The organizer checks open reviews and computes results. <br>6. Provisional results appear. <br>7. After the appeal time they are final, and the team may link the entry to its project |
| Alternative flows | Look for a team or members on a board, by choice. A member leaves before the deadline. Pre-selection round. Extra judge when scores differ. A participant appeals |
| Result | Final ranking with method, and evidence for listed members |
| Rules | EVT-B14, EVT-B15, EVT-B16, EVT-B17, EVT-B18, EVT-B19, EVT-B22, EVT-B23, EVT-B28, EVT-B29 |
| Input | Team, entry (title, summary, links, files, video, contributions, third-party work and AI use), scores |
| Output | Ranking, awards, feedback for each team |
| Permissions | `events.registration.create` for participants; `events.entry.judge`; `events.result.publish` |
| Validation | Summary 100 to 3,000 characters; at least one link or file; a part that its member has not confirmed is marked "not confirmed" and does not block submitting; score inside the rubric scale with a comment of at least 30 characters for each criterion below half |
| Errors | "Submissions closed at 18:00. Your last complete version from 17:42 counts" |
| Edge cases | Two members submit at once: the later complete version counts. The deadline is extended for all or for nobody. Every judge of an entry has a conflict: a new judge is named. A member is erased before results: the team stays, the name goes |
| Depends on | EVT-F02, PRJ-F05 |
| Integrations | INT-33; opens a team thread in MSG; produces EVT-V04 |
| Screens / Data / API | EVT-S05, EVT-S09, EVT-S10, EVT-S11, EVT-S13 / EVT-E06, EVT-E07, EVT-E08 / EVT-P25, EVT-P26, EVT-P27, EVT-P28, EVT-P29, EVT-P30, EVT-P31, EVT-P32, EVT-P33, EVT-P34, EVT-P35, EVT-P36, EVT-P37, EVT-P51, EVT-P57 |

| ID | The system must |
| --- | --- |
| EVT-F05.R1 | Accept submissions by server time and keep every submitted version with its time |
| EVT-F05.R2 | Hide the identity of teams from judges until their scores are locked |
| EVT-F05.R3 | Ask each judge for a conflict declaration for each entry and remove access to conflicted entries |
| EVT-F05.R4 | Hide other judges' scores until a judge has locked their own |
| EVT-F05.R5 | Refuse results while an entry has fewer locked judgements than the published number, or an open review in a prize place |
| EVT-F05.R6 | Show each team its scores by criterion and the comments, without judge names |
| EVT-F05.R7 | Accept a complete entry when some members have not confirmed their part, mark those parts "not confirmed", and give evidence only to members who confirm before the end of 48 hours (config) after the submission deadline |
| EVT-F05.R8 | List event sponsors, and share a participant's contact with a sponsor only after opt-in for that sponsor, off by default (GAP-504) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| EVT-F05.A1 | Given a deadline of 18:00, when a submission arrives at 18:06 whose upload began at 18:01, then it is refused and the last complete version counts | EVT-F05.T1 | API |
| EVT-F05.A2 | Given a judge who mentors a team member on the platform, when entries are assigned, then the conflict is proposed and the entry goes to another judge | EVT-F05.T2 | integration |
| EVT-F05.A3 | Given a judge calls the entry operation, when scores are open, then no name, photo, school or employer is in the answer | EVT-F05.T3 | security |
| EVT-F05.A4 | Given two judges differ by 40% of the scale, when results are computed, then a further judge is required first | EVT-F05.T4 | unit |
| EVT-F05.A5 | Given provisional results, when a participant appeals within 48 hours, then that place does not become final before a decision | EVT-F05.T5 | integration |
| EVT-F05.A6 | Given a team of 4 with one unconfirmed part, when the lead submits before the deadline, then the entry is received and that member gets no evidence until they confirm | EVT-F05.T6 | integration |
| EVT-F05.A7 | Given a participant who did not opt in, when the sponsor asks for contacts, then their contact is not returned | EVT-F05.T7 | security |

### EVT-F06 Coding competitions

ASM runs and scores the attempts. EVT owns the contest, its ranking and its results.

| Aspect | Specification |
| --- | --- |
| Objective | Rank many people on the same tasks, at the same time, by an open method |
| Users | Developers, students, institutions |
| User story | EVT-F06.U1 As a participant I compete in a timed contest and see how I stand. <br>EVT-F06.U2 As an organizer I correct a wrong task for everyone. <br>EVT-F06.U3 As a participant I can answer a suspicion before results are final |
| Preconditions | A published assessment version from ASM; scoring and penalty rules published |
| Trigger | "Enter contest" at the start time |
| Main flow | 1. The participant accepts the rules, including the AI rule. <br>2. EVT asks ASM for an attempt with one end time for all. <br>3. They solve tasks in ASM's workspace. <br>4. The board updates; it may freeze for the last part. <br>5. The contest ends and evaluation finishes. <br>6. Similarity and integrity reviews are decided. <br>7. Provisional, then final results appear |
| Alternative flows | A window contest: each person starts within a window and has equal time. Extra time as an approved adjustment. Judging again after a task error. A platform outage: extension for all, or the affected task is removed for all |
| Result | A ranking that can be explained row by row |
| Rules | EVT-B20, EVT-B21, EVT-B22, EVT-B23, EVT-B24, EVT-B28 |
| Input | Contest setup, attempts from ASM, review decisions |
| Output | Standings, provisional and final results, E3 evidence for scores above the published mark |
| Permissions | `events.registration.create`; `events.event.manage`; `events.result.publish`; `events.result.change` |
| Validation | Duration 15 minutes to 12 hours; at least one task; one attempt for each person |
| Errors | "The contest has ended. Your last submission from 11:59:58 counts" |
| Edge cases | Many submissions in the last minute: submission time counts, not evaluation time. A late evaluation changes ranks after the freeze: ranks show "Evaluation running". One person with two accounts: a review, not automatic removal. A voided attempt after final results: a corrected version is published |
| Depends on | ASM-F06, EVT-F02 |
| Integrations | INT-11, INT-33; consumes ASM-V01, ASM-V02, ASM-V03; produces EVT-V04 |
| Screens / Data / API | EVT-S05, EVT-S11, EVT-S12, EVT-S13 / EVT-E07 / EVT-P34, EVT-P35, EVT-P36, EVT-P37, EVT-P38, EVT-P39, EVT-P40, EVT-P51, EVT-P53, EVT-P57 |

| ID | The system must |
| --- | --- |
| EVT-F06.R1 | Rank by points, then lower penalty, share equal ranks and skip the next |
| EVT-F06.R2 | Refresh the board within 15 seconds of an evaluation and show how many evaluations are still running |
| EVT-F06.R3 | Judge again every attempt that a changed task affects, and publish no result until all are done |
| EVT-F06.R4 | Hold prize places with an open integrity review and tell the participant what is asked, with 48 hours to answer (config) |
| EVT-F06.R5 | Publish a correction as a new result version with a reason and tell each person whose place changed |
| EVT-F06.R6 | Show no suspicion about a person in public |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| EVT-F06.A1 | Given two entries with equal points and penalty at the top, when ranks are computed, then they are 1, 1 and the next is 3 | EVT-F06.T1 | unit |
| EVT-F06.A2 | Given wrong test data in one task, when it is corrected, then all attempts at that task are judged again and the board says so | EVT-F06.T2 | integration |
| EVT-F06.A3 | Given a similarity signal on rank 2, when the organizer publishes, then rank 2 is held until a named person decides | EVT-F06.T3 | API |
| EVT-F06.A4 | Given 2,000 submissions in the last minute, when the contest ends, then all are accepted and the board is current within 5 minutes | EVT-F06.T4 | performance |
| EVT-F06.A5 | Given final results and a later voided attempt, when the correction is published, then version 2 names the reason and the evidence is replaced | EVT-F06.T5 | integration |

### EVT-F07 Career fairs

| Aspect | Specification |
| --- | --- |
| Objective | Let candidates and employers meet briefly, in turn, with respect for both sides' time |
| Users | Students, job seekers, employers, institutions |
| User story | EVT-F07.U1 As a student I queue for a few employers and get called. <br>EVT-F07.U2 As a recruiter I meet people one after another and note next steps. <br>EVT-F07.U3 As an institution I see how the fair went |
| Preconditions | Fair published; booths belong to verified organizations; the visitor is registered and 18 or older |
| Trigger | "Join queue" at a booth |
| Main flow | 1. The visitor reads a booth's jobs. <br>2. They choose what to share and join the queue. <br>3. They see their place and expected wait. <br>4. The booth calls the next person. <br>5. The visitor joins within 3 minutes. <br>6. They talk for the booth's meeting length. <br>7. The recruiter writes a next step; the visitor can apply |
| Alternative flows | Booked slots instead of a queue. Missed call. Leave the queue. The booth pauses or closes: waiting people are told and may leave contact by choice. In person: the same queue with a call to the desk |
| Result | Short meetings, with follow-up only where the visitor agreed |
| Rules | EVT-B26, EVT-B27, EVT-B28 |
| Input | Booth details, queue entry, sharing choice, next step |
| Output | Queue place, meeting link, follow-up list |
| Permissions | `events.booth.manage`; visitors with a registration |
| Validation | At most 3 queues at once; meeting length 5 to 20 minutes; note up to 500 characters |
| Errors | "You are in 3 queues. Leave one to join another" |
| Edge cases | Called at two booths at once: the first accepted call wins and the other keeps the place. The connection drops during a meeting: 2 minutes to return. The booth's staff leave: the queue pauses after 10 minutes without a call |
| Depends on | EVT-F02, JOB-F01 |
| Integrations | Reads jobs from JOB; adds an agreed contact to REC-E10 through REC; INT-40; consumes SOC-V03, PLT-V03 |
| Screens / Data / API | EVT-S14, EVT-S15 / EVT-E10, EVT-E11 / EVT-P43, EVT-P44, EVT-P45, EVT-P46, EVT-P47, EVT-P48, EVT-P49 |

| ID | The system must |
| --- | --- |
| EVT-F07.R1 | Keep the order of joining in each queue, with only the moves of EVT-B26 |
| EVT-F07.R2 | Let one staff member call a person, also when two press "Call next" at once |
| EVT-F07.R3 | Share only what the visitor chose for that booth, and stop access when they withdraw it |
| EVT-F07.R4 | Show an expected wait from the last 5 meetings, or "Not known yet" |
| EVT-F07.R5 | Create no application and no rejection from a meeting |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| EVT-F07.A1 | Given two staff call at the same moment, when both calls end, then they have two different visitors in queue order | EVT-F07.T1 | integration |
| EVT-F07.A2 | Given a visitor misses a first call, when 3 minutes pass, then they are 3 places lower and are told | EVT-F07.T2 | unit |
| EVT-F07.A3 | Given a visitor who did not share a résumé, when the recruiter opens the visitor, then no résumé is offered | EVT-F07.T3 | security |
| EVT-F07.A4 | Given a visitor in 3 queues, when they join a fourth, then it is refused | EVT-F07.T4 | API |

### EVT-F08 Leaderboards and recognition

| Aspect | Specification |
| --- | --- |
| Objective | Recognize results of people who want it, with the method in view |
| Users | Participants, organizers, visitors |
| User story | EVT-F08.U1 As a participant I choose whether and how I appear. <br>EVT-F08.U2 As a visitor I see how a ranking was made |
| Preconditions | Final results of an event or of a named series |
| Trigger | Publication of final results; the participant's choice |
| Main flow | 1. The organizer sets method, period and size. <br>2. Each participant sees their own rank in private and is asked whether to appear. <br>3. They choose name, alias or not at all. <br>4. The board shows the chosen people and the method. <br>5. A person may share the result (SOC-F05) |
| Alternative flows | Change or withdraw at any time. Series: points from several events by a published table |
| Result | A public ranking by consent |
| Rules | EVT-B24, EVT-B25, SOC-B21 |
| Input | Method, period, choice, alias |
| Output | Board, own rank, method text |
| Permissions | `events.leaderboard.join`; organizer `events.event.manage` |
| Validation | Alias 3 to 30 characters, checked for impersonation and abuse; top 100 at most |
| Errors | "This board opens when 10 people have results" |
| Edge cases | A corrected result moves people: the board changes within 5 minutes. A person is erased: the place shows "Participant". Fewer than 10 participants: no board |
| Depends on | EVT-F06 |
| Integrations | INT-33; consumes ASM-V03, IDN-V04, IDN-V05 |
| Screens / Data / API | EVT-S05, EVT-S13 / EVT-E09 / EVT-P41, EVT-P42, EVT-P55 |

| ID | The system must |
| --- | --- |
| EVT-F08.R1 | Show nobody by name or alias before they chose it, for each event or series |
| EVT-F08.R2 | Show method, period, number of participants and last change on every board |
| EVT-F08.R3 | Remove a person's name from the board and its public copies within 5 minutes of withdrawal |
| EVT-F08.R4 | Never combine boards into one score for a person |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| EVT-F08.A1 | Given a winner who made no choice, when a visitor opens the board, then rank 1 shows "Participant" | EVT-F08.T1 | E2E |
| EVT-F08.A2 | Given a shown person, when they withdraw, then the name is gone within 5 minutes and their private rank stays | EVT-F08.T2 | integration |
| EVT-F08.A3 | Given a participant aged 16, when they ask to appear by name, then it is refused | EVT-F08.T3 | security |
