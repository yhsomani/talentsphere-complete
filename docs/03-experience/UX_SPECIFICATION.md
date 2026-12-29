# UX specification

This file owns how the product behaves and speaks: principles, interaction patterns, wording, onboarding, personalization, notifications, errors, ethical rules, responsive behaviour and measurement. Structure is in the [information architecture](INFORMATION_ARCHITECTURE.md), visual design in the [design system](DESIGN_SYSTEM.md), default states and form rules in the [screen specifications](SCREEN_SPECIFICATIONS.md), and accessibility in [accessibility](ACCESSIBILITY.md). A rule stated in one of those files is not repeated here.

## 1. Experience principles

| ID | Principle | What it means in a design decision |
| --- | --- | --- |
| UXP-01 | One useful next step | Every screen has at most one primary action. If two seem equal, the screen has two jobs and is split |
| UXP-02 | Say how we know | A claim about a person, job or course shows its source, date and strength. "Unknown" is a valid answer and is shown |
| UXP-03 | The person decides | The system drafts, sorts by a stated rule and explains. It does not send, publish, pay, reject or share by itself |
| UXP-04 | Tell bad news early and plainly | Rejection, failure, delay and cost are said directly, with what comes next |
| UXP-05 | Never lose work | Typed text, uploads and test answers survive errors, sign-out and lost connections |
| UXP-06 | Private until chosen | Before anything becomes visible, the person sees who will see it |
| UXP-07 | Made for the weakest connection and the smallest phone | The core journeys work on a 320 px wide phone and a slow mobile network |
| UXP-08 | Respect attention | No feature may be judged a success because it kept people longer |
| UXP-09 | Same thing, same way | One pattern for one situation. A new pattern needs evidence that the old one fails |
| UXP-10 | Equal access is part of done | A screen that fails the accessibility gate is unfinished |

When principles conflict, the order is: safety and law, UXP-03 and UXP-06, UXP-05, the others.

## 2. Interaction patterns

Screens name the pattern by ID and state only what differs. Components (CMP) are defined in the [design system](DESIGN_SYSTEM.md).

### PAT-01 List and queue

| Aspect | Rule |
| --- | --- |
| Use | Any collection: jobs, applications, courses, cases |
| Behaviour | 25 items, then "Show more" with the count shown so far. No endless scrolling, except in message history. The feed has a clear end: "You're up to date" |
| Order | Stated above the list: "Newest first". When relevance is used, "Why this order?" opens the reason |
| Selection | A whole row opens the record through one real link. Checkboxes are separate |
| Return | Going back restores scroll position, filters and selection |
| New items | "3 new" appears above the list; the list does not move under the person's finger |
| Queue variant | For work lists: oldest deadline first, assignee shown, "Take next" |

### PAT-02 Filters and sort

| Aspect | Rule |
| --- | --- |
| Behaviour | Wide screen: applied at once. Small screen: chosen in a sheet and applied with "Show 24 jobs"; the number updates |
| Visible state | Every active filter is a removable tag above the results, plus "Clear all" |
| No result | Names the filter whose removal brings the most results: "Remove 'Night shift' to see 12 jobs" |
| Unknown values | An item without the information is not hidden silently. A pay filter offers "Include jobs without stated pay" |
| Memory | Filters live in the address. A saved search keeps them (PLT-F03) |
| Limits | At most 6 filters open by default; the rest under "More filters" |

### PAT-03 Form

Field rules are in the [screen specifications](SCREEN_SPECIFICATIONS.md#4-form-fields). In addition: one column; related fields in named groups; only what is needed now; the reason beside any personal question; the primary button is always enabled and explains what is missing when pressed; server errors return to the field that caused them; and values the person already gave are never asked again.

### PAT-04 Multi-step task

| Aspect | Rule |
| --- | --- |
| Use | More than about 8 fields or a decision that changes later fields |
| Behaviour | Steps have names, not only numbers. "Step 2 of 4: Pay and place". Steps already done can be opened again |
| Review | The last step shows everything with "Change" beside each part |
| Leaving | "Save and leave" on every step; the home shows "Continue" |
| Length | 5 steps at most. Optional steps say so and can be skipped |

### PAT-05 Autosave and drafts

| Aspect | Rule |
| --- | --- |
| Behaviour | Saves 2 seconds after typing stops and when a field is left. "Saved 14:32" is shown in text |
| Failure | "Not saved. Your text is kept on this device" and automatic retry |
| Publishing | A draft never becomes public by autosave. Published content is changed as a new draft beside the public version |
| Not used for | Payment, consent, passwords, decisions about people |

### PAT-06 Bulk action

| Aspect | Rule |
| --- | --- |
| Behaviour | Selecting shows a bar: "12 selected", the actions, "Clear". "Select all 87" is a separate, clear choice |
| Preview | Before it runs: how many will change, how many cannot and why |
| Decisions about people | Bulk moves are allowed. Bulk rejection needs one reason per group, a preview of the message, and the name of the person who decides |
| Result | "11 moved, 1 not moved" with the failed one listed and a retry |
| Limit | 100 records at once (config); larger work uses PAT-25 |

### PAT-07 Leaving unsaved work

Only when something would be lost: "Leave without saving? Your changes to 'Weekend nurse' will be lost." Buttons: "Keep editing" (default focus) and "Leave". With autosave there is no question.

### PAT-08 Destructive action

| Level | Example | Protection |
| --- | --- | --- |
| Low, reversible | Remove a saved job | Runs at once, PAT-09 undo |
| Medium | Delete a résumé version, close a job | Confirmation (PAT-10) that names the object and result |
| High, affects others or cannot be undone | Delete an organization, revoke a credential | Consequence list, typed name of the object, step-up (PAT-16), waiting time where stated |

A destructive button never stands beside the primary button without space, is never the default focus, and uses the verb: "Delete résumé".

### PAT-09 Undo

Offered for 10 seconds in a toast that can be reached by keyboard and paused by focus or pointer, and afterwards in the object's history or "Recently deleted" for 30 days where the data allows it. Undo is preferred to asking "Are you sure?". Not offered for sent messages that were read, payments, submissions of tests, or offers; those use PAT-10 before the action. If undo fails or comes too late, a message says that the action still stands, offers to try again where that is safe, and names where the object can be restored.

### PAT-10 Confirmation

The title is the question, the text is the result, the buttons repeat the verb. "Send this offer to Sana Khan? She can accept until 2027-02-14. Changing it later needs a new version." Buttons: "Send offer", "Go back". No confirmation is used for harmless actions. "OK" and "Yes" are not used as button names.

### PAT-11 Upload

| Aspect | Rule |
| --- | --- |
| Before | Types, size and what will happen with the file |
| During | Name, progress in words and bar, cancel, continue after a break, work elsewhere while it runs |
| After | "Checking the file" until the safety scan ends; then a preview |
| Failure | Reason and next step: "This file is 34 MB. The limit is 25 MB. Export a smaller version or share a link" |
| Input ways | File chooser, camera on phones, drag and drop, paste. Drag is never the only way |
| Images | Alternative text is asked with each image, with help on writing it. "This image is decorative" is a choice |

### PAT-12 Scheduling

| Aspect | Rule |
| --- | --- |
| Time zone | Always shown in words: "10:00 to 10:30, India time". When the people are in different zones, both times are shown |
| Choice | Offers free slots as a list by day. A calendar grid is an extra view, not the only one |
| Clash | Says which entry it clashes with, and only to the owner of that entry |
| Taken slot | "Someone took 10:00 just now. The next free times are…" and keeps everything else typed |
| Change | Move and cancel from the message, the calendar entry and the page, with the rule and deadline shown |
| Reminders | 24 hours before, and again 15 minutes before a session or event or 1 hour before an interview (config), with the join link and who will be there |

### PAT-13 Comparison

Up to 4 items side by side on wide screens, 2 on small screens with a chooser. The same rows for all. Missing information says "Not stated". Differences can be shown alone. No overall winner is computed. Used for courses, offers, proposals, plans and candidates. Comparing candidates shows evidence for each requirement, not a sum.

### PAT-14 Device permission prompt

The browser or phone prompt for notifications, camera, microphone or location appears only after the person starts something that needs it, and after one sentence that explains why: "To check your sound before the interview, your browser will ask for the microphone." Refusal leads to another way (phone dial-in, chat, typed place) and is not asked again in that session.

### PAT-15 Consent

| Aspect | Rule |
| --- | --- |
| One purpose, one choice | Purposes are never joined. Nothing optional is on in advance |
| Contents | What data, for what, who receives it, how long, how to withdraw |
| Buttons | "Allow" and "Don't allow" have the same size, style and position weight |
| Refusal | Says what will not work, exactly, and works for everything else |
| Withdrawal | From one page (IDN-F07), in as few steps as giving it |
| Record | Text version, language and time are stored and can be read again |
| Not consent | A notice about processing that is needed for the service is called a notice, not a choice |

### PAT-16 Step-up

Used before changes to security, payout details, data export, deletion, and for sensitive staff work. The person sees why: "Confirm it's you to change your bank account." The task continues exactly where it was. Passkey first, then authenticator, then other enrolled ways. Failure offers recovery without losing what was typed. Not repeated within 10 minutes.

### PAT-17 Payment

| Aspect | Rule |
| --- | --- |
| Before | Item, seller, full price with tax and fees, currency, refund rule, and for a subscription the renewal date, amount and how to cancel, all next to the button |
| Button | States the amount: "Pay ₹1,499" |
| During | "Confirming your payment. Don't pay again." The page can be closed safely |
| Unknown result | "Your bank hasn't confirmed yet. We're checking and will tell you the result. You won't be charged twice." |
| Failure | Reason in plain words if the provider gives one, everything kept, another way to pay |
| After | What was bought, where to find it, receipt, refund rule |
| Never | Items added by the system, countdowns, fees revealed at the last step |

### PAT-18 Explained recommendation and fit

| Aspect | Rule |
| --- | --- |
| Reason | Every suggestion says why in one line: "Because your goal is Data analyst and you have proof of SQL" |
| Sources | Uses only data named in the privacy settings. Never protected characteristics, private messages, or test integrity signals |
| Control | "Not for me", with optional reasons that change later results; "Why this?"; and a switch for all personalised suggestions |
| Fit for a job | One line for each dimension with "Meets", "Partly", "Does not meet" or "Not known", and the reason (JOB-B19). A required skill that nobody has shown is "Not known", never "Does not meet". No percentage, no score, no order, no colour of the whole |
| Same view for both sides | A recruiter sees the same groups and wording as the candidate. No hidden extra |
| Wording | "Not known: no proof shown yet" and not "missing" or "weak". The gap view (CAR-F02) adds its own states and says "We don't know yet" (CAR-B06). Never "you are unlikely to get this job" |
| Applying | Fit never blocks or delays the apply button |

### PAT-19 Promoted label

Paid placement shows the word "Promoted" as text at the start of the item, with "Why am I seeing this?" naming who paid. It has the same card design as others and a visible border on the group. The share is limited: 1 of any 5 consecutive job results (JOB-B22), 1 of 10 items in the feed and never the first there (SOC-B14). A promoted item is never the first item in search results for an organization's or person's name. It never appears in fit explanations, evidence, reviews, tests, messages, safety pages or for accounts under 18.

### PAT-20 Evidence display

| Aspect | Rule |
| --- | --- |
| Always | Level in words, source, date. "Assessed. Skill exam, 2027-03-04" |
| Opening | Shows conditions, issuer, criteria, status, who can see it, and how to dispute it |
| Freshness | Beside the level, as a separate text: "Taken 3 years ago" |
| Expired or revoked | Shown to the owner with the reason. Others see "Expired", or nothing if it was revoked, except on the public check page, which shows "Revoked" |
| Several items | Strongest first, never added up |
| No evidence | "You say you have it" with a way to add proof. No warning colour |

### PAT-21 AI output

| Aspect | Rule |
| --- | --- |
| Label | "Drafted with AI" or "Explained with AI" on the output itself, not only on the button |
| Status | Output is a draft in an editable field. It is used only after the person confirms |
| Sources | Facts about the person link to their own record. A statement without a source is marked "Check this" |
| Control | "Change", "Try again", "Discard", "Report a problem". Discard is as visible as use |
| Before | What data is sent and that it is not used for outside training without separate consent |
| Failure | The manual way is always present on the same screen |
| Blocked | During restricted tests: "AI help is off during this test" |
| Never | Decides about people, invents experience, imitates a person, or claims to understand feelings |

### PAT-22 Status timeline

Shows past, present and expected steps in words with dates, and who acts next: "Example Ltd is reviewing your application. They said they answer by 2027-01-20." If the date passes: "They haven't answered by the date they gave." Internal stages of the employer are mapped to plain ones; the candidate is never told a stage that is not true. History cannot be edited by either side.

### PAT-23 Conflict

Follows the default conflict state. The changed fields are marked and named: "Priya changed 'Pay' 2 minutes ago". Choices: "Keep mine", "Use Priya's", or choose for each field. Nothing is overwritten without a choice. For documents with several authors, a section in use shows who is editing it.

### PAT-24 Offline and weak connection

| Aspect | Rule |
| --- | --- |
| State | A banner says "You're offline. Showing what was saved at 14:32" |
| Works offline | Reading saved lessons, saved jobs, own résumé and applications; writing drafts, notes; answers in tests that allow it |
| Queue | Actions made offline show "Will be sent when you're online" and can be cancelled. Never queued: payments, offers, decisions, consent, deletion |
| Return | Sent once, then confirmed. A conflict uses PAT-23 |
| Weak connection | "Use less data" setting: no autoplay, small images, lower video quality, text versions first. The setting is offered when the network reports that data saving is on |
| Storage | Shown and can be cleared. Nothing is saved for offline use on a device marked as shared |

### PAT-25 Long work

Work over 2 seconds shows progress in words. Work over 10 seconds goes to the background: "We're preparing your file. You can leave this page. We'll tell you when it's ready." A list of running and finished work is under notifications. It can be cancelled if stopping is safe.

### PAT-26 Report and block

Reachable in two steps from every person, message, post, job, course, review and event. The report asks: what is wrong (plain categories), optional details, and whether to block as well. After sending: what happens next, how long it usually takes, and help lines if a person may be in danger. The reported person is not told who reported. Blocking works at once and is silent. No sign-in is needed to report public content.

### PAT-27 Acting for an organization

Every action that speaks for an organization shows the organization's name in the button or beside it, and the record names the person who acted. If the active context cannot do the action but another of the person's contexts can, the page offers to switch; it never switches silently.

### PAT-28 Audience preview

Before publishing, sending an application or changing visibility, the person can see exactly what a named audience will see: public, connections, recruiters, my employer, this employer. The preview uses the same rules as the real page, not a copy of them.

### PAT-29 Optimistic update

| Aspect | Rule |
| --- | --- |
| Allowed | Cheap, reversible actions on the person's own things: save, follow, react, mark read, reorder |
| Never | Payment, application, submission, test answers, sharing, consent, permissions, deletion that cannot be undone |
| While waiting | The new state shows with a quiet pending mark |
| Failure | The old state returns; a message says what did not happen and offers retry |
| Order | A later action on the same item replaces an earlier one still waiting; the service's answer is the truth |

### PAT-30 Loading and change of view

| Aspect | Rule |
| --- | --- |
| Placeholder | A skeleton of the final layout, with space reserved for images, banners and late parts |
| Change of view | No page-wide animation; content replaces the placeholder with at most a `motion.base` fade |
| Wait | As in [screen specifications](SCREEN_SPECIFICATIONS.md), Loading |
| Buttons | Show a working state and accept one press |

### PAT-31 Scroll and history

| Aspect | Rule |
| --- | --- |
| Back and forward | As PAT-01 Return, plus loaded items, open tab and focus |
| New view | Starts at the top with focus on its heading |
| Reload | Restores filters and tab from the address |

### PAT-32 Selection and quick actions

| Aspect | Rule |
| --- | --- |
| Selection | As PAT-06; Shift with arrows or click selects a range |
| Bar | As PAT-06; it never covers content or focus |
| Swipe | Only as a second way; every swipe action is also a visible button or menu item and can be undone |
| Hold to confirm | Only an extra step inside a PAT-10 confirmation, never instead of it or of PAT-08; the action runs on release after the hold; the keyboard way is the confirmation button |

## 3. Content and tone

### 3.1 Voice

We sound like a well-informed colleague: clear, calm, on the person's side, never excited on their behalf. We use "you" for the person and "we" for the platform, and we name organizations and people who act.

| Situation | Tone | Example |
| --- | --- | --- |
| Ordinary | Short and neutral | "Saved." |
| Success that matters | Warm, one sentence | "You have the job at Example Ltd. Congratulations, Sana." |
| Rejection | Direct, kind, useful | "Example Ltd chose another candidate for this role. You reached the interview stage. They shared feedback below." |
| Error | Responsible, practical | "We couldn't save your change. It's kept here. Try again." |
| Money | Exact | "You'll be charged ₹499 every month from 2027-02-01. Cancel any time before then." |
| Safety | Serious, supportive | "You don't have to answer this person. You can block them now." |
| Sanction | Factual, no moral judgement | "We removed your post because it shared another person's phone number (rule 4.2). You can appeal until 2027-01-30." |

### 3.2 Rules

| ID | Rule | Write | Not |
| --- | --- | --- | --- |
| WR-01 | Buttons are a verb and an object and keep the same word through the task | "Publish job" then "Job published" | "Submit", "Done!" |
| WR-02 | One idea in a sentence, about 20 words at most | "Your test starts when you press Start. You have 60 minutes." | A paragraph above the button |
| WR-03 | Say what happened, why if known, what to do | "This link has expired. Ask for a new one." | "Oops! Something went wrong" |
| WR-04 | No blame | "Enter a date after today" | "You entered an invalid date" |
| WR-05 | No internal words | "We couldn't reach the server" with the request ID below | "Error 409 state_conflict" |
| WR-06 | No pressure | "Applications close on 2027-01-20" | "Hurry! Only a few hours left" |
| WR-07 | No invented certainty | "4 of 6 requirements shown" | "Perfect match!" |
| WR-08 | Describe people by what they said about themselves, and only if needed | "Uses a screen reader (added by the candidate)" | "Disabled candidate" |
| WR-09 | Use "they" when pronouns are not stated | "They accepted your offer" | "He/she accepted" |
| WR-10 | Dates in words where space allows, with the year if not the current one; times with zone | "Tuesday 20 January, 10:00, India time" | "20/01" |
| WR-11 | Numbers in the reader's format, amounts with currency | "₹1,20,000" for `en-IN` | "120000" |
| WR-12 | Sentence case everywhere | "Work preferences" | "Work Preferences" |
| WR-13 | Links say where they lead | "Read the refund rules" | "Click here" |
| WR-14 | Explain a rare term at first use | "Notice period (how long you must stay after resigning)" | The term alone |
| WR-15 | No jokes, idioms or exclamation marks in errors, money, rejection or safety | "Payment didn't go through." | "Uh-oh!" |
| WR-16 | "Optional" is written; required is the normal case | "Phone (optional)" | A star without explanation |

Reading level: a person with ten years of schooling understands every core task at first reading. This is checked with readers, not only with a formula.

### 3.3 Messages that must be exact

| Moment | Text pattern |
| --- | --- |
| Application sent | "Sent to {organization}. They can see the {n} items you chose, as they were on {date}. They said they answer by {date}." |
| Application rejected | "{organization} decided not to continue with your application for {job}. {Stage reached}. {Feedback, if shared}. You can apply to them again{ from date, if the post stated a waiting period}." |
| Offer expires | "This offer is open until {date, time, zone}. After that, {organization} may or may not renew it." |
| Test begins | "{minutes} minutes. {What is recorded}. If your connection drops, your answers are kept and the clock {continues or stops}." |
| Integrity review | "We're looking at something unusual in this attempt. This is not a finding that you did something wrong. You can explain what happened." |
| Pay not given | "Pay not given. The employer said: {reason}." |
| Group too small | "Not shown, because fewer than 10 people are in this group." |
| Account deletion | "Your account is hidden now and will be deleted on {date}. Sign in before then to keep it." |

## 4. English and Hindi

| Matter | Rule |
| --- | --- |
| Choice | Asked once at the first visit, by language names in their own script: "English", "हिन्दी". It can be changed from every page footer and in preferences. Never guessed from the place alone |
| Writing | Hindi text is written by a native editor from the message's purpose, not translated word by word. Everyday Hindi (बोलचाल) is preferred to formal, Sanskrit-based words |
| Known English words | Words that people use in English at work stay, in Devanagari: "नौकरी" for job, but "इंटरव्यू", "रिज़्यूमे", "प्रोफ़ाइल". The glossary decides |
| Form of address | आप throughout. Verb forms that need the person's gender are avoided by rewording, for example "आवेदन भेजा गया" |
| Length and height | Layouts allow 40% more length and the greater line height of Devanagari. Text is never cut off in buttons |
| Mixed content | A Hindi interface shows jobs and courses in their original language with a language label. Machine translation is an offer, marked "Translated by machine", with the original one step away |
| Typing | All fields accept both scripts. Search finds Latin spellings of Hindi words ("naukri") and the reverse |
| Numbers and dates | Latin digits in both languages, Indian grouping (1,20,000), month names in the language |
| Voice and screen readers | Every page and every passage in another language carries its language code |
| Legal text | Both versions are published; the text says which version decides (question for counsel) |
| Sorting | By the rules of the language chosen |
| Test | No release of a Hindi screen without review by a native editor and a task test with Hindi readers |

Example pairs for the glossary:

| Meaning | English | Hindi |
| --- | --- | --- |
| Apply | Apply | आवेदन करें |
| Saved | Saved | सेव हो गया |
| Evidence | Evidence | प्रमाण |
| Not shown yet | Not shown yet | अभी नहीं दिखाया गया |
| Try again | Try again | फिर कोशिश करें |
| Offline | You're offline | आप ऑफ़लाइन हैं |

These Hindi texts are proposals for the native editor to confirm. A new language is added by configuration when it has a glossary, an editor, fonts, search support and help articles for the core journeys.

## 5. Onboarding

| Rule | Detail |
| --- | --- |
| Start with the task | A person who came to apply, enrol or accept an invitation does that first. Set-up questions come afterwards |
| Ask little | Name, sign-in method, date of birth, language, agreement to the terms. Everything else later, when it is used |
| One question about intent | "What would you like to do first?" Find work · Learn something · Show my skills · Hire people · Teach or guide others · Just look around. Up to 2 answers (PRO-F01), change at any time, "Skip" is visible |
| First useful result | Within the first session: a profile from a résumé, a goal with its requirements, a started lesson, a saved alert or a drafted job |
| No percentage of completeness | The profile shows the one next addition that would help most and why. It is never a condition for applying |
| No tours over the page | Help appears beside the thing, once, when the person first meets it (PLT-F13) |
| Other people | No upload of contact lists. No messages to anyone without the person's action |
| Organizations | A draft job or course can be made before verification. Verification says documents, time and reason |
| Returning after a pause | A short "What changed while you were away", at most 3 lines |

```mermaid
flowchart TD
  A["Arrives"] --> B{"Has a task?"}
  B -->|"yes: job, course, invitation"| C["Short join form"]
  B -->|"no"| D["Public page"]
  D -->|"wants to act"| C
  C --> E{"Birth date and country accepted?"}
  E -->|"no: under the minimum, or under 18 before teen accounts"| X["Kind refusal, no data kept"]
  E -->|"13 to 17, where teen accounts are on (from R3)"| G["Guardian consent"]
  E -->|"18 or over"| F["Return to the task"]
  F --> H["Task done"]
  H --> I["One question about intent, can be skipped"]
  I --> J["Home with one next step"]
```

Birth date and country are asked first (IDN-B03). The refusal reads: "You can't create an account right now.", with a link to the age policy (IDN-F01). It does not name the accepted age, because that would invite a second try. The policy page states the age for everyone. To prevent repeated attempts with other dates, the device keeps only the fact that the check was failed, for 24 hours (config).

## 6. Personalization

| Matter | Rule |
| --- | --- |
| Based on | Stated goal and interests, saved items, own evidence, chosen language and place. Behaviour is used only with consent |
| Never based on | Religion, caste, health, disability, gender, age, family status, political opinion, private messages, inferred emotion or personality |
| Seen and changed | "What we use for suggestions" lists each source with a switch and "Start again" |
| Off | With personalization off the product stays fully usable: newest first and by stated goal only |
| Mixed in | At least 1 of 5 suggestions (config) is outside the usual pattern and says so: "Something different" |
| Equal chances | Checked by the fairness measures of the recommendation service; differences between groups are reviewed by a person |
| Under 18 | No behavioural personalization. School-chosen and editorial content only |
| Layout | Content is personalised; the place of buttons and menus is not |

## 7. Notification experience

| Class | Examples | Channels by default | Can be turned off |
| --- | --- | --- | --- |
| N1 Security and legal | New sign-in, data request, sanction, terms | In-app and email; SMS where the person chose it | No |
| N2 A person or a date waits | Interview, offer, test, booking, payment problem | In-app, push, email | By channel, one channel must stay |
| N3 Progress | Application status, grading done, file ready | In-app, email if not seen within 4 hours (config) | Yes |
| N4 Social | Comment, connection, answer | In-app; daily digest | Yes, by type |
| N5 Suggestions | Jobs, courses, people, events | Weekly digest, only if the person asked | Off until chosen |

Rules:

1. Quiet hours are 21:00 to 08:00 in the person's zone (config). Only security notices and appointments that begin within 12 hours pass (PLT-B03). People under 18 have quiet hours from 20:00 (PLT-B08).
2. Related items are joined: "5 new answers in 'Tally basics'".
3. One event sends one message in one channel at a time. Reading it in one place clears it in all.
4. The text says who, what and when, and works without opening: "Interview moved to Tuesday 14:00. Confirm?"
5. Locked-screen text never contains sensitive facts. A rejection reads "There is an update on your application".
6. Rejections are not sent at night, and never by push as the first notice.
7. After 4 ignored digests (config) the digest becomes monthly and says so.
8. Every email has the reason ("You get this because…"), a link to that exact setting, and a one-step way to stop.
9. No message exists only to bring a person back. "We miss you" and fake activity are not sent.
10. If delivery fails, the next sign-in shows it, and important items use another channel.

## 8. Errors and recovery

| Type | Behaviour | Example |
| --- | --- | --- |
| Input | At the field, when leaving it and on submit | "Enter the amount as a number, such as 25000" |
| Rule | Names the rule and the way forward | "You already accepted an offer in this placement season. The placement office can release you" |
| Permission | Who can help | "Only an organization owner can do this. Ask Ravi M." |
| Limit | The limit, when it ends, and how to change it | "You've sent 30 invitations this hour. You can send more at 15:20" |
| Conflict | PAT-23 | |
| Provider | Names the kind of service, not the supplier, and says if it is safe to repeat | "The meeting service isn't answering. Join by phone: …" |
| Ours | Says so, keeps the work, gives the request ID | "This is a problem on our side. Your answers are saved. Reference 0192…" |
| Session ended | Sign in on top of the page; the work remains | "Sign in again to continue. Nothing was lost" |
| Not found | Search field and likely places | "This job has closed. Here are 6 similar open jobs" |

Recovery principles: keep what was typed; make repeats safe; offer another way after two failures; offer a person after three; record the failure so support does not ask again. A test, payment or application must always reach a state that the person can check: sent, not sent, or being confirmed.

Service disruption: a banner names the affected area, since when, and the time of the next update. It links to the status page. Deadlines that fall in a disruption of more than 15 minutes (config) are extended for everyone affected, and the extension is announced.

## 9. Trust and safety moments

| Moment | Design |
| --- | --- |
| Is this employer real? | Verification state in words on every job and page, with what was checked and when. "Not verified yet" is shown, not hidden |
| First contact by a stranger | A request, not a message: who, organization, why. Links and files are inactive until accepted |
| Request for money, bank data or documents from a candidate | Warning inside the thread: "Real employers on TalentSphere never ask candidates for payment. Don't send money." With report and block |
| Leaving the platform by a link | The real address is shown. Unsafe links are stopped with a reason |
| Sharing contact details early | A reminder, not a block |
| Moving payment off the platform | Says what protection is lost |
| Meeting in person | Advice on place and informing someone; for interviews, the address from the verified organization page |
| Account takeover signs | Clear message by a second channel, "This wasn't me" as the first button |
| Self-harm or danger | Local help lines, quiet tone, a way to leave quickly, no automatic sanction for asking for help |
| Someone under 18 | Get help is always visible; contact rules cannot be lowered by the young person |
| A sanction | What, which rule, how long, what still works, how to appeal, when an answer comes |
| A mistake by us | We say it, reverse it everywhere, and tell those who were informed before |

## 10. Ethical design rules

These rules forbid designs that work against the person. They also help to meet consumer rules on deceptive design. A reported list of such patterns exists in India's 2023 guidelines; counsel confirms which duties apply.

| ID | We never | Instead |
| --- | --- | --- |
| ED-01 | Invent urgency or scarcity | Real dates only. Seats left only for a real capacity limit, from live data |
| ED-02 | Add anything to an order | The order holds only what the person chose |
| ED-03 | Shame a refusal ("No, I don't want to succeed") | "No thanks" |
| ED-04 | Make leaving harder than joining | Cancel in the same channel and at most the same number of steps as buying. One offer to stay at most, which can be skipped |
| ED-05 | Hide cost until late | Full price from the first price shown |
| ED-06 | Ask again and again | A refused optional request is not repeated for 90 days (config), unless the person starts it |
| ED-07 | Dress an advertisement as content | PAT-19 |
| ED-08 | Give two choices unequal weight when one benefits us | Equal buttons for consent, sharing and upgrades |
| ED-09 | Start a paid plan silently after a trial | A trial ends on the free plan unless the buyer chose to continue, with reminders 3 days and 1 day before (PAY-F04.R6). No payment method is asked for a trial (PAY-B09) |
| ED-10 | Use streaks, loss or public comparison to create anxiety | Own progress only. Rankings are opted into (EVT-F08) |
| ED-11 | Measure or reward time spent | Measure tasks done |
| ED-12 | Tell a person that others viewed or applied in order to press them | Facts that help a decision, on request, with the privacy floor |
| ED-13 | Use hard language for rights ("may impact your experience") | Exact results |
| ED-14 | Autoplay sound, or play the next item without a choice | Play on request |
| ED-15 | Take advantage of a weak moment, such as selling a course inside a rejection | Rejection messages hold no paid offers. Help can be opened by the person |
| ED-16 | Hide the way to a human | Help is on every screen; the third failure offers a person |

### Checklist before release

A designer and a person outside the team answer each question. One "no" stops the release.

1. Can the person say what will happen before pressing the button?
2. Is the cost complete on this screen?
3. Are "yes" and "no" equally easy to see and to press?
4. Is everything optional turned off at first?
5. Can the action be undone, or is it clearly said that it cannot?
6. Is stopping as easy as starting?
7. Is each number, date and quantity true at this moment?
8. Is paid content marked in words?
9. Would the text be acceptable if a newspaper printed it beside our name?
10. Does it still treat fairly a person who is tired, in a hurry, reads slowly or uses a small phone?
11. Does the success measure of this feature reward a good result for the person?
12. If the person is 13 to 17: is it needed, safe and free of pressure?

### 10.1 Review record for commercial and consent journeys

Before public release, the checklist above is completed for each relevant journey and surface, not just once for the product. The review covers pricing, paid enrolment or promotion, trial and renewal terms where offered, cancellation and refund, consent and withdrawal, sharing controls, optional upgrades, and marketing preferences. It covers desktop and mobile layouts and every supported launch language.

The reviewer must not be the sole designer or delivery owner of the journey. The record contains:

- journey and surface inventory, actor and jurisdiction;
- the default selection/state and the visible price, renewal, cancellation, refund and data-use terms;
- the path to decline, withdraw, cancel, export or request human help, including its steps and required effort;
- screenshots or reproducible steps for the relevant states, including error and empty states;
- answers to all twelve questions above, findings with severity, accountable owner, due date and closure evidence;
- reviewer identity/role, decision, review date and the version of the journey reviewed.

A journey does not pass with an unanswered checklist item or unresolved high-impact finding. Re-review after a material change to price, consent purpose, default, cancellation path, audience, interaction or localization. Store the record with the release evidence; do not claim the review is complete before it has actually occurred.

## 11. Empty states and responsive behaviour

### 11.1 Empty states

| Kind | Contents | Example |
| --- | --- | --- |
| First use | What belongs here, benefit, one action | "Your applications will be listed here, with their real status. Find jobs" |
| All done | Calm statement, no new task | "No candidate is waiting for you" |
| No match | What was searched, best filter to remove, alert | "No jobs for 'welder' within 10 km. 14 within 50 km" |
| Not enough data | What is needed | "Not enough data yet. We show pay when at least 10 people have reported it" |
| No permission | Not an empty state; use the permission state | |
| Failed to load | Not an empty state; use the error state | |

A drawing may be used in first-use states only, at most one a screen, hidden from screen readers. Sample data is never mixed with real data; a "Try with an example" mode is clearly marked and can be removed in one step.

### 11.2 Responsive behaviour

Layout changes are defined by the templates in the [screen specifications](SCREEN_SPECIFICATIONS.md#2-layout-templates). In addition:

| Matter | Small (under 640 px) | Medium (640 to 1024 px) | Wide (over 1024 px) |
| --- | --- | --- | --- |
| Smallest supported | 320 CSS px, without sideways scrolling except for tables, code and boards | | |
| Tables | Rows become cards with labels; a wide table can still be opened | Important columns, others in the row | Full table |
| Primary action | Fixed at the bottom, above the keyboard, never covering content or focus | In the flow | In the flow or side column |
| Dialogs | Full-height sheet with a visible close button | Centred | Centred |
| Hover | Nothing depends on hover | Same | Extra information may also appear on hover, never only there |
| Input | Right keyboard type, autofill and paste allowed everywhere, codes included | Same | Keyboard shortcuts listed under `?` |
| Text size | Follows the system setting; layout holds at 200% text size | Same | Same |
| Orientation | Both work | Both | — |
| Density | Comfortable only | Comfortable | Comfortable or compact for tables and boards, chosen by the person |

Everything can be done on a phone. Five tasks tell the person that a larger screen is easier and still allow it: code editing, course authoring, pipeline boards, bulk imports, assessment building.

Performance as part of the experience: page frame visible at once, response to a tap within 100 ms, and content priority over decoration. Budgets are owned by the [non-functional requirements](../01-product/NFR.md).

## 12. Measurement and research

### 12.1 What we measure

| Measure | Definition | Used for |
| --- | --- | --- |
| Task success | Share of people who complete a stated task without help | Every core task, before and after release |
| Time on task | Median time for those who succeed. Shorter is better for forms and longer may be better for learning | Comparing versions |
| Error rate | Failed submits, reversals within a minute, and repeated actions per task | Finding unclear steps |
| Single ease question | "How easy was this?" 1 to 7, asked after a task, at most once in 30 days per person | Trends |
| Understanding | Share who can say correctly who sees their data, what they pay, what happens next | Consent, visibility, payment, tests |
| Recovery | Share who finish after an error | Error design |
| Accessible success | Task success for people using assistive technology, reported separately | Release gate |
| Regret | Undo, refund, deletion, setting reversed within 7 days | Ethical rules |
| Fairness of experience | The same measures by language, device class and connection | Design priorities |

We do not use time spent, number of visits or number of notifications opened as success measures. Behavioural figures come only from people who agreed to analytics (PLT-F09), and reports say what share that is. Accounts under 18 are never included.

### 12.2 Usability test plan

| Item | Plan |
| --- | --- |
| Before building | Prototype test of each main journey with 5 to 8 people from its segment; change; repeat until the target is met |
| Before each release | Task test with at least 20 people over the release's journeys, at least one third on entry-level Android phones, one third in Hindi, and at least 5 people who use assistive technology |
| After release | A monthly test of the weakest task; a yearly test of the ten core tasks for comparison |
| Recruiting | All segments in [user journeys](../01-product/USER_JOURNEYS.md); people outside technology at least half; smaller towns included; paid fairly; consent for recording |
| Under 18 | With guardian and school agreement, an adult present, no recording of faces |
| Moderators | Do not test with people whom they manage or teach. Employers and candidates are tested apart |
| Output | Problem, seriousness 1 to 4, evidence, owner, decision. Seriousness 4 stops a release |

### 12.3 Core tasks and starting targets

Targets are assumptions until a first baseline exists.

| Task | Journey | Success target | Other target |
| --- | --- | --- | --- |
| Join and return to the job | UJ-03 | 95% | Median under 2 minutes |
| Create a profile from a résumé and correct it | UJ-03 | 90% | — |
| Explain why a job fits and what is not shown | UJ-03 | 85% | Correct answer in own words |
| Apply from a phone | UJ-27 | 90% | Median under 6 minutes with an existing profile |
| Say what the employer will see | UJ-03 | 90% | — |
| Find out the real status of an application | UJ-03 | 95% | Under 30 seconds |
| Hide the profile from an employer and check it | UJ-05 | 90% | — |
| Publish a first job | UJ-14 | 85% | Median under 15 minutes, without verification time |
| Compare four candidates and record a decision with a reason | UJ-14 | 85% | — |
| Start, lose connection and finish a test | UJ-06 | 95% | No lost answer |
| Book and move a mentor session | UJ-10 | 90% | Correct time understood by all |
| Buy a course and state the refund rule | UJ-08 | 90% | — |
| Give and withdraw a consent | UJ-22 | 90% | Withdrawal no slower than giving |
| Report a message and block the sender | UJ-23 | 95% | Under 1 minute |
| Download data and delete the account | UJ-25 | 90% | — |

### 12.4 Experiments

An experiment needs a question, a success measure from 12.1, a limit that stops it, an end date and an owner. Price differences between similar people, safety features, consent texts that favour one answer, fit explanations and hiring decisions are never subjects of an experiment. People under 18 are never included. Results are recorded even when nothing changed.
