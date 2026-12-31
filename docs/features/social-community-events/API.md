# API: network, messaging, communities and events

Operations and events of SOC, MSG, COM and EVT. Style, access codes, common errors, rate classes and the event envelope are in the [API specification](../../02-architecture/API_SPECIFICATION.md). Attribute types and limits are those of the [data part](DATA.md); the request column names the attributes and states only extra limits. "v" in the last column means that `If-Match` is required. Lists are paged as usual and give their filters and sort keys in the request column.

Three rules hold for every operation here. A record of a blocked pair answers 404. A person under 18 gets 403 `account_restricted` where a feature is closed to them. A domain that is switched off for a region answers 404.

## SOC — Professional network

| ID | Method and route | Purpose | Access | Request | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SOC-P01 | GET `/v1/me/connections` | List connections | USR OWN | `q`, `org_id`; sort `name`, `-decided_at` | 200 people with `connected_at` | — | RL-READ |
| SOC-P02 | POST `/v1/me/connection-requests` | Ask to connect | `social.connection.create` | `recipient_id`, `note`? | 201 request; 200 accepted when the other side had asked | 409 `duplicate`; 422 `rule_violated` SOC-B02, SOC-B03 with `possible_from` | RL-OUT / IK |
| SOC-P03 | GET `/v1/me/connection-requests` | Requests received or sent | USR OWN | `direction` received or sent; `state`; sort `-created_at` | 200 list; a declined sent request reads `sent` | — | RL-READ |
| SOC-P04 | POST `/v1/me/connection-requests/{id}/accept` | Accept | USR PTY recipient | — | 200 connection | 409 `state_conflict` | RL-WRITE / IK |
| SOC-P05 | POST `/v1/me/connection-requests/{id}/decline` | Decline in silence | USR PTY recipient | `unknown_person` bool | 204 | 409 `state_conflict` | RL-WRITE |
| SOC-P06 | POST `/v1/me/connection-requests/{id}/withdraw` | Take back | USR PTY sender | — | 204 | 409 `state_conflict` | RL-WRITE |
| SOC-P07 | DELETE `/v1/me/connections/{id}` | End a connection | USR PTY | — | 204 | — | RL-WRITE |
| SOC-P08 | PUT `/v1/me/follows/{targetType}/{targetId}` | Follow | `social.connection.create`; ages 13 to 17 organizations only | — | 200 follow | 422 SOC-B04 | RL-WRITE |
| SOC-P09 | DELETE `/v1/me/follows/{targetType}/{targetId}` | Unfollow | USR OWN | — | 204, also when absent | — | RL-WRITE |
| SOC-P10 | GET `/v1/me/follows` | List follows | USR OWN | `target_type`; sort `name`, `-created_at` | 200 list | — | RL-READ |
| SOC-P11 | POST `/v1/me/blocks` | Block or mute | `trust.report.create` | `kind`, `target_type`, `target_id`, `source` | 201 record with `shared_contexts` that stay open | 409 `duplicate` returns the existing one | RL-WRITE / IK |
| SOC-P12 | GET `/v1/me/blocks` | List blocks and mutes | USR OWN | `kind`, `q`; sort `-created_at` | 200 list | — | RL-READ |
| SOC-P13 | DELETE `/v1/me/blocks/{id}` | Undo | USR OWN | — | 204 | — | RL-WRITE |
| SOC-P14 | GET `/v1/me/network-settings` | Read choices | USR OWN | — | 200 SOC-E14 | — | RL-READ |
| SOC-P15 | PATCH `/v1/me/network-settings` | Change choices | USR OWN | Any attribute of SOC-E14 except `less_of`, `account_id` | 200 settings | 403 `consent_missing` for `relevant` without consent | RL-WRITE / v |
| SOC-P16 | GET `/v1/me/feed` | Read the feed | USR | `mode`?; `continue` bool after the stop; limit 20 | 200 items with `reason`, `promoted`, `end` | — | RL-READ |
| SOC-P17 | POST `/v1/me/feed/feedback` | Show less, or undo | USR | `action` less or undo; `target_type`, `target_id` | 204 | — | RL-WRITE |
| SOC-P18 | POST `/v1/posts` | Create a draft or publish | `social.post.create`; repost `social.comment.create` | `kind`, `body`, `files`, `poll`, `link_url`, `original_post_id`, `proof`, `show_score`, `audience`, `comment_setting`, `mentions`, `topic_ids`, `publish` bool | 201 post | 422 SOC-B15, SOC-B18, SOC-B22, SOC-B24 | RL-WRITE / IK |
| SOC-P19 | GET `/v1/posts/{postId}` | Read one | PUB when `public`, else USR in audience | — | 200 post, own reaction, counts | — | RL-READ |
| SOC-P20 | PATCH `/v1/posts/{postId}` | Edit, narrow audience, publish a draft | USR OWN | `body`, `audience`, `comment_setting`, `files`, `state` published or withdrawn | 200 post | 422 SOC-B15, SOC-B16 | RL-WRITE / v |
| SOC-P21 | DELETE `/v1/posts/{postId}` | Delete | USR OWN, or `social.org_update.manage` | — | 204 | — | RL-WRITE / v / organization: `social.org_update.remove` |
| SOC-P22 | GET `/v1/posts/{postId}/revisions` | Earlier texts | As SOC-P19 | sort `-revision_no` | 200 list | — | RL-READ |
| SOC-P23 | PUT `/v1/posts/{postId}/poll/vote` | Vote or change it | USR in audience | `option_id` | 200 poll; `options.votes` empty below 10 votes | 409 `state_conflict` when closed | RL-WRITE |
| SOC-P24 | PUT `/v1/reactions/{subjectType}/{subjectId}` | React | `social.comment.create` | `kind` | 200 own reaction and counts | — | RL-WRITE |
| SOC-P25 | DELETE `/v1/reactions/{subjectType}/{subjectId}` | Remove reaction | USR OWN | — | 204 | — | RL-WRITE |
| SOC-P26 | GET `/v1/comments` | List comments | As the subject | `subject_type`, `subject_id`, `parent_id`; sort `created_at`, `-created_at` | 200 list | — | RL-READ |
| SOC-P27 | POST `/v1/comments` | Comment or reply | `social.comment.create`; as an organization `social.org_update.publish` | `subject_type`, `subject_id`, `parent_id`?, `body`, `image`? | 201 comment | 403 `not_permitted` by comment setting | RL-WRITE / IK |
| SOC-P28 | PATCH `/v1/comments/{commentId}` | Edit, or hide on own post | USR OWN of comment or subject | `body`, or `hidden` bool by the subject's author | 200 comment | 422 after 24 hours | RL-WRITE / v |
| SOC-P29 | DELETE `/v1/comments/{commentId}` | Delete own comment | USR OWN | — | 204 | — | RL-WRITE |
| SOC-P30 | GET `/v1/me/shareable-achievements` | What can be shared now | USR OWN | `proof_type`; sort `-awarded_at` | 200 items with state | — | RL-READ |
| SOC-P31 | POST `/v1/me/achievement-drafts` | Prepare a card | `social.post.create` OWN of proof | `proof_type`, `proof_id` | 201 private draft post with live card | 409 `state_conflict` when not current | RL-WRITE |
| SOC-P32 | POST `/v1/articles`; `DELETE /v1/articles/{articleId}` by the author deletes a draft or published article and the online copy of its issue; `GET /v1/me/articles` and `/v1/me/articles/{articleId}` read own drafts, scheduled and published items | Start a draft | `social.article.publish` | `title`? and any draft attribute | 201 article | — | RL-WRITE / IK |
| SOC-P33 | PATCH `/v1/articles/{articleId}` | Save or change | USR OWN, or `social.org_update.manage` | Attributes of SOC-E09; `correction_note` | 200 article | 422 note missing | RL-WRITE / v |
| SOC-P34 | POST `/v1/articles/{articleId}/publish` | Publish or unpublish | `social.article.publish` OWN, or `social.org_update.publish` | `action` publish or unpublish; `announce` bool | 200 article | 422 missing declarations | RL-WRITE / IK |
| SOC-P35 | GET `/v1/public/articles/{articleId}` | Read an article | PUB when `public`, else USR | — | 200 article, sources, correction note | — | RL-READ |
| SOC-P36 | POST `/v1/newsletters`; `GET /v1/me/newsletters` lists own newsletters with issues and delivery counts | Create | `social.newsletter.publish` | `name`, `description`, `lang`, `rhythm` | 201 newsletter | 409 `duplicate`; 422 no article yet | RL-WRITE / IK |
| SOC-P37 | PATCH `/v1/newsletters/{newsletterId}` | Change, pause, close | As SOC-P36, OWN | `description`, `rhythm`, `state` | 200 newsletter with `subscriber_count` | — | RL-WRITE / v |
| SOC-P38 | POST `/v1/newsletters/{newsletterId}/issues` | Send an issue or a test | As SOC-P36, OWN | `article_id`, `test` bool | 202 operation | 422 SOC-B26 | RL-HEAVY / IK / `social.newsletter.send` |
| SOC-P39 | POST `/v1/public/newsletters/{newsletterId}/subscriptions` | Subscribe | PUB; `platform` needs USR | `channel`, `email`? | 202, always the same words | — | 5 an hour per IP address |
| SOC-P40 | POST `/v1/public/newsletter-subscriptions/confirm` | Confirm from the mailbox | PUB with token | `token` | 200 newsletter name | 404 used or older than 7 days | RL-AUTH |
| SOC-P41 | POST `/v1/public/newsletter-subscriptions/{token}/unsubscribe`; a signed-in subscriber leaves with `DELETE /v1/me/newsletter-subscriptions/{newsletterId}` | One-click leave | PUB with token; the signed-in route: USR OWN | Empty body, or the one-click form body from a mail program | 200, also when repeated | — | RL-READ and no CSRF check for the token route; the signed-in route: RL-WRITE with the CSRF check |
| SOC-P42 | GET `/v1/topics` | Find topics | PUB | `q`, `skill_id`, `followed` | 200 list | — | RL-SEARCH |
| SOC-P43 | GET `/v1/topics/{slug}/posts` | Topic content | PUB for public items | `mode`, `kind` | 200 items | 404 blocked topic; 301 merged | RL-READ |
| SOC-P44 | GET `/v1/me/mention-suggestions` | Who can be mentioned | `social.post.create` | `q` 2 or more characters; limit 10 | 200 people and organizations | — | RL-SEARCH |
| SOC-P45 | DELETE `/v1/posts/{postId}/mentions/me` | Remove own mention | USR mentioned | — | 204 | — | RL-WRITE |
| SOC-P46 | GET `/v1/orgs/{orgId}/posts` | The desk | ORG:`social.org_update.manage` | `state`, `author_id`; sort `-updated_at`, `publish_at` | 200 with acting person and approver | — | RL-READ |
| SOC-P47 | POST `/v1/orgs/{orgId}/posts` | Draft or publish as organization | ORG:`social.org_update.manage`; to publish `social.org_update.publish` | As SOC-P18 | 201; `held` when approval is due | 409 organization not verified | RL-WRITE / IK / `social.org_update.publish` |
| SOC-P48 | GET `/v1/public/organizations/{orgId}/posts` | Public updates | PUB | sort `-published_at` | 200 list | — | RL-READ |
| SOC-P49 | PUT `/v1/content/{subjectType}/{subjectId}/schedule` | Set, move or clear a time | `social.series.manage` OWN | `publish_local`, `publish_tz`, or `null` | 200 item | 422 outside 10 minutes to 180 days | RL-WRITE / v |
| SOC-P50 | GET `/v1/me/creator/insights` | Audience figures | `social.audience.read` | `from`, `to`, `subject_id`, `split` industry, country or topic | 200 figures with definition; small groups `suppressed` | — | RL-READ |
| SOC-P51 | PUT `/v1/articles/{articleId}/series` | Place in a series | `social.series.manage` OWN | `series_name`, `series_position`, or `null` | 200 series order | 409 `duplicate` position | RL-WRITE |
| SOC-P52 | GET `/v1/me/introduction-paths` | Shared contacts for a target | `social.introduction.request` | `target_id` | 200 contacts, empty when not possible | — | RL-SEARCH |
| SOC-P53 | POST `/v1/me/introductions` | Ask | `social.introduction.request` | `contact_id`, `target_id`, `purpose`, `message` | 201 request | 422 SOC-B28 | RL-OUT / IK |
| SOC-P54 | GET `/v1/me/introductions` | Own requests by part played | USR PTY | `as` asker, contact or target; `state` | 200 list; refusals hidden from the asker | — | RL-READ |
| SOC-P55 | POST `/v1/me/introductions/{id}/respond` | Forward, accept or refuse | USR PTY contact or target | `action` forward, accept or decline; `contact_note`? | 200 request | 409 `state_conflict` | RL-WRITE |
| SOC-P56 | GET `/v1/me/connection-suggestions` | People one may know | USR | limit 20 | 200 people with one reason each | — | RL-SEARCH |
| SOC-P57 | GET `/v1/people/{handle}/posts` | A person's activity | As each post | `kind`; sort `-published_at` | 200 list | — | RL-READ |
| SOC-P58 | GET `/v1/public/newsletters/{slug}` | Newsletter page | PUB | — | 200 newsletter and past issues | — | RL-READ |
| SOC-P59 | POST `/v1/orgs/{orgId}/posts/{postId}/approve` | Approve or return | ORG:`social.org_update.publish` | `action` approve or return; `comment`? | 200 post | 403 own draft | RL-WRITE / `social.org_update.publish` |
| SOC-P60 | POST `/v1/me/introductions/{id}/cancel` | Take back a request | USR PTY asker | — | 204 | 409 `state_conflict` | RL-WRITE |

### Examples

SOC-P02, refused by the weekly limit:

```json
{ "recipient_id": "0192f0aa-1111-7000-8000-000000000001", "note": "We worked on the Pune data meetup together." }
```

```json
{
  "type": "https://docs.talentsphere.example/problems/rule",
  "title": "You have sent the most requests allowed for now",
  "status": 422, "code": "rule_violated", "request_id": "0192f0ab-0000-7000-8000-000000000009",
  "rule_id": "SOC-B02", "params": { "possible_from": "2027-09-14T06:00:00Z" }
}
```

SOC-P16, one ranked item and the end of the session:

```json
{
  "data": [{
    "post": { "id": "0192f0ac-0000-7000-8000-000000000010", "kind": "text", "audience": "members",
      "author": { "type": "account", "id": "0192f0aa-1111-7000-8000-000000000001", "name": "Asha Rao" },
      "body": "What we learned from moving a nightly job to streaming.", "edited": true,
      "counts": { "useful": 14, "comments": 3 }, "my_reaction": null, "published_at": "2027-09-07T04:10:00Z" },
    "reason": { "code": "followed_topic", "text": "You follow Data engineering" },
    "promoted": false
  }],
  "mode": "relevant",
  "end": { "reached": true, "cause": "session_limit" },
  "page": { "next_cursor": "c2Vzc2lvbg", "has_more": true }
}
```

SOC-P18, image post:

```json
{
  "kind": "image", "body": "Our prototype on the bench.", "audience": "connections", "comment_setting": "audience",
  "files": [{ "file_id": "0192f0ad-0000-7000-8000-000000000020", "alt_text": "Circuit board with four sensors", "ai_declared": "none" }],
  "topic_ids": ["0192f0ad-0000-7000-8000-000000000021"], "mentions": [], "publish": true
}
```

```json
{ "id": "0192f0ae-0000-7000-8000-000000000030", "state": "published", "revision_no": 1, "audience": "connections", "published_at": "2027-09-07T05:00:00Z", "version": 1 }
```

### Events

| ID | Event | Trigger | `data` fields | Consumer processing | Particular ordering, retry or permission rule |
| --- | --- | --- | --- | --- | --- |
| SOC-V01 | `social.connection.accepted` | SOC-P04 or crossing requests | `connection_id`, `account_ids`[2], `accepted_at` | MSG turns an open request between the two into a conversation; PLT notifies the asker | MSG asks SOC again before it acts |
| SOC-V02 | `social.post.published` | Post, article, quote or repost becomes published | `subject_type`, `subject_id`, `author_type`, `author_id`, `kind`, `audience`, `published_at` | PLT indexes and notifies mentioned people; TRS checks | No text. Consumers read the content through SOC |
| SOC-V03 | `social.block.created` | SOC-P11 with kind `block` | `blocker_id`, `blocked_id`, `created_at` | MSG closes direct writing; PLT hides in search and suggestions; MNT and REC offer to end open matters | P3. Only the named consumers. Never shown to the blocked person |
| SOC-V04 | `social.post.changed` | Edit, narrower audience, withdrawal, restriction, restoration or deletion | `subject_type`, `subject_id`, `state`, `audience`, `revision_no`, `changed_at` | PLT updates or removes the index entry; TRS checks edits | Added to the register: search must learn of changes. By `revision_no` and `changed_at`; an older one is ignored |

## MSG — Messaging

Context threads are opened, reopened and ended by an interface call in the same process (`open_context_thread`, `end_context`, `add_system_note`) with context type, context ID, parties, roles and organization. The call is idempotent on type and ID. It has no public route.

| ID | Method and route | Purpose | Access | Request | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MSG-P01 | GET `/v1/me/conversations` | Inbox | USR PTY; organization side `messaging.org_thread.read` | `kind`, `context_type`, `unread`, `archived`; sort `-last_message_at` | 200 list with last message and unread count | — | RL-READ |
| MSG-P02 | POST `/v1/me/conversations` | Write to a person | `messaging.message.send` or `messaging.request.send` | `recipient_id`, `body`, `project_id`? (request only) | 201 `{conversation}` with a relationship; 202 `{request}` without | 403 `not_permitted` with one wording for block, rule and age; 422 MSG-B02, MSG-B03; 422 `project_id` not the recipient's or not visible to the sender | RL-OUT / IK |
| MSG-P03 | GET `/v1/conversations/{id}` | Header, members, state | USR PTY | — | 200 conversation with `can_write` and `closes_at` | — | RL-READ |
| MSG-P04 | GET `/v1/conversations/{id}/messages` | Read messages | USR PTY | `before_seq`, `after_seq`; limit 50 | 200 in `seq` order, blocked senders `collapsed` | — | RL-READ |
| MSG-P05 | POST `/v1/conversations/{id}/messages` | Send | USR PTY with `messaging.message.send`; organization side `messaging.org_thread.reply` | `body`?, `file_ids`?, `reply_to_id`?, `confirm_warning` bool | 201 message; 200 `held` with a warning to confirm | 409 `state_conflict` closed; 403 relationship ended | 60 a minute / IK |
| MSG-P06 | PATCH `/v1/messages/{id}` | Edit | USR OWN | `body` | 200 message | 422 after 15 minutes | RL-WRITE / v |
| MSG-P07 | DELETE `/v1/messages/{id}` | Delete | USR PTY for `me`, OWN for `everyone` | `scope` me or everyone | 204 | 422 after 24 hours | RL-WRITE |
| MSG-P08 | PUT `/v1/conversations/{id}/read` | Mark read | USR PTY | `message_id` | 204 | — | RL-WRITE |
| MSG-P09 | PATCH `/v1/conversations/{id}/me` | Mute, archive, clear, leave | USR PTY | `muted_until`, `archived`, `clear`, `leave` | 200 own view | 409 leaving a context thread | RL-WRITE |
| MSG-P10 | GET `/v1/me/messages/search` | Search own messages | USR | `q` 2 or more, `person_id`, `file`, `after`, `before` | 200 hits with conversation | — | RL-SEARCH |
| MSG-P11 | GET `/v1/me/message-requests` | Requests received or sent. `source` includes group invitations, with group name, inviter and member count | USR OWN | `direction`, `source`; sort `-created_at` | 200 list with shared facts, sender age of account and the named project while the sender can still see it | — | RL-READ |
| MSG-P12 | POST `/v1/me/message-requests/{id}/accept` | Accept | USR PTY recipient | — | 200 `{conversation}` | 409 `state_conflict` | RL-WRITE / IK |
| MSG-P13 | POST `/v1/me/message-requests/{id}/decline` | Decline | USR PTY recipient | `block` bool | 204 | 409 `state_conflict` | RL-WRITE |
| MSG-P14 | GET `/v1/me/contact-rule` | Read choices | USR OWN | — | 200 MSG-E05 | — | RL-READ |
| MSG-P15 | PATCH `/v1/me/contact-rule` | Change choices | USR OWN | Attributes of MSG-E05 | 200 rule | 422 outreach without open-to-work; 403 under 18 | RL-WRITE / v |
| MSG-P16 | GET `/v1/me/contact-permission` | May I write to this person? | USR | `account_id` | 200 `mode` direct, request or none | — | RL-SEARCH |
| MSG-P17 | GET `/v1/me/conversations/by-context` | Find a thread | USR PTY | `context_type`, `context_id` | 200 conversation | — | RL-READ |
| MSG-P18 | POST `/v1/me/group-conversations` | Start a group | `messaging.group.create` | `title`, `account_ids` 2 to 49 | 201 conversation, `added`, `invited` | 422 MSG-B16; 403 mixed ages | RL-OUT / IK |
| MSG-P19 | PATCH `/v1/conversations/{id}` | Rename a group, name administrators | Group administrator | `title`, `admin_ids` | 200 conversation | 422 no administrator left | RL-WRITE / v |
| MSG-P20 | POST `/v1/conversations/{id}/participants` | Add or invite | Group administrator | `account_ids` | 200 `added`, `invited` | 422 over 50 | RL-OUT / IK |
| MSG-P21 | DELETE `/v1/conversations/{id}/participants/{accountId}` | Remove from a group | Group administrator | — | 204 | — | RL-WRITE |
| MSG-P22 | POST `/v1/conversations/{id}/reports` | Report messages | `trust.report.create` PTY | `message_ids` 1 to 20, `include_neighbours` bool, `reason`, `text`? 1,000 | 201 `report_ref`, copied messages | — | RL-WRITE / IK |
| MSG-P23 | POST `/v1/messages/{id}/link-check` | Check a link before opening. `disputed` true records that the person says the warning on this message is wrong | USR PTY | `url`, `disputed`? | 200 `safety`, reason | — | RL-SEARCH |
| MSG-P24 | WebSocket `/v1/conversations/socket` | Live messages, read state, presence | USR | Client: `subscribe`, `delivered`, `ping`. Server: `message`, `state`, `access_ended` | 101 | Close code 4401 without session, 4403 after access ends | 1 socket per device |
| MSG-P25 | POST `/v1/me/message-requests/{id}/cancel` | Take back a request | USR PTY sender | — | 204 | 409 `state_conflict` | RL-WRITE |
| MSG-P26 | POST `/v1/me/group-invitations/{conversationId}/respond` | Join or refuse a group | USR invited | `action` accept or decline | 200 conversation, or 204 | 422 group full | RL-WRITE |

### Examples

MSG-P02 to a stranger:

```json
{ "recipient_id": "0192f0b0-0000-7000-8000-000000000001", "body": "Hello, I read your article on test data and would like to ask one question about sampling." }
```

```json
{ "request": { "id": "0192f0b1-0000-7000-8000-000000000002", "state": "pending", "expires_at": "2027-10-07T05:00:00Z" } }
```

MSG-P05, held for a warning:

```json
{ "body": "Your login code is 493 021" }
```

```json
{ "message": { "id": "0192f0b2-0000-7000-8000-000000000003", "state": "held" }, "warning": { "code": "one_time_code", "text": "This looks like a one-time code. Send anyway?" } }
```

MSG-P22:

```json
{ "message_ids": ["0192f0b3-0000-7000-8000-000000000004"], "include_neighbours": true, "reason": "asks_for_payment", "text": "Wants a fee before the interview." }
```

```json
{ "report_ref": "0192f0b4-0000-7000-8000-000000000005", "copied_message_count": 7, "can_block": true }
```

### Events

| ID | Event | Trigger | `data` fields | Consumer processing | Particular ordering, retry or permission rule |
| --- | --- | --- | --- | --- | --- |
| MSG-V01 | `messaging.message.sent` | A message or accepted request text reaches `sent` | `conversation_id`, `message_id`, `seq`, `kind`, `context_type`?, `recipient_ids`, `sender_id`, `has_link`, `has_file`, `sent_at` | PLT notifies people who are not connected, by their settings; TRS uses counts for abuse patterns | Never holds text, names of files or addresses. Ordered by `seq` in a conversation. At most 50 recipient IDs; for a larger thread the list is empty and PLT asks MSG |

## COM — Communities

"Role" means the membership role in that community, which grants the named permission for it only.

| ID | Method and route | Purpose | Access | Request | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| COM-P01 | GET `/v1/communities` | Find communities | PUB | `q`, `type`, `topic_id`, `mine`; sort `-active_members`, `name` | 200 list | — | RL-SEARCH |
| COM-P02 | POST `/v1/communities` | Create | `community.community.create` | `name`, `slug`, `purpose`, `type`, `sub_kind`, `rules`, `topics`, `join_questions` | 201 draft with default spaces | 409 slug; 422 COM-B02 | RL-WRITE / IK |
| COM-P03 | GET `/v1/communities/{id}` | Page before and after joining | PUB when listed, else member or invited | — | 200 community, own membership, `missing` for a draft | — | RL-READ |
| COM-P04 | PATCH `/v1/communities/{id}`; `GET …/{id}/figures` reads group figures with groups under 10 suppressed | Edit, list, change type, read figures | `community.community.manage`; figures: `community.analytics.read` | Attributes of COM-E01; `state` active | 200 community | 422 COM-B03 with `missing` | RL-WRITE / v |
| COM-P05 | POST `/v1/communities/{id}/archive` | Archive, restore or take over | Role owner; take over: former moderator or member (COM-B04); confirm: STF:`trust.case.decide` | `action` archive, restore, take_over, confirm_take_over or refuse_take_over; `account_id` and `reason` for the last two | 200 community; 202 for take_over | 409 after 12 months, has an owner, or deletion is scheduled | RL-WRITE / `community.community.archive` |
| COM-P06 | POST `/v1/communities/{id}/transfer`; the named member answers with `POST …/transfer/respond` (`action` accept or decline) | Hand over | Role owner +SU | `account_id` of a member; `respond` also answers an offer made under COM-B04 | 202 waits for acceptance | 422 not a member for 30 days | RL-WRITE / IK / `community.community.transfer` |
| COM-P07 | POST `/v1/communities/{id}/memberships` | Join, ask, accept or decline an invitation | `community.membership.join` | `answers`?, `invitation_token`?, `decline` bool, `rules_accepted` true | 201 active or requested; suspended again when the kept `suspended_until` is in the future | 402 paid; 422 COM-B17 with date | RL-WRITE / IK |
| COM-P08 | GET `/v1/communities/{id}/memberships` | Members | Members; answers `community.member.manage` | `q`, `role`, `state`; sort `name`, `-created_at` | 200 list, minors hidden from outsiders | — | RL-READ |
| COM-P09 | PATCH `/v1/communities/{id}/memberships/{membershipId}` | Approve, decline, set role | `community.member.manage` | `state` active or declined; `role`, `role_reason` | 200 membership | 409 last owner | RL-WRITE / v / `community.member.role_changed` |
| COM-P10 | DELETE `/v1/communities/{id}/memberships/me` | Leave | USR OWN; also while suspended | `keep_name` bool | 204; `suspended_until` is kept | 409 last owner | RL-WRITE |
| COM-P11 | POST `/v1/communities/{id}/invitations`; `GET` lists open invitations and links with uses and expiry; `POST …/invitations/{invitationId}/revoke` ends one at once | Invite people or make a link | `community.member.manage` | `account_ids` up to 50, or `link` with `max_uses` and `expires_at` | 201 invitations | — | RL-OUT / IK |
| COM-P12 | GET `/v1/communities/{id}/spaces` | List spaces | As COM-P03 | sort `position` | 200 list with unread counts | — | RL-READ |
| COM-P13 | POST `/v1/communities/{id}/spaces` | Add a space | `community.community.manage` | `name`, `description`, `kind`, `who_can_write`, `position` | 201 space | 422 over 50 | RL-WRITE |
| COM-P14 | PATCH `/v1/spaces/{spaceId}` | Change or archive | `community.community.manage` | Attributes of COM-E03 | 200 space | 409 change of `kind` with threads | RL-WRITE / v |
| COM-P15 | GET `/v1/spaces/{spaceId}/threads` | List threads | As community | `q`, `skill_id`, `answer_state`, `author_id`; sort `-last_activity_at`, `-created_at`, `-useful` | 200 list | — | RL-READ |
| COM-P16 | POST `/v1/spaces/{spaceId}/threads` | Start a thread or question | `community.thread.create`, member | `title`, `body`, `skill_ids`, `file_ids` | 201 thread | 403 space rule | RL-WRITE / IK |
| COM-P17 | GET `/v1/threads/{threadId}` | Thread and replies | As community | `parent_id` for further replies; sort `useful` for questions, `created_at` | 200 thread, first replies | — | RL-READ |
| COM-P18 | PATCH `/v1/threads/{threadId}` | Edit; or pin, lock, move | Author; `community.content.moderate` for `pinned`, `locked`, `space_id` | `title`, `body`, `skill_ids`, `pinned`, `locked`, `space_id` | 200 thread | — | RL-WRITE / v |
| COM-P19 | DELETE `/v1/threads/{threadId}` | Delete own thread | Author | — | 204 | — | RL-WRITE |
| COM-P20 | POST `/v1/threads/{threadId}/replies`; `PUT`, `DELETE /v1/threads/{threadId}/follow` follows or leaves a thread; starting or replying follows it | Reply or answer | `community.thread.create`, member | `body`, `parent_id`?, `sources`, `ai_written` | 201 reply | 409 locked; the text is returned | RL-WRITE / IK |
| COM-P21 | PATCH `/v1/replies/{replyId}` | Edit | Author | `body`, `sources`, `ai_written` | 200 reply | — | RL-WRITE / v |
| COM-P22 | DELETE `/v1/replies/{replyId}` | Delete own reply | Author | — | 204 | — | RL-WRITE |
| COM-P23 | PUT `/v1/votes/{subjectType}/{subjectId}` | Vote | Member, not author | `value`, `reason`? | 200 own vote, useful count | 422 COM-B08 | RL-WRITE |
| COM-P24 | DELETE `/v1/votes/{subjectType}/{subjectId}` | Remove vote | USR OWN | — | 204 | — | RL-WRITE |
| COM-P25 | PUT `/v1/threads/{threadId}/accepted-answer` | Accept or move acceptance | Asker, or role expert, moderator, owner | `reply_id` | 200 thread with `evidence_state` | 422 COM-B09; 409 asker already chose | RL-WRITE |
| COM-P26 | DELETE `/v1/threads/{threadId}/accepted-answer` | Withdraw acceptance | Who accepted, asker, or role moderator | — | 204 | — | RL-WRITE |
| COM-P27 | GET `/v1/communities/{id}/library` | Library | As community | `q`, `collection`, `kind`, `level`, `state`; sort `title`, `-updated_at` | 200 list | — | RL-READ |
| COM-P28 | POST `/v1/communities/{id}/library` | Add or propose | Member; publishes with `community.library.manage` | Attributes of COM-E07 | 201 published or proposed | 422 rights not confirmed | RL-WRITE / IK |
| COM-P29 | PATCH `/v1/library-items/{itemId}` | Edit, accept, decline, review, restore | `community.library.manage` | Attributes; `state`; `restore_version` | 200 item | — | RL-WRITE / v |
| COM-P30 | GET `/v1/communities/{id}/moderation-queue` | Local reports | `community.content.moderate` | `state`, `rule_no`; sort `created_at` | 200 items with copy at report time, earlier actions, time left; no reporter | — | RL-READ |
| COM-P31 | POST `/v1/communities/{id}/moderation-actions` | Decide | `community.content.moderate`; removal of a member `community.member.manage` | `report_id`?, `subject_type`, `subject_id`, `action`, `rule_no`, `reason`, `days`? | 201 action | 409 already decided; 403 own case or serious category | RL-WRITE / IK / `community.content.moderate` |
| COM-P32 | POST `/v1/communities/{id}/escalations` | Send to TRS | `community.case.escalate` | `report_id`, `comment` | 201 `case_ref` | 409 already sent | RL-WRITE / IK |
| COM-P33 | POST `/v1/community-actions/{actionId}/appeal` | Appeal | USR person concerned | `text` 20 to 1,000 | 201 action | 409 second appeal; 422 after 30 days | RL-WRITE / IK |
| COM-P34 | POST `/v1/orgs/{orgId}/alumni-invitations` | Invite graduates | ORG:`community.member.manage` | `community_id`, `batch_ids` | 202 operation; counts invited, declined before, already member | — | RL-HEAVY / IK |
| COM-P35 | GET `/v1/communities/{id}/directory` | Alumni directory | Active member | `q`, `programme`, `year`, `city`, `mentoring`; sort `name` | 200 only switched-on fields | — | RL-SEARCH |
| COM-P36 | PATCH `/v1/communities/{id}/memberships/me` | Own choices | USR OWN | `notify_level`, `answers_as_evidence`, `directory_fields` | 200 membership | — | RL-WRITE |
| COM-P37 | POST `/v1/community-actions/{actionId}/decide-appeal` | Decide an appeal | `community.content.moderate`, not the first decider | `outcome` uphold or reverse, `reason` | 200 action | 403 GEN-B24 | RL-WRITE / `community.content.moderate` |
| COM-P38 | PUT `/v1/communities/{id}/membership-plan` | Set or end the paid plan | `community.plan.manage` +SU | `monthly`, `yearly` money, `contents`, `refund_rule`, `free_space_ids`, `starts_on` | 200 plan with start date | 409 no seller account; 422 under 30 days' notice | RL-WRITE / v / `community.plan.changed` |
| COM-P39 | GET `/v1/communities/{id}/moderation-actions` | Action log | `community.content.moderate`; the person concerned sees own | `account_id`, `action`, `state`; sort `-created_at` | 200 list | — | RL-READ |
| COM-P40 | POST `/v1/communities/{id}/checkout` | Buy membership | `payments.order.create`, 18 or older | `period` monthly or yearly | 201 `order_id`, checkout address in PAY | 409 already member | RL-WRITE / IK |
| COM-P41 | POST `/v1/communities/{id}/deletion` | Schedule deletion of an archived community | Role owner, `community.community.manage` +SU | `confirm_name` | 202 with `delete_after`, member count and refunds due | 409 not archived or already scheduled; 403 not the owner | RL-WRITE / IK / `community.community.deletion_scheduled` |
| COM-P42 | GET `/v1/communities/{id}/export` | Own posts, replies and library items | Member, also during the export window | — | 202 operation with file | 404 not a member | RL-HEAVY |

### Examples

COM-P25:

```json
{ "reply_id": "0192f0c0-0000-7000-8000-000000000001" }
```

```json
{ "thread_id": "0192f0c1-0000-7000-8000-000000000002", "answer_state": "accepted", "accepted_reply_id": "0192f0c0-0000-7000-8000-000000000001",
  "accepted_by_role": "asker", "accepted_at": "2027-09-07T06:00:00Z", "evidence_state": "waiting" }
```

COM-P31:

```json
{ "report_id": "0192f0c2-0000-7000-8000-000000000003", "subject_type": "reply", "subject_id": "0192f0c3-0000-7000-8000-000000000004",
  "action": "remove", "rule_no": 3, "reason": "The reply advertises a paid service. Rule 3 allows this only in the Services space." }
```

```json
{ "id": "0192f0c4-0000-7000-8000-000000000005", "state": "active", "appeal_until": "2027-10-07T06:10:00Z" }
```

COM-P07, a paid community without entitlement: status 402.

```json
{ "type": "https://docs.talentsphere.example/problems/entitlement", "title": "This community needs a membership", "status": 402,
  "code": "entitlement_required", "request_id": "0192f0c5-0000-7000-8000-000000000006" }
```

### Events

| ID | Event | Trigger | `data` fields | Consumer processing | Particular ordering, retry or permission rule |
| --- | --- | --- | --- | --- | --- |
| COM-V01 | `community.membership.changed` | A membership changes state or role | `community_id`, `account_id`, `state`, `role`, `source`, `changed_at` | MSG updates members of community threads; PLT updates search access and notifies | P2; ordered by membership. Suspensions carry no reason |
| COM-V02 | `community.answer.accepted` | Acceptance has stood 7 days and COM-B10, COM-B11 hold; or one of them ends | `thread_id`, `reply_id`, `community_id`, `author_id`, `accepted_by`, `skill_ids` (at most 3), `state` accepted or unaccepted, `changed_at` | SKL records or revokes E1; PLT tells the author | Contract of INT-44. A private community is not named in the evidence |
| COM-V03 | `community.content.changed` | A thread, reply, library item or community is published, edited, moved, hidden or deleted | `subject_type`, `subject_id`, `community_id`, `state`, `access` public or members, `changed_at` | PLT updates the index; TRS checks new and edited content | Added to the register: search and safety checks need it. No text |
| COM-V04 | `community.community.deletion_scheduled` | COM-P41 | `community_id`, `delete_after`, `is_paid` | PAY ends renewals at once and refunds unused paid time, and the community is not deleted until those refunds are issued; PLT tells every member the date and how to export | Sent once; no names or text |

## EVT — Events and competitions

An organizer acts through the context named in `X-Acting-Context`. The permission is checked for the event's organization, or for the person who hosts it. "Event role" means an accepted entry in the event's `staff_roles`.

| ID | Method and route | Purpose | Access | Request | Success response | Particular errors | Rate / IK / audit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EVT-P01 | GET `/v1/public/events` | Find events | PUB | `q`, `kind`, `format`, `skill_id`, `country`, `city`, `lang`, `free`, `after`, `before`; sort `starts_at`, `-published_at` | 200 list | — | RL-SEARCH |
| EVT-P02 | POST `/v1/events` | Create a draft | `events.event.manage` | Attributes of EVT-E01; `copy_of`? | 201 event | 422 EVT-B01 | RL-WRITE / IK |
| EVT-P62 | DELETE `/v1/events/{eventId}` | Delete a draft | `events.event.manage` | — | 204 | 409 when ever published | RL-WRITE |
| EVT-P63 | POST `/v1/me/registrations/{id}/contest` | Contest removal from a paid event | USR OWN | `text` 20 to 500 | 200 registration | 409 already contested; 422 after 14 days (config) | RL-WRITE / IK |
| EVT-P64 | POST `/v1/event-registrations/{registrationId}/contest/decide` | Decide a contest | `events.registration.manage`, not the person who removed | `outcome` uphold or reinstate, `reason` 20 to 500 | 200; `reinstate` makes a new registration: `held` for 24 hours (paid) or `confirmed` | 403 GEN-B24; 409 no free seat | RL-WRITE / IK / `events.registration.contest_decided` |
| EVT-P65 | POST `/v1/events/{eventId}/announcements`; `GET` of the same route lists them for organizers and recipients | Announce to registered people | `events.registration.manage`; GET: also the recipient | `states` of registration, `text` 20 to 1,000, `no_marketing` true | 201 with recipient count | 429 over 3 a day (config); 422 `no_marketing` missing | RL-OUT / IK / `events.event.announced` |
| EVT-P66 | PUT `/v1/events/{eventId}/sponsors` | List or remove sponsors (also returned by EVT-P03) | `events.event.manage` | `org_ids` | 200 sponsors | 409 organization not verified | RL-WRITE / `events.event.sponsors_changed` |
| EVT-P67 | PUT `/v1/me/registrations/{id}/sponsor-consents/{sponsorId}` | Share contact with one sponsor, or stop | USR OWN, 18 or older | `share` bool, `text_version` | 200 choice | 403 under 18; 404 sponsor not listed | RL-WRITE / IK |
| EVT-P68 | POST `/v1/events/{eventId}/sponsors/{sponsorId}/contacts/export` | Sponsor gets consented contacts | ORG(sponsor):`events.registration.export` +SU | `purpose` | 202 operation; only live consents of adults, only the consented fields | 404 not this sponsor | RL-HEAVY / IK / `events.registration.export` |
| EVT-P03 | GET `/v1/public/events/{eventId}` | Event page | PUB when public, else in audience | — | 200 event, sessions, tickets, own registration | 410 after retention | RL-READ |
| EVT-P04 | PATCH `/v1/events/{eventId}` | Edit | `events.event.manage` | Attributes of EVT-E01 | 200 with `notifies` count | 409 fixed attribute | RL-WRITE / v |
| EVT-P05 | POST `/v1/events/{eventId}/publish` | Publish | `events.event.publish` | — | 200 event | 422 EVT-B03 with missing facts | RL-WRITE / IK / `events.event.publish` |
| EVT-P06 | POST `/v1/events/{eventId}/cancel` | Cancel and refund | `events.event.cancel`, +SU with sold tickets | `reason` 20 to 500, `reason_class` | 202 operation with refund count | 409 `state_conflict` | RL-WRITE / IK / `events.event.cancel` |
| EVT-P07 | POST `/v1/events/{eventId}/reschedule` | Postpone or set new dates | `events.event.publish` | `sessions` with new times, or `undecided` | 200 event, `refund_until` (empty while there is no date: the right stays open) | 409 `state_conflict` | RL-WRITE / IK |
| EVT-P08 | POST `/v1/events/{eventId}/sessions` | Add a session | `events.event.manage` | Attributes of EVT-E02 | 201 session | 422 end before start | RL-WRITE |
| EVT-P09 | PATCH `/v1/event-sessions/{sessionId}` | Change or remove a session | `events.event.manage` | Attributes; `removed` bool | 200 session, `notifies` | — | RL-WRITE / v |
| EVT-P10 | POST `/v1/events/{eventId}/ticket-types` | Add a ticket type | `events.ticket.manage` | Attributes of EVT-E03; `price` money | 201 ticket type | 409 no seller account | RL-WRITE / `events.ticket.manage` |
| EVT-P11 | PATCH `/v1/ticket-types/{ticketTypeId}` | Change a ticket type | `events.ticket.manage` | Attributes | 200 ticket type | 409 quota below `taken` | RL-WRITE / v / `events.ticket.manage` |
| EVT-P12 | POST `/v1/events/{eventId}/registrations` | Register, hold or wait | `events.registration.create` | `ticket_type_id`, `answers`, `access_needs`?, `coupon`?, `accept_waitlist` bool | 201 registration; paid: `held_until`, `checkout_url` | 409 `duplicate`; 409 full and no waiting accepted | RL-WRITE / IK |
| EVT-P13 | GET `/v1/me/registrations` | My events | USR OWN | `state`, `when` upcoming or past; sort `starts_at` | 200 list with ticket code for confirmed | — | RL-READ |
| EVT-P14 | POST `/v1/me/registrations/{id}/cancel` | Cancel | USR OWN | `confirm_refund` money as shown | 200 registration and refund state | 409 started; 422 amount changed | RL-WRITE / IK |
| EVT-P15 | POST `/v1/me/registrations/{id}/accept-offer` | Take a waiting-list offer | USR OWN | — | 200 confirmed or held | 409 offer ended | RL-WRITE / IK |
| EVT-P61 | POST `/v1/me/registrations/{id}/extend-hold` | Hold the seat 15 minutes longer, once | USR OWN | — | 200 `held_until` | 409 hold ended or already extended | RL-WRITE |
| EVT-P16 | GET `/v1/events/{eventId}/registrations` | Registrations | `events.registration.read` | `state`, `ticket_type_id`, `q`; sort `name`, `created_at` | 200 list; access needs for named staff only | — | RL-READ |
| EVT-P17 | POST `/v1/event-sessions/{sessionId}/check-ins` | Check in online | `events.attendance.record` by event role | `ticket_code`, or `registration_id` with `manual_reason` | 201 attendance; 200 already checked in | 422 wrong event or cancelled | 120 a minute |
| EVT-P18 | GET `/v1/event-sessions/{sessionId}/check-in-pack` | Offline list | `events.attendance.record` | `device_ref` | 200 encrypted pack, server time, `expires_at` | — | RL-HEAVY / `events.checkin.pack_issued` |
| EVT-P19 | POST `/v1/event-sessions/{sessionId}/check-ins/sync` | Upload scans | `events.attendance.record` | `device_ref`, `scans` up to 500: `registration_id`, `scanned_at` | 200 result for each scan: recorded, duplicate, needs_review | 422 after 7 days | RL-HEAVY / IK |
| EVT-P20 | POST `/v1/events/{eventId}/attendance/close` | Correct and close | `events.registration.manage` | `corrections` with reason | 200 totals | 409 scans waiting for review | RL-WRITE / IK / `events.attendance.record` |
| EVT-P21 | GET `/v1/me/attendance` | My record; dispute it | USR OWN | `event_id`; sort `-recorded_at` | 200 list | — | RL-READ |
| EVT-P22 | POST `/v1/event-sessions/{sessionId}/join` | Enter the room | Confirmed registration or event role | `recording_seen` true | 200 room token, state | 409 not open yet with time | RL-WRITE |
| EVT-P23 | POST `/v1/event-sessions/{sessionId}/questions` | Ask, or mark a question useful | In the session | `text`, `anonymous`; or `useful_for` question ID | 201 question | 409 questions closed | RL-WRITE |
| EVT-P24 | PATCH `/v1/session-questions/{questionId}` | Answer or dismiss | `events.session.host` by event role | `state`, `answer` | 200 question | — | RL-WRITE |
| EVT-P25 | POST `/v1/events/{eventId}/teams`; `GET` lists teams that filled `looking_for` and returns the caller's own team, entry and versions | Create a team | `events.registration.create`, registered | `name`, `looking_for`? | 201 team and join code | 409 already in a team | RL-WRITE / IK |
| EVT-P26 | POST `/v1/event-teams/{teamId}/members` | Join by code or invitation | Registered | `join_code` | 200 team | 409 full, fixed or already in a team | RL-WRITE / IK |
| EVT-P27 | DELETE `/v1/event-teams/{teamId}/members/{registrationId}` | Leave or remove | Member for self, lead for others | — | 204 | 409 after the deadline | RL-WRITE |
| EVT-P28 | PUT `/v1/event-teams/{teamId}/entry` | Save the draft entry | Team member | A version of EVT-E07 `versions`; a member sends `confirm_part` true for their own part | 200 entry, missing parts | 409 after the deadline, except `confirm_part` within 48 hours (config) | RL-WRITE / v |
| EVT-P29 | POST `/v1/event-teams/{teamId}/entry/submit` | Submit or reopen | Team member | `action` submit or reopen | 200 entry with `received_at` | 409 after the deadline; 422 missing parts | RL-WRITE / IK |
| EVT-P30 | GET `/v1/me/judgements` | My entries to judge | `events.entry.judge` OWN | `event_id`, `state` | 200 blind entries and rubric | — | RL-READ |
| EVT-P31 | POST `/v1/judgements/{judgementId}/conflict` | Declare none, or a conflict | As EVT-P30 | `conflict` none or declared, `conflict_kind`? | 200 judgement; declared: recused | 409 locked | RL-WRITE |
| EVT-P32 | PUT `/v1/judgements/{judgementId}` | Save or lock scores | As EVT-P30 | `scores`, `lock` bool | 200 judgement; others' scores after lock | 409 conflict undeclared or locked; 422 comment missing | RL-WRITE / v / `events.entry.judge` |
| EVT-P33 | POST `/v1/events/{eventId}/judging/assignments` | Assign judges | `events.event.manage` | `auto` with `per_entry`, or pairs | 200 assignments, proposed conflicts, gaps | 422 fewer judges than published | RL-HEAVY / IK |
| EVT-P34 | POST `/v1/events/{eventId}/results/compute`; `GET /v1/events/{eventId}/results/desk` returns judge assignments, gaps, open integrity reviews and appeals | Compute ranks | `events.result.publish` | — | 200 preview with blockers | — | RL-HEAVY |
| EVT-P35 | POST `/v1/events/{eventId}/results/publish` | Publish provisional or final | `events.result.publish`; 2P with prize or credential | `stage`, `accepted_exceptions` | 200 result version | 409 open reviews, missing judgements, running evaluations | RL-WRITE / IK / `events.result.publish` |
| EVT-P36 | GET `/v1/public/events/{eventId}/results` | Results | PUB for chosen names; USR sees own row | `version`? | 200 rows, method, version, reason of change | — | RL-READ |
| EVT-P37 | POST `/v1/competition-entries/{entryId}/appeals` | Appeal or answer a review | Entry member | `text` 50 to 2,000, `file_ids`? | 201 appeal | 422 after 48 hours | RL-WRITE / IK |
| EVT-P38 | POST `/v1/events/{eventId}/contest/enter` | Start the attempt | Registered | `rules_accepted` true | 200 entry, `attempt_id`, `ends_at` | 409 not open or ended | RL-WRITE / IK |
| EVT-P39 | GET `/v1/events/{eventId}/standings` | Live board | As event | `around_me` bool; limit 100 | 200 rows, `frozen`, `evaluations_running` | — | RL-READ |
| EVT-P40 | POST `/v1/events/{eventId}/contest/rejudge` | Judge again after a task error | `events.result.change` | `question_version_id`, `action` rejudge or remove_task, `reason` | 202 operation, attempts affected | — | RL-HEAVY / IK / `events.result.change` |
| EVT-P41 | GET `/v1/leaderboards/{leaderboardId}` | Read a board | PUB | — | 200 rows, method, period, participants; own rank for USR | 404 while under 10 rows | RL-READ |
| EVT-P42 | PUT `/v1/leaderboards/{leaderboardId}/participation` | Choose how to appear | `events.leaderboard.join` | `display`, `alias`? | 200 own row | 403 name or alias under 18; 422 alias refused | RL-WRITE |
| EVT-P43 | POST `/v1/events/{eventId}/booths`; `GET` of the same route lists open booths with jobs and expected wait | Invite or create a booth | `events.event.manage`, or ORG:`events.booth.manage` for own; GET: registered attendees of the fair | Attributes of EVT-E10 | 201 booth | 409 organization not verified | RL-WRITE / IK |
| EVT-P44 | PATCH `/v1/fair-booths/{boothId}` | Edit, open, pause, close | ORG:`events.booth.manage` | Attributes; `state` | 200 booth | — | RL-WRITE / v |
| EVT-P45 | POST `/v1/fair-booths/{boothId}/queue`; `GET` for booth staff returns the queue count, the current visitor and visitors who agreed to contact | Join the queue or take a slot | Registered, 18 or older; GET: ORG:`events.booth.manage`, booth staff | `share_profile` true, `share_resume_version_id`?, `share_contact`, `slot_at`? | 201 place and expected wait | 422 EVT-B26 | RL-WRITE / IK |
| EVT-P46 | GET `/v1/me/fair-queue` | My places | USR OWN | `event_id` | 200 places, call, meeting link | — | RL-READ |
| EVT-P47 | PATCH `/v1/me/fair-queue/{queueEntryId}` | Accept a call, leave, change sharing | USR OWN | `action` accept, more_time (once) or leave; sharing attributes | 200 place | 409 call ended | RL-WRITE |
| EVT-P48 | POST `/v1/fair-booths/{boothId}/call-next` | Call the next visitor | ORG:`events.booth.manage`, booth staff | — | 200 visitor with shared data; 204 empty queue | 409 own meeting still open | RL-WRITE / IK |
| EVT-P49 | POST `/v1/fair-queue-entries/{id}/complete` | End the meeting | Staff who called | `next_step`, `note`? | 200 place | 409 `state_conflict` | RL-WRITE |
| EVT-P50 | GET `/v1/events` | Organizer's events | `events.event.manage` or event role | `state`, `kind`, `role`; sort `-starts_at` | 200 list | — | RL-READ |
| EVT-P51 | POST `/v1/competition-entries/{entryId}/decision` | Clear or disqualify after review | `events.result.publish`, a person without conflict | `outcome` clear or disqualify, `reason` | 200 entry | 409 participant's answer time still runs | RL-WRITE / IK / `events.entry.decide` |
| EVT-P52 | PUT `/v1/events/{eventId}/staff-roles` | Invite staff; accept a role | `events.event.manage`; the invited person accepts | `roles`, or `accept` bool | 200 roles | 422 judge who competes | RL-WRITE |
| EVT-P53 | POST `/v1/events/{eventId}/results/corrections` | Correct final results | `events.result.change`, 2P | `changes`, `reason` 20 to 1,000 | 201 new result version | 409 second person is the same | RL-WRITE / IK / `events.result.change` |
| EVT-P54 | POST `/v1/events/{eventId}/registrations/export` | Export the list | ORG:`events.registration.export` +SU | `fields`, `purpose` | 202 operation | — | RL-HEAVY / `events.registration.export` |
| EVT-P55 | PUT `/v1/events/{eventId}/leaderboard` | Set up the board | `events.event.manage` | `scope`, `series_name`?, `method_text`, `period_from`, `period_to`, `size` | 200 board | — | RL-WRITE |
| EVT-P56 | GET `/v1/event-sessions/{sessionId}/questions` | Questions in the room | In the session | `state`; sort `-useful_count`, `created_at` | 200 list; hosts see names | — | RL-READ |
| EVT-P57 | POST `/v1/entry-appeals/{appealId}/decide` | Decide an appeal | `events.result.publish`, not the first decider | `outcome` uphold or refuse, `reason` | 200 appeal | 403 GEN-B24 | RL-WRITE / `events.entry.decide` |
| EVT-P58 | POST `/v1/me/attendance/{attendanceId}/dispute` | Dispute a missing or wrong record | USR OWN | `text` 20 to 500; `session_id` when no record exists | 200 attendance in state `disputed` | 422 after 14 days | RL-WRITE / IK |
| EVT-P59 | DELETE `/v1/event-attendance/{attendanceId}` | Undo a wrong scan | `events.attendance.record` by event role | `reason` 5 to 200 | 204 | 409 attendance closed | RL-WRITE / `events.attendance.record` |
| EVT-P60 | PATCH `/v1/event-registrations/{registrationId}` | Approve, decline or cancel for a person | `events.registration.manage` | `state` approved, declined or cancelled; `approved` gives `confirmed` for a free ticket and `held` for a paid one; `reason` for the last two (cancelling a paid registration refunds it in full and can be contested, EVT-P63); without an answer by `answer_by` the system declines with "no answer" | 200 registration, refund state, `held_until` 24 hours for a paid approval | 409 no free seat, or `answer_by` passed | RL-WRITE / v |

### Examples

EVT-P12, paid ticket:

```json
{ "ticket_type_id": "0192f0d0-0000-7000-8000-000000000001", "answers": [{ "question_id": "q1", "value": "Backend" }], "accept_waitlist": true }
```

```json
{ "id": "0192f0d1-0000-7000-8000-000000000002", "state": "held", "held_until": "2027-09-07T06:15:00Z",
  "price": { "amount_minor": 49900, "currency": "INR" }, "refund_rule": "until_7_days",
  "order_id": "0192f0d2-0000-7000-8000-000000000003", "checkout_url": "/checkout/0192f0d2-0000-7000-8000-000000000003" }
```

EVT-P19:

```json
{ "device_ref": "door-2", "scans": [
  { "registration_id": "0192f0d3-0000-7000-8000-000000000004", "scanned_at": "2027-09-07T03:42:10Z" },
  { "registration_id": "0192f0d4-0000-7000-8000-000000000005", "scanned_at": "2027-09-07T03:42:31Z" }] }
```

```json
{ "results": [
  { "registration_id": "0192f0d3-0000-7000-8000-000000000004", "result": "recorded" },
  { "registration_id": "0192f0d4-0000-7000-8000-000000000005", "result": "duplicate", "first_scan_at": "2027-09-07T03:40:02Z" }] }
```

EVT-P35, blocked: status 409.

```json
{ "type": "https://docs.talentsphere.example/problems/state", "title": "Results cannot be published yet", "status": 409, "code": "state_conflict",
  "request_id": "0192f0d5-0000-7000-8000-000000000006",
  "params": { "open_reviews_in_prize_places": 1, "entries_without_enough_judgements": 0, "evaluations_running": 0 } }
```

EVT-P48:

```json
{ "queue_entry_id": "0192f0d6-0000-7000-8000-000000000007", "state": "called", "join_until": "2027-09-07T07:03:00Z",
  "visitor": { "name": "Imran Shaikh", "profile": "/people/imran-shaikh", "resume_version_id": null, "may_contact": false } }
```

### Events

| ID | Event | Trigger | `data` fields | Consumer processing | Particular ordering, retry or permission rule |
| --- | --- | --- | --- | --- | --- |
| EVT-V01 | `events.event.published` | EVT-P05 | `event_id`, `org_id`?, `community_id`?, `kind`, `audience`, `skill_ids`, `starts_at`, `tz` | PLT indexes; SOC may show it to followers of the organization or topic; COM lists it | Not sent to SOC when the audience is not public or members |
| EVT-V02 | `events.registration.confirmed` | Registration becomes confirmed | `registration_id`, `event_id`, `account_id`, `ticket_type_id`, `order_id`?, `confirmed_at` | PLT adds calendar entry and reminders; PAY links the order to the delivery date | Contract of INT-30 |
| EVT-V03 | `events.attendance.recorded` | Attendance closed, or 7 days after the end | `event_id`, `registration_id`, `account_id`, `presence`, `share_attended`, `skill_ids`, `recorded_at` | SKL records E1 from 70%; CRD issues a certificate if a template exists | One event for each person, with the total over all sessions. Contract of INT-33 |
| EVT-V04 | `events.result.published` | Final results or a correction | `event_id`, `result_version`, `results` [`entry_id`, `account_ids`, `rank`?, `award`?, `skill_claims`], `published_at`; `skill_claims` only for members who confirmed their part | SKL and CRD record or replace; SOC offers a private draft; PRJ links the project | At most 500 results in one event, then parts. A higher `result_version` replaces. Not sent for provisional results |
| EVT-V05 | `events.event.cancelled` | EVT-P06 or a TRS decision | `event_id`, `org_id`?, `reason_class` organizer, platform_policy or provider_failure, `cancelled_at` | PAY refunds in full; PLT tells people and removes calendar entries | Sent once |
| EVT-V06 | `events.event.changed` | Time, place, format, price, state or public text changes after publishing | `event_id`, `state`, `changed` list of attribute names, `starts_at`, `tz`, `refund_until`?, `changed_at` | PLT moves calendar entries, notifies, updates the index; COM updates its list | Added to the register: calendars and search need it. Newest `changed_at` wins |
