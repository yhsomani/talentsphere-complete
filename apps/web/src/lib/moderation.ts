export type ReportTarget = 'user' | 'job' | 'message' | 'evidence' | 'review' | 'portfolio_project';

export type ReportStatus = 'pending' | 'under_review' | 'resolved' | 'dismissed';

export type ModerationAction =
  'none' | 'warning' | 'content_removed' | 'user_suspended' | 'user_banned' | 'dismissed';

export interface ModerationReport {
  id: string;
  /** Left out of the reports a person is shown about themselves. */
  reporterId?: string;
  targetType: ReportTarget;
  targetId: string;
  reason: string;
  details?: string;
  status: ReportStatus;
  severity: 'low' | 'medium' | 'high' | 'critical';
  actionTaken: ModerationAction;
  resolvedAt?: string;
  resolutionNotes?: string;
  appealEligibleUntil?: string;
  createdAt: string;
}

export interface ModerationAppeal {
  id: string;
  reportId: string;
  reason: string;
  status: 'pending' | 'under_review' | 'upheld' | 'denied';
  decisionNotes?: string;
  createdAt: string;
}

export const REASON_OPTIONS: ReadonlyArray<{ value: string; label: string }> = [
  { value: 'spam', label: 'Spam' },
  { value: 'harassment', label: 'Harassment or abuse' },
  { value: 'fraud', label: 'Fraud or a scam' },
  { value: 'inappropriate', label: 'Inappropriate content' },
  { value: 'intellectual_property', label: 'Uses someone else’s work' },
  { value: 'security_violation', label: 'Security problem' },
  { value: 'other', label: 'Something else' },
];

export const reasonLabel = (reason: string): string =>
  REASON_OPTIONS.find((o) => o.value === reason)?.label ?? reason;

const TARGET_LABELS: Record<ReportTarget, string> = {
  user: 'an account',
  job: 'a job',
  message: 'a message',
  evidence: 'a work history entry',
  review: 'a company review',
  portfolio_project: 'a portfolio project',
};
export const targetLabel = (target: ReportTarget): string => TARGET_LABELS[target] ?? target;

export const isOpenReport = (r: { status: ReportStatus }): boolean =>
  r.status === 'pending' || r.status === 'under_review';

/** What was decided, in the past tense, for the person who reads it afterwards. */
export function outcomeLabel(r: {
  status: ReportStatus;
  actionTaken: ModerationAction;
  targetType: ReportTarget;
}): string {
  if (r.status === 'pending') return 'Waiting for review';
  if (r.status === 'under_review') return 'In review';
  switch (r.actionTaken) {
    case 'warning':
      return 'Warning recorded';
    case 'content_removed':
      return r.targetType === 'job' ? 'Job closed' : 'Content removed';
    case 'user_suspended':
      return 'Account suspended';
    case 'user_banned':
      return 'Account banned';
    default:
      return 'No action taken';
  }
}

/**
 * The decisions a moderator can take that the server also carries out. It closes
 * a reported job and it suspends or bans a reported account; the same actions on
 * any other target would be recorded and change nothing, so they are not offered.
 */
export function decisionsFor(
  target: ReportTarget,
  isPlatformAdmin: boolean
): Array<{ value: ModerationAction; label: string }> {
  const list: Array<{ value: ModerationAction; label: string }> = [
    { value: 'dismissed', label: 'Take no action' },
    { value: 'warning', label: 'Record a warning' },
  ];
  if (target === 'job') list.push({ value: 'content_removed', label: 'Close the job' });
  if (target === 'user') {
    list.push({ value: 'user_suspended', label: 'Suspend the account' });
    // Two platform admins have to agree on a ban (BR-068).
    if (isPlatformAdmin) list.push({ value: 'user_banned', label: 'Ban the account' });
  }
  return list;
}

const SEVERITY = ['critical', 'high', 'medium', 'low'];

/** Open reports first, the most serious first, then whoever has waited longest. */
export const queueOrder = (reports: ModerationReport[]): ModerationReport[] =>
  [...reports].sort(
    (a, b) =>
      Number(isOpenReport(b)) - Number(isOpenReport(a)) ||
      SEVERITY.indexOf(a.severity) - SEVERITY.indexOf(b.severity) ||
      a.createdAt.localeCompare(b.createdAt)
  );

/** The API's limit on a report's details. */
const DETAILS_MAX = 2000;
/** What a person may write; the rest is room for the copied message. */
export const REPORT_NOTE_MAX = 600;

/**
 * A moderator cannot open other people's conversations, so a report about a
 * message carries the reporter's copy of it. A long message is cut to fit.
 */
export function reportDetails(
  note: string,
  copied?: { from: string; text: string }
): string | undefined {
  const written = note.trim();
  if (!copied) return written || undefined;
  const head = `${written ? `${written}\n\n` : ''}Message from ${copied.from}, copied by the person reporting it:\n`;
  const room = DETAILS_MAX - head.length;
  const text = copied.text.length > room ? `${copied.text.slice(0, room - 1)}…` : copied.text;
  return head + text;
}
