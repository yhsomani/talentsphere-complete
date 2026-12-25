# UX and Accessibility

Adds to [AGENTS.md](../../AGENTS.md). Owner: [UX Specification](../../docs/03-experience/UX_SPECIFICATION.md), [Accessibility](../../docs/03-experience/ACCESSIBILITY.md), [Design System](../../docs/03-experience/DESIGN_SYSTEM.md).

- Accessibility mandatory: WCAG AA target, exception register with equal way + expiry, class-1 non-waivable.
- Every screen: `loading`/`empty`/`no-match`/`partial-error`/`whole-error`/`no-permission`/`offline`/`stale`/`conflict`/`restricted` in state matrix.
- One visually dominant action; 320 px, 200% text, keyboard, TalkBack/NVDA paths are core, not edge.
- Never lose work: offline behaviour per action class; shared-device default no sensitive local persistence.
- No dark patterns: promotion labelled and capped, notifications only for real deadlines/events, consent at moment of use, Hindi parity gate.
- Shortcuts registered, scoped, disable-all available; motion respects reduced-motion; nothing moves by itself.
