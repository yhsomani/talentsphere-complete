# COM-F07 Paid memberships

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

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
