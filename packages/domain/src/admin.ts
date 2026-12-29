/**
 * TalentSphere Platform Administration & Governance Domain
 * Features: F-17, F-35, BR-06, BR-28, BR-29, BR-067, BR-068
 */

import { DomainError } from './core.js';
import crypto from 'node:crypto';

export type AdminUserStatus = 'active' | 'suspended' | 'deactivated';
export type SystemHealthStatus = 'healthy' | 'degraded' | 'maintenance' | 'not_configured';

export interface AdminAuditLog {
  id: string;
  eventName: string;
  actorId: string;
  targetId?: string;
  targetType?: string;
  metadata: Record<string, unknown>;
  createdAt: string;
}

export interface FeatureFlag {
  key: string;
  enabled: boolean;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SystemDiagnostics {
  status: SystemHealthStatus;
  database: 'connected' | 'disconnected';
  queue: 'operational' | 'paused' | 'degraded';
  inMaintenance: boolean;
  uptimeSeconds: number;
  registeredUsersCount: number;
  activeJobsCount: number;
  /** How long the longest-waiting background job has been due, in seconds. */
  oldestWaitingJobSeconds: number;
  /** Background jobs that ran out of attempts and need a person. */
  deadJobsCount: number;
  evaluatedAt: string;
}

/** BR-06: whether these roles include platform_admin (the one admin role, GAP-043). */
export function isPlatformAdmin(roles: readonly string[] | undefined): boolean {
  return roles?.includes('platform_admin') ?? false;
}

/**
 * BR-06: Asserts that caller holds platform_admin credentials.
 */
export function assertPlatformAdmin(roles: string[]): void {
  // 'admin' is not a platform role (ROLE_VALUES); only platform_admin passes (GAP-043).
  if (!isPlatformAdmin(roles)) {
    throw new DomainError(
      'FORBIDDEN',
      'Access denied. Platform Admin privileges required (BR-06).'
    );
  }
}

/**
 * BR-29: an administrator cannot remove their own platform_admin role
 * (governance lockout), the same anti-lockout rule as status changes.
 */
export function validateAdminRoleChange(
  actorId: string,
  target: { id: string; roles: readonly string[] },
  newRoles: readonly string[]
): void {
  if (target.id === actorId && isPlatformAdmin(target.roles) && !isPlatformAdmin(newRoles)) {
    throw new DomainError(
      'POLICY_VIOLATION',
      'Administrators cannot remove their own platform_admin role (governance lockout).'
    );
  }
}

/**
 * BR-068: whether this change makes somebody a platform admin. It takes two
 * admins, because the new one could confirm a ban with the first (GAP-375).
 */
export function grantsPlatformAdmin(
  currentRoles: readonly string[],
  newRoles: readonly string[]
): boolean {
  return isPlatformAdmin(newRoles) && !isPlatformAdmin(currentRoles);
}

/**
 * BR-28: Computes system health status distinguishing live, degraded, and maintenance states.
 */
export function computeSystemHealth(params: {
  dbConnected: boolean;
  queueOperational: boolean;
  inMaintenance: boolean;
}): SystemHealthStatus {
  if (params.inMaintenance) {
    return 'maintenance';
  }
  if (!params.dbConnected || !params.queueOperational) {
    return 'degraded';
  }
  return 'healthy';
}

/**
 * BR-29 & BR-068: Validates user status modifications.
 * Prevents self-suspension to avoid administrative lockout. One admin may only
 * suspend an active account or reactivate one: a ban goes through a report and
 * two admins, and a suspension must not replace it (GAP-320). Lifting a ban
 * takes two admins too, which the route checks.
 */
export function validateUserStatusTransition(
  currentStatus: string,
  newStatus: 'active' | 'suspended',
  actorId: string,
  targetUserId: string
): void {
  if (!['active', 'suspended'].includes(newStatus)) {
    throw new DomainError('VALIDATION_FAILED', `Invalid user status: ${newStatus}`);
  }

  if (actorId === targetUserId && newStatus === 'suspended') {
    throw new DomainError(
      'POLICY_VIOLATION',
      'Administrators cannot suspend their own account to prevent governance lockout.'
    );
  }

  if (newStatus === 'suspended' && currentStatus !== 'active') {
    throw new DomainError(
      'INVALID_STATE_TRANSITION',
      'Only an active account can be suspended. This one is already restricted.'
    );
  }
}

/**
 * Updates a feature flag state with updated audit timestamp.
 */
export function updateFeatureFlagState(
  current: FeatureFlag,
  enabled: boolean,
  description?: string,
  nowIso: string = new Date().toISOString()
): FeatureFlag {
  return {
    ...current,
    enabled,
    description: description !== undefined ? description : current.description,
    updatedAt: nowIso,
  };
}

/**
 * Features parked by decision TPD-04 (docs/product/PRD.md §8, "Parked
 * features"). Their code and tests stay; their
 * routes answer 404 wherever the feature is off.
 */
export const PARKED_FEATURES = {
  FEATURE_BEHAVIORAL_SCORING:
    'Candidate-level behavioral scoring, talent segmentation and career transition probability (SSOT Amendment E)',
  FEATURE_REPUTATION: 'Reputation engine and activity contribution scores',
  FEATURE_GAMIFICATION: 'XP ledger, badges and leaderboard',
  FEATURE_MARKET_INSIGHTS:
    'Salary benchmarks and reports, career benchmarks and pathways, skill forecasts and learning impact computed from in-memory data',
  // Parked on 2026-12-02 (GAP-040, TPD-03 "real or hidden"): in-memory
  // modules with no screen. Each returns when it is durable and has one.
  FEATURE_HIRING_EXTRAS:
    'Interviews, job templates, talent pools, application feedback, referrals and warm introductions (in memory, no screen)',
  FEATURE_COMMUNITY: 'Alumni networks and peer skill endorsements (in memory, no screen)',
  FEATURE_AI_ASSISTANT:
    'Career assistant chat and conversations, a local heuristic with no model provider (in memory, no screen)',
  FEATURE_PRODUCT_ANALYTICS: 'Product analytics events and KPIs (in memory, no screen)',
  // Parked on 2026-12-24 (GAP-326): F-09 is not accepted, and a request showed the
  // name and headline of a private profile.
  FEATURE_CONNECTIONS: 'Professional connections (F-09; its screens are hidden, ADR-051)',
  FEATURE_SEARCH_HISTORY:
    'Saved search history; while parked, searches are not recorded (in memory, no screen)',
} as const;

export type ParkedFeatureKey = keyof typeof PARKED_FEATURES;

/**
 * A parked feature is on only where someone chose it: a stored flag decides.
 * With no stored flag it is off in deployed environments (staging, production)
 * and on in development and tests, so its existing tests keep running.
 */
export function isParkedFeatureEnabled(
  stored: Pick<FeatureFlag, 'enabled'> | undefined,
  deployed: boolean
): boolean {
  return stored ? stored.enabled : !deployed;
}

/**
 * BR-067: Creates an immutable administrative audit log record.
 */
export function createAdminAuditLog(params: {
  eventName: string;
  actorId: string;
  targetId?: string;
  targetType?: string;
  metadata?: Record<string, unknown>;
  nowIso?: string;
}): AdminAuditLog {
  const now = params.nowIso || new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    eventName: params.eventName,
    actorId: params.actorId,
    targetId: params.targetId,
    targetType: params.targetType,
    metadata: params.metadata || {},
    createdAt: now,
  };
}

/** Account-security events kept in the durable audit trail (GAP-005). */
export type AccountSecurityEvent =
  'auth.password_changed' | 'auth.password_reset' | 'auth.signed_out_other_sessions';

/**
 * The audit row for a change a person makes to their own account's security
 * (GAP-005). It names the event and the account only: no password, hash,
 * token, email address or IP address is recorded.
 */
export function accountSecurityAudit(
  eventName: AccountSecurityEvent,
  userId: string,
  nowIso?: string
): AdminAuditLog {
  return createAdminAuditLog({
    eventName,
    actorId: userId,
    targetId: userId,
    targetType: 'user',
    nowIso,
  });
}

/**
 * The audit row for one step of a moderation case (GAP-305, BR-067, BR-068). The
 * report and the appeal hold only their latest state; these rows keep who moved
 * it, both admins of a ban, and the action that an accepted appeal undid. No
 * reason or note is copied: those stay on the report and the appeal.
 */
export function moderationAudit(
  step: 'ban_proposed' | 'status_changed' | 'decided' | 'appeal_decided',
  actorId: string,
  reportId: string,
  metadata: Record<string, string | undefined>
): AdminAuditLog {
  return createAdminAuditLog({
    eventName: `moderation.${step}`,
    actorId,
    targetId: reportId,
    targetType: 'moderation_report',
    metadata: Object.fromEntries(Object.entries(metadata).filter(([, value]) => value)),
  });
}

/**
 * The audit row for one move of an application through the hiring pipeline
 * (CA-15, ADR-038): who moved it, and from which state to which. The audit
 * row holds no free text. Only a rejection reason is kept, on the application
 * (`rejectionReason`); a note sent with any other move is not stored. The
 * withdrawals made by account erasure write no row, so that the erased
 * person's id is not kept in the trail.
 */
export function applicationMoveAudit(
  actorId: string,
  applicationId: string,
  fromStatus: string,
  toStatus: string,
  nowIso?: string
): AdminAuditLog {
  return createAdminAuditLog({
    eventName: 'application.status_changed',
    actorId,
    targetId: applicationId,
    targetType: 'application',
    metadata: { fromStatus, toStatus },
    nowIso,
  });
}
