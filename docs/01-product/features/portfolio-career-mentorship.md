# Projects, career development and mentorship

This group covers three things a person needs between learning and work: a place to show what they made (PRJ), a way to choose a direction and see the next step (CAR), and access to people who can help (MNT). All behaviour below is a requirement. Entities are in the [data part](../../02-architecture/data/portfolio-career-mentorship.md), operations in the [API part](../../02-architecture/api/portfolio-career-mentorship.md) and screens in the [screen part](../../03-experience/screens/portfolio-career-mentorship.md).

## PRJ — Projects and portfolio

A project is a piece of work described well enough that another person can judge it. A renovated kitchen, a tax-season process, a school play, a data pipeline and a poster series are all projects. The domain records what was done, by whom, under what limits and what came of it. It does not decide whether a skill is proven: it hands facts to SKL, which grades them. It does not run paid work (FRL), courses (LRN) or hackathons (EVT), but it accepts drafts from all three.

### Business rules

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| PRJ-B01 | A project can be of any kind of work. No field that only suits software is required, and media are optional. | People outside technology must be able to show work |
| PRJ-B02 | A project is private until its owner publishes it. Publishing needs a title, a summary, the owner's role and contribution, a start month, an answer on confidentiality and an answer on AI use. | A reader needs these to judge the work |
| PRJ-B03 | Confidentiality has three values. `open`: anything may be shown. `limited`: the client or employer is replaced by a general description such as "A regional bank". `confidential`: as `limited`, and files, links and figures are also refused in every view other than the owner's. | Lets people describe work without breaking a duty |
| PRJ-B04 | To publish, the owner confirms: "I have the right to show this, and it reveals nothing I promised to keep private." The confirmation is stored with its time and wording version. | Accountability stays with the person who knows the duty |
| PRJ-B05 | AI use is stated as `none`, `assisted`, `substantial` or `not_stated`. `assisted` and `substantial` need a note on what the tool did and what the person did. The statement is shown on the project. `not_stated` is shown as "AI use not stated". It never changes a rank or an evidence level by itself. | Honest disclosure without punishing use |
| PRJ-B06 | A published project with at least one skill and one asset or link gives evidence level E1 to the owner's named skills. A description alone gives none. | Evidence scale: there must be something to look at |
| PRJ-B07 | A contribution confirmed by another named person gives E2 to the skills named in it. Several confirmations never give more than E2. | Evidence scale |
| PRJ-B08 | Nobody can confirm their own contribution. When two people confirm each other on the same project, both confirmations carry the label "Mutual". | Limits exchange of favours without forbidding honest teams |
| PRJ-B09 | A named collaborator is shown to others only after accepting. A refusal removes the name at once and gives no reason to the owner unless the person writes one. | A person controls where their name appears |
| PRJ-B10 | A change to the statement, role, dates or skills of a confirmed contribution cancels the confirmation, which must be asked for again. | A confirmation covers exact words |
| PRJ-B11 | A disputed contribution stops counting as evidence at once. The parties have 14 days (config) to agree. After that either may ask staff for review. If staff cannot establish the facts, the contribution stays unconfirmed. | Staff cannot always know who did what |
| PRJ-B12 | Repository and deployment signals are indicators. They are shown as facts with a check date and the sentence "These signals do not prove authorship". They never raise an evidence level above E1. | Commit names can be set by anyone, and a repository can be copied |
| PRJ-B13 | A private portfolio link expires after 30 days by default, 180 days at most (config), and can be withdrawn at any time. | A shared link leaks over time |
| PRJ-B14 | View counts leave out the owner, known robots and repeat views from one viewer within 24 hours. The owner sees counts and days, never who viewed. | Useful signal without tracking people |
| PRJ-B15 | A person can have 3 portfolios and 100 projects (config). A project can hold 20 assets of up to 50 MB each and one video of up to 500 MB (config). | Starting assumptions on storage cost |
| PRJ-B16 | Project feedback has three parts: what works, what I question, one next step. It has no score and is never evidence. | Feedback helps a person improve; scores would turn it into rating |
| PRJ-B17 | Unpaid opportunities may be posted by individuals for shared non-commercial projects, by maintainers of open-source work, and by verified non-profit bodies and institutions. A for-profit organization must use a paid job, internship or brief. | Prevents unpaid work dressed as volunteering |
| PRJ-B18 | People aged 13 to 17 can create projects only with visibility `only_me`, plus sharing inside a course or a supervised programme. They cannot post or answer opportunities. | Shared age decision |

### Life cycles

Project (PRJ-E01):

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> published: owner publishes
  published --> archived: owner takes it down
  archived --> published: owner publishes again
  published --> restricted: trust decision
  restricted --> published: decision reversed
  draft --> deleted
  archived --> deleted
  published --> deleted
  deleted --> archived: restored within 30 days
  deleted --> [*]: removed after 30 days
```

Contribution (PRJ-E02):

```mermaid
stateDiagram-v2
  [*] --> proposed: someone else names the person
  [*] --> accepted: the person writes their own part
  proposed --> accepted: person accepts
  proposed --> refused: person refuses
  accepted --> requested: confirmer asked
  requested --> confirmed
  requested --> change_suggested
  requested --> declined
  requested --> accepted: no answer in 30 days
  change_suggested --> requested: text revised
  declined --> requested: another confirmer
  confirmed --> accepted: text edited
  confirmed --> disputed
  accepted --> disputed
  disputed --> confirmed: settled, confirmer renews
  disputed --> accepted: settled without confirmation
  disputed --> withdrawn
  confirmed --> withdrawn
  accepted --> withdrawn
  refused --> [*]
  withdrawn --> [*]
```

Source link (PRJ-E04):

```mermaid
stateDiagram-v2
  [*] --> pending
  pending --> checked
  pending --> unreachable
  checked --> unreachable
  unreachable --> checked
  checked --> disconnected: account access withdrawn
  disconnected --> pending: connected again
```

Portfolio (PRJ-E05), milestone (PRJ-E06), feedback (PRJ-E07), opportunity (PRJ-E08) and interest (PRJ-E10). Inside the diagram, prefixes keep equal state names apart; the stored values have no prefix.

```mermaid
stateDiagram-v2
  state "Portfolio" as pf {
    [*] --> pf_draft
    pf_draft --> pf_published
    pf_published --> pf_draft: unpublish
    pf_published --> pf_restricted: trust decision
    pf_restricted --> pf_published: reversed
  }
  state "Milestone" as ms {
    [*] --> planned
    planned --> in_progress
    in_progress --> done
    done --> in_progress: reopened
    planned --> dropped
    in_progress --> dropped
  }
  state "Feedback" as fb {
    [*] --> fb_requested
    fb_requested --> given
    fb_requested --> fb_declined
    fb_requested --> fb_expired: 21 days
    given --> retracted
    given --> fb_restricted: trust decision
  }
  state "Opportunity" as op {
    [*] --> op_draft
    op_draft --> open
    open --> op_paused
    op_paused --> open
    open --> filled
    open --> closed: by poster or end date
    open --> op_restricted: trust decision
  }
  state "Interest" as it {
    [*] --> sent
    sent --> it_accepted
    sent --> it_declined
    sent --> it_withdrawn
    it_accepted --> it_withdrawn
  }
```

### PRJ-F01 Projects

One form serves every occupation. The person first picks a kind of work, and only the prompts change: a nurse sees "What was the situation?", a designer sees "What was the brief?". The stored fields are the same, so projects stay comparable.

| Aspect | Specification |
| --- | --- |
| Objective | Let anyone describe a piece of work so that a stranger understands the problem, the person's own part and the result. |
| Users | All individuals. Readers: recruiters, clients, mentors, the public where allowed. |
| User story | PRJ-F01.U1 As a shop supervisor I want to describe a stock-count improvement in my own words so that employers see work that has no file to upload.<br>PRJ-F01.U2 As an engineer under a confidentiality duty I want to describe the type of problem and my role without naming the client so that I can show experience safely.<br>PRJ-F01.U3 As a developer I want to state how I used AI tools so that readers trust the rest of the page. |
| Preconditions | Signed in. Fewer projects than the limit in PRJ-B15. |
| Trigger | "Add project" on the profile or project list, or a draft offered by a guided project, freelance contract or event result. |
| Main flow | 1. The person chooses the kind of work and enters title, summary, role and dates.<br>2. They write situation, own contribution and outcome with prompts for that kind.<br>3. They pick skills, and add files, links and text alternatives.<br>4. They answer the confidentiality and AI-use questions.<br>5. They choose visibility and preview the page as the chosen audience.<br>6. They give the rights confirmation and publish.<br>7. The system shows the page address and which skills gained E1 evidence. |
| Alternative flows | A. Save as draft at any point; drafts save automatically.<br>B. A draft from LRN, FRL or EVT opens prefilled with its source named. The person edits and publishes, or dismisses it.<br>C. Confidential work: files and links are kept out of others' view, a warning names the fields to check, and the page carries the label "Details limited by confidentiality".<br>D. Archive, publish again or delete later. |
| Result | The project is `published` with the chosen visibility. Search and SKL are told through the event. A draft changes nothing outside PRJ. |
| Rules | PRJ-B01, PRJ-B02, PRJ-B03, PRJ-B04, PRJ-B05, PRJ-B06, PRJ-B15, PRJ-B18 |
| Input | Kind, title, summary, situation, contribution, outcome, outcome figures with source, role, dates, organization or its description, skills, assets, links, confidentiality, AI use and note, visibility. |
| Output | Project page, profile card, E1 evidence for named skills. |
| Permissions | Owner: all actions. Accepted contributors with `edit` access: content, but not visibility, publishing or deletion. Others: read within visibility. |
| Validation | Title 5 to 120 characters. Summary 40 to 500. Contribution 40 to 3,000. End month not before start month and not in the future; empty means ongoing. At most 15 skills. Every image needs a text alternative or the mark "decorative". |
| Errors | Missing item at publish: a list linked to each field. Unsafe link: "This link was blocked by our safety check". File fails the scan: the file is removed and named. Limit reached: "You have 100 projects. Archived projects count too; delete one to add another." |
| Edge cases | The organization's name appears in the free text of a `limited` project: the person is warned with the found words, and decides. A named employer asks for removal: a report with reason "confidential information" opens a trust case. The profile's project section is hidden: the project keeps its own setting, and the narrower of the two applies. |
| Depends on | PRO-F02, PLT-F06. |
| Integrations (INT and event IDs) | INT-06, INT-14, INT-32, INT-35, INT-41; PRJ-V01, PRJ-V04; consumes LRN-V04, FRL-V03, EVT-V04, TRS-V01, TRS-V02. |
| Screens / Data / API | PRJ-S01, PRJ-S02, PRJ-S03 / PRJ-E01, PRJ-E03 / PRJ-P01, PRJ-P02, PRJ-P03, PRJ-P04, PRJ-P05, PRJ-P06, PRJ-P07, PRJ-P08, PRJ-P09, PRJ-P10, PRJ-P11, PRJ-P55 |

| ID | The system must |
| --- | --- |
| PRJ-F01.R1 | Offer these kinds of work: software, design, writing and media, research, business and operations, care and education, craft and trade, event or community, other; and change prompts, not stored fields, by kind. |
| PRJ-F01.R2 | Allow publishing without any file or link when every item in PRJ-B02 is present. |
| PRJ-F01.R3 | Refuse display to others of files, links, organization name and outcome figures on a `confidential` project, on the page, in search and through the API. |
| PRJ-F01.R4 | Store the rights confirmation with account, time and wording version at every change from `draft` or `archived` to `published`. |
| PRJ-F01.R5 | Require a note of 20 to 500 characters when AI use is `assisted` or `substantial`, and show the statement and note on every view of the project. |
| PRJ-F01.R6 | Offer visibility `only_me`, `link`, `signed_in` and `public`, with `only_me` as the default, and apply the narrower of this value and the profile rule. |
| PRJ-F01.R7 | Create at most one draft for each source record (guided project, contract, competition entry), even when the source event arrives twice. |
| PRJ-F01.R8 | Remove an archived, deleted or restricted project from search and public pages within 5 minutes (config) and publish PRJ-V04. |
| PRJ-F01.R9 | Keep a deleted project recoverable by its owner for 30 days, then remove its text and files. |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRJ-F01.A1 | Given a project of kind "business and operations" with all required text and no file, when the owner publishes it, then it is `published`, readable by the chosen audience and no E1 evidence is created. | PRJ-F01.T1 | E2E |
| PRJ-F01.A2 | Given a `confidential` project with two files, when a visitor opens the public page or calls PRJ-P11, then no file, link, figure or organization name is returned and the label is shown. | PRJ-F01.T2 | security |
| PRJ-F01.A3 | Given AI use `assisted` with an empty note, when the owner publishes, then publishing is refused with an error on the note field. | PRJ-F01.T3 | API |
| PRJ-F01.A4 | Given the same LRN-V04 event is delivered twice, when both are processed, then one draft exists. | PRJ-F01.T4 | integration |
| PRJ-F01.A5 | Given a signed-in person who is not the owner, when they change a project they can read, then the answer is 403, or 404 when it is `only_me`. | PRJ-F01.T5 | security |
| PRJ-F01.A6 | Given a published project, when the owner deletes it, then the page answers "not found", evidence built from it is withdrawn, and the owner can restore it for 30 days. | PRJ-F01.T6 | E2E |
| PRJ-F01.A7 | Given a keyboard and screen reader, when a person completes and publishes the form, then every step, upload and error is reachable and announced. | PRJ-F01.T7 | accessibility |

### PRJ-F02 Portfolio site

| Aspect | Specification |
| --- | --- |
| Objective | Let a person choose, order and present selected work on a page they can send to anyone. |
| Users | Designers, developers, creators, and anyone who wants a page for a particular audience. |
| User story | PRJ-F02.U1 As a designer I want to arrange five projects under my own headings so that a studio sees my best work first.<br>PRJ-F02.U2 As a job seeker I want a private link that stops working next month so that unpublished work does not circulate.<br>PRJ-F02.U3 As a creator I want to know whether the page is being opened so that I can decide what to change. |
| Preconditions | At least one project of the person. A published profile page is not needed for a private link. |
| Trigger | "Create portfolio". |
| Main flow | 1. The person names the portfolio and picks a theme.<br>2. They add sections: introduction, project group, text, image gallery, credentials, contact.<br>3. They pick projects and order them.<br>4. They preview at phone and desktop width.<br>5. They choose an address and publish, or keep it as a draft and create a private link.<br>6. They share the address. |
| Alternative flows | A. Private link: set a label, an expiry and an optional passcode. The link works for a draft too.<br>B. Withdraw a link: it stops at once.<br>C. Unpublish: the address answers "This portfolio is not available".<br>D. Own domain, from R5: add a domain, prove control through a DNS record, then the portfolio is served there with a certificate. |
| Result | A public page or a private link exists. Views are counted by PRJ-B14. |
| Rules | PRJ-B03, PRJ-B13, PRJ-B14, PRJ-B15, PRJ-B18 |
| Input | Name, address, theme, accent colour, sections, project order, search-engine choice, link label, expiry, passcode. |
| Output | Web page, private links, daily view counts for each project and link. |
| Permissions | Owner only for changes and counts. |
| Validation | The address is the person's handle plus a page name of 3 to 40 lowercase letters, digits and hyphens. The page name is unique among the person's portfolios. At most 20 sections and 50 project placements. Accent colour must reach a 4.5:1 contrast ratio with its text. |
| Errors | Page name used already: the other portfolio is named and a free name is offered. Contrast too low: the nearest passing colour is offered. Expired or withdrawn link: "This link is no longer active. Ask the person who sent it for a new one." |
| Edge cases | A project in the portfolio becomes private: it disappears from the public page and the owner is told. A private link shows `only_me` projects only if the owner ticked each of them for that link. The person changes the address: the old one redirects for 90 days (config). |
| Depends on | PRJ-F01, PRO-F06. |
| Integrations (INT and event IDs) | INT-03, INT-12, INT-35, INT-39, INT-41. |
| Screens / Data / API | PRJ-S04, PRJ-S05 / PRJ-E05, PRJ-E09 / PRJ-P12, PRJ-P13, PRJ-P14, PRJ-P15, PRJ-P16, PRJ-P17, PRJ-P18, PRJ-P19, PRJ-P20, PRJ-P21, PRJ-P22, PRJ-P49, PRJ-P53 |

| ID | The system must |
| --- | --- |
| PRJ-F02.R1 | Provide at least 4 themes that all meet WCAG 2.2 AA with any accepted accent colour. |
| PRJ-F02.R2 | Show on the page only content whose own visibility allows that audience, evaluated at each request and never copied into the page. |
| PRJ-F02.R3 | Create private links with at least 128 bits of randomness, an expiry within PRJ-B13, an optional passcode of 6 to 64 characters, and a `noindex` instruction. |
| PRJ-F02.R4 | Refuse an expired or withdrawn link within 1 minute of the change, whatever has been cached. |
| PRJ-F02.R5 | Ask, with "no" preselected, whether search engines may list a public portfolio. |
| PRJ-F02.R6 | Show the owner daily counts for 90 days by portfolio, project and link, without viewer names, addresses or organizations. |
| PRJ-F02.R7 | From R5, serve a portfolio on a domain only after a DNS check succeeds, repeat the check weekly, and stop serving there after 14 days of failed checks with two notices before. |
| PRJ-F02.R8 | Lock a passcode-protected link for 15 minutes after 10 wrong passcodes (config). |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRJ-F02.A1 | Given a published portfolio with three public projects, when a signed-out visitor opens it, then the sections and projects appear in the owner's order and one view is counted. | PRJ-F02.T1 | E2E |
| PRJ-F02.A2 | Given a private link whose expiry has passed, when it is opened, then the content is not returned and the inactive message is shown. | PRJ-F02.T2 | security |
| PRJ-F02.A3 | Given one of the projects becomes `only_me`, when the public page is opened next, then that project is absent. | PRJ-F02.T3 | integration |
| PRJ-F02.A4 | Given the owner saves two portfolios with the same page name from two devices at once, when both arrive, then one succeeds and the other receives 409 `duplicate`. | PRJ-F02.T4 | API |
| PRJ-F02.A5 | Given the owner opens the page 5 times and one visitor opens it twice within an hour, when counts are read, then the count is 1. | PRJ-F02.T5 | unit |
| PRJ-F02.A6 | Given each theme with the darkest and lightest accepted accent, when the page is checked, then no contrast, heading or focus fault is found. | PRJ-F02.T6 | accessibility |

### PRJ-F03 Source and deployment links

In R2 only a narrow, read-only connection to source hosts is needed. The general connection platform (PLT-F10) follows in R4, and this feature then moves onto it without changing what people see.

| Aspect | Specification |
| --- | --- |
| Objective | Show readers what can be checked about a repository or live site, and no more than that. |
| Users | Developers, data workers, technical writers, designers with a live site. |
| User story | PRJ-F03.U1 As a developer I want to connect a repository so that readers see my activity in it without reading the whole code.<br>PRJ-F03.U2 As a hiring manager I want to know what a signal means so that I do not take a copied repository as proof. |
| Preconditions | A project of the person. For authorship signals, a connected account at the source host with read-only access. |
| Trigger | "Add repository or live site" in the project editor. |
| Main flow | 1. The person pastes an address or connects an account and picks repositories.<br>2. The system checks the address for safety and that it opens.<br>3. With a connection, it reads metadata for the connected identity.<br>4. It shows the signals to the owner first.<br>5. The owner chooses which signals others see. |
| Alternative flows | A. No connection: only "Link opens, checked on 2026-12-25" is shown.<br>B. Private repository: only the signals the owner selects are shown, with the name hidden unless the owner shows it.<br>C. Live site: the owner proves control with a DNS record or a file at a given path.<br>D. The owner disconnects the account: signals are deleted within 24 hours and the plain link stays. |
| Result | A source link with a check date. No evidence level above E1. |
| Rules | PRJ-B03, PRJ-B06, PRJ-B12 |
| Input | Address, connected account, repository choice, visible signals. |
| Output | Signals: owner, maintainer or contributor; first and last commit month by the connected identity; commit count band (1 to 9, 10 to 49, 50 to 199, 200 or more); whether it is a fork; licence; main languages; site reachable; site control shown. |
| Permissions | Owner and contributors with `edit` access add links. Only the person whose account is connected can use its data. |
| Validation | `https` addresses only. At most 10 links for each project. Connection asks for the smallest read-only scope the host offers. |
| Errors | Host unavailable: "We could not check this today. The last check was on …". Access withdrawn at the host: the link becomes `disconnected` and the owner is told once. |
| Edge cases | A fork with no commits by the person shows "Fork, no changes by this person". Commits under an unconnected address are not counted, and the owner is told why. A repository is renamed or removed: the link becomes `unreachable` after 3 failed checks. A `confidential` project hides its links from others. |
| Depends on | PRJ-F01, PLT-F10. |
| Integrations (INT and event IDs) | INT-47; PRJ-V01 (carries `has_checked_source`). |
| Screens / Data / API | PRJ-S02, PRJ-S03, PRJ-S06 / PRJ-E04 / PRJ-P23, PRJ-P24, PRJ-P25 |

| ID | The system must |
| --- | --- |
| PRJ-F03.R1 | Read metadata only; never store source code, commit messages, or data about other contributors. |
| PRJ-F03.R2 | Show beside every signal its check date and the sentence in PRJ-B12. |
| PRJ-F03.R3 | Check each link again every 7 days (config), and on the owner's request at most once an hour. |
| PRJ-F03.R4 | Mark a link `unreachable` after 3 failed checks on different days, and never show old signals as current. |
| PRJ-F03.R5 | Delete signals within 24 hours after the connection ends. |
| PRJ-F03.R6 | Fetch addresses through an isolated fetcher that refuses private network addresses and more than 3 redirects. |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRJ-F03.A1 | Given a connected account with 60 commits in a repository, when the check finishes, then the page shows "Contributor, 50 to 199 commits" with first and last month, the check date and the limit sentence. | PRJ-F03.T1 | integration |
| PRJ-F03.A2 | Given a fork without commits by the person, when shown, then it reads "Fork, no changes by this person" and the evidence level stays E1 at most. | PRJ-F03.T2 | unit |
| PRJ-F03.A3 | Given an address that resolves to a private network, when it is added, then it is refused and no request reaches it. | PRJ-F03.T3 | security |
| PRJ-F03.A4 | Given the person withdraws access at the host, when 24 hours have passed, then no signal from that account is stored or shown. | PRJ-F03.T4 | integration |
| PRJ-F03.A5 | Given the host answers with errors for one day, when a reader opens the page, then the last check date is shown and the page still works. | PRJ-F03.T5 | E2E |

### PRJ-F04 Contribution confirmation

| Aspect | Specification |
| --- | --- |
| Objective | Turn "I did this" into a statement that another named person stands behind. |
| Users | Team members, clients, supervisors, instructors. |
| User story | PRJ-F04.U1 As a team member I want my lead to confirm my exact part so that employers can rely on it.<br>PRJ-F04.U2 As someone named on a project I want to refuse or correct it so that my name is not used for work I did not do.<br>PRJ-F04.U3 As a confirmer I want to suggest a better wording so that I do not have to choose between a false statement and a refusal. |
| Preconditions | A project. The statement has been accepted by the person it is about. The confirmer has an account with a verified email address or phone. |
| Trigger | "Ask someone to confirm", or a request received. |
| Main flow | 1. The person writes their role, statement, dates and up to 5 skills.<br>2. They choose a confirmer and state the relationship.<br>3. The confirmer receives a request with the exact text and the project page.<br>4. The confirmer chooses confirm, suggest a change or decline, and states how they know.<br>5. On confirmation the page shows who confirmed, the relationship and the date.<br>6. SKL records E2 for the named skills. |
| Alternative flows | A. The owner names a collaborator: the collaborator accepts, edits or refuses first.<br>B. Suggested change: the person accepts the new wording, or edits and asks again.<br>C. No answer after 30 days: the request ends quietly; one reminder is sent on day 7.<br>D. The confirmer withdraws later with a reason: evidence is withdrawn.<br>E. Dispute: a contributor or confirmer marks the statement as wrong with a reason; PRJ-B11 applies.<br>F. Confirmer without an account: an email invitation is sent; the answer counts only after sign-up. |
| Result | The contribution is `confirmed`, `declined`, `disputed` or unchanged. The project page shows the true state in words. |
| Rules | PRJ-B07, PRJ-B08, PRJ-B09, PRJ-B10, PRJ-B11 |
| Input | Person, role, statement, dates, skills, confirmer, relationship, decision, reason, basis of knowledge. |
| Output | Confirmation line, E2 evidence, notices to both sides. |
| Permissions | The person it is about asks for confirmation and withdraws. The chosen confirmer decides. The owner may name people and remove a statement from the page. Any accepted contributor or confirmer may dispute. |
| Validation | Statement 30 to 1,000 characters. Dates inside the project's dates. Reason 10 to 500 characters for a dispute. At most 10 open requests for each person (config) and 3 requests to the same confirmer in 30 days. |
| Errors | Own confirmation: "Someone else has to confirm this." Request already answered: the answer is shown. Blocked person: the request cannot be sent, and the message does not say why. |
| Edge cases | The confirmer deletes their account: the page says "Confirmed by a former member" and the confirmation no longer counts above E1. Two devices answer one request at the same time: the first answer stands. A decline is shown only to the person who asked, never to readers. |
| Depends on | PRJ-F01, SKL-F03. |
| Integrations (INT and event IDs) | INT-14, INT-35, INT-40; PRJ-V02, PRJ-V03. |
| Screens / Data / API | PRJ-S02, PRJ-S03, PRJ-S07 / PRJ-E02 / PRJ-P26, PRJ-P27, PRJ-P28, PRJ-P29, PRJ-P30, PRJ-P31, PRJ-P32, PRJ-P33, PRJ-P34, PRJ-P52 |

| ID | The system must |
| --- | --- |
| PRJ-F04.R1 | Hide a named collaborator from everyone except the owner until that person accepts. |
| PRJ-F04.R2 | Store with a confirmation the exact text confirmed, the confirmer, the relationship, the basis and the time. |
| PRJ-F04.R3 | Refuse confirmation by the person the statement is about, on every route. |
| PRJ-F04.R4 | Publish PRJ-V02 only when the status becomes `confirmed`, and PRJ-V03 when a confirmed statement is edited, disputed, withdrawn or restricted. |
| PRJ-F04.R5 | Label mutual confirmations "Mutual" on the page and in the event payload. |
| PRJ-F04.R6 | Show a decline and its reason only to the person who asked. |
| PRJ-F04.R7 | Return a request without an answer to `accepted` after 30 days (config) with one reminder on day 7 and none later. |
| PRJ-F04.R8 | Let either side ask for staff review once 14 days have passed in dispute, and pass the statement, history and reasons to the case. |
| PRJ-F04.R9 | Send TRS a signal when one account confirms more than 20 statements in 7 days (config); never block or label the person on that basis alone. |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRJ-F04.A1 | Given an accepted statement, when the lead confirms it, then the page shows the lead's name, relationship and date, and SKL holds E2 evidence for the named skills. | PRJ-F04.T1 | E2E |
| PRJ-F04.A2 | Given a person named by an owner, when they refuse, then their name is gone from the page at once and the owner sees "Not accepted". | PRJ-F04.T2 | E2E |
| PRJ-F04.A3 | Given the person the statement is about, when they call the confirm operation, then it answers 422 `rule_violated` with PRJ-B08. | PRJ-F04.T3 | security |
| PRJ-F04.A4 | Given a confirmed statement, when one word is edited, then the status is `accepted`, PRJ-V03 is published once and the evidence no longer counts. | PRJ-F04.T4 | integration |
| PRJ-F04.A5 | Given a request answered on two devices at once, when both arrive, then the first is stored and the second answers 409. | PRJ-F04.T5 | API |
| PRJ-F04.A6 | Given a confirmed statement in dispute for 14 days, when a party asks for review, then one trust case exists and the statement shows "Under discussion" without reasons to readers. | PRJ-F04.T6 | integration |
| PRJ-F04.A7 | Given a confirmer erases their account, when erasure ends, then no name remains and the evidence level is E1 at most. | PRJ-F04.T7 | integration |

### PRJ-F05 Team projects and milestones

This is a light shared plan, not a project-management product. It exists so that student teams, cohorts and hackathon teams can agree who does what, and so that contribution statements later match what was planned.

| Aspect | Specification |
| --- | --- |
| Objective | Let a small team agree roles, milestones and dates, and finish with agreed contributions. |
| Users | Student teams, cohorts, hackathon teams, volunteers. |
| User story | PRJ-F05.U1 As a team lead I want milestones with one responsible person each so that nothing is left to "someone".<br>PRJ-F05.U2 As a member I want my contribution drafted from the milestones I finished so that writing it is quick. |
| Preconditions | A project whose owner turns on teamwork. |
| Trigger | "Work on this as a team". |
| Main flow | 1. The owner invites up to 14 people and gives each a role title and access.<br>2. Members accept.<br>3. The team adds milestones with outcome, responsible person and due date.<br>4. Members move milestones and add result links.<br>5. A group conversation is created if the owner chooses.<br>6. The owner ends the teamwork, and each member gets a drafted contribution statement to edit and accept. |
| Alternative flows | A. A member leaves: their open milestones become unassigned and the owner is told.<br>B. The owner hands over ownership to an accepted member who agrees.<br>C. A cohort or hackathon creates the team with its members. |
| Result | A shared plan with history, and contribution drafts. |
| Rules | PRJ-B09, PRJ-B15, PRJ-B18 |
| Input | Members, role titles, access, milestones, dates, result links. |
| Output | Board and list, reminders, contribution drafts. |
| Permissions | `manage`: members, milestones, settings. `edit`: content and milestones. `view`: read. Only the owner publishes, deletes or hands over. |
| Validation | 2 to 15 members with the owner (config). At most 50 milestones. Milestone title 3 to 120 characters, one responsible person, due date within 2 years. |
| Errors | Invitee cannot be contacted: "This person can't be invited." Full team: the limit is stated. |
| Edge cases | The owner's account closes: ownership is offered to members with `manage` access for 30 days; if none accepts, each member keeps their own accepted contribution text and the project is removed. Two members move the same milestone: the later one sees the conflict and chooses. |
| Depends on | PRJ-F01, MSG-F04. |
| Integrations (INT and event IDs) | INT-40; consumes EVT-V04 for team results. |
| Screens / Data / API | PRJ-S08 / PRJ-E02, PRJ-E06 / PRJ-P27, PRJ-P28, PRJ-P35, PRJ-P36, PRJ-P37, PRJ-P50, PRJ-P54 |

| ID | The system must |
| --- | --- |
| PRJ-F05.R1 | Enforce the access levels `view`, `edit` and `manage` on every team operation. |
| PRJ-F05.R2 | Record who changed the state of each milestone and when. |
| PRJ-F05.R3 | Remind the responsible person 2 days before the due date (config) and once after it, and never notify the whole team about one person's late date. |
| PRJ-F05.R4 | Draft a contribution statement for each member from their finished milestones, for that member to edit; never publish it without their acceptance. |
| PRJ-F05.R5 | Move ownership only after the new owner accepts. |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRJ-F05.A1 | Given a team of 4 with 6 finished milestones, when the owner ends the teamwork, then each member with finished milestones has one draft statement that names only their own milestones. | PRJ-F05.T1 | integration |
| PRJ-F05.A2 | Given a member with `view` access, when they move a milestone, then the answer is 403 and nothing changes. | PRJ-F05.T2 | security |
| PRJ-F05.A3 | Given a team with one place left, when two invitations are accepted at once, then one is accepted and the other is told the team is full. | PRJ-F05.T3 | API |
| PRJ-F05.A4 | Given a phone or a keyboard only, when a member moves a milestone through the menu, then the move works and is announced. | PRJ-F05.T4 | accessibility |

### PRJ-F06 Project review and feedback

| Aspect | Specification |
| --- | --- |
| Objective | Give the owner critique they can act on, from people they chose. |
| Users | All individuals who ask; peers, mentors and experts who answer. |
| User story | PRJ-F06.U1 As a designer I want to ask two specific questions so that the feedback is about what I can change.<br>PRJ-F06.U2 As a reviewer I want a clear structure so that I can be honest and useful in ten minutes. |
| Preconditions | A saved project. Reviewers are people the owner may contact under MSG rules, or a mentor in a booking. |
| Trigger | "Ask for feedback". |
| Main flow | 1. The owner picks up to 10 people and writes 1 to 3 questions.<br>2. Each reviewer receives a request and read access to that project only.<br>3. The reviewer fills in the three parts and any answers.<br>4. The owner reads it and marks what helped.<br>5. The owner can turn a next step into a plan item. |
| Alternative flows | A. The reviewer declines or does not answer in 21 days: the access ends.<br>B. Both agree to show the feedback on the project page.<br>C. The reviewer retracts it: it is removed everywhere.<br>D. Either side reports the exchange. |
| Result | Private feedback for the owner. No evidence and no score. |
| Rules | PRJ-B16, PRJ-B18 |
| Input | Reviewers, questions, the three parts, relationship. |
| Output | Feedback list; for the reviewer, how many of their reviews were marked helpful. |
| Permissions | Owner and the reviewer read their exchange. Readers see it only when both agreed. |
| Validation | Each question 10 to 200 characters. Each of the three parts 20 to 1,500 characters. |
| Errors | Part missing: "Add one next step. It can be small." Access ended: "This request has closed." |
| Edge cases | The project changes after feedback: the feedback shows which version it was about. The project is `confidential`: the reviewer sees the same limited view as other readers, and the owner is told so before sending. The project is deleted: open requests close. |
| Depends on | PRJ-F01. |
| Integrations (INT and event IDs) | INT-35, INT-40. |
| Screens / Data / API | PRJ-S03, PRJ-S09 / PRJ-E07 / PRJ-P38, PRJ-P39, PRJ-P40, PRJ-P41 |

| ID | The system must |
| --- | --- |
| PRJ-F06.R1 | Give a reviewer read access only to the requested project and end it when the request closes or after 21 days (config). |
| PRJ-F06.R2 | Require all three parts before the feedback can be sent. |
| PRJ-F06.R3 | Offer no numeric rating anywhere in this feature. |
| PRJ-F06.R4 | Show feedback to others only while both the owner and the reviewer agree; either can end it. |
| PRJ-F06.R5 | Record the project version that the feedback refers to and mark feedback on an older version. |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRJ-F06.A1 | Given a request to a reviewer for an `only_me` project, when the reviewer opens it, then they can read that project and none of the owner's other private projects. | PRJ-F06.T1 | security |
| PRJ-F06.A2 | Given two of three parts filled, when the reviewer sends, then it is refused with the message on the missing part. | PRJ-F06.T2 | UI |
| PRJ-F06.A3 | Given feedback shown publicly, when the reviewer ends their agreement, then it is gone from the page at the next request. | PRJ-F06.T3 | integration |
| PRJ-F06.A4 | Given 21 days without an answer, when the reviewer opens the link, then access is refused with "This request has closed." | PRJ-F06.T4 | API |

### PRJ-F07 Project opportunities

| Aspect | Specification |
| --- | --- |
| Objective | Help people find real work to practise on, without turning unpaid labour into a product. |
| Users | Learners, volunteers, maintainers, non-profit bodies, institutions. |
| User story | PRJ-F07.U1 As a learner I want beginner open-source issues that match my skills so that I can make a first contribution.<br>PRJ-F07.U2 As a charity I want to describe a defined task so that a volunteer knows the time it takes.<br>PRJ-F07.U3 As a student I want to find a writer for my project so that the team is complete. |
| Preconditions | Poster is 18 or older and allowed by PRJ-B17. |
| Trigger | "Find a project" or "Post an opportunity". |
| Main flow | 1. The poster chooses collaborator, open-source issue or volunteer work.<br>2. They state the task, outcome, skills, hours a week, end date, place and what the person gets from it.<br>3. Checks run and the post opens.<br>4. People filter and read, and see which of their skills match and which would be new.<br>5. A person sends a short message of interest with chosen projects.<br>6. The poster accepts or declines each by hand.<br>7. An accepted person joins the project as a contributor. |
| Alternative flows | A. Open-source issue: the person goes to the source host; the page records interest only.<br>B. The poster pauses, fills or closes the post; everyone waiting is told.<br>C. The end date passes: the post closes and waiting people are told. |
| Result | A contributor on a project, or a clear answer. |
| Rules | PRJ-B09, PRJ-B17, PRJ-B18 |
| Input | Type, title, task, outcome, skills, hours, dates, place, language, licence or repository, seats, message, chosen projects. |
| Output | List with reasons, decisions, team membership. |
| Permissions | Poster manages. Organization posts need `projects.opportunity.publish`. |
| Validation | Hours 1 to 20 a week (config). End date within 6 months. Task 50 to 3,000 characters. 1 to 10 seats. |
| Errors | For-profit poster: "Unpaid work can't be posted by a company. Post a paid job, internship or brief." with links. |
| Edge cases | An organization loses verification: its posts are paused. A suspected paid role described as volunteering goes to trust review. An issue closes at the host: the post closes at the next check. |
| Depends on | PRJ-F05, PLT-F04. |
| Integrations (INT and event IDs) | INT-35, INT-40, INT-41, INT-47; consumes ORG-V02. |
| Screens / Data / API | PRJ-S10, PRJ-S11, PRJ-S12 / PRJ-E08, PRJ-E10 / PRJ-P42, PRJ-P43, PRJ-P44, PRJ-P45, PRJ-P46, PRJ-P47, PRJ-P48, PRJ-P51 |

| ID | The system must |
| --- | --- |
| PRJ-F07.R1 | Refuse a post from an organization that is not a verified non-profit body or institution. |
| PRJ-F07.R2 | Show hours a week, end date, unpaid status and poster on the list card, not only on the detail page. |
| PRJ-F07.R3 | Order the list by date or by matched skills, state which, and never show a match score. |
| PRJ-F07.R4 | Tell every waiting person the outcome when a post is filled or closed. |
| PRJ-F07.R5 | Accept no more people than there are seats, also under simultaneous decisions. |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRJ-F07.A1 | Given a verified company, when it posts volunteer work, then the post is refused and the paid alternatives are offered. | PRJ-F07.T1 | API |
| PRJ-F07.A2 | Given one seat and two waiting people, when two managers accept different people at once, then one succeeds and one receives 409. | PRJ-F07.T2 | integration |
| PRJ-F07.A3 | Given a post passes its end date with 3 people waiting, when it closes, then each receives one notice. | PRJ-F07.T3 | integration |
| PRJ-F07.A4 | Given a person aged 16, when they open an opportunity address, then the answer is "not found". | PRJ-F07.T4 | security |

