import type React from 'react';
import {
  ApplicationsIcon,
  HiringIcon,
  HistoryIcon,
  JobsIcon,
  MessagesIcon,
  TodayIcon,
} from './ui/Icons.js';

export interface NavItem {
  label: string;
  path: string;
  testId: string;
  icon?: React.FC<{ size?: number }>;
}

const HIRING_ROLES = ['recruiter', 'hiring_manager', 'platform_admin'];

const dashboard = {
  label: 'Dashboard',
  path: '/dashboard',
  testId: 'nav-dashboard',
  icon: TodayIcon,
};
const jobs = { label: 'Jobs', path: '/jobs', testId: 'nav-jobs', icon: JobsIcon };
const messages = {
  label: 'Messages',
  path: '/messages',
  testId: 'nav-messages',
  icon: MessagesIcon,
};

const PUBLIC: NavItem[] = [jobs, { label: 'Pricing', path: '/checkout', testId: 'nav-checkout' }];

const CANDIDATE: NavItem[] = [
  dashboard,
  jobs,
  {
    label: 'Applications',
    path: '/applications',
    testId: 'nav-applications',
    icon: ApplicationsIcon,
  },
  { label: 'Work history', path: '/evidence', testId: 'nav-evidence', icon: HistoryIcon },
  messages,
];

const HIRING: NavItem[] = [
  dashboard,
  { label: 'Hiring', path: '/hiring', testId: 'nav-hiring', icon: HiringIcon },
  jobs,
  messages,
];

/** Used less often, but reachable by pointer everywhere (GAP-061). */
const MORE: NavItem[] = [
  { label: 'Portfolio', path: '/portfolio', testId: 'nav-portfolio' },
  { label: 'Resumes', path: '/resumes', testId: 'nav-resumes' },
  { label: 'Network', path: '/network', testId: 'nav-network' },
  { label: 'Learning', path: '/learning', testId: 'nav-learning' },
  { label: 'Challenges', path: '/assessments', testId: 'nav-assessments' },
];

const ACCOUNT: NavItem[] = [
  { label: 'Profile', path: '/profile', testId: 'nav-profile' },
  { label: 'Settings', path: '/settings', testId: 'nav-settings' },
];

/**
 * A suspended or banned account reaches only its own profile: password, other
 * devices, export and deletion (K-14). The API refuses every other page.
 */
const RESTRICTED: NavItem[] = [
  dashboard,
  { label: 'Profile', path: '/profile', testId: 'nav-restricted-profile' },
];

export interface Destinations {
  main: NavItem[];
  more: NavItem[];
  account: NavItem[];
}

export function destinationsFor(who: {
  signedIn: boolean;
  restricted: boolean;
  roles: string[];
}): Destinations {
  if (!who.signedIn) return { main: PUBLIC, more: [], account: [] };
  if (who.restricted) return { main: RESTRICTED, more: [], account: [] };
  const hiring = who.roles.some((r) => HIRING_ROLES.includes(r));
  const more = who.roles.includes('platform_admin')
    ? [...MORE, { label: 'Admin', path: '/admin', testId: 'nav-admin' }]
    : MORE;
  return { main: hiring ? HIRING : CANDIDATE, more, account: ACCOUNT };
}

export const isCurrent = (pathname: string, path: string) =>
  pathname === path || pathname.startsWith(`${path}/`);
