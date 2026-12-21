# apps/web modules, part 1 of 2

> **Frozen snapshot of 2026-12-21 (code at `e5c598a`, test results from `dd1a8cb`; no application code changed between them), maintained by hand.** Produced by a documentation generator that was removed on 2026-12-21; it is not regenerated. Verify against the source before relying on it, and correct a passage by hand ([GOVERNANCE.md §2](../../../governance/GOVERNANCE.md#documentation-is-authored-by-hand-no-generators)).

Produced from `master/MASTER_PROJECT_GRAPH.json` at commit `e5c598a` by the former `catalog.py` generator (removed 2026-12-21); maintained by hand since. Back to the [feature catalog](../FEATURE_CATALOG.md). Other parts: [part 2](web-2.md).

| Module | ID |
| --- | --- |
| [web/landing](#weblanding-mod-160) | MOD-160 |
| [web/*](#web-mod-161) | MOD-161 |
| [web/admin](#webadmin-mod-162) | MOD-162 |
| [web/applications](#webapplications-mod-163) | MOD-163 |
| [web/assessments](#webassessments-mod-164) | MOD-164 |
| [web/career](#webcareer-mod-165) | MOD-165 |
| [web/checkout](#webcheckout-mod-166) | MOD-166 |
| [web/dashboard](#webdashboard-mod-167) | MOD-167 |
| [web/evidence](#webevidence-mod-168) | MOD-168 |
| [web/forgot-password](#webforgot-password-mod-269) | MOD-269 |
| [web/goal](#webgoal-mod-270) | MOD-270 |
| [web/hiring](#webhiring-mod-169) | MOD-169 |
| [web/import](#webimport-mod-271) | MOD-271 |
| [web/jobs](#webjobs-mod-170) | MOD-170 |
| [web/learning](#weblearning-mod-171) | MOD-171 |
| [web/login](#weblogin-mod-172) | MOD-172 |
| [web/messages](#webmessages-mod-173) | MOD-173 |
| [web/network](#webnetwork-mod-174) | MOD-174 |
| [web/notifications](#webnotifications-mod-175) | MOD-175 |
| [web/portfolio](#webportfolio-mod-176) | MOD-176 |
| [web/privacy](#webprivacy-mod-177) | MOD-177 |
| [web/profile](#webprofile-mod-178) | MOD-178 |
| [web/reference](#webreference-mod-179) | MOD-179 |
| [web/reset-password](#webreset-password-mod-272) | MOD-272 |
| [web/resumes](#webresumes-mod-180) | MOD-180 |
| [web/settings](#websettings-mod-181) | MOD-181 |
| [web/signup](#websignup-mod-182) | MOD-182 |
| [web/terms](#webterms-mod-183) | MOD-183 |
| [web/verify](#webverify-mod-184) | MOD-184 |

## web/landing (MOD-160)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under / in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 1, NANO 1. **Status:** IMPLEMENTED 4. **Verification:** PATH_LEVEL 1, UNKNOWN 2, VERIFIED 1.

**Known gaps:** FEAT-155 no API call found in this screen file.

### Module map (to minor features)

```mermaid
mindmap
  root((web/landing))
    FEAT_155[FEAT-155 Screen /]
      MIN_283[MIN-283 Navigation]
```

### FEAT-155 Screen /

LandingPage at route / (public); 0 buttons, 0 forms, 0 inputs; calls 0 endpoint(s).

```mermaid
mindmap
  root((Screen /))
    MIN_283[MIN-283 Navigation]
      NANO_2098[NANO-2098 Link to /signup]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-155 | MAJOR | MOD-160 | Screen / | LandingPage at route / (public); 0 buttons, 0 forms, 0 inputs; calls 0 endpoint(s). Gaps: no API call found in this screen file | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (LandingPage) | SCR-001, TEST-162, TEST-194, TEST-195, TEST-199, TEST-220 ... |
| MIN-283 | MINOR | FEAT-155 | Navigation | Links from this screen to 1 other screen(s). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/LandingPage.tsx |  |
| NANO-2098 | NANO | MIN-283 | Link to /signup | Navigates to /signup (SignUpPage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/LandingPage.tsx | SCR-003 |


## web/* (MOD-161)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /* in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 1. **Status:** IMPLEMENTED 2. **Verification:** UNKNOWN 2.

**Known gaps:** FEAT-156 no API call found in this screen file.

### Module map (to minor features)

```mermaid
mindmap
  root((web/))
    FEAT_156[FEAT-156 Screen /]
```

### FEAT-156 Screen /*

NotFoundPage at route /* (public); 0 buttons, 0 forms, 0 inputs; calls 0 endpoint(s).

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-156 | MAJOR | MOD-161 | Screen /* | NotFoundPage at route /* (public); 0 buttons, 0 forms, 0 inputs; calls 0 endpoint(s). Gaps: no API call found in this screen file | IMPLEMENTED | UNKNOWN | apps/web/src/App.tsx (NotFoundPage) | SCR-029 |


## web/admin (MOD-162)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /admin in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 4, TINY 10, NANO 12. **Status:** IMPLEMENTED 28. **Verification:** PATH_LEVEL 14, UNKNOWN 13, VERIFIED 1.

### Module map (to minor features)

```mermaid
mindmap
  root((web/admin))
    FEAT_157[FEAT-157 Screen /admin]
      MIN_284[MIN-284 Screen states]
      MIN_285[MIN-285 Data and requests]
      MIN_286[MIN-286 Buttons and links]
      MIN_287[MIN-287 Field input]
```

### FEAT-157 Screen /admin

AdminPage at route /admin (signed-in only); 3 buttons, 0 forms, 3 inputs; calls 5 endpoint(s).

```mermaid
mindmap
  root((Screen /admin))
    MIN_284[MIN-284 Screen states]
      TNY_542[TNY-542 Loading indicator]
      TNY_543[TNY-543 Empty state]
      TNY_544[TNY-544 Error state]
    MIN_285[MIN-285 Data and requests]
      NANO_2099[NANO-2099 loadUsers to GET /api/v1/admin/users]
      NANO_2100[NANO-2100 loadLogs to GET /api/v1/admin/audit-logs]
      NANO_2101[NANO-2101 loadHealth to GET /api/v1/admin/health-diagnostics]
      NANO_2102[NANO-2102 changeStatus to PATCH /api/v1/admin/users/:id/status]
      NANO_2103[NANO-2103 toggleMaintenance to POST /api/v1/admin/maintenance]
    MIN_286[MIN-286 Buttons and links]
      TNY_545[TNY-545 onClick inline]
        NANO_2104[NANO-2104 Request PATCH /api/v1/admin/users/:id/status]
      TNY_546[TNY-546 onClick inline]
        NANO_2105[NANO-2105 Request GET /api/v1/admin/health-diagnostics]
      TNY_547[TNY-547 onClick inline]
        NANO_2106[NANO-2106 Request POST /api/v1/admin/maintenance]
    MIN_287[MIN-287 Field input]
      TNY_548[TNY-548 onChange inline]
        NANO_2107[NANO-2107 State: setSearch]
      TNY_549[TNY-549 onChange inline]
        NANO_2108[NANO-2108 State: setStatusFilter]
      TNY_550[TNY-550 onChange inline]
        NANO_2109[NANO-2109 State: setReason]
      TNY_551[TNY-551 onChange inline]
        NANO_2110[NANO-2110 State: setMaintenanceReason]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-157 | MAJOR | MOD-162 | Screen /admin | AdminPage at route /admin (signed-in only); 3 buttons, 0 forms, 3 inputs; calls 5 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (AdminPage) | SCR-028, TEST-184 |
| MIN-284 | MINOR | FEAT-157 | Screen states | Loading, empty and error presentation found in the screen source. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AdminPage.tsx |  |
| TNY-542 | TINY | MIN-284 | Loading indicator | Loading indicator rendered by AdminPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AdminPage.tsx |  |
| TNY-543 | TINY | MIN-284 | Empty state | Empty state rendered by AdminPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AdminPage.tsx |  |
| TNY-544 | TINY | MIN-284 | Error state | Error state rendered by AdminPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AdminPage.tsx |  |
| MIN-285 | MINOR | FEAT-157 | Data and requests | API endpoints this screen calls (5). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AdminPage.tsx |  |
| NANO-2099 | NANO | MIN-285 | loadUsers -> GET /api/v1/admin/users | loadUsers() in apps/web/src/pages/AdminPage.tsx sends GET /api/v1/admin/users. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/AdminPage.tsx | API-229 |
| NANO-2100 | NANO | MIN-285 | loadLogs -> GET /api/v1/admin/audit-logs | loadLogs() in apps/web/src/pages/AdminPage.tsx sends GET /api/v1/admin/audit-logs. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/AdminPage.tsx | API-234 |
| NANO-2101 | NANO | MIN-285 | loadHealth -> GET /api/v1/admin/health-diagnostics | loadHealth() in apps/web/src/pages/AdminPage.tsx sends GET /api/v1/admin/health-diagnostics. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/AdminPage.tsx | API-235 |
| NANO-2102 | NANO | MIN-285 | changeStatus -> PATCH /api/v1/admin/users/:id/status | changeStatus() in apps/web/src/pages/AdminPage.tsx sends PATCH /api/v1/admin/users/:id/status. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/AdminPage.tsx | API-230 |
| NANO-2103 | NANO | MIN-285 | toggleMaintenance -> POST /api/v1/admin/maintenance | toggleMaintenance() in apps/web/src/pages/AdminPage.tsx sends POST /api/v1/admin/maintenance. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/AdminPage.tsx | API-236 |
| MIN-286 | MINOR | FEAT-157 | Buttons and links | 3 'buttons and links' binding(s) in apps/web/src/pages/AdminPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AdminPage.tsx |  |
| TNY-545 | TINY | MIN-286 | onClick inline | onClick in apps/web/src/pages/AdminPage.tsx runs inline: () => void changeStatus(user, action.to); calls PATCH /api/v1/admin/users/:id/status. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AdminPage.tsx (onClick) | INT-045 |
| NANO-2104 | NANO | TNY-545 | Request PATCH /api/v1/admin/users/:id/status | Sends PATCH /api/v1/admin/users/:id/status through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/AdminPage.tsx | API-230 |
| TNY-546 | TINY | MIN-286 | onClick inline | onClick in apps/web/src/pages/AdminPage.tsx runs inline: () => void loadHealth(); calls GET /api/v1/admin/health-diagnostics. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AdminPage.tsx (onClick) | INT-046 |
| NANO-2105 | NANO | TNY-546 | Request GET /api/v1/admin/health-diagnostics | Sends GET /api/v1/admin/health-diagnostics through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/AdminPage.tsx | API-235 |
| TNY-547 | TINY | MIN-286 | onClick inline | onClick in apps/web/src/pages/AdminPage.tsx runs inline: () => void toggleMaintenance(!(diag?.inMaintenance; calls POST /api/v1/admin/maintenance. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AdminPage.tsx (onClick) | INT-047 |
| NANO-2106 | NANO | TNY-547 | Request POST /api/v1/admin/maintenance | Sends POST /api/v1/admin/maintenance through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/AdminPage.tsx | API-236 |
| MIN-287 | MINOR | FEAT-157 | Field input | 4 'field input' binding(s) in apps/web/src/pages/AdminPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AdminPage.tsx |  |
| TNY-548 | TINY | MIN-287 | onChange inline | onChange in apps/web/src/pages/AdminPage.tsx runs inline: (e) => setSearch(e.target.value); changes state setSearch. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AdminPage.tsx (onChange) | INT-042 |
| NANO-2107 | NANO | TNY-548 | State: setSearch | Updates component state through setSearch. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/AdminPage.tsx (setSearch) |  |
| TNY-549 | TINY | MIN-287 | onChange inline | onChange in apps/web/src/pages/AdminPage.tsx runs inline: (e) => setStatusFilter(e.target.value); changes state setStatusFilter. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AdminPage.tsx (onChange) | INT-043 |
| NANO-2108 | NANO | TNY-549 | State: setStatusFilter | Updates component state through setStatusFilter. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/AdminPage.tsx (setStatusFilter) |  |
| TNY-550 | TINY | MIN-287 | onChange inline | onChange in apps/web/src/pages/AdminPage.tsx runs inline: (e) => setReason(e.target.value); changes state setReason. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AdminPage.tsx (onChange) | INT-044 |
| NANO-2109 | NANO | TNY-550 | State: setReason | Updates component state through setReason. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/AdminPage.tsx (setReason) |  |
| TNY-551 | TINY | MIN-287 | onChange inline | onChange in apps/web/src/pages/AdminPage.tsx runs inline: (e) => setMaintenanceReason(e.target.value); changes state setMaintenanceReason. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AdminPage.tsx (onChange) | INT-048 |
| NANO-2110 | NANO | TNY-551 | State: setMaintenanceReason | Updates component state through setMaintenanceReason. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/AdminPage.tsx (setMaintenanceReason) |  |


## web/applications (MOD-163)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /applications in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 6, TINY 12, NANO 14. **Status:** IMPLEMENTED 34. **Verification:** PATH_LEVEL 18, UNKNOWN 15, VERIFIED 1.

### Module map (to minor features)

```mermaid
mindmap
  root((web/applications))
    FEAT_158[FEAT-158 Screen /applications]
      MIN_288[MIN-288 Screen states]
      MIN_289[MIN-289 Data and requests]
      MIN_290[MIN-290 Navigation]
      MIN_291[MIN-291 Buttons and links]
      MIN_292[MIN-292 Dialog close]
      MIN_293[MIN-293 Retry after an error]
```

### FEAT-158 Screen /applications

ApplicationsPage at route /applications (signed-in only); 6 buttons, 0 forms, 0 inputs; calls 2 endpoint(s).

```mermaid
mindmap
  root((Screen /applications))
    MIN_288[MIN-288 Screen states]
      TNY_552[TNY-552 Loading indicator]
      TNY_553[TNY-553 Empty state]
      TNY_554[TNY-554 Error state]
    MIN_289[MIN-289 Data and requests]
      NANO_2111[NANO-2111 load to GET /api/v1/applications/my]
      NANO_2763[NANO-2763 move to POST /api/v1/applications/:id/transition]
    MIN_290[MIN-290 Navigation]
      NANO_2113[NANO-2113 Link to /jobs]
    MIN_291[MIN-291 Buttons and links]
      TNY_555[TNY-555 onClick inline]
        NANO_2764[NANO-2764 State: setActionError]
        NANO_2765[NANO-2765 State: setAccepting]
      TNY_556[TNY-556 onClick inline]
        NANO_2766[NANO-2766 State: setActionError]
        NANO_2116[NANO-2116 State: setWithdrawing]
      TNY_557[TNY-557 onClick inline]
        NANO_2767[NANO-2767 State: setWithdrawing]
      TNY_874[TNY-874 onClick inline]
        NANO_2768[NANO-2768 Request POST /api/v1/applications/:id/transition]
      TNY_875[TNY-875 onClick inline]
        NANO_2769[NANO-2769 State: setAccepting]
      TNY_876[TNY-876 onClick inline]
        NANO_2770[NANO-2770 Request POST /api/v1/applications/:id/transition]
    MIN_292[MIN-292 Dialog close]
      TNY_877[TNY-877 onClose inline]
        NANO_2771[NANO-2771 State: setWithdrawing]
      TNY_878[TNY-878 onClose inline]
        NANO_2772[NANO-2772 State: setAccepting]
    MIN_293[MIN-293 Retry after an error]
      TNY_559[TNY-559 onRetry inline]
        NANO_2119[NANO-2119 Request GET /api/v1/applications/my]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-158 | MAJOR | MOD-163 | Screen /applications | ApplicationsPage at route /applications (signed-in only); 6 buttons, 0 forms, 0 inputs; calls 2 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (ApplicationsPage) | SCR-012, TEST-162, TEST-178, TEST-220, TEST-269 |
| MIN-288 | MINOR | FEAT-158 | Screen states | Loading, empty and error presentation found in the screen source. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ApplicationsPage.tsx |  |
| TNY-552 | TINY | MIN-288 | Loading indicator | Loading indicator rendered by ApplicationsPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ApplicationsPage.tsx |  |
| TNY-553 | TINY | MIN-288 | Empty state | Empty state rendered by ApplicationsPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ApplicationsPage.tsx |  |
| TNY-554 | TINY | MIN-288 | Error state | Error state rendered by ApplicationsPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ApplicationsPage.tsx |  |
| MIN-289 | MINOR | FEAT-158 | Data and requests | API endpoints this screen calls (2). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ApplicationsPage.tsx |  |
| NANO-2111 | NANO | MIN-289 | load -> GET /api/v1/applications/my | load() in apps/web/src/pages/ApplicationsPage.tsx sends GET /api/v1/applications/my. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ApplicationsPage.tsx | API-048 |
| NANO-2763 | NANO | MIN-289 | move -> POST /api/v1/applications/:id/transition | move() in apps/web/src/pages/ApplicationsPage.tsx sends POST /api/v1/applications/:id/transition. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ApplicationsPage.tsx | API-051 |
| MIN-290 | MINOR | FEAT-158 | Navigation | Links from this screen to 1 other screen(s). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ApplicationsPage.tsx |  |
| NANO-2113 | NANO | MIN-290 | Link to /jobs | Navigates to /jobs (JobsPage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ApplicationsPage.tsx | SCR-007 |
| MIN-291 | MINOR | FEAT-158 | Buttons and links | 6 'buttons and links' binding(s) in apps/web/src/pages/ApplicationsPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ApplicationsPage.tsx |  |
| TNY-555 | TINY | MIN-291 | onClick inline | onClick in apps/web/src/pages/ApplicationsPage.tsx runs inline: () => { setActionError(null); setAccepting(applica; changes state setActionError, setAccepting. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ApplicationsPage.tsx (onClick) | INT-049 |
| NANO-2764 | NANO | TNY-555 | State: setActionError | Updates component state through setActionError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ApplicationsPage.tsx (setActionError) |  |
| NANO-2765 | NANO | TNY-555 | State: setAccepting | Updates component state through setAccepting. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ApplicationsPage.tsx (setAccepting) |  |
| TNY-556 | TINY | MIN-291 | onClick inline | onClick in apps/web/src/pages/ApplicationsPage.tsx runs inline: () => { setActionError(null); setWithdrawing(appli; changes state setActionError, setWithdrawing. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ApplicationsPage.tsx (onClick) | INT-052 |
| NANO-2766 | NANO | TNY-556 | State: setActionError | Updates component state through setActionError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ApplicationsPage.tsx (setActionError) |  |
| NANO-2116 | NANO | TNY-556 | State: setWithdrawing | Updates component state through setWithdrawing. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ApplicationsPage.tsx (setWithdrawing) |  |
| TNY-557 | TINY | MIN-291 | onClick inline | onClick in apps/web/src/pages/ApplicationsPage.tsx runs inline: () => setWithdrawing(null); changes state setWithdrawing. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ApplicationsPage.tsx (onClick) | INT-053 |
| NANO-2767 | NANO | TNY-557 | State: setWithdrawing | Updates component state through setWithdrawing. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ApplicationsPage.tsx (setWithdrawing) |  |
| TNY-874 | TINY | MIN-291 | onClick inline | onClick in apps/web/src/pages/ApplicationsPage.tsx runs inline: () => void move(withdrawing, 'withdrawn'); calls POST /api/v1/applications/:id/transition. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ApplicationsPage.tsx (onClick) | INT-241 |
| NANO-2768 | NANO | TNY-874 | Request POST /api/v1/applications/:id/transition | Sends POST /api/v1/applications/:id/transition through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ApplicationsPage.tsx | API-051 |
| TNY-875 | TINY | MIN-291 | onClick inline | onClick in apps/web/src/pages/ApplicationsPage.tsx runs inline: () => setAccepting(null); changes state setAccepting. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ApplicationsPage.tsx (onClick) | INT-243 |
| NANO-2769 | NANO | TNY-875 | State: setAccepting | Updates component state through setAccepting. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ApplicationsPage.tsx (setAccepting) |  |
| TNY-876 | TINY | MIN-291 | onClick inline | onClick in apps/web/src/pages/ApplicationsPage.tsx runs inline: () => void move(accepting, 'hired'); calls POST /api/v1/applications/:id/transition. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ApplicationsPage.tsx (onClick) | INT-244 |
| NANO-2770 | NANO | TNY-876 | Request POST /api/v1/applications/:id/transition | Sends POST /api/v1/applications/:id/transition through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ApplicationsPage.tsx | API-051 |
| MIN-292 | MINOR | FEAT-158 | Dialog close | 2 'dialog close' binding(s) in apps/web/src/pages/ApplicationsPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ApplicationsPage.tsx |  |
| TNY-877 | TINY | MIN-292 | onClose inline | onClose in apps/web/src/pages/ApplicationsPage.tsx runs inline: () => setWithdrawing(null); changes state setWithdrawing. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ApplicationsPage.tsx (onClose) | INT-240 |
| NANO-2771 | NANO | TNY-877 | State: setWithdrawing | Updates component state through setWithdrawing. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ApplicationsPage.tsx (setWithdrawing) |  |
| TNY-878 | TINY | MIN-292 | onClose inline | onClose in apps/web/src/pages/ApplicationsPage.tsx runs inline: () => setAccepting(null); changes state setAccepting. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ApplicationsPage.tsx (onClose) | INT-242 |
| NANO-2772 | NANO | TNY-878 | State: setAccepting | Updates component state through setAccepting. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ApplicationsPage.tsx (setAccepting) |  |
| MIN-293 | MINOR | FEAT-158 | Retry after an error | 1 'retry after an error' binding(s) in apps/web/src/pages/ApplicationsPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ApplicationsPage.tsx |  |
| TNY-559 | TINY | MIN-293 | onRetry inline | onRetry in apps/web/src/pages/ApplicationsPage.tsx runs inline: () => void load(); calls GET /api/v1/applications/my. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ApplicationsPage.tsx (onRetry) | INT-050 |
| NANO-2119 | NANO | TNY-559 | Request GET /api/v1/applications/my | Sends GET /api/v1/applications/my through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ApplicationsPage.tsx | API-048 |


## web/assessments (MOD-164)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /assessments in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 7, TINY 9, NANO 15. **Status:** IMPLEMENTED 32, UNKNOWN 1. **Verification:** PATH_LEVEL 15, UNKNOWN 17, VERIFIED 1.

### Module map (to minor features)

```mermaid
mindmap
  root((web/assessments))
    FEAT_159[FEAT-159 Screen /assessments]
      MIN_294[MIN-294 Screen states]
      MIN_295[MIN-295 Data and requests]
      MIN_475[MIN-475 Navigation]
      MIN_296[MIN-296 Buttons and links]
      MIN_297[MIN-297 Field input]
      MIN_298[MIN-298 Form submission]
      MIN_299[MIN-299 Retry after an error]
```

### FEAT-159 Screen /assessments

AssessmentsPage at route /assessments (signed-in only); 3 buttons, 1 forms, 0 inputs; calls 3 endpoint(s).

```mermaid
mindmap
  root((Screen /assessments))
    MIN_294[MIN-294 Screen states]
      TNY_560[TNY-560 Loading indicator]
      TNY_561[TNY-561 Error state]
      TNY_562[TNY-562 Empty state not found - UNKNOWN]
    MIN_295[MIN-295 Data and requests]
      NANO_2120[NANO-2120 load to GET /api/v1/challenges]
      NANO_2121[NANO-2121 start to POST /api/v1/challenges/:id/start-session]
      NANO_2122[NANO-2122 submit to POST /api/v1/challenges/:id/submit]
    MIN_475[MIN-475 Navigation]
      NANO_2746[NANO-2746 Link to /profile]
    MIN_296[MIN-296 Buttons and links]
      TNY_563[TNY-563 onClick inline]
        NANO_2123[NANO-2123 State: setActive]
      TNY_564[TNY-564 onClick inline]
        NANO_2124[NANO-2124 Request POST /api/v1/challenges/:id/start-session]
    MIN_297[MIN-297 Field input]
      TNY_565[TNY-565 onChange inline]
        NANO_2125[NANO-2125 State: setLanguage]
      TNY_566[TNY-566 onChange inline]
        NANO_2126[NANO-2126 State: setCode]
    MIN_298[MIN-298 Form submission]
      TNY_567[TNY-567 onSubmit submit]
        NANO_2127[NANO-2127 Stops the native form submit]
        NANO_2128[NANO-2128 State: setError]
        NANO_2129[NANO-2129 State: setBusy]
        NANO_2130[NANO-2130 State: setSaved]
        NANO_2131[NANO-2131 State: setActive]
        NANO_2132[NANO-2132 Request POST /api/v1/challenges/:id/submit]
    MIN_299[MIN-299 Retry after an error]
      TNY_568[TNY-568 onRetry inline]
        NANO_2133[NANO-2133 Request GET /api/v1/challenges]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-159 | MAJOR | MOD-164 | Screen /assessments | AssessmentsPage at route /assessments (signed-in only); 3 buttons, 1 forms, 0 inputs; calls 3 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (AssessmentsPage) | SCR-027, TEST-162, TEST-176, TEST-220 |
| MIN-294 | MINOR | FEAT-159 | Screen states | Loading, empty and error presentation found in the screen source; not found: Empty state. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AssessmentsPage.tsx |  |
| TNY-560 | TINY | MIN-294 | Loading indicator | Loading indicator rendered by AssessmentsPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AssessmentsPage.tsx |  |
| TNY-561 | TINY | MIN-294 | Error state | Error state rendered by AssessmentsPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AssessmentsPage.tsx |  |
| TNY-562 | TINY | MIN-294 | Empty state (not found) | No empty state pattern was detected in apps/web/src/pages/AssessmentsPage.tsx although the screen calls the API. May be handled by a shared component; confirm before treating as a gap. | UNKNOWN | UNKNOWN | apps/web/src/pages/AssessmentsPage.tsx |  |
| MIN-295 | MINOR | FEAT-159 | Data and requests | API endpoints this screen calls (3). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AssessmentsPage.tsx |  |
| NANO-2120 | NANO | MIN-295 | load -> GET /api/v1/challenges | load() in apps/web/src/pages/AssessmentsPage.tsx sends GET /api/v1/challenges. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/AssessmentsPage.tsx | API-091 |
| NANO-2121 | NANO | MIN-295 | start -> POST /api/v1/challenges/:id/start-session | start() in apps/web/src/pages/AssessmentsPage.tsx sends POST /api/v1/challenges/:id/start-session. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/AssessmentsPage.tsx | API-094 |
| NANO-2122 | NANO | MIN-295 | submit -> POST /api/v1/challenges/:id/submit | submit() in apps/web/src/pages/AssessmentsPage.tsx sends POST /api/v1/challenges/:id/submit. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/AssessmentsPage.tsx | API-095 |
| MIN-475 | MINOR | FEAT-159 | Navigation | Links from this screen to 1 other screen(s). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AssessmentsPage.tsx |  |
| NANO-2746 | NANO | MIN-475 | Link to /profile | Navigates to /profile (ProfilePage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/AssessmentsPage.tsx | SCR-014 |
| MIN-296 | MINOR | FEAT-159 | Buttons and links | 2 'buttons and links' binding(s) in apps/web/src/pages/AssessmentsPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AssessmentsPage.tsx |  |
| TNY-563 | TINY | MIN-296 | onClick inline | onClick in apps/web/src/pages/AssessmentsPage.tsx runs inline: () => setActive(null); changes state setActive. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AssessmentsPage.tsx (onClick) | INT-057 |
| NANO-2123 | NANO | TNY-563 | State: setActive | Updates component state through setActive. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/AssessmentsPage.tsx (setActive) |  |
| TNY-564 | TINY | MIN-296 | onClick inline | onClick in apps/web/src/pages/AssessmentsPage.tsx runs inline: () => void start(c); calls POST /api/v1/challenges/:id/start-session. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AssessmentsPage.tsx (onClick) | INT-059 |
| NANO-2124 | NANO | TNY-564 | Request POST /api/v1/challenges/:id/start-session | Sends POST /api/v1/challenges/:id/start-session through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/AssessmentsPage.tsx | API-094 |
| MIN-297 | MINOR | FEAT-159 | Field input | 2 'field input' binding(s) in apps/web/src/pages/AssessmentsPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AssessmentsPage.tsx |  |
| TNY-565 | TINY | MIN-297 | onChange inline | onChange in apps/web/src/pages/AssessmentsPage.tsx runs inline: (e) => setLanguage(e.target.value); changes state setLanguage. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AssessmentsPage.tsx (onChange) | INT-055 |
| NANO-2125 | NANO | TNY-565 | State: setLanguage | Updates component state through setLanguage. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/AssessmentsPage.tsx (setLanguage) |  |
| TNY-566 | TINY | MIN-297 | onChange inline | onChange in apps/web/src/pages/AssessmentsPage.tsx runs inline: (e) => setCode(e.target.value); changes state setCode. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AssessmentsPage.tsx (onChange) | INT-056 |
| NANO-2126 | NANO | TNY-566 | State: setCode | Updates component state through setCode. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/AssessmentsPage.tsx (setCode) |  |
| MIN-298 | MINOR | FEAT-159 | Form submission | 1 'form submission' binding(s) in apps/web/src/pages/AssessmentsPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AssessmentsPage.tsx |  |
| TNY-567 | TINY | MIN-298 | onSubmit submit | onSubmit in apps/web/src/pages/AssessmentsPage.tsx runs submit; changes state setError, setBusy, setSaved, setActive; calls POST /api/v1/challenges/:id/submit. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AssessmentsPage.tsx (onSubmit) | INT-054 |
| NANO-2127 | NANO | TNY-567 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/AssessmentsPage.tsx |  |
| NANO-2128 | NANO | TNY-567 | State: setError | Updates component state through setError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/AssessmentsPage.tsx (setError) |  |
| NANO-2129 | NANO | TNY-567 | State: setBusy | Updates component state through setBusy. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/AssessmentsPage.tsx (setBusy) |  |
| NANO-2130 | NANO | TNY-567 | State: setSaved | Updates component state through setSaved. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/AssessmentsPage.tsx (setSaved) |  |
| NANO-2131 | NANO | TNY-567 | State: setActive | Updates component state through setActive. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/AssessmentsPage.tsx (setActive) |  |
| NANO-2132 | NANO | TNY-567 | Request POST /api/v1/challenges/:id/submit | Sends POST /api/v1/challenges/:id/submit through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/AssessmentsPage.tsx | API-095 |
| MIN-299 | MINOR | FEAT-159 | Retry after an error | 1 'retry after an error' binding(s) in apps/web/src/pages/AssessmentsPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AssessmentsPage.tsx |  |
| TNY-568 | TINY | MIN-299 | onRetry inline | onRetry in apps/web/src/pages/AssessmentsPage.tsx runs inline: () => void load(); calls GET /api/v1/challenges. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/AssessmentsPage.tsx (onRetry) | INT-058 |
| NANO-2133 | NANO | TNY-568 | Request GET /api/v1/challenges | Sends GET /api/v1/challenges through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/AssessmentsPage.tsx | API-091 |


## web/career (MOD-165)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /career in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 6, TINY 7, NANO 15. **Status:** IMPLEMENTED 29, UNKNOWN 1. **Verification:** PATH_LEVEL 12, UNKNOWN 17, VERIFIED 1.

### Module map (to minor features)

```mermaid
mindmap
  root((web/career))
    FEAT_160[FEAT-160 Screen /career]
      MIN_300[MIN-300 Screen states]
      MIN_301[MIN-301 Data and requests]
      MIN_302[MIN-302 Navigation]
      MIN_303[MIN-303 Field input]
      MIN_304[MIN-304 Form submission]
      MIN_305[MIN-305 Retry after an error]
```

### FEAT-160 Screen /career

CareerPage at route /career (signed-in only); 1 buttons, 1 forms, 0 inputs; calls 4 endpoint(s).

```mermaid
mindmap
  root((Screen /career))
    MIN_300[MIN-300 Screen states]
      TNY_569[TNY-569 Loading indicator]
      TNY_570[TNY-570 Error state]
      TNY_571[TNY-571 Empty state not found - UNKNOWN]
    MIN_301[MIN-301 Data and requests]
      NANO_2134[NANO-2134 load to GET /api/v1/skills]
      NANO_2135[NANO-2135 load to GET /api/v1/skills/freshness/my]
      NANO_2136[NANO-2136 load to GET /api/v1/candidates/:candidateId/work-hi...]
      NANO_2137[NANO-2137 check to POST /api/v1/career/milestones/readiness]
    MIN_302[MIN-302 Navigation]
      NANO_2138[NANO-2138 Link to /profile]
    MIN_303[MIN-303 Field input]
      TNY_572[TNY-572 onChange inline]
        NANO_2139[NANO-2139 State: setRole]
      TNY_573[TNY-573 onChange inline]
        NANO_2140[NANO-2140 State: setEducation]
    MIN_304[MIN-304 Form submission]
      TNY_574[TNY-574 onSubmit check]
        NANO_2141[NANO-2141 Stops the native form submit]
        NANO_2142[NANO-2142 State: setError]
        NANO_2143[NANO-2143 State: setBusy]
        NANO_2144[NANO-2144 State: setResult]
        NANO_2145[NANO-2145 Request POST /api/v1/career/milestones/readiness]
    MIN_305[MIN-305 Retry after an error]
      TNY_575[TNY-575 onRetry inline]
        NANO_2146[NANO-2146 Request GET /api/v1/skills]
        NANO_2147[NANO-2147 Request GET /api/v1/skills/freshness/my]
        NANO_2148[NANO-2148 Request GET /api/v1/candidates/:candidateId/work-hi...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-160 | MAJOR | MOD-165 | Screen /career | CareerPage at route /career (signed-in only); 1 buttons, 1 forms, 0 inputs; calls 4 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (CareerPage) | SCR-021, TEST-162, TEST-173 |
| MIN-300 | MINOR | FEAT-160 | Screen states | Loading, empty and error presentation found in the screen source; not found: Empty state. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/CareerPage.tsx |  |
| TNY-569 | TINY | MIN-300 | Loading indicator | Loading indicator rendered by CareerPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/CareerPage.tsx |  |
| TNY-570 | TINY | MIN-300 | Error state | Error state rendered by CareerPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/CareerPage.tsx |  |
| TNY-571 | TINY | MIN-300 | Empty state (not found) | No empty state pattern was detected in apps/web/src/pages/CareerPage.tsx although the screen calls the API. May be handled by a shared component; confirm before treating as a gap. | UNKNOWN | UNKNOWN | apps/web/src/pages/CareerPage.tsx |  |
| MIN-301 | MINOR | FEAT-160 | Data and requests | API endpoints this screen calls (4). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/CareerPage.tsx |  |
| NANO-2134 | NANO | MIN-301 | load -> GET /api/v1/skills | load() in apps/web/src/pages/CareerPage.tsx sends GET /api/v1/skills. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/CareerPage.tsx | API-022 |
| NANO-2135 | NANO | MIN-301 | load -> GET /api/v1/skills/freshness/my | load() in apps/web/src/pages/CareerPage.tsx sends GET /api/v1/skills/freshness/my. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/CareerPage.tsx | API-059 |
| NANO-2136 | NANO | MIN-301 | load -> GET /api/v1/candidates/:candidateId/work-history | load() in apps/web/src/pages/CareerPage.tsx sends GET /api/v1/candidates/:candidateId/work-history. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/CareerPage.tsx | API-276 |
| NANO-2137 | NANO | MIN-301 | check -> POST /api/v1/career/milestones/readiness | check() in apps/web/src/pages/CareerPage.tsx sends POST /api/v1/career/milestones/readiness. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/CareerPage.tsx | API-167 |
| MIN-302 | MINOR | FEAT-160 | Navigation | Links from this screen to 1 other screen(s). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/CareerPage.tsx |  |
| NANO-2138 | NANO | MIN-302 | Link to /profile | Navigates to /profile (ProfilePage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/CareerPage.tsx | SCR-014 |
| MIN-303 | MINOR | FEAT-160 | Field input | 2 'field input' binding(s) in apps/web/src/pages/CareerPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/CareerPage.tsx |  |
| TNY-572 | TINY | MIN-303 | onChange inline | onChange in apps/web/src/pages/CareerPage.tsx runs inline: (e) => setRole(e.target.value); changes state setRole. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/CareerPage.tsx (onChange) | INT-062 |
| NANO-2139 | NANO | TNY-572 | State: setRole | Updates component state through setRole. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/CareerPage.tsx (setRole) |  |
| TNY-573 | TINY | MIN-303 | onChange inline | onChange in apps/web/src/pages/CareerPage.tsx runs inline: (e) => setEducation(e.target.value); changes state setEducation. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/CareerPage.tsx (onChange) | INT-063 |
| NANO-2140 | NANO | TNY-573 | State: setEducation | Updates component state through setEducation. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/CareerPage.tsx (setEducation) |  |
| MIN-304 | MINOR | FEAT-160 | Form submission | 1 'form submission' binding(s) in apps/web/src/pages/CareerPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/CareerPage.tsx |  |
| TNY-574 | TINY | MIN-304 | onSubmit check | onSubmit in apps/web/src/pages/CareerPage.tsx runs check; changes state setError, setBusy, setResult; calls POST /api/v1/career/milestones/readiness. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/CareerPage.tsx (onSubmit) | INT-061 |
| NANO-2141 | NANO | TNY-574 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/CareerPage.tsx |  |
| NANO-2142 | NANO | TNY-574 | State: setError | Updates component state through setError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/CareerPage.tsx (setError) |  |
| NANO-2143 | NANO | TNY-574 | State: setBusy | Updates component state through setBusy. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/CareerPage.tsx (setBusy) |  |
| NANO-2144 | NANO | TNY-574 | State: setResult | Updates component state through setResult. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/CareerPage.tsx (setResult) |  |
| NANO-2145 | NANO | TNY-574 | Request POST /api/v1/career/milestones/readiness | Sends POST /api/v1/career/milestones/readiness through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/CareerPage.tsx | API-167 |
| MIN-305 | MINOR | FEAT-160 | Retry after an error | 1 'retry after an error' binding(s) in apps/web/src/pages/CareerPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/CareerPage.tsx |  |
| TNY-575 | TINY | MIN-305 | onRetry inline | onRetry in apps/web/src/pages/CareerPage.tsx runs inline: () => void load(); calls GET /api/v1/skills, GET /api/v1/skills/freshness/my, GET /api/v1/candidates/:candidateId/work-history. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/CareerPage.tsx (onRetry) | INT-060 |
| NANO-2146 | NANO | TNY-575 | Request GET /api/v1/skills | Sends GET /api/v1/skills through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/CareerPage.tsx | API-022 |
| NANO-2147 | NANO | TNY-575 | Request GET /api/v1/skills/freshness/my | Sends GET /api/v1/skills/freshness/my through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/CareerPage.tsx | API-059 |
| NANO-2148 | NANO | TNY-575 | Request GET /api/v1/candidates/:candidateId/work-history | Sends GET /api/v1/candidates/:candidateId/work-history through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/CareerPage.tsx | API-276 |


## web/checkout (MOD-166)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /checkout in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 1. **Status:** IMPLEMENTED 2. **Verification:** UNKNOWN 1, VERIFIED 1.

**Known gaps:** FEAT-161 no API call found in this screen file.

### Module map (to minor features)

```mermaid
mindmap
  root((web/checkout))
    FEAT_161[FEAT-161 Screen /checkout]
```

### FEAT-161 Screen /checkout

CheckoutPage at route /checkout (public); 0 buttons, 0 forms, 0 inputs; calls 0 endpoint(s).

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-161 | MAJOR | MOD-166 | Screen /checkout | CheckoutPage at route /checkout (public); 0 buttons, 0 forms, 0 inputs; calls 0 endpoint(s). Gaps: no API call found in this screen file | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (CheckoutPage) | SCR-004, TEST-162, TEST-177, TEST-183, TEST-194, TEST-220 |


## web/dashboard (MOD-167)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /dashboard in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 3, TINY 3, NANO 9. **Status:** IMPLEMENTED 16, UNKNOWN 1. **Verification:** PATH_LEVEL 5, UNKNOWN 11, VERIFIED 1.

### Module map (to minor features)

```mermaid
mindmap
  root((web/dashboard))
    FEAT_162[FEAT-162 Screen /dashboard]
      MIN_306[MIN-306 Screen states]
      MIN_307[MIN-307 Data and requests]
      MIN_308[MIN-308 Navigation]
```

### FEAT-162 Screen /dashboard

DashboardPage at route /dashboard (signed-in only); 0 buttons, 0 forms, 0 inputs; calls 7 endpoint(s).

```mermaid
mindmap
  root((Screen /dashboard))
    MIN_306[MIN-306 Screen states]
      TNY_576[TNY-576 Loading indicator]
      TNY_577[TNY-577 Error state]
      TNY_578[TNY-578 Empty state not found - UNKNOWN]
    MIN_307[MIN-307 Data and requests]
      NANO_2149[NANO-2149 CandidateDashboard to GET /api/v1/applications/my]
      NANO_2150[NANO-2150 CandidateDashboard to GET /api/v1/candidates/:candi...]
      NANO_2151[NANO-2151 CandidateDashboard to GET /api/v1/evidence/mine]
      NANO_2152[NANO-2152 CandidateDashboard to GET /api/v1/jobs]
      NANO_2747[NANO-2747 CandidateDashboard to GET /api/v1/goals/mine]
      NANO_2153[NANO-2153 RecruiterDashboard to GET /api/v1/organizations/mine]
      NANO_2154[NANO-2154 RecruiterDashboard to GET /api/v1/organizations/:id...]
    MIN_308[MIN-308 Navigation]
      NANO_2155[NANO-2155 Link to /jobs]
      NANO_2156[NANO-2156 Link to /applications]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-162 | MAJOR | MOD-167 | Screen /dashboard | DashboardPage at route /dashboard (signed-in only); 0 buttons, 0 forms, 0 inputs; calls 7 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (DashboardPage) | SCR-011, TEST-162, TEST-164, TEST-178, TEST-184, TEST-192 ... |
| MIN-306 | MINOR | FEAT-162 | Screen states | Loading, empty and error presentation found in the screen source; not found: Empty state. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/DashboardPage.tsx |  |
| TNY-576 | TINY | MIN-306 | Loading indicator | Loading indicator rendered by DashboardPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/DashboardPage.tsx |  |
| TNY-577 | TINY | MIN-306 | Error state | Error state rendered by DashboardPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/DashboardPage.tsx |  |
| TNY-578 | TINY | MIN-306 | Empty state (not found) | No empty state pattern was detected in apps/web/src/pages/DashboardPage.tsx although the screen calls the API. May be handled by a shared component; confirm before treating as a gap. | UNKNOWN | UNKNOWN | apps/web/src/pages/DashboardPage.tsx |  |
| MIN-307 | MINOR | FEAT-162 | Data and requests | API endpoints this screen calls (7). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/DashboardPage.tsx |  |
| NANO-2149 | NANO | MIN-307 | CandidateDashboard -> GET /api/v1/applications/my | CandidateDashboard() in apps/web/src/pages/DashboardPage.tsx sends GET /api/v1/applications/my. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/DashboardPage.tsx | API-048 |
| NANO-2150 | NANO | MIN-307 | CandidateDashboard -> GET /api/v1/candidates/:candidateId/work-history | CandidateDashboard() in apps/web/src/pages/DashboardPage.tsx sends GET /api/v1/candidates/:candidateId/work-history. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/DashboardPage.tsx | API-276 |
| NANO-2151 | NANO | MIN-307 | CandidateDashboard -> GET /api/v1/evidence/mine | CandidateDashboard() in apps/web/src/pages/DashboardPage.tsx sends GET /api/v1/evidence/mine. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/DashboardPage.tsx | API-016 |
| NANO-2152 | NANO | MIN-307 | CandidateDashboard -> GET /api/v1/jobs | CandidateDashboard() in apps/web/src/pages/DashboardPage.tsx sends GET /api/v1/jobs. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/DashboardPage.tsx | API-032 |
| NANO-2747 | NANO | MIN-307 | CandidateDashboard -> GET /api/v1/goals/mine | CandidateDashboard() in apps/web/src/pages/DashboardPage.tsx sends GET /api/v1/goals/mine. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/DashboardPage.tsx | API-298 |
| NANO-2153 | NANO | MIN-307 | RecruiterDashboard -> GET /api/v1/organizations/mine | RecruiterDashboard() in apps/web/src/pages/DashboardPage.tsx sends GET /api/v1/organizations/mine. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/DashboardPage.tsx | API-027 |
| NANO-2154 | NANO | MIN-307 | RecruiterDashboard -> GET /api/v1/organizations/:id/jobs | RecruiterDashboard() in apps/web/src/pages/DashboardPage.tsx sends GET /api/v1/organizations/:id/jobs. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/DashboardPage.tsx | API-028 |
| MIN-308 | MINOR | FEAT-162 | Navigation | Links from this screen to 2 other screen(s). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/DashboardPage.tsx |  |
| NANO-2155 | NANO | MIN-308 | Link to /jobs | Navigates to /jobs (JobsPage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/DashboardPage.tsx | SCR-007 |
| NANO-2156 | NANO | MIN-308 | Link to /applications | Navigates to /applications (ApplicationsPage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/DashboardPage.tsx | SCR-012 |


## web/evidence (MOD-168)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /evidence in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 7, TINY 32, NANO 81. **Status:** IMPLEMENTED 121, UNKNOWN 1. **Verification:** PATH_LEVEL 38, UNKNOWN 83, VERIFIED 1.

### Module map (to minor features)

```mermaid
mindmap
  root((web/evidence))
    FEAT_163[FEAT-163 Screen /evidence]
      MIN_309[MIN-309 Screen states]
      MIN_310[MIN-310 Data and requests]
      MIN_311[MIN-311 Buttons and links]
      MIN_312[MIN-312 Dialog close]
      MIN_313[MIN-313 Field input]
      MIN_314[MIN-314 Form submission]
      MIN_483[MIN-483 Retry after an error]
```

### FEAT-163 Screen /evidence

EvidencePage at route /evidence (signed-in only); 14 buttons, 4 forms, 10 inputs; calls 5 endpoint(s).

```mermaid
mindmap
  root((Screen /evidence))
    MIN_309[MIN-309 Screen states]
      TNY_579[TNY-579 Loading indicator]
      TNY_580[TNY-580 Error state]
      TNY_581[TNY-581 Empty state not found - UNKNOWN]
    MIN_310[MIN-310 Data and requests]
      NANO_2157[NANO-2157 send to POST /api/v1/candidates/work-history/:id/ve...]
      NANO_2158[NANO-2158 confirm to POST /api/v1/candidates/work-history/:id...]
      NANO_2159[NANO-2159 loadEntries to GET /api/v1/candidates/:candidateId/...]
      NANO_2160[NANO-2160 handleAddSubmit to POST /api/v1/candidates/work-his...]
      NANO_2161[NANO-2161 handleAddSubmit to POST /api/v1/candidates/work-his...]
      NANO_2162[NANO-2162 handleReferenceSubmit to POST /api/v1/candidates/wo...]
      NANO_2163[NANO-2163 handleRemove to DELETE /api/v1/candidates/work-hist...]
    MIN_311[MIN-311 Buttons and links]
      TNY_582[TNY-582 onClick inline]
        NANO_2164[NANO-2164 Request POST /api/v1/candidates/work-history/:id/ve...]
      TNY_583[TNY-583 onClick inline]
        NANO_2816[NANO-2816 State: setError]
        NANO_2817[NANO-2817 State: setFormOpen]
        NANO_2818[NANO-2818 State: setReturnFocus]
      TNY_584[TNY-584 onClick inline]
        NANO_2819[NANO-2819 State: setFormOpen]
      TNY_585[TNY-585 onClick inline]
        NANO_2820[NANO-2820 State: setRemoved]
        NANO_2821[NANO-2821 State: setIsAddModalOpen]
      TNY_586[TNY-586 onClick inline]
        NANO_2822[NANO-2822 State: setRemoved]
        NANO_2823[NANO-2823 State: setSelectedEntryId]
        NANO_2824[NANO-2824 State: setIsRefModalOpen]
      TNY_587[TNY-587 onClick inline]
      TNY_588[TNY-588 onClick inline]
        NANO_2825[NANO-2825 State: setIsAddModalOpen]
      TNY_589[TNY-589 onClick inline]
        NANO_2826[NANO-2826 State: setIsRefModalOpen]
      TNY_883[TNY-883 onClick inline]
        NANO_2827[NANO-2827 State: setRemoveTarget]
      TNY_884[TNY-884 onClick inline]
        NANO_2828[NANO-2828 Request DELETE /api/v1/candidates/work-history/:id]
    MIN_312[MIN-312 Dialog close]
      TNY_590[TNY-590 onClose inline]
        NANO_2174[NANO-2174 State: setIsAddModalOpen]
      TNY_591[TNY-591 onClose inline]
        NANO_2175[NANO-2175 State: setIsRefModalOpen]
      TNY_592[TNY-592 onClose inline]
        NANO_2176[NANO-2176 State: setRemoveTarget]
    MIN_313[MIN-313 Field input]
      TNY_593[TNY-593 onChange inline]
        NANO_2177[NANO-2177 State: setCode]
      TNY_594[TNY-594 onChange inline]
        NANO_2178[NANO-2178 State: setEmail]
      TNY_595[TNY-595 onChange inline]
        NANO_2179[NANO-2179 State: setCompany]
      TNY_596[TNY-596 onChange inline]
        NANO_2180[NANO-2180 State: setTitle]
      TNY_597[TNY-597 onChange inline]
        NANO_2181[NANO-2181 State: setStartDate]
      TNY_598[TNY-598 onChange inline]
        NANO_2182[NANO-2182 State: setEndDate]
      TNY_599[TNY-599 onChange inline]
        NANO_2183[NANO-2183 State: setIsCurrent]
      TNY_600[TNY-600 onChange inline]
        NANO_2184[NANO-2184 State: setEmail]
      TNY_601[TNY-601 onChange inline]
        NANO_2185[NANO-2185 State: setRefName]
      TNY_602[TNY-602 onChange inline]
        NANO_2186[NANO-2186 State: setRefEmail]
      TNY_603[TNY-603 onChange inline]
        NANO_2187[NANO-2187 State: setRefRole]
    MIN_314[MIN-314 Form submission]
      TNY_604[TNY-604 onSubmit confirm]
        NANO_2188[NANO-2188 Stops the native form submit]
        NANO_2189[NANO-2189 State: setError]
        NANO_2190[NANO-2190 State: setBusy]
        NANO_2191[NANO-2191 State: setCode]
        NANO_2192[NANO-2192 Request POST /api/v1/candidates/work-history/:id/ve...]
      TNY_605[TNY-605 onSubmit inline]
        NANO_2193[NANO-2193 Stops the native form submit]
        NANO_2194[NANO-2194 Request POST /api/v1/candidates/work-history/:id/ve...]
      TNY_606[TNY-606 onSubmit handleAddSubmit]
        NANO_2195[NANO-2195 Stops the native form submit]
        NANO_2196[NANO-2196 State: setAddError]
        NANO_2197[NANO-2197 State: setAddSubmitting]
        NANO_2198[NANO-2198 State: setIsAddModalOpen]
        NANO_2199[NANO-2199 State: setNotice]
        NANO_2200[NANO-2200 State: setRefError]
        NANO_2201[NANO-2201 State: setRefSuccess]
        NANO_2202[NANO-2202 State: setRefSubmitting]
        NANO_2203[NANO-2203 State: setTimeout]
        NANO_2204[NANO-2204 State: setIsRefModalOpen]
        NANO_2205[NANO-2205 State: setRefName]
        NANO_2206[NANO-2206 State: setRefEmail]
        NANO_2207[NANO-2207 State: setRemoveError]
        NANO_2208[NANO-2208 State: setRemoved]
        NANO_2209[NANO-2209 State: setRemoveTarget]
        NANO_2210[NANO-2210 State: setRemoveBusy]
        NANO_2211[NANO-2211 State: setSelectedEntryId]
        NANO_2212[NANO-2212 State: setCompany]
        NANO_2213[NANO-2213 State: setTitle]
        NANO_2214[NANO-2214 State: setStartDate]
        NANO_2215[NANO-2215 State: setEndDate]
        NANO_2216[NANO-2216 State: setIsCurrent]
        NANO_2217[NANO-2217 State: setEmail]
        NANO_2218[NANO-2218 State: setRefRole]
        NANO_2219[NANO-2219 Request GET /api/v1/candidates/:candidateId/work-hi...]
        NANO_2220[NANO-2220 Request POST /api/v1/candidates/work-history]
        NANO_2221[NANO-2221 Request POST /api/v1/candidates/work-history/:id/ve...]
        NANO_2222[NANO-2222 Request DELETE /api/v1/candidates/work-history/:id]
      TNY_607[TNY-607 onSubmit handleReferenceSubmit]
        NANO_2223[NANO-2223 Stops the native form submit]
        NANO_2224[NANO-2224 State: setRefError]
        NANO_2225[NANO-2225 State: setRefSuccess]
        NANO_2226[NANO-2226 State: setRefSubmitting]
        NANO_2227[NANO-2227 State: setTimeout]
        NANO_2228[NANO-2228 State: setIsRefModalOpen]
        NANO_2229[NANO-2229 State: setRefName]
        NANO_2230[NANO-2230 State: setRefEmail]
        NANO_2231[NANO-2231 Request GET /api/v1/candidates/:candidateId/work-hi...]
        NANO_2232[NANO-2232 Request POST /api/v1/candidates/work-history/:id/re...]
    MIN_483[MIN-483 Retry after an error]
      TNY_886[TNY-886 onRetry inline]
        NANO_2832[NANO-2832 Request GET /api/v1/candidates/:candidateId/work-hi...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-163 | MAJOR | MOD-168 | Screen /evidence | EvidencePage at route /evidence (signed-in only); 14 buttons, 4 forms, 10 inputs; calls 5 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (EvidencePage) | SCR-013, TEST-162, TEST-178, TEST-194, TEST-195, TEST-209 ... |
| MIN-309 | MINOR | FEAT-163 | Screen states | Loading, empty and error presentation found in the screen source; not found: Empty state. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx |  |
| TNY-579 | TINY | MIN-309 | Loading indicator | Loading indicator rendered by EvidencePage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx |  |
| TNY-580 | TINY | MIN-309 | Error state | Error state rendered by EvidencePage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx |  |
| TNY-581 | TINY | MIN-309 | Empty state (not found) | No empty state pattern was detected in apps/web/src/pages/EvidencePage.tsx although the screen calls the API. May be handled by a shared component; confirm before treating as a gap. | UNKNOWN | UNKNOWN | apps/web/src/pages/EvidencePage.tsx |  |
| MIN-310 | MINOR | FEAT-163 | Data and requests | API endpoints this screen calls (5). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx |  |
| NANO-2157 | NANO | MIN-310 | send -> POST /api/v1/candidates/work-history/:id/verify-email | send() in apps/web/src/pages/EvidencePage.tsx sends POST /api/v1/candidates/work-history/:id/verify-email. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx | API-272 |
| NANO-2158 | NANO | MIN-310 | confirm -> POST /api/v1/candidates/work-history/:id/verify-email | confirm() in apps/web/src/pages/EvidencePage.tsx sends POST /api/v1/candidates/work-history/:id/verify-email. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx | API-272 |
| NANO-2159 | NANO | MIN-310 | loadEntries -> GET /api/v1/candidates/:candidateId/work-history | loadEntries() in apps/web/src/pages/EvidencePage.tsx sends GET /api/v1/candidates/:candidateId/work-history. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx | API-276 |
| NANO-2160 | NANO | MIN-310 | handleAddSubmit -> POST /api/v1/candidates/work-history | handleAddSubmit() in apps/web/src/pages/EvidencePage.tsx sends POST /api/v1/candidates/work-history. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx | API-271 |
| NANO-2161 | NANO | MIN-310 | handleAddSubmit -> POST /api/v1/candidates/work-history/:id/verify-email | handleAddSubmit() in apps/web/src/pages/EvidencePage.tsx sends POST /api/v1/candidates/work-history/:id/verify-email. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx | API-272 |
| NANO-2162 | NANO | MIN-310 | handleReferenceSubmit -> POST /api/v1/candidates/work-history/:id/references/request | handleReferenceSubmit() in apps/web/src/pages/EvidencePage.tsx sends POST /api/v1/candidates/work-history/:id/references/request. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx | API-273 |
| NANO-2163 | NANO | MIN-310 | handleRemove -> DELETE /api/v1/candidates/work-history/:id | handleRemove() in apps/web/src/pages/EvidencePage.tsx sends DELETE /api/v1/candidates/work-history/:id. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx | API-278 |
| MIN-311 | MINOR | FEAT-163 | Buttons and links | 10 'buttons and links' binding(s) in apps/web/src/pages/EvidencePage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx |  |
| TNY-582 | TINY | MIN-311 | onClick inline | onClick in apps/web/src/pages/EvidencePage.tsx runs inline: () => void send(pending.email); calls POST /api/v1/candidates/work-history/:id/verify-email. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onClick) | INT-074 |
| NANO-2164 | NANO | TNY-582 | Request POST /api/v1/candidates/work-history/:id/verify-email | Sends POST /api/v1/candidates/work-history/:id/verify-email through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx | API-272 |
| TNY-583 | TINY | MIN-311 | onClick inline | onClick in apps/web/src/pages/EvidencePage.tsx runs inline: () => { setError(null); setFormOpen(false); setRet; changes state setError, setFormOpen, setReturnFocus. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onClick) | INT-077 |
| NANO-2816 | NANO | TNY-583 | State: setError | Updates component state through setError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setError) |  |
| NANO-2817 | NANO | TNY-583 | State: setFormOpen | Updates component state through setFormOpen. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setFormOpen) |  |
| NANO-2818 | NANO | TNY-583 | State: setReturnFocus | Updates component state through setReturnFocus. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setReturnFocus) |  |
| TNY-584 | TINY | MIN-311 | onClick inline | onClick in apps/web/src/pages/EvidencePage.tsx runs inline: () => setFormOpen(true); changes state setFormOpen. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onClick) | INT-078 |
| NANO-2819 | NANO | TNY-584 | State: setFormOpen | Updates component state through setFormOpen. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setFormOpen) |  |
| TNY-585 | TINY | MIN-311 | onClick inline | onClick in apps/web/src/pages/EvidencePage.tsx runs inline: () => { setRemoved(null); setIsAddModalOpen(true);; changes state setRemoved, setIsAddModalOpen. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onClick) | INT-079 |
| NANO-2820 | NANO | TNY-585 | State: setRemoved | Updates component state through setRemoved. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setRemoved) |  |
| NANO-2821 | NANO | TNY-585 | State: setIsAddModalOpen | Updates component state through setIsAddModalOpen. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setIsAddModalOpen) |  |
| TNY-586 | TINY | MIN-311 | onClick inline | onClick in apps/web/src/pages/EvidencePage.tsx runs inline: () => { setRemoved(null); setSelectedEntryId(item.; changes state setRemoved, setSelectedEntryId, setIsRefModalOpen. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onClick) | INT-088 |
| NANO-2822 | NANO | TNY-586 | State: setRemoved | Updates component state through setRemoved. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setRemoved) |  |
| NANO-2823 | NANO | TNY-586 | State: setSelectedEntryId | Updates component state through setSelectedEntryId. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setSelectedEntryId) |  |
| NANO-2824 | NANO | TNY-586 | State: setIsRefModalOpen | Updates component state through setIsRefModalOpen. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setIsRefModalOpen) |  |
| TNY-587 | TINY | MIN-311 | onClick inline | onClick in apps/web/src/pages/EvidencePage.tsx runs inline: () => openRemove(item). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onClick) | INT-094 |
| TNY-588 | TINY | MIN-311 | onClick inline | onClick in apps/web/src/pages/EvidencePage.tsx runs inline: () => setIsAddModalOpen(false); changes state setIsAddModalOpen. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onClick) | INT-096 |
| NANO-2825 | NANO | TNY-588 | State: setIsAddModalOpen | Updates component state through setIsAddModalOpen. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setIsAddModalOpen) |  |
| TNY-589 | TINY | MIN-311 | onClick inline | onClick in apps/web/src/pages/EvidencePage.tsx runs inline: () => setIsRefModalOpen(false); changes state setIsRefModalOpen. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onClick) | INT-097 |
| NANO-2826 | NANO | TNY-589 | State: setIsRefModalOpen | Updates component state through setIsRefModalOpen. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setIsRefModalOpen) |  |
| TNY-883 | TINY | MIN-311 | onClick inline | onClick in apps/web/src/pages/EvidencePage.tsx runs inline: () => setRemoveTarget(null); changes state setRemoveTarget. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onClick) | INT-245 |
| NANO-2827 | NANO | TNY-883 | State: setRemoveTarget | Updates component state through setRemoveTarget. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setRemoveTarget) |  |
| TNY-884 | TINY | MIN-311 | onClick inline | onClick in apps/web/src/pages/EvidencePage.tsx runs inline: () => void handleRemove(); calls DELETE /api/v1/candidates/work-history/:id. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onClick) | INT-246 |
| NANO-2828 | NANO | TNY-884 | Request DELETE /api/v1/candidates/work-history/:id | Sends DELETE /api/v1/candidates/work-history/:id through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx | API-278 |
| MIN-312 | MINOR | FEAT-163 | Dialog close | 3 'dialog close' binding(s) in apps/web/src/pages/EvidencePage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx |  |
| TNY-590 | TINY | MIN-312 | onClose inline | onClose in apps/web/src/pages/EvidencePage.tsx runs inline: () => setIsAddModalOpen(false); changes state setIsAddModalOpen. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onClose) | INT-080 |
| NANO-2174 | NANO | TNY-590 | State: setIsAddModalOpen | Updates component state through setIsAddModalOpen. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setIsAddModalOpen) |  |
| TNY-591 | TINY | MIN-312 | onClose inline | onClose in apps/web/src/pages/EvidencePage.tsx runs inline: () => setIsRefModalOpen(false); changes state setIsRefModalOpen. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onClose) | INT-089 |
| NANO-2175 | NANO | TNY-591 | State: setIsRefModalOpen | Updates component state through setIsRefModalOpen. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setIsRefModalOpen) |  |
| TNY-592 | TINY | MIN-312 | onClose inline | onClose in apps/web/src/pages/EvidencePage.tsx runs inline: () => setRemoveTarget(null); changes state setRemoveTarget. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onClose) | INT-095 |
| NANO-2176 | NANO | TNY-592 | State: setRemoveTarget | Updates component state through setRemoveTarget. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setRemoveTarget) |  |
| MIN-313 | MINOR | FEAT-163 | Field input | 11 'field input' binding(s) in apps/web/src/pages/EvidencePage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx |  |
| TNY-593 | TINY | MIN-313 | onChange inline | onChange in apps/web/src/pages/EvidencePage.tsx runs inline: (e) => setCode(e.target.value); changes state setCode. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onChange) | INT-073 |
| NANO-2177 | NANO | TNY-593 | State: setCode | Updates component state through setCode. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setCode) |  |
| TNY-594 | TINY | MIN-313 | onChange inline | onChange in apps/web/src/pages/EvidencePage.tsx runs inline: (e) => setEmail(e.target.value); changes state setEmail. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onChange) | INT-076 |
| NANO-2178 | NANO | TNY-594 | State: setEmail | Updates component state through setEmail. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setEmail) |  |
| TNY-595 | TINY | MIN-313 | onChange inline | onChange in apps/web/src/pages/EvidencePage.tsx runs inline: (e) => setCompany(e.target.value); changes state setCompany. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onChange) | INT-082 |
| NANO-2179 | NANO | TNY-595 | State: setCompany | Updates component state through setCompany. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setCompany) |  |
| TNY-596 | TINY | MIN-313 | onChange inline | onChange in apps/web/src/pages/EvidencePage.tsx runs inline: (e) => setTitle(e.target.value); changes state setTitle. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onChange) | INT-083 |
| NANO-2180 | NANO | TNY-596 | State: setTitle | Updates component state through setTitle. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setTitle) |  |
| TNY-597 | TINY | MIN-313 | onChange inline | onChange in apps/web/src/pages/EvidencePage.tsx runs inline: (e) => setStartDate(e.target.value); changes state setStartDate. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onChange) | INT-084 |
| NANO-2181 | NANO | TNY-597 | State: setStartDate | Updates component state through setStartDate. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setStartDate) |  |
| TNY-598 | TINY | MIN-313 | onChange inline | onChange in apps/web/src/pages/EvidencePage.tsx runs inline: (e) => setEndDate(e.target.value); changes state setEndDate. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onChange) | INT-085 |
| NANO-2182 | NANO | TNY-598 | State: setEndDate | Updates component state through setEndDate. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setEndDate) |  |
| TNY-599 | TINY | MIN-313 | onChange inline | onChange in apps/web/src/pages/EvidencePage.tsx runs inline: (e) => setIsCurrent(e.target.checked); changes state setIsCurrent. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onChange) | INT-086 |
| NANO-2183 | NANO | TNY-599 | State: setIsCurrent | Updates component state through setIsCurrent. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setIsCurrent) |  |
| TNY-600 | TINY | MIN-313 | onChange inline | onChange in apps/web/src/pages/EvidencePage.tsx runs inline: (e) => setEmail(e.target.value); changes state setEmail. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onChange) | INT-087 |
| NANO-2184 | NANO | TNY-600 | State: setEmail | Updates component state through setEmail. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setEmail) |  |
| TNY-601 | TINY | MIN-313 | onChange inline | onChange in apps/web/src/pages/EvidencePage.tsx runs inline: (e) => setRefName(e.target.value); changes state setRefName. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onChange) | INT-091 |
| NANO-2185 | NANO | TNY-601 | State: setRefName | Updates component state through setRefName. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setRefName) |  |
| TNY-602 | TINY | MIN-313 | onChange inline | onChange in apps/web/src/pages/EvidencePage.tsx runs inline: (e) => setRefEmail(e.target.value); changes state setRefEmail. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onChange) | INT-092 |
| NANO-2186 | NANO | TNY-602 | State: setRefEmail | Updates component state through setRefEmail. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setRefEmail) |  |
| TNY-603 | TINY | MIN-313 | onChange inline | onChange in apps/web/src/pages/EvidencePage.tsx runs inline: (e) => setRefRole(e.target.value); changes state setRefRole. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onChange) | INT-093 |
| NANO-2187 | NANO | TNY-603 | State: setRefRole | Updates component state through setRefRole. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setRefRole) |  |
| MIN-314 | MINOR | FEAT-163 | Form submission | 4 'form submission' binding(s) in apps/web/src/pages/EvidencePage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx |  |
| TNY-604 | TINY | MIN-314 | onSubmit confirm | onSubmit in apps/web/src/pages/EvidencePage.tsx runs confirm; changes state setError, setBusy, setCode; calls POST /api/v1/candidates/work-history/:id/verify-email. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onSubmit) | INT-072 |
| NANO-2188 | NANO | TNY-604 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx |  |
| NANO-2189 | NANO | TNY-604 | State: setError | Updates component state through setError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setError) |  |
| NANO-2190 | NANO | TNY-604 | State: setBusy | Updates component state through setBusy. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setBusy) |  |
| NANO-2191 | NANO | TNY-604 | State: setCode | Updates component state through setCode. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setCode) |  |
| NANO-2192 | NANO | TNY-604 | Request POST /api/v1/candidates/work-history/:id/verify-email | Sends POST /api/v1/candidates/work-history/:id/verify-email through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx | API-272 |
| TNY-605 | TINY | MIN-314 | onSubmit inline | onSubmit in apps/web/src/pages/EvidencePage.tsx runs inline: (e) => { e.preventDefault(); void send(email.trim(; calls POST /api/v1/candidates/work-history/:id/verify-email. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onSubmit) | INT-075 |
| NANO-2193 | NANO | TNY-605 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx |  |
| NANO-2194 | NANO | TNY-605 | Request POST /api/v1/candidates/work-history/:id/verify-email | Sends POST /api/v1/candidates/work-history/:id/verify-email through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx | API-272 |
| TNY-606 | TINY | MIN-314 | onSubmit handleAddSubmit | onSubmit in apps/web/src/pages/EvidencePage.tsx runs handleAddSubmit; changes state setAddError, setAddSubmitting, setIsAddModalOpen, setNotice, setRefError, setRefSuccess, setRefSubmitting, setTimeout, setIsRefModalOpen, setRefName, setRefEmail, setRemoveError, setRemoved, setRemoveTarget, setRemoveBusy, setSelectedEntryId, setCompany, setTitle, setStartDate, setEndDate, setIsCurrent, setEmail, s | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onSubmit) | INT-081 |
| NANO-2195 | NANO | TNY-606 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx |  |
| NANO-2196 | NANO | TNY-606 | State: setAddError | Updates component state through setAddError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setAddError) |  |
| NANO-2197 | NANO | TNY-606 | State: setAddSubmitting | Updates component state through setAddSubmitting. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setAddSubmitting) |  |
| NANO-2198 | NANO | TNY-606 | State: setIsAddModalOpen | Updates component state through setIsAddModalOpen. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setIsAddModalOpen) |  |
| NANO-2199 | NANO | TNY-606 | State: setNotice | Updates component state through setNotice. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setNotice) |  |
| NANO-2200 | NANO | TNY-606 | State: setRefError | Updates component state through setRefError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setRefError) |  |
| NANO-2201 | NANO | TNY-606 | State: setRefSuccess | Updates component state through setRefSuccess. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setRefSuccess) |  |
| NANO-2202 | NANO | TNY-606 | State: setRefSubmitting | Updates component state through setRefSubmitting. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setRefSubmitting) |  |
| NANO-2203 | NANO | TNY-606 | State: setTimeout | Updates component state through setTimeout. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setTimeout) |  |
| NANO-2204 | NANO | TNY-606 | State: setIsRefModalOpen | Updates component state through setIsRefModalOpen. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setIsRefModalOpen) |  |
| NANO-2205 | NANO | TNY-606 | State: setRefName | Updates component state through setRefName. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setRefName) |  |
| NANO-2206 | NANO | TNY-606 | State: setRefEmail | Updates component state through setRefEmail. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setRefEmail) |  |
| NANO-2207 | NANO | TNY-606 | State: setRemoveError | Updates component state through setRemoveError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setRemoveError) |  |
| NANO-2208 | NANO | TNY-606 | State: setRemoved | Updates component state through setRemoved. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setRemoved) |  |
| NANO-2209 | NANO | TNY-606 | State: setRemoveTarget | Updates component state through setRemoveTarget. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setRemoveTarget) |  |
| NANO-2210 | NANO | TNY-606 | State: setRemoveBusy | Updates component state through setRemoveBusy. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setRemoveBusy) |  |
| NANO-2211 | NANO | TNY-606 | State: setSelectedEntryId | Updates component state through setSelectedEntryId. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setSelectedEntryId) |  |
| NANO-2212 | NANO | TNY-606 | State: setCompany | Updates component state through setCompany. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setCompany) |  |
| NANO-2213 | NANO | TNY-606 | State: setTitle | Updates component state through setTitle. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setTitle) |  |
| NANO-2214 | NANO | TNY-606 | State: setStartDate | Updates component state through setStartDate. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setStartDate) |  |
| NANO-2215 | NANO | TNY-606 | State: setEndDate | Updates component state through setEndDate. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setEndDate) |  |
| NANO-2216 | NANO | TNY-606 | State: setIsCurrent | Updates component state through setIsCurrent. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setIsCurrent) |  |
| NANO-2217 | NANO | TNY-606 | State: setEmail | Updates component state through setEmail. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setEmail) |  |
| NANO-2218 | NANO | TNY-606 | State: setRefRole | Updates component state through setRefRole. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setRefRole) |  |
| NANO-2219 | NANO | TNY-606 | Request GET /api/v1/candidates/:candidateId/work-history | Sends GET /api/v1/candidates/:candidateId/work-history through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx | API-276 |
| NANO-2220 | NANO | TNY-606 | Request POST /api/v1/candidates/work-history | Sends POST /api/v1/candidates/work-history through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx | API-271 |
| NANO-2221 | NANO | TNY-606 | Request POST /api/v1/candidates/work-history/:id/verify-email | Sends POST /api/v1/candidates/work-history/:id/verify-email through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx | API-272 |
| NANO-2222 | NANO | TNY-606 | Request DELETE /api/v1/candidates/work-history/:id | Sends DELETE /api/v1/candidates/work-history/:id through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx | API-278 |
| TNY-607 | TINY | MIN-314 | onSubmit handleReferenceSubmit | onSubmit in apps/web/src/pages/EvidencePage.tsx runs handleReferenceSubmit; changes state setRefError, setRefSuccess, setRefSubmitting, setTimeout, setIsRefModalOpen, setRefName, setRefEmail; calls GET /api/v1/candidates/:candidateId/work-history, POST /api/v1/candidates/work-history/:id/references/request. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onSubmit) | INT-090 |
| NANO-2223 | NANO | TNY-607 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx |  |
| NANO-2224 | NANO | TNY-607 | State: setRefError | Updates component state through setRefError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setRefError) |  |
| NANO-2225 | NANO | TNY-607 | State: setRefSuccess | Updates component state through setRefSuccess. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setRefSuccess) |  |
| NANO-2226 | NANO | TNY-607 | State: setRefSubmitting | Updates component state through setRefSubmitting. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setRefSubmitting) |  |
| NANO-2227 | NANO | TNY-607 | State: setTimeout | Updates component state through setTimeout. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setTimeout) |  |
| NANO-2228 | NANO | TNY-607 | State: setIsRefModalOpen | Updates component state through setIsRefModalOpen. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setIsRefModalOpen) |  |
| NANO-2229 | NANO | TNY-607 | State: setRefName | Updates component state through setRefName. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setRefName) |  |
| NANO-2230 | NANO | TNY-607 | State: setRefEmail | Updates component state through setRefEmail. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx (setRefEmail) |  |
| NANO-2231 | NANO | TNY-607 | Request GET /api/v1/candidates/:candidateId/work-history | Sends GET /api/v1/candidates/:candidateId/work-history through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx | API-276 |
| NANO-2232 | NANO | TNY-607 | Request POST /api/v1/candidates/work-history/:id/references/request | Sends POST /api/v1/candidates/work-history/:id/references/request through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx | API-273 |
| MIN-483 | MINOR | FEAT-163 | Retry after an error | 1 'retry after an error' binding(s) in apps/web/src/pages/EvidencePage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx |  |
| TNY-886 | TINY | MIN-483 | onRetry inline | onRetry in apps/web/src/pages/EvidencePage.tsx runs inline: () => void loadEntries(); calls GET /api/v1/candidates/:candidateId/work-history. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/EvidencePage.tsx (onRetry) | INT-249 |
| NANO-2832 | NANO | TNY-886 | Request GET /api/v1/candidates/:candidateId/work-history | Sends GET /api/v1/candidates/:candidateId/work-history through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/EvidencePage.tsx | API-276 |


## web/forgot-password (MOD-269)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /forgot-password in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 5, TINY 5, NANO 8. **Status:** IMPLEMENTED 19, UNKNOWN 1. **Verification:** PATH_LEVEL 9, UNKNOWN 10, VERIFIED 1.

### Module map (to minor features)

```mermaid
mindmap
  root((web/forgot-password))
    FEAT_253[FEAT-253 Screen /forgot-password]
      MIN_451[MIN-451 Screen states]
      MIN_452[MIN-452 Data and requests]
      MIN_453[MIN-453 Navigation]
      MIN_454[MIN-454 Field input]
      MIN_455[MIN-455 Form submission]
```

### FEAT-253 Screen /forgot-password

ForgotPasswordPage at route /forgot-password (public); 1 buttons, 1 forms, 1 inputs; calls 1 endpoint(s).

```mermaid
mindmap
  root((Screen /forgot-password))
    MIN_451[MIN-451 Screen states]
      TNY_838[TNY-838 Loading indicator]
      TNY_839[TNY-839 Error state]
      TNY_840[TNY-840 Empty state not found - UNKNOWN]
    MIN_452[MIN-452 Data and requests]
      NANO_2661[NANO-2661 submit to POST /api/v1/auth/password-reset/request]
    MIN_453[MIN-453 Navigation]
      NANO_2662[NANO-2662 Link to /login]
    MIN_454[MIN-454 Field input]
      TNY_841[TNY-841 onChange inline]
        NANO_2663[NANO-2663 State: setEmail]
    MIN_455[MIN-455 Form submission]
      TNY_842[TNY-842 onSubmit submit]
        NANO_2664[NANO-2664 Stops the native form submit]
        NANO_2665[NANO-2665 State: setError]
        NANO_2666[NANO-2666 State: setBusy]
        NANO_2667[NANO-2667 State: setSent]
        NANO_2668[NANO-2668 Request POST /api/v1/auth/password-reset/request]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-253 | MAJOR | MOD-269 | Screen /forgot-password | ForgotPasswordPage at route /forgot-password (public); 1 buttons, 1 forms, 1 inputs; calls 1 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (ForgotPasswordPage) | SCR-030, TEST-162 |
| MIN-451 | MINOR | FEAT-253 | Screen states | Loading, empty and error presentation found in the screen source; not found: Empty state. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ForgotPasswordPage.tsx |  |
| TNY-838 | TINY | MIN-451 | Loading indicator | Loading indicator rendered by ForgotPasswordPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ForgotPasswordPage.tsx |  |
| TNY-839 | TINY | MIN-451 | Error state | Error state rendered by ForgotPasswordPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ForgotPasswordPage.tsx |  |
| TNY-840 | TINY | MIN-451 | Empty state (not found) | No empty state pattern was detected in apps/web/src/pages/ForgotPasswordPage.tsx although the screen calls the API. May be handled by a shared component; confirm before treating as a gap. | UNKNOWN | UNKNOWN | apps/web/src/pages/ForgotPasswordPage.tsx |  |
| MIN-452 | MINOR | FEAT-253 | Data and requests | API endpoints this screen calls (1). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ForgotPasswordPage.tsx |  |
| NANO-2661 | NANO | MIN-452 | submit -> POST /api/v1/auth/password-reset/request | submit() in apps/web/src/pages/ForgotPasswordPage.tsx sends POST /api/v1/auth/password-reset/request. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ForgotPasswordPage.tsx | API-283 |
| MIN-453 | MINOR | FEAT-253 | Navigation | Links from this screen to 1 other screen(s). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ForgotPasswordPage.tsx |  |
| NANO-2662 | NANO | MIN-453 | Link to /login | Navigates to /login (LoginPage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ForgotPasswordPage.tsx | SCR-002 |
| MIN-454 | MINOR | FEAT-253 | Field input | 1 'field input' binding(s) in apps/web/src/pages/ForgotPasswordPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ForgotPasswordPage.tsx |  |
| TNY-841 | TINY | MIN-454 | onChange inline | onChange in apps/web/src/pages/ForgotPasswordPage.tsx runs inline: (e) => setEmail(e.target.value); changes state setEmail. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ForgotPasswordPage.tsx (onChange) | INT-213 |
| NANO-2663 | NANO | TNY-841 | State: setEmail | Updates component state through setEmail. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ForgotPasswordPage.tsx (setEmail) |  |
| MIN-455 | MINOR | FEAT-253 | Form submission | 1 'form submission' binding(s) in apps/web/src/pages/ForgotPasswordPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ForgotPasswordPage.tsx |  |
| TNY-842 | TINY | MIN-455 | onSubmit submit | onSubmit in apps/web/src/pages/ForgotPasswordPage.tsx runs submit; changes state setError, setBusy, setSent; calls POST /api/v1/auth/password-reset/request. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ForgotPasswordPage.tsx (onSubmit) | INT-212 |
| NANO-2664 | NANO | TNY-842 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ForgotPasswordPage.tsx |  |
| NANO-2665 | NANO | TNY-842 | State: setError | Updates component state through setError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ForgotPasswordPage.tsx (setError) |  |
| NANO-2666 | NANO | TNY-842 | State: setBusy | Updates component state through setBusy. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ForgotPasswordPage.tsx (setBusy) |  |
| NANO-2667 | NANO | TNY-842 | State: setSent | Updates component state through setSent. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ForgotPasswordPage.tsx (setSent) |  |
| NANO-2668 | NANO | TNY-842 | Request POST /api/v1/auth/password-reset/request | Sends POST /api/v1/auth/password-reset/request through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ForgotPasswordPage.tsx | API-283 |


## web/goal (MOD-270)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /goal in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 7, TINY 7, NANO 12. **Status:** IMPLEMENTED 26, UNKNOWN 2. **Verification:** PATH_LEVEL 12, UNKNOWN 15, VERIFIED 1.

### Module map (to minor features)

```mermaid
mindmap
  root((web/goal))
    FEAT_254[FEAT-254 Screen /goal]
      MIN_456[MIN-456 Screen states]
      MIN_457[MIN-457 Data and requests]
      MIN_458[MIN-458 Navigation]
      MIN_459[MIN-459 Buttons and links]
      MIN_460[MIN-460 Field input]
      MIN_461[MIN-461 Form submission]
      MIN_462[MIN-462 Retry after an error]
```

### FEAT-254 Screen /goal

GoalPage at route /goal (signed-in only); 2 buttons, 1 forms, 1 inputs; calls 3 endpoint(s).

```mermaid
mindmap
  root((Screen /goal))
    MIN_456[MIN-456 Screen states]
      TNY_843[TNY-843 Error state]
      TNY_844[TNY-844 Loading indicator not found - UNKNOWN]
      TNY_845[TNY-845 Empty state not found - UNKNOWN]
    MIN_457[MIN-457 Data and requests]
      NANO_2669[NANO-2669 load to GET /api/v1/goals/mine]
      NANO_2670[NANO-2670 save to PUT /api/v1/goals/mine]
      NANO_2671[NANO-2671 clear to DELETE /api/v1/goals/mine]
    MIN_458[MIN-458 Navigation]
      NANO_2672[NANO-2672 Link to /evidence]
    MIN_459[MIN-459 Buttons and links]
      TNY_846[TNY-846 onClick inline]
        NANO_2673[NANO-2673 Request DELETE /api/v1/goals/mine]
    MIN_460[MIN-460 Field input]
      TNY_847[TNY-847 onChange inline]
        NANO_2674[NANO-2674 State: setTitle]
    MIN_461[MIN-461 Form submission]
      TNY_848[TNY-848 onSubmit save]
        NANO_2675[NANO-2675 Stops the native form submit]
        NANO_2676[NANO-2676 State: setBusy]
        NANO_2677[NANO-2677 State: setError]
        NANO_2678[NANO-2678 State: setView]
        NANO_2679[NANO-2679 Request PUT /api/v1/goals/mine]
    MIN_462[MIN-462 Retry after an error]
      TNY_849[TNY-849 onRetry inline]
        NANO_2680[NANO-2680 Request GET /api/v1/goals/mine]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-254 | MAJOR | MOD-270 | Screen /goal | GoalPage at route /goal (signed-in only); 2 buttons, 1 forms, 1 inputs; calls 3 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (GoalPage) | SCR-033, TEST-162, TEST-254, TEST-275 |
| MIN-456 | MINOR | FEAT-254 | Screen states | Loading, empty and error presentation found in the screen source; not found: Loading indicator, Empty state. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/GoalPage.tsx |  |
| TNY-843 | TINY | MIN-456 | Error state | Error state rendered by GoalPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/GoalPage.tsx |  |
| TNY-844 | TINY | MIN-456 | Loading indicator (not found) | No loading indicator pattern was detected in apps/web/src/pages/GoalPage.tsx although the screen calls the API. May be handled by a shared component; confirm before treating as a gap. | UNKNOWN | UNKNOWN | apps/web/src/pages/GoalPage.tsx |  |
| TNY-845 | TINY | MIN-456 | Empty state (not found) | No empty state pattern was detected in apps/web/src/pages/GoalPage.tsx although the screen calls the API. May be handled by a shared component; confirm before treating as a gap. | UNKNOWN | UNKNOWN | apps/web/src/pages/GoalPage.tsx |  |
| MIN-457 | MINOR | FEAT-254 | Data and requests | API endpoints this screen calls (3). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/GoalPage.tsx |  |
| NANO-2669 | NANO | MIN-457 | load -> GET /api/v1/goals/mine | load() in apps/web/src/pages/GoalPage.tsx sends GET /api/v1/goals/mine. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/GoalPage.tsx | API-298 |
| NANO-2670 | NANO | MIN-457 | save -> PUT /api/v1/goals/mine | save() in apps/web/src/pages/GoalPage.tsx sends PUT /api/v1/goals/mine. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/GoalPage.tsx | API-299 |
| NANO-2671 | NANO | MIN-457 | clear -> DELETE /api/v1/goals/mine | clear() in apps/web/src/pages/GoalPage.tsx sends DELETE /api/v1/goals/mine. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/GoalPage.tsx | API-300 |
| MIN-458 | MINOR | FEAT-254 | Navigation | Links from this screen to 1 other screen(s). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/GoalPage.tsx |  |
| NANO-2672 | NANO | MIN-458 | Link to /evidence | Navigates to /evidence (EvidencePage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/GoalPage.tsx | SCR-013 |
| MIN-459 | MINOR | FEAT-254 | Buttons and links | 1 'buttons and links' binding(s) in apps/web/src/pages/GoalPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/GoalPage.tsx |  |
| TNY-846 | TINY | MIN-459 | onClick inline | onClick in apps/web/src/pages/GoalPage.tsx runs inline: () => void clear(); calls DELETE /api/v1/goals/mine. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/GoalPage.tsx (onClick) | INT-217 |
| NANO-2673 | NANO | TNY-846 | Request DELETE /api/v1/goals/mine | Sends DELETE /api/v1/goals/mine through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/GoalPage.tsx | API-300 |
| MIN-460 | MINOR | FEAT-254 | Field input | 1 'field input' binding(s) in apps/web/src/pages/GoalPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/GoalPage.tsx |  |
| TNY-847 | TINY | MIN-460 | onChange inline | onChange in apps/web/src/pages/GoalPage.tsx runs inline: (e) => setTitle(e.target.value); changes state setTitle. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/GoalPage.tsx (onChange) | INT-216 |
| NANO-2674 | NANO | TNY-847 | State: setTitle | Updates component state through setTitle. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/GoalPage.tsx (setTitle) |  |
| MIN-461 | MINOR | FEAT-254 | Form submission | 1 'form submission' binding(s) in apps/web/src/pages/GoalPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/GoalPage.tsx |  |
| TNY-848 | TINY | MIN-461 | onSubmit save | onSubmit in apps/web/src/pages/GoalPage.tsx runs save; changes state setBusy, setError, setView; calls PUT /api/v1/goals/mine. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/GoalPage.tsx (onSubmit) | INT-215 |
| NANO-2675 | NANO | TNY-848 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/GoalPage.tsx |  |
| NANO-2676 | NANO | TNY-848 | State: setBusy | Updates component state through setBusy. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/GoalPage.tsx (setBusy) |  |
| NANO-2677 | NANO | TNY-848 | State: setError | Updates component state through setError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/GoalPage.tsx (setError) |  |
| NANO-2678 | NANO | TNY-848 | State: setView | Updates component state through setView. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/GoalPage.tsx (setView) |  |
| NANO-2679 | NANO | TNY-848 | Request PUT /api/v1/goals/mine | Sends PUT /api/v1/goals/mine through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/GoalPage.tsx | API-299 |
| MIN-462 | MINOR | FEAT-254 | Retry after an error | 1 'retry after an error' binding(s) in apps/web/src/pages/GoalPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/GoalPage.tsx |  |
| TNY-849 | TINY | MIN-462 | onRetry inline | onRetry in apps/web/src/pages/GoalPage.tsx runs inline: () => void load(); calls GET /api/v1/goals/mine. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/GoalPage.tsx (onRetry) | INT-214 |
| NANO-2680 | NANO | TNY-849 | Request GET /api/v1/goals/mine | Sends GET /api/v1/goals/mine through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/GoalPage.tsx | API-298 |


## web/hiring (MOD-169)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /hiring in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 2, MINOR 15, TINY 51, NANO 87. **Status:** IMPLEMENTED 155, UNKNOWN 1. **Verification:** PATH_LEVEL 65, UNKNOWN 89, VERIFIED 2.

### Module map (to minor features)

```mermaid
mindmap
  root((web/hiring))
    FEAT_164[FEAT-164 Screen /hiring]
      MIN_315[MIN-315 Screen states]
      MIN_316[MIN-316 Data and requests]
      MIN_317[MIN-317 Navigation]
      MIN_318[MIN-318 Buttons and links]
      MIN_319[MIN-319 Dialog close]
      MIN_320[MIN-320 Field input]
      MIN_321[MIN-321 Form submission]
    FEAT_165[FEAT-165 Screen /hiring/jobs/:id]
      MIN_322[MIN-322 Screen states]
      MIN_323[MIN-323 Data and requests]
      MIN_324[MIN-324 Navigation]
      MIN_325[MIN-325 Buttons and links]
      MIN_326[MIN-326 Dialog close]
      MIN_327[MIN-327 Field input]
      MIN_328[MIN-328 Form submission]
      MIN_329[MIN-329 Retry after an error]
```

### FEAT-164 Screen /hiring

HiringPage at route /hiring (signed-in only); 8 buttons, 2 forms, 9 inputs; calls 6 endpoint(s).

```mermaid
mindmap
  root((Screen /hiring))
    MIN_315[MIN-315 Screen states]
      TNY_608[TNY-608 Loading indicator]
      TNY_609[TNY-609 Empty state]
      TNY_610[TNY-610 Error state]
    MIN_316[MIN-316 Data and requests]
      NANO_2233[NANO-2233 submit to POST /api/v1/organizations]
      NANO_2234[NANO-2234 submit to POST /api/v1/jobs]
      NANO_2235[NANO-2235 submit to PATCH /api/v1/jobs/:id/status]
      NANO_2236[NANO-2236 loadOrgs to GET /api/v1/organizations/mine]
      NANO_2237[NANO-2237 loadJobs to GET /api/v1/organizations/:id/jobs]
      NANO_2238[NANO-2238 HiringPage to GET /api/v1/skills]
      NANO_2239[NANO-2239 changeStatus to PATCH /api/v1/jobs/:id/status]
    MIN_317[MIN-317 Navigation]
      NANO_2240[NANO-2240 Link to /jobs]
    MIN_318[MIN-318 Buttons and links]
      TNY_611[TNY-611 onClick onClose]
      TNY_612[TNY-612 onClick inline]
        NANO_2241[NANO-2241 State: setFormOpen]
      TNY_613[TNY-613 onClick inline]
        NANO_2242[NANO-2242 State: setFormOpen]
      TNY_614[TNY-614 onClick inline]
        NANO_2243[NANO-2243 State: setClosing]
        NANO_2244[NANO-2244 Request PATCH /api/v1/jobs/:id/status]
      TNY_615[TNY-615 onClick inline]
        NANO_2245[NANO-2245 State: setClosing]
      TNY_616[TNY-616 onClick inline]
        NANO_2246[NANO-2246 State: setClosing]
        NANO_2247[NANO-2247 Request PATCH /api/v1/jobs/:id/status]
    MIN_319[MIN-319 Dialog close]
      TNY_617[TNY-617 onClose onClose]
      TNY_618[TNY-618 onClose inline]
        NANO_2248[NANO-2248 State: setFormOpen]
      TNY_619[TNY-619 onClose inline]
        NANO_2249[NANO-2249 State: setClosing]
    MIN_320[MIN-320 Field input]
      TNY_620[TNY-620 onChange inline]
        NANO_2250[NANO-2250 State: setName]
        NANO_2251[NANO-2251 State: setSlug]
      TNY_621[TNY-621 onChange inline]
        NANO_2252[NANO-2252 State: setSlugEdited]
        NANO_2253[NANO-2253 State: setSlug]
      TNY_622[TNY-622 onChange inline]
        NANO_2254[NANO-2254 State: setWebsite]
      TNY_623[TNY-623 onChange inline]
        NANO_2255[NANO-2255 State: setDescription]
      TNY_624[TNY-624 onChange inline]
        NANO_2256[NANO-2256 State: setTitle]
      TNY_625[TNY-625 onChange inline]
        NANO_2257[NANO-2257 State: setLocation]
      TNY_626[TNY-626 onChange inline]
        NANO_2258[NANO-2258 State: setWorkMode]
      TNY_627[TNY-627 onChange inline]
        NANO_2259[NANO-2259 State: setJobType]
      TNY_628[TNY-628 onChange inline]
        NANO_2681[NANO-2681 State: setExperienceLevel]
      TNY_629[TNY-629 onChange inline]
        NANO_2682[NANO-2682 State: setDescription]
      TNY_630[TNY-630 onChange inline]
        NANO_2683[NANO-2683 State: setSalaryMin]
      TNY_631[TNY-631 onChange inline]
        NANO_2684[NANO-2684 State: setSalaryMax]
      TNY_632[TNY-632 onChange inline]
        NANO_2685[NANO-2685 State: setCurrency]
      TNY_633[TNY-633 onChange inline]
        NANO_2686[NANO-2686 State: setSkillIds]
      TNY_634[TNY-634 onChange inline]
        NANO_2687[NANO-2687 State: setPublishNow]
      TNY_850[TNY-850 onChange inline]
        NANO_2688[NANO-2688 State: setJobs]
        NANO_2689[NANO-2689 State: setParams]
    MIN_321[MIN-321 Form submission]
      TNY_635[TNY-635 onSubmit submit]
        NANO_2268[NANO-2268 Stops the native form submit]
        NANO_2269[NANO-2269 State: setError]
        NANO_2270[NANO-2270 State: setBusy]
        NANO_2271[NANO-2271 State: setSlugEdited]
        NANO_2272[NANO-2272 Request POST /api/v1/organizations]
        NANO_2273[NANO-2273 Request POST /api/v1/jobs]
        NANO_2274[NANO-2274 Request PATCH /api/v1/jobs/:id/status]
      TNY_636[TNY-636 onSubmit submit]
        NANO_2275[NANO-2275 Stops the native form submit]
        NANO_2276[NANO-2276 State: setError]
        NANO_2277[NANO-2277 State: setBusy]
        NANO_2278[NANO-2278 State: setSlugEdited]
        NANO_2279[NANO-2279 Request POST /api/v1/organizations]
        NANO_2280[NANO-2280 Request POST /api/v1/jobs]
        NANO_2281[NANO-2281 Request PATCH /api/v1/jobs/:id/status]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-164 | MAJOR | MOD-169 | Screen /hiring | HiringPage at route /hiring (signed-in only); 8 buttons, 2 forms, 9 inputs; calls 6 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (HiringPage) | SCR-025, TEST-162, TEST-178, TEST-192, TEST-197, TEST-204 ... |
| MIN-315 | MINOR | FEAT-164 | Screen states | Loading, empty and error presentation found in the screen source. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx |  |
| TNY-608 | TINY | MIN-315 | Loading indicator | Loading indicator rendered by HiringPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx |  |
| TNY-609 | TINY | MIN-315 | Empty state | Empty state rendered by HiringPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx |  |
| TNY-610 | TINY | MIN-315 | Error state | Error state rendered by HiringPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx |  |
| MIN-316 | MINOR | FEAT-164 | Data and requests | API endpoints this screen calls (6). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx |  |
| NANO-2233 | NANO | MIN-316 | submit -> POST /api/v1/organizations | submit() in apps/web/src/pages/HiringPage.tsx sends POST /api/v1/organizations. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx | API-026 |
| NANO-2234 | NANO | MIN-316 | submit -> POST /api/v1/jobs | submit() in apps/web/src/pages/HiringPage.tsx sends POST /api/v1/jobs. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx | API-031 |
| NANO-2235 | NANO | MIN-316 | submit -> PATCH /api/v1/jobs/:id/status | submit() in apps/web/src/pages/HiringPage.tsx sends PATCH /api/v1/jobs/:id/status. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx | API-034 |
| NANO-2236 | NANO | MIN-316 | loadOrgs -> GET /api/v1/organizations/mine | loadOrgs() in apps/web/src/pages/HiringPage.tsx sends GET /api/v1/organizations/mine. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx | API-027 |
| NANO-2237 | NANO | MIN-316 | loadJobs -> GET /api/v1/organizations/:id/jobs | loadJobs() in apps/web/src/pages/HiringPage.tsx sends GET /api/v1/organizations/:id/jobs. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx | API-028 |
| NANO-2238 | NANO | MIN-316 | HiringPage -> GET /api/v1/skills | HiringPage() in apps/web/src/pages/HiringPage.tsx sends GET /api/v1/skills. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx | API-022 |
| NANO-2239 | NANO | MIN-316 | changeStatus -> PATCH /api/v1/jobs/:id/status | changeStatus() in apps/web/src/pages/HiringPage.tsx sends PATCH /api/v1/jobs/:id/status. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx | API-034 |
| MIN-317 | MINOR | FEAT-164 | Navigation | Links from this screen to 1 other screen(s). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx |  |
| NANO-2240 | NANO | MIN-317 | Link to /jobs | Navigates to /jobs (JobsPage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx | SCR-007 |
| MIN-318 | MINOR | FEAT-164 | Buttons and links | 6 'buttons and links' binding(s) in apps/web/src/pages/HiringPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx |  |
| TNY-611 | TINY | MIN-318 | onClick onClose | onClick in apps/web/src/pages/HiringPage.tsx runs onClose. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx (onClick) | INT-133 |
| TNY-612 | TINY | MIN-318 | onClick inline | onClick in apps/web/src/pages/HiringPage.tsx runs inline: () => setFormOpen(true); changes state setFormOpen. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx (onClick) | INT-134 |
| NANO-2241 | NANO | TNY-612 | State: setFormOpen | Updates component state through setFormOpen. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setFormOpen) |  |
| TNY-613 | TINY | MIN-318 | onClick inline | onClick in apps/web/src/pages/HiringPage.tsx runs inline: () => setFormOpen(true); changes state setFormOpen. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx (onClick) | INT-136 |
| NANO-2242 | NANO | TNY-613 | State: setFormOpen | Updates component state through setFormOpen. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setFormOpen) |  |
| TNY-614 | TINY | MIN-318 | onClick inline | onClick in apps/web/src/pages/HiringPage.tsx runs inline: () => a.to === 'closed' ? setClosing(job) : void c; changes state setClosing; calls PATCH /api/v1/jobs/:id/status. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx (onClick) | INT-137 |
| NANO-2243 | NANO | TNY-614 | State: setClosing | Updates component state through setClosing. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setClosing) |  |
| NANO-2244 | NANO | TNY-614 | Request PATCH /api/v1/jobs/:id/status | Sends PATCH /api/v1/jobs/:id/status through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx | API-034 |
| TNY-615 | TINY | MIN-318 | onClick inline | onClick in apps/web/src/pages/HiringPage.tsx runs inline: () => setClosing(null); changes state setClosing. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx (onClick) | INT-140 |
| NANO-2245 | NANO | TNY-615 | State: setClosing | Updates component state through setClosing. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setClosing) |  |
| TNY-616 | TINY | MIN-318 | onClick inline | onClick in apps/web/src/pages/HiringPage.tsx runs inline: async () => { if (closing && (await changeStatus(c; changes state setClosing; calls PATCH /api/v1/jobs/:id/status. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx (onClick) | INT-141 |
| NANO-2246 | NANO | TNY-616 | State: setClosing | Updates component state through setClosing. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setClosing) |  |
| NANO-2247 | NANO | TNY-616 | Request PATCH /api/v1/jobs/:id/status | Sends PATCH /api/v1/jobs/:id/status through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx | API-034 |
| MIN-319 | MINOR | FEAT-164 | Dialog close | 3 'dialog close' binding(s) in apps/web/src/pages/HiringPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx |  |
| TNY-617 | TINY | MIN-319 | onClose onClose | onClose in apps/web/src/pages/HiringPage.tsx runs onClose. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx (onClose) | INT-121 |
| TNY-618 | TINY | MIN-319 | onClose inline | onClose in apps/web/src/pages/HiringPage.tsx runs inline: () => setFormOpen(false); changes state setFormOpen. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx (onClose) | INT-138 |
| NANO-2248 | NANO | TNY-618 | State: setFormOpen | Updates component state through setFormOpen. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setFormOpen) |  |
| TNY-619 | TINY | MIN-319 | onClose inline | onClose in apps/web/src/pages/HiringPage.tsx runs inline: () => setClosing(null); changes state setClosing. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx (onClose) | INT-139 |
| NANO-2249 | NANO | TNY-619 | State: setClosing | Updates component state through setClosing. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setClosing) |  |
| MIN-320 | MINOR | FEAT-164 | Field input | 16 'field input' binding(s) in apps/web/src/pages/HiringPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx |  |
| TNY-620 | TINY | MIN-320 | onChange inline | onChange in apps/web/src/pages/HiringPage.tsx runs inline: (e) => { setName(e.target.value); if (!slugEdited); changes state setName, setSlug. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx (onChange) | INT-117 |
| NANO-2250 | NANO | TNY-620 | State: setName | Updates component state through setName. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setName) |  |
| NANO-2251 | NANO | TNY-620 | State: setSlug | Updates component state through setSlug. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setSlug) |  |
| TNY-621 | TINY | MIN-320 | onChange inline | onChange in apps/web/src/pages/HiringPage.tsx runs inline: (e) => { setSlugEdited(true); setSlug(slugify(e.ta; changes state setSlugEdited, setSlug. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx (onChange) | INT-118 |
| NANO-2252 | NANO | TNY-621 | State: setSlugEdited | Updates component state through setSlugEdited. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setSlugEdited) |  |
| NANO-2253 | NANO | TNY-621 | State: setSlug | Updates component state through setSlug. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setSlug) |  |
| TNY-622 | TINY | MIN-320 | onChange inline | onChange in apps/web/src/pages/HiringPage.tsx runs inline: (e) => setWebsite(e.target.value); changes state setWebsite. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx (onChange) | INT-119 |
| NANO-2254 | NANO | TNY-622 | State: setWebsite | Updates component state through setWebsite. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setWebsite) |  |
| TNY-623 | TINY | MIN-320 | onChange inline | onChange in apps/web/src/pages/HiringPage.tsx runs inline: (e) => setDescription(e.target.value); changes state setDescription. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx (onChange) | INT-120 |
| NANO-2255 | NANO | TNY-623 | State: setDescription | Updates component state through setDescription. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setDescription) |  |
| TNY-624 | TINY | MIN-320 | onChange inline | onChange in apps/web/src/pages/HiringPage.tsx runs inline: (e) => setTitle(e.target.value); changes state setTitle. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx (onChange) | INT-123 |
| NANO-2256 | NANO | TNY-624 | State: setTitle | Updates component state through setTitle. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setTitle) |  |
| TNY-625 | TINY | MIN-320 | onChange inline | onChange in apps/web/src/pages/HiringPage.tsx runs inline: (e) => setLocation(e.target.value); changes state setLocation. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx (onChange) | INT-124 |
| NANO-2257 | NANO | TNY-625 | State: setLocation | Updates component state through setLocation. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setLocation) |  |
| TNY-626 | TINY | MIN-320 | onChange inline | onChange in apps/web/src/pages/HiringPage.tsx runs inline: (e) => setWorkMode(e.target.value); changes state setWorkMode. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx (onChange) | INT-125 |
| NANO-2258 | NANO | TNY-626 | State: setWorkMode | Updates component state through setWorkMode. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setWorkMode) |  |
| TNY-627 | TINY | MIN-320 | onChange inline | onChange in apps/web/src/pages/HiringPage.tsx runs inline: (e) => setJobType(e.target.value); changes state setJobType. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx (onChange) | INT-126 |
| NANO-2259 | NANO | TNY-627 | State: setJobType | Updates component state through setJobType. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setJobType) |  |
| TNY-628 | TINY | MIN-320 | onChange inline | onChange in apps/web/src/pages/HiringPage.tsx runs inline: (e) => setExperienceLevel(e.target.value); changes state setExperienceLevel. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx (onChange) | INT-127 |
| NANO-2681 | NANO | TNY-628 | State: setExperienceLevel | Updates component state through setExperienceLevel. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setExperienceLevel) |  |
| TNY-629 | TINY | MIN-320 | onChange inline | onChange in apps/web/src/pages/HiringPage.tsx runs inline: (e) => setDescription(e.target.value); changes state setDescription. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx (onChange) | INT-128 |
| NANO-2682 | NANO | TNY-629 | State: setDescription | Updates component state through setDescription. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setDescription) |  |
| TNY-630 | TINY | MIN-320 | onChange inline | onChange in apps/web/src/pages/HiringPage.tsx runs inline: (e) => setSalaryMin(e.target.value); changes state setSalaryMin. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx (onChange) | INT-129 |
| NANO-2683 | NANO | TNY-630 | State: setSalaryMin | Updates component state through setSalaryMin. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setSalaryMin) |  |
| TNY-631 | TINY | MIN-320 | onChange inline | onChange in apps/web/src/pages/HiringPage.tsx runs inline: (e) => setSalaryMax(e.target.value); changes state setSalaryMax. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx (onChange) | INT-130 |
| NANO-2684 | NANO | TNY-631 | State: setSalaryMax | Updates component state through setSalaryMax. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setSalaryMax) |  |
| TNY-632 | TINY | MIN-320 | onChange inline | onChange in apps/web/src/pages/HiringPage.tsx runs inline: (e) => setCurrency(e.target.value); changes state setCurrency. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx (onChange) | INT-131 |
| NANO-2685 | NANO | TNY-632 | State: setCurrency | Updates component state through setCurrency. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setCurrency) |  |
| TNY-633 | TINY | MIN-320 | onChange inline | onChange in apps/web/src/pages/HiringPage.tsx runs inline: (e) => setSkillIds((current) => e.target.checked ?; changes state setSkillIds. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx (onChange) | INT-132 |
| NANO-2686 | NANO | TNY-633 | State: setSkillIds | Updates component state through setSkillIds. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setSkillIds) |  |
| TNY-634 | TINY | MIN-320 | onChange inline | onChange in apps/web/src/pages/HiringPage.tsx runs inline: (e) => setPublishNow(e.target.checked); changes state setPublishNow. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx (onChange) | INT-135 |
| NANO-2687 | NANO | TNY-634 | State: setPublishNow | Updates component state through setPublishNow. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setPublishNow) |  |
| TNY-850 | TINY | MIN-320 | onChange inline | onChange in apps/web/src/pages/HiringPage.tsx runs inline: (e) => { setJobs(null); setParams({ org: e.target.; changes state setJobs, setParams. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx (onChange) | INT-218 |
| NANO-2688 | NANO | TNY-850 | State: setJobs | Updates component state through setJobs. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setJobs) |  |
| NANO-2689 | NANO | TNY-850 | State: setParams | Updates component state through setParams. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setParams) |  |
| MIN-321 | MINOR | FEAT-164 | Form submission | 2 'form submission' binding(s) in apps/web/src/pages/HiringPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx |  |
| TNY-635 | TINY | MIN-321 | onSubmit submit | onSubmit in apps/web/src/pages/HiringPage.tsx runs submit; changes state setError, setBusy, setSlugEdited; calls POST /api/v1/organizations, POST /api/v1/jobs, PATCH /api/v1/jobs/:id/status. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx (onSubmit) | INT-116 |
| NANO-2268 | NANO | TNY-635 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx |  |
| NANO-2269 | NANO | TNY-635 | State: setError | Updates component state through setError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setError) |  |
| NANO-2270 | NANO | TNY-635 | State: setBusy | Updates component state through setBusy. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setBusy) |  |
| NANO-2271 | NANO | TNY-635 | State: setSlugEdited | Updates component state through setSlugEdited. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setSlugEdited) |  |
| NANO-2272 | NANO | TNY-635 | Request POST /api/v1/organizations | Sends POST /api/v1/organizations through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx | API-026 |
| NANO-2273 | NANO | TNY-635 | Request POST /api/v1/jobs | Sends POST /api/v1/jobs through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx | API-031 |
| NANO-2274 | NANO | TNY-635 | Request PATCH /api/v1/jobs/:id/status | Sends PATCH /api/v1/jobs/:id/status through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx | API-034 |
| TNY-636 | TINY | MIN-321 | onSubmit submit | onSubmit in apps/web/src/pages/HiringPage.tsx runs submit; changes state setError, setBusy, setSlugEdited; calls POST /api/v1/organizations, POST /api/v1/jobs, PATCH /api/v1/jobs/:id/status. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringPage.tsx (onSubmit) | INT-122 |
| NANO-2275 | NANO | TNY-636 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx |  |
| NANO-2276 | NANO | TNY-636 | State: setError | Updates component state through setError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setError) |  |
| NANO-2277 | NANO | TNY-636 | State: setBusy | Updates component state through setBusy. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setBusy) |  |
| NANO-2278 | NANO | TNY-636 | State: setSlugEdited | Updates component state through setSlugEdited. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx (setSlugEdited) |  |
| NANO-2279 | NANO | TNY-636 | Request POST /api/v1/organizations | Sends POST /api/v1/organizations through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx | API-026 |
| NANO-2280 | NANO | TNY-636 | Request POST /api/v1/jobs | Sends POST /api/v1/jobs through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx | API-031 |
| NANO-2281 | NANO | TNY-636 | Request PATCH /api/v1/jobs/:id/status | Sends PATCH /api/v1/jobs/:id/status through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringPage.tsx | API-034 |

### FEAT-165 Screen /hiring/jobs/:id

HiringJobPage at route /hiring/jobs/:id (signed-in only); 12 buttons, 1 forms, 0 inputs; calls 5 endpoint(s).

```mermaid
mindmap
  root((Screen /hiring/jobs/:id))
    MIN_322[MIN-322 Screen states]
      TNY_637[TNY-637 Loading indicator]
      TNY_638[TNY-638 Error state]
      TNY_639[TNY-639 Empty state not found - UNKNOWN]
    MIN_323[MIN-323 Data and requests]
      NANO_2282[NANO-2282 load to GET /api/v1/jobs/:id]
      NANO_2283[NANO-2283 load to GET /api/v1/jobs/:id/applications]
      NANO_2284[NANO-2284 move to POST /api/v1/applications/:id/transition]
      NANO_2285[NANO-2285 sendFirstMessage to POST /api/v1/threads]
      NANO_2286[NANO-2286 changeJobStatus to PATCH /api/v1/jobs/:id/status]
    MIN_324[MIN-324 Navigation]
      NANO_2287[NANO-2287 Link to /jobs]
      NANO_2288[NANO-2288 Link to /messages]
      NANO_2289[NANO-2289 Link to /hiring]
    MIN_325[MIN-325 Buttons and links]
      TNY_640[TNY-640 onClick inline]
        NANO_2290[NANO-2290 State: setConfirmingClose]
        NANO_2291[NANO-2291 Request PATCH /api/v1/jobs/:id/status]
      TNY_641[TNY-641 onClick inline]
        NANO_2292[NANO-2292 State: setFilter]
      TNY_642[TNY-642 onClick inline]
        NANO_2293[NANO-2293 Request POST /api/v1/applications/:id/transition]
      TNY_643[TNY-643 onClick inline]
        NANO_2294[NANO-2294 State: setFirstMessage]
        NANO_2295[NANO-2295 State: setMessageError]
        NANO_2296[NANO-2296 State: setMessaging]
      TNY_644[TNY-644 onClick inline]
        NANO_2297[NANO-2297 State: setReason]
        NANO_2298[NANO-2298 State: setRejecting]
      TNY_645[TNY-645 onClick inline]
        NANO_2299[NANO-2299 State: setExpanded]
      TNY_646[TNY-646 onClick inline]
        NANO_2300[NANO-2300 State: setRejecting]
      TNY_647[TNY-647 onClick inline]
        NANO_2301[NANO-2301 State: setRejecting]
        NANO_2302[NANO-2302 Request POST /api/v1/applications/:id/transition]
      TNY_648[TNY-648 onClick inline]
        NANO_2303[NANO-2303 State: setConfirmingClose]
      TNY_649[TNY-649 onClick inline]
        NANO_2304[NANO-2304 State: setConfirmingClose]
        NANO_2305[NANO-2305 Request PATCH /api/v1/jobs/:id/status]
      TNY_650[TNY-650 onClick inline]
        NANO_2306[NANO-2306 State: setMessaging]
    MIN_326[MIN-326 Dialog close]
      TNY_651[TNY-651 onClose inline]
        NANO_2307[NANO-2307 State: setRejecting]
      TNY_652[TNY-652 onClose inline]
        NANO_2308[NANO-2308 State: setConfirmingClose]
      TNY_653[TNY-653 onClose inline]
        NANO_2309[NANO-2309 State: setMessaging]
    MIN_327[MIN-327 Field input]
      TNY_654[TNY-654 onChange inline]
        NANO_2310[NANO-2310 State: setReason]
      TNY_655[TNY-655 onChange inline]
        NANO_2311[NANO-2311 State: setFirstMessage]
    MIN_328[MIN-328 Form submission]
      TNY_656[TNY-656 onSubmit sendFirstMessage]
        NANO_2312[NANO-2312 Stops the native form submit]
        NANO_2313[NANO-2313 State: setMessageBusy]
        NANO_2314[NANO-2314 State: setMessageError]
        NANO_2315[NANO-2315 Request POST /api/v1/threads]
        NANO_2316[NANO-2316 Navigate to /messages/ res.thread.id]
    MIN_329[MIN-329 Retry after an error]
      TNY_657[TNY-657 onRetry inline]
        NANO_2317[NANO-2317 Request GET /api/v1/jobs/:id]
        NANO_2318[NANO-2318 Request GET /api/v1/jobs/:id/applications]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-165 | MAJOR | MOD-169 | Screen /hiring/jobs/:id | HiringJobPage at route /hiring/jobs/:id (signed-in only); 12 buttons, 1 forms, 0 inputs; calls 5 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (HiringJobPage) | SCR-026, TEST-162, TEST-192, TEST-204, TEST-269 |
| MIN-322 | MINOR | FEAT-165 | Screen states | Loading, empty and error presentation found in the screen source; not found: Empty state. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx |  |
| TNY-637 | TINY | MIN-322 | Loading indicator | Loading indicator rendered by HiringJobPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx |  |
| TNY-638 | TINY | MIN-322 | Error state | Error state rendered by HiringJobPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx |  |
| TNY-639 | TINY | MIN-322 | Empty state (not found) | No empty state pattern was detected in apps/web/src/pages/HiringJobPage.tsx although the screen calls the API. May be handled by a shared component; confirm before treating as a gap. | UNKNOWN | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx |  |
| MIN-323 | MINOR | FEAT-165 | Data and requests | API endpoints this screen calls (5). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx |  |
| NANO-2282 | NANO | MIN-323 | load -> GET /api/v1/jobs/:id | load() in apps/web/src/pages/HiringJobPage.tsx sends GET /api/v1/jobs/:id. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx | API-033 |
| NANO-2283 | NANO | MIN-323 | load -> GET /api/v1/jobs/:id/applications | load() in apps/web/src/pages/HiringJobPage.tsx sends GET /api/v1/jobs/:id/applications. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx | API-050 |
| NANO-2284 | NANO | MIN-323 | move -> POST /api/v1/applications/:id/transition | move() in apps/web/src/pages/HiringJobPage.tsx sends POST /api/v1/applications/:id/transition. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx | API-051 |
| NANO-2285 | NANO | MIN-323 | sendFirstMessage -> POST /api/v1/threads | sendFirstMessage() in apps/web/src/pages/HiringJobPage.tsx sends POST /api/v1/threads. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx | API-113 |
| NANO-2286 | NANO | MIN-323 | changeJobStatus -> PATCH /api/v1/jobs/:id/status | changeJobStatus() in apps/web/src/pages/HiringJobPage.tsx sends PATCH /api/v1/jobs/:id/status. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx | API-034 |
| MIN-324 | MINOR | FEAT-165 | Navigation | Links from this screen to 3 other screen(s). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx |  |
| NANO-2287 | NANO | MIN-324 | Link to /jobs | Navigates to /jobs (JobsPage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx | SCR-007 |
| NANO-2288 | NANO | MIN-324 | Link to /messages | Navigates to /messages (MessagesPage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx | SCR-023 |
| NANO-2289 | NANO | MIN-324 | Link to /hiring | Navigates to /hiring (HiringPage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx | SCR-025 |
| MIN-325 | MINOR | FEAT-165 | Buttons and links | 11 'buttons and links' binding(s) in apps/web/src/pages/HiringJobPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx |  |
| TNY-640 | TINY | MIN-325 | onClick inline | onClick in apps/web/src/pages/HiringJobPage.tsx runs inline: () => a.to === 'closed' ? setConfirmingClose(true); changes state setConfirmingClose; calls PATCH /api/v1/jobs/:id/status. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx (onClick) | INT-099 |
| NANO-2290 | NANO | TNY-640 | State: setConfirmingClose | Updates component state through setConfirmingClose. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx (setConfirmingClose) |  |
| NANO-2291 | NANO | TNY-640 | Request PATCH /api/v1/jobs/:id/status | Sends PATCH /api/v1/jobs/:id/status through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx | API-034 |
| TNY-641 | TINY | MIN-325 | onClick inline | onClick in apps/web/src/pages/HiringJobPage.tsx runs inline: () => setFilter(f.key); changes state setFilter. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx (onClick) | INT-100 |
| NANO-2292 | NANO | TNY-641 | State: setFilter | Updates component state through setFilter. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx (setFilter) |  |
| TNY-642 | TINY | MIN-325 | onClick inline | onClick in apps/web/src/pages/HiringJobPage.tsx runs inline: () => void move(applicant, stage.to); calls POST /api/v1/applications/:id/transition. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx (onClick) | INT-101 |
| NANO-2293 | NANO | TNY-642 | Request POST /api/v1/applications/:id/transition | Sends POST /api/v1/applications/:id/transition through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx | API-051 |
| TNY-643 | TINY | MIN-325 | onClick inline | onClick in apps/web/src/pages/HiringJobPage.tsx runs inline: () => { setFirstMessage(''); setMessageError(null); changes state setFirstMessage, setMessageError, setMessaging. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx (onClick) | INT-102 |
| NANO-2294 | NANO | TNY-643 | State: setFirstMessage | Updates component state through setFirstMessage. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx (setFirstMessage) |  |
| NANO-2295 | NANO | TNY-643 | State: setMessageError | Updates component state through setMessageError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx (setMessageError) |  |
| NANO-2296 | NANO | TNY-643 | State: setMessaging | Updates component state through setMessaging. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx (setMessaging) |  |
| TNY-644 | TINY | MIN-325 | onClick inline | onClick in apps/web/src/pages/HiringJobPage.tsx runs inline: () => { setReason(''); setRejecting(applicant); }; changes state setReason, setRejecting. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx (onClick) | INT-103 |
| NANO-2297 | NANO | TNY-644 | State: setReason | Updates component state through setReason. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx (setReason) |  |
| NANO-2298 | NANO | TNY-644 | State: setRejecting | Updates component state through setRejecting. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx (setRejecting) |  |
| TNY-645 | TINY | MIN-325 | onClick inline | onClick in apps/web/src/pages/HiringJobPage.tsx runs inline: () => setExpanded(isOpen ? null : applicant.id); changes state setExpanded. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx (onClick) | INT-104 |
| NANO-2299 | NANO | TNY-645 | State: setExpanded | Updates component state through setExpanded. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx (setExpanded) |  |
| TNY-646 | TINY | MIN-325 | onClick inline | onClick in apps/web/src/pages/HiringJobPage.tsx runs inline: () => setRejecting(null); changes state setRejecting. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx (onClick) | INT-107 |
| NANO-2300 | NANO | TNY-646 | State: setRejecting | Updates component state through setRejecting. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx (setRejecting) |  |
| TNY-647 | TINY | MIN-325 | onClick inline | onClick in apps/web/src/pages/HiringJobPage.tsx runs inline: async () => { if (!rejecting) return; const ok = a; changes state setRejecting; calls POST /api/v1/applications/:id/transition. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx (onClick) | INT-108 |
| NANO-2301 | NANO | TNY-647 | State: setRejecting | Updates component state through setRejecting. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx (setRejecting) |  |
| NANO-2302 | NANO | TNY-647 | Request POST /api/v1/applications/:id/transition | Sends POST /api/v1/applications/:id/transition through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx | API-051 |
| TNY-648 | TINY | MIN-325 | onClick inline | onClick in apps/web/src/pages/HiringJobPage.tsx runs inline: () => setConfirmingClose(false); changes state setConfirmingClose. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx (onClick) | INT-110 |
| NANO-2303 | NANO | TNY-648 | State: setConfirmingClose | Updates component state through setConfirmingClose. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx (setConfirmingClose) |  |
| TNY-649 | TINY | MIN-325 | onClick inline | onClick in apps/web/src/pages/HiringJobPage.tsx runs inline: async () => { if (await changeJobStatus('closed')); changes state setConfirmingClose; calls PATCH /api/v1/jobs/:id/status. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx (onClick) | INT-111 |
| NANO-2304 | NANO | TNY-649 | State: setConfirmingClose | Updates component state through setConfirmingClose. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx (setConfirmingClose) |  |
| NANO-2305 | NANO | TNY-649 | Request PATCH /api/v1/jobs/:id/status | Sends PATCH /api/v1/jobs/:id/status through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx | API-034 |
| TNY-650 | TINY | MIN-325 | onClick inline | onClick in apps/web/src/pages/HiringJobPage.tsx runs inline: () => setMessaging(null); changes state setMessaging. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx (onClick) | INT-115 |
| NANO-2306 | NANO | TNY-650 | State: setMessaging | Updates component state through setMessaging. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx (setMessaging) |  |
| MIN-326 | MINOR | FEAT-165 | Dialog close | 3 'dialog close' binding(s) in apps/web/src/pages/HiringJobPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx |  |
| TNY-651 | TINY | MIN-326 | onClose inline | onClose in apps/web/src/pages/HiringJobPage.tsx runs inline: () => setRejecting(null); changes state setRejecting. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx (onClose) | INT-105 |
| NANO-2307 | NANO | TNY-651 | State: setRejecting | Updates component state through setRejecting. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx (setRejecting) |  |
| TNY-652 | TINY | MIN-326 | onClose inline | onClose in apps/web/src/pages/HiringJobPage.tsx runs inline: () => setConfirmingClose(false); changes state setConfirmingClose. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx (onClose) | INT-109 |
| NANO-2308 | NANO | TNY-652 | State: setConfirmingClose | Updates component state through setConfirmingClose. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx (setConfirmingClose) |  |
| TNY-653 | TINY | MIN-326 | onClose inline | onClose in apps/web/src/pages/HiringJobPage.tsx runs inline: () => setMessaging(null); changes state setMessaging. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx (onClose) | INT-112 |
| NANO-2309 | NANO | TNY-653 | State: setMessaging | Updates component state through setMessaging. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx (setMessaging) |  |
| MIN-327 | MINOR | FEAT-165 | Field input | 2 'field input' binding(s) in apps/web/src/pages/HiringJobPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx |  |
| TNY-654 | TINY | MIN-327 | onChange inline | onChange in apps/web/src/pages/HiringJobPage.tsx runs inline: (e) => setReason(e.target.value); changes state setReason. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx (onChange) | INT-106 |
| NANO-2310 | NANO | TNY-654 | State: setReason | Updates component state through setReason. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx (setReason) |  |
| TNY-655 | TINY | MIN-327 | onChange inline | onChange in apps/web/src/pages/HiringJobPage.tsx runs inline: (e) => setFirstMessage(e.target.value); changes state setFirstMessage. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx (onChange) | INT-114 |
| NANO-2311 | NANO | TNY-655 | State: setFirstMessage | Updates component state through setFirstMessage. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx (setFirstMessage) |  |
| MIN-328 | MINOR | FEAT-165 | Form submission | 1 'form submission' binding(s) in apps/web/src/pages/HiringJobPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx |  |
| TNY-656 | TINY | MIN-328 | onSubmit sendFirstMessage | onSubmit in apps/web/src/pages/HiringJobPage.tsx runs sendFirstMessage; changes state setMessageBusy, setMessageError; calls POST /api/v1/threads; navigates to /messages/${res.thread.id}. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx (onSubmit) | INT-113 |
| NANO-2312 | NANO | TNY-656 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx |  |
| NANO-2313 | NANO | TNY-656 | State: setMessageBusy | Updates component state through setMessageBusy. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx (setMessageBusy) |  |
| NANO-2314 | NANO | TNY-656 | State: setMessageError | Updates component state through setMessageError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx (setMessageError) |  |
| NANO-2315 | NANO | TNY-656 | Request POST /api/v1/threads | Sends POST /api/v1/threads through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx | API-113 |
| NANO-2316 | NANO | TNY-656 | Navigate to /messages/${res.thread.id} | Calls navigate(/messages/${res.thread.id}). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx |  |
| MIN-329 | MINOR | FEAT-165 | Retry after an error | 1 'retry after an error' binding(s) in apps/web/src/pages/HiringJobPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx |  |
| TNY-657 | TINY | MIN-329 | onRetry inline | onRetry in apps/web/src/pages/HiringJobPage.tsx runs inline: () => void load(); calls GET /api/v1/jobs/:id, GET /api/v1/jobs/:id/applications. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/HiringJobPage.tsx (onRetry) | INT-098 |
| NANO-2317 | NANO | TNY-657 | Request GET /api/v1/jobs/:id | Sends GET /api/v1/jobs/:id through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx | API-033 |
| NANO-2318 | NANO | TNY-657 | Request GET /api/v1/jobs/:id/applications | Sends GET /api/v1/jobs/:id/applications through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/HiringJobPage.tsx | API-050 |


## web/import (MOD-271)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /import in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 7, TINY 13, NANO 36. **Status:** IMPLEMENTED 57, UNKNOWN 1. **Verification:** PATH_LEVEL 19, UNKNOWN 38, VERIFIED 1.

### Module map (to minor features)

```mermaid
mindmap
  root((web/import))
    FEAT_255[FEAT-255 Screen /import]
      MIN_463[MIN-463 Screen states]
      MIN_464[MIN-464 Data and requests]
      MIN_465[MIN-465 Navigation]
      MIN_466[MIN-466 Buttons and links]
      MIN_467[MIN-467 Field input]
      MIN_468[MIN-468 Form submission]
      MIN_469[MIN-469 Retry after an error]
```

### FEAT-255 Screen /import

ImportPage at route /import (signed-in only); 5 buttons, 1 forms, 3 inputs; calls 7 endpoint(s).

```mermaid
mindmap
  root((Screen /import))
    MIN_463[MIN-463 Screen states]
      TNY_851[TNY-851 Loading indicator]
      TNY_852[TNY-852 Error state]
      TNY_853[TNY-853 Empty state not found - UNKNOWN]
    MIN_464[MIN-464 Data and requests]
      NANO_2690[NANO-2690 loadHistory to GET /api/v1/imports]
      NANO_2691[NANO-2691 start to POST /api/v1/imports]
      NANO_2692[NANO-2692 toggle to POST /api/v1/imports/:id/commit]
      NANO_2693[NANO-2693 confirm to GET /api/v1/imports/:id]
      NANO_2694[NANO-2694 cancel to DELETE /api/v1/imports/:id]
      NANO_2695[NANO-2695 undo to POST /api/v1/imports/:id/undo]
      NANO_2696[NANO-2696 ImportPage to GET /api/v1/imports/templates/:source]
      NANO_2697[NANO-2697 ImportPage to GET /api/v1/imports/:id]
    MIN_465[MIN-465 Navigation]
      NANO_2698[NANO-2698 Link to /evidence]
    MIN_466[MIN-466 Buttons and links]
      TNY_854[TNY-854 onClick confirm]
        NANO_2699[NANO-2699 State: setBusy]
        NANO_2700[NANO-2700 State: setError]
        NANO_2701[NANO-2701 State: setBatch]
        NANO_2702[NANO-2702 State: setDone]
        NANO_2703[NANO-2703 Request GET /api/v1/imports]
        NANO_2704[NANO-2704 Request GET /api/v1/imports/:id]
        NANO_2705[NANO-2705 Request POST /api/v1/imports/:id/commit]
      TNY_855[TNY-855 onClick cancel]
        NANO_2706[NANO-2706 State: setBusy]
        NANO_2707[NANO-2707 State: setError]
        NANO_2708[NANO-2708 State: setBatch]
        NANO_2709[NANO-2709 State: setDone]
        NANO_2710[NANO-2710 Request GET /api/v1/imports]
        NANO_2711[NANO-2711 Request DELETE /api/v1/imports/:id]
      TNY_856[TNY-856 onClick inline]
        NANO_2712[NANO-2712 State: setDone]
        NANO_2713[NANO-2713 Request GET /api/v1/imports/:id]
      TNY_857[TNY-857 onClick inline]
        NANO_2714[NANO-2714 Request POST /api/v1/imports/:id/undo]
    MIN_467[MIN-467 Field input]
      TNY_858[TNY-858 onChange inline]
        NANO_2715[NANO-2715 State: setSource]
      TNY_859[TNY-859 onChange inline]
        NANO_2716[NANO-2716 State: setFile]
      TNY_860[TNY-860 onChange inline]
        NANO_2717[NANO-2717 Request POST /api/v1/imports/:id/commit]
      TNY_861[TNY-861 onChange inline]
        NANO_2718[NANO-2718 State: setStartDates]
    MIN_468[MIN-468 Form submission]
      TNY_862[TNY-862 onSubmit start]
        NANO_2719[NANO-2719 Stops the native form submit]
        NANO_2720[NANO-2720 State: setError]
        NANO_2721[NANO-2721 State: setBusy]
        NANO_2722[NANO-2722 State: setDone]
        NANO_2723[NANO-2723 Request GET /api/v1/imports]
        NANO_2724[NANO-2724 Request POST /api/v1/imports]
    MIN_469[MIN-469 Retry after an error]
      TNY_863[TNY-863 onRetry loadHistory]
        NANO_2725[NANO-2725 Request GET /api/v1/imports]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-255 | MAJOR | MOD-271 | Screen /import | ImportPage at route /import (signed-in only); 5 buttons, 1 forms, 3 inputs; calls 7 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (ImportPage) | SCR-032, TEST-162, TEST-220, TEST-258, TEST-275 |
| MIN-463 | MINOR | FEAT-255 | Screen states | Loading, empty and error presentation found in the screen source; not found: Empty state. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ImportPage.tsx |  |
| TNY-851 | TINY | MIN-463 | Loading indicator | Loading indicator rendered by ImportPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ImportPage.tsx |  |
| TNY-852 | TINY | MIN-463 | Error state | Error state rendered by ImportPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ImportPage.tsx |  |
| TNY-853 | TINY | MIN-463 | Empty state (not found) | No empty state pattern was detected in apps/web/src/pages/ImportPage.tsx although the screen calls the API. May be handled by a shared component; confirm before treating as a gap. | UNKNOWN | UNKNOWN | apps/web/src/pages/ImportPage.tsx |  |
| MIN-464 | MINOR | FEAT-255 | Data and requests | API endpoints this screen calls (7). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ImportPage.tsx |  |
| NANO-2690 | NANO | MIN-464 | loadHistory -> GET /api/v1/imports | loadHistory() in apps/web/src/pages/ImportPage.tsx sends GET /api/v1/imports. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx | API-291 |
| NANO-2691 | NANO | MIN-464 | start -> POST /api/v1/imports | start() in apps/web/src/pages/ImportPage.tsx sends POST /api/v1/imports. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx | API-290 |
| NANO-2692 | NANO | MIN-464 | toggle -> POST /api/v1/imports/:id/commit | toggle() in apps/web/src/pages/ImportPage.tsx sends POST /api/v1/imports/:id/commit. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx | API-294 |
| NANO-2693 | NANO | MIN-464 | confirm -> GET /api/v1/imports/:id | confirm() in apps/web/src/pages/ImportPage.tsx sends GET /api/v1/imports/:id. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx | API-293 |
| NANO-2694 | NANO | MIN-464 | cancel -> DELETE /api/v1/imports/:id | cancel() in apps/web/src/pages/ImportPage.tsx sends DELETE /api/v1/imports/:id. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx | API-296 |
| NANO-2695 | NANO | MIN-464 | undo -> POST /api/v1/imports/:id/undo | undo() in apps/web/src/pages/ImportPage.tsx sends POST /api/v1/imports/:id/undo. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx | API-295 |
| NANO-2696 | NANO | MIN-464 | ImportPage -> GET /api/v1/imports/templates/:source | ImportPage() in apps/web/src/pages/ImportPage.tsx sends GET /api/v1/imports/templates/:source. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx | API-292 |
| NANO-2697 | NANO | MIN-464 | ImportPage -> GET /api/v1/imports/:id | ImportPage() in apps/web/src/pages/ImportPage.tsx sends GET /api/v1/imports/:id. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx | API-293 |
| MIN-465 | MINOR | FEAT-255 | Navigation | Links from this screen to 1 other screen(s). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ImportPage.tsx |  |
| NANO-2698 | NANO | MIN-465 | Link to /evidence | Navigates to /evidence (EvidencePage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx | SCR-013 |
| MIN-466 | MINOR | FEAT-255 | Buttons and links | 4 'buttons and links' binding(s) in apps/web/src/pages/ImportPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ImportPage.tsx |  |
| TNY-854 | TINY | MIN-466 | onClick confirm | onClick in apps/web/src/pages/ImportPage.tsx runs confirm; changes state setBusy, setError, setBatch, setDone; calls GET /api/v1/imports, GET /api/v1/imports/:id, POST /api/v1/imports/:id/commit. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ImportPage.tsx (onClick) | INT-224 |
| NANO-2699 | NANO | TNY-854 | State: setBusy | Updates component state through setBusy. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx (setBusy) |  |
| NANO-2700 | NANO | TNY-854 | State: setError | Updates component state through setError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx (setError) |  |
| NANO-2701 | NANO | TNY-854 | State: setBatch | Updates component state through setBatch. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx (setBatch) |  |
| NANO-2702 | NANO | TNY-854 | State: setDone | Updates component state through setDone. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx (setDone) |  |
| NANO-2703 | NANO | TNY-854 | Request GET /api/v1/imports | Sends GET /api/v1/imports through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx | API-291 |
| NANO-2704 | NANO | TNY-854 | Request GET /api/v1/imports/:id | Sends GET /api/v1/imports/:id through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx | API-293 |
| NANO-2705 | NANO | TNY-854 | Request POST /api/v1/imports/:id/commit | Sends POST /api/v1/imports/:id/commit through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx | API-294 |
| TNY-855 | TINY | MIN-466 | onClick cancel | onClick in apps/web/src/pages/ImportPage.tsx runs cancel; changes state setBusy, setError, setBatch, setDone; calls GET /api/v1/imports, DELETE /api/v1/imports/:id. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ImportPage.tsx (onClick) | INT-225 |
| NANO-2706 | NANO | TNY-855 | State: setBusy | Updates component state through setBusy. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx (setBusy) |  |
| NANO-2707 | NANO | TNY-855 | State: setError | Updates component state through setError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx (setError) |  |
| NANO-2708 | NANO | TNY-855 | State: setBatch | Updates component state through setBatch. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx (setBatch) |  |
| NANO-2709 | NANO | TNY-855 | State: setDone | Updates component state through setDone. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx (setDone) |  |
| NANO-2710 | NANO | TNY-855 | Request GET /api/v1/imports | Sends GET /api/v1/imports through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx | API-291 |
| NANO-2711 | NANO | TNY-855 | Request DELETE /api/v1/imports/:id | Sends DELETE /api/v1/imports/:id through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx | API-296 |
| TNY-856 | TINY | MIN-466 | onClick inline | onClick in apps/web/src/pages/ImportPage.tsx runs inline: async () => { try { setDone(null); showBatch( (awa; changes state setDone; calls GET /api/v1/imports/:id. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ImportPage.tsx (onClick) | INT-227 |
| NANO-2712 | NANO | TNY-856 | State: setDone | Updates component state through setDone. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx (setDone) |  |
| NANO-2713 | NANO | TNY-856 | Request GET /api/v1/imports/:id | Sends GET /api/v1/imports/:id through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx | API-293 |
| TNY-857 | TINY | MIN-466 | onClick inline | onClick in apps/web/src/pages/ImportPage.tsx runs inline: () => undo(h.id); calls POST /api/v1/imports/:id/undo. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ImportPage.tsx (onClick) | INT-228 |
| NANO-2714 | NANO | TNY-857 | Request POST /api/v1/imports/:id/undo | Sends POST /api/v1/imports/:id/undo through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx | API-295 |
| MIN-467 | MINOR | FEAT-255 | Field input | 4 'field input' binding(s) in apps/web/src/pages/ImportPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ImportPage.tsx |  |
| TNY-858 | TINY | MIN-467 | onChange inline | onChange in apps/web/src/pages/ImportPage.tsx runs inline: (e) => setSource(e.target.value); changes state setSource. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ImportPage.tsx (onChange) | INT-220 |
| NANO-2715 | NANO | TNY-858 | State: setSource | Updates component state through setSource. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx (setSource) |  |
| TNY-859 | TINY | MIN-467 | onChange inline | onChange in apps/web/src/pages/ImportPage.tsx runs inline: (e) => setFile(e.target.files?.[0] ?? null); changes state setFile. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ImportPage.tsx (onChange) | INT-221 |
| NANO-2716 | NANO | TNY-859 | State: setFile | Updates component state through setFile. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx (setFile) |  |
| TNY-860 | TINY | MIN-467 | onChange inline | onChange in apps/web/src/pages/ImportPage.tsx runs inline: () => toggle(item.id); calls POST /api/v1/imports/:id/commit. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ImportPage.tsx (onChange) | INT-222 |
| NANO-2717 | NANO | TNY-860 | Request POST /api/v1/imports/:id/commit | Sends POST /api/v1/imports/:id/commit through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx | API-294 |
| TNY-861 | TINY | MIN-467 | onChange inline | onChange in apps/web/src/pages/ImportPage.tsx runs inline: (e) => { const value = e.target.value; setStartDat; changes state setStartDates. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ImportPage.tsx (onChange) | INT-223 |
| NANO-2718 | NANO | TNY-861 | State: setStartDates | Updates component state through setStartDates. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx (setStartDates) |  |
| MIN-468 | MINOR | FEAT-255 | Form submission | 1 'form submission' binding(s) in apps/web/src/pages/ImportPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ImportPage.tsx |  |
| TNY-862 | TINY | MIN-468 | onSubmit start | onSubmit in apps/web/src/pages/ImportPage.tsx runs start; changes state setError, setBusy, setDone; calls GET /api/v1/imports, POST /api/v1/imports. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ImportPage.tsx (onSubmit) | INT-219 |
| NANO-2719 | NANO | TNY-862 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx |  |
| NANO-2720 | NANO | TNY-862 | State: setError | Updates component state through setError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx (setError) |  |
| NANO-2721 | NANO | TNY-862 | State: setBusy | Updates component state through setBusy. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx (setBusy) |  |
| NANO-2722 | NANO | TNY-862 | State: setDone | Updates component state through setDone. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx (setDone) |  |
| NANO-2723 | NANO | TNY-862 | Request GET /api/v1/imports | Sends GET /api/v1/imports through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx | API-291 |
| NANO-2724 | NANO | TNY-862 | Request POST /api/v1/imports | Sends POST /api/v1/imports through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx | API-290 |
| MIN-469 | MINOR | FEAT-255 | Retry after an error | 1 'retry after an error' binding(s) in apps/web/src/pages/ImportPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ImportPage.tsx |  |
| TNY-863 | TINY | MIN-469 | onRetry loadHistory | onRetry in apps/web/src/pages/ImportPage.tsx runs loadHistory; calls GET /api/v1/imports. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ImportPage.tsx (onRetry) | INT-226 |
| NANO-2725 | NANO | TNY-863 | Request GET /api/v1/imports | Sends GET /api/v1/imports through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ImportPage.tsx | API-291 |


## web/jobs (MOD-170)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /jobs in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 2, MINOR 11, TINY 15, NANO 27. **Status:** IMPLEMENTED 55, UNKNOWN 1. **Verification:** PATH_LEVEL 25, UNKNOWN 29, VERIFIED 2.

### Module map (to minor features)

```mermaid
mindmap
  root((web/jobs))
    FEAT_166[FEAT-166 Screen /jobs]
      MIN_330[MIN-330 Screen states]
      MIN_331[MIN-331 Data and requests]
      MIN_332[MIN-332 Navigation]
      MIN_333[MIN-333 Field input]
    FEAT_167[FEAT-167 Screen /jobs/:id]
      MIN_334[MIN-334 Screen states]
      MIN_335[MIN-335 Data and requests]
      MIN_336[MIN-336 Navigation]
      MIN_337[MIN-337 Field input]
      MIN_338[MIN-338 Form submission]
      MIN_476[MIN-476 Global listeners]
      MIN_482[MIN-482 Retry after an error]
```

### FEAT-166 Screen /jobs

JobsPage at route /jobs (public); 0 buttons, 0 forms, 1 inputs; calls 2 endpoint(s).

```mermaid
mindmap
  root((Screen /jobs))
    MIN_330[MIN-330 Screen states]
      TNY_658[TNY-658 Loading indicator]
      TNY_659[TNY-659 Empty state]
      TNY_660[TNY-660 Error state]
    MIN_331[MIN-331 Data and requests]
      NANO_2319[NANO-2319 JobsPage to GET /api/v1/jobs]
      NANO_2320[NANO-2320 JobsPage to GET /api/v1/applications/my]
    MIN_332[MIN-332 Navigation]
      NANO_2321[NANO-2321 Link to /jobs]
    MIN_333[MIN-333 Field input]
      TNY_661[TNY-661 onChange inline]
        NANO_2322[NANO-2322 State: setQuery]
      TNY_662[TNY-662 onChange inline]
        NANO_2323[NANO-2323 State: setWorkMode]
      TNY_864[TNY-864 onChange inline]
        NANO_2726[NANO-2726 State: setJobType]
      TNY_865[TNY-865 onChange inline]
        NANO_2727[NANO-2727 State: setExperience]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-166 | MAJOR | MOD-170 | Screen /jobs | JobsPage at route /jobs (public); 0 buttons, 0 forms, 1 inputs; calls 2 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (JobsPage) | SCR-007, TEST-162, TEST-167, TEST-178, TEST-194, TEST-195 ... |
| MIN-330 | MINOR | FEAT-166 | Screen states | Loading, empty and error presentation found in the screen source. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/JobsPage.tsx |  |
| TNY-658 | TINY | MIN-330 | Loading indicator | Loading indicator rendered by JobsPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/JobsPage.tsx |  |
| TNY-659 | TINY | MIN-330 | Empty state | Empty state rendered by JobsPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/JobsPage.tsx |  |
| TNY-660 | TINY | MIN-330 | Error state | Error state rendered by JobsPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/JobsPage.tsx |  |
| MIN-331 | MINOR | FEAT-166 | Data and requests | API endpoints this screen calls (2). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/JobsPage.tsx |  |
| NANO-2319 | NANO | MIN-331 | JobsPage -> GET /api/v1/jobs | JobsPage() in apps/web/src/pages/JobsPage.tsx sends GET /api/v1/jobs. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/JobsPage.tsx | API-032 |
| NANO-2320 | NANO | MIN-331 | JobsPage -> GET /api/v1/applications/my | JobsPage() in apps/web/src/pages/JobsPage.tsx sends GET /api/v1/applications/my. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/JobsPage.tsx | API-048 |
| MIN-332 | MINOR | FEAT-166 | Navigation | Links from this screen to 1 other screen(s). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/JobsPage.tsx |  |
| NANO-2321 | NANO | MIN-332 | Link to /jobs | Navigates to /jobs (JobsPage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/JobsPage.tsx | SCR-007 |
| MIN-333 | MINOR | FEAT-166 | Field input | 4 'field input' binding(s) in apps/web/src/pages/JobsPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/JobsPage.tsx |  |
| TNY-661 | TINY | MIN-333 | onChange inline | onChange in apps/web/src/pages/JobsPage.tsx runs inline: (e) => setQuery(e.target.value); changes state setQuery. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/JobsPage.tsx (onChange) | INT-145 |
| NANO-2322 | NANO | TNY-661 | State: setQuery | Updates component state through setQuery. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/JobsPage.tsx (setQuery) |  |
| TNY-662 | TINY | MIN-333 | onChange inline | onChange in apps/web/src/pages/JobsPage.tsx runs inline: (e) => setWorkMode(e.target.value); changes state setWorkMode. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/JobsPage.tsx (onChange) | INT-146 |
| NANO-2323 | NANO | TNY-662 | State: setWorkMode | Updates component state through setWorkMode. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/JobsPage.tsx (setWorkMode) |  |
| TNY-864 | TINY | MIN-333 | onChange inline | onChange in apps/web/src/pages/JobsPage.tsx runs inline: (e) => setJobType(e.target.value); changes state setJobType. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/JobsPage.tsx (onChange) | INT-229 |
| NANO-2726 | NANO | TNY-864 | State: setJobType | Updates component state through setJobType. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/JobsPage.tsx (setJobType) |  |
| TNY-865 | TINY | MIN-333 | onChange inline | onChange in apps/web/src/pages/JobsPage.tsx runs inline: (e) => setExperience(e.target.value); changes state setExperience. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/JobsPage.tsx (onChange) | INT-230 |
| NANO-2727 | NANO | TNY-865 | State: setExperience | Updates component state through setExperience. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/JobsPage.tsx (setExperience) |  |

### FEAT-167 Screen /jobs/:id

JobDetailPage at route /jobs/:id (public); 1 buttons, 1 forms, 1 inputs; calls 7 endpoint(s).

```mermaid
mindmap
  root((Screen /jobs/:id))
    MIN_334[MIN-334 Screen states]
      TNY_663[TNY-663 Loading indicator]
      TNY_664[TNY-664 Error state]
      TNY_665[TNY-665 Empty state not found - UNKNOWN]
    MIN_335[MIN-335 Data and requests]
      NANO_2324[NANO-2324 JobDetailPage to GET /api/v1/jobs/:id]
      NANO_2829[NANO-2829 failed to GET /api/v1/applications/my]
      NANO_2830[NANO-2830 failed to GET /api/v1/evidence/mine]
      NANO_2728[NANO-2728 JobDetailPage to GET /api/v1/jobs/:id/match]
      NANO_2748[NANO-2748 JobDetailPage to GET /api/v1/jobs/:jobId/draft]
      NANO_2749[NANO-2749 sendDraft to PUT /api/v1/jobs/:jobId/draft]
      NANO_2327[NANO-2327 stillHere to POST /api/v1/jobs/:id/apply]
      NANO_2328[NANO-2328 apply to GET /api/v1/applications/my]
    MIN_336[MIN-336 Navigation]
      NANO_2329[NANO-2329 Link to /jobs]
      NANO_2330[NANO-2330 Link to /applications]
      NANO_2729[NANO-2729 Link to /evidence]
    MIN_337[MIN-337 Field input]
      TNY_666[TNY-666 onChange inline]
        NANO_2331[NANO-2331 State: setCoverLetter]
      TNY_667[TNY-667 onChange inline]
        NANO_2332[NANO-2332 State: setAttached]
    MIN_338[MIN-338 Form submission]
      TNY_668[TNY-668 onSubmit apply]
        NANO_2333[NANO-2333 Stops the native form submit]
        NANO_2334[NANO-2334 State: setSubmitting]
        NANO_2335[NANO-2335 State: setApplyError]
        NANO_2336[NANO-2336 State: setMyApplication]
        NANO_2337[NANO-2337 Request POST /api/v1/jobs/:id/apply]
        NANO_2338[NANO-2338 Request GET /api/v1/applications/my]
    MIN_476[MIN-476 Global listeners]
      TNY_872[TNY-872 addEventListener inline]
    MIN_482[MIN-482 Retry after an error]
      TNY_885[TNY-885 onRetry inline]
        NANO_2831[NANO-2831 State: setPanelLoad]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-167 | MAJOR | MOD-170 | Screen /jobs/:id | JobDetailPage at route /jobs/:id (public); 1 buttons, 1 forms, 1 inputs; calls 7 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (JobDetailPage) | SCR-008, TEST-194, TEST-220, TEST-256, TEST-267, TEST-269 ... |
| MIN-334 | MINOR | FEAT-167 | Screen states | Loading, empty and error presentation found in the screen source; not found: Empty state. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/JobDetailPage.tsx |  |
| TNY-663 | TINY | MIN-334 | Loading indicator | Loading indicator rendered by JobDetailPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/JobDetailPage.tsx |  |
| TNY-664 | TINY | MIN-334 | Error state | Error state rendered by JobDetailPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/JobDetailPage.tsx |  |
| TNY-665 | TINY | MIN-334 | Empty state (not found) | No empty state pattern was detected in apps/web/src/pages/JobDetailPage.tsx although the screen calls the API. May be handled by a shared component; confirm before treating as a gap. | UNKNOWN | UNKNOWN | apps/web/src/pages/JobDetailPage.tsx |  |
| MIN-335 | MINOR | FEAT-167 | Data and requests | API endpoints this screen calls (7). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/JobDetailPage.tsx |  |
| NANO-2324 | NANO | MIN-335 | JobDetailPage -> GET /api/v1/jobs/:id | JobDetailPage() in apps/web/src/pages/JobDetailPage.tsx sends GET /api/v1/jobs/:id. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/JobDetailPage.tsx | API-033 |
| NANO-2829 | NANO | MIN-335 | failed -> GET /api/v1/applications/my | failed() in apps/web/src/pages/JobDetailPage.tsx sends GET /api/v1/applications/my. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/JobDetailPage.tsx | API-048 |
| NANO-2830 | NANO | MIN-335 | failed -> GET /api/v1/evidence/mine | failed() in apps/web/src/pages/JobDetailPage.tsx sends GET /api/v1/evidence/mine. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/JobDetailPage.tsx | API-016 |
| NANO-2728 | NANO | MIN-335 | JobDetailPage -> GET /api/v1/jobs/:id/match | JobDetailPage() in apps/web/src/pages/JobDetailPage.tsx sends GET /api/v1/jobs/:id/match. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/JobDetailPage.tsx | API-301 |
| NANO-2748 | NANO | MIN-335 | JobDetailPage -> GET /api/v1/jobs/:jobId/draft | JobDetailPage() in apps/web/src/pages/JobDetailPage.tsx sends GET /api/v1/jobs/:jobId/draft. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/JobDetailPage.tsx | API-264 |
| NANO-2749 | NANO | MIN-335 | sendDraft -> PUT /api/v1/jobs/:jobId/draft | sendDraft() in apps/web/src/pages/JobDetailPage.tsx sends PUT /api/v1/jobs/:jobId/draft. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/JobDetailPage.tsx | API-263 |
| NANO-2327 | NANO | MIN-335 | stillHere -> POST /api/v1/jobs/:id/apply | stillHere() in apps/web/src/pages/JobDetailPage.tsx sends POST /api/v1/jobs/:id/apply. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/JobDetailPage.tsx | API-047 |
| NANO-2328 | NANO | MIN-335 | apply -> GET /api/v1/applications/my | apply() in apps/web/src/pages/JobDetailPage.tsx sends GET /api/v1/applications/my. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/JobDetailPage.tsx | API-048 |
| MIN-336 | MINOR | FEAT-167 | Navigation | Links from this screen to 3 other screen(s). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/JobDetailPage.tsx |  |
| NANO-2329 | NANO | MIN-336 | Link to /jobs | Navigates to /jobs (JobsPage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/JobDetailPage.tsx | SCR-007 |
| NANO-2330 | NANO | MIN-336 | Link to /applications | Navigates to /applications (ApplicationsPage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/JobDetailPage.tsx | SCR-012 |
| NANO-2729 | NANO | MIN-336 | Link to /evidence | Navigates to /evidence (EvidencePage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/JobDetailPage.tsx | SCR-013 |
| MIN-337 | MINOR | FEAT-167 | Field input | 2 'field input' binding(s) in apps/web/src/pages/JobDetailPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/JobDetailPage.tsx |  |
| TNY-666 | TINY | MIN-337 | onChange inline | onChange in apps/web/src/pages/JobDetailPage.tsx runs inline: (e) => { draftEdited.current = true; setCoverLette; changes state setCoverLetter. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/JobDetailPage.tsx (onChange) | INT-143 |
| NANO-2331 | NANO | TNY-666 | State: setCoverLetter | Updates component state through setCoverLetter. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/JobDetailPage.tsx (setCoverLetter) |  |
| TNY-667 | TINY | MIN-337 | onChange inline | onChange in apps/web/src/pages/JobDetailPage.tsx runs inline: (e) => { draftEdited.current = true; setAttached((; changes state setAttached. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/JobDetailPage.tsx (onChange) | INT-144 |
| NANO-2332 | NANO | TNY-667 | State: setAttached | Updates component state through setAttached. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/JobDetailPage.tsx (setAttached) |  |
| MIN-338 | MINOR | FEAT-167 | Form submission | 1 'form submission' binding(s) in apps/web/src/pages/JobDetailPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/JobDetailPage.tsx |  |
| TNY-668 | TINY | MIN-338 | onSubmit apply | onSubmit in apps/web/src/pages/JobDetailPage.tsx runs apply; changes state setSubmitting, setApplyError, setMyApplication; calls POST /api/v1/jobs/:id/apply, GET /api/v1/applications/my. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/JobDetailPage.tsx (onSubmit) | INT-142 |
| NANO-2333 | NANO | TNY-668 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/JobDetailPage.tsx |  |
| NANO-2334 | NANO | TNY-668 | State: setSubmitting | Updates component state through setSubmitting. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/JobDetailPage.tsx (setSubmitting) |  |
| NANO-2335 | NANO | TNY-668 | State: setApplyError | Updates component state through setApplyError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/JobDetailPage.tsx (setApplyError) |  |
| NANO-2336 | NANO | TNY-668 | State: setMyApplication | Updates component state through setMyApplication. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/JobDetailPage.tsx (setMyApplication) |  |
| NANO-2337 | NANO | TNY-668 | Request POST /api/v1/jobs/:id/apply | Sends POST /api/v1/jobs/:id/apply through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/JobDetailPage.tsx | API-047 |
| NANO-2338 | NANO | TNY-668 | Request GET /api/v1/applications/my | Sends GET /api/v1/applications/my through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/JobDetailPage.tsx | API-048 |
| MIN-476 | MINOR | FEAT-167 | Global listeners | 1 'global listeners' binding(s) in apps/web/src/pages/JobDetailPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/JobDetailPage.tsx |  |
| TNY-872 | TINY | MIN-476 | addEventListener inline | addEventListener in apps/web/src/pages/JobDetailPage.tsx runs inline: . | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/JobDetailPage.tsx (addEventListener) | INT-235 |
| MIN-482 | MINOR | FEAT-167 | Retry after an error | 1 'retry after an error' binding(s) in apps/web/src/pages/JobDetailPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/JobDetailPage.tsx |  |
| TNY-885 | TINY | MIN-482 | onRetry inline | onRetry in apps/web/src/pages/JobDetailPage.tsx runs inline: () => setPanelLoad((n) => n + 1); changes state setPanelLoad. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/JobDetailPage.tsx (onRetry) | INT-247 |
| NANO-2831 | NANO | TNY-885 | State: setPanelLoad | Updates component state through setPanelLoad. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/JobDetailPage.tsx (setPanelLoad) |  |


## web/learning (MOD-171)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /learning in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 2, MINOR 10, TINY 13, NANO 17. **Status:** IMPLEMENTED 41, UNKNOWN 2. **Verification:** PATH_LEVEL 21, UNKNOWN 20, VERIFIED 2.

### Module map (to minor features)

```mermaid
mindmap
  root((web/learning))
    FEAT_168[FEAT-168 Screen /learning]
      MIN_339[MIN-339 Screen states]
      MIN_340[MIN-340 Data and requests]
      MIN_477[MIN-477 Navigation]
      MIN_341[MIN-341 Buttons and links]
      MIN_342[MIN-342 Field input]
    FEAT_169[FEAT-169 Screen /learning/:id]
      MIN_343[MIN-343 Screen states]
      MIN_344[MIN-344 Data and requests]
      MIN_345[MIN-345 Navigation]
      MIN_346[MIN-346 Buttons and links]
      MIN_347[MIN-347 Retry after an error]
```

### FEAT-168 Screen /learning

LearningPage at route /learning (signed-in only); 1 buttons, 0 forms, 1 inputs; calls 2 endpoint(s).

```mermaid
mindmap
  root((Screen /learning))
    MIN_339[MIN-339 Screen states]
      TNY_669[TNY-669 Loading indicator]
      TNY_670[TNY-670 Error state]
      TNY_671[TNY-671 Empty state not found - UNKNOWN]
    MIN_340[MIN-340 Data and requests]
      NANO_2339[NANO-2339 LearningPage to GET /api/v1/courses]
      NANO_2340[NANO-2340 enroll to POST /api/v1/courses/:id/enroll]
    MIN_477[MIN-477 Navigation]
      NANO_2750[NANO-2750 Link to /profile]
    MIN_341[MIN-341 Buttons and links]
      TNY_672[TNY-672 onClick inline]
        NANO_2341[NANO-2341 Request POST /api/v1/courses/:id/enroll]
    MIN_342[MIN-342 Field input]
      TNY_673[TNY-673 onChange inline]
        NANO_2342[NANO-2342 State: setSearch]
      TNY_674[TNY-674 onChange inline]
        NANO_2343[NANO-2343 State: setLevel]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-168 | MAJOR | MOD-171 | Screen /learning | LearningPage at route /learning (signed-in only); 1 buttons, 0 forms, 1 inputs; calls 2 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (LearningPage) | SCR-019, TEST-162, TEST-189, TEST-190, TEST-275 |
| MIN-339 | MINOR | FEAT-168 | Screen states | Loading, empty and error presentation found in the screen source; not found: Empty state. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/LearningPage.tsx |  |
| TNY-669 | TINY | MIN-339 | Loading indicator | Loading indicator rendered by LearningPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/LearningPage.tsx |  |
| TNY-670 | TINY | MIN-339 | Error state | Error state rendered by LearningPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/LearningPage.tsx |  |
| TNY-671 | TINY | MIN-339 | Empty state (not found) | No empty state pattern was detected in apps/web/src/pages/LearningPage.tsx although the screen calls the API. May be handled by a shared component; confirm before treating as a gap. | UNKNOWN | UNKNOWN | apps/web/src/pages/LearningPage.tsx |  |
| MIN-340 | MINOR | FEAT-168 | Data and requests | API endpoints this screen calls (2). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/LearningPage.tsx |  |
| NANO-2339 | NANO | MIN-340 | LearningPage -> GET /api/v1/courses | LearningPage() in apps/web/src/pages/LearningPage.tsx sends GET /api/v1/courses. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/LearningPage.tsx | API-098 |
| NANO-2340 | NANO | MIN-340 | enroll -> POST /api/v1/courses/:id/enroll | enroll() in apps/web/src/pages/LearningPage.tsx sends POST /api/v1/courses/:id/enroll. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/LearningPage.tsx | API-104 |
| MIN-477 | MINOR | FEAT-168 | Navigation | Links from this screen to 1 other screen(s). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/LearningPage.tsx |  |
| NANO-2750 | NANO | MIN-477 | Link to /profile | Navigates to /profile (ProfilePage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/LearningPage.tsx | SCR-014 |
| MIN-341 | MINOR | FEAT-168 | Buttons and links | 1 'buttons and links' binding(s) in apps/web/src/pages/LearningPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/LearningPage.tsx |  |
| TNY-672 | TINY | MIN-341 | onClick inline | onClick in apps/web/src/pages/LearningPage.tsx runs inline: () => void enroll(course); calls POST /api/v1/courses/:id/enroll. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/LearningPage.tsx (onClick) | INT-149 |
| NANO-2341 | NANO | TNY-672 | Request POST /api/v1/courses/:id/enroll | Sends POST /api/v1/courses/:id/enroll through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/LearningPage.tsx | API-104 |
| MIN-342 | MINOR | FEAT-168 | Field input | 2 'field input' binding(s) in apps/web/src/pages/LearningPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/LearningPage.tsx |  |
| TNY-673 | TINY | MIN-342 | onChange inline | onChange in apps/web/src/pages/LearningPage.tsx runs inline: (e) => setSearch(e.target.value); changes state setSearch. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/LearningPage.tsx (onChange) | INT-147 |
| NANO-2342 | NANO | TNY-673 | State: setSearch | Updates component state through setSearch. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/LearningPage.tsx (setSearch) |  |
| TNY-674 | TINY | MIN-342 | onChange inline | onChange in apps/web/src/pages/LearningPage.tsx runs inline: (e) => setLevel(e.target.value); changes state setLevel. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/LearningPage.tsx (onChange) | INT-148 |
| NANO-2343 | NANO | TNY-674 | State: setLevel | Updates component state through setLevel. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/LearningPage.tsx (setLevel) |  |

### FEAT-169 Screen /learning/:id

CoursePage at route /learning/:id (signed-in only); 3 buttons, 0 forms, 0 inputs; calls 4 endpoint(s).

```mermaid
mindmap
  root((Screen /learning/:id))
    MIN_343[MIN-343 Screen states]
      TNY_675[TNY-675 Loading indicator]
      TNY_676[TNY-676 Error state]
      TNY_677[TNY-677 Empty state not found - UNKNOWN]
    MIN_344[MIN-344 Data and requests]
      NANO_2344[NANO-2344 load to GET /api/v1/courses/:id]
      NANO_2345[NANO-2345 load to GET /api/v1/courses/:id/progress]
      NANO_2346[NANO-2346 refreshProgress to GET /api/v1/courses/:id/progress]
      NANO_2347[NANO-2347 enroll to POST /api/v1/courses/:id/enroll]
      NANO_2348[NANO-2348 complete to POST /api/v1/lessons/:id/complete]
    MIN_345[MIN-345 Navigation]
      NANO_2349[NANO-2349 Link to /learning]
    MIN_346[MIN-346 Buttons and links]
      TNY_678[TNY-678 onClick inline]
        NANO_2350[NANO-2350 Request POST /api/v1/courses/:id/enroll]
      TNY_679[TNY-679 onClick inline]
        NANO_2351[NANO-2351 State: setSelectedId]
      TNY_680[TNY-680 onClick inline]
        NANO_2352[NANO-2352 Request POST /api/v1/lessons/:id/complete]
    MIN_347[MIN-347 Retry after an error]
      TNY_681[TNY-681 onRetry inline]
        NANO_2353[NANO-2353 Request GET /api/v1/courses/:id]
        NANO_2354[NANO-2354 Request GET /api/v1/courses/:id/progress]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-169 | MAJOR | MOD-171 | Screen /learning/:id | CoursePage at route /learning/:id (signed-in only); 3 buttons, 0 forms, 0 inputs; calls 4 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (CoursePage) | SCR-020, TEST-190, TEST-275 |
| MIN-343 | MINOR | FEAT-169 | Screen states | Loading, empty and error presentation found in the screen source; not found: Empty state. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/CoursePage.tsx |  |
| TNY-675 | TINY | MIN-343 | Loading indicator | Loading indicator rendered by CoursePage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/CoursePage.tsx |  |
| TNY-676 | TINY | MIN-343 | Error state | Error state rendered by CoursePage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/CoursePage.tsx |  |
| TNY-677 | TINY | MIN-343 | Empty state (not found) | No empty state pattern was detected in apps/web/src/pages/CoursePage.tsx although the screen calls the API. May be handled by a shared component; confirm before treating as a gap. | UNKNOWN | UNKNOWN | apps/web/src/pages/CoursePage.tsx |  |
| MIN-344 | MINOR | FEAT-169 | Data and requests | API endpoints this screen calls (4). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/CoursePage.tsx |  |
| NANO-2344 | NANO | MIN-344 | load -> GET /api/v1/courses/:id | load() in apps/web/src/pages/CoursePage.tsx sends GET /api/v1/courses/:id. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/CoursePage.tsx | API-100 |
| NANO-2345 | NANO | MIN-344 | load -> GET /api/v1/courses/:id/progress | load() in apps/web/src/pages/CoursePage.tsx sends GET /api/v1/courses/:id/progress. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/CoursePage.tsx | API-105 |
| NANO-2346 | NANO | MIN-344 | refreshProgress -> GET /api/v1/courses/:id/progress | refreshProgress() in apps/web/src/pages/CoursePage.tsx sends GET /api/v1/courses/:id/progress. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/CoursePage.tsx | API-105 |
| NANO-2347 | NANO | MIN-344 | enroll -> POST /api/v1/courses/:id/enroll | enroll() in apps/web/src/pages/CoursePage.tsx sends POST /api/v1/courses/:id/enroll. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/CoursePage.tsx | API-104 |
| NANO-2348 | NANO | MIN-344 | complete -> POST /api/v1/lessons/:id/complete | complete() in apps/web/src/pages/CoursePage.tsx sends POST /api/v1/lessons/:id/complete. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/CoursePage.tsx | API-106 |
| MIN-345 | MINOR | FEAT-169 | Navigation | Links from this screen to 1 other screen(s). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/CoursePage.tsx |  |
| NANO-2349 | NANO | MIN-345 | Link to /learning | Navigates to /learning (LearningPage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/CoursePage.tsx | SCR-019 |
| MIN-346 | MINOR | FEAT-169 | Buttons and links | 3 'buttons and links' binding(s) in apps/web/src/pages/CoursePage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/CoursePage.tsx |  |
| TNY-678 | TINY | MIN-346 | onClick inline | onClick in apps/web/src/pages/CoursePage.tsx runs inline: () => void enroll(); calls POST /api/v1/courses/:id/enroll. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/CoursePage.tsx (onClick) | INT-069 |
| NANO-2350 | NANO | TNY-678 | Request POST /api/v1/courses/:id/enroll | Sends POST /api/v1/courses/:id/enroll through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/CoursePage.tsx | API-104 |
| TNY-679 | TINY | MIN-346 | onClick inline | onClick in apps/web/src/pages/CoursePage.tsx runs inline: () => setSelectedId(l.id); changes state setSelectedId. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/CoursePage.tsx (onClick) | INT-070 |
| NANO-2351 | NANO | TNY-679 | State: setSelectedId | Updates component state through setSelectedId. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/CoursePage.tsx (setSelectedId) |  |
| TNY-680 | TINY | MIN-346 | onClick inline | onClick in apps/web/src/pages/CoursePage.tsx runs inline: () => void complete(selected); calls POST /api/v1/lessons/:id/complete. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/CoursePage.tsx (onClick) | INT-071 |
| NANO-2352 | NANO | TNY-680 | Request POST /api/v1/lessons/:id/complete | Sends POST /api/v1/lessons/:id/complete through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/CoursePage.tsx | API-106 |
| MIN-347 | MINOR | FEAT-169 | Retry after an error | 1 'retry after an error' binding(s) in apps/web/src/pages/CoursePage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/CoursePage.tsx |  |
| TNY-681 | TINY | MIN-347 | onRetry inline | onRetry in apps/web/src/pages/CoursePage.tsx runs inline: () => void load(); calls GET /api/v1/courses/:id, GET /api/v1/courses/:id/progress. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/CoursePage.tsx (onRetry) | INT-068 |
| NANO-2353 | NANO | TNY-681 | Request GET /api/v1/courses/:id | Sends GET /api/v1/courses/:id through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/CoursePage.tsx | API-100 |
| NANO-2354 | NANO | TNY-681 | Request GET /api/v1/courses/:id/progress | Sends GET /api/v1/courses/:id/progress through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/CoursePage.tsx | API-105 |


## web/login (MOD-172)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /login in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 5, TINY 6, NANO 12. **Status:** IMPLEMENTED 24, UNKNOWN 1. **Verification:** PATH_LEVEL 10, UNKNOWN 14, VERIFIED 1.

### Module map (to minor features)

```mermaid
mindmap
  root((web/login))
    FEAT_170[FEAT-170 Screen /login]
      MIN_348[MIN-348 Screen states]
      MIN_349[MIN-349 Data and requests]
      MIN_350[MIN-350 Navigation]
      MIN_351[MIN-351 Field input]
      MIN_352[MIN-352 Form submission]
```

### FEAT-170 Screen /login

LoginPage at route /login (public); 1 buttons, 1 forms, 2 inputs; calls 1 endpoint(s).

```mermaid
mindmap
  root((Screen /login))
    MIN_348[MIN-348 Screen states]
      TNY_682[TNY-682 Loading indicator]
      TNY_683[TNY-683 Error state]
      TNY_684[TNY-684 Empty state not found - UNKNOWN]
    MIN_349[MIN-349 Data and requests]
      NANO_2355[NANO-2355 handleSubmit to POST /api/v1/auth/login]
    MIN_350[MIN-350 Navigation]
      NANO_2356[NANO-2356 Link to /signup]
      NANO_2730[NANO-2730 Link to /forgot-password]
    MIN_351[MIN-351 Field input]
      TNY_685[TNY-685 onChange inline]
        NANO_2357[NANO-2357 State: setEmail]
      TNY_686[TNY-686 onChange inline]
        NANO_2358[NANO-2358 State: setPassword]
    MIN_352[MIN-352 Form submission]
      TNY_687[TNY-687 onSubmit handleSubmit]
        NANO_2359[NANO-2359 Stops the native form submit]
        NANO_2360[NANO-2360 State: setError]
        NANO_2361[NANO-2361 State: setSessionEnded]
        NANO_2362[NANO-2362 State: setLoading]
        NANO_2363[NANO-2363 State: setSuccess]
        NANO_2364[NANO-2364 State: setTimeout]
        NANO_2365[NANO-2365 Request POST /api/v1/auth/login]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-170 | MAJOR | MOD-172 | Screen /login | LoginPage at route /login (public); 1 buttons, 1 forms, 2 inputs; calls 1 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (LoginPage) | SCR-002, TEST-162, TEST-173, TEST-176, TEST-179, TEST-182 ... |
| MIN-348 | MINOR | FEAT-170 | Screen states | Loading, empty and error presentation found in the screen source; not found: Empty state. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/LoginPage.tsx |  |
| TNY-682 | TINY | MIN-348 | Loading indicator | Loading indicator rendered by LoginPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/LoginPage.tsx |  |
| TNY-683 | TINY | MIN-348 | Error state | Error state rendered by LoginPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/LoginPage.tsx |  |
| TNY-684 | TINY | MIN-348 | Empty state (not found) | No empty state pattern was detected in apps/web/src/pages/LoginPage.tsx although the screen calls the API. May be handled by a shared component; confirm before treating as a gap. | UNKNOWN | UNKNOWN | apps/web/src/pages/LoginPage.tsx |  |
| MIN-349 | MINOR | FEAT-170 | Data and requests | API endpoints this screen calls (1). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/LoginPage.tsx |  |
| NANO-2355 | NANO | MIN-349 | handleSubmit -> POST /api/v1/auth/login | handleSubmit() in apps/web/src/pages/LoginPage.tsx sends POST /api/v1/auth/login. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/LoginPage.tsx | API-006 |
| MIN-350 | MINOR | FEAT-170 | Navigation | Links from this screen to 2 other screen(s). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/LoginPage.tsx |  |
| NANO-2356 | NANO | MIN-350 | Link to /signup | Navigates to /signup (SignUpPage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/LoginPage.tsx | SCR-003 |
| NANO-2730 | NANO | MIN-350 | Link to /forgot-password | Navigates to /forgot-password (ForgotPasswordPage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/LoginPage.tsx | SCR-030 |
| MIN-351 | MINOR | FEAT-170 | Field input | 2 'field input' binding(s) in apps/web/src/pages/LoginPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/LoginPage.tsx |  |
| TNY-685 | TINY | MIN-351 | onChange inline | onChange in apps/web/src/pages/LoginPage.tsx runs inline: (e) => setEmail(e.target.value); changes state setEmail. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/LoginPage.tsx (onChange) | INT-151 |
| NANO-2357 | NANO | TNY-685 | State: setEmail | Updates component state through setEmail. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/LoginPage.tsx (setEmail) |  |
| TNY-686 | TINY | MIN-351 | onChange inline | onChange in apps/web/src/pages/LoginPage.tsx runs inline: (e) => setPassword(e.target.value); changes state setPassword. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/LoginPage.tsx (onChange) | INT-152 |
| NANO-2358 | NANO | TNY-686 | State: setPassword | Updates component state through setPassword. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/LoginPage.tsx (setPassword) |  |
| MIN-352 | MINOR | FEAT-170 | Form submission | 1 'form submission' binding(s) in apps/web/src/pages/LoginPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/LoginPage.tsx |  |
| TNY-687 | TINY | MIN-352 | onSubmit handleSubmit | onSubmit in apps/web/src/pages/LoginPage.tsx runs handleSubmit; changes state setError, setSessionEnded, setLoading, setSuccess, setTimeout; calls POST /api/v1/auth/login. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/LoginPage.tsx (onSubmit) | INT-150 |
| NANO-2359 | NANO | TNY-687 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/LoginPage.tsx |  |
| NANO-2360 | NANO | TNY-687 | State: setError | Updates component state through setError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/LoginPage.tsx (setError) |  |
| NANO-2361 | NANO | TNY-687 | State: setSessionEnded | Updates component state through setSessionEnded. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/LoginPage.tsx (setSessionEnded) |  |
| NANO-2362 | NANO | TNY-687 | State: setLoading | Updates component state through setLoading. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/LoginPage.tsx (setLoading) |  |
| NANO-2363 | NANO | TNY-687 | State: setSuccess | Updates component state through setSuccess. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/LoginPage.tsx (setSuccess) |  |
| NANO-2364 | NANO | TNY-687 | State: setTimeout | Updates component state through setTimeout. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/LoginPage.tsx (setTimeout) |  |
| NANO-2365 | NANO | TNY-687 | Request POST /api/v1/auth/login | Sends POST /api/v1/auth/login through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/LoginPage.tsx | API-006 |


## web/messages (MOD-173)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /messages in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 2, MINOR 12, TINY 12, NANO 14. **Status:** IMPLEMENTED 40, UNKNOWN 1. **Verification:** PATH_LEVEL 23, UNKNOWN 16, VERIFIED 2.

### Module map (to minor features)

```mermaid
mindmap
  root((web/messages))
    FEAT_171[FEAT-171 Screen /messages]
      MIN_353[MIN-353 Screen states]
      MIN_354[MIN-354 Data and requests]
      MIN_355[MIN-355 Navigation]
      MIN_356[MIN-356 Global listeners]
      MIN_357[MIN-357 Retry after an error]
    FEAT_172[FEAT-172 Screen /messages/:id]
      MIN_358[MIN-358 Screen states]
      MIN_359[MIN-359 Data and requests]
      MIN_360[MIN-360 Navigation]
      MIN_361[MIN-361 Field input]
      MIN_362[MIN-362 Form submission]
      MIN_363[MIN-363 Global listeners]
      MIN_364[MIN-364 Retry after an error]
```

### FEAT-171 Screen /messages

MessagesPage at route /messages (signed-in only); 0 buttons, 0 forms, 0 inputs; calls 1 endpoint(s).

```mermaid
mindmap
  root((Screen /messages))
    MIN_353[MIN-353 Screen states]
      TNY_688[TNY-688 Loading indicator]
      TNY_689[TNY-689 Empty state]
      TNY_690[TNY-690 Error state]
    MIN_354[MIN-354 Data and requests]
      NANO_2366[NANO-2366 load to GET /api/v1/threads]
    MIN_355[MIN-355 Navigation]
      NANO_2367[NANO-2367 Link to /messages]
    MIN_356[MIN-356 Global listeners]
      TNY_691[TNY-691 addEventListener inline]
    MIN_357[MIN-357 Retry after an error]
      TNY_692[TNY-692 onRetry inline]
        NANO_2368[NANO-2368 Request GET /api/v1/threads]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-171 | MAJOR | MOD-173 | Screen /messages | MessagesPage at route /messages (signed-in only); 0 buttons, 0 forms, 0 inputs; calls 1 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (MessagesPage) | SCR-023, TEST-162, TEST-192 |
| MIN-353 | MINOR | FEAT-171 | Screen states | Loading, empty and error presentation found in the screen source. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/MessagesPage.tsx |  |
| TNY-688 | TINY | MIN-353 | Loading indicator | Loading indicator rendered by MessagesPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/MessagesPage.tsx |  |
| TNY-689 | TINY | MIN-353 | Empty state | Empty state rendered by MessagesPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/MessagesPage.tsx |  |
| TNY-690 | TINY | MIN-353 | Error state | Error state rendered by MessagesPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/MessagesPage.tsx |  |
| MIN-354 | MINOR | FEAT-171 | Data and requests | API endpoints this screen calls (1). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/MessagesPage.tsx |  |
| NANO-2366 | NANO | MIN-354 | load -> GET /api/v1/threads | load() in apps/web/src/pages/MessagesPage.tsx sends GET /api/v1/threads. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/MessagesPage.tsx | API-112 |
| MIN-355 | MINOR | FEAT-171 | Navigation | Links from this screen to 1 other screen(s). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/MessagesPage.tsx |  |
| NANO-2367 | NANO | MIN-355 | Link to /messages | Navigates to /messages (MessagesPage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/MessagesPage.tsx | SCR-023 |
| MIN-356 | MINOR | FEAT-171 | Global listeners | 1 'global listeners' binding(s) in apps/web/src/pages/MessagesPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/MessagesPage.tsx |  |
| TNY-691 | TINY | MIN-356 | addEventListener inline | addEventListener in apps/web/src/pages/MessagesPage.tsx runs inline: . | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/MessagesPage.tsx (addEventListener) | INT-153 |
| MIN-357 | MINOR | FEAT-171 | Retry after an error | 1 'retry after an error' binding(s) in apps/web/src/pages/MessagesPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/MessagesPage.tsx |  |
| TNY-692 | TINY | MIN-357 | onRetry inline | onRetry in apps/web/src/pages/MessagesPage.tsx runs inline: () => void load(); calls GET /api/v1/threads. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/MessagesPage.tsx (onRetry) | INT-154 |
| NANO-2368 | NANO | TNY-692 | Request GET /api/v1/threads | Sends GET /api/v1/threads through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/MessagesPage.tsx | API-112 |

### FEAT-172 Screen /messages/:id

ConversationPage at route /messages/:id (signed-in only); 1 buttons, 1 forms, 0 inputs; calls 2 endpoint(s).

```mermaid
mindmap
  root((Screen /messages/:id))
    MIN_358[MIN-358 Screen states]
      TNY_693[TNY-693 Loading indicator]
      TNY_694[TNY-694 Error state]
      TNY_695[TNY-695 Empty state not found - UNKNOWN]
    MIN_359[MIN-359 Data and requests]
      NANO_2369[NANO-2369 load to GET /api/v1/threads/:id]
      NANO_2370[NANO-2370 send to POST /api/v1/threads/:id/messages]
    MIN_360[MIN-360 Navigation]
      NANO_2371[NANO-2371 Link to /messages]
    MIN_361[MIN-361 Field input]
      TNY_696[TNY-696 onChange inline]
        NANO_2372[NANO-2372 State: setDraft]
    MIN_362[MIN-362 Form submission]
      TNY_697[TNY-697 onSubmit send]
        NANO_2373[NANO-2373 Stops the native form submit]
        NANO_2374[NANO-2374 State: setSending]
        NANO_2375[NANO-2375 State: setSendError]
        NANO_2376[NANO-2376 State: setDraft]
        NANO_2377[NANO-2377 Request GET /api/v1/threads/:id]
        NANO_2378[NANO-2378 Request POST /api/v1/threads/:id/messages]
    MIN_363[MIN-363 Global listeners]
      TNY_698[TNY-698 addEventListener inline]
    MIN_364[MIN-364 Retry after an error]
      TNY_699[TNY-699 onRetry inline]
        NANO_2379[NANO-2379 Request GET /api/v1/threads/:id]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-172 | MAJOR | MOD-173 | Screen /messages/:id | ConversationPage at route /messages/:id (signed-in only); 1 buttons, 1 forms, 0 inputs; calls 2 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (ConversationPage) | SCR-024, TEST-192 |
| MIN-358 | MINOR | FEAT-172 | Screen states | Loading, empty and error presentation found in the screen source; not found: Empty state. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ConversationPage.tsx |  |
| TNY-693 | TINY | MIN-358 | Loading indicator | Loading indicator rendered by ConversationPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ConversationPage.tsx |  |
| TNY-694 | TINY | MIN-358 | Error state | Error state rendered by ConversationPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ConversationPage.tsx |  |
| TNY-695 | TINY | MIN-358 | Empty state (not found) | No empty state pattern was detected in apps/web/src/pages/ConversationPage.tsx although the screen calls the API. May be handled by a shared component; confirm before treating as a gap. | UNKNOWN | UNKNOWN | apps/web/src/pages/ConversationPage.tsx |  |
| MIN-359 | MINOR | FEAT-172 | Data and requests | API endpoints this screen calls (2). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ConversationPage.tsx |  |
| NANO-2369 | NANO | MIN-359 | load -> GET /api/v1/threads/:id | load() in apps/web/src/pages/ConversationPage.tsx sends GET /api/v1/threads/:id. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ConversationPage.tsx | API-114 |
| NANO-2370 | NANO | MIN-359 | send -> POST /api/v1/threads/:id/messages | send() in apps/web/src/pages/ConversationPage.tsx sends POST /api/v1/threads/:id/messages. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ConversationPage.tsx | API-115 |
| MIN-360 | MINOR | FEAT-172 | Navigation | Links from this screen to 1 other screen(s). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ConversationPage.tsx |  |
| NANO-2371 | NANO | MIN-360 | Link to /messages | Navigates to /messages (MessagesPage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ConversationPage.tsx | SCR-023 |
| MIN-361 | MINOR | FEAT-172 | Field input | 1 'field input' binding(s) in apps/web/src/pages/ConversationPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ConversationPage.tsx |  |
| TNY-696 | TINY | MIN-361 | onChange inline | onChange in apps/web/src/pages/ConversationPage.tsx runs inline: (e) => setDraft(e.target.value); changes state setDraft. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ConversationPage.tsx (onChange) | INT-067 |
| NANO-2372 | NANO | TNY-696 | State: setDraft | Updates component state through setDraft. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ConversationPage.tsx (setDraft) |  |
| MIN-362 | MINOR | FEAT-172 | Form submission | 1 'form submission' binding(s) in apps/web/src/pages/ConversationPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ConversationPage.tsx |  |
| TNY-697 | TINY | MIN-362 | onSubmit send | onSubmit in apps/web/src/pages/ConversationPage.tsx runs send; changes state setSending, setSendError, setDraft; calls GET /api/v1/threads/:id, POST /api/v1/threads/:id/messages. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ConversationPage.tsx (onSubmit) | INT-066 |
| NANO-2373 | NANO | TNY-697 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ConversationPage.tsx |  |
| NANO-2374 | NANO | TNY-697 | State: setSending | Updates component state through setSending. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ConversationPage.tsx (setSending) |  |
| NANO-2375 | NANO | TNY-697 | State: setSendError | Updates component state through setSendError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ConversationPage.tsx (setSendError) |  |
| NANO-2376 | NANO | TNY-697 | State: setDraft | Updates component state through setDraft. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ConversationPage.tsx (setDraft) |  |
| NANO-2377 | NANO | TNY-697 | Request GET /api/v1/threads/:id | Sends GET /api/v1/threads/:id through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ConversationPage.tsx | API-114 |
| NANO-2378 | NANO | TNY-697 | Request POST /api/v1/threads/:id/messages | Sends POST /api/v1/threads/:id/messages through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ConversationPage.tsx | API-115 |
| MIN-363 | MINOR | FEAT-172 | Global listeners | 1 'global listeners' binding(s) in apps/web/src/pages/ConversationPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ConversationPage.tsx |  |
| TNY-698 | TINY | MIN-363 | addEventListener inline | addEventListener in apps/web/src/pages/ConversationPage.tsx runs inline: . | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ConversationPage.tsx (addEventListener) | INT-064 |
| MIN-364 | MINOR | FEAT-172 | Retry after an error | 1 'retry after an error' binding(s) in apps/web/src/pages/ConversationPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ConversationPage.tsx |  |
| TNY-699 | TINY | MIN-364 | onRetry inline | onRetry in apps/web/src/pages/ConversationPage.tsx runs inline: () => void load(); calls GET /api/v1/threads/:id. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ConversationPage.tsx (onRetry) | INT-065 |
| NANO-2379 | NANO | TNY-699 | Request GET /api/v1/threads/:id | Sends GET /api/v1/threads/:id through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ConversationPage.tsx | API-114 |


## web/network (MOD-174)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /network in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 6, TINY 13, NANO 19. **Status:** IMPLEMENTED 39, UNKNOWN 1. **Verification:** PATH_LEVEL 18, UNKNOWN 21, VERIFIED 1.

### Module map (to minor features)

```mermaid
mindmap
  root((web/network))
    FEAT_173[FEAT-173 Screen /network]
      MIN_365[MIN-365 Screen states]
      MIN_366[MIN-366 Data and requests]
      MIN_367[MIN-367 Buttons and links]
      MIN_368[MIN-368 Field input]
      MIN_369[MIN-369 Form submission]
      MIN_370[MIN-370 Retry after an error]
```

### FEAT-173 Screen /network

NetworkPage at route /network (signed-in only); 6 buttons, 2 forms, 2 inputs; calls 4 endpoint(s).

```mermaid
mindmap
  root((Screen /network))
    MIN_365[MIN-365 Screen states]
      TNY_700[TNY-700 Loading indicator]
      TNY_701[TNY-701 Error state]
      TNY_702[TNY-702 Empty state not found - UNKNOWN]
    MIN_366[MIN-366 Data and requests]
      NANO_2380[NANO-2380 load to GET /api/v1/connections]
      NANO_2381[NANO-2381 act to POST /api/v1/connections/:id/respond]
      NANO_2382[NANO-2382 requestConnection to POST /api/v1/connections/request]
      NANO_2383[NANO-2383 search to GET /api/v1/search]
    MIN_367[MIN-367 Buttons and links]
      TNY_703[TNY-703 onClick inline]
        NANO_2384[NANO-2384 Request POST /api/v1/connections/request]
      TNY_704[TNY-704 onClick inline]
        NANO_2385[NANO-2385 Request POST /api/v1/connections/:id/respond]
      TNY_705[TNY-705 onClick inline]
        NANO_2386[NANO-2386 Request POST /api/v1/connections/:id/respond]
      TNY_706[TNY-706 onClick inline]
        NANO_2387[NANO-2387 Request POST /api/v1/connections/:id/respond]
    MIN_368[MIN-368 Field input]
      TNY_707[TNY-707 onChange inline]
        NANO_2388[NANO-2388 State: setQuery]
      TNY_708[TNY-708 onChange inline]
        NANO_2389[NANO-2389 State: setRecipientId]
      TNY_709[TNY-709 onChange inline]
        NANO_2390[NANO-2390 State: setNote]
    MIN_369[MIN-369 Form submission]
      TNY_710[TNY-710 onSubmit search]
        NANO_2391[NANO-2391 Stops the native form submit]
        NANO_2392[NANO-2392 State: setSearching]
        NANO_2393[NANO-2393 State: setActionError]
        NANO_2394[NANO-2394 State: setResults]
        NANO_2395[NANO-2395 Request GET /api/v1/search]
      TNY_711[TNY-711 onSubmit send]
        NANO_2396[NANO-2396 Stops the native form submit]
        NANO_2397[NANO-2397 Request POST /api/v1/connections/request]
    MIN_370[MIN-370 Retry after an error]
      TNY_712[TNY-712 onRetry inline]
        NANO_2398[NANO-2398 Request GET /api/v1/connections]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-173 | MAJOR | MOD-174 | Screen /network | NetworkPage at route /network (signed-in only); 6 buttons, 2 forms, 2 inputs; calls 4 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (NetworkPage) | SCR-018, TEST-162, TEST-196 |
| MIN-365 | MINOR | FEAT-173 | Screen states | Loading, empty and error presentation found in the screen source; not found: Empty state. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NetworkPage.tsx |  |
| TNY-700 | TINY | MIN-365 | Loading indicator | Loading indicator rendered by NetworkPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NetworkPage.tsx |  |
| TNY-701 | TINY | MIN-365 | Error state | Error state rendered by NetworkPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NetworkPage.tsx |  |
| TNY-702 | TINY | MIN-365 | Empty state (not found) | No empty state pattern was detected in apps/web/src/pages/NetworkPage.tsx although the screen calls the API. May be handled by a shared component; confirm before treating as a gap. | UNKNOWN | UNKNOWN | apps/web/src/pages/NetworkPage.tsx |  |
| MIN-366 | MINOR | FEAT-173 | Data and requests | API endpoints this screen calls (4). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NetworkPage.tsx |  |
| NANO-2380 | NANO | MIN-366 | load -> GET /api/v1/connections | load() in apps/web/src/pages/NetworkPage.tsx sends GET /api/v1/connections. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/NetworkPage.tsx | API-135 |
| NANO-2381 | NANO | MIN-366 | act -> POST /api/v1/connections/:id/respond | act() in apps/web/src/pages/NetworkPage.tsx sends POST /api/v1/connections/:id/respond. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/NetworkPage.tsx | API-137 |
| NANO-2382 | NANO | MIN-366 | requestConnection -> POST /api/v1/connections/request | requestConnection() in apps/web/src/pages/NetworkPage.tsx sends POST /api/v1/connections/request. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/NetworkPage.tsx | API-134 |
| NANO-2383 | NANO | MIN-366 | search -> GET /api/v1/search | search() in apps/web/src/pages/NetworkPage.tsx sends GET /api/v1/search. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/NetworkPage.tsx | API-237 |
| MIN-367 | MINOR | FEAT-173 | Buttons and links | 4 'buttons and links' binding(s) in apps/web/src/pages/NetworkPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NetworkPage.tsx |  |
| TNY-703 | TINY | MIN-367 | onClick inline | onClick in apps/web/src/pages/NetworkPage.tsx runs inline: () => void requestConnection(hit.id); calls POST /api/v1/connections/request. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NetworkPage.tsx (onClick) | INT-158 |
| NANO-2384 | NANO | TNY-703 | Request POST /api/v1/connections/request | Sends POST /api/v1/connections/request through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/NetworkPage.tsx | API-134 |
| TNY-704 | TINY | MIN-367 | onClick inline | onClick in apps/web/src/pages/NetworkPage.tsx runs inline: () => void act( connection.id, 'respond', { action; calls POST /api/v1/connections/:id/respond. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NetworkPage.tsx (onClick) | INT-162 |
| NANO-2385 | NANO | TNY-704 | Request POST /api/v1/connections/:id/respond | Sends POST /api/v1/connections/:id/respond through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/NetworkPage.tsx | API-137 |
| TNY-705 | TINY | MIN-367 | onClick inline | onClick in apps/web/src/pages/NetworkPage.tsx runs inline: () => void act( connection.id, 'respond', { action; calls POST /api/v1/connections/:id/respond. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NetworkPage.tsx (onClick) | INT-163 |
| NANO-2386 | NANO | TNY-705 | Request POST /api/v1/connections/:id/respond | Sends POST /api/v1/connections/:id/respond through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/NetworkPage.tsx | API-137 |
| TNY-706 | TINY | MIN-367 | onClick inline | onClick in apps/web/src/pages/NetworkPage.tsx runs inline: () => void act(connection.id, 'withdraw', undefine; calls POST /api/v1/connections/:id/respond. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NetworkPage.tsx (onClick) | INT-164 |
| NANO-2387 | NANO | TNY-706 | Request POST /api/v1/connections/:id/respond | Sends POST /api/v1/connections/:id/respond through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/NetworkPage.tsx | API-137 |
| MIN-368 | MINOR | FEAT-173 | Field input | 3 'field input' binding(s) in apps/web/src/pages/NetworkPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NetworkPage.tsx |  |
| TNY-707 | TINY | MIN-368 | onChange inline | onChange in apps/web/src/pages/NetworkPage.tsx runs inline: (e) => setQuery(e.target.value); changes state setQuery. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NetworkPage.tsx (onChange) | INT-157 |
| NANO-2388 | NANO | TNY-707 | State: setQuery | Updates component state through setQuery. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/NetworkPage.tsx (setQuery) |  |
| TNY-708 | TINY | MIN-368 | onChange inline | onChange in apps/web/src/pages/NetworkPage.tsx runs inline: (e) => setRecipientId(e.target.value); changes state setRecipientId. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NetworkPage.tsx (onChange) | INT-160 |
| NANO-2389 | NANO | TNY-708 | State: setRecipientId | Updates component state through setRecipientId. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/NetworkPage.tsx (setRecipientId) |  |
| TNY-709 | TINY | MIN-368 | onChange inline | onChange in apps/web/src/pages/NetworkPage.tsx runs inline: (e) => setNote(e.target.value); changes state setNote. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NetworkPage.tsx (onChange) | INT-161 |
| NANO-2390 | NANO | TNY-709 | State: setNote | Updates component state through setNote. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/NetworkPage.tsx (setNote) |  |
| MIN-369 | MINOR | FEAT-173 | Form submission | 2 'form submission' binding(s) in apps/web/src/pages/NetworkPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NetworkPage.tsx |  |
| TNY-710 | TINY | MIN-369 | onSubmit search | onSubmit in apps/web/src/pages/NetworkPage.tsx runs search; changes state setSearching, setActionError, setResults; calls GET /api/v1/search. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NetworkPage.tsx (onSubmit) | INT-156 |
| NANO-2391 | NANO | TNY-710 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/NetworkPage.tsx |  |
| NANO-2392 | NANO | TNY-710 | State: setSearching | Updates component state through setSearching. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/NetworkPage.tsx (setSearching) |  |
| NANO-2393 | NANO | TNY-710 | State: setActionError | Updates component state through setActionError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/NetworkPage.tsx (setActionError) |  |
| NANO-2394 | NANO | TNY-710 | State: setResults | Updates component state through setResults. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/NetworkPage.tsx (setResults) |  |
| NANO-2395 | NANO | TNY-710 | Request GET /api/v1/search | Sends GET /api/v1/search through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/NetworkPage.tsx | API-237 |
| TNY-711 | TINY | MIN-369 | onSubmit send | onSubmit in apps/web/src/pages/NetworkPage.tsx runs send; calls POST /api/v1/connections/request. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NetworkPage.tsx (onSubmit) | INT-159 |
| NANO-2396 | NANO | TNY-711 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/NetworkPage.tsx |  |
| NANO-2397 | NANO | TNY-711 | Request POST /api/v1/connections/request | Sends POST /api/v1/connections/request through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/NetworkPage.tsx | API-134 |
| MIN-370 | MINOR | FEAT-173 | Retry after an error | 1 'retry after an error' binding(s) in apps/web/src/pages/NetworkPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NetworkPage.tsx |  |
| TNY-712 | TINY | MIN-370 | onRetry inline | onRetry in apps/web/src/pages/NetworkPage.tsx runs inline: () => void load(); calls GET /api/v1/connections. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NetworkPage.tsx (onRetry) | INT-155 |
| NANO-2398 | NANO | TNY-712 | Request GET /api/v1/connections | Sends GET /api/v1/connections through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/NetworkPage.tsx | API-135 |


## web/notifications (MOD-175)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /notifications in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 4, TINY 6, NANO 3. **Status:** IMPLEMENTED 15. **Verification:** PATH_LEVEL 10, UNKNOWN 4, VERIFIED 1.

### Module map (to minor features)

```mermaid
mindmap
  root((web/notifications))
    FEAT_174[FEAT-174 Screen /notifications]
      MIN_371[MIN-371 Screen states]
      MIN_372[MIN-372 Data and requests]
      MIN_373[MIN-373 Buttons and links]
      MIN_374[MIN-374 Retry after an error]
```

### FEAT-174 Screen /notifications

NotificationsPage at route /notifications (signed-in only); 1 buttons, 0 forms, 0 inputs; calls 2 endpoint(s).

```mermaid
mindmap
  root((Screen /notifications))
    MIN_371[MIN-371 Screen states]
      TNY_713[TNY-713 Loading indicator]
      TNY_714[TNY-714 Empty state]
      TNY_715[TNY-715 Error state]
    MIN_372[MIN-372 Data and requests]
      NANO_2399[NANO-2399 load to GET /api/v1/notifications]
      NANO_2400[NANO-2400 markRead to POST /api/v1/notifications/mark-read]
    MIN_373[MIN-373 Buttons and links]
      TNY_716[TNY-716 onClick inline]
      TNY_717[TNY-717 onClick inline]
    MIN_374[MIN-374 Retry after an error]
      TNY_718[TNY-718 onRetry inline]
        NANO_2401[NANO-2401 Request GET /api/v1/notifications]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-174 | MAJOR | MOD-175 | Screen /notifications | NotificationsPage at route /notifications (signed-in only); 1 buttons, 0 forms, 0 inputs; calls 2 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (NotificationsPage) | SCR-022, TEST-162, TEST-197, TEST-269, TEST-275 |
| MIN-371 | MINOR | FEAT-174 | Screen states | Loading, empty and error presentation found in the screen source. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NotificationsPage.tsx |  |
| TNY-713 | TINY | MIN-371 | Loading indicator | Loading indicator rendered by NotificationsPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NotificationsPage.tsx |  |
| TNY-714 | TINY | MIN-371 | Empty state | Empty state rendered by NotificationsPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NotificationsPage.tsx |  |
| TNY-715 | TINY | MIN-371 | Error state | Error state rendered by NotificationsPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NotificationsPage.tsx |  |
| MIN-372 | MINOR | FEAT-174 | Data and requests | API endpoints this screen calls (2). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NotificationsPage.tsx |  |
| NANO-2399 | NANO | MIN-372 | load -> GET /api/v1/notifications | load() in apps/web/src/pages/NotificationsPage.tsx sends GET /api/v1/notifications. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/NotificationsPage.tsx | API-117 |
| NANO-2400 | NANO | MIN-372 | markRead -> POST /api/v1/notifications/mark-read | markRead() in apps/web/src/pages/NotificationsPage.tsx sends POST /api/v1/notifications/mark-read. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/NotificationsPage.tsx | API-119 |
| MIN-373 | MINOR | FEAT-174 | Buttons and links | 2 'buttons and links' binding(s) in apps/web/src/pages/NotificationsPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NotificationsPage.tsx |  |
| TNY-716 | TINY | MIN-373 | onClick inline | onClick in apps/web/src/pages/NotificationsPage.tsx runs inline: () => void markAll(). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NotificationsPage.tsx (onClick) | INT-165 |
| TNY-717 | TINY | MIN-373 | onClick inline | onClick in apps/web/src/pages/NotificationsPage.tsx runs inline: () => open(n). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NotificationsPage.tsx (onClick) | INT-167 |
| MIN-374 | MINOR | FEAT-174 | Retry after an error | 1 'retry after an error' binding(s) in apps/web/src/pages/NotificationsPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NotificationsPage.tsx |  |
| TNY-718 | TINY | MIN-374 | onRetry inline | onRetry in apps/web/src/pages/NotificationsPage.tsx runs inline: () => void load(); calls GET /api/v1/notifications. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/NotificationsPage.tsx (onRetry) | INT-166 |
| NANO-2401 | NANO | TNY-718 | Request GET /api/v1/notifications | Sends GET /api/v1/notifications through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/NotificationsPage.tsx | API-117 |


## web/portfolio (MOD-176)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /portfolio in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 4, TINY 10, NANO 9. **Status:** IMPLEMENTED 24, UNKNOWN 1. **Verification:** PATH_LEVEL 13, UNKNOWN 11, VERIFIED 1.

### Module map (to minor features)

```mermaid
mindmap
  root((web/portfolio))
    FEAT_175[FEAT-175 Screen /portfolio]
      MIN_375[MIN-375 Screen states]
      MIN_376[MIN-376 Data and requests]
      MIN_377[MIN-377 Field input]
      MIN_378[MIN-378 Form submission]
```

### FEAT-175 Screen /portfolio

PortfolioPage at route /portfolio (signed-in only); 1 buttons, 1 forms, 4 inputs; calls 2 endpoint(s).

```mermaid
mindmap
  root((Screen /portfolio))
    MIN_375[MIN-375 Screen states]
      TNY_719[TNY-719 Loading indicator]
      TNY_720[TNY-720 Error state]
      TNY_721[TNY-721 Empty state not found - UNKNOWN]
    MIN_376[MIN-376 Data and requests]
      NANO_2402[NANO-2402 PortfolioPage to GET /api/v1/portfolio/projects]
      NANO_2403[NANO-2403 create to POST /api/v1/portfolio/projects]
    MIN_377[MIN-377 Field input]
      TNY_722[TNY-722 onChange inline]
      TNY_723[TNY-723 onChange inline]
      TNY_724[TNY-724 onChange inline]
      TNY_725[TNY-725 onChange inline]
      TNY_726[TNY-726 onChange inline]
      TNY_727[TNY-727 onChange inline]
    MIN_378[MIN-378 Form submission]
      TNY_728[TNY-728 onSubmit create]
        NANO_2404[NANO-2404 Stops the native form submit]
        NANO_2405[NANO-2405 State: setError]
        NANO_2406[NANO-2406 State: setCreated]
        NANO_2407[NANO-2407 State: setBusy]
        NANO_2408[NANO-2408 State: setProjects]
        NANO_2409[NANO-2409 State: setForm]
        NANO_2410[NANO-2410 Request POST /api/v1/portfolio/projects]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-175 | MAJOR | MOD-176 | Screen /portfolio | PortfolioPage at route /portfolio (signed-in only); 1 buttons, 1 forms, 4 inputs; calls 2 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (PortfolioPage) | SCR-016, TEST-162, TEST-200, TEST-275 |
| MIN-375 | MINOR | FEAT-175 | Screen states | Loading, empty and error presentation found in the screen source; not found: Empty state. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/PortfolioPage.tsx |  |
| TNY-719 | TINY | MIN-375 | Loading indicator | Loading indicator rendered by PortfolioPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/PortfolioPage.tsx |  |
| TNY-720 | TINY | MIN-375 | Error state | Error state rendered by PortfolioPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/PortfolioPage.tsx |  |
| TNY-721 | TINY | MIN-375 | Empty state (not found) | No empty state pattern was detected in apps/web/src/pages/PortfolioPage.tsx although the screen calls the API. May be handled by a shared component; confirm before treating as a gap. | UNKNOWN | UNKNOWN | apps/web/src/pages/PortfolioPage.tsx |  |
| MIN-376 | MINOR | FEAT-175 | Data and requests | API endpoints this screen calls (2). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/PortfolioPage.tsx |  |
| NANO-2402 | NANO | MIN-376 | PortfolioPage -> GET /api/v1/portfolio/projects | PortfolioPage() in apps/web/src/pages/PortfolioPage.tsx sends GET /api/v1/portfolio/projects. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/PortfolioPage.tsx | API-202 |
| NANO-2403 | NANO | MIN-376 | create -> POST /api/v1/portfolio/projects | create() in apps/web/src/pages/PortfolioPage.tsx sends POST /api/v1/portfolio/projects. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/PortfolioPage.tsx | API-201 |
| MIN-377 | MINOR | FEAT-175 | Field input | 6 'field input' binding(s) in apps/web/src/pages/PortfolioPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/PortfolioPage.tsx |  |
| TNY-722 | TINY | MIN-377 | onChange inline | onChange in apps/web/src/pages/PortfolioPage.tsx runs inline: (e) => set('title', e.target.value). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/PortfolioPage.tsx (onChange) | INT-169 |
| TNY-723 | TINY | MIN-377 | onChange inline | onChange in apps/web/src/pages/PortfolioPage.tsx runs inline: (e) => set('description', e.target.value). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/PortfolioPage.tsx (onChange) | INT-170 |
| TNY-724 | TINY | MIN-377 | onChange inline | onChange in apps/web/src/pages/PortfolioPage.tsx runs inline: (e) => set('projectUrl', e.target.value). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/PortfolioPage.tsx (onChange) | INT-171 |
| TNY-725 | TINY | MIN-377 | onChange inline | onChange in apps/web/src/pages/PortfolioPage.tsx runs inline: (e) => set('repoUrl', e.target.value). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/PortfolioPage.tsx (onChange) | INT-172 |
| TNY-726 | TINY | MIN-377 | onChange inline | onChange in apps/web/src/pages/PortfolioPage.tsx runs inline: (e) => set('visibility', e.target.value as Visibil. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/PortfolioPage.tsx (onChange) | INT-173 |
| TNY-727 | TINY | MIN-377 | onChange inline | onChange in apps/web/src/pages/PortfolioPage.tsx runs inline: (e) => set('featured', e.target.checked). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/PortfolioPage.tsx (onChange) | INT-174 |
| MIN-378 | MINOR | FEAT-175 | Form submission | 1 'form submission' binding(s) in apps/web/src/pages/PortfolioPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/PortfolioPage.tsx |  |
| TNY-728 | TINY | MIN-378 | onSubmit create | onSubmit in apps/web/src/pages/PortfolioPage.tsx runs create; changes state setError, setCreated, setBusy, setProjects, setForm; calls POST /api/v1/portfolio/projects. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/PortfolioPage.tsx (onSubmit) | INT-168 |
| NANO-2404 | NANO | TNY-728 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/PortfolioPage.tsx |  |
| NANO-2405 | NANO | TNY-728 | State: setError | Updates component state through setError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/PortfolioPage.tsx (setError) |  |
| NANO-2406 | NANO | TNY-728 | State: setCreated | Updates component state through setCreated. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/PortfolioPage.tsx (setCreated) |  |
| NANO-2407 | NANO | TNY-728 | State: setBusy | Updates component state through setBusy. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/PortfolioPage.tsx (setBusy) |  |
| NANO-2408 | NANO | TNY-728 | State: setProjects | Updates component state through setProjects. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/PortfolioPage.tsx (setProjects) |  |
| NANO-2409 | NANO | TNY-728 | State: setForm | Updates component state through setForm. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/PortfolioPage.tsx (setForm) |  |
| NANO-2410 | NANO | TNY-728 | Request POST /api/v1/portfolio/projects | Sends POST /api/v1/portfolio/projects through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/PortfolioPage.tsx | API-201 |


## web/privacy (MOD-177)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /privacy in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 1. **Status:** IMPLEMENTED 2. **Verification:** UNKNOWN 1, VERIFIED 1.

**Known gaps:** FEAT-176 no API call found in this screen file.

### Module map (to minor features)

```mermaid
mindmap
  root((web/privacy))
    FEAT_176[FEAT-176 Screen /privacy]
```

### FEAT-176 Screen /privacy

PrivacyPage at route /privacy (public); 0 buttons, 0 forms, 0 inputs; calls 0 endpoint(s).

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-176 | MAJOR | MOD-177 | Screen /privacy | PrivacyPage at route /privacy (public); 0 buttons, 0 forms, 0 inputs; calls 0 endpoint(s). Gaps: no API call found in this screen file | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (PrivacyPage) | SCR-005, TEST-162, TEST-184, TEST-199, TEST-201, TEST-220 |


## web/profile (MOD-178)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /profile in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 7, TINY 16, NANO 35. **Status:** IMPLEMENTED 59, UNKNOWN 1. **Verification:** PATH_LEVEL 22, UNKNOWN 37, VERIFIED 1.

### Module map (to minor features)

```mermaid
mindmap
  root((web/profile))
    FEAT_177[FEAT-177 Screen /profile]
      MIN_379[MIN-379 Screen states]
      MIN_380[MIN-380 Data and requests]
      MIN_381[MIN-381 Navigation]
      MIN_382[MIN-382 Buttons and links]
      MIN_383[MIN-383 Dialog close]
      MIN_384[MIN-384 Field input]
      MIN_385[MIN-385 Form submission]
```

### FEAT-177 Screen /profile

ProfilePage at route /profile (signed-in only); 5 buttons, 1 forms, 5 inputs; calls 3 endpoint(s).

```mermaid
mindmap
  root((Screen /profile))
    MIN_379[MIN-379 Screen states]
      TNY_729[TNY-729 Loading indicator]
      TNY_730[TNY-730 Error state]
      TNY_731[TNY-731 Empty state not found - UNKNOWN]
    MIN_380[MIN-380 Data and requests]
      NANO_2411[NANO-2411 save to PATCH /api/v1/profile/me]
      NANO_2412[NANO-2412 deleteAccount to POST /api/v1/settings/erasure/execute]
      NANO_2413[NANO-2413 exportData to POST /api/v1/settings/export]
    MIN_381[MIN-381 Navigation]
      NANO_2414[NANO-2414 Link to /]
    MIN_382[MIN-382 Buttons and links]
      TNY_732[TNY-732 onClick inline]
        NANO_2415[NANO-2415 Request POST /api/v1/settings/export]
      TNY_733[TNY-733 onClick inline]
        NANO_2416[NANO-2416 State: setDeleteOpen]
      TNY_734[TNY-734 onClick closeDelete]
        NANO_2417[NANO-2417 State: setDeleteOpen]
        NANO_2418[NANO-2418 State: setDeletePassword]
        NANO_2419[NANO-2419 State: setDeleteConfirm]
        NANO_2420[NANO-2420 State: setDeleteError]
        NANO_2421[NANO-2421 State: setDeletePasswordError]
      TNY_735[TNY-735 onClick inline]
        NANO_2422[NANO-2422 Request POST /api/v1/settings/erasure/execute]
    MIN_383[MIN-383 Dialog close]
      TNY_736[TNY-736 onClose closeDelete]
        NANO_2423[NANO-2423 State: setDeleteOpen]
        NANO_2424[NANO-2424 State: setDeletePassword]
        NANO_2425[NANO-2425 State: setDeleteConfirm]
        NANO_2426[NANO-2426 State: setDeleteError]
        NANO_2427[NANO-2427 State: setDeletePasswordError]
    MIN_384[MIN-384 Field input]
      TNY_737[TNY-737 onChange inline]
        NANO_2428[NANO-2428 State: setFullName]
        NANO_2429[NANO-2429 State: setSaved]
      TNY_738[TNY-738 onChange inline]
        NANO_2430[NANO-2430 State: setHeadline]
        NANO_2431[NANO-2431 State: setSaved]
      TNY_739[TNY-739 onChange inline]
        NANO_2432[NANO-2432 State: setLocation]
        NANO_2433[NANO-2433 State: setSaved]
      TNY_740[TNY-740 onChange inline]
        NANO_2434[NANO-2434 State: setBio]
        NANO_2435[NANO-2435 State: setSaved]
      TNY_741[TNY-741 onChange inline]
        NANO_2436[NANO-2436 State: setPrivacy]
        NANO_2437[NANO-2437 State: setSaved]
      TNY_742[TNY-742 onChange inline]
        NANO_2438[NANO-2438 State: setDeleteConfirm]
      TNY_743[TNY-743 onChange inline]
        NANO_2439[NANO-2439 State: setDeletePassword]
        NANO_2440[NANO-2440 State: setDeletePasswordError]
    MIN_385[MIN-385 Form submission]
      TNY_744[TNY-744 onSubmit save]
        NANO_2441[NANO-2441 Stops the native form submit]
        NANO_2442[NANO-2442 State: setError]
        NANO_2443[NANO-2443 State: setSaved]
        NANO_2444[NANO-2444 State: setBusy]
        NANO_2445[NANO-2445 Request PATCH /api/v1/profile/me]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-177 | MAJOR | MOD-178 | Screen /profile | ProfilePage at route /profile (signed-in only); 5 buttons, 1 forms, 5 inputs; calls 3 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (ProfilePage) | SCR-014, TEST-162, TEST-163, TEST-164, TEST-179, TEST-210 ... |
| MIN-379 | MINOR | FEAT-177 | Screen states | Loading, empty and error presentation found in the screen source; not found: Empty state. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ProfilePage.tsx |  |
| TNY-729 | TINY | MIN-379 | Loading indicator | Loading indicator rendered by ProfilePage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ProfilePage.tsx |  |
| TNY-730 | TINY | MIN-379 | Error state | Error state rendered by ProfilePage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ProfilePage.tsx |  |
| TNY-731 | TINY | MIN-379 | Empty state (not found) | No empty state pattern was detected in apps/web/src/pages/ProfilePage.tsx although the screen calls the API. May be handled by a shared component; confirm before treating as a gap. | UNKNOWN | UNKNOWN | apps/web/src/pages/ProfilePage.tsx |  |
| MIN-380 | MINOR | FEAT-177 | Data and requests | API endpoints this screen calls (3). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ProfilePage.tsx |  |
| NANO-2411 | NANO | MIN-380 | save -> PATCH /api/v1/profile/me | save() in apps/web/src/pages/ProfilePage.tsx sends PATCH /api/v1/profile/me. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx | API-012 |
| NANO-2412 | NANO | MIN-380 | deleteAccount -> POST /api/v1/settings/erasure/execute | deleteAccount() in apps/web/src/pages/ProfilePage.tsx sends POST /api/v1/settings/erasure/execute. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx | API-219 |
| NANO-2413 | NANO | MIN-380 | exportData -> POST /api/v1/settings/export | exportData() in apps/web/src/pages/ProfilePage.tsx sends POST /api/v1/settings/export. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx | API-214 |
| MIN-381 | MINOR | FEAT-177 | Navigation | Links from this screen to 1 other screen(s). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ProfilePage.tsx |  |
| NANO-2414 | NANO | MIN-381 | Link to / | Navigates to / (LandingPage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx | SCR-001 |
| MIN-382 | MINOR | FEAT-177 | Buttons and links | 4 'buttons and links' binding(s) in apps/web/src/pages/ProfilePage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ProfilePage.tsx |  |
| TNY-732 | TINY | MIN-382 | onClick inline | onClick in apps/web/src/pages/ProfilePage.tsx runs inline: () => void exportData(); calls POST /api/v1/settings/export. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ProfilePage.tsx (onClick) | INT-181 |
| NANO-2415 | NANO | TNY-732 | Request POST /api/v1/settings/export | Sends POST /api/v1/settings/export through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx | API-214 |
| TNY-733 | TINY | MIN-382 | onClick inline | onClick in apps/web/src/pages/ProfilePage.tsx runs inline: () => setDeleteOpen(true); changes state setDeleteOpen. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ProfilePage.tsx (onClick) | INT-182 |
| NANO-2416 | NANO | TNY-733 | State: setDeleteOpen | Updates component state through setDeleteOpen. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx (setDeleteOpen) |  |
| TNY-734 | TINY | MIN-382 | onClick closeDelete | onClick in apps/web/src/pages/ProfilePage.tsx runs closeDelete; changes state setDeleteOpen, setDeletePassword, setDeleteConfirm, setDeleteError, setDeletePasswordError. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ProfilePage.tsx (onClick) | INT-186 |
| NANO-2417 | NANO | TNY-734 | State: setDeleteOpen | Updates component state through setDeleteOpen. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx (setDeleteOpen) |  |
| NANO-2418 | NANO | TNY-734 | State: setDeletePassword | Updates component state through setDeletePassword. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx (setDeletePassword) |  |
| NANO-2419 | NANO | TNY-734 | State: setDeleteConfirm | Updates component state through setDeleteConfirm. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx (setDeleteConfirm) |  |
| NANO-2420 | NANO | TNY-734 | State: setDeleteError | Updates component state through setDeleteError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx (setDeleteError) |  |
| NANO-2421 | NANO | TNY-734 | State: setDeletePasswordError | Updates component state through setDeletePasswordError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx (setDeletePasswordError) |  |
| TNY-735 | TINY | MIN-382 | onClick inline | onClick in apps/web/src/pages/ProfilePage.tsx runs inline: () => void deleteAccount(); calls POST /api/v1/settings/erasure/execute. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ProfilePage.tsx (onClick) | INT-187 |
| NANO-2422 | NANO | TNY-735 | Request POST /api/v1/settings/erasure/execute | Sends POST /api/v1/settings/erasure/execute through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx | API-219 |
| MIN-383 | MINOR | FEAT-177 | Dialog close | 1 'dialog close' binding(s) in apps/web/src/pages/ProfilePage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ProfilePage.tsx |  |
| TNY-736 | TINY | MIN-383 | onClose closeDelete | onClose in apps/web/src/pages/ProfilePage.tsx runs closeDelete; changes state setDeleteOpen, setDeletePassword, setDeleteConfirm, setDeleteError, setDeletePasswordError. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ProfilePage.tsx (onClose) | INT-183 |
| NANO-2423 | NANO | TNY-736 | State: setDeleteOpen | Updates component state through setDeleteOpen. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx (setDeleteOpen) |  |
| NANO-2424 | NANO | TNY-736 | State: setDeletePassword | Updates component state through setDeletePassword. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx (setDeletePassword) |  |
| NANO-2425 | NANO | TNY-736 | State: setDeleteConfirm | Updates component state through setDeleteConfirm. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx (setDeleteConfirm) |  |
| NANO-2426 | NANO | TNY-736 | State: setDeleteError | Updates component state through setDeleteError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx (setDeleteError) |  |
| NANO-2427 | NANO | TNY-736 | State: setDeletePasswordError | Updates component state through setDeletePasswordError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx (setDeletePasswordError) |  |
| MIN-384 | MINOR | FEAT-177 | Field input | 7 'field input' binding(s) in apps/web/src/pages/ProfilePage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ProfilePage.tsx |  |
| TNY-737 | TINY | MIN-384 | onChange inline | onChange in apps/web/src/pages/ProfilePage.tsx runs inline: (e) => { setFullName(e.target.value); setSaved(fal; changes state setFullName, setSaved. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ProfilePage.tsx (onChange) | INT-176 |
| NANO-2428 | NANO | TNY-737 | State: setFullName | Updates component state through setFullName. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx (setFullName) |  |
| NANO-2429 | NANO | TNY-737 | State: setSaved | Updates component state through setSaved. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx (setSaved) |  |
| TNY-738 | TINY | MIN-384 | onChange inline | onChange in apps/web/src/pages/ProfilePage.tsx runs inline: (e) => { setHeadline(e.target.value); setSaved(fal; changes state setHeadline, setSaved. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ProfilePage.tsx (onChange) | INT-177 |
| NANO-2430 | NANO | TNY-738 | State: setHeadline | Updates component state through setHeadline. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx (setHeadline) |  |
| NANO-2431 | NANO | TNY-738 | State: setSaved | Updates component state through setSaved. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx (setSaved) |  |
| TNY-739 | TINY | MIN-384 | onChange inline | onChange in apps/web/src/pages/ProfilePage.tsx runs inline: (e) => { setLocation(e.target.value); setSaved(fal; changes state setLocation, setSaved. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ProfilePage.tsx (onChange) | INT-178 |
| NANO-2432 | NANO | TNY-739 | State: setLocation | Updates component state through setLocation. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx (setLocation) |  |
| NANO-2433 | NANO | TNY-739 | State: setSaved | Updates component state through setSaved. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx (setSaved) |  |
| TNY-740 | TINY | MIN-384 | onChange inline | onChange in apps/web/src/pages/ProfilePage.tsx runs inline: (e) => { setBio(e.target.value); setSaved(false); ; changes state setBio, setSaved. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ProfilePage.tsx (onChange) | INT-179 |
| NANO-2434 | NANO | TNY-740 | State: setBio | Updates component state through setBio. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx (setBio) |  |
| NANO-2435 | NANO | TNY-740 | State: setSaved | Updates component state through setSaved. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx (setSaved) |  |
| TNY-741 | TINY | MIN-384 | onChange inline | onChange in apps/web/src/pages/ProfilePage.tsx runs inline: (e) => { setPrivacy(e.target.value as SessionProfi; changes state setPrivacy, setSaved. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ProfilePage.tsx (onChange) | INT-180 |
| NANO-2436 | NANO | TNY-741 | State: setPrivacy | Updates component state through setPrivacy. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx (setPrivacy) |  |
| NANO-2437 | NANO | TNY-741 | State: setSaved | Updates component state through setSaved. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx (setSaved) |  |
| TNY-742 | TINY | MIN-384 | onChange inline | onChange in apps/web/src/pages/ProfilePage.tsx runs inline: (e) => setDeleteConfirm(e.target.value); changes state setDeleteConfirm. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ProfilePage.tsx (onChange) | INT-184 |
| NANO-2438 | NANO | TNY-742 | State: setDeleteConfirm | Updates component state through setDeleteConfirm. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx (setDeleteConfirm) |  |
| TNY-743 | TINY | MIN-384 | onChange inline | onChange in apps/web/src/pages/ProfilePage.tsx runs inline: (e) => { setDeletePassword(e.target.value); setDel; changes state setDeletePassword, setDeletePasswordError. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ProfilePage.tsx (onChange) | INT-185 |
| NANO-2439 | NANO | TNY-743 | State: setDeletePassword | Updates component state through setDeletePassword. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx (setDeletePassword) |  |
| NANO-2440 | NANO | TNY-743 | State: setDeletePasswordError | Updates component state through setDeletePasswordError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx (setDeletePasswordError) |  |
| MIN-385 | MINOR | FEAT-177 | Form submission | 1 'form submission' binding(s) in apps/web/src/pages/ProfilePage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ProfilePage.tsx |  |
| TNY-744 | TINY | MIN-385 | onSubmit save | onSubmit in apps/web/src/pages/ProfilePage.tsx runs save; changes state setError, setSaved, setBusy; calls PATCH /api/v1/profile/me. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ProfilePage.tsx (onSubmit) | INT-175 |
| NANO-2441 | NANO | TNY-744 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx |  |
| NANO-2442 | NANO | TNY-744 | State: setError | Updates component state through setError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx (setError) |  |
| NANO-2443 | NANO | TNY-744 | State: setSaved | Updates component state through setSaved. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx (setSaved) |  |
| NANO-2444 | NANO | TNY-744 | State: setBusy | Updates component state through setBusy. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx (setBusy) |  |
| NANO-2445 | NANO | TNY-744 | Request PATCH /api/v1/profile/me | Sends PATCH /api/v1/profile/me through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ProfilePage.tsx | API-012 |


## web/reference (MOD-179)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /reference in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 5, TINY 8, NANO 13. **Status:** IMPLEMENTED 27, UNKNOWN 1. **Verification:** PATH_LEVEL 12, UNKNOWN 15, VERIFIED 1.

### Module map (to minor features)

```mermaid
mindmap
  root((web/reference))
    FEAT_178[FEAT-178 Screen /reference/:id]
      MIN_386[MIN-386 Screen states]
      MIN_387[MIN-387 Data and requests]
      MIN_388[MIN-388 Buttons and links]
      MIN_389[MIN-389 Field input]
      MIN_390[MIN-390 Form submission]
```

### FEAT-178 Screen /reference/:id

ReferencePage at route /reference/:id (public); 2 buttons, 1 forms, 2 inputs; calls 2 endpoint(s).

```mermaid
mindmap
  root((Screen /reference/:id))
    MIN_386[MIN-386 Screen states]
      TNY_745[TNY-745 Loading indicator]
      TNY_746[TNY-746 Error state]
      TNY_747[TNY-747 Empty state not found - UNKNOWN]
    MIN_387[MIN-387 Data and requests]
      NANO_2446[NANO-2446 ReferencePage to GET /api/v1/references/:refId]
      NANO_2447[NANO-2447 submit to POST /api/v1/candidates/work-history/refe...]
    MIN_388[MIN-388 Buttons and links]
      TNY_748[TNY-748 onClick inline]
        NANO_2448[NANO-2448 State: setAttempt]
    MIN_389[MIN-389 Field input]
      TNY_749[TNY-749 onChange inline]
      TNY_750[TNY-750 onChange inline]
        NANO_2449[NANO-2449 State: setRatings]
      TNY_751[TNY-751 onChange inline]
        NANO_2450[NANO-2450 State: setNotes]
    MIN_390[MIN-390 Form submission]
      TNY_752[TNY-752 onSubmit submit]
        NANO_2451[NANO-2451 Stops the native form submit]
        NANO_2452[NANO-2452 State: setError]
        NANO_2453[NANO-2453 State: setBusy]
        NANO_2454[NANO-2454 State: setDone]
        NANO_2834[NANO-2834 State: setAttempt]
        NANO_2835[NANO-2835 State: setRatings]
        NANO_2836[NANO-2836 State: setNotes]
        NANO_2455[NANO-2455 Request POST /api/v1/candidates/work-history/refere...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-178 | MAJOR | MOD-179 | Screen /reference/:id | ReferencePage at route /reference/:id (public); 2 buttons, 1 forms, 2 inputs; calls 2 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (ReferencePage) | SCR-009, TEST-182, TEST-315 |
| MIN-386 | MINOR | FEAT-178 | Screen states | Loading, empty and error presentation found in the screen source; not found: Empty state. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ReferencePage.tsx |  |
| TNY-745 | TINY | MIN-386 | Loading indicator | Loading indicator rendered by ReferencePage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ReferencePage.tsx |  |
| TNY-746 | TINY | MIN-386 | Error state | Error state rendered by ReferencePage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ReferencePage.tsx |  |
| TNY-747 | TINY | MIN-386 | Empty state (not found) | No empty state pattern was detected in apps/web/src/pages/ReferencePage.tsx although the screen calls the API. May be handled by a shared component; confirm before treating as a gap. | UNKNOWN | UNKNOWN | apps/web/src/pages/ReferencePage.tsx |  |
| MIN-387 | MINOR | FEAT-178 | Data and requests | API endpoints this screen calls (2). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ReferencePage.tsx |  |
| NANO-2446 | NANO | MIN-387 | ReferencePage -> GET /api/v1/references/:refId | ReferencePage() in apps/web/src/pages/ReferencePage.tsx sends GET /api/v1/references/:refId. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ReferencePage.tsx | API-274 |
| NANO-2447 | NANO | MIN-387 | submit -> POST /api/v1/candidates/work-history/references/:refId/submit | submit() in apps/web/src/pages/ReferencePage.tsx sends POST /api/v1/candidates/work-history/references/:refId/submit. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ReferencePage.tsx | API-275 |
| MIN-388 | MINOR | FEAT-178 | Buttons and links | 1 'buttons and links' binding(s) in apps/web/src/pages/ReferencePage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ReferencePage.tsx |  |
| TNY-748 | TINY | MIN-388 | onClick inline | onClick in apps/web/src/pages/ReferencePage.tsx runs inline: () => setAttempt((n) => n + 1); changes state setAttempt. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ReferencePage.tsx (onClick) | INT-189 |
| NANO-2448 | NANO | TNY-748 | State: setAttempt | Updates component state through setAttempt. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ReferencePage.tsx (setAttempt) |  |
| MIN-389 | MINOR | FEAT-178 | Field input | 3 'field input' binding(s) in apps/web/src/pages/ReferencePage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ReferencePage.tsx |  |
| TNY-749 | TINY | MIN-389 | onChange inline | onChange in apps/web/src/pages/ReferencePage.tsx runs inline: () => set(option). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ReferencePage.tsx (onChange) | INT-188 |
| TNY-750 | TINY | MIN-389 | onChange inline | onChange in apps/web/src/pages/ReferencePage.tsx runs inline: () => setRatings((r) => ({ ...r, [rating.key]: n }; changes state setRatings. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ReferencePage.tsx (onChange) | INT-191 |
| NANO-2449 | NANO | TNY-750 | State: setRatings | Updates component state through setRatings. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ReferencePage.tsx (setRatings) |  |
| TNY-751 | TINY | MIN-389 | onChange inline | onChange in apps/web/src/pages/ReferencePage.tsx runs inline: (e) => setNotes(e.target.value); changes state setNotes. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ReferencePage.tsx (onChange) | INT-192 |
| NANO-2450 | NANO | TNY-751 | State: setNotes | Updates component state through setNotes. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ReferencePage.tsx (setNotes) |  |
| MIN-390 | MINOR | FEAT-178 | Form submission | 1 'form submission' binding(s) in apps/web/src/pages/ReferencePage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ReferencePage.tsx |  |
| TNY-752 | TINY | MIN-390 | onSubmit submit | onSubmit in apps/web/src/pages/ReferencePage.tsx runs submit; changes state setError, setBusy, setDone, setAttempt, setRatings, setNotes; calls POST /api/v1/candidates/work-history/references/:refId/submit. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ReferencePage.tsx (onSubmit) | INT-190 |
| NANO-2451 | NANO | TNY-752 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ReferencePage.tsx |  |
| NANO-2452 | NANO | TNY-752 | State: setError | Updates component state through setError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ReferencePage.tsx (setError) |  |
| NANO-2453 | NANO | TNY-752 | State: setBusy | Updates component state through setBusy. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ReferencePage.tsx (setBusy) |  |
| NANO-2454 | NANO | TNY-752 | State: setDone | Updates component state through setDone. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ReferencePage.tsx (setDone) |  |
| NANO-2834 | NANO | TNY-752 | State: setAttempt | Updates component state through setAttempt. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ReferencePage.tsx (setAttempt) |  |
| NANO-2835 | NANO | TNY-752 | State: setRatings | Updates component state through setRatings. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ReferencePage.tsx (setRatings) |  |
| NANO-2836 | NANO | TNY-752 | State: setNotes | Updates component state through setNotes. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ReferencePage.tsx (setNotes) |  |
| NANO-2455 | NANO | TNY-752 | Request POST /api/v1/candidates/work-history/references/:refId/submit | Sends POST /api/v1/candidates/work-history/references/:refId/submit through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ReferencePage.tsx | API-275 |


## web/reset-password (MOD-272)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /reset-password in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 5, TINY 6, NANO 12. **Status:** IMPLEMENTED 24, UNKNOWN 1. **Verification:** PATH_LEVEL 10, UNKNOWN 14, VERIFIED 1.

### Module map (to minor features)

```mermaid
mindmap
  root((web/reset-password))
    FEAT_256[FEAT-256 Screen /reset-password]
      MIN_470[MIN-470 Screen states]
      MIN_471[MIN-471 Data and requests]
      MIN_472[MIN-472 Navigation]
      MIN_473[MIN-473 Field input]
      MIN_474[MIN-474 Form submission]
```

### FEAT-256 Screen /reset-password

ResetPasswordPage at route /reset-password (public); 1 buttons, 1 forms, 2 inputs; calls 1 endpoint(s).

```mermaid
mindmap
  root((Screen /reset-password))
    MIN_470[MIN-470 Screen states]
      TNY_866[TNY-866 Loading indicator]
      TNY_867[TNY-867 Error state]
      TNY_868[TNY-868 Empty state not found - UNKNOWN]
    MIN_471[MIN-471 Data and requests]
      NANO_2731[NANO-2731 submit to POST /api/v1/auth/password-reset/confirm]
    MIN_472[MIN-472 Navigation]
      NANO_2732[NANO-2732 Link to /login]
      NANO_2733[NANO-2733 Link to /forgot-password]
    MIN_473[MIN-473 Field input]
      TNY_869[TNY-869 onChange inline]
        NANO_2734[NANO-2734 State: setNext]
      TNY_870[TNY-870 onChange inline]
        NANO_2735[NANO-2735 State: setConfirm]
    MIN_474[MIN-474 Form submission]
      TNY_871[TNY-871 onSubmit submit]
        NANO_2736[NANO-2736 Stops the native form submit]
        NANO_2737[NANO-2737 State: setError]
        NANO_2738[NANO-2738 State: setFieldErrors]
        NANO_2739[NANO-2739 State: setBusy]
        NANO_2740[NANO-2740 State: setDone]
        NANO_2741[NANO-2741 State: setLinkProblem]
        NANO_2742[NANO-2742 Request POST /api/v1/auth/password-reset/confirm]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-256 | MAJOR | MOD-272 | Screen /reset-password | ResetPasswordPage at route /reset-password (public); 1 buttons, 1 forms, 2 inputs; calls 1 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (ResetPasswordPage) | SCR-031, TEST-162, TEST-257 |
| MIN-470 | MINOR | FEAT-256 | Screen states | Loading, empty and error presentation found in the screen source; not found: Empty state. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ResetPasswordPage.tsx |  |
| TNY-866 | TINY | MIN-470 | Loading indicator | Loading indicator rendered by ResetPasswordPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ResetPasswordPage.tsx |  |
| TNY-867 | TINY | MIN-470 | Error state | Error state rendered by ResetPasswordPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ResetPasswordPage.tsx |  |
| TNY-868 | TINY | MIN-470 | Empty state (not found) | No empty state pattern was detected in apps/web/src/pages/ResetPasswordPage.tsx although the screen calls the API. May be handled by a shared component; confirm before treating as a gap. | UNKNOWN | UNKNOWN | apps/web/src/pages/ResetPasswordPage.tsx |  |
| MIN-471 | MINOR | FEAT-256 | Data and requests | API endpoints this screen calls (1). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ResetPasswordPage.tsx |  |
| NANO-2731 | NANO | MIN-471 | submit -> POST /api/v1/auth/password-reset/confirm | submit() in apps/web/src/pages/ResetPasswordPage.tsx sends POST /api/v1/auth/password-reset/confirm. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ResetPasswordPage.tsx | API-284 |
| MIN-472 | MINOR | FEAT-256 | Navigation | Links from this screen to 2 other screen(s). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ResetPasswordPage.tsx |  |
| NANO-2732 | NANO | MIN-472 | Link to /login | Navigates to /login (LoginPage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ResetPasswordPage.tsx | SCR-002 |
| NANO-2733 | NANO | MIN-472 | Link to /forgot-password | Navigates to /forgot-password (ForgotPasswordPage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ResetPasswordPage.tsx | SCR-030 |
| MIN-473 | MINOR | FEAT-256 | Field input | 2 'field input' binding(s) in apps/web/src/pages/ResetPasswordPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ResetPasswordPage.tsx |  |
| TNY-869 | TINY | MIN-473 | onChange inline | onChange in apps/web/src/pages/ResetPasswordPage.tsx runs inline: (e) => setNext(e.target.value); changes state setNext. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ResetPasswordPage.tsx (onChange) | INT-232 |
| NANO-2734 | NANO | TNY-869 | State: setNext | Updates component state through setNext. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ResetPasswordPage.tsx (setNext) |  |
| TNY-870 | TINY | MIN-473 | onChange inline | onChange in apps/web/src/pages/ResetPasswordPage.tsx runs inline: (e) => setConfirm(e.target.value); changes state setConfirm. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ResetPasswordPage.tsx (onChange) | INT-233 |
| NANO-2735 | NANO | TNY-870 | State: setConfirm | Updates component state through setConfirm. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ResetPasswordPage.tsx (setConfirm) |  |
| MIN-474 | MINOR | FEAT-256 | Form submission | 1 'form submission' binding(s) in apps/web/src/pages/ResetPasswordPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ResetPasswordPage.tsx |  |
| TNY-871 | TINY | MIN-474 | onSubmit submit | onSubmit in apps/web/src/pages/ResetPasswordPage.tsx runs submit; changes state setError, setFieldErrors, setBusy, setDone, setLinkProblem; calls POST /api/v1/auth/password-reset/confirm. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ResetPasswordPage.tsx (onSubmit) | INT-231 |
| NANO-2736 | NANO | TNY-871 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ResetPasswordPage.tsx |  |
| NANO-2737 | NANO | TNY-871 | State: setError | Updates component state through setError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ResetPasswordPage.tsx (setError) |  |
| NANO-2738 | NANO | TNY-871 | State: setFieldErrors | Updates component state through setFieldErrors. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ResetPasswordPage.tsx (setFieldErrors) |  |
| NANO-2739 | NANO | TNY-871 | State: setBusy | Updates component state through setBusy. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ResetPasswordPage.tsx (setBusy) |  |
| NANO-2740 | NANO | TNY-871 | State: setDone | Updates component state through setDone. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ResetPasswordPage.tsx (setDone) |  |
| NANO-2741 | NANO | TNY-871 | State: setLinkProblem | Updates component state through setLinkProblem. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ResetPasswordPage.tsx (setLinkProblem) |  |
| NANO-2742 | NANO | TNY-871 | Request POST /api/v1/auth/password-reset/confirm | Sends POST /api/v1/auth/password-reset/confirm through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ResetPasswordPage.tsx | API-284 |


## web/resumes (MOD-180)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /resumes in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 4, TINY 9, NANO 9. **Status:** IMPLEMENTED 23, UNKNOWN 1. **Verification:** PATH_LEVEL 12, UNKNOWN 11, VERIFIED 1.

### Module map (to minor features)

```mermaid
mindmap
  root((web/resumes))
    FEAT_179[FEAT-179 Screen /resumes]
      MIN_391[MIN-391 Screen states]
      MIN_392[MIN-392 Data and requests]
      MIN_393[MIN-393 Field input]
      MIN_394[MIN-394 Form submission]
```

### FEAT-179 Screen /resumes

ResumesPage at route /resumes (signed-in only); 1 buttons, 1 forms, 3 inputs; calls 2 endpoint(s).

```mermaid
mindmap
  root((Screen /resumes))
    MIN_391[MIN-391 Screen states]
      TNY_753[TNY-753 Loading indicator]
      TNY_754[TNY-754 Error state]
      TNY_755[TNY-755 Empty state not found - UNKNOWN]
    MIN_392[MIN-392 Data and requests]
      NANO_2456[NANO-2456 ResumesPage to GET /api/v1/resumes]
      NANO_2457[NANO-2457 create to POST /api/v1/resumes]
    MIN_393[MIN-393 Field input]
      TNY_756[TNY-756 onChange inline]
      TNY_757[TNY-757 onChange inline]
      TNY_758[TNY-758 onChange inline]
      TNY_759[TNY-759 onChange inline]
      TNY_760[TNY-760 onChange inline]
    MIN_394[MIN-394 Form submission]
      TNY_761[TNY-761 onSubmit create]
        NANO_2458[NANO-2458 Stops the native form submit]
        NANO_2459[NANO-2459 State: setError]
        NANO_2460[NANO-2460 State: setCreated]
        NANO_2461[NANO-2461 State: setBusy]
        NANO_2462[NANO-2462 State: setResumes]
        NANO_2463[NANO-2463 State: setForm]
        NANO_2464[NANO-2464 Request POST /api/v1/resumes]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-179 | MAJOR | MOD-180 | Screen /resumes | ResumesPage at route /resumes (signed-in only); 1 buttons, 1 forms, 3 inputs; calls 2 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (ResumesPage) | SCR-017, TEST-162, TEST-200, TEST-275 |
| MIN-391 | MINOR | FEAT-179 | Screen states | Loading, empty and error presentation found in the screen source; not found: Empty state. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ResumesPage.tsx |  |
| TNY-753 | TINY | MIN-391 | Loading indicator | Loading indicator rendered by ResumesPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ResumesPage.tsx |  |
| TNY-754 | TINY | MIN-391 | Error state | Error state rendered by ResumesPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ResumesPage.tsx |  |
| TNY-755 | TINY | MIN-391 | Empty state (not found) | No empty state pattern was detected in apps/web/src/pages/ResumesPage.tsx although the screen calls the API. May be handled by a shared component; confirm before treating as a gap. | UNKNOWN | UNKNOWN | apps/web/src/pages/ResumesPage.tsx |  |
| MIN-392 | MINOR | FEAT-179 | Data and requests | API endpoints this screen calls (2). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ResumesPage.tsx |  |
| NANO-2456 | NANO | MIN-392 | ResumesPage -> GET /api/v1/resumes | ResumesPage() in apps/web/src/pages/ResumesPage.tsx sends GET /api/v1/resumes. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ResumesPage.tsx | API-128 |
| NANO-2457 | NANO | MIN-392 | create -> POST /api/v1/resumes | create() in apps/web/src/pages/ResumesPage.tsx sends POST /api/v1/resumes. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ResumesPage.tsx | API-127 |
| MIN-393 | MINOR | FEAT-179 | Field input | 5 'field input' binding(s) in apps/web/src/pages/ResumesPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ResumesPage.tsx |  |
| TNY-756 | TINY | MIN-393 | onChange inline | onChange in apps/web/src/pages/ResumesPage.tsx runs inline: (e) => set('title', e.target.value). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ResumesPage.tsx (onChange) | INT-194 |
| TNY-757 | TINY | MIN-393 | onChange inline | onChange in apps/web/src/pages/ResumesPage.tsx runs inline: (e) => set('template', e.target.value as Template). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ResumesPage.tsx (onChange) | INT-195 |
| TNY-758 | TINY | MIN-393 | onChange inline | onChange in apps/web/src/pages/ResumesPage.tsx runs inline: (e) => set('headline', e.target.value). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ResumesPage.tsx (onChange) | INT-196 |
| TNY-759 | TINY | MIN-393 | onChange inline | onChange in apps/web/src/pages/ResumesPage.tsx runs inline: (e) => set('summary', e.target.value). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ResumesPage.tsx (onChange) | INT-197 |
| TNY-760 | TINY | MIN-393 | onChange inline | onChange in apps/web/src/pages/ResumesPage.tsx runs inline: (e) => set('contactEmail', e.target.value). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ResumesPage.tsx (onChange) | INT-198 |
| MIN-394 | MINOR | FEAT-179 | Form submission | 1 'form submission' binding(s) in apps/web/src/pages/ResumesPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ResumesPage.tsx |  |
| TNY-761 | TINY | MIN-394 | onSubmit create | onSubmit in apps/web/src/pages/ResumesPage.tsx runs create; changes state setError, setCreated, setBusy, setResumes, setForm; calls POST /api/v1/resumes. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/ResumesPage.tsx (onSubmit) | INT-193 |
| NANO-2458 | NANO | TNY-761 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ResumesPage.tsx |  |
| NANO-2459 | NANO | TNY-761 | State: setError | Updates component state through setError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ResumesPage.tsx (setError) |  |
| NANO-2460 | NANO | TNY-761 | State: setCreated | Updates component state through setCreated. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ResumesPage.tsx (setCreated) |  |
| NANO-2461 | NANO | TNY-761 | State: setBusy | Updates component state through setBusy. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ResumesPage.tsx (setBusy) |  |
| NANO-2462 | NANO | TNY-761 | State: setResumes | Updates component state through setResumes. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ResumesPage.tsx (setResumes) |  |
| NANO-2463 | NANO | TNY-761 | State: setForm | Updates component state through setForm. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ResumesPage.tsx (setForm) |  |
| NANO-2464 | NANO | TNY-761 | Request POST /api/v1/resumes | Sends POST /api/v1/resumes through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/ResumesPage.tsx | API-127 |


## web/settings (MOD-181)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /settings in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 4, TINY 9, NANO 8. **Status:** IMPLEMENTED 22, UNKNOWN 1. **Verification:** PATH_LEVEL 12, UNKNOWN 10, VERIFIED 1.

### Module map (to minor features)

```mermaid
mindmap
  root((web/settings))
    FEAT_180[FEAT-180 Screen /settings]
      MIN_395[MIN-395 Screen states]
      MIN_396[MIN-396 Data and requests]
      MIN_397[MIN-397 Field input]
      MIN_398[MIN-398 Form submission]
```

### FEAT-180 Screen /settings

SettingsPage at route /settings (signed-in only); 1 buttons, 1 forms, 1 inputs; calls 2 endpoint(s).

```mermaid
mindmap
  root((Screen /settings))
    MIN_395[MIN-395 Screen states]
      TNY_762[TNY-762 Loading indicator]
      TNY_763[TNY-763 Error state]
      TNY_764[TNY-764 Empty state not found - UNKNOWN]
    MIN_396[MIN-396 Data and requests]
      NANO_2465[NANO-2465 SettingsPage to GET /api/v1/settings]
      NANO_2466[NANO-2466 save to PATCH /api/v1/settings]
    MIN_397[MIN-397 Field input]
      TNY_765[TNY-765 onChange inline]
      TNY_766[TNY-766 onChange inline]
      TNY_767[TNY-767 onChange inline]
      TNY_768[TNY-768 onChange inline]
      TNY_769[TNY-769 onChange inline]
    MIN_398[MIN-398 Form submission]
      TNY_770[TNY-770 onSubmit save]
        NANO_2467[NANO-2467 Stops the native form submit]
        NANO_2468[NANO-2468 State: setError]
        NANO_2469[NANO-2469 State: setSaved]
        NANO_2470[NANO-2470 State: setBusy]
        NANO_2471[NANO-2471 State: setBaseline]
        NANO_2472[NANO-2472 Request PATCH /api/v1/settings]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-180 | MAJOR | MOD-181 | Screen /settings | SettingsPage at route /settings (signed-in only); 1 buttons, 1 forms, 1 inputs; calls 2 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (SettingsPage) | SCR-015, TEST-162, TEST-210, TEST-275 |
| MIN-395 | MINOR | FEAT-180 | Screen states | Loading, empty and error presentation found in the screen source; not found: Empty state. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/SettingsPage.tsx |  |
| TNY-762 | TINY | MIN-395 | Loading indicator | Loading indicator rendered by SettingsPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/SettingsPage.tsx |  |
| TNY-763 | TINY | MIN-395 | Error state | Error state rendered by SettingsPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/SettingsPage.tsx |  |
| TNY-764 | TINY | MIN-395 | Empty state (not found) | No empty state pattern was detected in apps/web/src/pages/SettingsPage.tsx although the screen calls the API. May be handled by a shared component; confirm before treating as a gap. | UNKNOWN | UNKNOWN | apps/web/src/pages/SettingsPage.tsx |  |
| MIN-396 | MINOR | FEAT-180 | Data and requests | API endpoints this screen calls (2). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/SettingsPage.tsx |  |
| NANO-2465 | NANO | MIN-396 | SettingsPage -> GET /api/v1/settings | SettingsPage() in apps/web/src/pages/SettingsPage.tsx sends GET /api/v1/settings. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/SettingsPage.tsx | API-212 |
| NANO-2466 | NANO | MIN-396 | save -> PATCH /api/v1/settings | save() in apps/web/src/pages/SettingsPage.tsx sends PATCH /api/v1/settings. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/SettingsPage.tsx | API-213 |
| MIN-397 | MINOR | FEAT-180 | Field input | 5 'field input' binding(s) in apps/web/src/pages/SettingsPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/SettingsPage.tsx |  |
| TNY-765 | TINY | MIN-397 | onChange inline | onChange in apps/web/src/pages/SettingsPage.tsx runs inline: (e) => onChange(e.target.checked). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/SettingsPage.tsx (onChange) | INT-199 |
| TNY-766 | TINY | MIN-397 | onChange inline | onChange in apps/web/src/pages/SettingsPage.tsx runs inline: (e) => update('profileVisibility', e.target.value . | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/SettingsPage.tsx (onChange) | INT-201 |
| TNY-767 | TINY | MIN-397 | onChange inline | onChange in apps/web/src/pages/SettingsPage.tsx runs inline: (checked) => update('showEmail', checked). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/SettingsPage.tsx (onChange) | INT-202 |
| TNY-768 | TINY | MIN-397 | onChange inline | onChange in apps/web/src/pages/SettingsPage.tsx runs inline: (checked) => update('showActivity', checked). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/SettingsPage.tsx (onChange) | INT-203 |
| TNY-769 | TINY | MIN-397 | onChange inline | onChange in apps/web/src/pages/SettingsPage.tsx runs inline: (checked) => update('allowConnectionRequests', che. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/SettingsPage.tsx (onChange) | INT-204 |
| MIN-398 | MINOR | FEAT-180 | Form submission | 1 'form submission' binding(s) in apps/web/src/pages/SettingsPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/SettingsPage.tsx |  |
| TNY-770 | TINY | MIN-398 | onSubmit save | onSubmit in apps/web/src/pages/SettingsPage.tsx runs save; changes state setError, setSaved, setBusy, setBaseline; calls PATCH /api/v1/settings. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/SettingsPage.tsx (onSubmit) | INT-200 |
| NANO-2467 | NANO | TNY-770 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/SettingsPage.tsx |  |
| NANO-2468 | NANO | TNY-770 | State: setError | Updates component state through setError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/SettingsPage.tsx (setError) |  |
| NANO-2469 | NANO | TNY-770 | State: setSaved | Updates component state through setSaved. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/SettingsPage.tsx (setSaved) |  |
| NANO-2470 | NANO | TNY-770 | State: setBusy | Updates component state through setBusy. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/SettingsPage.tsx (setBusy) |  |
| NANO-2471 | NANO | TNY-770 | State: setBaseline | Updates component state through setBaseline. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/SettingsPage.tsx (setBaseline) |  |
| NANO-2472 | NANO | TNY-770 | Request PATCH /api/v1/settings | Sends PATCH /api/v1/settings through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/SettingsPage.tsx | API-213 |


## web/signup (MOD-182)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /signup in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 5, TINY 8, NANO 12. **Status:** IMPLEMENTED 26, UNKNOWN 1. **Verification:** PATH_LEVEL 12, UNKNOWN 14, VERIFIED 1.

### Module map (to minor features)

```mermaid
mindmap
  root((web/signup))
    FEAT_181[FEAT-181 Screen /signup]
      MIN_399[MIN-399 Screen states]
      MIN_400[MIN-400 Data and requests]
      MIN_401[MIN-401 Navigation]
      MIN_402[MIN-402 Field input]
      MIN_403[MIN-403 Form submission]
```

### FEAT-181 Screen /signup

SignUpPage at route /signup (public); 1 buttons, 1 forms, 4 inputs; calls 1 endpoint(s).

```mermaid
mindmap
  root((Screen /signup))
    MIN_399[MIN-399 Screen states]
      TNY_771[TNY-771 Loading indicator]
      TNY_772[TNY-772 Error state]
      TNY_773[TNY-773 Empty state not found - UNKNOWN]
    MIN_400[MIN-400 Data and requests]
      NANO_2473[NANO-2473 handleSubmit to POST /api/v1/auth/register]
    MIN_401[MIN-401 Navigation]
      NANO_2474[NANO-2474 Link to /login]
      NANO_2475[NANO-2475 Link to /privacy]
      NANO_2476[NANO-2476 Link to /terms]
    MIN_402[MIN-402 Field input]
      TNY_774[TNY-774 onChange inline]
        NANO_2477[NANO-2477 State: setRole]
      TNY_775[TNY-775 onChange inline]
        NANO_2478[NANO-2478 State: setFullName]
      TNY_776[TNY-776 onChange inline]
        NANO_2479[NANO-2479 State: setEmail]
      TNY_777[TNY-777 onChange inline]
        NANO_2480[NANO-2480 State: setPassword]
    MIN_403[MIN-403 Form submission]
      TNY_778[TNY-778 onSubmit handleSubmit]
        NANO_2481[NANO-2481 Stops the native form submit]
        NANO_2482[NANO-2482 State: setError]
        NANO_2483[NANO-2483 State: setSubmitting]
        NANO_2484[NANO-2484 Request POST /api/v1/auth/register]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-181 | MAJOR | MOD-182 | Screen /signup | SignUpPage at route /signup (public); 1 buttons, 1 forms, 4 inputs; calls 1 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (SignUpPage) | SCR-003, TEST-162, TEST-182, TEST-184, TEST-316 |
| MIN-399 | MINOR | FEAT-181 | Screen states | Loading, empty and error presentation found in the screen source; not found: Empty state. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/SignUpPage.tsx |  |
| TNY-771 | TINY | MIN-399 | Loading indicator | Loading indicator rendered by SignUpPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/SignUpPage.tsx |  |
| TNY-772 | TINY | MIN-399 | Error state | Error state rendered by SignUpPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/SignUpPage.tsx |  |
| TNY-773 | TINY | MIN-399 | Empty state (not found) | No empty state pattern was detected in apps/web/src/pages/SignUpPage.tsx although the screen calls the API. May be handled by a shared component; confirm before treating as a gap. | UNKNOWN | UNKNOWN | apps/web/src/pages/SignUpPage.tsx |  |
| MIN-400 | MINOR | FEAT-181 | Data and requests | API endpoints this screen calls (1). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/SignUpPage.tsx |  |
| NANO-2473 | NANO | MIN-400 | handleSubmit -> POST /api/v1/auth/register | handleSubmit() in apps/web/src/pages/SignUpPage.tsx sends POST /api/v1/auth/register. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/SignUpPage.tsx | API-005 |
| MIN-401 | MINOR | FEAT-181 | Navigation | Links from this screen to 3 other screen(s). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/SignUpPage.tsx |  |
| NANO-2474 | NANO | MIN-401 | Link to /login | Navigates to /login (LoginPage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/SignUpPage.tsx | SCR-002 |
| NANO-2475 | NANO | MIN-401 | Link to /privacy | Navigates to /privacy (PrivacyPage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/SignUpPage.tsx | SCR-005 |
| NANO-2476 | NANO | MIN-401 | Link to /terms | Navigates to /terms (TermsPage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/SignUpPage.tsx | SCR-006 |
| MIN-402 | MINOR | FEAT-181 | Field input | 4 'field input' binding(s) in apps/web/src/pages/SignUpPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/SignUpPage.tsx |  |
| TNY-774 | TINY | MIN-402 | onChange inline | onChange in apps/web/src/pages/SignUpPage.tsx runs inline: () => setRole(choice.value); changes state setRole. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/SignUpPage.tsx (onChange) | INT-206 |
| NANO-2477 | NANO | TNY-774 | State: setRole | Updates component state through setRole. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/SignUpPage.tsx (setRole) |  |
| TNY-775 | TINY | MIN-402 | onChange inline | onChange in apps/web/src/pages/SignUpPage.tsx runs inline: (e) => setFullName(e.target.value); changes state setFullName. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/SignUpPage.tsx (onChange) | INT-207 |
| NANO-2478 | NANO | TNY-775 | State: setFullName | Updates component state through setFullName. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/SignUpPage.tsx (setFullName) |  |
| TNY-776 | TINY | MIN-402 | onChange inline | onChange in apps/web/src/pages/SignUpPage.tsx runs inline: (e) => setEmail(e.target.value); changes state setEmail. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/SignUpPage.tsx (onChange) | INT-208 |
| NANO-2479 | NANO | TNY-776 | State: setEmail | Updates component state through setEmail. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/SignUpPage.tsx (setEmail) |  |
| TNY-777 | TINY | MIN-402 | onChange inline | onChange in apps/web/src/pages/SignUpPage.tsx runs inline: (e) => setPassword(e.target.value); changes state setPassword. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/SignUpPage.tsx (onChange) | INT-209 |
| NANO-2480 | NANO | TNY-777 | State: setPassword | Updates component state through setPassword. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/SignUpPage.tsx (setPassword) |  |
| MIN-403 | MINOR | FEAT-181 | Form submission | 1 'form submission' binding(s) in apps/web/src/pages/SignUpPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/SignUpPage.tsx |  |
| TNY-778 | TINY | MIN-403 | onSubmit handleSubmit | onSubmit in apps/web/src/pages/SignUpPage.tsx runs handleSubmit; changes state setError, setSubmitting; calls POST /api/v1/auth/register. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/SignUpPage.tsx (onSubmit) | INT-205 |
| NANO-2481 | NANO | TNY-778 | Stops the native form submit | Calls event.preventDefault() so the page does not reload. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/SignUpPage.tsx |  |
| NANO-2482 | NANO | TNY-778 | State: setError | Updates component state through setError. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/SignUpPage.tsx (setError) |  |
| NANO-2483 | NANO | TNY-778 | State: setSubmitting | Updates component state through setSubmitting. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/SignUpPage.tsx (setSubmitting) |  |
| NANO-2484 | NANO | TNY-778 | Request POST /api/v1/auth/register | Sends POST /api/v1/auth/register through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/SignUpPage.tsx | API-005 |


## web/terms (MOD-183)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /terms in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 1. **Status:** IMPLEMENTED 2. **Verification:** UNKNOWN 1, VERIFIED 1.

**Known gaps:** FEAT-182 no API call found in this screen file.

### Module map (to minor features)

```mermaid
mindmap
  root((web/terms))
    FEAT_182[FEAT-182 Screen /terms]
```

### FEAT-182 Screen /terms

TermsPage at route /terms (public); 0 buttons, 0 forms, 0 inputs; calls 0 endpoint(s).

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-182 | MAJOR | MOD-183 | Screen /terms | TermsPage at route /terms (public); 0 buttons, 0 forms, 0 inputs; calls 0 endpoint(s). Gaps: no API call found in this screen file | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (TermsPage) | SCR-006, TEST-162, TEST-220 |


## web/verify (MOD-184)

**Application:** apps/web (MOD-002). **Purpose:** Routed screens under /verify in apps/web/src/App.tsx.

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 4, TINY 4, NANO 3. **Status:** IMPLEMENTED 11, UNKNOWN 2. **Verification:** PATH_LEVEL 6, UNKNOWN 6, VERIFIED 1.

### Module map (to minor features)

```mermaid
mindmap
  root((web/verify))
    FEAT_183[FEAT-183 Screen /verify/:hash]
      MIN_404[MIN-404 Screen states]
      MIN_405[MIN-405 Data and requests]
      MIN_406[MIN-406 Navigation]
      MIN_407[MIN-407 Retry after an error]
```

### FEAT-183 Screen /verify/:hash

VerifyPage at route /verify/:hash (public); 0 buttons, 0 forms, 0 inputs; calls 1 endpoint(s).

```mermaid
mindmap
  root((Screen /verify/:hash))
    MIN_404[MIN-404 Screen states]
      TNY_779[TNY-779 Error state]
      TNY_780[TNY-780 Loading indicator not found - UNKNOWN]
      TNY_781[TNY-781 Empty state not found - UNKNOWN]
    MIN_405[MIN-405 Data and requests]
      NANO_2485[NANO-2485 load to GET /api/v1/verify/:hash]
    MIN_406[MIN-406 Navigation]
      NANO_2486[NANO-2486 Link to /jobs]
    MIN_407[MIN-407 Retry after an error]
      TNY_782[TNY-782 onRetry inline]
        NANO_2487[NANO-2487 Request GET /api/v1/verify/:hash]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-183 | MAJOR | MOD-184 | Screen /verify/:hash | VerifyPage at route /verify/:hash (public); 0 buttons, 0 forms, 0 inputs; calls 1 endpoint(s). | IMPLEMENTED | VERIFIED | apps/web/src/App.tsx (VerifyPage) | SCR-010, TEST-179 |
| MIN-404 | MINOR | FEAT-183 | Screen states | Loading, empty and error presentation found in the screen source; not found: Loading indicator, Empty state. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/VerifyPage.tsx |  |
| TNY-779 | TINY | MIN-404 | Error state | Error state rendered by VerifyPage (detected in source). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/VerifyPage.tsx |  |
| TNY-780 | TINY | MIN-404 | Loading indicator (not found) | No loading indicator pattern was detected in apps/web/src/pages/VerifyPage.tsx although the screen calls the API. May be handled by a shared component; confirm before treating as a gap. | UNKNOWN | UNKNOWN | apps/web/src/pages/VerifyPage.tsx |  |
| TNY-781 | TINY | MIN-404 | Empty state (not found) | No empty state pattern was detected in apps/web/src/pages/VerifyPage.tsx although the screen calls the API. May be handled by a shared component; confirm before treating as a gap. | UNKNOWN | UNKNOWN | apps/web/src/pages/VerifyPage.tsx |  |
| MIN-405 | MINOR | FEAT-183 | Data and requests | API endpoints this screen calls (1). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/VerifyPage.tsx |  |
| NANO-2485 | NANO | MIN-405 | load -> GET /api/v1/verify/:hash | load() in apps/web/src/pages/VerifyPage.tsx sends GET /api/v1/verify/:hash. | IMPLEMENTED | UNKNOWN | apps/web/src/pages/VerifyPage.tsx | API-108 |
| MIN-406 | MINOR | FEAT-183 | Navigation | Links from this screen to 1 other screen(s). | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/VerifyPage.tsx |  |
| NANO-2486 | NANO | MIN-406 | Link to /jobs | Navigates to /jobs (JobsPage). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/VerifyPage.tsx | SCR-007 |
| MIN-407 | MINOR | FEAT-183 | Retry after an error | 1 'retry after an error' binding(s) in apps/web/src/pages/VerifyPage.tsx. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/VerifyPage.tsx |  |
| TNY-782 | TINY | MIN-407 | onRetry inline | onRetry in apps/web/src/pages/VerifyPage.tsx runs inline: () => void load(); calls GET /api/v1/verify/:hash. | IMPLEMENTED | PATH_LEVEL | apps/web/src/pages/VerifyPage.tsx (onRetry) | INT-210 |
| NANO-2487 | NANO | TNY-782 | Request GET /api/v1/verify/:hash | Sends GET /api/v1/verify/:hash through apiFetch/apiJson (apps/web/src/lib/api.ts). | IMPLEMENTED | UNKNOWN | apps/web/src/pages/VerifyPage.tsx | API-108 |
