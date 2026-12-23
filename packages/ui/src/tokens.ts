/**
 * TalentSphere design tokens, the single source for colour, space, type and motion.
 * docs/experience/UI_UX_DESIGN_SYSTEM.md explains the reasoning.
 *
 * Warm light mode (ADR-052): a warm grey page, soft white cards on it, and amber
 * in small amounts: the main action, progress and the career record. Amber is too light to
 * carry white text or to be read as text, so buttons put ink on it and links use
 * `action.text`, a dark amber.
 *
 * apps/web/src/styles/tokens.css mirrors these values as custom properties;
 * tests/unit/design-token-colors.test.ts keeps the two equal.
 */
export const colors = {
  ink: {
    /** Headings and values. */
    strong: '#171513',
    /** Body text. */
    base: '#45403b',
    /** Quiet text: dates, hints. At least 4.5:1 on every surface. */
    muted: '#655f59',
  },
  /** Text on ink and on danger. */
  inverse: {
    text: '#ffffff',
  },
  line: {
    /** Separates parts of a card. Never the only edge of a control. */
    soft: '#e6e1dc',
    /** The edge of a field. At least 3:1 on every surface (WCAG 1.4.11). */
    control: '#827b74',
  },
  surface: {
    /** Behind everything. */
    page: '#edeae7',
    /** A section: the soft white card that holds a list, a form or a chart. */
    panel: '#fcfbf9',
    /** A field, a round button, a tile inside a card. */
    item: '#ffffff',
    /** Chips, disabled controls and areas set back from a card. */
    inset: '#f1eeea',
    /** The track of the navigation pill, and the page someone is on. */
    nav: '#f7f5f3',
    navActive: '#ffffff',
    overlay: 'rgba(23, 21, 19, 0.45)',
  },
  action: {
    base: '#e5a035',
    hover: '#d6902a',
    /** The middle strength in a bar chart; never the only sign of a value. */
    soft: '#f0cb8f',
    /** Behind confirmed facts and selected options. */
    tint: '#faedd3',
    /** Text on `base` and `hover`. */
    on: '#171513',
    /** Links and other amber words. */
    text: '#7a4d08',
  },
  /** Yellow: something is waiting on the person reading. Always with `ink.strong` text. */
  flag: {
    base: '#f4d965',
    tint: '#fbf3cf',
  },
  danger: {
    base: '#a92c1d',
    hover: '#862012',
    tint: '#fbe5df',
  },
  shadow: 'rgba(70, 52, 30, 0.1)',
} as const;

export const spacing = {
  none: '0px',
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  '2xl': '48px',
  '3xl': '72px',
} as const;

/** Buttons, chips and navigation are pills; a card inside a panel is rounder than a field. */
export const radius = {
  control: '10px',
  item: '14px',
  panel: '20px',
  pill: '999px',
} as const;

export const typography = {
  family: "'Urbanist', 'Urbanist Fallback', 'Helvetica Neue', Arial, sans-serif",
  size: {
    xs: '0.78125rem',
    sm: '0.875rem',
    base: '0.96875rem',
    md: '1.0625rem',
    lg: '1.25rem',
    xl: '2.125rem',
    figure: '2.125rem',
  },
} as const;

/** Stacking order. A layer never invents its own number. */
export const zIndex = {
  tabs: 20,
  header: 30,
  menu: 40,
  dialog: 100,
  palette: 110,
  skipLink: 120,
} as const;

export const motion = {
  duration: {
    instant: '0ms',
    fast: '120ms',
    normal: '200ms',
  },
  easing: {
    easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
  },
} as const;

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
} as const;
