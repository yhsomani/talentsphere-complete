/**
 * Account Settings, Privacy Controls & GDPR/DPDP Erasure Domain
 * Features: F-15, §31 Privacy & Compliance, BR-06, BR-242
 */

import { DomainError, type User, type Profile } from './core.js';
import crypto from 'node:crypto';

export type ThemePreference = 'light' | 'dark' | 'system';
export type ProfileVisibility = 'public' | 'connections_only' | 'recruiters_only' | 'private';
export type DirectMessagePreference = 'everyone' | 'connections_only' | 'none';
export type DigestFrequency = 'realtime' | 'daily' | 'weekly' | 'none';

export interface UserSettings {
  userId: string;
  theme: ThemePreference;
  language: string;
  timezone: string;
  profileVisibility: ProfileVisibility;
  showEmail: boolean;
  showActivity: boolean;
  allowConnectionRequests: boolean;
  allowDirectMessages: DirectMessagePreference;
  searchEngineIndexing: boolean;
  emailNotifications: boolean;
  pushNotifications: boolean;
  marketingEmails: boolean;
  digestFrequency: DigestFrequency;
  twoFactorEnabled: boolean;
  aiDataUsageConsent: boolean;
  createdAt: string;
  updatedAt: string;
}

export type ErasureRequestStatus =
  'pending' | 'grace_period' | 'processing' | 'completed' | 'cancelled';

export interface DataErasureRequest {
  id: string;
  userId: string;
  status: ErasureRequestStatus;
  reason?: string;
  gracePeriodEndsAt: string;
  confirmedAt?: string;
  cancelledAt?: string;
  completedAt?: string;
  anonymizedHash?: string;
  createdAt: string;
  updatedAt: string;
}

export type ExportFormat = 'json' | 'csv';
export type ExportStatus = 'pending' | 'processing' | 'completed' | 'failed';

export interface DataExportRequest {
  id: string;
  userId: string;
  status: ExportStatus;
  format: ExportFormat;
  downloadUrl?: string;
  expiresAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DataExportPayload {
  exportMetadata: {
    version: string;
    exportedAt: string;
    subjectId: string;
    compliance: string[];
  };
  account: {
    id: string;
    email: string;
    roles: string[];
    status: string;
    createdAt: string;
  };
  profile: Partial<Profile>;
  settings: Partial<UserSettings>;
  evidence: Array<Record<string, unknown>>;
  applications: Array<Record<string, unknown>>;
  resumes: Array<Record<string, unknown>>;
  portfolio: Array<Record<string, unknown>>;
  gamification?: Record<string, unknown>;
  /** Roles the person listed, with how each was verified (gap G-20). */
  workHistory: Array<Record<string, unknown>>;
  /** References the person asked for, and the answers given. */
  referencesRequested: Array<Record<string, unknown>>;
  /** References the person gave others while signed in. */
  referencesGiven: Array<Record<string, unknown>>;
  /** Messages the person wrote. */
  messagesSent: Array<Record<string, unknown>>;
  notifications: Array<Record<string, unknown>>;
  /** Missing when the person never opened or changed them. */
  notificationPreferences?: Record<string, unknown>;
  /** Skills the person tracks for freshness (GAP-213). */
  skillFreshness: Array<Record<string, unknown>>;
  /** Résumé exports made from the person's résumés, including deleted ones (GAP-213). */
  resumeExports: Array<Record<string, unknown>>;
  /** Jobs the person saved. (export completeness, ADR-043) */
  savedJobs: Array<Record<string, unknown>>;
  /** Searches the person saved. (export completeness, ADR-043) */
  savedSearches: Array<Record<string, unknown>>;
  /** Job alerts sent to the person. (export completeness, ADR-043) */
  jobAlerts: Array<Record<string, unknown>>;
  /** The career goal the person set. (export completeness, ADR-043) */
  careerGoals: Array<Record<string, unknown>>;
  /** Connection requests sent or received. (export completeness, ADR-043) */
  connections: Array<Record<string, unknown>>;
  /** Files the person uploaded (metadata; the bytes are downloaded from Files). (export completeness, ADR-043) */
  files: Array<Record<string, unknown>>;
  /** Unsent application drafts. (export completeness, ADR-043) */
  applicationDrafts: Array<Record<string, unknown>>;
  /** Course enrolments and the certificates issued for them. (export completeness, ADR-043) */
  courseEnrollments: Array<Record<string, unknown>>;
  /** Challenge and assessment sessions. (export completeness, ADR-043) */
  assessments: Array<Record<string, unknown>>;
  /** Imports of the person's data from other services. (export completeness, ADR-043) */
  imports: Array<Record<string, unknown>>;
  /** Organizations the person belongs to, with their role. (export completeness, ADR-043) */
  organizationMemberships: Array<Record<string, unknown>>;
  /** Subscription and invoices. (export completeness, ADR-043) */
  billing: Array<Record<string, unknown>>;
  /** Erasure requests and their state. (export completeness, ADR-043) */
  erasureRequests: Array<Record<string, unknown>>;
  /** Sign-in attempts of the last 90 days (BR-277). */
  signInHistory: Array<Record<string, unknown>>;
  /** Safety reports the person filed, without the moderator or their note (GAP-233). */
  reportsFiled: Array<Record<string, unknown>>;
  /** Appeals the person wrote, without the moderator or their note (ADR-056). */
  appealsWritten: Array<Record<string, unknown>>;
}

/**
 * ADR-024 (SSOT DOR-017): both erasure clocks start at the request. The
 * person can cancel for 14 days; erasure must be complete by day 30, inside
 * the GDPR's one month (Art. 12(3)).
 */
export const GDPR_GRACE_PERIOD_DAYS = 14;
export const ERASURE_COMPLETION_DAYS = 30;

const DAY_MS = 24 * 60 * 60 * 1000;

/** The latest moment an erasure request may be completed (ADR-024). */
export function erasureCompleteBy(request: Pick<DataErasureRequest, 'createdAt'>): string {
  return new Date(
    new Date(request.createdAt).getTime() + ERASURE_COMPLETION_DAYS * DAY_MS
  ).toISOString();
}

/**
 * Initializes default user settings with privacy-by-design baseline.
 */
export function createDefaultUserSettings(userId: string): UserSettings {
  const now = new Date().toISOString();
  return {
    userId,
    theme: 'system',
    language: 'en',
    timezone: 'UTC',
    profileVisibility: 'public',
    showEmail: false,
    showActivity: true,
    allowConnectionRequests: true,
    allowDirectMessages: 'everyone',
    searchEngineIndexing: false,
    emailNotifications: true,
    pushNotifications: true,
    marketingEmails: false,
    digestFrequency: 'daily',
    twoFactorEnabled: false,
    aiDataUsageConsent: false,
    createdAt: now,
    updatedAt: now,
  };
}

/**
 * Settings as the person sees them (C-25). Profile visibility has one source
 * of truth, the profile's `privacy`; the settings row's own copy is shown only
 * when there is no profile.
 */
export function withProfileVisibility(
  settings: UserSettings,
  profile: Pick<Profile, 'privacy'> | undefined
): UserSettings {
  return profile ? { ...settings, profileVisibility: profile.privacy } : settings;
}

/**
 * Validates and updates user settings.
 */
export function updateUserSettings(
  current: UserSettings,
  updates: Partial<UserSettings>
): UserSettings {
  if (updates.theme && !['light', 'dark', 'system'].includes(updates.theme)) {
    throw new DomainError('VALIDATION_FAILED', `Invalid theme: ${updates.theme}`);
  }

  if (
    updates.profileVisibility &&
    !['public', 'connections_only', 'recruiters_only', 'private'].includes(
      updates.profileVisibility
    )
  ) {
    throw new DomainError(
      'VALIDATION_FAILED',
      `Invalid profile visibility: ${updates.profileVisibility}`
    );
  }

  if (
    updates.allowDirectMessages &&
    !['everyone', 'connections_only', 'none'].includes(updates.allowDirectMessages)
  ) {
    throw new DomainError(
      'VALIDATION_FAILED',
      `Invalid direct message preference: ${updates.allowDirectMessages}`
    );
  }

  if (
    updates.digestFrequency &&
    !['realtime', 'daily', 'weekly', 'none'].includes(updates.digestFrequency)
  ) {
    throw new DomainError(
      'VALIDATION_FAILED',
      `Invalid digest frequency: ${updates.digestFrequency}`
    );
  }

  return {
    ...current,
    ...updates,
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Initiates an account erasure request with a 14-day cancel window (GDPR Art 17, ADR-024).
 */
export function requestAccountErasure(
  userId: string,
  reason?: string,
  nowIso: string = new Date().toISOString()
): DataErasureRequest {
  const requestDate = new Date(nowIso);
  const gracePeriodEnd = new Date(requestDate.getTime() + GDPR_GRACE_PERIOD_DAYS * DAY_MS);

  return {
    id: crypto.randomUUID(),
    userId,
    status: 'grace_period',
    reason,
    gracePeriodEndsAt: gracePeriodEnd.toISOString(),
    createdAt: nowIso,
    updatedAt: nowIso,
  };
}

/**
 * ADR-024: a request whose 14-day cancel window has ended is carried out by
 * the scheduled sweep, which has until day 30. A 'processing' request is an
 * interrupted run and is always due, so it is resumed.
 */
export function isErasureDue(request: DataErasureRequest, nowIso: string): boolean {
  if (request.status === 'processing') return true;
  if (request.status !== 'grace_period' && request.status !== 'pending') return false;
  return Date.parse(request.gracePeriodEndsAt) <= Date.parse(nowIso);
}

/**
 * Cancels a pending account erasure request if still within the 14-day cancel window.
 */
export function cancelAccountErasure(
  request: DataErasureRequest,
  nowIso: string = new Date().toISOString()
): DataErasureRequest {
  if (request.status === 'completed') {
    throw new DomainError(
      'INVALID_STATE_TRANSITION',
      'Cannot cancel an erasure request that has already been completed.'
    );
  }

  if (request.status === 'cancelled') {
    throw new DomainError('INVALID_STATE_TRANSITION', 'Erasure request is already cancelled.');
  }

  if (request.status === 'processing') {
    throw new DomainError(
      'INVALID_STATE_TRANSITION',
      'Account erasure has started and cannot be cancelled.'
    );
  }

  const currentDate = new Date(nowIso);
  const graceEnd = new Date(request.gracePeriodEndsAt);

  if (currentDate.getTime() > graceEnd.getTime()) {
    throw new DomainError(
      'POLICY_VIOLATION',
      'Grace period has expired. Account erasure is processing and cannot be cancelled.'
    );
  }

  return {
    ...request,
    status: 'cancelled',
    cancelledAt: nowIso,
    updatedAt: nowIso,
  };
}

export interface LogicalAnonymizationResult {
  anonymizedUser: User;
  anonymizedProfile: Profile;
  anonymizedHash: string;
  completedAt: string;
}

/**
 * Executes §31.4 Logical Anonymization & Severance Pattern:
 * 1. Rewrites user email and name to non-identifying cryptographic placeholders.
 * 2. Clears biography, headline, avatar, and personal traits.
 * 3. Preserves immutable relational links for certificates, badges, and verified records.
 * 4. Never hard-deletes rows referenced by ledger aggregates.
 */
export function executeLogicalAnonymization(
  user: User,
  profile: Profile,
  nowIso: string = new Date().toISOString()
): LogicalAnonymizationResult {
  const anonymizedHash = crypto
    .createHash('sha256')
    .update(`${user.id}:${user.email}:${nowIso}`)
    .digest('hex');

  const shortHash = anonymizedHash.slice(0, 12);
  const anonymizedEmail = `anonymized_${shortHash}@talentsphere.local`;

  const anonymizedUser: User = {
    ...user,
    email: anonymizedEmail,
    status: 'deactivated',
    updatedAt: nowIso,
  };

  const anonymizedProfile: Profile = {
    ...profile,
    fullName: 'Anonymized User',
    headline: undefined,
    bio: undefined,
    location: undefined,
    avatarUrl: undefined,
    privacy: 'private',
    updatedAt: nowIso,
  };

  return {
    anonymizedUser,
    anonymizedProfile,
    anonymizedHash,
    completedAt: nowIso,
  };
}

/**
 * Compiles a partial JSON data snapshot, excluding authentication secrets.
 * Full statutory portability needs durable coverage of every account module;
 * this helper is not evidence of regulatory certification or completeness.
 */
export function compileDataExportArchive(params: {
  user: User;
  profile: Profile;
  settings: UserSettings;
  evidence?: Array<Record<string, unknown>>;
  applications?: Array<Record<string, unknown>>;
  resumes?: Array<Record<string, unknown>>;
  portfolio?: Array<Record<string, unknown>>;
  gamification?: Record<string, unknown>;
  workHistory?: Array<Record<string, unknown>>;
  referencesRequested?: Array<Record<string, unknown>>;
  referencesGiven?: Array<Record<string, unknown>>;
  messagesSent?: Array<Record<string, unknown>>;
  notifications?: Array<Record<string, unknown>>;
  notificationPreferences?: Record<string, unknown>;
  skillFreshness?: Array<Record<string, unknown>>;
  resumeExports?: Array<Record<string, unknown>>;
  savedJobs?: Array<Record<string, unknown>>;
  savedSearches?: Array<Record<string, unknown>>;
  jobAlerts?: Array<Record<string, unknown>>;
  careerGoals?: Array<Record<string, unknown>>;
  connections?: Array<Record<string, unknown>>;
  files?: Array<Record<string, unknown>>;
  applicationDrafts?: Array<Record<string, unknown>>;
  courseEnrollments?: Array<Record<string, unknown>>;
  assessments?: Array<Record<string, unknown>>;
  imports?: Array<Record<string, unknown>>;
  organizationMemberships?: Array<Record<string, unknown>>;
  billing?: Array<Record<string, unknown>>;
  erasureRequests?: Array<Record<string, unknown>>;
  signInHistory?: Array<Record<string, unknown>>;
  reportsFiled?: Array<Record<string, unknown>>;
  appealsWritten?: Array<Record<string, unknown>>;
  nowIso?: string;
}): DataExportPayload {
  const now = params.nowIso || new Date().toISOString();

  return {
    exportMetadata: {
      version: '1.0.0',
      exportedAt: now,
      subjectId: params.user.id,
      // No compliance claims without actual end-to-end data coverage and legal review.
      compliance: [],
    },
    account: {
      id: params.user.id,
      email: params.user.email,
      roles: params.user.roles,
      status: params.user.status,
      createdAt: params.user.createdAt,
    },
    profile: {
      id: params.profile.id,
      fullName: params.profile.fullName,
      headline: params.profile.headline,
      bio: params.profile.bio,
      location: params.profile.location,
      avatarUrl: params.profile.avatarUrl,
      privacy: params.profile.privacy,
      createdAt: params.profile.createdAt,
      updatedAt: params.profile.updatedAt,
    },
    settings: params.settings,
    evidence: params.evidence || [],
    applications: params.applications || [],
    resumes: params.resumes || [],
    portfolio: params.portfolio || [],
    gamification: params.gamification,
    workHistory: params.workHistory || [],
    referencesRequested: params.referencesRequested || [],
    referencesGiven: params.referencesGiven || [],
    messagesSent: params.messagesSent || [],
    notifications: params.notifications || [],
    notificationPreferences: params.notificationPreferences,
    skillFreshness: params.skillFreshness || [],
    resumeExports: params.resumeExports || [],
    savedJobs: params.savedJobs || [],
    savedSearches: params.savedSearches || [],
    jobAlerts: params.jobAlerts || [],
    careerGoals: params.careerGoals || [],
    connections: params.connections || [],
    files: params.files || [],
    applicationDrafts: params.applicationDrafts || [],
    courseEnrollments: params.courseEnrollments || [],
    assessments: params.assessments || [],
    imports: params.imports || [],
    organizationMemberships: params.organizationMemberships || [],
    billing: params.billing || [],
    erasureRequests: params.erasureRequests || [],
    signInHistory: params.signInHistory || [],
    reportsFiled: params.reportsFiled || [],
    appealsWritten: params.appealsWritten || [],
  };
}
