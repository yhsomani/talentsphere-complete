/**
 * TalentSphere Verified Work History Network & References Domain Module (F-162, F-94, F-84)
 * Manages employment histories, corporate email attestation, structured referee evaluations,
 * anti-fraud checks, tenure calculation, deterministic confidence scoring, and work history graphs.
 */

import crypto from 'node:crypto';
import { DomainError } from './core.js';

export type EmploymentType = 'full_time' | 'part_time' | 'contract' | 'internship' | 'freelance';

export type VerificationStatus =
  'unverified' | 'pending_verification' | 'verified' | 'disputed' | 'rejected';

export type BadgeTier = 'none' | 'bronze' | 'silver' | 'gold';

export type ReferenceRelationship = 'manager' | 'peer' | 'direct_report' | 'mentor' | 'client';

/** No code sets `declined` or `flagged`: a referee answers or does nothing. The database allows the value, so readers handle it (GAP-310). */
export type ReferenceStatus = 'requested' | 'submitted' | 'declined' | 'flagged';

export interface ReferenceRatings {
  technicalProficiency: number; // 1 to 5
  collaborationRating: number; // 1 to 5
  deliveryReliability: number; // 1 to 5
  leadershipRating?: number; // 1 to 5
}

export interface EmploymentReference {
  id: string;
  workHistoryId: string;
  candidateId: string;
  refereeId?: string;
  refereeName: string;
  refereeEmail: string;
  relationship: ReferenceRelationship;
  status: ReferenceStatus;
  confirmDates?: boolean;
  confirmTitle?: boolean;
  ratings?: ReferenceRatings;
  endorsedSkills: string[];
  summaryNotes?: string;
  token?: string;
  requestedAt: string;
  submittedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface VerifiedWorkHistory {
  id: string;
  candidateId: string;
  companyName: string;
  companyId?: string;
  title: string;
  employmentType: EmploymentType;
  startDate: string; // YYYY-MM-DD
  endDate?: string; // YYYY-MM-DD
  isCurrent: boolean;
  description?: string;
  corporateEmail?: string;
  emailVerifiedAt?: string;
  verificationStatus: VerificationStatus;
  verificationScore: number; // 0.00 to 100.00
  badgeTier: BadgeTier;
  skills: string[];
  createdAt: string;
  updatedAt: string;
}

/**
 * What the hiring team sees of an applicant's roles, newest first (GAP-321):
 * company, title, dates and how far each is verified. The work email, the
 * referees and the person's own description stay out.
 */
export function rolesForReviewers(histories: readonly VerifiedWorkHistory[]) {
  return [...histories]
    .sort((a, b) => b.startDate.localeCompare(a.startDate))
    .map((h) => ({
      id: h.id,
      companyName: h.companyName,
      title: h.title,
      startDate: h.startDate,
      ...(h.endDate && { endDate: h.endDate }),
      isCurrent: h.isCurrent,
      badgeTier: h.badgeTier,
      emailVerified: Boolean(h.emailVerifiedAt),
    }));
}

export interface WorkHistoryGraphNode {
  id: string;
  type: 'candidate' | 'company' | 'reference' | 'skill';
  label: string;
  metadata?: Record<string, unknown>;
}

export interface WorkHistoryGraphEdge {
  id: string;
  source: string;
  target: string;
  type: 'employed_at' | 'referred_by' | 'endorsed_skill' | 'managed_by';
  label: string;
  weight?: number;
  metadata?: Record<string, unknown>;
}

export interface WorkHistoryGraphSummary {
  totalTenureMonths: number;
  verifiedTenureMonths: number;
  totalRoles: number;
  verifiedRoles: number;
  totalReferences: number;
  /**
   * Null when referees are redacted and there are fewer than
   * REDACTED_RATING_MIN_REFERENCES ratings: an average of one or two ratings
   * is those referees' own scores (review REV-09).
   */
  averageReferenceRating: number | null;
  aggregateTrustScore: number;
  topVerifiedSkills: { skill: string; endorsementsCount: number }[];
}

export interface WorkHistoryGraph {
  candidateId: string;
  nodes: WorkHistoryGraphNode[];
  edges: WorkHistoryGraphEdge[];
  summary: WorkHistoryGraphSummary;
}

/**
 * Disposable email provider domain list for anti-fraud detection.
 */
export const DISPOSABLE_EMAIL_DOMAINS = new Set([
  'mailinator.com',
  'tempmail.com',
  'guerrillamail.com',
  'trashmail.com',
  'yopmail.com',
  '10minutemail.com',
  'sharklasers.com',
  'dispostable.com',
  'getairmail.com',
  'throwawaymail.com',
]);

/**
 * Generic consumer webmail providers that cannot attest for corporate employment.
 */
export const CONSUMER_WEBMAIL_DOMAINS = new Set([
  'gmail.com',
  'yahoo.com',
  'hotmail.com',
  'outlook.com',
  'aol.com',
  'icloud.com',
  'mail.com',
  'protonmail.com',
  'zoho.com',
]);

/**
 * The latest calendar date it is anywhere on earth (UTC+14). The API does not
 * know where a person is, and compared with the UTC date "today" was refused
 * as a future date for hours after midnight in Asia and Australia.
 */
export function latestDateOnEarth(nowIso?: string): string {
  const now = nowIso ? Date.parse(nowIso) : Date.now();
  return new Date(now + 14 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

/**
 * Validates work history date ranges and future date invariants.
 */
export function validateWorkHistoryDates(
  startDate: string,
  endDate?: string,
  isCurrent?: boolean,
  nowIso?: string
): void {
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(startDate)) {
    throw new DomainError('VALIDATION_FAILED', 'Start date must be in YYYY-MM-DD format.');
  }

  const start = new Date(startDate);
  if (isNaN(start.getTime())) {
    throw new DomainError('VALIDATION_FAILED', 'Invalid start date format.');
  }

  const todayStr = latestDateOnEarth(nowIso);

  if (startDate > todayStr) {
    throw new DomainError('VALIDATION_FAILED', 'Start date cannot be in the future.');
  }

  if (isCurrent && endDate) {
    throw new DomainError('VALIDATION_FAILED', 'Current employment cannot have an end date.');
  }

  if (endDate) {
    if (!dateRegex.test(endDate)) {
      throw new DomainError('VALIDATION_FAILED', 'End date must be in YYYY-MM-DD format.');
    }
    const end = new Date(endDate);
    if (isNaN(end.getTime())) {
      throw new DomainError('VALIDATION_FAILED', 'Invalid end date format.');
    }
    // BR-270
    if (endDate < startDate) {
      throw new DomainError('VALIDATION_FAILED', 'End date cannot precede start date.');
    }
    if (endDate > todayStr) {
      throw new DomainError('VALIDATION_FAILED', 'End date cannot be in the future.');
    }
  }
}

/**
 * Computes employment tenure duration in full months.
 */
export function calculateTenureMonths(
  startDate: string,
  endDate?: string,
  isCurrent?: boolean,
  nowIso?: string
): number {
  const [sYear, sMonth] = startDate.split('-').map(Number);

  let eYear: number;
  let eMonth: number;

  if (isCurrent || !endDate) {
    const now = nowIso ? new Date(nowIso) : new Date();
    eYear = now.getUTCFullYear();
    eMonth = now.getUTCMonth() + 1;
  } else {
    const parts = endDate.split('-').map(Number);
    eYear = parts[0];
    eMonth = parts[1];
  }

  const totalMonths = (eYear - sYear) * 12 + (eMonth - sMonth);
  return Math.max(1, totalMonths);
}

/**
 * Normalizes and extracts root host domain from URL or domain string.
 */
export function extractDomain(input: string): string {
  const cleaned = input
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .split('/')[0]
    .split(':')[0];
  return cleaned;
}

/**
 * Validates corporate email address against company domain and anti-fraud lists.
 */
export function verifyCorporateEmailDomain(email: string, companyWebsiteOrDomain: string): boolean {
  if (!email || !email.includes('@')) return false;

  const emailParts = email.trim().toLowerCase().split('@');
  if (emailParts.length !== 2) return false;
  const emailDomain = emailParts[1];

  // Anti-fraud check: reject disposable emails (BR-271)
  if (DISPOSABLE_EMAIL_DOMAINS.has(emailDomain)) {
    throw new DomainError('VALIDATION_FAILED', 'Disposable email addresses are not permitted.');
  }

  // Anti-fraud check: reject generic webmail providers for corporate verification
  if (CONSUMER_WEBMAIL_DOMAINS.has(emailDomain)) {
    throw new DomainError(
      'VALIDATION_FAILED',
      'Generic webmail addresses cannot be used for corporate domain attestation.'
    );
  }

  const targetDomain = extractDomain(companyWebsiteOrDomain);
  // A bare top-level domain ("com") is nobody's own: it would match every address under it.
  if (!targetDomain.includes('.')) return false;

  return emailDomain === targetDomain || emailDomain.endsWith(`.${targetDomain}`);
}

/**
 * The mailbox an address delivers to, for comparison only (K-01): trimmed,
 * lower-cased, and without a `+tag` in the local part (`a+x@d` → `a@d`).
 * Never stored; stored addresses stay as entered (lower-cased).
 */
export function mailboxKey(email: string): string {
  const normalized = email.trim().toLowerCase();
  const at = normalized.lastIndexOf('@');
  if (at < 0) return normalized;
  const local = normalized.slice(0, at);
  const plus = local.indexOf('+');
  return plus < 0 ? normalized : `${local.slice(0, plus)}${normalized.slice(at)}`;
}

/**
 * Calculates deterministic verification score (0-100) and badge tier.
 *
 * A reference from a mailbox the candidate controls — this role's work email
 * or any of `candidateMailboxes` (account email, other roles' work emails,
 * addresses with a pending code) — counts for nothing (K-01).
 */
export function calculateVerificationScoreAndBadge(
  workHistory: {
    corporateEmail?: string;
    emailVerifiedAt?: string;
    skills?: string[];
  },
  references: EmploymentReference[],
  opts: { candidateMailboxes?: string[] } = {}
): {
  score: number;
  badgeTier: BadgeTier;
  status: VerificationStatus;
} {
  let score = 0;

  // 1. Corporate email attestation: +40 pts
  if (workHistory.emailVerifiedAt) {
    score += 40;
  }

  // 2. References evaluation
  const ownMailboxes = new Set(
    [workHistory.corporateEmail, ...(opts.candidateMailboxes ?? [])]
      .filter((e): e is string => Boolean(e))
      .map(mailboxKey)
  );
  const submittedRefs = references.filter((r) => r.status === 'submitted');
  const validConfirmedRefs = submittedRefs.filter(
    (r) =>
      r.confirmDates !== false &&
      r.confirmTitle !== false &&
      !ownMailboxes.has(mailboxKey(r.refereeEmail))
  );

  if (validConfirmedRefs.length > 0) {
    const hasManager = validConfirmedRefs.some((r) => r.relationship === 'manager');
    const hasPeer = validConfirmedRefs.some((r) => r.relationship === 'peer');

    if (hasManager) {
      score += 30;
    } else if (hasPeer) {
      score += 20;
    } else {
      score += 15;
    }

    // Additional reference bonus (+15 pts for 2 or more confirmed references
    // from different people: one mailbox answering twice is one referee, C-17,
    // also behind `+tags`; one signed-in account answering twice is too, K-01)
    const distinctReferees: EmploymentReference[] = [];
    for (const r of validConfirmedRefs) {
      const sameReferee = distinctReferees.some(
        (d) =>
          mailboxKey(d.refereeEmail) === mailboxKey(r.refereeEmail) ||
          (d.refereeId !== undefined && d.refereeId === r.refereeId)
      );
      if (!sameReferee) distinctReferees.push(r);
    }
    if (distinctReferees.length >= 2) {
      score += 15;
    }

    // Rating quality bonus: if average rating >= 4.0, +10 pts
    let totalRatingsSum = 0;
    let totalRatingsCount = 0;
    for (const ref of validConfirmedRefs) {
      if (ref.ratings) {
        totalRatingsSum +=
          ref.ratings.technicalProficiency +
          ref.ratings.collaborationRating +
          ref.ratings.deliveryReliability;
        totalRatingsCount += 3;
      }
    }
    if (totalRatingsCount > 0 && totalRatingsSum / totalRatingsCount >= 4.0) {
      score += 10;
    }
  }

  // 3. Independently endorsed skills: self-declared skills alone prove nothing.
  // Count distinct candidate skills confirmed by submitted references that
  // validated the role; never promote a verification badge for typed claims.
  const confirmedSkills = new Set(
    validConfirmedRefs.flatMap((ref) =>
      ref.endorsedSkills.map((skill) => skill.trim().toLocaleLowerCase())
    )
  );
  const independentlyEndorsed = new Set(
    (workHistory.skills ?? [])
      .map((skill) => skill.trim().toLocaleLowerCase())
      .filter((skill) => confirmedSkills.has(skill))
  );
  if (independentlyEndorsed.size >= 2) {
    score += 5;
  }

  // Cap score at 100 max
  score = Math.min(100, Math.round(score * 100) / 100);

  // Badge tier assignment
  let badgeTier: BadgeTier = 'none';
  if (score >= 80) {
    badgeTier = 'gold';
  } else if (score >= 50) {
    badgeTier = 'silver';
  } else if (score >= 25) {
    badgeTier = 'bronze';
  }

  // Status assignment
  let status: VerificationStatus = 'unverified';
  if (score >= 25) {
    status = 'verified';
  } else if (workHistory.corporateEmail || references.length > 0) {
    status = 'pending_verification';
  }

  return { score, badgeTier, status };
}

export interface CreateWorkHistoryParams {
  id?: string;
  candidateId: string;
  companyName: string;
  companyId?: string;
  title: string;
  employmentType?: EmploymentType;
  startDate: string;
  endDate?: string;
  isCurrent?: boolean;
  description?: string;
  corporateEmail?: string;
  skills?: string[];
  nowIso?: string;
}

/**
 * Creates a new work history entry with date validation.
 */
export function createWorkHistory(params: CreateWorkHistoryParams): VerifiedWorkHistory {
  validateWorkHistoryDates(params.startDate, params.endDate, params.isCurrent, params.nowIso);

  const now = params.nowIso ?? new Date().toISOString();
  const id = params.id ?? crypto.randomUUID();

  return {
    id,
    candidateId: params.candidateId,
    companyName: params.companyName.trim(),
    companyId: params.companyId,
    title: params.title.trim(),
    employmentType: params.employmentType ?? 'full_time',
    startDate: params.startDate,
    endDate: params.isCurrent ? undefined : params.endDate,
    isCurrent: Boolean(params.isCurrent),
    description: params.description?.trim(),
    corporateEmail: params.corporateEmail?.trim().toLowerCase(),
    emailVerifiedAt: undefined,
    verificationStatus: 'unverified',
    verificationScore: 0.0,
    badgeTier: 'none',
    skills: params.skills ?? [],
    createdAt: now,
    updatedAt: now,
  };
}

export interface VerifyCorporateEmailParams {
  workHistory: VerifiedWorkHistory;
  corporateEmail: string;
  companyDomain?: string;
  references?: EmploymentReference[];
  /** Every other mailbox the candidate controls (K-01). */
  candidateMailboxes?: string[];
  /** The candidate's references on all their roles, this one included (K-01). */
  otherReferees?: Array<{ refereeEmail: string; status: ReferenceStatus; requestedAt?: string }>;
  nowIso?: string;
}

/**
 * Verifies corporate email domain and updates work history verification status and score.
 */
/**
 * Policy check only: may this address be used to attest employment at all?
 * (Must match the employer's domain; never disposable or consumer webmail.) Passing it proves nothing about mailbox control — callers must
 * still confirm ownership (a code sent to the address) before calling
 * verifyCorporateEmail.
 */
export function assertCorporateEmailEligible(corporateEmail: string, companyDomain?: string): void {
  const isDomainMatch = verifyCorporateEmailDomain(corporateEmail, companyDomain ?? '');
  if (isDomainMatch) return;
  // A domain nothing ties to the employer proves only that the person owns a
  // mailbox, so it never verifies the role (Q1-02).
  throw new DomainError(
    'VALIDATION_FAILED',
    companyDomain
      ? `Corporate email domain does not match company domain "${companyDomain}".`
      : 'We cannot check this email domain against this employer, so it cannot verify this role. ' +
          'Ask a manager or colleague for a reference instead.'
  );
}

/**
 * The website domain that can attest for a role: the one claimed by the
 * organizations carrying the role's company name. None when no such
 * organization has a website, when they disagree, or when the role points at
 * an organization of another name.
 */
export function resolveEmployerDomain(
  role: { companyName: string; companyId?: string },
  organizations: Iterable<{ id: string; name: string; website?: string }>
): string | undefined {
  const normalize = (name: string) => name.trim().replace(/\s+/g, ' ').toLowerCase();
  const wanted = normalize(role.companyName);
  const named = [...organizations].filter((org) => normalize(org.name) === wanted);
  if (role.companyId && !named.some((org) => org.id === role.companyId)) return undefined;
  const domains = new Set(
    named
      .flatMap((org) => (org.website ? [extractDomain(org.website)] : []))
      .filter((domain) => domain.includes('.'))
  );
  return domains.size === 1 ? [...domains][0] : undefined;
}

/**
 * Sending budget for mail the platform sends on a candidate's behalf
 * (C-06). Bounds code guessing (issues × attempts per challenge) and stops
 * one account from flooding a mailbox. Tunables, not product policy.
 */
export const EMAIL_CODE_REISSUE_COOLDOWN_MS = 60_000;
export const EMAIL_CODE_MAX_ISSUES_PER_HOUR = 5; // per account
export const EMAIL_CODE_MAX_ISSUES_PER_ADDRESS_PER_DAY = 10; // per recipient address
export const REFERENCE_REQUESTS_MAX_PER_HOUR = 10; // per account

export interface EmailCodeIssueParams {
  /** The open challenge for this record, if any. */
  existing?: { createdAt: string };
  issuesByAccountLastHour: number;
  issuesToAddressLastDay: number;
  now: Date;
}

export function assertEmailCodeIssuable(params: EmailCodeIssueParams): void {
  if (
    params.existing &&
    params.now.getTime() - Date.parse(params.existing.createdAt) < EMAIL_CODE_REISSUE_COOLDOWN_MS
  ) {
    throw new DomainError(
      'RATE_LIMIT_EXCEEDED',
      'A code was sent less than a minute ago. Wait, then request a new one.'
    );
  }
  if (params.issuesByAccountLastHour >= EMAIL_CODE_MAX_ISSUES_PER_HOUR) {
    throw new DomainError(
      'RATE_LIMIT_EXCEEDED',
      'Too many verification codes requested. Try again in an hour.'
    );
  }
  if (params.issuesToAddressLastDay >= EMAIL_CODE_MAX_ISSUES_PER_ADDRESS_PER_DAY) {
    throw new DomainError(
      'RATE_LIMIT_EXCEEDED',
      'Too many verification codes were sent to this address today. Try again tomorrow.'
    );
  }
}

export function assertReferenceRequestAllowed(params: { requestsByAccountLastHour: number }): void {
  if (params.requestsByAccountLastHour >= REFERENCE_REQUESTS_MAX_PER_HOUR) {
    throw new DomainError(
      'RATE_LIMIT_EXCEEDED',
      'Too many reference requests in the last hour. Try again later.'
    );
  }
}

export function verifyCorporateEmail(params: VerifyCorporateEmailParams): VerifiedWorkHistory {
  const { workHistory, corporateEmail, companyDomain } = params;
  const now = params.nowIso ?? new Date().toISOString();

  assertCorporateEmailEligible(corporateEmail, companyDomain);

  // A mailbox asked to vouch for the candidate cannot also be theirs (K-01).
  const nowMs = Date.parse(now);
  const ownKey = mailboxKey(corporateEmail);
  if (
    params.otherReferees?.some(
      (r) => mailboxKey(r.refereeEmail) === ownKey && referenceBlocksReask(r, nowMs)
    )
  ) {
    throw new DomainError(
      'CONFLICT',
      'This address is a referee on one of your roles, so it cannot also be your work email.'
    );
  }

  const updatedHistory: VerifiedWorkHistory = {
    ...workHistory,
    corporateEmail: corporateEmail.toLowerCase(),
    emailVerifiedAt: now,
    updatedAt: now,
  };

  const { score, badgeTier, status } = calculateVerificationScoreAndBadge(
    updatedHistory,
    params.references ?? [],
    { candidateMailboxes: params.candidateMailboxes }
  );

  return {
    ...updatedHistory,
    verificationScore: score,
    badgeTier,
    verificationStatus: status,
  };
}

/** A referee's emailed link stops working this long after the request was made. */
export const REFERENCE_LINK_TTL_MS = 30 * 24 * 60 * 60 * 1000;

export function referenceLinkExpired(
  reference: { requestedAt: string },
  nowMs: number = Date.now()
): boolean {
  return nowMs - Date.parse(reference.requestedAt) > REFERENCE_LINK_TTL_MS;
}

/**
 * Does this reference still stand in the way of asking the same mailbox
 * again (K-02)? An answered or flagged reference does; an unanswered one
 * only until its link expires; a declined one never. A request without
 * `requestedAt` counts as live.
 */
function referenceBlocksReask(
  r: { status: ReferenceStatus; requestedAt?: string },
  nowMs: number
): boolean {
  if (r.status === 'submitted' || r.status === 'flagged') return true;
  if (r.status === 'requested') {
    return !(r.requestedAt && referenceLinkExpired({ requestedAt: r.requestedAt }, nowMs));
  }
  return false;
}

export interface RequestEmploymentReferenceParams {
  id?: string;
  workHistoryId: string;
  candidateId: string;
  candidateUserId: string;
  candidateEmail?: string;
  refereeUserId?: string;
  refereeName: string;
  refereeEmail: string;
  relationship: ReferenceRelationship;
  /** The work email recorded on this role; it cannot also be the referee (C-17). */
  roleCorporateEmail?: string;
  /**
   * Every other mailbox the candidate controls: other roles' work emails and
   * addresses with a pending code (K-01). None may be the referee.
   */
  candidateMailboxes?: string[];
  /** References already requested for this role (C-17). */
  existingReferences?: Array<{
    refereeEmail: string;
    status: ReferenceStatus;
    requestedAt?: string;
  }>;
  nowIso?: string;
}

/**
 * Requests an employment reference with strict anti-self endorsement checks.
 */
export function requestEmploymentReference(
  params: RequestEmploymentReferenceParams
): EmploymentReference {
  const normRefereeEmail = params.refereeEmail.trim().toLowerCase();
  const refereeKey = mailboxKey(normRefereeEmail);

  // Anti-self check 1: referee user ID cannot match candidate user ID
  if (params.refereeUserId && params.refereeUserId === params.candidateUserId) {
    throw new DomainError('CONFLICT', 'Candidate cannot act as their own referee.');
  }

  // Anti-self check 2: referee email cannot match candidate email
  if (params.candidateEmail && refereeKey === mailboxKey(params.candidateEmail)) {
    throw new DomainError('CONFLICT', 'Candidate email cannot match referee email.');
  }

  // Anti-self check 3: the role's own work email is the candidate's mailbox (C-17).
  if (params.roleCorporateEmail && refereeKey === mailboxKey(params.roleCorporateEmail)) {
    throw new DomainError('CONFLICT', 'The work email on this role cannot also be its referee.');
  }

  // Anti-self check 4: any other mailbox the candidate controls (K-01).
  if (params.candidateMailboxes?.some((m) => mailboxKey(m) === refereeKey)) {
    throw new DomainError(
      'CONFLICT',
      'That address belongs to you on another role and cannot be your referee.'
    );
  }

  const now = params.nowIso ?? new Date().toISOString();

  // One mailbox, one reference per role (C-17); a declined request, or one
  // whose link expired unanswered, may be re-asked (K-02).
  const nowMs = Date.parse(now);
  if (
    params.existingReferences?.some(
      (r) => mailboxKey(r.refereeEmail) === refereeKey && referenceBlocksReask(r, nowMs)
    )
  ) {
    throw new DomainError(
      'CONFLICT',
      'You have already asked this person for a reference for this role.'
    );
  }

  const token = crypto.randomBytes(16).toString('hex');

  return {
    id: params.id ?? crypto.randomUUID(),
    workHistoryId: params.workHistoryId,
    candidateId: params.candidateId,
    refereeId: params.refereeUserId,
    refereeName: params.refereeName.trim(),
    refereeEmail: normRefereeEmail,
    relationship: params.relationship,
    status: 'requested',
    endorsedSkills: [],
    token,
    requestedAt: now,
    createdAt: now,
    updatedAt: now,
  };
}

export interface SubmitEmploymentReferenceParams {
  reference: EmploymentReference;
  token?: string;
  confirmDates: boolean;
  confirmTitle: boolean;
  ratings: ReferenceRatings;
  endorsedSkills?: string[];
  summaryNotes?: string;
  nowIso?: string;
}

/** The candidate's notification. It names nobody, so it can outlive the referee's account (GAP-338). */
export const REFERENCE_RECEIVED_TITLE = 'Your reference request was answered';

/**
 * A reference after the person who gave it deleted their account: without their
 * name, address and words. The answers and ratings are the candidate's record.
 */
export function withoutReferee<T extends EmploymentReference>(reference: T): T {
  return {
    ...reference,
    refereeName: 'Deleted account',
    refereeEmail: `deleted_${reference.id}@talentsphere.local`,
    summaryNotes: undefined,
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Submits structured ratings and confirmation from a referee.
 */
export function submitEmploymentReference(
  params: SubmitEmploymentReferenceParams
): EmploymentReference {
  const { reference } = params;

  if (reference.status !== 'requested') {
    throw new DomainError(
      'INVALID_STATE_TRANSITION',
      `Reference cannot be submitted because it is currently "${reference.status}".`
    );
  }

  if (reference.token && params.token && reference.token !== params.token) {
    throw new DomainError('UNAUTHORIZED', 'Invalid or expired reference token.');
  }

  // Validate ratings bounds 1-5
  const { technicalProficiency, collaborationRating, deliveryReliability, leadershipRating } =
    params.ratings;
  for (const [key, val] of Object.entries({
    technicalProficiency,
    collaborationRating,
    deliveryReliability,
    ...(leadershipRating !== undefined ? { leadershipRating } : {}),
  })) {
    if (!Number.isInteger(val) || val < 1 || val > 5) {
      throw new DomainError(
        'VALIDATION_FAILED',
        `Rating ${key} must be an integer between 1 and 5.`
      );
    }
  }

  const now = params.nowIso ?? new Date().toISOString();

  return {
    ...reference,
    status: 'submitted',
    confirmDates: params.confirmDates,
    confirmTitle: params.confirmTitle,
    ratings: params.ratings,
    endorsedSkills: params.endorsedSkills ?? [],
    summaryNotes: params.summaryNotes?.trim(),
    submittedAt: now,
    updatedAt: now,
  };
}

export interface BuildWorkHistoryGraphParams {
  candidateId: string;
  candidateName: string;
  workHistories: VerifiedWorkHistory[];
  references: EmploymentReference[];
  includeUnverified?: boolean;
  /**
   * Leave out who each referee is and what they rated: references appear by
   * relationship only. Referees agreed to vouch for the candidate, not to be
   * named and scored to everyone who can see the profile (gap G-03).
   */
  redactReferees?: boolean;
}

/** Fewest ratings whose average is shown when referees are redacted. */
export const REDACTED_RATING_MIN_REFERENCES = 3;

/**
 * The status of a role for anybody but the person and platform admins. A role
 * becomes `pending_verification` when an answer came that was not enough, so the
 * word can tell that a referee said no (GAP-374).
 */
export const statusForOthers = (status: VerificationStatus): VerificationStatus =>
  status === 'pending_verification' ? 'unverified' : status;

const isShownRole = (wh: VerifiedWorkHistory) =>
  wh.verificationStatus === 'verified' || wh.badgeTier !== 'none';

/** A name as part of a node id. Letters of every script count, so two names stay two nodes. */
const nodeKey = (name: string) => name.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu, '_');

/**
 * Constructs the multi-entity work history network & graph representation (F-162).
 *
 * Roles left out (unverified ones, unless `includeUnverified`) leave out
 * everything about them: their references, endorsed skills and their share
 * of the summary totals.
 */
export function buildWorkHistoryGraph(params: BuildWorkHistoryGraphParams): WorkHistoryGraph {
  const { candidateId, candidateName, includeUnverified = false, redactReferees = false } = params;
  const workHistories = includeUnverified
    ? params.workHistories
    : params.workHistories.filter(isShownRole);

  const nodes: WorkHistoryGraphNode[] = [];
  const edges: WorkHistoryGraphEdge[] = [];
  const existingNodeIds = new Set<string>();

  // 1. Candidate Central Node
  const candidateNodeId = `candidate_${candidateId}`;
  nodes.push({
    id: candidateNodeId,
    type: 'candidate',
    label: candidateName,
    metadata: { candidateId },
  });
  existingNodeIds.add(candidateNodeId);

  let totalTenureMonths = 0;
  let verifiedTenureMonths = 0;
  let verifiedRolesCount = 0;
  let totalRatingSum = 0;
  let totalRatingCount = 0;
  let totalTrustScoreSum = 0;

  const skillEndorsementsMap = new Map<string, number>();

  // 2. Company Nodes & Employment Edges
  for (const wh of workHistories) {
    const tenureMonths = calculateTenureMonths(wh.startDate, wh.endDate, wh.isCurrent);
    totalTenureMonths += tenureMonths;

    if (isShownRole(wh)) {
      verifiedTenureMonths += tenureMonths;
      verifiedRolesCount++;
      totalTrustScoreSum += wh.verificationScore;
    }

    const companyNodeId = `company_${wh.companyId || nodeKey(wh.companyName)}`;
    if (!existingNodeIds.has(companyNodeId)) {
      nodes.push({
        id: companyNodeId,
        type: 'company',
        label: wh.companyName,
        metadata: { companyId: wh.companyId },
      });
      existingNodeIds.add(companyNodeId);
    }

    edges.push({
      id: `edge_emp_${wh.id}`,
      source: candidateNodeId,
      target: companyNodeId,
      type: 'employed_at',
      label: `${wh.title} (${tenureMonths}m)`,
      weight: wh.verificationScore / 100,
      metadata: {
        workHistoryId: wh.id,
        title: wh.title,
        tenureMonths,
        badgeTier: wh.badgeTier,
        verificationStatus: redactReferees
          ? statusForOthers(wh.verificationStatus)
          : wh.verificationStatus,
      },
    });

    // Add attached skills
    for (const skill of wh.skills) {
      const skillNodeId = `skill_${nodeKey(skill)}`;
      if (!existingNodeIds.has(skillNodeId)) {
        nodes.push({
          id: skillNodeId,
          type: 'skill',
          label: skill,
        });
        existingNodeIds.add(skillNodeId);
      }

      edges.push({
        id: `edge_skill_${wh.id}_${skillNodeId}`,
        source: candidateNodeId,
        target: skillNodeId,
        type: 'endorsed_skill',
        label: 'Attested Skill',
        weight: 0.5,
      });

      skillEndorsementsMap.set(skill, (skillEndorsementsMap.get(skill) ?? 0) + 1);
    }
  }

  // 3. Reference Nodes & Referee Edges
  const candidateHistoryIds = new Set(workHistories.map((wh) => wh.id));
  // A referee's "no" is for the candidate only. Other readers get no trace of that
  // reference: beside the score of the role, even its presence would tell (GAP-374).
  const candidateRefs = params.references.filter(
    (ref) =>
      candidateHistoryIds.has(ref.workHistoryId) &&
      (!redactReferees || (ref.confirmDates !== false && ref.confirmTitle !== false))
  );

  let submittedRefsCount = 0;
  for (const ref of candidateRefs) {
    if (ref.status === 'submitted') {
      submittedRefsCount++;
      if (ref.ratings) {
        const avg =
          (ref.ratings.technicalProficiency +
            ref.ratings.collaborationRating +
            ref.ratings.deliveryReliability) /
          3;
        totalRatingSum += avg;
        totalRatingCount++;
      }

      // Add referee node
      const refNodeId = `referee_${ref.id}`;
      if (!existingNodeIds.has(refNodeId)) {
        nodes.push({
          id: refNodeId,
          type: 'reference',
          label: redactReferees
            ? `Reference (${ref.relationship})`
            : `${ref.refereeName} (${ref.relationship})`,
          metadata: redactReferees
            ? { relationship: ref.relationship }
            : { refereeName: ref.refereeName, relationship: ref.relationship },
        });
        existingNodeIds.add(refNodeId);
      }

      // Candidate <- Referred By Referee
      edges.push({
        id: `edge_ref_${ref.id}`,
        source: candidateNodeId,
        target: refNodeId,
        type: 'referred_by',
        label: `Referred by ${ref.relationship}`,
        weight: ref.confirmDates && ref.confirmTitle ? 1.0 : 0.5,
        metadata: redactReferees
          ? { referenceId: ref.id }
          : { referenceId: ref.id, ratings: ref.ratings },
      });

      // Manager relation edge
      if (ref.relationship === 'manager') {
        edges.push({
          id: `edge_managed_${ref.id}`,
          source: refNodeId,
          target: candidateNodeId,
          type: 'managed_by',
          label: 'Direct Supervisor',
          weight: 1.0,
        });
      }

      // Endorsed skills from reference
      for (const skill of ref.endorsedSkills) {
        const skillNodeId = `skill_${nodeKey(skill)}`;
        if (!existingNodeIds.has(skillNodeId)) {
          nodes.push({
            id: skillNodeId,
            type: 'skill',
            label: skill,
          });
          existingNodeIds.add(skillNodeId);
        }

        edges.push({
          id: `edge_ref_skill_${ref.id}_${skillNodeId}`,
          source: refNodeId,
          target: skillNodeId,
          type: 'endorsed_skill',
          label: 'Endorsed Skill',
          weight: 1.0,
        });

        skillEndorsementsMap.set(skill, (skillEndorsementsMap.get(skill) ?? 0) + 1);
      }
    }
  }

  // Summary Metrics
  const avgRating =
    totalRatingCount > 0 ? Math.round((totalRatingSum / totalRatingCount) * 10) / 10 : 0;
  const aggregateTrustScore =
    verifiedRolesCount > 0 ? Math.round((totalTrustScoreSum / verifiedRolesCount) * 100) / 100 : 0;

  const topVerifiedSkills = Array.from(skillEndorsementsMap.entries())
    .map(([skill, endorsementsCount]) => ({ skill, endorsementsCount }))
    .sort((a, b) => b.endorsementsCount - a.endorsementsCount);

  return {
    candidateId,
    nodes,
    edges,
    summary: {
      totalTenureMonths,
      verifiedTenureMonths,
      totalRoles: workHistories.length,
      verifiedRoles: verifiedRolesCount,
      totalReferences: submittedRefsCount,
      averageReferenceRating:
        redactReferees && totalRatingCount < REDACTED_RATING_MIN_REFERENCES ? null : avgRating,
      aggregateTrustScore,
      topVerifiedSkills,
    },
  };
}
