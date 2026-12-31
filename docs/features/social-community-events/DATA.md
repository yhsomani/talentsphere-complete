# Data: network, messaging, communities and events

Entities of SOC, MSG, COM and EVT. Shared attributes, type names, privacy, retention and deletion codes are in the [data dictionary](../../02-architecture/DATA_DICTIONARY.md). Behaviour is in the [feature specification](SPEC.md). `ref(IDN-E01)` always means the account of a person.

## SOC — Professional network

```mermaid
erDiagram
  CONNECTION }o--|| ACCOUNT : "asked by"
  CONNECTION }o--|| ACCOUNT : "asked of"
  FOLLOW }o--|| ACCOUNT : by
  BLOCK }o--|| ACCOUNT : by
  NETWORK_SETTING ||--|| ACCOUNT : "belongs to"
  ACCOUNT ||--o{ POST : writes
  POST ||--o{ POST_REVISION : keeps
  POST ||--o{ COMMENT : receives
  POST ||--o{ REACTION : receives
  COMMENT ||--o{ REACTION : receives
  POST ||--o| POLL : has
  POST }o--o{ TOPIC : about
  POST |o--o{ POST : "is quoted or reposted by"
  ARTICLE ||--o{ POST_REVISION : keeps
  NEWSLETTER ||--o{ ARTICLE : "sends as issue"
  NEWSLETTER ||--o{ NEWSLETTER_SUBSCRIPTION : has
  INTRODUCTION_REQUEST }o--|| ACCOUNT : "asked by"
```

### SOC-E01 Connection

A mutual relation between two people, from request to end.

| Attribute | Type | Rule |
| --- | --- | --- |
| `requester_id` | ref(IDN-E01) | Who asked |
| `recipient_id` | ref(IDN-E01) | Not equal to `requester_id` |
| `pair_key` | text(80) | Both IDs in sorted order |
| `state` | enum(pending,accepted,declined,withdrawn,expired,ended) | Default `pending` |
| `note?` | text(300) | No links |
| `expires_at` | timestamptz | Creation plus 90 days (config) |
| `decided_at?` | timestamptz | Set when `state` leaves `pending` |
| `ended_reason?` | enum(removed,blocked,erased) | Never shown to the other person |

| Aspect | Value |
| --- | --- |
| Unique | `pair_key` where `state` is `pending` or `accepted` |
| Relationships | Two accounts |
| Indexes | `(recipient_id, state, created_at)`, `(requester_id, state, created_at)`, `expires_at` where pending |
| Life cycle | pending → accepted, declined, withdrawn, expired, ended; accepted → ended |
| Privacy class | P2; `declined` and `ended_reason` P3 |
| Retention | RT-ACC; ended records 24 months, to apply waiting times |
| On erasure | DEL-ERASE |
| Audit | None |

### SOC-E02 Follow

A one-way subscription to a person, organization or topic.

| Attribute | Type | Rule |
| --- | --- | --- |
| `follower_id` | ref(IDN-E01) | |
| `target_type` | enum(account,organization,topic) | |
| `target_id` | uuid | Checked with the owner of the type |

| Aspect | Value |
| --- | --- |
| Unique | `(follower_id, target_type, target_id)` |
| Relationships | Account; target |
| Indexes | `(target_type, target_id)` |
| Life cycle | Exists or not |
| Privacy class | P2; the follower list of a person is shown to that person only |
| Retention | RT-ACC |
| On erasure | DEL-ERASE |
| Audit | None |

### SOC-E03 Block

A block or a mute. Both are private to the person who made them.

| Attribute | Type | Rule |
| --- | --- | --- |
| `owner_id` | ref(IDN-E01) | |
| `kind` | enum(block,mute) | |
| `target_type` | enum(account,organization,topic) | `topic` only with `mute` |
| `target_id` | uuid | |
| `source` | enum(profile,post,message,community,event,settings,report) | Where it was made |

| Aspect | Value |
| --- | --- |
| Unique | `(owner_id, kind, target_type, target_id)` |
| Relationships | Account; target |
| Indexes | `(target_type, target_id, kind)` for the reverse check |
| Life cycle | Exists or not |
| Privacy class | P3 |
| Retention | RT-ACC |
| On erasure | DEL-ERASE for the owner's rows; a row about an erased person is removed |
| Audit | None |

### SOC-E04 Post

A short update by a person or organization.

| Attribute | Type | Rule |
| --- | --- | --- |
| `author_type` | enum(account,organization) | |
| `author_id` | uuid | Person or organization shown as author |
| `acting_account_id` | ref(IDN-E01) | Who pressed "Post"; P3 for organization posts |
| `approved_by?` | ref(IDN-E01) | Not the acting person |
| `kind` | enum(text,image,video,document,link,poll,achievement,article_notice,repost,quote) | |
| `body?` | richtext(3000) | Required for `text` and `quote` |
| `original_post_id?` | fk(SOC-E04) | Required for `repost` and `quote` |
| `files` | child table | `file_id` ref(PLT-E07), order, `alt_text`? text(500), `decorative` bool, `ai_declared` enum(none,made,changed), `ai_label_source` enum(author,platform,staff), `download_allowed` bool default false |
| `link_url?` | text(2048) | |
| `proof_type?`, `proof_id?` | enum(credential,event_result,project,skill_evidence), uuid | Required for `achievement` |
| `show_score` | bool | Default false |
| `audience` | enum(public,members,connections,organization) | Only narrowed after publishing |
| `comment_setting` | enum(audience,connections,nobody) | Default `audience` |
| `mentions` | child table | Target type and ID, `removed_at`? |
| `state` | enum(draft,held,scheduled,published,withdrawn,restricted,deleted) | Default `draft` |
| `publish_at?`, `publish_tz?` | timestamptz, tz | For `scheduled` |
| `published_at?` | timestamptz | |
| `revision_no` | int | Default 1 |
| `lang?` | lang | Detected, correctable |
| `return_comment`? | text(500) | Why the post was returned; seen by the editor |

| Aspect | Value |
| --- | --- |
| Unique | One plain repost per author and original |
| Relationships | Topics (many to many, at most 5), revisions, comments, reactions, poll |
| Indexes | `(author_type, author_id, state, published_at)`, `(proof_type, proof_id)`, `original_post_id`, `publish_at` where scheduled |
| Life cycle | As the post diagram in the feature file |
| Privacy class | P0 for `public`, else P2 |
| Retention | Until deleted; then 30 days |
| On erasure | DEL-ERASE for a person; DEL-OWNER for an organization, with `acting_account_id` cleared after RT-AUD |
| Audit | `social.org_update.publish`, `social.org_update.remove` |

### SOC-E05 PostRevision

Earlier text of a post, comment or article.

| Attribute | Type | Rule |
| --- | --- | --- |
| `subject_type` | enum(post,comment,article) | |
| `subject_id` | uuid | |
| `revision_no` | int | From 1 |
| `body` | richtext(100000) | |
| `editor_id` | ref(IDN-E01) | |
| `correction_note?` | text(500) | Articles |

| Aspect | Value |
| --- | --- |
| Unique | `(subject_type, subject_id, revision_no)` |
| Relationships | Belongs to its subject |
| Indexes | The unique key |
| Life cycle | Never changed |
| Privacy class | As the subject |
| Retention | As the subject |
| On erasure | DEL-ERASE with the subject |
| Audit | None |

### SOC-E06 Comment

| Attribute | Type | Rule |
| --- | --- | --- |
| `subject_type` | enum(post,article) | |
| `subject_id` | uuid | |
| `parent_id?` | fk(SOC-E06) | Parent must have no parent |
| `author_type`, `author_id`, `acting_account_id` | as SOC-E04 | |
| `body` | richtext(1250) | |
| `image_file_id?` | ref(PLT-E07) | With alternative text and AI declaration |
| `answers_revision_no` | int | Revision of the subject at writing |
| `state` | enum(published,hidden_by_author,restricted,deleted) | |

| Aspect | Value |
| --- | --- |
| Unique | — |
| Relationships | Post or article; replies |
| Indexes | `(subject_type, subject_id, parent_id, created_at)`, `author_id` |
| Life cycle | published ↔ hidden_by_author; published ↔ restricted; any → deleted |
| Privacy class | As the subject |
| Retention | As the subject; deleted text 30 days |
| On erasure | DEL-ERASE of text; the row stays as a placeholder when it has replies |
| Audit | None |

### SOC-E07 Reaction

| Attribute | Type | Rule |
| --- | --- | --- |
| `subject_type` | enum(post,comment,article) | |
| `subject_id` | uuid | |
| `account_id` | ref(IDN-E01) | |
| `kind` | enum(useful,congratulations,support,interesting) | |

| Aspect | Value |
| --- | --- |
| Unique | `(subject_type, subject_id, account_id)` |
| Relationships | Subject, account |
| Indexes | `account_id`; counts are kept per subject and kind |
| Life cycle | Exists or not |
| Privacy class | P2 |
| Retention | As the subject |
| On erasure | DEL-ERASE, count reduced |
| Audit | None |

### SOC-E08 Poll

| Attribute | Type | Rule |
| --- | --- | --- |
| `post_id` | fk(SOC-E04) | |
| `question` | text(140) | |
| `options` | child table | 2 to 6 rows: order, `label` text(60), `votes` int |
| `closes_at` | timestamptz | 1 to 14 days after publishing |
| `votes` | child table | `account_id`, `option_id`, P3; removed 30 days after closing, only counts stay |
| `total_votes` | int | Default 0 |

| Aspect | Value |
| --- | --- |
| Unique | `post_id`; `(poll, account_id)` in votes |
| Relationships | One post |
| Indexes | `closes_at` |
| Life cycle | open → closed at `closes_at` |
| Privacy class | P2; votes P3 |
| Retention | As the post |
| On erasure | DEL-ANON: the vote row is removed, the count stays |
| Audit | None |

### SOC-E09 Article

Long-form writing, also used as a newsletter issue.

| Attribute | Type | Rule |
| --- | --- | --- |
| `author_type`, `author_id`, `acting_account_id` | as SOC-E04 | |
| `title` | text(150) | 10 or more |
| `slug` | text(160) | For reading only; the ID decides |
| `body` | richtext(100000) | 300 or more to publish |
| `cover_file_id?` | ref(PLT-E07) | With alternative text |
| `sources` | child table | At most 50: `title` text(300), `url`? text(2048), `citation`? text(500) |
| `ai_help` | enum(none,edited,drafted) | Required to publish |
| `paid_interest?` | text(300) | Shown as a statement |
| `audience` | enum(public,members) | |
| `state` | as SOC-E04 | |
| `publish_at?`, `publish_tz?`, `published_at?` | as SOC-E04 | |
| `revision_no` | int | |
| `series_name?`, `series_position?` | text(80), int | Unique position in a series of one author |
| `newsletter_id?` | fk(SOC-E10) | |
| `issue_state?` | enum(queued,sending,sent,stopped) | Only with `newsletter_id` |
| `issue_sent_at?` | timestamptz | |
| `delivery_counts`? | json | `queued`, `sent`, `bounced`; only with `newsletter_id` |

| Aspect | Value |
| --- | --- |
| Unique | `(author_id, series_name, series_position)`; an article is an issue once |
| Relationships | Topics, revisions, comments, reactions, newsletter |
| Indexes | `(author_id, state, published_at)`, `newsletter_id` |
| Life cycle | As post; issue: queued → sending → sent or stopped |
| Privacy class | P0 when public, else P2 |
| Retention | Until deleted, then 30 days; untouched drafts 12 months |
| On erasure | DEL-ERASE; organization: DEL-OWNER |
| Audit | `social.newsletter.send` |

### SOC-E10 Newsletter

| Attribute | Type | Rule |
| --- | --- | --- |
| `owner_type`, `owner_id` | enum(account,organization), uuid | |
| `name` | text(80) | 3 or more |
| `slug` | text(90) | Unique |
| `description` | text(500) | |
| `lang` | lang | |
| `rhythm` | enum(weekly,every_two_weeks,monthly,irregular) | Shown to subscribers |
| `state` | enum(active,paused,closed) | |
| `last_issue_at?` | timestamptz | Enforces the daily limit |

| Aspect | Value |
| --- | --- |
| Unique | `(owner_type, owner_id, lower(name))`, `slug` |
| Relationships | Issues, subscriptions |
| Indexes | `(owner_type, owner_id)` |
| Life cycle | active ↔ paused; active, paused → closed |
| Privacy class | P0 |
| Retention | RT-ACC |
| On erasure | DEL-ERASE after subscribers are told; organization: DEL-OWNER |
| Audit | None |

### SOC-E11 NewsletterSubscription

| Attribute | Type | Rule |
| --- | --- | --- |
| `newsletter_id` | fk(SOC-E10) | |
| `account_id?` | ref(IDN-E01) | |
| `email?` | text(254) | Encrypted, P3; empty for delivery inside the platform |
| `email_hash?` | text(64) | Keyed hash for uniqueness |
| `channel` | enum(platform,email) | |
| `state` | enum(pending,active,lapsed,unsubscribed,suppressed) | `pending` only for `email` |
| `confirm_token_hash?` | text(64) | Single use, 7 days |
| `unsubscribe_token_hash?` | text(64) | Lives as long as the row |
| `consent_text_version` | text(20) | Wording shown |
| `confirmed_at?`, `ended_at?` | timestamptz | |

| Aspect | Value |
| --- | --- |
| Unique | `(newsletter_id, channel, email_hash)`, `(newsletter_id, channel, account_id)` |
| Relationships | Newsletter |
| Indexes | `(newsletter_id, state)`, token hashes |
| Life cycle | pending → active, lapsed; active → unsubscribed, suppressed; unsubscribed → pending by a new request |
| Privacy class | P3 |
| Retention | Lapsed: address removed at once. Ended: address removed after 30 days, consent proof with hash kept 24 months |
| On erasure | DEL-ERASE of the address; proof kept as DEL-KEEP without the address |
| Audit | None; the row is the proof |

### SOC-E12 Topic

| Attribute | Type | Rule |
| --- | --- | --- |
| `name` | text(80) | |
| `slug` | text(90) | |
| `skill_id?` | ref(SKL-E01) | |
| `synonyms` | text(80)[] | Hashtags that lead here |
| `state` | enum(proposed,active,merged,blocked) | |
| `merged_into_id?` | fk(SOC-E12) | |

| Aspect | Value |
| --- | --- |
| Unique | `slug`; each synonym leads to one topic |
| Relationships | Posts, articles, follows |
| Indexes | synonyms, `skill_id` |
| Life cycle | proposed → active, blocked; active → merged, blocked |
| Privacy class | P0 |
| Retention | Permanent |
| On erasure | Not personal |
| Audit | `social.topic.manage` |

### SOC-E13 IntroductionRequest

| Attribute | Type | Rule |
| --- | --- | --- |
| `asker_id`, `contact_id`, `target_id` | ref(IDN-E01) | Three different people |
| `purpose` | enum(job,advice,venture,collaboration,other) | |
| `message` | text(1000) | 50 or more |
| `contact_note?` | text(500) | Seen by the target |
| `state` | enum(asked,forwarded,accepted,declined,expired,cancelled) | The asker sees `declined` as "Waiting" until expiry |
| `expires_at` | timestamptz | 14 days after creation (config) |
| `conversation_id?` | ref(MSG-E01) | After acceptance |

| Aspect | Value |
| --- | --- |
| Unique | `(asker_id, target_id)` while asked or forwarded |
| Relationships | Three accounts |
| Indexes | `(contact_id, state)`, `(target_id, state)`, `(asker_id, created_at)` |
| Life cycle | asked → forwarded, declined, expired, cancelled; forwarded → accepted, declined, expired, cancelled |
| Privacy class | P3 |
| Retention | 90 days after the end |
| On erasure | DEL-ERASE |
| Audit | None |

### SOC-E14 NetworkSetting

One row for each person with their choices for feed, contact and mentions. Added to the register: these choices belong to no other SOC entity.

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | ref(IDN-E01) | |
| `feed_mode` | enum(relevant,latest) | Default `relevant` with personalization consent, else `latest` |
| `less_of` | child table | Author, organization or topic with date; at most 500 |
| `who_can_connect` | enum(anyone,shared,nobody) | Default `shared`: a shared contact or organization |
| `who_can_mention` | enum(anyone,connections,nobody) | Default `connections` |
| `connections_visible_to` | enum(connections,only_me) | Default `connections` |
| `accept_introductions` | bool | Default true for adults |
| `suggest_sharing` | bool | Default true |
| `last_audience` | enum as SOC-E04 | Suggested in the composer |

| Aspect | Value |
| --- | --- |
| Unique | `account_id` |
| Relationships | Account |
| Indexes | — |
| Life cycle | Created on first use |
| Privacy class | P2 |
| Retention | RT-ACC |
| On erasure | DEL-ERASE |
| Audit | None |

## MSG — Messaging

```mermaid
erDiagram
  CONVERSATION ||--|{ PARTICIPANT : has
  CONVERSATION ||--o{ MESSAGE : holds
  PARTICIPANT ||--o{ MESSAGE : sends
  MESSAGE |o--o{ MESSAGE : "is answered by"
  MESSAGE_REQUEST |o--o| CONVERSATION : opens
  CONTACT_RULE ||--|| ACCOUNT : "belongs to"
```

### MSG-E01 Conversation

| Attribute | Type | Rule |
| --- | --- | --- |
| `kind` | enum(direct,group,context,official) | |
| `pair_key?` | text(80) | For `direct` |
| `context_type?` | enum(application,booking,contract,course,event,event_team,community,venture) | For `context` |
| `context_id?` | uuid | Record in the owning domain |
| `title?` | text(120) | Group name or context title |
| `org_id?` | ref(ORG-E01) | Organization side of a context |
| `state` | enum(open,read_only,restricted,removed) | |
| `context_ended_at?`, `closes_at?` | timestamptz | `closes_at` by MSG-B10 |
| `last_message_at?` | timestamptz | |
| `has_minor` | bool | Raises report priority; P3 |

| Aspect | Value |
| --- | --- |
| Unique | `pair_key`; `(context_type, context_id)` |
| Relationships | Participants, messages |
| Indexes | `closes_at` where open; `(org_id, context_type)` |
| Life cycle | open ↔ read_only; open ↔ restricted; → removed |
| Privacy class | P3 |
| Retention | MSG-B11; application threads RT-HIRE |
| On erasure | DEL-ANON; context threads with an organization DEL-OWNER |
| Audit | None |

### MSG-E02 Participant

| Attribute | Type | Rule |
| --- | --- | --- |
| `conversation_id` | fk(MSG-E01) | |
| `account_id` | ref(IDN-E01) | |
| `acting_context_id?` | uuid | Context in which the person takes part |
| `role_label?` | text(80) | For example "Recruiter at Acme Labs" |
| `is_admin` | bool | Groups only |
| `state` | enum(invited,active,left,removed) | |
| `visible_from` | timestamptz | Start of thread for context, joining time for groups |
| `last_read_message_id?`, `last_delivered_message_id?` | uuid | Give Read and Delivered |
| `muted_until?`, `archived_at?`, `cleared_before?` | timestamptz | Own view only |
| `invited_by`?, `invited_at`? | ref(IDN-E01), timestamptz | Groups; shown with the invitation |

| Aspect | Value |
| --- | --- |
| Unique | `(conversation_id, account_id, acting_context_id)` |
| Relationships | Conversation |
| Indexes | `(account_id, state, archived_at)` |
| Life cycle | invited → active, left; active → left, removed; removed → active |
| Privacy class | P3 |
| Retention | As the conversation |
| On erasure | DEL-ANON |
| Audit | None |

### MSG-E03 Message

| Attribute | Type | Rule |
| --- | --- | --- |
| `conversation_id` | fk(MSG-E01) | |
| `sender_participant_id?` | fk(MSG-E02) | Empty for system notes |
| `seq` | bigint | Order inside the conversation, given by the server |
| `client_key` | text(64) | From `Idempotency-Key` |
| `kind` | enum(text,file,system) | |
| `body?` | text(5000) | Encrypted at rest |
| `system_code?`, `system_params?` | text(60), json | IDs, times and names only |
| `files` | child table | `file_id` ref(PLT-E07); at most 10 |
| `reply_to_id?` | fk(MSG-E03) | Same conversation |
| `links` | child table | `url`, `safety` enum(unknown,safe,suspicious,unsafe), `checked_at` |
| `warning_codes` | enum(payment,password,one_time_code,move_channel,unsafe_link)[] | |
| `state` | enum(held,sent,discarded,deleted) | |
| `edited_at?`, `deleted_at?` | timestamptz | |
| `prior_bodies` | child table | Earlier text with time, 30 days, read only by the report operation |
| `warning_disputed_by` | ref(IDN-E01)[] | People who said the warning on this message is wrong |

| Aspect | Value |
| --- | --- |
| Unique | `(conversation_id, seq)`, `(sender_participant_id, client_key)` |
| Relationships | Conversation, sender |
| Indexes | `(conversation_id, seq desc)`; a private text index for each participant's search |
| Life cycle | held → sent, discarded; sent → deleted |
| Privacy class | P3 |
| Retention | As the conversation; partitioned by month |
| On erasure | Direct and group: text erased, placeholder stays. Application, contract, booking: DEL-ANON until the class ends |
| Audit | None. Staff access to reported copies is logged by TRS |

### MSG-E04 MessageRequest

| Attribute | Type | Rule |
| --- | --- | --- |
| `sender_id`, `recipient_id` | ref(IDN-E01) | Both adults |
| `source` | enum(person,recruiter_outreach) | |
| `outreach_id?` | ref(REC-E12) | For recruiter outreach |
| `org_id?`, `job_id?` | ref(ORG-E01), ref(JOB-E01) | Shown to the recipient |
| `project_id?` | ref(PRJ-E01) | A project of the recipient that the sender can see; checked at send and at each read |
| `body` | text(500) | 20 or more |
| `state` | enum(pending,accepted,declined,expired,cancelled) | |
| `expires_at` | timestamptz | 30 days (config) |
| `conversation_id?` | fk(MSG-E01) | After acceptance |

| Aspect | Value |
| --- | --- |
| Unique | `(sender_id, recipient_id)` while pending |
| Relationships | Conversation |
| Indexes | `(recipient_id, state, created_at)`, `(sender_id, created_at)` |
| Life cycle | pending → accepted, declined, expired, cancelled |
| Privacy class | P3 |
| Retention | 90 days after the end |
| On erasure | DEL-ERASE |
| Audit | None |

### MSG-E05 ContactRule

| Attribute | Type | Rule |
| --- | --- | --- |
| `account_id` | ref(IDN-E01) | |
| `requests_from` | enum(anyone,shared,connections,nobody) | Default `shared` |
| `recruiter_outreach` | bool | Default false; may be true only with open-to-work |
| `show_read_state` | bool | Default true |
| `show_presence` | bool | Default false |
| `notification_previews` | bool | Default false |

| Aspect | Value |
| --- | --- |
| Unique | `account_id` |
| Relationships | Account |
| Indexes | — |
| Life cycle | Created with the account's first use; set to `nobody` and fixed for people under 18 |
| Privacy class | P2 |
| Retention | RT-ACC |
| On erasure | DEL-ERASE |
| Audit | None |

## COM — Communities

```mermaid
erDiagram
  COMMUNITY ||--o{ COMMUNITY_MEMBERSHIP : has
  COMMUNITY ||--|{ SPACE : contains
  SPACE ||--o{ THREAD : holds
  THREAD ||--o{ REPLY : receives
  REPLY |o--o{ REPLY : "is answered by"
  REPLY ||--o{ VOTE : gets
  THREAD ||--o{ VOTE : gets
  THREAD |o--o| REPLY : accepts
  COMMUNITY ||--o{ LIBRARY_ITEM : keeps
  COMMUNITY ||--o{ COMMUNITY_ACTION : logs
```

### COM-E01 Community

| Attribute | Type | Rule |
| --- | --- | --- |
| `org_id?` | ref(ORG-E01) | Owning organization |
| `name`, `slug` | text(80), text(60) | |
| `purpose` | text(500) | 30 or more |
| `type` | enum(public,private,unlisted,institution) | |
| `sub_kind` | enum(general,course,alumni) | Default `general` |
| `source_type?`, `source_id?` | enum(institution,course,programme), uuid | Where members come from |
| `public_since?` | timestamptz | Content before it stays with members |
| `rules` | child table | 1 to 15: order, `text` text(300) |
| `join_questions` | child table | At most 3: `text` text(200) |
| `topics` | ref(SOC-E12)[] | At most 5 |
| `cover_file_id?` | ref(PLT-E07) | |
| `state` | enum(draft,active,restricted,archived,deleted) | |
| `is_paid` | bool | Default false |
| `product_id?`, `refund_rule?` | ref(PAY-E01), text(500) | Required when paid |
| `free_space_ids` | uuid[] | Readable without payment |
| `paid_from?` | timestamptz | At least 30 days after notice |
| `invitation_links` | child table | `id`, `token_hash`, `max_uses`, `used_count`, `expires_at`, `created_by`, `revoked_at`? |
| `pending_owner_account_id`? | ref(IDN-E01) | Hand-over offered and not yet answered |
| `ownerless_since`? | timestamptz | Starts the offers and the 30 days of COM-B04 |
| `takeover_request`? | json | Ownerless archived community: `account_id`, `requested_at`, `decided_by`?, `decided_at`? (COM-B04) |
| `deletion_requested_at`?, `delete_after`? | timestamptz | Set by COM-P41; `delete_after` is at least 14 days (config) after the member notice |

| Aspect | Value |
| --- | --- |
| Unique | `slug` |
| Relationships | Memberships, spaces, library, actions |
| Indexes | `(state, type)`, `(source_type, source_id)`, `org_id` |
| Life cycle | As the community diagram |
| Privacy class | P0 when listed; `unlisted` P2 |
| Retention | Archived 12 months, then deleted |
| On erasure | Ownership rule COM-B04; organization: DEL-OWNER |
| Audit | `community.community.transfer`, `community.community.archive` |

### COM-E02 CommunityMembership

| Attribute | Type | Rule |
| --- | --- | --- |
| `community_id` | fk(COM-E01) | |
| `account_id` | ref(IDN-E01) | |
| `role` | enum(owner,moderator,expert,member) | Default `member` |
| `role_reason?` | text(300) | Required for `expert` |
| `state` | enum(requested,invited,active,suspended,declined,lapsed,left,removed,payment_ended) | |
| `source` | enum(joined,invitation,institution_record,course_record,payment) | |
| `join_answers?` | json | P3; removed 30 days after the decision |
| `suspended_until?`, `rejoin_after?` | timestamptz | `suspended_until` is kept when a suspended member leaves |
| `rejoin_barred` | bool | Default false |
| `entitlement_id?`, `paid_until?` | ref(PAY-E08), timestamptz | |
| `notify_level` | enum(all,mine,digest,none) | Default `mine` |
| `answers_as_evidence` | bool | Default false |
| `directory_fields` | enum(city,employer,role,mentoring,contact)[] | Default empty; alumni only |
| `programme_labels` | text(120)[] | From the institution |
| `rules_accepted_at?` | timestamptz | |

| Aspect | Value |
| --- | --- |
| Unique | `(community_id, account_id)` |
| Relationships | Community, account |
| Indexes | `(account_id, state)`, `(community_id, role, state)`, `suspended_until` |
| Life cycle | As the membership diagram |
| Privacy class | P2; actions and answers P3 |
| Retention | RT-ACC; `rejoin_barred` stays 24 months as a keyed hash |
| On erasure | DEL-ERASE |
| Audit | `community.member.role_changed` |

### COM-E03 Space

| Attribute | Type | Rule |
| --- | --- | --- |
| `community_id` | fk(COM-E01) | |
| `name`, `description?` | text(60), text(300) | |
| `kind` | enum(discussion,questions,announcements) | Fixed after the first thread |
| `who_can_write` | enum(members,experts,moderators) | `moderators` for announcements |
| `position` | int | |
| `state` | enum(open,archived) | |

| Aspect | Value |
| --- | --- |
| Unique | `(community_id, lower(name))` |
| Relationships | Community, threads |
| Indexes | `(community_id, position)` |
| Life cycle | open ↔ archived |
| Privacy class | As the community |
| Retention | As the community |
| On erasure | Not personal |
| Audit | None |

### COM-E04 Thread

| Attribute | Type | Rule |
| --- | --- | --- |
| `space_id` | fk(COM-E03) | |
| `author_id?` | ref(IDN-E01) | Empty after "Former member" |
| `kind` | enum(discussion,question,announcement) | From the space |
| `title` | text(150) | |
| `body` | richtext(20000) | |
| `skill_ids` | ref(SKL-E01)[] | At most 3; at least 1 for a question |
| `files` | child table | As SOC-E04 `files`; at most 10 |
| `state` | enum(open,locked,hidden,deleted) | |
| `answer_state?` | enum(unanswered,answered,accepted) | Questions |
| `accepted_reply_id?`, `accepted_by?`, `accepted_at?` | fk(COM-E05), ref(IDN-E01), timestamptz | |
| `accepted_by_role?` | enum(asker,expert,moderator) | |
| `evidence_state` | enum(none,waiting,sent,withdrawn) | Default `none` |
| `pinned` | bool | |
| `last_activity_at` | timestamptz | |
| `edited_at?` | timestamptz | |
| `followers` | child table | `account_id`, `following` bool; starting or replying sets true |

| Aspect | Value |
| --- | --- |
| Unique | — |
| Relationships | Space, replies, votes |
| Indexes | `(space_id, pinned, last_activity_at)`, `(space_id, answer_state)`, `(evidence_state, accepted_at)`, `author_id` |
| Life cycle | open ↔ locked; open, locked ↔ hidden; any → deleted |
| Privacy class | P0 in public communities after `public_since`, else P2 |
| Retention | As the community |
| On erasure | DEL-ANON, or text erased if the person chose that |
| Audit | None |

### COM-E05 Reply

| Attribute | Type | Rule |
| --- | --- | --- |
| `thread_id` | fk(COM-E04) | |
| `parent_id?` | fk(COM-E05) | One level |
| `author_id?` | ref(IDN-E01) | |
| `body` | richtext(20000) | |
| `sources` | child table | At most 20: title, address or citation |
| `ai_written` | bool | Declared; excludes evidence |
| `useful_count` | int | |
| `state` | enum(open,hidden,deleted) | |
| `edited_at?` | timestamptz | After acceptance it shows the mark |

| Aspect | Value |
| --- | --- |
| Unique | — |
| Relationships | Thread, votes |
| Indexes | `(thread_id, parent_id, created_at)`, `author_id` |
| Life cycle | open ↔ hidden; any → deleted |
| Privacy class | As the thread |
| Retention | As the thread |
| On erasure | As COM-E04 |
| Audit | None |

### COM-E06 Vote

| Attribute | Type | Rule |
| --- | --- | --- |
| `subject_type`, `subject_id` | enum(thread,reply), uuid | |
| `account_id` | ref(IDN-E01) | Not the author |
| `value` | enum(useful,needs_correction) | |
| `reason?` | text(500) | Required for `needs_correction`, 20 or more |

| Aspect | Value |
| --- | --- |
| Unique | `(subject_type, subject_id, account_id)` |
| Relationships | Thread or reply |
| Indexes | `account_id` |
| Life cycle | Exists or not |
| Privacy class | P2; `needs_correction` P3, shown to author and moderators without the voter's name |
| Retention | As the subject |
| On erasure | DEL-ERASE; the count stays |
| Audit | None |

### COM-E07 LibraryItem

| Attribute | Type | Rule |
| --- | --- | --- |
| `community_id` | fk(COM-E01) | |
| `kind` | enum(guide,link,file,answer) | |
| `title`, `summary` | text(150), text(500) | |
| `body?`, `url?`, `file_id?`, `reply_id?` | richtext(50000), text(2048), ref(PLT-E07), fk(COM-E05) | The one that fits `kind` |
| `collection` | text(60) | |
| `level` | enum(start,intermediate,advanced) | |
| `curator_id` | ref(IDN-E01) | |
| `proposed_by?` | ref(IDN-E01) | |
| `rights_confirmed` | bool | Must be true |
| `review_on` | date | Default 12 months ahead |
| `link_ok` | bool | From the weekly check |
| `state` | enum(proposed,published,outdated,declined,hidden,deleted) | |
| `versions` | child table | Guide text by number |

| Aspect | Value |
| --- | --- |
| Unique | `(community_id, reply_id)` |
| Relationships | Community |
| Indexes | `(community_id, collection, state)`, `review_on` |
| Life cycle | proposed → published, declined; published ↔ outdated; published ↔ hidden; any → deleted |
| Privacy class | As the community |
| Retention | As the community |
| On erasure | DEL-ANON |
| Audit | None |

### COM-E08 CommunityAction

A local moderation decision with its appeal. Added to the register: TRS-E03 holds platform decisions only, and a local decision needs its own reason, limit and appeal.

| Attribute | Type | Rule |
| --- | --- | --- |
| `community_id` | fk(COM-E01) | |
| `report_id?` | ref(TRS-E01) | |
| `subject_type`, `subject_id` | enum(thread,reply,library_item,membership), uuid | |
| `subject_account_id` | ref(IDN-E01) | Person concerned |
| `action` | enum(no_action,warn,hide,remove,lock,suspend,remove_member,escalate) | |
| `rule_no` | int | Rule of the community; not for `no_action` or an automatic escalation |
| `reason` | text(1000) | 20 or more; sent to the person |
| `days?` | int | 1 to 90 for `suspend` |
| `decided_by?` | ref(IDN-E01) | Empty only for an automatic escalation (COM-F05.R1, R2) |
| `created_at`, `ends_at?` | timestamptz | `created_at` starts the 30 days to appeal |
| `escalated_at?`, `escalation_comment?`, `case_ref?` | timestamptz, text(1000), text(40) | Set once when sent to TRS (COM-P32 or automatic) |
| `appealed_at?`, `appeal_decided_at?` | timestamptz | |
| `trs_action_id?` | ref(TRS-E03) | The platform decision that replaced this one (COM-F05.R7) |
| `state` | enum(active,under_appeal,upheld,reversed,ended) | |
| `appeal_text?`, `appeal_decided_by?`, `appeal_reason?` | text(1000), ref(IDN-E01), text(1000) | Decider differs from `decided_by` |

| Aspect | Value |
| --- | --- |
| Unique | One action per `report_id` |
| Relationships | Community; report in TRS |
| Indexes | `(community_id, state, created_at)`, `subject_account_id` |
| Life cycle | active → under_appeal, ended; under_appeal → upheld, reversed; upheld → ended |
| Privacy class | P3 |
| Retention | RT-TRS |
| On erasure | DEL-ANON |
| Audit | `community.content.moderate` |

## EVT — Events and competitions

```mermaid
erDiagram
  EVENT ||--|{ EVENT_SESSION : has
  EVENT ||--|{ TICKET_TYPE : offers
  EVENT ||--o{ REGISTRATION : receives
  TICKET_TYPE ||--o{ REGISTRATION : "is chosen in"
  REGISTRATION ||--o{ ATTENDANCE : proves
  EVENT_SESSION ||--o{ ATTENDANCE : counts
  EVENT ||--o{ TEAM : has
  TEAM ||--o| COMPETITION_ENTRY : submits
  REGISTRATION ||--o| COMPETITION_ENTRY : "competes alone with"
  COMPETITION_ENTRY ||--o{ JUDGEMENT : gets
  EVENT ||--o| LEADERBOARD : shows
  EVENT ||--o{ FAIR_BOOTH : hosts
  FAIR_BOOTH ||--o{ FAIR_QUEUE_ENTRY : queues
  EVENT ||--o{ EVENT_ANNOUNCEMENT : sends
  EVENT ||--o{ EVENT_SPONSOR : lists
  EVENT_SPONSOR ||--o{ SPONSOR_CONTACT_CONSENT : receives
```

### EVT-E01 Event

| Attribute | Type | Rule |
| --- | --- | --- |
| `org_id?` | ref(ORG-E01) | Empty only for a person's free event (EVT-B01) |
| `host_account_id?` | ref(IDN-E01) | When `org_id` is empty |
| `community_id?` | ref(COM-E01) | |
| `kind` | enum(meeting,webinar,workshop,hackathon,contest,fair) | Fixed after publishing |
| `format` | enum(online,in_person,mixed) | |
| `title`, `slug`, `description` | text(120), text(130), richtext(10000) | |
| `lang` | lang | |
| `skill_ids` | ref(SKL-E01)[] | At most 10; needed for evidence |
| `audience` | enum(public,members,institution,community,invited) | |
| `open_to_minors` | bool | Default false |
| `safeguarding_contact?` | text(200) | Required when `open_to_minors` |
| `access_facts` | json | Step-free, captions, sign language, quiet room, contact; each yes, no or unknown |
| `capacity?` | int | 1 to 100,000; empty means no limit, online only |
| `refund_rule` | enum(until_7_days,until_24_hours,none) | |
| `is_recorded` | bool | |
| `rules?`, `prizes` | richtext(20000), child table | Prize: name, value, giver, conditions |
| `submission_deadline?` | timestamptz | Hackathon |
| `rubric?` | child table | Criterion, weight (sum 100), scale maximum, order |
| `min_judges` | int | Default 3 |
| `assessment_version_id?` | ref(ASM-E04) | Contest |
| `contest_mode?`, `freeze_minutes?` | enum(fixed,window), int | |
| `evidence_mark?` | decimal(5,2) | Share of points needed for E3 |
| `certificate_template_id?` | ref(CRD-E01) | |
| `staff_roles` | child table | Account, `role` enum(co_organizer,host,speaker,judge,check_in), `accepted_at`? |
| `result_version` | int | Default 0 |
| `state` | enum(draft,published,postponed,live,ended,completed,restricted,cancelled) | |
| `cancel_reason?` | text(500) | |
| `cancel_reason_class`? | enum(organizer, platform_policy, provider_failure) | — |
| `refund_until`? | timestamptz | Set when new dates are announced (EVT-B04); empty while postponed without a date, when the full refund stays open |
| `postponed_at`? | timestamptz | Starts the 90 days of EVT-B04 |

| Aspect | Value |
| --- | --- |
| Unique | — (the ID decides the address) |
| Relationships | Sessions, tickets, registrations, teams, entries, booths |
| Indexes | `(state, kind)`, `(org_id, state)`, `community_id` |
| Life cycle | As the event diagram |
| Privacy class | P0 when public; staff not yet accepted P2 |
| Retention | Page 5 years after the end, then 410 (config) |
| On erasure | DEL-OWNER; a person's own event is cancelled first |
| Audit | `events.event.publish`, `events.event.cancel` |

### EVT-E02 EventSession

| Attribute | Type | Rule |
| --- | --- | --- |
| `event_id` | fk(EVT-E01) | |
| `title` | text(120) | |
| `starts_local`, `ends_local` | timestamp without zone | |
| `tz` | tz | |
| `starts_at`, `ends_at` | timestamptz | Computed; computed again when zone data changes |
| `place?` | json | Name, address, country, directions |
| `room_id?` | ref(PLT-E19) | Online |
| `capacity?` | int | For breakout or workshop limits |
| `questions` | child table | Account, `text` text(500), `anonymous` bool, `useful_count`, `answer`? text(2000), `state` enum(open,answered,dismissed) |
| `resources` | child table | File or link, title |
| `recording_file_id?`, `recording_until?` | ref(PLT-E07), date | |

| Aspect | Value |
| --- | --- |
| Unique | — |
| Relationships | Event, attendance |
| Indexes | `(event_id, starts_at)`, `starts_at` |
| Life cycle | Follows the event |
| Privacy class | P0; questions P2 |
| Retention | Questions 12 months |
| On erasure | Questions DEL-ANON |
| Audit | None |

### EVT-E03 TicketType

| Attribute | Type | Rule |
| --- | --- | --- |
| `event_id` | fk(EVT-E01) | |
| `name`, `description?` | text(80), text(300) | |
| `price_id?` | ref(PAY-E02) | Empty means free |
| `quota?` | int | Not above event capacity |
| `taken` | int | Confirmed, held and offered seats |
| `sales_from?`, `sales_until?` | timestamptz | |
| `needs_approval` | bool | Default false |
| `questions` | child table | At most 10: `text`, `why_asked`, `type`, `required` |
| `state` | enum(open,closed) | |

| Aspect | Value |
| --- | --- |
| Unique | `(event_id, lower(name))` |
| Relationships | Event, registrations |
| Indexes | `event_id` |
| Life cycle | open ↔ closed; `taken` changes under a row lock with the event's count |
| Privacy class | P0 |
| Retention | As the event |
| On erasure | Not personal |
| Audit | `events.ticket.manage` |

### EVT-E04 Registration

| Attribute | Type | Rule |
| --- | --- | --- |
| `event_id`, `ticket_type_id` | fk(EVT-E01), fk(EVT-E03) | |
| `account_id` | ref(IDN-E01) | |
| `state` | enum(held,awaiting_approval,waitlisted,offered,confirmed,declined,released,cancelled) | |
| `answer_by`? | timestamptz | For approval: 7 days after the request or 24 hours before the start, whichever is first (config) |
| `held_until?`, `offered_until?` | timestamptz | |
| `hold_extended` | bool | Default false; one extension |
| `waitlist_no?` | bigint | Rising number for the ticket type |
| `order_id?` | ref(PAY-E04) | |
| `answers?` | json | P3; removed 90 days after the event |
| `access_needs?` | text(500) | P4; seen by named staff; removed 7 days after the event |
| `ticket_secret_hash?` | text(64) | |
| `cancel_reason?` | enum(person,organizer,event_changed,event_cancelled,refunded,erased) | |
| `removal_reason?`, `removed_by?`, `removed_at?` | text(500), ref(IDN-E01), timestamptz | Organizer removal of a paid registration; the reason is shown to the person |
| `contest_text?`, `contested_at?` | text(500), timestamptz | P3 |
| `contest_outcome?`, `contest_reason?`, `contest_decided_by?` | enum(uphold,reinstate), text(500), ref(IDN-E01) | Decider differs from `removed_by` |

| Aspect | Value |
| --- | --- |
| Unique | `(event_id, account_id)` unless released, declined or cancelled |
| Relationships | Event, ticket type, attendance |
| Indexes | `(ticket_type_id, state, waitlist_no)`, `held_until`, `offered_until`, `account_id` |
| Life cycle | As the registration diagram |
| Privacy class | P2; marked attributes higher |
| Retention | 24 months after the event; order data by PAY |
| On erasure | DEL-ANON |
| Audit | `events.registration.export` |

### EVT-E05 Attendance

| Attribute | Type | Rule |
| --- | --- | --- |
| `registration_id`, `session_id` | fk(EVT-E04), fk(EVT-E02) | |
| `presence` | enum(checked_in,online_verified) | |
| `scanned_at?`, `uploaded_at?` | timestamptz | Corrected by the device offset |
| `device_ref?` | text(64) | |
| `recorded_by?` | ref(IDN-E01) | |
| `manual_reason?` | text(200) | Entry without scan |
| `seconds_present?` | int | Online, joined once across devices |
| `share_attended` | int | 0 to 100 |
| `duplicate_scans` | int | Default 0 |
| `state` | enum(recorded,needs_review,confirmed,disputed,void) | |
| `dispute_text`?, `disputed_at`? | text(500), timestamptz | 20 or more characters; P3 |

| Aspect | Value |
| --- | --- |
| Unique | `(registration_id, session_id)` |
| Relationships | Registration, session |
| Indexes | `(session_id, state)` |
| Life cycle | recorded → confirmed, needs_review, void; needs_review → confirmed, void; confirmed ↔ disputed |
| Privacy class | P2; location of attendance P3 |
| Retention | 24 months; evidence lives in SKL |
| On erasure | DEL-ERASE |
| Audit | `events.attendance.record` for manual entries |

### EVT-E06 Team

| Attribute | Type | Rule |
| --- | --- | --- |
| `event_id` | fk(EVT-E01) | |
| `name` | text(60) | |
| `join_code_hash` | text(64) | Renewable |
| `looking_for?` | text(300) | On the board only if set |
| `members` | child table | `registration_id`, `is_lead`, `contribution`? text(500), `confirmed_at`?; without it the part shows "not confirmed" |
| `conversation_id?` | ref(MSG-E01) | |
| `state` | enum(forming,fixed,dissolved) | |

| Aspect | Value |
| --- | --- |
| Unique | `(event_id, lower(name))`; a registration is in one team |
| Relationships | Event, entry |
| Indexes | `event_id` |
| Life cycle | forming → fixed at the deadline, dissolved |
| Privacy class | P2 |
| Retention | As the event |
| On erasure | Member row DEL-ANON |
| Audit | None |

### EVT-E07 CompetitionEntry

| Attribute | Type | Rule |
| --- | --- | --- |
| `event_id` | fk(EVT-E01) | |
| `team_id?`, `registration_id?` | fk(EVT-E06), fk(EVT-E04) | Exactly one |
| `blind_no` | int | Shown to judges |
| `versions` | child table | Number, title text(120), summary text(3000), links, files, `third_party` text(1000), `ai_use` text(1000), `complete` bool, `received_at` |
| `attempt_id?` | ref(ASM-E06) | Contest |
| `points?`, `penalty_seconds?` | decimal(9,2), int | From judges or ASM |
| `rank?`, `award?` | int, text(80) | |
| `review_state` | enum(none,open,cleared,confirmed) | |
| `decision_by?`, `decision_reason?` | ref(IDN-E01), text(1000) | For review and disqualification |
| `appeal` | child table | Text, files, state enum(open,upheld,refused), decided by, reason |
| `project_id?` | ref(PRJ-E01) | |
| `state` | enum(draft,submitted,under_review,scored,provisional,final,disqualified) | |

| Aspect | Value |
| --- | --- |
| Unique | `(event_id, blind_no)`, `team_id`, `registration_id`, `attempt_id` |
| Relationships | Event, team or registration, judgements |
| Indexes | `(event_id, state, rank)`, `(event_id, review_state)` |
| Life cycle | As the entry diagram |
| Privacy class | P3 until final; then rank by choice |
| Retention | Final results 5 years; versions 12 months |
| On erasure | DEL-ANON |
| Audit | `events.result.publish`, `events.result.change`, `events.entry.decide` |

### EVT-E08 Judgement

| Attribute | Type | Rule |
| --- | --- | --- |
| `entry_id` | fk(EVT-E07) | |
| `judge_id` | ref(IDN-E01) | Has role `judge` |
| `conflict` | enum(undeclared,none,declared,suspected) | |
| `conflict_kind?` | enum(family,team_or_employer,teaching_or_mentoring,financial,other) | P3 |
| `scores` | child table | Criterion, value, comment |
| `weighted_score?` | decimal(5,2) | 0 to 100 |
| `is_extra` | bool | Called because scores differed |
| `locked_at?` | timestamptz | |
| `state` | enum(assigned,in_progress,locked,recused) | |

| Aspect | Value |
| --- | --- |
| Unique | `(entry_id, judge_id)` |
| Relationships | Entry |
| Indexes | `(judge_id, state)` |
| Life cycle | assigned → in_progress → locked; assigned, in_progress → recused |
| Privacy class | P3 |
| Retention | 24 months |
| On erasure | Judge DEL-ANON |
| Audit | `events.entry.judge` on lock |

### EVT-E09 Leaderboard

| Attribute | Type | Rule |
| --- | --- | --- |
| `scope` | enum(event,series) | |
| `event_id?`, `series_name?` | fk(EVT-E01), text(80) | |
| `method_text` | text(1000) | |
| `period_from`, `period_to` | date | |
| `size` | int | 10 to 100 |
| `source_result_version` | int | |
| `rows` | child table | `registration_id`, rank, points, `display` enum(none,name,alias) default `none`, `alias`? text(30) |
| `state` | enum(not_open,open,closed) | `open` needs 10 rows |

| Aspect | Value |
| --- | --- |
| Unique | `event_id`; `(org_id, series_name, period_from)` |
| Relationships | Events, registrations |
| Indexes | `(leaderboard, rank)` in rows |
| Life cycle | not_open → open → closed |
| Privacy class | P2; rows with `none` P3 |
| Retention | 5 years |
| On erasure | Name and alias erased, row shows "Participant" |
| Audit | None |

### EVT-E10 FairBooth

| Attribute | Type | Rule |
| --- | --- | --- |
| `event_id` | fk(EVT-E01) | Kind `fair` |
| `org_id` | ref(ORG-E01) | Employer, verified |
| `name`, `pitch` | text(80), text(1000) | |
| `job_ids` | ref(JOB-E01)[] | At most 20, open |
| `mode` | enum(queue,slots) | |
| `meeting_minutes` | int | 5 to 20, default 8 |
| `staff` | child table | Accounts of the employer |
| `room_id?`, `desk_label?` | ref(PLT-E19), text(40) | |
| `state` | enum(preparing,open,paused,closed) | |

| Aspect | Value |
| --- | --- |
| Unique | `(event_id, org_id)` |
| Relationships | Event, queue |
| Indexes | `(event_id, state)` |
| Life cycle | preparing → open ↔ paused → closed |
| Privacy class | P0; staff P2 |
| Retention | As the event |
| On erasure | DEL-OWNER |
| Audit | None |

### EVT-E11 FairQueueEntry

One visitor's place at one booth. Added to the register: it has its own life cycle, limits and consent.

| Attribute | Type | Rule |
| --- | --- | --- |
| `booth_id`, `registration_id` | fk(EVT-E10), fk(EVT-E04) | |
| `position` | decimal(20,10) | Order; changed only by EVT-B26 |
| `slot_at?` | timestamptz | Mode `slots` |
| `share_profile` | bool | Must be true to join |
| `share_resume_version_id?` | ref(PRO-E06) | Separate choice |
| `share_contact` | bool | Default false; allows follow-up |
| `called_at?`, `called_by?`, `met_from?`, `met_until?` | timestamptz, ref(IDN-E01), timestamptz, timestamptz | |
| `misses`, `extra_time_used` | int, bool | 0 to 2; one extension |
| `next_step?` | enum(invite_to_apply,contact_later,no_step) | Written by staff; not a rejection |
| `note?` | text(500) | P3, employer only |
| `state` | enum(waiting,called,meeting,done,left,missed) | |

| Aspect | Value |
| --- | --- |
| Unique | `(booth_id, registration_id)` while waiting, called or meeting; at most 3 such rows and one `meeting` for a registration |
| Relationships | Booth, registration |
| Indexes | `(booth_id, state, position)` |
| Life cycle | waiting → called, left; called → meeting, waiting, missed; meeting → done |
| Privacy class | P3 |
| Retention | 90 days after the fair; an agreed contact moves to REC |
| On erasure | DEL-ERASE |
| Audit | None |

### EVT-E12 EventAnnouncement

| Attribute | Type | Rule |
| --- | --- | --- |
| `event_id` | fk(EVT-E01) | |
| `sent_by` | ref(IDN-E01) | |
| `states` | enum(confirmed,held,offered,waitlisted,awaiting_approval)[] | At least one |
| `text` | text(1000) | 20 or more; no marketing |
| `sent_at`, `recipient_count` | timestamptz, int | 3 a day for an event at most (config) |

| Aspect | Value |
| --- | --- |
| Unique | — |
| Relationships | Event |
| Indexes | `(event_id, sent_at)` |
| Life cycle | None; written once |
| Privacy class | P2 |
| Retention | 24 months after the event |
| On erasure | DEL-ANON |
| Audit | `events.event.announced` |

### EVT-E13 EventSponsor

| Attribute | Type | Rule |
| --- | --- | --- |
| `event_id` | fk(EVT-E01) | |
| `org_id` | ref(ORG-E01) | Verified organization |
| `state` | enum(listed,removed) | |

| Aspect | Value |
| --- | --- |
| Unique | `(event_id, org_id)` |
| Relationships | Event, consents |
| Indexes | `event_id`, `org_id` |
| Life cycle | listed ↔ removed |
| Privacy class | P0 |
| Retention | As the event |
| On erasure | Not personal |
| Audit | `events.event.sponsors_changed` |

### EVT-E14 SponsorContactConsent

One participant's choice for one sponsor. No record means no sharing.

| Attribute | Type | Rule |
| --- | --- | --- |
| `sponsor_id` | fk(EVT-E13) | |
| `registration_id` | fk(EVT-E04) | |
| `account_id` | ref(IDN-E01) | 18 or older |
| `shared_fields` | enum(name,email)[] | As shown when consenting |
| `text_version` | text(20) | |
| `consented_at`, `withdrawn_at?` | timestamptz | |

| Aspect | Value |
| --- | --- |
| Unique | `(sponsor_id, account_id)` |
| Relationships | Sponsor, registration |
| Indexes | `sponsor_id` where not withdrawn |
| Life cycle | given → withdrawn → given |
| Privacy class | P2 |
| Retention | 24 months after the event; lawful basis and period to be confirmed by counsel |
| On erasure | DEL-ERASE |
| Audit | Consent, withdrawal, export |
