# SOC-F08 Topics, mentions and hashtags

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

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
