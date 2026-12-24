import { DomainError } from './core.js';
import { CASE_TEXT_YEARS, yearsBefore } from './retention.js';

export type ModerationTargetType =
  'user' | 'job' | 'message' | 'evidence' | 'review' | 'portfolio_project';

export type ModerationReason =
  | 'spam'
  | 'harassment'
  | 'fraud'
  | 'inappropriate'
  | 'intellectual_property'
  | 'security_violation'
  | 'other';

export type ModerationReportStatus = 'pending' | 'under_review' | 'resolved' | 'dismissed';

export type ModerationSeverity = 'low' | 'medium' | 'high' | 'critical';

export type ModerationAction =
  'none' | 'warning' | 'content_removed' | 'user_suspended' | 'user_banned' | 'dismissed';

export type ModerationAppealStatus = 'pending' | 'under_review' | 'upheld' | 'denied';

export interface ModerationReport {
  id: string;
  reporterId: string;
  targetType: ModerationTargetType;
  targetId: string;
  reason: ModerationReason;
  details?: string;
  status: ModerationReportStatus;
  severity: ModerationSeverity;
  actionTaken: ModerationAction;
  resolvedBy?: string;
  resolvedAt?: string;
  resolutionNotes?: string;
  appealEligibleUntil?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * A report as the person who filed it may read it, on the site and in their data
 * export: the outcome, but not who decided or the note on the decision, which is
 * for the person it is about (GAP-327).
 */
export function reportForReporter({
  resolvedBy: _resolvedBy,
  resolutionNotes: _resolutionNotes,
  ...rest
}: ModerationReport): Omit<ModerationReport, 'resolvedBy' | 'resolutionNotes'> {
  return rest;
}

export interface ModerationAppeal {
  id: string;
  reportId: string;
  appellantId: string;
  reason: string;
  status: ModerationAppealStatus;
  reviewedBy?: string;
  reviewedAt?: string;
  decisionNotes?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * An appeal as the person who wrote it gets it in their data export: their words
 * and the outcome, but not who decided or the note, which the site does not show.
 */
export function appealForAppellant({
  reviewedBy: _reviewedBy,
  decisionNotes: _decisionNotes,
  ...rest
}: ModerationAppeal): Omit<ModerationAppeal, 'reviewedBy' | 'decisionNotes'> {
  return rest;
}

export interface ContentScanResult {
  isFlagged: boolean;
  score: number; // 0.0 to 1.0 (abuse risk score)
  matchedCategories: string[];
  suggestedAction: 'allow' | 'flag_for_review' | 'block';
  reason?: string;
}

// Banned patterns for automated abuse screening (BR-125)
const ABUSIVE_PATTERNS = [
  {
    regex: /\b(crypto\s+investment|guaranteed\s+returns|send\s+eth|wire\s+funds)\b/i,
    category: 'financial_scam',
    severity: 'critical',
  },
  {
    regex: /\b(hacked|exploit|phishing|stolen\s+credentials|dumped\s+database)\b/i,
    category: 'security_violation',
    severity: 'critical',
  },
  {
    regex: /\b(viagra|cialis|free\s+money|click\s+here\s+now|earn\s+\$?\d{4,}\s+daily)\b/i,
    category: 'spam',
    severity: 'high',
  },
  {
    regex: /\b(idiot|moron|loser|kill\s+yourself|die\s+in\s+a\s+fire)\b/i,
    category: 'harassment',
    severity: 'high',
  },
];

/**
 * Scans user-generated content for abuse, scam, or security violations prior to publication (BR-125).
 */
export function scanContentForAbuse(text: string): ContentScanResult {
  if (!text || text.trim().length === 0) {
    return {
      isFlagged: false,
      score: 0.0,
      matchedCategories: [],
      suggestedAction: 'allow',
    };
  }

  const matchedCategories: string[] = [];
  let maxSeverityScore = 0.0;

  for (const pattern of ABUSIVE_PATTERNS) {
    if (pattern.regex.test(text)) {
      matchedCategories.push(pattern.category);
      if (pattern.severity === 'critical') {
        maxSeverityScore = Math.max(maxSeverityScore, 0.95);
      } else if (pattern.severity === 'high') {
        maxSeverityScore = Math.max(maxSeverityScore, 0.75);
      } else {
        maxSeverityScore = Math.max(maxSeverityScore, 0.5);
      }
    }
  }

  if (maxSeverityScore >= 0.9) {
    return {
      isFlagged: true,
      score: maxSeverityScore,
      matchedCategories,
      suggestedAction: 'block',
      reason: `Content blocked due to high-risk detected patterns: ${matchedCategories.join(', ')}`,
    };
  }

  if (maxSeverityScore >= 0.5) {
    return {
      isFlagged: true,
      score: maxSeverityScore,
      matchedCategories,
      suggestedAction: 'flag_for_review',
      reason: `Content flagged for moderator review: ${matchedCategories.join(', ')}`,
    };
  }

  return {
    isFlagged: false,
    score: 0.0,
    matchedCategories: [],
    suggestedAction: 'allow',
  };
}

export interface CreateModerationReportParams {
  id?: string;
  reporterId: string;
  targetType: ModerationTargetType;
  targetId: string;
  reason: ModerationReason;
  details?: string;
  existingReports: ModerationReport[];
}

/**
 * Creates a new Trust & Safety report.
 * Enforces anti-self reporting and duplicate active report constraints.
 */
/** Reports one account may have awaiting a decision at once. */
export const MAX_OPEN_REPORTS_PER_REPORTER = 25;

export function createModerationReport(params: CreateModerationReportParams): ModerationReport {
  // Anti-self reporting invariant: user cannot report themselves
  if (params.targetType === 'user' && params.reporterId === params.targetId) {
    throw new DomainError('VALIDATION_FAILED', 'You cannot report your own profile.');
  }

  // Prevent duplicate active reports for the same target by the same reporter
  const activeExisting = params.existingReports.find(
    (r) =>
      r.reporterId === params.reporterId &&
      r.targetType === params.targetType &&
      r.targetId === params.targetId &&
      (r.status === 'pending' || r.status === 'under_review')
  );

  if (activeExisting) {
    throw new DomainError(
      'CONFLICT',
      'You already have an active report under review for this entity.'
    );
  }

  // One account cannot bury the moderator queue: a cap on reports still open.
  const open = params.existingReports.filter(
    (r) =>
      r.reporterId === params.reporterId && (r.status === 'pending' || r.status === 'under_review')
  ).length;
  if (open >= MAX_OPEN_REPORTS_PER_REPORTER) {
    throw new DomainError(
      'RATE_LIMIT_EXCEEDED',
      `You have ${MAX_OPEN_REPORTS_PER_REPORTER} reports waiting for review. Wait for a decision before reporting more.`
    );
  }

  // Determine initial severity based on reason
  let severity: ModerationSeverity = 'medium';
  if (params.reason === 'fraud' || params.reason === 'security_violation') {
    severity = 'high';
  } else if (params.reason === 'harassment') {
    severity = 'high';
  } else if (params.reason === 'spam') {
    severity = 'low';
  }

  const now = new Date().toISOString();
  return {
    id: params.id || crypto.randomUUID(),
    reporterId: params.reporterId,
    targetType: params.targetType,
    targetId: params.targetId,
    reason: params.reason,
    details: params.details?.trim(),
    status: 'pending',
    severity,
    actionTaken: 'none',
    createdAt: now,
    updatedAt: now,
  };
}

/**
 * Asserts that the actor holds moderator or platform_admin authority.
 */
export function assertModeratorAuthority(roles: string[]): void {
  if (!roles.includes('moderator') && !roles.includes('platform_admin')) {
    throw new DomainError(
      'FORBIDDEN',
      'Access denied. Moderator or Platform Admin privileges required.'
    );
  }
}

/**
 * Nobody decides their own case (Q1-04): not a report they filed or that is
 * about them or their content (`isSubject`, which the caller knows).
 */
export function assertNotOwnModerationCase(
  report: ModerationReport,
  actorId: string,
  isSubject: boolean
): void {
  if (report.reporterId === actorId) {
    throw new DomainError('FORBIDDEN', 'You cannot decide a report you filed.');
  }
  if (isSubject) {
    throw new DomainError('FORBIDDEN', 'You cannot decide a report about you or your content.');
  }
}

/**
 * Who may decide an appeal, on top of the report rule: not the person who made
 * the decision, not the appellant, and only a platform admin may lift a ban,
 * which took two of them to impose (BR-068).
 */
export function assertMayDecideAppeal(params: {
  report: ModerationReport;
  appeal: ModerationAppeal;
  decision: 'upheld' | 'denied';
  reviewer: { userId: string; roles: string[] };
  isSubject: boolean;
}): void {
  const { report, appeal, decision, reviewer } = params;
  assertModeratorAuthority(reviewer.roles);
  assertNotOwnModerationCase(report, reviewer.userId, params.isSubject);
  if (appeal.appellantId === reviewer.userId) {
    throw new DomainError('FORBIDDEN', 'You cannot decide your own appeal.');
  }
  if (report.resolvedBy === reviewer.userId) {
    throw new DomainError('FORBIDDEN', 'Someone else must review an appeal of your decision.');
  }
  if (
    decision === 'upheld' &&
    report.actionTaken === 'user_banned' &&
    !reviewer.roles.includes('platform_admin')
  ) {
    throw new DomainError('FORBIDDEN', 'Only a platform admin can lift a permanent ban.');
  }
}

/**
 * Transitions a moderation report status following canonical lifecycle (BR-34):
 * pending -> under_review -> resolved / dismissed.
 */
export function transitionReportStatus(
  report: ModerationReport,
  nextStatus: ModerationReportStatus,
  actor: { userId: string; roles: string[] }
): ModerationReport {
  assertModeratorAuthority(actor.roles);

  if (report.status === 'resolved' || report.status === 'dismissed') {
    throw new DomainError(
      'INVALID_STATE_TRANSITION',
      `Cannot transition report from terminal status "${report.status}".`
    );
  }

  if (report.status === 'pending' && nextStatus !== 'under_review' && nextStatus !== 'dismissed') {
    throw new DomainError(
      'INVALID_STATE_TRANSITION',
      `Report in "pending" status must move to "under_review" or "dismissed" before resolution.`
    );
  }

  const now = new Date().toISOString();
  return {
    ...report,
    status: nextStatus,
    updatedAt: now,
  };
}

/** What each action changes, by what the report is about. A warning is a decision the person can read. */
const ACTION_TARGETS: Partial<Record<ModerationAction, readonly ModerationTargetType[]>> = {
  content_removed: ['job'],
  user_suspended: ['user', 'message'],
  user_banned: ['user'],
};

/**
 * Refuses an action that would be recorded and change nothing (GAP-298), such as
 * removing the content of a report about a person: whoever sent it would
 * believe that something was done.
 */
export function assertActionHasEffect(
  targetType: ModerationTargetType,
  action: ModerationAction
): void {
  const targets = ACTION_TARGETS[action];
  if (targets && !targets.includes(targetType)) {
    throw new DomainError(
      'VALIDATION_FAILED',
      `The action "${action}" does nothing for a report about ${targetType === 'evidence' ? 'evidence' : `a ${targetType.replace('_', ' ')}`}. Record a warning, or take no action.`
    );
  }
}

export interface ResolveModerationReportParams {
  report: ModerationReport;
  action: ModerationAction;
  resolutionNotes: string;
  resolver: { userId: string; roles: string[] };
  secondApproverId?: string;
  secondApproverRoles?: string[];
}

/**
 * Resolves a moderation report with an enforcement action.
 * Enforces dual-human platform admin approval for permanent account bans (BR-068, WIT-008).
 * Opens a 14-day appeal window when enforcement actions are applied (WIT-013, BR-269).
 */
export function resolveModerationReport(params: ResolveModerationReportParams): ModerationReport {
  assertModeratorAuthority(params.resolver.roles);

  const { report, action, resolutionNotes, resolver, secondApproverId, secondApproverRoles } =
    params;

  if (report.status === 'resolved' || report.status === 'dismissed') {
    throw new DomainError(
      'INVALID_STATE_TRANSITION',
      `Report with ID "${report.id}" has already reached terminal status "${report.status}".`
    );
  }

  assertActionHasEffect(report.targetType, action);

  // Dual-human approval requirement for account termination / permanent bans (BR-068, WIT-008)
  if (action === 'user_banned') {
    if (!resolver.roles.includes('platform_admin')) {
      throw new DomainError(
        'FORBIDDEN',
        'Permanent account termination requires Platform Admin authority (BR-068).'
      );
    }
    if (!secondApproverId || !secondApproverRoles?.includes('platform_admin')) {
      throw new DomainError(
        'POLICY_VIOLATION',
        'Account termination requires dual Platform Admin approval to prevent unilateral lockout (BR-068, WIT-008).'
      );
    }
    if (secondApproverId === resolver.userId) {
      throw new DomainError(
        'POLICY_VIOLATION',
        'Dual approval requires two distinct Platform Admins; self-confirmation is prohibited.'
      );
    }
  }

  const now = new Date().toISOString();
  const terminalStatus: ModerationReportStatus =
    action === 'dismissed' || action === 'none' ? 'dismissed' : 'resolved';

  // Open 14-day appeal window if an enforcement action was taken
  let appealEligibleUntil: string | undefined;
  if (
    action === 'warning' ||
    action === 'content_removed' ||
    action === 'user_suspended' ||
    action === 'user_banned'
  ) {
    const fourteenDaysMs = 14 * 24 * 60 * 60 * 1000;
    appealEligibleUntil = new Date(Date.now() + fourteenDaysMs).toISOString();
  }

  return {
    ...report,
    status: terminalStatus,
    actionTaken: action,
    resolvedBy: resolver.userId,
    resolvedAt: now,
    resolutionNotes: resolutionNotes.trim(),
    appealEligibleUntil,
    updatedAt: now,
  };
}

/**
 * Is there nothing left to decide on this report? It has its decision, the time to
 * appeal has passed, and no appeal waits. Only then may the words of a reporter
 * who deleted their account go (BR-273).
 */
export function isReportCaseOver(
  report: ModerationReport,
  appeals: Iterable<ModerationAppeal>,
  nowIso: string
): boolean {
  if (report.status !== 'resolved' && report.status !== 'dismissed') return false;
  if (report.appealEligibleUntil && nowIso <= report.appealEligibleUntil) return false;
  for (const appeal of appeals) {
    if (appeal.reportId === report.id && appeal.status === 'pending') return false;
  }
  return true;
}

/**
 * True a year after a case ended (BR-280): the last of the decision, the end of
 * the time to appeal it, and the decision on the last appeal. Then the words of
 * the reporter and the appellant go, whether or not they still have an account.
 */
export function isCaseTextExpired(
  report: ModerationReport,
  appeals: Iterable<ModerationAppeal>,
  nowIso: string
): boolean {
  const all = [...appeals];
  if (!isReportCaseOver(report, all, nowIso)) return false;
  const ends = [
    report.resolvedAt ?? report.updatedAt,
    report.appealEligibleUntil ?? '',
    ...all.filter((a) => a.reportId === report.id).map((a) => a.reviewedAt ?? a.updatedAt),
  ];
  const over = yearsBefore(nowIso, CASE_TEXT_YEARS);
  return ends.every((end) => end < over);
}

/**
 * A suspension that a platform admin decides in the admin console, as a decided
 * report (GAP-320): the person reads the reason and can appeal it like any
 * other decision, and the admin who took it does not judge that appeal.
 */
export function suspendDirectly(params: {
  accountId: string;
  reason: string;
  admin: { userId: string; roles: string[] };
}): ModerationReport {
  return resolveModerationReport({
    report: createModerationReport({
      reporterId: params.admin.userId,
      targetType: 'user',
      targetId: params.accountId,
      reason: 'other',
      details: 'Suspended in the admin console.',
      existingReports: [],
    }),
    action: 'user_suspended',
    resolutionNotes: params.reason,
    resolver: params.admin,
  });
}

/**
 * Submits an appeal against an adverse moderation action within the eligible appeal window (WIT-013, BR-269).
 */
export function createModerationAppeal(
  report: ModerationReport,
  appellantId: string,
  reason: string,
  existingAppeals: ModerationAppeal[] = []
): ModerationAppeal {
  if (
    report.status !== 'resolved' ||
    report.actionTaken === 'none' ||
    report.actionTaken === 'dismissed'
  ) {
    throw new DomainError(
      'VALIDATION_FAILED',
      'Appeals can only be submitted against active enforcement actions.'
    );
  }

  if (!report.appealEligibleUntil || new Date().toISOString() > report.appealEligibleUntil) {
    throw new DomainError(
      'VALIDATION_FAILED',
      'The 14-day appeal window for this moderation action has expired (WIT-013).'
    );
  }

  const existing = existingAppeals.find(
    (a) => a.reportId === report.id && (a.status === 'pending' || a.status === 'under_review')
  );
  if (existing) {
    throw new DomainError(
      'CONFLICT',
      'An active appeal for this moderation report is already pending review.'
    );
  }

  if (!reason || reason.trim().length < 10) {
    throw new DomainError(
      'VALIDATION_FAILED',
      'Appeal reason must be at least 10 characters detailing justification.'
    );
  }

  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    reportId: report.id,
    appellantId,
    reason: reason.trim(),
    status: 'pending',
    createdAt: now,
    updatedAt: now,
  };
}

/**
 * Reviews and decides an appeal (upheld reverses the penalty; denied maintains it).
 */
export function reviewModerationAppeal(
  appeal: ModerationAppeal,
  decision: 'upheld' | 'denied',
  decisionNotes: string,
  reviewer: { userId: string; roles: string[] }
): ModerationAppeal {
  assertModeratorAuthority(reviewer.roles);

  if (appeal.status === 'upheld' || appeal.status === 'denied') {
    throw new DomainError(
      'INVALID_STATE_TRANSITION',
      `Appeal has already reached terminal status "${appeal.status}".`
    );
  }

  const now = new Date().toISOString();
  return {
    ...appeal,
    status: decision,
    reviewedBy: reviewer.userId,
    reviewedAt: now,
    decisionNotes: decisionNotes.trim(),
    updatedAt: now,
  };
}

export type SanctionedStatus = 'active' | 'suspended' | 'deactivated';

const SANCTION: Partial<Record<ModerationAction, SanctionedStatus>> = {
  user_suspended: 'suspended',
  user_banned: 'deactivated',
};
const STRICTNESS: SanctionedStatus[] = ['active', 'suspended', 'deactivated'];

/** The stricter of two account statuses, so a suspension never softens a ban. */
export const stricterStatus = (a: SanctionedStatus, b: SanctionedStatus): SanctionedStatus =>
  STRICTNESS.indexOf(a) >= STRICTNESS.indexOf(b) ? a : b;

/** True for a decision that restricts an account, so that reversing it may restore one. */
export const isAccountSanction = (report: Pick<ModerationReport, 'actionTaken'>): boolean =>
  SANCTION[report.actionTaken] !== undefined;

/**
 * The status an account goes back to when one decision about it is reversed
 * (GAP-296): only that decision is undone. What an administrator last set
 * directly stands, and so does every other suspension or ban decided after it.
 * One from the same millisecond counts as after it, so no restriction is lost.
 */
export function accountStatusWithout(params: {
  reversedReportId: string;
  /** Every report about this account or its messages. */
  reports: ModerationReport[];
  /**
   * The last status an administrator set directly, if any. A suspension in the
   * console is one of the reports instead, because it can be appealed.
   */
  lastAdminChange?: { status: SanctionedStatus; at: string };
}): SanctionedStatus {
  const { reversedReportId, reports, lastAdminChange } = params;
  return reports
    .filter(
      (r) =>
        r.id !== reversedReportId &&
        r.status === 'resolved' &&
        (!lastAdminChange || (r.resolvedAt ?? r.updatedAt) >= lastAdminChange.at)
    )
    .map((r) => SANCTION[r.actionTaken] ?? 'active')
    .reduce(stricterStatus, lastAdminChange?.status ?? 'active');
}
