# Business rules

This file owns the rules that bind every domain. Rules for one domain (`LRN-B01`, `REC-B04`) stand with its features in the [feature specifications](../features/README.md). A domain rule may be stricter than a general rule, never looser. Where a rule holds a number marked (config), staff can change it under TRS-F07 with a second person's approval.

## 1. People and consent

| ID | Rule | Reason |
| --- | --- | --- |
| GEN-B01 | One person has one account. Work for an organization happens through membership, never a shared sign-in | Accountability, and the person keeps their record |
| GEN-B02 | An organization never owns a personal account. When membership ends, access to organization data ends at once and personal data stays with the person | A career outlasts a job |
| GEN-B03 | Personal data is used only for a stated purpose. A new purpose needs a new notice and, where it rests on consent, a new choice | Trust and law |
| GEN-B04 | Refusing optional consent never blocks an unrelated feature | Consent must be free |
| GEN-B05 | Withdrawal of consent stops further downstream/processor use within 24 hours (config), while search and visibility hiding apply within 10 seconds (`NFR-PERF-08`). It does not undo what was lawful before, and the person is told what stays and why | Clear effect |
| GEN-B06 | Until R3, an account needs an age of 18 or more. From R3, 13 to 17 need verified guardian consent. Under 13 is refused | Protection of children |
| GEN-B07 | A person under 18 has a private profile, is not in people search, is not recruited, gets no behavioural recommendations and cannot be written to by adults outside a shared institution, course or supervised booking | Protection of children |
| GEN-B08 | Blocking works in both directions, at once and in every domain, except where a legal or contractual duty needs a neutral channel | Safety |

## 2. Evidence and claims

| ID | Rule | Reason |
| --- | --- | --- |
| GEN-B10 | Every shown claim has one of five evidence levels, E0 to E4, and a source | Proof over claims |
| GEN-B11 | Only SKL records evidence, and only from a registered event or a verified document | One truth |
| GEN-B12 | Taking part is not proof of skill. Course completion or attendance alone is E1 at most | Honest signals |
| GEN-B13 | Revoked evidence stops counting on every surface within 5 minutes (config), and organizations that relied on it in an open application are told | Integrity |
| GEN-B14 | Payment never changes a level, a verification result, a review or a fit explanation | Credibility is not for sale |
| GEN-B15 | Missing or old evidence is shown as "not shown" or "last proved on", never as a lack of ability | Dignity |
| GEN-B16 | A person may hide any evidence. Hiding is not revealed to others, except where they were asked a direct question in an application | Ownership |

## 3. Decisions about people

| ID | Rule | Reason |
| --- | --- | --- |
| GEN-B20 | A named, authorized person makes each decision to reject, offer, sanction, suspend or verify, and each fail that rests on judgement or suspicion. A closed test may be scored by its published key; the person can always ask for a human review | Accountability |
| GEN-B21 | Computed advice shows its factors, its unknowns and its date, and may not be the only recorded reason | Explainability |
| GEN-B22 | Protected characteristics, and known stand-ins for them, are not inputs to matching, ranking or screening | Fairness |
| GEN-B23 | A person affected by a decision gets the outcome, the reason in plain words, and the way to contest it | Fair process |
| GEN-B24 | The person who made a decision does not decide the appeal against it | Fair process |
| GEN-B25 | An integrity or fraud signal opens a review. It is never a finding | Anomaly is not guilt |
| GEN-B26 | Temporary protective limits may be automatic. They last at most 72 hours (config) without a human decision. Two named exceptions: a job post held before publication stays unpublished until a named person decides (JOB-B07), and the block on sessions with people under 18 after a safeguarding report about a mentor has no automatic end and stays until a named person with `mentorship.safeguarding.handle` decides (MNT-B20) | Safety without automatic punishment |

## 4. Organizations and access

| ID | Rule | Reason |
| --- | --- | --- |
| GEN-B30 | An organization must be verified before it publishes jobs, contacts candidates, issues credentials or receives money | Trust |
| GEN-B31 | Data of one organization is never visible to another without an agreement recorded in the product | Tenancy |
| GEN-B32 | A person acts in one context at a time. Permissions of several contexts are never added together | Prevents accidental power |
| GEN-B33 | Access that nobody granted is denied | Safe default |
| GEN-B34 | An organization always has at least one active owner | Continuity |
| GEN-B35 | Nobody approves their own request, pays themselves, grades themselves, reviews their own work or moderates their own content | Conflict of interest |
| GEN-B36 | Staff see personal data only for a recorded reason, for a limited time, and the person can see that it happened, unless law forbids telling them | Oversight |

## 5. Money

| ID | Rule | Reason |
| --- | --- | --- |
| GEN-B40 | The full price, tax, renewal date and refund rule are shown before payment | Fair dealing |
| GEN-B41 | Terms of a sale are fixed at the moment of sale: price, commission, tax treatment and refund rule | No later surprises |
| GEN-B42 | Access follows confirmed payment state from the provider, not the browser | Integrity |
| GEN-B43 | The ledger is only added to. A mistake is corrected by a reversing entry | Traceable books |
| GEN-B44 | Cancelling takes no more steps than subscribing | No dark patterns |
| GEN-B45 | The platform does not hold customers' money. A licensed partner does | Law and safety |
| GEN-B46 | Promoted content is labelled "Promoted" wherever it appears | Honesty |
| GEN-B47 | When the platform withdraws something that was paid for, the buyer is refunded for the part not delivered | Fairness |

## 6. Content and communication

| ID | Rule | Reason |
| --- | --- | --- |
| GEN-B50 | The author keeps ownership and gives a licence that is limited to running the service | Ownership |
| GEN-B51 | Nothing is posted, sent or shared in a person's name without a direct action by that person | Consent |
| GEN-B52 | An edited public item shows that it was edited. Replies keep their meaning because earlier text can be opened | Honesty |
| GEN-B53 | Content that AI produced and that is published without substantial change is labelled. Realistic synthetic media is always labelled | Honesty |
| GEN-B54 | Messages that are not essential respect consent, channel choice, quiet hours and frequency limits | Respect |
| GEN-B55 | The name or logo of a customer, partner or other organization is shown only with its recorded permission, or where the law allows naming it | Honesty, rights of others |
| GEN-B56 | Every public or in-product claim has a named owner and kept proof. A certification or audit result, including SOC 2 and ISO, is claimed only while a current report covers the claim. The platform never invents, buys or alters a review or testimonial | Honesty |
| GEN-B57 | Personal or organization data trains or evaluates a model only with a lawful basis, the permission of any contract that covers it and, where required, the person's separate consent | Consent, trust |
| GEN-B58 | A published service commitment names its measure, period, exclusions and remedy, and is not higher than what measurement has shown | Honesty |

## 7. Records

| ID | Rule | Reason |
| --- | --- | --- |
| GEN-B60 | Every consequential change is written to the audit log in the same transaction | Accountability |
| GEN-B61 | Erasure is complete only when every domain has confirmed it | Data rights |
| GEN-B62 | Data that law requires is kept apart, reduced to what is needed, and removed when the duty ends | Law and minimal data |
| GEN-B63 | A figure about a group is shown only when the group has at least 10 people (config, never lower than 10), and smaller parts cannot be worked out by subtraction | Privacy |
| GEN-B64 | A repeated request has the effect of one | Reliability |

## 8. When rules meet

1. Law comes first, then safety of a person, then privacy, then a contract, then convenience.
2. The stricter of two applicable rules holds.
3. A conflict that this order does not settle is recorded as an open decision, and the action is refused until it is settled.
