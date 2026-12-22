/**
 * TalentSphere design tokens, the single source for colour, space, type and motion.
 * docs/experience/UI_UX_DESIGN_SYSTEM.md explains the reasoning.
 *
 * The palette comes from carbon-copy work forms: navy ink for text, biro blue
 * for what a person can do and for what has been confirmed, a pink copy sheet
 * for navigation, and canary yellow only for "this is waiting on you". Green is
 * not used: in this product "confirmed" is ink, not a traffic light.
 *
 * apps/web/src/styles/tokens.css mirrors these values as custom properties;
 * tests/unit/design-token-colors.test.ts keeps the two equal.
 */
export const colors = {
  ink: {
    /** Headings and body text. 16:1 on white. */
    strong: '#141b3c',
    /** Secondary text. 9:1 on white. */
    base: '#3d4463',
    /** Quiet text: dates, hints. 6:1 on white, 5:1 on the rail. */
    muted: '#555c7a',
  },
  line: {
    /** Separates rows and sections. Never the only edge of a control. */
    soft: '#d8dce8',
    /** The edge of a field or button. 4:1 on white (WCAG 1.4.11). */
    control: '#747b97',
  },
  surface: {
    page: '#ffffff',
    /** Filters, previews and other areas set back from the page. */
    inset: '#f2f4f9',
    /** The pink copy sheet: navigation, and nothing else. */
    rail: '#fbe3e8',
    railActive: '#f5c3ce',
    overlay: 'rgba(20, 27, 60, 0.5)',
  },
  action: {
    base: '#2340a8',
    hover: '#182e80',
    /** Behind confirmed facts and selected options. */
    tint: '#e5ebfb',
    /** Text on `base` and on `danger.base`. */
    on: '#ffffff',
  },
  /** Canary: something is waiting on the person reading. Always with `ink.strong` text. */
  flag: {
    base: '#f7d64a',
    tint: '#fdf4c4',
  },
  danger: {
    base: '#ad1f1f',
    hover: '#861515',
    tint: '#fdeeee',
  },
  shadow: 'rgba(20, 27, 60, 0.18)',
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

/** Controls are nearly square; only things that float above the page are softer. */
export const radius = {
  control: '3px',
  panel: '6px',
} as const;

export const typography = {
  family: "'Archivo', 'Archivo Fallback', 'Helvetica Neue', Arial, sans-serif",
  size: {
    xs: '0.8125rem',
    sm: '0.875rem',
    base: '1rem',
    md: '1.125rem',
    lg: '1.375rem',
    xl: '1.875rem',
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
