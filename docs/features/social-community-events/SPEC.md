# Network, messaging, communities and events

This group covers how people meet, talk, share knowledge and take part in events: the professional network (SOC), private messaging (MSG), communities (COM), and events and competitions (EVT). It exists to help people reach work, knowledge and help. It is not built to hold attention for its own sake. Entities are in the [data part](DATA.md), operations in the [API part](API.md), and screens in the [screen part](SCREENS.md). Values marked "(config)" are starting assumptions.

Behaviour that a review proposes but the owner has not accepted is not in this file. It is listed in the [gap register](../../01-product/GAP_REGISTER.md#5-proposed-product-behaviour).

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
| SOC-B11 | Every feed offers "Latest", which lists posts from connections and follows by time with no ranking. The choice is remembered. It is the default when personalization consent is missing. Until ranking weights are set, evaluated and published as configuration, every feed is "Latest"; an integrity signal only queues the item for a reviewer and never acts on its own. | Control over ranking |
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

### SOC features

| Feature | Name |
| --- | --- |
| [SOC-F01](spec/SOC-F01.md) | Connections and follows |
| [SOC-F02](spec/SOC-F02.md) | Feed |
| [SOC-F03](spec/SOC-F03.md) | Post composer |
| [SOC-F04](spec/SOC-F04.md) | Reactions, comments and reposts |
| [SOC-F05](spec/SOC-F05.md) | Achievement publishing |
| [SOC-F06](spec/SOC-F06.md) | Articles |
| [SOC-F07](spec/SOC-F07.md) | Newsletters |
| [SOC-F08](spec/SOC-F08.md) | Topics, mentions and hashtags |
| [SOC-F09](spec/SOC-F09.md) | Organization updates and followers |
| [SOC-F10](spec/SOC-F10.md) | Creator tools |
| [SOC-F11](spec/SOC-F11.md) | Warm introductions |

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
| MSG-B09 | A context thread is opened by the domain that owns the context. Its members follow that record. A person can mute it but leaves it only when the owning domain ends their part. A person who is not signed in cannot open a question to an organizer. | Work duties need a reliable channel |
| MSG-B10 | A context thread becomes read-only this many days after the context ends: application 30, booking 14, contract 60, course 30, event 14, venture 0 (config). Reopening the context reopens the thread | Contact ends with its purpose |
| MSG-B11 | Retention: direct and group messages are kept while the conversation and at least one participant account exist; application threads follow RT-HIRE; contract and booking threads 24 months after closing (config); other context threads 12 months after closing (config); requests 90 days after their end | Data is kept only while it serves someone |
| MSG-B12 | On erasure, the person's direct and group messages lose their text. In application, contract and booking threads the text stays for the other party until that class ends, with the sender shown as "Former member" | Balances erasure with the other party's records |
| MSG-B13 | A report contains only messages the reporter selects, 1 to 20, plus up to 5 before and 5 after if the reporter agrees. The copies are frozen when reported. Staff see those messages and nothing else of the conversation | Evidence without surveillance |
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

### MSG features

| Feature | Name |
| --- | --- |
| [MSG-F01](spec/MSG-F01.md) | Direct conversations |
| [MSG-F02](spec/MSG-F02.md) | Message requests and contact rules |
| [MSG-F03](spec/MSG-F03.md) | Context threads |
| [MSG-F04](spec/MSG-F04.md) | Group conversations |
| [MSG-F05](spec/MSG-F05.md) | Message safety |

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
| COM-B04 | A community always has an owner. When the last one is erased or restricted, or no owner answers for 60 days (config), moderators are offered ownership for 14 days (config) in order of service and then members are asked. If nobody has taken over 30 days (config) after the offers began, it is archived read-only and not deleted for that reason. An owner who answers first ends the offers. Within 12 months a former moderator or member of an ownerless archived community who meets COM-B02 and is not suspended or removed may ask to take it over; `staff_moderator` confirms, and it is active again with that person as owner. After the 12 months it stays read-only, members can still export or remove their own posts, and reports about it go to platform moderators. | Unowned places become unsafe |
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
| COM-B17 | A removed member may not rejoin for 90 days, or ever if the action says so; the end date is shown (config). No community role can lift it early; only an appeal (COM-B16) or a TRS decision can | Predictable outcome |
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
  archived --> deleted: owner schedules deletion and the export window ends, or 12 months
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

### COM features

| Feature | Name |
| --- | --- |
| [COM-F01](spec/COM-F01.md) | Community creation and membership |
| [COM-F02](spec/COM-F02.md) | Discussion spaces |
| [COM-F03](spec/COM-F03.md) | Questions and accepted answers |
| [COM-F04](spec/COM-F04.md) | Knowledge library |
| [COM-F05](spec/COM-F05.md) | Community moderation |
| [COM-F06](spec/COM-F06.md) | Alumni communities |
| [COM-F07](spec/COM-F07.md) | Paid memberships |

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
| EVT-B08 | An organizer chooses one refund rule: full until 7 days before, full until 24 hours before, or none. There is no default: a paid event is not published without a choice. A cancelled event is always refunded in full, without a request | Clear before payment |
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

### EVT features

| Feature | Name |
| --- | --- |
| [EVT-F01](spec/EVT-F01.md) | Event creation and pages |
| [EVT-F02](spec/EVT-F02.md) | Registration and ticketing |
| [EVT-F03](spec/EVT-F03.md) | Attendance and participation record |
| [EVT-F04](spec/EVT-F04.md) | Webinars and workshops |
| [EVT-F05](spec/EVT-F05.md) | Hackathons |
| [EVT-F06](spec/EVT-F06.md) | Coding competitions |
| [EVT-F07](spec/EVT-F07.md) | Career fairs |
| [EVT-F08](spec/EVT-F08.md) | Leaderboards and recognition |
