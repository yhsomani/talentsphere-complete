# PLT-F10 Connections and developer platform

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

A scope is listed only when an operation requires it (GAP-438). No scope reads a person's data today, so the authorization screen for a person has nothing to grant until such an operation exists.

| Scope | Allows | Needs the person's authorization |
| --- | --- | --- |
| `jobs.write` | Create, change and close own organization's posts | No |
| `applications.stage.write` | Move a stage. A rejection or offer also needs the ID of the person who decided. Not granted until an operation requires it | No |

| Aspect | Specification |
| --- | --- |
| Objective | Let people and organizations connect other systems without giving away passwords or control |
| Users | Partners, organization admins, people who authorize an app |
| User story | PLT-F10.U1 As an organization admin, I create a client and test it with sample data.<br>PLT-F10.U2 As a partner, I receive signed webhooks and replay what I missed.<br>PLT-F10.U3 As a member, I see which apps have access to my data and remove one.<br>PLT-F10.U4 As a developer, I connect my code repository to a project. |
| Preconditions | Verified organization; developer terms accepted; for production, a completed review |
| Trigger | "Create client", "Connect", an authorization request |
| Main flow | 1. The admin creates a client in the sandbox, with name, purpose, contact, redirect addresses and scopes.<br>2. They test with sample data.<br>3. They ask for production; two staff members check purpose, scopes, privacy text and security answers.<br>4. For personal data, the person sees client, data, purpose and end date and agrees or refuses.<br>5. The client calls the API and receives webhooks. |
| Alternative flows | a. **Secret rotation:** two secrets work for up to 7 days.<br>b. **Suspended client:** tokens end at once; the organization sees the reason.<br>c. **Person removes an app:** its tokens end within 1 minute and the client is told by webhook.<br>d. **Outgoing connection** (repository, calendar, learning tool): the person signs in at the other service with the least scope. |
| Result (postconditions) | Working, limited and visible connection |
| Rules (IDs) | PLT-B36, PLT-B37, TRS-B17 |
| Input | Client data, scopes, addresses, endpoint, event types |
| Output | Client ID, secret shown once, tokens, deliveries, usage |
| Permissions | `platform.api_client.manage`, `platform.webhook.manage`, `platform.connector.manage`, `platform.connected_account.manage`; staff `platform.partner.approve` |
| Validation | `https` addresses only, exact match; no private network addresses for webhooks; at most 10 clients and 20 endpoints for an organization (config) |
| Errors (user-visible outcome) | Token of the other service refused: "Reconnect GitHub to refresh this project", with the time of the last good contact |
| Edge cases | The admin who made a client leaves (the client belongs to the organization); a person under 18 (no third-party authorization); a scope removed from the platform; an endpoint that answers slowly |
| Depends on | IDN-F06 |
| Integrations (INT and event IDs) | INT-47, INT-51, INT-53, INT-54; public webhook types are JOB-V01, JOB-V02, JOB-V03, JOB-V04, REC-V01, REC-V04, LRN-V03, CRD-V01, CRD-V02, ORG-V04 |
| Screens / Data / API (IDs) | PLT-S15, PLT-S16, PLT-S17, PLT-S18 / PLT-E13, PLT-E14, PLT-E15, PLT-E16 / PLT-P49, PLT-P50, PLT-P51, PLT-P52, PLT-P53, PLT-P54, PLT-P55, PLT-P56, PLT-P57, PLT-P58, PLT-P59, PLT-P60, PLT-P61, PLT-P62, PLT-P63, PLT-P64, PLT-P65 |

| ID | The system must |
| --- | --- |
| PLT-F10.R1 | Use the authorization code flow with proof key for people and client credentials for organization data; access tokens last 1 hour |
| PLT-F10.R2 | Show a client secret once and store only its hash |
| PLT-F10.R3 | Check on every call client state, scope, organization, the person's authorization and current consent |
| PLT-F10.R4 | Refuse a stage change to rejected or offered without a named member of the organization who made the decision |
| PLT-F10.R5 | Sign each webhook, retry for 24 hours, keep deliveries for 30 days and let the owner replay them |
| PLT-F10.R6 | Refuse webhook addresses that resolve to private or internal networks, at saving and at each delivery |
| PLT-F10.R7 | End tokens within 1 minute of removal, suspension or erasure |
| PLT-F10.R8 | Give each client its usage, errors and limits, and 12 months' notice of a breaking change |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PLT-F10.A1 | Given a client of organization A, when it asks for a post of organization B, then it gets 404 | PLT-F10.T1 | security |
| PLT-F10.A2 | Given a person who removed an app, when the app calls after 1 minute, then it gets 401 and no data | PLT-F10.T2 | integration |
| PLT-F10.A3 | Given an endpoint that fails for 72 hours, when the limit passes, then the subscription is disabled and the admin is told | PLT-F10.T3 | integration |
| PLT-F10.A4 | Given a webhook address that points to an internal address after a name change, when a delivery starts, then it is refused | PLT-F10.T4 | security |
| PLT-F10.A5 | Given an external system that sends "rejected" without a person's ID, when the call arrives, then it is refused with the rule named | PLT-F10.T5 | API |
| PLT-F10.A6 | Given a client in the sandbox, when it calls any operation, then only sample data returns | PLT-F10.T6 | API |
