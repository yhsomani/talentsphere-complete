# Network, messaging, communities and events

This group covers how people meet, talk, share knowledge and take part in events: the professional network (SOC), private messaging (MSG), communities (COM), and events and competitions (EVT). It exists to help people reach work, knowledge and help. It is not built to hold attention for its own sake. Entities are in the [data part](../../02-architecture/data/social-community-events.md), operations in the [API part](../../02-architecture/api/social-community-events.md), and screens in the [screen part](../../03-experience/screens/social-community-events.md). Values marked "(config)" are starting assumptions.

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
| Screens / Data / API | SOC-S03 / SOC-E02, SOC-E04, SOC-E14 / SOC-P16, SOC-P17, SOC-P14, SOC-P15 |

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
| Screens / Data / API | SOC-S05, SOC-S03 / SOC-E06, SOC-E07, SOC-E04 / SOC-P24, SOC-P25, SOC-P26, SOC-P27, SOC-P28, SOC-P29, SOC-P18 |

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
| Screens / Data / API | SOC-S06 / SOC-E04, SOC-E14 / SOC-P30, SOC-P31, SOC-P18 |

| ID | The system must |
| --- | --- |
| SOC-F05.R1 | Create no post and no notification to other people when an achievement arises |
| SOC-F05.R2 | Fill the card from the owning domain's current record and allow no edit of issuer, title, date or evidence level |
| SOC-F05.R3 | Withdraw every post that relies on a revoked credential within 5 minutes of CRD-V02 and tell the author why in private |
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
| Screens / Data / API | SOC-S09, SOC-S10 / SOC-E10, SOC-E11, SOC-E09 / SOC-P36, SOC-P37, SOC-P38, SOC-P39, SOC-P40, SOC-P41, SOC-P58 |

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
| Screens / Data / API | SOC-S11, SOC-S04 / SOC-E12, SOC-E02 / SOC-P42, SOC-P43, SOC-P44, SOC-P45, SOC-P08, SOC-P09 |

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

### SOC-F09 Organization pages and updates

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
| Screens / Data / API | SOC-S12, SOC-S13 / SOC-E04, SOC-E02 / SOC-P46, SOC-P47, SOC-P48, SOC-P59, SOC-P08, SOC-P09 |

| ID | The system must |
| --- | --- |
| SOC-F09.R1 | Publish as an organization only for a verified organization and a person with `social.org_update.publish` in that active context |
| SOC-F09.R2 | Store the acting person and show them only in the organization's desk |
| SOC-F09.R3 | Require a different person's approval when the organization's policy asks for it |
| SOC-F09.R4 | Name the publishing identity in the composer and in the final button, for example "Post as Acme Labs" |
| SOC-F09.R5 | Hide the organization's posts from the public within 5 minutes when ORG-V02 restricts it |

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
| Screens / Data / API | SOC-S14 / SOC-E04, SOC-E09, SOC-E10 / SOC-P49, SOC-P50, SOC-P51 |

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
| Screens / Data / API | SOC-S15 / SOC-E13, SOC-E14 / SOC-P52, SOC-P53, SOC-P54, SOC-P55, SOC-P60 |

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
| MSG-B15 | A file message shows only after the safety scan. Allowed: images, PDF, office documents, text and archives without executables, up to 25 MB each and 10 a message (config) | Files are a common attack |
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

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| MSG-F02.A1 | Given two adults without a relationship, when A sends a request and B accepts, then a direct conversation opens with A's text | MSG-F02.T1 | E2E |
| MSG-F02.A2 | Given a pending request, when A sends more text, then it is refused | MSG-F02.T2 | API |
| MSG-F02.A3 | Given B is 16, when an adult sends a request, then it is refused with the general words and B learns nothing | MSG-F02.T3 | security |
| MSG-F02.A4 | Given B blocked A, when A sends a request, then the answer equals the answer for a closed contact rule | MSG-F02.T4 | security |
| MSG-F02.A5 | Given an account 5 days old with 3 requests today, when it sends a fourth, then it is refused with the time of the next one | MSG-F02.T5 | unit |
| MSG-F02.A6 | Given A and B connect while a request is open, when either opens messages, then one direct conversation is open | MSG-F02.T6 | integration |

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
| Screens / Data / API | MSG-S02, MSG-S01 / MSG-E01, MSG-E02, MSG-E03 / MSG-P01, MSG-P03, MSG-P04, MSG-P05, MSG-P17 |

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
| Screens / Data / API | MSG-S04, MSG-S06, MSG-S02 / MSG-E01, MSG-E02 / MSG-P18, MSG-P19, MSG-P20, MSG-P21, MSG-P26 |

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
| Screens / Data / API | MSG-S07, MSG-S02 / MSG-E03 / MSG-P22, MSG-P23 |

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

