import React from 'react';

/**
 * Drawn only where a word does not fit (the phone bar) or where the mark is
 * itself the information (the proof mark). Navigation on a laptop is words,
 * except the round buttons at the end of the bar, which carry a spoken name.
 */
const Icon: React.FC<{ size?: number; children: React.ReactNode }> = ({ size = 22, children }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 22 22"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    {children}
  </svg>
);

type P = { size?: number };

export const BellIcon: React.FC<P> = (p) => (
  <Icon {...p}>
    <path d="M5.5 15.5V10a5.5 5.5 0 0 1 11 0v5.5M3 15.5h16M9 19h4" />
  </Icon>
);
export const SearchIcon: React.FC<P> = (p) => (
  <Icon {...p}>
    <path d="M10 16a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM14.5 14.5l4 4" />
  </Icon>
);
export const MenuIcon: React.FC<P> = (p) => (
  <Icon {...p}>
    <path d="M3.5 6h15M3.5 11h15M3.5 16h15" />
  </Icon>
);
export const CloseIcon: React.FC<P> = (p) => (
  <Icon {...p}>
    <path d="m5.5 5.5 11 11M16.5 5.5l-11 11" />
  </Icon>
);
export const TodayIcon: React.FC<P> = (p) => (
  <Icon {...p}>
    <path d="M3.5 4.5h15v14h-15zM3.5 8.5h15M7 12.5h8M7 15.5h4" />
  </Icon>
);
export const JobsIcon: React.FC<P> = (p) => (
  <Icon {...p}>
    <path d="M3.5 7.5h15v11h-15zM8 7.5v-3h6v3M3.5 12.5h15" />
  </Icon>
);
export const ApplicationsIcon: React.FC<P> = (p) => (
  <Icon {...p}>
    <path d="m3.5 11 15-7-4 14.5-4-5zM10.5 13.5l8-9.5" />
  </Icon>
);
export const HistoryIcon: React.FC<P> = (p) => (
  <Icon {...p}>
    <path d="M3.5 4.5h15v13h-15zM13 4.5v2M13 9v1.5M13 13v1.5" />
    <path d="M6.5 9h3M6.5 13h3" />
  </Icon>
);
export const MessagesIcon: React.FC<P> = (p) => (
  <Icon {...p}>
    <path d="M3.5 4.5h15v11h-8l-4 3.5v-3.5h-3z" />
  </Icon>
);
export const HiringIcon: React.FC<P> = (p) => (
  <Icon {...p}>
    <path d="M11 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM4 18.5c0-3 3-5 7-5s7 2 7 5" />
  </Icon>
);

/** The TalentSphere mark: a record, the perforation, and its signed counterfoil. */
export const BrandMark: React.FC<P> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <rect
      x="2"
      y="4"
      width="12"
      height="16"
      rx="2.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    />
    <rect x="17" y="2.75" width="6" height="18.5" rx="2" fill="var(--action-base)" />
  </svg>
);
