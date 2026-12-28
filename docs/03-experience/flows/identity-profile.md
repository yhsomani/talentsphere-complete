# Screen Flows — Identity and Professional Profile (IDN / PRO)

**Status:** DRAFT · 40 source-derived first-pass screen diagrams · documentation-only.  
**Authority:** [Canonical screen specifications](../screens/identity-profile.md), [Access Control](../../02-architecture/ACCESS_CONTROL.md), [Information Architecture](../INFORMATION_ARCHITECTURE.md), [IDN/PRO feature specification](../../01-product/features/identity-profile.md).  
**Validation:** Draft diagrams visualize the source fields and route relationships. They are not VALIDATED until permissions, action contracts, all destinations, business-rule references, state transitions and Mermaid rendering are audited.

## Module-level maps

### IDN module map

```mermaid
flowchart TD
  IDN_S01["IDN-S01 Join"]
  IDN_S02["IDN-S02 Confirm contact"]
  IDN_S03["IDN-S03 Sign in"]
  IDN_S04["IDN-S04 Second step"]
  IDN_S05["IDN-S05 Recover account"]
  IDN_S06["IDN-S06 Security settings"]
  IDN_S07["IDN-S07 Sessions and activity"]
  IDN_S08["IDN-S08 Join two accounts"]
  IDN_S09["IDN-S09 Contexts and capabilities"]
  IDN_S10["IDN-S10 Roles"]
  IDN_S11["IDN-S11 Role editor"]
  IDN_S12["IDN-S12 Member access"]
  IDN_S13["IDN-S13 Delegate my work"]
  IDN_S14["IDN-S14 Privacy centre"]
  IDN_S15["IDN-S15 My data"]
  IDN_S16["IDN-S16 Delete account"]
  IDN_S17["IDN-S17 Guardian consent"]
  IDN_S18["IDN-S18 Guardian home"]
  IDN_S19["IDN-S19 Waiting for guardian"]
  IDN_S20["IDN-S20 Now you are 18"]
  IDN_S21["IDN-S21 Enterprise sign-in"]
  IDN_S22["IDN-S22 User sync"]
  IDN_S23["IDN-S23 Organization sign-in"]
  IDN_S24["IDN-S24 Account status"]
  IDN_S01 --> IDN_S02
  IDN_S01 --> IDN_S03
  IDN_S02 --> PRO_S01
  IDN_S02 --> IDN_S19
  IDN_S03 --> IDN_S04
  IDN_S03 --> IDN_S05
  IDN_S03 --> IDN_S23
  IDN_S03 --> IDN_S24
  IDN_S05 --> IDN_S06
  IDN_S06 --> IDN_S07
  IDN_S06 --> IDN_S08
  IDN_S07 --> IDN_S05
  IDN_S08 --> IDN_S06
  IDN_S10 --> IDN_S11
  IDN_S10 --> IDN_S12
  IDN_S11 --> IDN_S10
  IDN_S12 --> IDN_S11
  IDN_S14 --> IDN_S15
  IDN_S14 --> PRO_S08
  IDN_S15 --> IDN_S16
  IDN_S16 --> IDN_S24
  IDN_S17 --> IDN_S01
  IDN_S17 --> IDN_S03
  IDN_S17 --> IDN_S18
  IDN_S18 --> IDN_S17
  IDN_S19 --> PRO_S01
  IDN_S20 --> PRO_S08
  IDN_S21 --> IDN_S22
  IDN_S23 --> IDN_S06
  IDN_S24 --> IDN_S05
  IDN_S24 --> IDN_S15
```

### PRO module map

```mermaid
flowchart TD
  PRO_S01["PRO-S01 Welcome"]
  PRO_S02["PRO-S02 My profile"]
  PRO_S03["PRO-S03 Entry form"]
  PRO_S04["PRO-S04 Import a file"]
  PRO_S05["PRO-S05 Review import"]
  PRO_S06["PRO-S06 Résumés"]
  PRO_S07["PRO-S07 Résumé editor"]
  PRO_S08["PRO-S08 Visibility"]
  PRO_S09["PRO-S09 View as"]
  PRO_S10["PRO-S10 Person page"]
  PRO_S11["PRO-S11 Public page settings"]
  PRO_S12["PRO-S12 Work preferences"]
  PRO_S13["PRO-S13 Recommendations"]
  PRO_S14["PRO-S14 Write a recommendation"]
  PRO_S15["PRO-S15 Profile analytics"]
  PRO_S16["PRO-S16 Languages"]
  PRO_S02 --> PRO_S03
  PRO_S02 --> PRO_S04
  PRO_S02 --> PRO_S08
  PRO_S02 --> PRO_S11
  PRO_S02 --> PRO_S13
  PRO_S02 --> PRO_S15
  PRO_S02 --> PRO_S16
  PRO_S03 --> PRO_S02
  PRO_S04 --> PRO_S05
  PRO_S05 --> PRO_S02
  PRO_S06 --> PRO_S07
  PRO_S06 --> PRO_S04
  PRO_S07 --> PRO_S06
  PRO_S08 --> PRO_S09
  PRO_S08 --> PRO_S11
  PRO_S10 --> PRO_S14
  PRO_S11 --> PRO_S10
  PRO_S12 --> PRO_S09
  PRO_S12 --> IDN_S14
  PRO_S13 --> PRO_S14
  PRO_S14 --> PRO_S13
  PRO_S15 --> PRO_S08
  PRO_S16 --> PRO_S09
```

## Individual screen flows

### FLOW-IDN-S01 — IDN-S01: Join

**Source:** [IDN-S01 specification](../screens/identity-profile.md#idn-s01-join)  
**Purpose:** Start one account after the age and country check  
**Access:** Visitor; a signed-in person is sent home  
**Entry/navigation:** Any 'Join', an action that needs an account, an invitation / IDN-S02, IDN-S03  
**Route:** /join · **Features:** IDN-F01 · **Actions:** Continue: IDN-P01, IDN-P02. Provider: IDN-P07, IDN-P08. Enterprise address: IDN-P76  
**Inputs:** 7 field(s) documented in source; The page never says which age is accepted  
**States:** Refusal page: 'You can't create an account right now.' with links to the age policy and public pages; no retry button. Country closed: 'TalentSphere is not open in your country yet.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: Any 'Join', an action that needs an account, an invitation / IDN-S02, IDN-S03"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["IDN-S01 — Join"]
  SCREEN --> ACT["User action: Continue: IDN-P01, IDN-P02. Provider: IDN-P07, IDN-P08. Enterprise address: IDN-P76"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: Refusal page: 'You can't create an account right now.' with links to the age policy and public pages; no retry button. Country closed: 'TalentSph"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: IDN-S02, IDN-S03"]
  SCREEN --> BACK["Back/cancel to prior safe context"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to IDN-S01; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-IDN-S02 — IDN-S02: Confirm contact

**Source:** [IDN-S02 specification](../screens/identity-profile.md#idn-s02-confirm-contact)  
**Purpose:** Prove the contact and set the first way to sign in  
**Access:** Visitor with an open registration in this browser  
**Entry/navigation:** IDN-S01 / PRO-S01, the page the person came from, or IDN-S19  
**Route:** /join/confirm · **Features:** IDN-F01 · **Actions:** Confirm: IDN-P03. Send again: IDN-P04. Passkey: IDN-P06. 'Change address' returns to IDN-S01 with answers kept  
**Inputs:** 2 field(s) documented in source; Field-level constraints are in the screen specification.  
**States:** Always 'We sent a message to a…@example.com', also when the address has an account. Code used up: 'Ask for a new code'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: IDN-S01 / PRO-S01, the page the person came from, or IDN-S19"]
  ENTRY --> LOAD["Load public/visitor-accessible content"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["IDN-S02 — Confirm contact"]
  SCREEN --> ACT["User action: Confirm: IDN-P03. Send again: IDN-P04. Passkey: IDN-P06. 'Change address' returns to IDN-S01 with answers kept"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: Always 'We sent a message to a…@example.com', also when the address has an account. Code used up: 'Ask for a new code'"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: PRO-S01, IDN-S19"]
  SCREEN --> BACK["Back/cancel: IDN-S01"]
```

### FLOW-IDN-S03 — IDN-S03: Sign in

**Source:** [IDN-S03 specification](../screens/identity-profile.md#idn-s03-sign-in)  
**Purpose:** Let the owner in  
**Access:** Everyone  
**Entry/navigation:** Header, protected links, ended session / IDN-S04, IDN-S05, IDN-S23, IDN-S24, the wanted page  
**Route:** /sign-in?next= · **Features:** IDN-F02 · **Actions:** IDN-P05, IDN-P06, IDN-P04, IDN-P07, IDN-P08, IDN-P76  
**Inputs:** 4 field(s) documented in source; next only to platform paths  
**States:** 'Those details don't match. Try again or recover your account.' Provider down: '{provider} sign-in isn't answering. Use another way.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: Header, protected links, ended session / IDN-S04, IDN-S05, IDN-S23, IDN-S24, the wanted page"]
  ENTRY --> LOAD["Load public/visitor-accessible content"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["IDN-S03 — Sign in"]
  SCREEN --> ACT["User action: IDN-P05, IDN-P06, IDN-P04, IDN-P07, IDN-P08, IDN-P76"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: 'Those details don't match. Try again or recover your account.' Provider down: '{provider} sign-in isn't answering. Use another way.'"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: IDN-S04, IDN-S05, IDN-S23, IDN-S24"]
  SCREEN --> BACK["Back/cancel to prior safe context"]
```

### FLOW-IDN-S04 — IDN-S04: Second step

**Source:** [IDN-S04 specification](../screens/identity-profile.md#idn-s04-second-step)  
**Purpose:** Fresh proof (PAT-16)  
**Access:** Person who passed the first step, or a signed-in person  
**Entry/navigation:** IDN-S03, any +SU action / the wanted page, or the same action continued  
**Route:** /sign-in/second-step; as a dialog it has no address · **Features:** IDN-F02, IDN-F03 · **Actions:** IDN-P09, IDN-P10  
**Inputs:** 1 field(s) documented in source; Field-level constraints are in the screen specification.  
**States:** No second factor yet: 'Set up a second step first' and a way to IDN-S06 that returns here

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: IDN-S03, any +SU action / the wanted page, or the same action continued"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["IDN-S04 — Second step"]
  SCREEN --> ACT["User action: IDN-P09, IDN-P10"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: No second factor yet: 'Set up a second step first' and a way to IDN-S06 that returns here"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Source does not give an explicit screen ID destination; record OPEN mapping"]
  SCREEN --> BACK["Back/cancel: IDN-S03"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to IDN-S04; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-IDN-S05 — IDN-S05: Recover account

**Source:** [IDN-S05 specification](../screens/identity-profile.md#idn-s05-recover-account)  
**Purpose:** Get the owner back in, and let the owner stop others  
**Access:** Anyone  
**Entry/navigation:** IDN-S03, a security notice / IDN-S06 after success  
**Route:** /recover, /recover/{recoveryId}, /recover/cancel · **Features:** IDN-F04 · **Actions:** IDN-P27, IDN-P04, IDN-P28, IDN-P29, IDN-P30  
**Inputs:** 5 field(s) documented in source; As IDN-S02  
**States:** Waiting: 'To protect this account we wait until 12 January, 10:30. We told every contact on it. You can close this page.' No proof: 'We can't return this account without proof. Our support team can't either.' Cancel page: 'Stopped. Check your sign-in methods n

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: IDN-S03, a security notice / IDN-S06 after success"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["IDN-S05 — Recover account"]
  SCREEN --> ACT["User action: IDN-P27, IDN-P04, IDN-P28, IDN-P29, IDN-P30"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: Waiting: 'To protect this account we wait until 12 January, 10:30. We told every contact on it. You can close this page.' No proof: 'We can't ret"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: IDN-S06"]
  SCREEN --> BACK["Back/cancel: IDN-S03"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to IDN-S05; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-IDN-S06 — IDN-S06: Security settings

**Source:** [IDN-S06 specification](../screens/identity-profile.md#idn-s06-security-settings)  
**Purpose:** Manage sign-in methods, contacts and the second step  
**Access:** Signed-in person; changes need step-up  
**Entry/navigation:** Person menu, security notice, duty banner / IDN-S07, IDN-S08  
**Route:** /settings/security · **Features:** IDN-F03 · **Actions:** IDN-P15, IDN-P16, IDN-P17, IDN-P18, IDN-P19, IDN-P20, IDN-P23, IDN-P24, IDN-P25, IDN-P26, IDN-P10  
**Inputs:** 5 field(s) documented in source; Field-level constraints are in the screen specification.  
**States:** Hold after recovery: 'You can change contacts again from 14 January, 09:00.' Last method: 'Add another way to sign in before you remove this one.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: Person menu, security notice, duty banner / IDN-S07, IDN-S08"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["IDN-S06 — Security settings"]
  SCREEN --> ACT["User action: IDN-P15, IDN-P16, IDN-P17, IDN-P18, IDN-P19, IDN-P20, IDN-P23, IDN-P24, IDN-P25, IDN-P26, IDN-P10"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: Hold after recovery: 'You can change contacts again from 14 January, 09:00.' Last method: 'Add another way to sign in before you remove this one."]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: IDN-S07, IDN-S08"]
  SCREEN --> BACK["Back/cancel to prior safe context"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to IDN-S06; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-IDN-S07 — IDN-S07: Sessions and activity

**Source:** [IDN-S07 specification](../screens/identity-profile.md#idn-s07-sessions-and-activity)  
**Purpose:** See and end sessions; answer alerts  
**Access:** Signed-in person; one alert can be answered from a notice link without signing in  
**Entry/navigation:** IDN-S06, notice / IDN-S05 after 'This wasn't me'  
**Route:** /settings/security/activity · **Features:** IDN-F02, IDN-F03 · **Actions:** IDN-P11, IDN-P12, IDN-P13, IDN-P21, IDN-P22  
**Inputs:** 0 field(s) documented in source; Field-level constraints are in the screen specification.  
**States:** Activity empty: 'Sign-ins and security changes of the last 180 days will be listed here.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: IDN-S06, notice / IDN-S05 after 'This wasn't me'"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["IDN-S07 — Sessions and activity"]
  SCREEN --> ACT["User action: IDN-P11, IDN-P12, IDN-P13, IDN-P21, IDN-P22"]
  ACT --> PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: Activity empty: 'Sign-ins and security changes of the last 180 days will be listed here.'"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: IDN-S05"]
  SCREEN --> BACK["Back/cancel: IDN-S06"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to IDN-S07; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-IDN-S08 — IDN-S08: Join two accounts

**Source:** [IDN-S08 specification](../screens/identity-profile.md#idn-s08-join-two-accounts)  
**Purpose:** End up with one account, with nothing lost by surprise  
**Access:** Signed-in adult or minor with step-up  
**Entry/navigation:** IDN-S06 when a contact is in use, help / IDN-S06  
**Route:** /settings/security/join-accounts · **Features:** IDN-F03 · **Actions:** Prove: IDN-P05, IDN-P09. Preview and confirm: IDN-P60  
**Inputs:** 1 field(s) documented in source; Proofs not older than 10 minutes  
**States:** Staff needed: 'Both accounts have a history. Our staff will join them and may ask you questions. Both keep working until then.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: IDN-S06 when a contact is in use, help / IDN-S06"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["IDN-S08 — Join two accounts"]
  SCREEN --> ACT["User action: Prove: IDN-P05, IDN-P09. Preview and confirm: IDN-P60"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: Staff needed: 'Both accounts have a history. Our staff will join them and may ask you questions. Both keep working until then.'"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: IDN-S06"]
  SCREEN --> BACK["Back/cancel: IDN-S06"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to IDN-S08; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-IDN-S09 — IDN-S09: Contexts and capabilities

**Source:** [IDN-S09 specification](../screens/identity-profile.md#idn-s09-contexts-and-capabilities)  
**Purpose:** Change for whom one acts; add or end capabilities; edit account basics  
**Access:** Signed-in person  
**Entry/navigation:** Header, person menu / home of the chosen context, application pages of LRN, MNT, FRL  
**Route:** Switcher CMP-46 in the header; page /settings/account · **Features:** IDN-F05 · **Actions:** IDN-P31, IDN-P84, IDN-P32, IDN-P33, IDN-P34, IDN-P35, IDN-P36  
**Inputs:** 6 field(s) documented in source; Field-level constraints are in the screen specification.  
**States:** Closed context: 'You no longer have access to Acme Ltd since 3 January.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: Header, person menu / home of the chosen context, application pages of LRN, MNT, FRL"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["IDN-S09 — Contexts and capabilities"]
  SCREEN --> ACT["User action: IDN-P31, IDN-P84, IDN-P32, IDN-P33, IDN-P34, IDN-P35, IDN-P36"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: Closed context: 'You no longer have access to Acme Ltd since 3 January.'"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Source does not give an explicit screen ID destination; record OPEN mapping"]
  SCREEN --> BACK["Back/cancel to prior safe context"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to IDN-S09; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-IDN-S10 — IDN-S10: Roles

**Source:** [IDN-S10 specification](../screens/identity-profile.md#idn-s10-roles)  
**Purpose:** See what each role may do  
**Access:** Permission identity.role.read  
**Entry/navigation:** Members page / IDN-S11, IDN-S12  
**Route:** /o/{orgHandle}/members/roles · **Features:** IDN-F06 · **Actions:** IDN-P37, IDN-P40  
**Inputs:** 0 field(s) documented in source; Field-level constraints are in the screen specification.  
**States:** No custom role: 'The standard roles cover most teams. Copy one if you need a different mix.' Retire refused: '4 people still have this role. Give them another one first.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: Members page / IDN-S11, IDN-S12"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["IDN-S10 — Roles"]
  SCREEN --> ACT["User action: IDN-P37, IDN-P40"]
  ACT --> PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: No custom role: 'The standard roles cover most teams. Copy one if you need a different mix.' Retire refused: '4 people still have this role. Give"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: IDN-S11, IDN-S12"]
  SCREEN --> BACK["Back/cancel to prior safe context"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to IDN-S10; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-IDN-S11 — IDN-S11: Role editor

**Source:** [IDN-S11 specification](../screens/identity-profile.md#idn-s11-role-editor)  
**Purpose:** Compose a role and understand its effect  
**Access:** identity.role.manage with step-up; others read only  
**Entry/navigation:** IDN-S10 / IDN-S10  
**Route:** /o/{orgHandle}/members/roles/{roleId} and /new · **Features:** IDN-F06 · **Actions:** IDN-P38, IDN-P39  
**Inputs:** 3 field(s) documented in source; Permissions the editor lacks are shown as unavailable with the reason  
**States:** Conflict: both versions CMP-57

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: IDN-S10 / IDN-S10"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["IDN-S11 — Role editor"]
  SCREEN --> ACT["User action: IDN-P38, IDN-P39"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: Conflict: both versions CMP-57"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: IDN-S10"]
  SCREEN --> BACK["Back/cancel: IDN-S10"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to IDN-S11; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-IDN-S12 — IDN-S12: Member access

**Source:** [IDN-S12 specification](../screens/identity-profile.md#idn-s12-member-access)  
**Purpose:** Give, limit and explain access  
**Access:** identity.grant.read; changes identity.grant.manage; delegations identity.delegation.manage  
**Entry/navigation:** Members page (ORG), notices / IDN-S11  
**Route:** /o/{orgHandle}/members/{membershipId}/access and tab 'Delegations' at /o/{orgHandle}/members/delegations · **Features:** IDN-F06 · **Actions:** IDN-P41, IDN-P42, IDN-P43, IDN-P48, IDN-P49  
**Inputs:** 5 field(s) documented in source; Field-level constraints are in the screen specification.  
**States:** Last owner: 'Make someone else an owner first.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: Members page (ORG), notices / IDN-S11"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["IDN-S12 — Member access"]
  SCREEN --> ACT["User action: IDN-P41, IDN-P42, IDN-P43, IDN-P48, IDN-P49"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: Last owner: 'Make someone else an owner first.'"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: IDN-S11"]
  SCREEN --> BACK["Back/cancel to prior safe context"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to IDN-S12; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-IDN-S13 — IDN-S13: Delegate my work

**Source:** [IDN-S13 specification](../screens/identity-profile.md#idn-s13-delegate-my-work)  
**Purpose:** Lend permissions for an absence; answer requests  
**Access:** identity.delegation.create; the receiver sees own requests without it  
**Entry/navigation:** Person menu in an organization, notice / back  
**Route:** /o/{orgHandle}/members/my-delegations · **Features:** IDN-F06 · **Actions:** IDN-P44, IDN-P45, IDN-P46, IDN-P47  
**Inputs:** 6 field(s) documented in source; Field-level constraints are in the screen specification.  
**States:** Empty: 'Going away? Lend a colleague exactly what they need, until a date.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: Person menu in an organization, notice / back"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["IDN-S13 — Delegate my work"]
  SCREEN --> ACT["User action: IDN-P44, IDN-P45, IDN-P46, IDN-P47"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: Empty: 'Going away? Lend a colleague exactly what they need, until a date.'"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Source does not give an explicit screen ID destination; record OPEN mapping"]
  SCREEN --> BACK["Back/cancel to prior safe context"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to IDN-S13; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-IDN-S14 — IDN-S14: Privacy centre

**Source:** [IDN-S14 specification](../screens/identity-profile.md#idn-s14-privacy-centre)  
**Purpose:** See and change every optional use of data  
**Access:** Signed-in person; for a minor, read with 'Decided by your guardian'  
**Entry/navigation:** Person menu, every consent prompt / IDN-S15, PRO-S08  
**Route:** /settings/privacy · **Features:** IDN-F07 · **Actions:** IDN-P50, IDN-P51, IDN-P52  
**Inputs:** 1 field(s) documented in source; Current notice version  
**States:** Before withdrawal: 'If you turn this off: you leave candidate search now. Applications you sent stay with those employers.' After: 'Off since today, 14:02. Stored suggestions are deleted by tomorrow, 14:02.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: Person menu, every consent prompt / IDN-S15, PRO-S08"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["IDN-S14 — Privacy centre"]
  SCREEN --> ACT["User action: IDN-P50, IDN-P51, IDN-P52"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: Before withdrawal: 'If you turn this off: you leave candidate search now. Applications you sent stay with those employers.' After: 'Off since tod"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: IDN-S15, PRO-S08"]
  SCREEN --> BACK["Back/cancel to prior safe context"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to IDN-S14; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-IDN-S15 — IDN-S15: My data

**Source:** [IDN-S15 specification](../screens/identity-profile.md#idn-s15-my-data)  
**Purpose:** Export, correct, object, name a nominee  
**Access:** Signed-in person with step-up for new requests  
**Entry/navigation:** IDN-S14 / IDN-S16  
**Route:** /settings/data · **Features:** IDN-F08 · **Actions:** IDN-P53, IDN-P54, IDN-P55, IDN-P56  
**Inputs:** 5 field(s) documented in source; Field-level constraints are in the screen specification.  
**States:** Export running: 'We are collecting your data. We'll tell you when it's ready, by 13 January.' Partly failed: 'Learning is missing. We are trying again.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: IDN-S14 / IDN-S16"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["IDN-S15 — My data"]
  SCREEN --> ACT["User action: IDN-P53, IDN-P54, IDN-P55, IDN-P56"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: Export running: 'We are collecting your data. We'll tell you when it's ready, by 13 January.' Partly failed: 'Learning is missing. We are trying "]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: IDN-S16"]
  SCREEN --> BACK["Back/cancel: IDN-S14"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to IDN-S15; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-IDN-S16 — IDN-S16: Delete account

**Source:** [IDN-S16 specification](../screens/identity-profile.md#idn-s16-delete-account)  
**Purpose:** Leave with full knowledge and without obstacles  
**Access:** Signed-in person with step-up  
**Entry/navigation:** IDN-S15 / IDN-S24  
**Route:** /settings/data/delete · **Features:** IDN-F08 · **Actions:** IDN-P57, IDN-P58, IDN-P54  
**Inputs:** 2 field(s) documented in source; Field-level constraints are in the screen specification.  
**States:** Duty open: 'You are the only owner of Acme Ltd. Choose a new owner or close it first.' No offers or guilt texts

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: IDN-S15 / IDN-S24"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["IDN-S16 — Delete account"]
  SCREEN --> ACT["User action: IDN-P57, IDN-P58, IDN-P54"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: Duty open: 'You are the only owner of Acme Ltd. Choose a new owner or close it first.' No offers or guilt texts"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: IDN-S24"]
  SCREEN --> BACK["Back/cancel: IDN-S15"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to IDN-S16; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-IDN-S17 — IDN-S17: Guardian consent

**Source:** [IDN-S17 specification](../screens/identity-profile.md#idn-s17-guardian-consent)  
**Purpose:** Let an adult decide with full information  
**Access:** Holder of an invitation; deciding needs sign-in, two steps and an adult check  
**Entry/navigation:** Message / IDN-S01 or IDN-S03 and back, IDN-S18  
**Route:** /guardian/invitation, /guardian/links/{linkId}/renew · **Features:** IDN-F09 · **Actions:** IDN-P63, IDN-P64, IDN-P16, IDN-P17  
**Inputs:** 7 field(s) documented in source; Field-level constraints are in the screen specification.  
**States:** Check failed: 'We couldn't confirm that you are an adult. You can try another way.' Refused: 'We'll tell Ravi that you decided not to. The account will be removed.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: Message / IDN-S01 or IDN-S03 and back, IDN-S18"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["IDN-S17 — Guardian consent"]
  SCREEN --> ACT["User action: IDN-P63, IDN-P64, IDN-P16, IDN-P17"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: Check failed: 'We couldn't confirm that you are an adult. You can try another way.' Refused: 'We'll tell Ravi that you decided not to. The accoun"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: IDN-S01, IDN-S03, IDN-S18"]
  SCREEN --> BACK["Back/cancel to prior safe context"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to IDN-S17; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-IDN-S18 — IDN-S18: Guardian home

**Source:** [IDN-S18 specification](../screens/identity-profile.md#idn-s18-guardian-home)  
**Purpose:** See what matters and change limits  
**Access:** Capability guardian, own links only  
**Entry/navigation:** Switcher, notices / IDN-S17 for renewal  
**Route:** /guardian, /guardian/people/{linkId} · **Features:** IDN-F09 · **Actions:** IDN-P65, IDN-P66, IDN-P67, IDN-P62 (second guardian), IDN-P54  
**Inputs:** 0 field(s) documented in source; Settings as in IDN-S17. Withdrawal asks for confirmation and an optional reason of 500 characters  
**States:** Empty: 'No requests now. You'll hear from us if something needs you.' Loosening with two guardians: 'Meera also has to agree.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: Switcher, notices / IDN-S17 for renewal"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["IDN-S18 — Guardian home"]
  SCREEN --> ACT["User action: IDN-P65, IDN-P66, IDN-P67, IDN-P62 (second guardian), IDN-P54"]
  ACT --> PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: Empty: 'No requests now. You'll hear from us if something needs you.' Loosening with two guardians: 'Meera also has to agree.'"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: IDN-S17"]
  SCREEN --> BACK["Back/cancel to prior safe context"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to IDN-S18; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-IDN-S19 — IDN-S19: Waiting for guardian

**Source:** [IDN-S19 specification](../screens/identity-profile.md#idn-s19-waiting-for-guardian)  
**Purpose:** Tell a teen what happens and let them act  
**Access:** Account awaiting_guardian, or restricted after a withdrawal  
**Entry/navigation:** IDN-S02, sign-in / PRO-S01 when opened  
**Route:** /join/waiting · **Features:** IDN-F09 · **Actions:** IDN-P61, IDN-P62, IDN-P14 (sign out)  
**Inputs:** 2 field(s) documented in source; Field-level constraints are in the screen specification.  
**States:** 'We wrote to m…@example.com. Your guardian hasn't finished yet. If nobody agrees by 24 January, we delete what you entered.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: IDN-S02, sign-in / PRO-S01 when opened"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["IDN-S19 — Waiting for guardian"]
  SCREEN --> ACT["User action: IDN-P61, IDN-P62, IDN-P14 (sign out)"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: 'We wrote to m…@example.com. Your guardian hasn't finished yet. If nobody agrees by 24 January, we delete what you entered.'"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: PRO-S01"]
  SCREEN --> BACK["Back/cancel: IDN-S02"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to IDN-S19; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-IDN-S20 — IDN-S20: Now you are 18

**Source:** [IDN-S20 specification](../screens/identity-profile.md#idn-s20-now-you-are-18)  
**Purpose:** Hand over control  
**Access:** Account with adult_review_due  
**Entry/navigation:** First visit after the birthday, or any adult feature / home, PRO-S08  
**Route:** /welcome/adult-review · **Features:** IDN-F09 · **Actions:** IDN-P68, IDN-P51, IDN-P23  
**Inputs:** 3 field(s) documented in source; Field-level constraints are in the screen specification.  
**States:** 'Later' is allowed; learning goes on, adult features stay closed. Done: 'This account is yours. Nothing was made public.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: First visit after the birthday, or any adult feature / home, PRO-S08"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["IDN-S20 — Now you are 18"]
  SCREEN --> ACT["User action: IDN-P68, IDN-P51, IDN-P23"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: 'Later' is allowed; learning goes on, adult features stay closed. Done: 'This account is yours. Nothing was made public.'"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: PRO-S08"]
  SCREEN --> BACK["Back/cancel to prior safe context"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to IDN-S20; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-IDN-S21 — IDN-S21: Enterprise sign-in

**Source:** [IDN-S21 specification](../screens/identity-profile.md#idn-s21-enterprise-sign-in)  
**Purpose:** Set up, test, map and enforce  
**Access:** identity.sso.manage with step-up; a second owner or administrator approves  
**Entry/navigation:** Organization settings / IDN-S22  
**Route:** /o/{orgHandle}/settings/connections/sign-in · **Features:** IDN-F10 · **Actions:** IDN-P69, IDN-P70, IDN-P71, IDN-P72, IDN-P73  
**Inputs:** 12 field(s) documented in source; Field-level constraints are in the screen specification.  
**States:** Empty: 'Let your people sign in with your own system. Their personal accounts stay theirs.' Test failed: 'The answer was signed with another certificate.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: Organization settings / IDN-S22"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["IDN-S21 — Enterprise sign-in"]
  SCREEN --> ACT["User action: IDN-P69, IDN-P70, IDN-P71, IDN-P72, IDN-P73"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: Empty: 'Let your people sign in with your own system. Their personal accounts stay theirs.' Test failed: 'The answer was signed with another cert"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: IDN-S22"]
  SCREEN --> BACK["Back/cancel to prior safe context"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to IDN-S21; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-IDN-S22 — IDN-S22: User sync

**Source:** [IDN-S22 specification](../screens/identity-profile.md#idn-s22-user-sync)  
**Purpose:** Switch on sync, see each change, decide on stopped changes  
**Access:** identity.sso.manage  
**Entry/navigation:** IDN-S21, notice / member page  
**Route:** /o/{orgHandle}/settings/connections/sign-in/sync · **Features:** IDN-F10 · **Actions:** IDN-P71, IDN-P74, IDN-P75  
**Inputs:** 0 field(s) documented in source; Field-level constraints are in the screen specification.  
**States:** Log empty: 'Changes from your system will be listed here within a minute.' Held: 'Your system wants to remove 150 of 500 people. We stopped it. Apply or reject?'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: IDN-S21, notice / member page"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["IDN-S22 — User sync"]
  SCREEN --> ACT["User action: IDN-P71, IDN-P74, IDN-P75"]
  ACT --> PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: Log empty: 'Changes from your system will be listed here within a minute.' Held: 'Your system wants to remove 150 of 500 people. We stopped it. A"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Source does not give an explicit screen ID destination; record OPEN mapping"]
  SCREEN --> BACK["Back/cancel: IDN-S21"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to IDN-S22; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-IDN-S23 — IDN-S23: Organization sign-in

**Source:** [IDN-S23 specification](../screens/identity-profile.md#idn-s23-organization-sign-in)  
**Purpose:** Enter through an employer or institution, and keep a personal side  
**Access:** Person sent back by an identity system  
**Entry/navigation:** IDN-S03 / organization home, IDN-S06  
**Route:** /sign-in/organization · **Features:** IDN-F10 · **Actions:** IDN-P77, IDN-P78, IDN-P05  
**Inputs:** 0 field(s) documented in source; Birth date as IDN-S01 when it is not known  
**States:** 'Your organization's sign-in didn't work. Contact your administrator and give this reference: 7F3K.' After leaving: 'Acme Ltd ended your access. Your learning and credentials are still yours.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: IDN-S03 / organization home, IDN-S06"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["IDN-S23 — Organization sign-in"]
  SCREEN --> ACT["User action: IDN-P77, IDN-P78, IDN-P05"]
  ACT --> PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: 'Your organization's sign-in didn't work. Contact your administrator and give this reference: 7F3K.' After leaving: 'Acme Ltd ended your access. "]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: IDN-S06"]
  SCREEN --> BACK["Back/cancel: IDN-S03"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to IDN-S23; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-IDN-S24 — IDN-S24: Account status

**Source:** [IDN-S24 specification](../screens/identity-profile.md#idn-s24-account-status)  
**Purpose:** Explain a restricted, locked or leaving account and offer what is possible  
**Access:** Person whose account is not active  
**Entry/navigation:** Sign-in / IDN-S05, IDN-S15, appeal page (TRS)  
**Route:** /account-status · **Features:** IDN-F02, IDN-F08 · **Actions:** IDN-P31, IDN-P55, IDN-P56, IDN-P59, IDN-P14  
**Inputs:** 0 field(s) documented in source; Field-level constraints are in the screen specification.  
**States:** Leaving: 'Your account will be deleted on 24 January, 14:00. Nobody can see it now.' with 'Keep my account'. Kept: 'Welcome back. Everything is as it was.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: Sign-in / IDN-S05, IDN-S15, appeal page (TRS)"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["IDN-S24 — Account status"]
  SCREEN --> ACT["User action: IDN-P31, IDN-P55, IDN-P56, IDN-P59, IDN-P14"]
  ACT --> PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: Leaving: 'Your account will be deleted on 24 January, 14:00. Nobody can see it now.' with 'Keep my account'. Kept: 'Welcome back. Everything is a"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: IDN-S05, IDN-S15"]
  SCREEN --> BACK["Back/cancel to prior safe context"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to IDN-S24; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-PRO-S01 — PRO-S01: Welcome

**Source:** [PRO-S01 specification](../screens/identity-profile.md#pro-s01-welcome)  
**Purpose:** Learn the intent and give a useful first step  
**Access:** Signed-in person, new or with open steps  
**Entry/navigation:** IDN-S02, home reminder / the task that brought the person, or a page for the first intent  
**Route:** /welcome · **Features:** PRO-F01 · **Actions:** PRO-P03, PRO-P04, PRO-P02, PRO-P08, PRO-P05, PRO-P15, PRO-P29  
**Inputs:** 6 field(s) documented in source; the entry step uses PRO-S03  
**States:** 'Your file is still being read. We'll tell you when it's ready.' Finish: 'Done. Only you can see your profile' or 'Signed-in people can now see your experience'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: IDN-S02, home reminder / the task that brought the person, or a page for the first intent"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["PRO-S01 — Welcome"]
  SCREEN --> ACT["User action: PRO-P03, PRO-P04, PRO-P02, PRO-P08, PRO-P05, PRO-P15, PRO-P29"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: 'Your file is still being read. We'll tell you when it's ready.' Finish: 'Done. Only you can see your profile' or 'Signed-in people can now see y"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Source does not give an explicit screen ID destination; record OPEN mapping"]
  SCREEN --> BACK["Back/cancel: IDN-S02"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to PRO-S01; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-PRO-S02 — PRO-S02: My profile

**Source:** [PRO-S02 specification](../screens/identity-profile.md#pro-s02-my-profile)  
**Purpose:** See, complete and arrange own facts  
**Access:** Owner  
**Entry/navigation:** Me, home / PRO-S03, PRO-S04, PRO-S08, PRO-S11, PRO-S13, PRO-S15, PRO-S16  
**Route:** /profile · **Features:** PRO-F02 · **Actions:** PRO-P01, PRO-P02, PRO-P07, PRO-P10, PRO-P13, PRO-P14, PRO-P50; 'Ask for a check' is CRD-F04  
**Inputs:** 9 field(s) documented in source; Field-level constraints are in the screen specification.  
**States:** Empty: 'Add your latest job, course or project. You decide who sees it.' Not confirmed: 'Example Ltd did not confirm this. Only you see this note.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: Me, home / PRO-S03, PRO-S04, PRO-S08, PRO-S11, PRO-S13, PRO-S15, PRO-S16"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["PRO-S02 — My profile"]
  SCREEN --> ACT["User action: PRO-P01, PRO-P02, PRO-P07, PRO-P10, PRO-P13, PRO-P14, PRO-P50; 'Ask for a check' is CRD-F04"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: Empty: 'Add your latest job, course or project. You decide who sees it.' Not confirmed: 'Example Ltd did not confirm this. Only you see this note"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: PRO-S03, PRO-S04, PRO-S08, PRO-S11, PRO-S13, PRO-S15, PRO-S16"]
  SCREEN --> BACK["Back/cancel to prior safe context"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to PRO-S02; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-PRO-S03 — PRO-S03: Entry form

**Source:** [PRO-S03 specification](../screens/identity-profile.md#pro-s03-entry-form)  
**Purpose:** Add or change one fact  
**Access:** Owner  
**Entry/navigation:** PRO-S02, PRO-S01, a suggestion / PRO-S02  
**Route:** /profile/{section}/new, /profile/{section}/{entryId} · **Features:** PRO-F02 · **Actions:** PRO-P05, PRO-P06, PRO-P07, PRO-P08, PRO-P09, PRO-P10, PRO-P11, PRO-P12, PRO-P13, PRO-P50, PRO-P29  
**Inputs:** 19 field(s) documented in source; Field-level constraints are in the screen specification.  
**States:** 'Example Ltd confirmed this job. If you change the title or dates, the mark goes until they confirm again.' After a current job: 'Hide your open-to-work sign from Example Ltd?'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: PRO-S02, PRO-S01, a suggestion / PRO-S02"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["PRO-S03 — Entry form"]
  SCREEN --> ACT["User action: PRO-P05, PRO-P06, PRO-P07, PRO-P08, PRO-P09, PRO-P10, PRO-P11, PRO-P12, PRO-P13, PRO-P50, PRO-P29"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: 'Example Ltd confirmed this job. If you change the title or dates, the mark goes until they confirm again.' After a current job: 'Hide your open-"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: PRO-S02"]
  SCREEN --> BACK["Back/cancel: PRO-S02, PRO-S01"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to PRO-S03; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-PRO-S04 — PRO-S04: Import a file

**Source:** [PRO-S04 specification](../screens/identity-profile.md#pro-s04-import-a-file)  
**Purpose:** Bring in a résumé or own data export  
**Access:** Owner  
**Entry/navigation:** PRO-S01, PRO-S02, PRO-S06 / PRO-S05  
**Route:** /profile/import · **Features:** PRO-F03 · **Actions:** PRO-P15, PRO-P16, PRO-P19; upload by PLT-F06  
**Inputs:** 2 field(s) documented in source; Field-level constraints are in the screen specification.  
**States:** 'Remove the password and upload again.' · 'This file could not be checked, so it was not opened.' · 'We found no text. You can still use this file as a résumé.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: PRO-S01, PRO-S02, PRO-S06 / PRO-S05"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["PRO-S04 — Import a file"]
  SCREEN --> ACT["User action: PRO-P15, PRO-P16, PRO-P19; upload by PLT-F06"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: 'Remove the password and upload again.' · 'This file could not be checked, so it was not opened.' · 'We found no text. You can still use this fil"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: PRO-S05"]
  SCREEN --> BACK["Back/cancel: PRO-S01, PRO-S02, PRO-S06"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to PRO-S04; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-PRO-S05 — PRO-S05: Review import

**Source:** [PRO-S05 specification](../screens/identity-profile.md#pro-s05-review-import)  
**Purpose:** Decide on each found item  
**Access:** Owner  
**Entry/navigation:** PRO-S04, notice / PRO-S02  
**Route:** /profile/import/{importId} · **Features:** PRO-F03 · **Actions:** PRO-P16, PRO-P17, PRO-P18, PRO-P19  
**Inputs:** 1 field(s) documented in source; Each accepted item follows PRO-S03  
**States:** 'Nothing is in your profile yet. Check each item.' Saved: '5 added, 1 updated, 2 skipped. Your file will be deleted tomorrow.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: PRO-S04, notice / PRO-S02"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["PRO-S05 — Review import"]
  SCREEN --> ACT["User action: PRO-P16, PRO-P17, PRO-P18, PRO-P19"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: 'Nothing is in your profile yet. Check each item.' Saved: '5 added, 1 updated, 2 skipped. Your file will be deleted tomorrow.'"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: PRO-S02"]
  SCREEN --> BACK["Back/cancel: PRO-S04"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to PRO-S05; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-PRO-S06 — PRO-S06: Résumés

**Source:** [PRO-S06 specification](../screens/identity-profile.md#pro-s06-résumés)  
**Purpose:** Find, create and reuse résumés  
**Access:** Owner  
**Entry/navigation:** Me, application form (JOB) / PRO-S07, PRO-S04  
**Route:** /resumes · **Features:** PRO-F04 · **Actions:** PRO-P20, PRO-P21, PRO-P24, PRO-P26, PRO-P27, PRO-P23  
**Inputs:** 3 field(s) documented in source; Field-level constraints are in the screen specification.  
**States:** Empty: 'Make a résumé from your profile. You can keep one for each kind of role.' Archive: 'Employers keep the version you sent.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: Me, application form (JOB) / PRO-S07, PRO-S04"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["PRO-S06 — Résumés"]
  SCREEN --> ACT["User action: PRO-P20, PRO-P21, PRO-P24, PRO-P26, PRO-P27, PRO-P23"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: Empty: 'Make a résumé from your profile. You can keep one for each kind of role.' Archive: 'Employers keep the version you sent.'"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: PRO-S07, PRO-S04"]
  SCREEN --> BACK["Back/cancel to prior safe context"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to PRO-S06; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-PRO-S07 — PRO-S07: Résumé editor

**Source:** [PRO-S07 specification](../screens/identity-profile.md#pro-s07-résumé-editor)  
**Purpose:** Compose, finish and download  
**Access:** Owner  
**Entry/navigation:** PRO-S06, application / PRO-S06, application  
**Route:** /resumes/{resumeId} · **Features:** PRO-F04 · **Actions:** PRO-P22, PRO-P23, PRO-P25, PRO-P26, PRO-P27  
**Inputs:** 7 field(s) documented in source; Autosave  
**States:** Finished: 'Version 4 is ready. It will not change.' AI refused: 'No good suggestion this time.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: PRO-S06, application / PRO-S06, application"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["PRO-S07 — Résumé editor"]
  SCREEN --> ACT["User action: PRO-P22, PRO-P23, PRO-P25, PRO-P26, PRO-P27"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: Finished: 'Version 4 is ready. It will not change.' AI refused: 'No good suggestion this time.'"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: PRO-S06"]
  SCREEN --> BACK["Back/cancel: PRO-S06"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to PRO-S07; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-PRO-S08 — PRO-S08: Visibility

**Source:** [PRO-S08 specification](../screens/identity-profile.md#pro-s08-visibility)  
**Purpose:** Decide who sees what  
**Access:** Owner  
**Entry/navigation:** PRO-S02, IDN-S14, PRO-S12 / PRO-S09, PRO-S11  
**Route:** /profile/visibility · **Features:** PRO-F05 · **Actions:** PRO-P28, PRO-P29, PRO-P36  
**Inputs:** 1 field(s) documented in source; Field-level constraints are in the screen specification.  
**States:** Wider: 'Everyone who is signed in will see your experience.' Narrower: 'Hidden now. Search follows within a minute; other search engines may take days.' 'Everything is hidden. Undo'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: PRO-S02, IDN-S14, PRO-S12 / PRO-S09, PRO-S11"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["PRO-S08 — Visibility"]
  SCREEN --> ACT["User action: PRO-P28, PRO-P29, PRO-P36"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: Wider: 'Everyone who is signed in will see your experience.' Narrower: 'Hidden now. Search follows within a minute; other search engines may take"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: PRO-S09, PRO-S11"]
  SCREEN --> BACK["Back/cancel: PRO-S02, IDN-S14, PRO-S12"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to PRO-S08; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-PRO-S09 — PRO-S09: View as

**Source:** [PRO-S09 specification](../screens/identity-profile.md#pro-s09-view-as)  
**Purpose:** Show the true result (PAT-28)  
**Access:** Owner  
**Entry/navigation:** PRO-S08, PRO-S11, PRO-S12 / back  
**Route:** /profile/preview?as= · **Features:** PRO-F05 · **Actions:** PRO-P30  
**Inputs:** 0 field(s) documented in source; Field-level constraints are in the screen specification.  
**States:** Nothing visible: 'A visitor sees \'not found\'.' Current employer: 'They see no open-to-work sign and can't find you in candidate search.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: PRO-S08, PRO-S11, PRO-S12 / back"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["PRO-S09 — View as"]
  SCREEN --> ACT["User action: PRO-P30"]
  ACT --> PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: Nothing visible: 'A visitor sees \'not found\'.' Current employer: 'They see no open-to-work sign and can't find you in candidate search.'"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Source does not give an explicit screen ID destination; record OPEN mapping"]
  SCREEN --> BACK["Back/cancel: PRO-S08, PRO-S11, PRO-S12"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to PRO-S09; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-PRO-S10 — PRO-S10: Person page

**Source:** [PRO-S10 specification](../screens/identity-profile.md#pro-s10-person-page)  
**Purpose:** Present a person as they chose  
**Access:** Anyone, with the fields their audience allows  
**Entry/navigation:** Shared link, search, feed / projects, credential check, connect, message, PRO-S14  
**Route:** /people/{handle} · **Features:** PRO-F06 · **Actions:** PRO-P31, PRO-P32  
**Inputs:** 0 field(s) documented in source; Field-level constraints are in the screen specification.  
**States:** Not found, hidden, blocked, restricted and erased look alike: 'This page isn't available.' Owner sees 'You're viewing your own page' with an edit link

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: Shared link, search, feed / projects, credential check, connect, message, PRO-S14"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["PRO-S10 — Person page"]
  SCREEN --> ACT["User action: PRO-P31, PRO-P32"]
  ACT --> PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: Not found, hidden, blocked, restricted and erased look alike: 'This page isn't available.' Owner sees 'You're viewing your own page' with an edit"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: PRO-S14"]
  SCREEN --> BACK["Back/cancel to prior safe context"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to PRO-S10; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-PRO-S11 — PRO-S11: Public page settings

**Source:** [PRO-S11 specification](../screens/identity-profile.md#pro-s11-public-page-settings)  
**Purpose:** Publish, name and list the page  
**Access:** Adult owner  
**Entry/navigation:** PRO-S02, PRO-S08 / PRO-S10  
**Route:** /profile/public-page · **Features:** PRO-F06 · **Actions:** PRO-P33, PRO-P34  
**Inputs:** 3 field(s) documented in source; Field-level constraints are in the screen specification.  
**States:** No public section: 'Make at least one section visible to everyone first.' Published: 'Your page is live at …/people/asha-rao'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: PRO-S02, PRO-S08 / PRO-S10"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["PRO-S11 — Public page settings"]
  SCREEN --> ACT["User action: PRO-P33, PRO-P34"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: No public section: 'Make at least one section visible to everyone first.' Published: 'Your page is live at …/people/asha-rao'"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: PRO-S10"]
  SCREEN --> BACK["Back/cancel: PRO-S02, PRO-S08"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to PRO-S11; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-PRO-S12 — PRO-S12: Work preferences

**Source:** [PRO-S12 specification](../screens/identity-profile.md#pro-s12-work-preferences)  
**Purpose:** State wishes and choose who may know  
**Access:** Adult owner  
**Entry/navigation:** Person menu, job search, reminder / PRO-S09, IDN-S14  
**Route:** /settings/work-preferences · **Features:** PRO-F07 · **Actions:** PRO-P35, PRO-P36, PRO-P37, IDN-P51  
**Inputs:** 12 field(s) documented in source; Field-level constraints are in the screen specification.  
**States:** On: 'Recruiters of verified organizations can find you until 10 April. Hidden from: Example Ltd.' Limits: 'A colleague can still see what everyone sees. We can't recognise an employer that isn't on TalentSphere.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: Person menu, job search, reminder / PRO-S09, IDN-S14"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["PRO-S12 — Work preferences"]
  SCREEN --> ACT["User action: PRO-P35, PRO-P36, PRO-P37, IDN-P51"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: On: 'Recruiters of verified organizations can find you until 10 April. Hidden from: Example Ltd.' Limits: 'A colleague can still see what everyon"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: PRO-S09, IDN-S14"]
  SCREEN --> BACK["Back/cancel to prior safe context"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to PRO-S12; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-PRO-S13 — PRO-S13: Recommendations

**Source:** [PRO-S13 specification](../screens/identity-profile.md#pro-s13-recommendations)  
**Purpose:** Ask, decide, share and take back  
**Access:** Adult  
**Entry/navigation:** PRO-S02, notice, application (JOB) / PRO-S14  
**Route:** /profile/recommendations · **Features:** PRO-F08 · **Actions:** PRO-P38, PRO-P39, PRO-P41, PRO-P42, PRO-P43  
**Inputs:** 6 field(s) documented in source; Field-level constraints are in the screen specification.  
**States:** Empty: 'Ask someone who worked with you. You decide whether it's shown.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: PRO-S02, notice, application (JOB) / PRO-S14"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["PRO-S13 — Recommendations"]
  SCREEN --> ACT["User action: PRO-P38, PRO-P39, PRO-P41, PRO-P42, PRO-P43"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: Empty: 'Ask someone who worked with you. You decide whether it's shown.'"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: PRO-S14"]
  SCREEN --> BACK["Back/cancel: PRO-S02"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to PRO-S13; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-PRO-S14 — PRO-S14: Write a recommendation

**Source:** [PRO-S14 specification](../screens/identity-profile.md#pro-s14-write-a-recommendation)  
**Purpose:** Write honestly, with the relationship stated  
**Access:** Connected adult writer  
**Entry/navigation:** Notice, PRO-S10 / PRO-S13  
**Route:** /recommendations/{recommendationId}/edit, /people/{handle}/recommend · **Features:** PRO-F08 · **Actions:** PRO-P40, PRO-P42  
**Inputs:** 5 field(s) documented in source; Autosave  
**States:** 'Asha will read this first and decides whether to show it. You can withdraw it at any time.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: Notice, PRO-S10 / PRO-S13"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["PRO-S14 — Write a recommendation"]
  SCREEN --> ACT["User action: PRO-P40, PRO-P42"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: 'Asha will read this first and decides whether to show it. You can withdraw it at any time.'"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: PRO-S13"]
  SCREEN --> BACK["Back/cancel: PRO-S10"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to PRO-S14; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-PRO-S15 — PRO-S15: Profile analytics

**Source:** [PRO-S15 specification](../screens/identity-profile.md#pro-s15-profile-analytics)  
**Purpose:** Show interest within privacy limits  
**Access:** Adult owner  
**Entry/navigation:** PRO-S02 / PRO-S08  
**Route:** /profile/analytics · **Features:** PRO-F09 · **Actions:** PRO-P44, PRO-P45  
**Inputs:** 1 field(s) documented in source; Field-level constraints are in the screen specification.  
**States:** Empty: 'Visits to your profile will be counted here.' Few: 'Groups appear from 10 visitors, to protect people.' Own setting private: 'You visit privately, so you see totals only.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: PRO-S02 / PRO-S08"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["PRO-S15 — Profile analytics"]
  SCREEN --> ACT["User action: PRO-P44, PRO-P45"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: Empty: 'Visits to your profile will be counted here.' Few: 'Groups appear from 10 visitors, to protect people.' Own setting private: 'You visit p"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: PRO-S08"]
  SCREEN --> BACK["Back/cancel: PRO-S02"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to PRO-S15; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

### FLOW-PRO-S16 — PRO-S16: Languages

**Source:** [PRO-S16 specification](../screens/identity-profile.md#pro-s16-languages)  
**Purpose:** Keep translations  
**Access:** Owner  
**Entry/navigation:** PRO-S02 / PRO-S09  
**Route:** /profile/languages, /profile/languages/{lang} · **Features:** PRO-F10 · **Actions:** PRO-P46, PRO-P47, PRO-P48, PRO-P49  
**Inputs:** 2 field(s) documented in source; Autosave  
**States:** Empty: 'Add a language so that more readers understand you. Facts and dates stay the same.' Out of date: 'You changed the English text on 3 January.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry: PRO-S02 / PRO-S09"]
  ENTRY --> ACCESS{Access and identity conditions satisfied?}
  ACCESS -->|No| DENY["Deny safely; keep protected resources undisclosed; recovery/support path"]
  ACCESS -->|Yes| LOAD["Load screen data, account state and current permissions"]
  LOAD --> READY{Data available and current?}
  READY -->|No| ERROR["Loading/timeout/system error: preserve safe entries and offer retry"]
  ERROR -->|Retry| LOAD
  READY -->|Yes| SCREEN["PRO-S16 — Languages"]
  SCREEN --> ACT["User action: PRO-P46, PRO-P47, PRO-P48, PRO-P49"]
  ACT --> VALID{Field/business validation passes?}
  VALID -->|No| INVALID["Show source-defined field errors; retain valid entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform conceptual operation; confirm current authorization"]
  PROCESS -->|Success| SUCCESS["Confirm source-defined result/state: Empty: 'Add a language so that more readers understand you. Facts and dates stay the same.' Out of date: 'You changed the English text on 3 Janua"]
  PROCESS -->|Failure/conflict/timeout| FAIL["Show failure; do not claim success; retry or check status safely"]
  SUCCESS --> NEXT["Navigate to: PRO-S09"]
  SCREEN --> BACK["Back/cancel: PRO-S02"]
  SCREEN --> SESSION{Session valid?}
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; sensitive action is not replayed"]
  REAUTH -->|Success| RESUME["Return to PRO-S16; check outcome before retry"]
  REAUTH -->|Failure| END([End / signed out])
```

## Batch audit notes

- 40 of 40 first-class screen specs have individual DRAFT diagrams in this file.
- Module map links are taken only from explicit destination IDs in source navigation text; missing IDs remain OPEN.
- Account lifecycle, contact verification, recovery, sessions, roles, grants, delegation and deletion must be reviewed against Access Control; diagrams do not authorize any role action.
- External identity/SSO providers and browser-delivered confirmation links must be modelled only to the extent defined by canonical integration and feature docs.
- No workflow-bearing overlay census is included in the first-class screen count.
