# apps/web modules, part 2 of 2

> **Frozen snapshot of 2026-12-21 (code at `e5c598a`, test results from `dd1a8cb`; no application code changed between them), maintained by hand.** Produced by a documentation generator that was removed on 2026-12-21; it is not regenerated. Verify against the source before relying on it, and correct a passage by hand ([GOVERNANCE.md §2](../../../governance/GOVERNANCE.md#documentation-is-authored-by-hand-no-generators)).

> **Interface rebuilt on 2026-12-22 (ADR-050).** The component names, control counts and CSS files on this page describe the old interface and no longer exist; routes, guards and API calls are unchanged. Current design: [UI_UX_DESIGN_SYSTEM.md](../../../experience/UI_UX_DESIGN_SYSTEM.md).

Produced from `master/MASTER_PROJECT_GRAPH.json` at commit `e5c598a` by the former `catalog.py` generator (removed 2026-12-21); maintained by hand since. Back to the [feature catalog](../FEATURE_CATALOG.md). Other parts: [part 1](web-1.md).

| Module | ID |
| --- | --- |
| [web/shared-components](#webshared-components-mod-185) | MOD-185 |

## web/shared-components (MOD-185)

**Application:** apps/web (MOD-002). **Purpose:** Shared components and app-level listeners that carry their own interactions.

**Nodes by level:** MODULE 1, MAJOR 15, MINOR 26, TINY 45, NANO 55. **Status:** IMPLEMENTED 141, PARTIALLY_IMPLEMENTED 1. **Verification:** UNKNOWN 142.

### Module map (to minor features)

```mermaid
mindmap
  root((web/shared-components))
    FEAT_260[FEAT-260 Component Button]
      MIN_484[MIN-484 Buttons and links]
    FEAT_185[FEAT-185 Component ChangePasswordForm]
      MIN_411[MIN-411 Field input]
      MIN_412[MIN-412 Form submission]
    FEAT_186[FEAT-186 Component CommandPalette]
      MIN_413[MIN-413 Buttons and links]
      MIN_414[MIN-414 Field input]
      MIN_415[MIN-415 Global listeners]
      MIN_416[MIN-416 Keyboard shortcuts]
      MIN_417[MIN-417 Pointer hover]
    FEAT_187[FEAT-187 Component CredentialsSection]
      MIN_418[MIN-418 Retry after an error]
    FEAT_258[FEAT-258 Component DurabilityNotice]
      MIN_478[MIN-478 Global listeners]
    FEAT_188[FEAT-188 Component Input]
      MIN_419[MIN-419 Focus handling]
    FEAT_189[FEAT-189 Component Layout]
      MIN_420[MIN-420 Buttons and links]
      MIN_421[MIN-421 Global listeners]
    FEAT_190[FEAT-190 Component LoadError]
      MIN_422[MIN-422 Buttons and links]
    FEAT_191[FEAT-191 Component Modal]
      MIN_423[MIN-423 Buttons and links]
      MIN_424[MIN-424 Global listeners]
    FEAT_192[FEAT-192 Component PaidPlans]
      MIN_425[MIN-425 Buttons and links]
    FEAT_259[FEAT-259 Component ResumeFiles]
      MIN_479[MIN-479 Buttons and links]
      MIN_480[MIN-480 Field input]
      MIN_481[MIN-481 Form submission]
    FEAT_193[FEAT-193 Component SessionErrorNotice]
      MIN_426[MIN-426 Buttons and links]
    FEAT_194[FEAT-194 Component SignOutOtherDevices]
      MIN_427[MIN-427 Buttons and links]
    FEAT_195[FEAT-195 Component SkillsSection]
      MIN_428[MIN-428 Field input]
      MIN_429[MIN-429 Form submission]
      MIN_430[MIN-430 Retry after an error]
    FEAT_196[FEAT-196 App-level listeners - PARTIAL]
      MIN_431[MIN-431 Global listeners]
```

### FEAT-260 Component Button

1 interaction(s) defined in apps/web/src/components/ui/Button.tsx.

```mermaid
mindmap
  root((Component Button))
    MIN_484[MIN-484 Buttons and links]
      TNY_887[TNY-887 onClick inline]
        NANO_2833[NANO-2833 Stops the native form submit]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-260 | MAJOR | MOD-185 | Component Button | 1 interaction(s) defined in apps/web/src/components/ui/Button.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ui/Button.tsx (Button) | COMP-017 |
| MIN-484 | MINOR | FEAT-260 | Buttons and links | 1 'buttons and links' binding(s) in apps/web/src/components/ui/Button.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ui/Button.tsx |  |
| TNY-887 | TINY | MIN-484 | onClick inline | onClick in apps/web/src/components/ui/Button.tsx runs inline: loading ? (event) => event.preventDefault() : onCl. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ui/Button.tsx (onClick) | INT-248 |
| NANO-2833 | NANO | TNY-887 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ui/Button.tsx |  |

### FEAT-185 Component ChangePasswordForm

4 interaction(s) defined in apps/web/src/components/ChangePasswordForm.tsx.

```mermaid
mindmap
  root((Component ChangePasswordForm))
    MIN_411[MIN-411 Field input]
      TNY_786[TNY-786 onChange inline]
        NANO_2496[NANO-2496 State: setCurrent]
      TNY_787[TNY-787 onChange inline]
        NANO_2497[NANO-2497 State: setNext]
      TNY_788[TNY-788 onChange inline]
        NANO_2498[NANO-2498 State: setConfirm]
    MIN_412[MIN-412 Form submission]
      TNY_789[TNY-789 onSubmit submit]
        NANO_2499[NANO-2499 Stops the native form submit]
        NANO_2500[NANO-2500 State: setDone]
        NANO_2501[NANO-2501 State: setError]
        NANO_2502[NANO-2502 State: setFieldErrors]
        NANO_2503[NANO-2503 State: setBusy]
        NANO_2504[NANO-2504 State: setCurrent]
        NANO_2505[NANO-2505 State: setNext]
        NANO_2506[NANO-2506 State: setConfirm]
        NANO_2507[NANO-2507 Request POST /api/v1/auth/password]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-185 | MAJOR | MOD-185 | Component ChangePasswordForm | 4 interaction(s) defined in apps/web/src/components/ChangePasswordForm.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ChangePasswordForm.tsx (ChangePasswordForm) | COMP-002 |
| MIN-411 | MINOR | FEAT-185 | Field input | 3 'field input' binding(s) in apps/web/src/components/ChangePasswordForm.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ChangePasswordForm.tsx |  |
| TNY-786 | TINY | MIN-411 | onChange inline | onChange in apps/web/src/components/ChangePasswordForm.tsx runs inline: (e) => setCurrent(e.target.value); changes state setCurrent. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ChangePasswordForm.tsx (onChange) | INT-005 |
| NANO-2496 | NANO | TNY-786 | State: setCurrent | Updates component state through setCurrent. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ChangePasswordForm.tsx (setCurrent) |  |
| TNY-787 | TINY | MIN-411 | onChange inline | onChange in apps/web/src/components/ChangePasswordForm.tsx runs inline: (e) => setNext(e.target.value); changes state setNext. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ChangePasswordForm.tsx (onChange) | INT-006 |
| NANO-2497 | NANO | TNY-787 | State: setNext | Updates component state through setNext. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ChangePasswordForm.tsx (setNext) |  |
| TNY-788 | TINY | MIN-411 | onChange inline | onChange in apps/web/src/components/ChangePasswordForm.tsx runs inline: (e) => setConfirm(e.target.value); changes state setConfirm. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ChangePasswordForm.tsx (onChange) | INT-007 |
| NANO-2498 | NANO | TNY-788 | State: setConfirm | Updates component state through setConfirm. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ChangePasswordForm.tsx (setConfirm) |  |
| MIN-412 | MINOR | FEAT-185 | Form submission | 1 'form submission' binding(s) in apps/web/src/components/ChangePasswordForm.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ChangePasswordForm.tsx |  |
| TNY-789 | TINY | MIN-412 | onSubmit submit | onSubmit in apps/web/src/components/ChangePasswordForm.tsx runs submit; changes state setDone, setError, setFieldErrors, setBusy, setCurrent, setNext, setConfirm; calls POST /api/v1/auth/password. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ChangePasswordForm.tsx (onSubmit) | INT-004 |
| NANO-2499 | NANO | TNY-789 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ChangePasswordForm.tsx |  |
| NANO-2500 | NANO | TNY-789 | State: setDone | Updates component state through setDone. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ChangePasswordForm.tsx (setDone) |  |
| NANO-2501 | NANO | TNY-789 | State: setError | Updates component state through setError. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ChangePasswordForm.tsx (setError) |  |
| NANO-2502 | NANO | TNY-789 | State: setFieldErrors | Updates component state through setFieldErrors. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ChangePasswordForm.tsx (setFieldErrors) |  |
| NANO-2503 | NANO | TNY-789 | State: setBusy | Updates component state through setBusy. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ChangePasswordForm.tsx (setBusy) |  |
| NANO-2504 | NANO | TNY-789 | State: setCurrent | Updates component state through setCurrent. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ChangePasswordForm.tsx (setCurrent) |  |
| NANO-2505 | NANO | TNY-789 | State: setNext | Updates component state through setNext. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ChangePasswordForm.tsx (setNext) |  |
| NANO-2506 | NANO | TNY-789 | State: setConfirm | Updates component state through setConfirm. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ChangePasswordForm.tsx (setConfirm) |  |
| NANO-2507 | NANO | TNY-789 | Request POST /api/v1/auth/password | Sends POST /api/v1/auth/password through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/components/ChangePasswordForm.tsx | API-007 |

### FEAT-186 Component CommandPalette

6 interaction(s) defined in apps/web/src/components/CommandPalette.tsx.

```mermaid
mindmap
  root((Component CommandPalette))
    MIN_413[MIN-413 Buttons and links]
      TNY_790[TNY-790 onMouseDown inline]
      TNY_791[TNY-791 onClick inline]
    MIN_414[MIN-414 Field input]
      TNY_792[TNY-792 onChange inline]
        NANO_2508[NANO-2508 State: setQuery]
        NANO_2509[NANO-2509 State: setActive]
    MIN_415[MIN-415 Global listeners]
      TNY_793[TNY-793 addEventListener inline]
    MIN_416[MIN-416 Keyboard shortcuts]
      TNY_794[TNY-794 onKeyDown onInputKeyDown]
        NANO_2510[NANO-2510 Stops the native form submit]
        NANO_2511[NANO-2511 State: setActive]
    MIN_417[MIN-417 Pointer hover]
      TNY_795[TNY-795 onMouseEnter inline]
        NANO_2512[NANO-2512 State: setActive]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-186 | MAJOR | MOD-185 | Component CommandPalette | 6 interaction(s) defined in apps/web/src/components/CommandPalette.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/CommandPalette.tsx (CommandPalette) | COMP-003 |
| MIN-413 | MINOR | FEAT-186 | Buttons and links | 2 'buttons and links' binding(s) in apps/web/src/components/CommandPalette.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/CommandPalette.tsx |  |
| TNY-790 | TINY | MIN-413 | onMouseDown inline | onMouseDown in apps/web/src/components/CommandPalette.tsx runs inline: (e) => { if (e.target === e.currentTarget) close(). | IMPLEMENTED | UNKNOWN | apps/web/src/components/CommandPalette.tsx (onMouseDown) | INT-009 |
| TNY-791 | TINY | MIN-413 | onClick inline | onClick in apps/web/src/components/CommandPalette.tsx runs inline: () => choose(item). | IMPLEMENTED | UNKNOWN | apps/web/src/components/CommandPalette.tsx (onClick) | INT-013 |
| MIN-414 | MINOR | FEAT-186 | Field input | 1 'field input' binding(s) in apps/web/src/components/CommandPalette.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/CommandPalette.tsx |  |
| TNY-792 | TINY | MIN-414 | onChange inline | onChange in apps/web/src/components/CommandPalette.tsx runs inline: (e) => { setQuery(e.target.value); setActive(0); }; changes state setQuery, setActive. | IMPLEMENTED | UNKNOWN | apps/web/src/components/CommandPalette.tsx (onChange) | INT-010 |
| NANO-2508 | NANO | TNY-792 | State: setQuery | Updates component state through setQuery. | IMPLEMENTED | UNKNOWN | apps/web/src/components/CommandPalette.tsx (setQuery) |  |
| NANO-2509 | NANO | TNY-792 | State: setActive | Updates component state through setActive. | IMPLEMENTED | UNKNOWN | apps/web/src/components/CommandPalette.tsx (setActive) |  |
| MIN-415 | MINOR | FEAT-186 | Global listeners | 1 'global listeners' binding(s) in apps/web/src/components/CommandPalette.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/CommandPalette.tsx |  |
| TNY-793 | TINY | MIN-415 | addEventListener inline | addEventListener in apps/web/src/components/CommandPalette.tsx runs inline: . | IMPLEMENTED | UNKNOWN | apps/web/src/components/CommandPalette.tsx (addEventListener) | INT-008 |
| MIN-416 | MINOR | FEAT-186 | Keyboard shortcuts | 1 'keyboard shortcuts' binding(s) in apps/web/src/components/CommandPalette.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/CommandPalette.tsx |  |
| TNY-794 | TINY | MIN-416 | onKeyDown onInputKeyDown | onKeyDown in apps/web/src/components/CommandPalette.tsx runs onInputKeyDown; changes state setActive. | IMPLEMENTED | UNKNOWN | apps/web/src/components/CommandPalette.tsx (onKeyDown) | INT-011 |
| NANO-2510 | NANO | TNY-794 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/components/CommandPalette.tsx |  |
| NANO-2511 | NANO | TNY-794 | State: setActive | Updates component state through setActive. | IMPLEMENTED | UNKNOWN | apps/web/src/components/CommandPalette.tsx (setActive) |  |
| MIN-417 | MINOR | FEAT-186 | Pointer hover | 1 'pointer hover' binding(s) in apps/web/src/components/CommandPalette.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/CommandPalette.tsx |  |
| TNY-795 | TINY | MIN-417 | onMouseEnter inline | onMouseEnter in apps/web/src/components/CommandPalette.tsx runs inline: () => setActive(index); changes state setActive. | IMPLEMENTED | UNKNOWN | apps/web/src/components/CommandPalette.tsx (onMouseEnter) | INT-012 |
| NANO-2512 | NANO | TNY-795 | State: setActive | Updates component state through setActive. | IMPLEMENTED | UNKNOWN | apps/web/src/components/CommandPalette.tsx (setActive) |  |

### FEAT-187 Component CredentialsSection

1 interaction(s) defined in apps/web/src/components/CredentialsSection.tsx.

```mermaid
mindmap
  root((Component CredentialsSection))
    MIN_418[MIN-418 Retry after an error]
      TNY_796[TNY-796 onRetry inline]
        NANO_2513[NANO-2513 Request GET /api/v1/evidence/mine]
        NANO_2514[NANO-2514 Request GET /api/v1/evidence/:id/verify-public]
        NANO_2515[NANO-2515 Request GET /api/v1/certificates/my]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-187 | MAJOR | MOD-185 | Component CredentialsSection | 1 interaction(s) defined in apps/web/src/components/CredentialsSection.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/CredentialsSection.tsx (CredentialsSection) | COMP-004 |
| MIN-418 | MINOR | FEAT-187 | Retry after an error | 1 'retry after an error' binding(s) in apps/web/src/components/CredentialsSection.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/CredentialsSection.tsx |  |
| TNY-796 | TINY | MIN-418 | onRetry inline | onRetry in apps/web/src/components/CredentialsSection.tsx runs inline: () => void load(); calls GET /api/v1/evidence/mine, GET /api/v1/evidence/:id/verify-public, GET /api/v1/certificates/my. | IMPLEMENTED | UNKNOWN | apps/web/src/components/CredentialsSection.tsx (onRetry) | INT-014 |
| NANO-2513 | NANO | TNY-796 | Request GET /api/v1/evidence/mine | Sends GET /api/v1/evidence/mine through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/components/CredentialsSection.tsx | API-016 |
| NANO-2514 | NANO | TNY-796 | Request GET /api/v1/evidence/:id/verify-public | Sends GET /api/v1/evidence/:id/verify-public through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/components/CredentialsSection.tsx | API-021 |
| NANO-2515 | NANO | TNY-796 | Request GET /api/v1/certificates/my | Sends GET /api/v1/certificates/my through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/components/CredentialsSection.tsx | API-110 |

### FEAT-258 Component DurabilityNotice

1 interaction(s) defined in apps/web/src/components/DurabilityNotice.tsx.

```mermaid
mindmap
  root((Component DurabilityNotice))
    MIN_478[MIN-478 Global listeners]
      TNY_873[TNY-873 addEventListener inline]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-258 | MAJOR | MOD-185 | Component DurabilityNotice | 1 interaction(s) defined in apps/web/src/components/DurabilityNotice.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/DurabilityNotice.tsx (DurabilityNotice) | COMP-045 |
| MIN-478 | MINOR | FEAT-258 | Global listeners | 1 'global listeners' binding(s) in apps/web/src/components/DurabilityNotice.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/DurabilityNotice.tsx |  |
| TNY-873 | TINY | MIN-478 | addEventListener inline | addEventListener in apps/web/src/components/DurabilityNotice.tsx runs inline: . | IMPLEMENTED | UNKNOWN | apps/web/src/components/DurabilityNotice.tsx (addEventListener) | INT-234 |

### FEAT-188 Component Input

2 interaction(s) defined in apps/web/src/components/ui/Input.tsx.

```mermaid
mindmap
  root((Component Input))
    MIN_419[MIN-419 Focus handling]
      TNY_797[TNY-797 onFocus inline]
        NANO_2516[NANO-2516 State: setFocused]
      TNY_798[TNY-798 onBlur inline]
        NANO_2517[NANO-2517 State: setFocused]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-188 | MAJOR | MOD-185 | Component Input | 2 interaction(s) defined in apps/web/src/components/ui/Input.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ui/Input.tsx (Input) | COMP-037 |
| MIN-419 | MINOR | FEAT-188 | Focus handling | 2 'focus handling' binding(s) in apps/web/src/components/ui/Input.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ui/Input.tsx |  |
| TNY-797 | TINY | MIN-419 | onFocus inline | onFocus in apps/web/src/components/ui/Input.tsx runs inline: (e) => { setFocused(true); onFocus?.(e); }; changes state setFocused. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ui/Input.tsx (onFocus) | INT-033 |
| NANO-2516 | NANO | TNY-797 | State: setFocused | Updates component state through setFocused. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ui/Input.tsx (setFocused) |  |
| TNY-798 | TINY | MIN-419 | onBlur inline | onBlur in apps/web/src/components/ui/Input.tsx runs inline: (e) => { setFocused(false); onBlur?.(e); }; changes state setFocused. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ui/Input.tsx (onBlur) | INT-034 |
| NANO-2517 | NANO | TNY-798 | State: setFocused | Updates component state through setFocused. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ui/Input.tsx (setFocused) |  |

### FEAT-189 Component Layout

10 interaction(s) defined in apps/web/src/components/Layout.tsx.

```mermaid
mindmap
  root((Component Layout))
    MIN_420[MIN-420 Buttons and links]
      TNY_799[TNY-799 onClick inline]
        NANO_2518[NANO-2518 State: setIsAccountMenuOpen]
      TNY_800[TNY-800 onClick signOut]
        NANO_2519[NANO-2519 Navigate to /login]
      TNY_801[TNY-801 onClick inline]
        NANO_2520[NANO-2520 State: setIsMobileMenuOpen]
      TNY_802[TNY-802 onClick signOut]
        NANO_2521[NANO-2521 Navigate to /login]
    MIN_421[MIN-421 Global listeners]
      TNY_803[TNY-803 addEventListener inline]
      TNY_804[TNY-804 addEventListener inline]
      TNY_805[TNY-805 addEventListener inline]
      TNY_806[TNY-806 addEventListener inline]
      TNY_807[TNY-807 addEventListener inline]
      TNY_808[TNY-808 addEventListener inline]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-189 | MAJOR | MOD-185 | Component Layout | 10 interaction(s) defined in apps/web/src/components/Layout.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/Layout.tsx (Layout) | COMP-011 |
| MIN-420 | MINOR | FEAT-189 | Buttons and links | 4 'buttons and links' binding(s) in apps/web/src/components/Layout.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/Layout.tsx |  |
| TNY-799 | TINY | MIN-420 | onClick inline | onClick in apps/web/src/components/Layout.tsx runs inline: () => setIsAccountMenuOpen((open) => !open); changes state setIsAccountMenuOpen. | IMPLEMENTED | UNKNOWN | apps/web/src/components/Layout.tsx (onClick) | INT-021 |
| NANO-2518 | NANO | TNY-799 | State: setIsAccountMenuOpen | Updates component state through setIsAccountMenuOpen. | IMPLEMENTED | UNKNOWN | apps/web/src/components/Layout.tsx (setIsAccountMenuOpen) |  |
| TNY-800 | TINY | MIN-420 | onClick signOut | onClick in apps/web/src/components/Layout.tsx runs signOut; navigates to /login. | IMPLEMENTED | UNKNOWN | apps/web/src/components/Layout.tsx (onClick) | INT-022 |
| NANO-2519 | NANO | TNY-800 | Navigate to /login | Calls navigate(/login). | IMPLEMENTED | UNKNOWN | apps/web/src/components/Layout.tsx |  |
| TNY-801 | TINY | MIN-420 | onClick inline | onClick in apps/web/src/components/Layout.tsx runs inline: () => setIsMobileMenuOpen((open) => !open); changes state setIsMobileMenuOpen. | IMPLEMENTED | UNKNOWN | apps/web/src/components/Layout.tsx (onClick) | INT-023 |
| NANO-2520 | NANO | TNY-801 | State: setIsMobileMenuOpen | Updates component state through setIsMobileMenuOpen. | IMPLEMENTED | UNKNOWN | apps/web/src/components/Layout.tsx (setIsMobileMenuOpen) |  |
| TNY-802 | TINY | MIN-420 | onClick signOut | onClick in apps/web/src/components/Layout.tsx runs signOut; navigates to /login. | IMPLEMENTED | UNKNOWN | apps/web/src/components/Layout.tsx (onClick) | INT-024 |
| NANO-2521 | NANO | TNY-802 | Navigate to /login | Calls navigate(/login). | IMPLEMENTED | UNKNOWN | apps/web/src/components/Layout.tsx |  |
| MIN-421 | MINOR | FEAT-189 | Global listeners | 6 'global listeners' binding(s) in apps/web/src/components/Layout.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/Layout.tsx |  |
| TNY-803 | TINY | MIN-421 | addEventListener inline | addEventListener in apps/web/src/components/Layout.tsx runs inline: . | IMPLEMENTED | UNKNOWN | apps/web/src/components/Layout.tsx (addEventListener) | INT-015 |
| TNY-804 | TINY | MIN-421 | addEventListener inline | addEventListener in apps/web/src/components/Layout.tsx runs inline: . | IMPLEMENTED | UNKNOWN | apps/web/src/components/Layout.tsx (addEventListener) | INT-016 |
| TNY-805 | TINY | MIN-421 | addEventListener inline | addEventListener in apps/web/src/components/Layout.tsx runs inline: . | IMPLEMENTED | UNKNOWN | apps/web/src/components/Layout.tsx (addEventListener) | INT-017 |
| TNY-806 | TINY | MIN-421 | addEventListener inline | addEventListener in apps/web/src/components/Layout.tsx runs inline: . | IMPLEMENTED | UNKNOWN | apps/web/src/components/Layout.tsx (addEventListener) | INT-018 |
| TNY-807 | TINY | MIN-421 | addEventListener inline | addEventListener in apps/web/src/components/Layout.tsx runs inline: . | IMPLEMENTED | UNKNOWN | apps/web/src/components/Layout.tsx (addEventListener) | INT-019 |
| TNY-808 | TINY | MIN-421 | addEventListener inline | addEventListener in apps/web/src/components/Layout.tsx runs inline: . | IMPLEMENTED | UNKNOWN | apps/web/src/components/Layout.tsx (addEventListener) | INT-020 |

### FEAT-190 Component LoadError

1 interaction(s) defined in apps/web/src/components/ui/LoadError.tsx.

```mermaid
mindmap
  root((Component LoadError))
    MIN_422[MIN-422 Buttons and links]
      TNY_809[TNY-809 onClick onRetry]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-190 | MAJOR | MOD-185 | Component LoadError | 1 interaction(s) defined in apps/web/src/components/ui/LoadError.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ui/LoadError.tsx (LoadError) | COMP-038 |
| MIN-422 | MINOR | FEAT-190 | Buttons and links | 1 'buttons and links' binding(s) in apps/web/src/components/ui/LoadError.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ui/LoadError.tsx |  |
| TNY-809 | TINY | MIN-422 | onClick onRetry | onClick in apps/web/src/components/ui/LoadError.tsx runs onRetry. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ui/LoadError.tsx (onClick) | INT-035 |

### FEAT-191 Component Modal

3 interaction(s) defined in apps/web/src/components/ui/Modal.tsx.

```mermaid
mindmap
  root((Component Modal))
    MIN_423[MIN-423 Buttons and links]
      TNY_810[TNY-810 onClick inline]
      TNY_811[TNY-811 onClick inline]
    MIN_424[MIN-424 Global listeners]
      TNY_812[TNY-812 addEventListener inline]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-191 | MAJOR | MOD-185 | Component Modal | 3 interaction(s) defined in apps/web/src/components/ui/Modal.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ui/Modal.tsx (Modal) | COMP-039 |
| MIN-423 | MINOR | FEAT-191 | Buttons and links | 2 'buttons and links' binding(s) in apps/web/src/components/ui/Modal.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ui/Modal.tsx |  |
| TNY-810 | TINY | MIN-423 | onClick inline | onClick in apps/web/src/components/ui/Modal.tsx runs inline: (e) => { if (e.target === e.currentTarget && !busy. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ui/Modal.tsx (onClick) | INT-037 |
| TNY-811 | TINY | MIN-423 | onClick inline | onClick in apps/web/src/components/ui/Modal.tsx runs inline: () => { if (!busy) onClose(); }. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ui/Modal.tsx (onClick) | INT-038 |
| MIN-424 | MINOR | FEAT-191 | Global listeners | 1 'global listeners' binding(s) in apps/web/src/components/ui/Modal.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ui/Modal.tsx |  |
| TNY-812 | TINY | MIN-424 | addEventListener inline | addEventListener in apps/web/src/components/ui/Modal.tsx runs inline: . | IMPLEMENTED | UNKNOWN | apps/web/src/components/ui/Modal.tsx (addEventListener) | INT-036 |

### FEAT-192 Component PaidPlans

3 interaction(s) defined in apps/web/src/components/PaidPlans.tsx.

```mermaid
mindmap
  root((Component PaidPlans))
    MIN_425[MIN-425 Buttons and links]
      TNY_813[TNY-813 onClick inline]
        NANO_2522[NANO-2522 State: setCycle]
      TNY_814[TNY-814 onClick inline]
        NANO_2523[NANO-2523 Request POST /api/v1/billing/checkout]
      TNY_815[TNY-815 onClick inline]
        NANO_2524[NANO-2524 Request POST /api/v1/billing/portal]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-192 | MAJOR | MOD-185 | Component PaidPlans | 3 interaction(s) defined in apps/web/src/components/PaidPlans.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/PaidPlans.tsx (PaidPlans) | COMP-012 |
| MIN-425 | MINOR | FEAT-192 | Buttons and links | 3 'buttons and links' binding(s) in apps/web/src/components/PaidPlans.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/PaidPlans.tsx |  |
| TNY-813 | TINY | MIN-425 | onClick inline | onClick in apps/web/src/components/PaidPlans.tsx runs inline: () => setCycle(c); changes state setCycle. | IMPLEMENTED | UNKNOWN | apps/web/src/components/PaidPlans.tsx (onClick) | INT-025 |
| NANO-2522 | NANO | TNY-813 | State: setCycle | Updates component state through setCycle. | IMPLEMENTED | UNKNOWN | apps/web/src/components/PaidPlans.tsx (setCycle) |  |
| TNY-814 | TINY | MIN-425 | onClick inline | onClick in apps/web/src/components/PaidPlans.tsx runs inline: () => go( '/api/v1/billing/checkout', { planTier: ; calls POST /api/v1/billing/checkout. | IMPLEMENTED | UNKNOWN | apps/web/src/components/PaidPlans.tsx (onClick) | INT-026 |
| NANO-2523 | NANO | TNY-814 | Request POST /api/v1/billing/checkout | Sends POST /api/v1/billing/checkout through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/components/PaidPlans.tsx | API-280 |
| TNY-815 | TINY | MIN-425 | onClick inline | onClick in apps/web/src/components/PaidPlans.tsx runs inline: () => go('/api/v1/billing/portal', {}, 'portal'); calls POST /api/v1/billing/portal. | IMPLEMENTED | UNKNOWN | apps/web/src/components/PaidPlans.tsx (onClick) | INT-027 |
| NANO-2524 | NANO | TNY-815 | Request POST /api/v1/billing/portal | Sends POST /api/v1/billing/portal through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/components/PaidPlans.tsx | API-281 |

### FEAT-259 Component ResumeFiles

4 interaction(s) defined in apps/web/src/components/ResumeFiles.tsx.

```mermaid
mindmap
  root((Component ResumeFiles))
    MIN_479[MIN-479 Buttons and links]
      TNY_879[TNY-879 onClick inline]
        NANO_2773[NANO-2773 Request GET /api/v1/files/:id/url]
      TNY_880[TNY-880 onClick inline]
        NANO_2774[NANO-2774 Request DELETE /api/v1/files/:id]
    MIN_480[MIN-480 Field input]
      TNY_881[TNY-881 onChange inline]
        NANO_2775[NANO-2775 State: setFile]
        NANO_2776[NANO-2776 State: setDone]
    MIN_481[MIN-481 Form submission]
      TNY_882[TNY-882 onSubmit upload]
        NANO_2777[NANO-2777 Stops the native form submit]
        NANO_2778[NANO-2778 State: setError]
        NANO_2779[NANO-2779 State: setDone]
        NANO_2780[NANO-2780 State: setBusy]
        NANO_2781[NANO-2781 State: setFiles]
        NANO_2782[NANO-2782 State: setFile]
        NANO_2783[NANO-2783 State: setInputKey]
        NANO_2784[NANO-2784 Request POST /api/v1/files]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-259 | MAJOR | MOD-185 | Component ResumeFiles | 4 interaction(s) defined in apps/web/src/components/ResumeFiles.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ResumeFiles.tsx (ResumeFiles) | COMP-046 |
| MIN-479 | MINOR | FEAT-259 | Buttons and links | 2 'buttons and links' binding(s) in apps/web/src/components/ResumeFiles.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ResumeFiles.tsx |  |
| TNY-879 | TINY | MIN-479 | onClick inline | onClick in apps/web/src/components/ResumeFiles.tsx runs inline: () => download(stored); calls GET /api/v1/files/:id/url. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ResumeFiles.tsx (onClick) | INT-238 |
| NANO-2773 | NANO | TNY-879 | Request GET /api/v1/files/:id/url | Sends GET /api/v1/files/:id/url through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/components/ResumeFiles.tsx | API-287 |
| TNY-880 | TINY | MIN-479 | onClick inline | onClick in apps/web/src/components/ResumeFiles.tsx runs inline: () => remove(stored); calls DELETE /api/v1/files/:id. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ResumeFiles.tsx (onClick) | INT-239 |
| NANO-2774 | NANO | TNY-880 | Request DELETE /api/v1/files/:id | Sends DELETE /api/v1/files/:id through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/components/ResumeFiles.tsx | API-289 |
| MIN-480 | MINOR | FEAT-259 | Field input | 1 'field input' binding(s) in apps/web/src/components/ResumeFiles.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ResumeFiles.tsx |  |
| TNY-881 | TINY | MIN-480 | onChange inline | onChange in apps/web/src/components/ResumeFiles.tsx runs inline: (e) => { setFile(e.target.files?.[0] ?? null); set; changes state setFile, setDone. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ResumeFiles.tsx (onChange) | INT-237 |
| NANO-2775 | NANO | TNY-881 | State: setFile | Updates component state through setFile. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ResumeFiles.tsx (setFile) |  |
| NANO-2776 | NANO | TNY-881 | State: setDone | Updates component state through setDone. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ResumeFiles.tsx (setDone) |  |
| MIN-481 | MINOR | FEAT-259 | Form submission | 1 'form submission' binding(s) in apps/web/src/components/ResumeFiles.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ResumeFiles.tsx |  |
| TNY-882 | TINY | MIN-481 | onSubmit upload | onSubmit in apps/web/src/components/ResumeFiles.tsx runs upload; changes state setError, setDone, setBusy, setFiles, setFile, setInputKey; calls POST /api/v1/files. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ResumeFiles.tsx (onSubmit) | INT-236 |
| NANO-2777 | NANO | TNY-882 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ResumeFiles.tsx |  |
| NANO-2778 | NANO | TNY-882 | State: setError | Updates component state through setError. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ResumeFiles.tsx (setError) |  |
| NANO-2779 | NANO | TNY-882 | State: setDone | Updates component state through setDone. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ResumeFiles.tsx (setDone) |  |
| NANO-2780 | NANO | TNY-882 | State: setBusy | Updates component state through setBusy. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ResumeFiles.tsx (setBusy) |  |
| NANO-2781 | NANO | TNY-882 | State: setFiles | Updates component state through setFiles. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ResumeFiles.tsx (setFiles) |  |
| NANO-2782 | NANO | TNY-882 | State: setFile | Updates component state through setFile. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ResumeFiles.tsx (setFile) |  |
| NANO-2783 | NANO | TNY-882 | State: setInputKey | Updates component state through setInputKey. | IMPLEMENTED | UNKNOWN | apps/web/src/components/ResumeFiles.tsx (setInputKey) |  |
| NANO-2784 | NANO | TNY-882 | Request POST /api/v1/files | Sends POST /api/v1/files through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/components/ResumeFiles.tsx | API-285 |

### FEAT-193 Component SessionErrorNotice

1 interaction(s) defined in apps/web/src/components/SessionErrorNotice.tsx.

```mermaid
mindmap
  root((Component SessionErrorNotice))
    MIN_426[MIN-426 Buttons and links]
      TNY_816[TNY-816 onClick inline]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-193 | MAJOR | MOD-185 | Component SessionErrorNotice | 1 interaction(s) defined in apps/web/src/components/SessionErrorNotice.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/SessionErrorNotice.tsx (SessionErrorNotice) | COMP-013 |
| MIN-426 | MINOR | FEAT-193 | Buttons and links | 1 'buttons and links' binding(s) in apps/web/src/components/SessionErrorNotice.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/SessionErrorNotice.tsx |  |
| TNY-816 | TINY | MIN-426 | onClick inline | onClick in apps/web/src/components/SessionErrorNotice.tsx runs inline: () => void retry(). | IMPLEMENTED | UNKNOWN | apps/web/src/components/SessionErrorNotice.tsx (onClick) | INT-028 |

### FEAT-194 Component SignOutOtherDevices

1 interaction(s) defined in apps/web/src/components/SignOutOtherDevices.tsx.

```mermaid
mindmap
  root((Component SignOutOtherDevices))
    MIN_427[MIN-427 Buttons and links]
      TNY_817[TNY-817 onClick inline]
        NANO_2525[NANO-2525 Request POST /api/v1/auth/sign-out-others]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-194 | MAJOR | MOD-185 | Component SignOutOtherDevices | 1 interaction(s) defined in apps/web/src/components/SignOutOtherDevices.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/SignOutOtherDevices.tsx (SignOutOtherDevices) | COMP-014 |
| MIN-427 | MINOR | FEAT-194 | Buttons and links | 1 'buttons and links' binding(s) in apps/web/src/components/SignOutOtherDevices.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/SignOutOtherDevices.tsx |  |
| TNY-817 | TINY | MIN-427 | onClick inline | onClick in apps/web/src/components/SignOutOtherDevices.tsx runs inline: () => void run(); calls POST /api/v1/auth/sign-out-others. | IMPLEMENTED | UNKNOWN | apps/web/src/components/SignOutOtherDevices.tsx (onClick) | INT-029 |
| NANO-2525 | NANO | TNY-817 | Request POST /api/v1/auth/sign-out-others | Sends POST /api/v1/auth/sign-out-others through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/components/SignOutOtherDevices.tsx | API-009 |

### FEAT-195 Component SkillsSection

3 interaction(s) defined in apps/web/src/components/SkillsSection.tsx.

```mermaid
mindmap
  root((Component SkillsSection))
    MIN_428[MIN-428 Field input]
      TNY_818[TNY-818 onChange inline]
        NANO_2526[NANO-2526 State: setPick]
    MIN_429[MIN-429 Form submission]
      TNY_819[TNY-819 onSubmit addSkill]
        NANO_2527[NANO-2527 Stops the native form submit]
        NANO_2528[NANO-2528 State: setAdding]
        NANO_2529[NANO-2529 State: setAddError]
        NANO_2530[NANO-2530 State: setPick]
        NANO_2531[NANO-2531 Request GET /api/v1/skills]
        NANO_2532[NANO-2532 Request GET /api/v1/skills/freshness/my]
        NANO_2533[NANO-2533 Request GET /api/v1/skills/:id/graph]
        NANO_2534[NANO-2534 Request POST /api/v1/skills/freshness]
    MIN_430[MIN-430 Retry after an error]
      TNY_820[TNY-820 onRetry inline]
        NANO_2535[NANO-2535 Request GET /api/v1/skills]
        NANO_2536[NANO-2536 Request GET /api/v1/skills/freshness/my]
        NANO_2537[NANO-2537 Request GET /api/v1/skills/:id/graph]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-195 | MAJOR | MOD-185 | Component SkillsSection | 3 interaction(s) defined in apps/web/src/components/SkillsSection.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/SkillsSection.tsx (SkillsSection) | COMP-015 |
| MIN-428 | MINOR | FEAT-195 | Field input | 1 'field input' binding(s) in apps/web/src/components/SkillsSection.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/SkillsSection.tsx |  |
| TNY-818 | TINY | MIN-428 | onChange inline | onChange in apps/web/src/components/SkillsSection.tsx runs inline: (e) => setPick(e.target.value); changes state setPick. | IMPLEMENTED | UNKNOWN | apps/web/src/components/SkillsSection.tsx (onChange) | INT-032 |
| NANO-2526 | NANO | TNY-818 | State: setPick | Updates component state through setPick. | IMPLEMENTED | UNKNOWN | apps/web/src/components/SkillsSection.tsx (setPick) |  |
| MIN-429 | MINOR | FEAT-195 | Form submission | 1 'form submission' binding(s) in apps/web/src/components/SkillsSection.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/SkillsSection.tsx |  |
| TNY-819 | TINY | MIN-429 | onSubmit addSkill | onSubmit in apps/web/src/components/SkillsSection.tsx runs addSkill; changes state setAdding, setAddError, setPick; calls GET /api/v1/skills, GET /api/v1/skills/freshness/my, GET /api/v1/skills/:id/graph, POST /api/v1/skills/freshness. | IMPLEMENTED | UNKNOWN | apps/web/src/components/SkillsSection.tsx (onSubmit) | INT-031 |
| NANO-2527 | NANO | TNY-819 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/components/SkillsSection.tsx |  |
| NANO-2528 | NANO | TNY-819 | State: setAdding | Updates component state through setAdding. | IMPLEMENTED | UNKNOWN | apps/web/src/components/SkillsSection.tsx (setAdding) |  |
| NANO-2529 | NANO | TNY-819 | State: setAddError | Updates component state through setAddError. | IMPLEMENTED | UNKNOWN | apps/web/src/components/SkillsSection.tsx (setAddError) |  |
| NANO-2530 | NANO | TNY-819 | State: setPick | Updates component state through setPick. | IMPLEMENTED | UNKNOWN | apps/web/src/components/SkillsSection.tsx (setPick) |  |
| NANO-2531 | NANO | TNY-819 | Request GET /api/v1/skills | Sends GET /api/v1/skills through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/components/SkillsSection.tsx | API-022 |
| NANO-2532 | NANO | TNY-819 | Request GET /api/v1/skills/freshness/my | Sends GET /api/v1/skills/freshness/my through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/components/SkillsSection.tsx | API-059 |
| NANO-2533 | NANO | TNY-819 | Request GET /api/v1/skills/:id/graph | Sends GET /api/v1/skills/:id/graph through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/components/SkillsSection.tsx | API-025 |
| NANO-2534 | NANO | TNY-819 | Request POST /api/v1/skills/freshness | Sends POST /api/v1/skills/freshness through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/components/SkillsSection.tsx | API-058 |
| MIN-430 | MINOR | FEAT-195 | Retry after an error | 1 'retry after an error' binding(s) in apps/web/src/components/SkillsSection.tsx. | IMPLEMENTED | UNKNOWN | apps/web/src/components/SkillsSection.tsx |  |
| TNY-820 | TINY | MIN-430 | onRetry inline | onRetry in apps/web/src/components/SkillsSection.tsx runs inline: () => void load(); calls GET /api/v1/skills, GET /api/v1/skills/freshness/my, GET /api/v1/skills/:id/graph. | IMPLEMENTED | UNKNOWN | apps/web/src/components/SkillsSection.tsx (onRetry) | INT-030 |
| NANO-2535 | NANO | TNY-820 | Request GET /api/v1/skills | Sends GET /api/v1/skills through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/components/SkillsSection.tsx | API-022 |
| NANO-2536 | NANO | TNY-820 | Request GET /api/v1/skills/freshness/my | Sends GET /api/v1/skills/freshness/my through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/components/SkillsSection.tsx | API-059 |
| NANO-2537 | NANO | TNY-820 | Request GET /api/v1/skills/:id/graph | Sends GET /api/v1/skills/:id/graph through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/components/SkillsSection.tsx | API-025 |

### FEAT-196 App-level listeners

4 interaction(s) defined in apps/web.

```mermaid
mindmap
  root((App-level listeners))
    MIN_431[MIN-431 Global listeners]
      TNY_821[TNY-821 addEventListener inline]
      TNY_822[TNY-822 addEventListener inline]
      TNY_823[TNY-823 addEventListener inline]
      TNY_824[TNY-824 addEventListener inline]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-196 | MAJOR | MOD-185 | App-level listeners | 4 interaction(s) defined in apps/web. | PARTIALLY_IMPLEMENTED | UNKNOWN | apps/web | MOD-002 |
| MIN-431 | MINOR | FEAT-196 | Global listeners | 4 'global listeners' binding(s) in apps/web. | IMPLEMENTED | UNKNOWN | apps/web |  |
| TNY-821 | TINY | MIN-431 | addEventListener inline | addEventListener in apps/web/src/pwa.ts runs inline: . | IMPLEMENTED | UNKNOWN | apps/web/src/pwa.ts (addEventListener) | INT-211 |
| TNY-822 | TINY | MIN-431 | addEventListener inline | addEventListener in apps/web/src/lib/SessionContext.tsx runs inline: . | IMPLEMENTED | UNKNOWN | apps/web/src/lib/SessionContext.tsx (addEventListener) | INT-039 |
| TNY-823 | TINY | MIN-431 | addEventListener inline | addEventListener in apps/web/src/lib/SessionContext.tsx runs inline: . | IMPLEMENTED | UNKNOWN | apps/web/src/lib/SessionContext.tsx (addEventListener) | INT-040 |
| TNY-824 | TINY | MIN-431 | addEventListener inline | addEventListener in apps/web/src/lib/SessionContext.tsx runs inline: . | IMPLEMENTED | UNKNOWN | apps/web/src/lib/SessionContext.tsx (addEventListener) | INT-041 |
