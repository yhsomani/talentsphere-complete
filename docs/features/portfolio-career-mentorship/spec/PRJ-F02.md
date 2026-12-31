# PRJ-F02 Portfolio site

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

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
| Screens / Data / API | PRJ-S01, PRJ-S04, PRJ-S05 / PRJ-E05, PRJ-E09 / PRJ-P12, PRJ-P13, PRJ-P14, PRJ-P15, PRJ-P16, PRJ-P17, PRJ-P18, PRJ-P19, PRJ-P20, PRJ-P21, PRJ-P22, PRJ-P49, PRJ-P53 |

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
| PRJ-F02.R9 | Say before a portfolio or private link is shared that withdrawing it stops later access but cannot undo what was already read |
| PRJ-F02.R10 | Refuse portfolio publishing and private links for an owner under 18, and answer "not found" for any link or page of such an owner (PRJ-B18). |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRJ-F02.A1 | Given a published portfolio with three public projects, when a signed-out visitor opens it, then the sections and projects appear in the owner's order and one view is counted. | PRJ-F02.T1 | E2E |
| PRJ-F02.A2 | Given a private link whose expiry has passed, when it is opened, then the content is not returned and the inactive message is shown. | PRJ-F02.T2 | security |
| PRJ-F02.A3 | Given one of the projects becomes `only_me`, when the public page is opened next, then that project is absent. | PRJ-F02.T3 | integration |
| PRJ-F02.A4 | Given the owner saves two portfolios with the same page name from two devices at once, when both arrive, then one succeeds and the other receives 409 `duplicate`. | PRJ-F02.T4 | API |
| PRJ-F02.A5 | Given the owner opens the page 5 times and one visitor opens it twice within an hour, when counts are read, then the count is 1. | PRJ-F02.T5 | unit |
| PRJ-F02.A6 | Given each theme with the darkest and lightest accepted accent, when the page is checked, then no contrast, heading or focus fault is found. | PRJ-F02.T6 | accessibility |
| PRJ-F02.A7 | Given a new private link / When the person is about to share it / Then the warning of PRJ-F02.R9 is shown | PRJ-F02.T7 | UI |
| PRJ-F02.A8 | Given an owner aged 13 to 17, when they call PRJ-P15 or PRJ-P18 with a private project, or someone opens an older link, then the call is refused with 403, the link answers 404 and no project content is returned. | PRJ-F02.T8 | security |
