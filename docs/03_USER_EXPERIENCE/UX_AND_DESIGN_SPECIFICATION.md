# TalentSphere — UX and Design Specification

**Owner:** Master Architect · **Status:** Authoritative Blueprint

## 1. Role-Based Journeys & Screen Inventory

| Role | Primary Entry | Core Screens | Key Interaction Behavior |
| --- | --- | --- | --- |
| **Guest / Prospective Learner** | Public Catalog | Home, Catalog Search, Course Detail, Public Certificate Verify | Browse/filter without login; "Enroll" triggers auth redirect with return URL. |
| **Registered Learner** | Learner Dashboard | Dashboard, Course Player, Quiz/Assignment Runner, Certificates, Orders, Support | Resume last position (`TS-LEARN-001`); inline note-taking; deterministic quiz timer. |
| **Instructor / Creator** | Instructor Studio | Studio Home, Course Builder, Assessment Editor, Q&A Inbox, Payouts & Analytics | Drag/reorder modules; resumable media upload; submit-for-review gate. |
| **Organization Admin** | Org Console | Org Overview, Cohorts & Teams, Seat Assignments, Progress Reports | Invite via email/CSV; assign/reclaim seats; export org-scoped progress (`BR-009`). |
| **Platform Admin** | Admin Console | Moderation Queue, User/Role Management, Config & Audit Log | Mandatory reason modal for suspensions/revocations; step-up auth for `Sens.4`. |
| **Customer Support Rep** | Support Desk | Ticket Queue, Order/Enrollment Lookup, Dispute Resolution | View linked order/progress; trigger policy-validated refund; escalate fraud. |

## 2. Mandatory UI States
Every interactive screen and data region MUST implement:
- **Loading:** Skeletons or disabled action buttons with `aria-busy="true"`.
- **Empty:** Clear explanation + single primary CTA (e.g., "Browse Catalog" or "Create First Course").
- **No-Match (Search/Filter):** Active filter chips + "Clear all filters" action.
- **Error (Partial & Whole):** Actionable recovery ("Retry" button) without losing unsaved form/note/quiz drafts.
- **No-Permission / Restricted:** Clear 403/gate message with safe navigation back.
- **Offline / Stale:** Banner indicating offline state; queue non-destructive progress syncs.

## 3. Responsive & Accessibility Standards
- **Breakpoints:** Mobile-first (`320px` minimum width at `200%` text zoom without horizontal scroll), Tablet (`768px+`), Desktop (`1024px+`).
- **Accessibility:** WCAG 2.1 AA mandatory. Full keyboard navigation, visible focus rings, semantic landmarks, `aria-live` announcements for async status/errors, captions/transcripts on all video lessons, and `prefers-reduced-motion` support.
- **Localization:** Externalized UI strings; date/currency formatting per locale; RTL-safe layout tokens.
