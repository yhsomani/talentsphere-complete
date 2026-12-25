import { DomainError, type Role, type ApplicationState, canTransitionApplication } from './core.js';

export interface JobApplication {
  id: string;
  jobId: string;
  candidateId: string; // profile ID
  status: ApplicationState;
  coverLetter?: string;
  attachedEvidenceIds: string[];
  isReferred?: boolean;
  referralId?: string;
  submittedAt?: string;
  withdrawnAt?: string;
  rejectedAt?: string;
  rejectionReason?: string;
  hiredAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SubmitApplicationParams {
  id?: string;
  jobId: string;
  jobStatus: string;
  candidateProfileId: string;
  actor: {
    userId: string;
    roles: Role[];
    /** A member, in any role, of the organization that posted the job. */
    isOrgMember: boolean;
  };
  existingApplications: JobApplication[];
  coverLetter?: string;
  attachedEvidenceIds?: string[];
}

/**
 * Submits a new job application.
 * Enforces BR-02 (candidates only, and never a member of the hiring company), BR-16 (published jobs only), BR-15 (no duplicate active application).
 */
/** Statuses after which a candidate no longer has an active application to the job (BR-15). */
const INACTIVE_APPLICATION_STATUSES: readonly string[] = ['rejected', 'withdrawn', 'expired'];

/** Whether an application in this status is still open. */
export function isActiveApplication(status: string): boolean {
  return !INACTIVE_APPLICATION_STATUSES.includes(status);
}

/** Whether the candidate still waits for an outcome: neither ended nor hired (GAP-306). */
export function awaitsOutcome(application: Pick<JobApplication, 'status'>): boolean {
  return isActiveApplication(application.status) && application.status !== 'hired';
}

/**
 * Whether the candidate has an active application to the job (BR-15, BR-039).
 * The one definition of "active" used for duplicate applications and for drafts.
 */
export function hasActiveApplicationFor(
  applications: Iterable<Pick<JobApplication, 'jobId' | 'candidateId' | 'status'>>,
  jobId: string,
  candidateProfileId: string
): boolean {
  for (const app of applications) {
    if (
      app.jobId === jobId &&
      app.candidateId === candidateProfileId &&
      isActiveApplication(app.status)
    ) {
      return true;
    }
  }
  return false;
}

export function submitJobApplication(params: SubmitApplicationParams): JobApplication {
  // BR-02: Only candidates may submit applications; recruiters may not apply
  if (params.actor.roles.includes('recruiter') && !params.actor.roles.includes('candidate')) {
    throw new DomainError('FORBIDDEN', 'Recruiters may not submit job applications (BR-02).');
  }

  // GAP-302: a candidate account does not make a member of the company an applicant to it
  if (params.actor.isOrgMember) {
    throw new DomainError(
      'FORBIDDEN',
      'You are a member of this company, so you cannot apply to its jobs (BR-02).'
    );
  }

  // BR-16 & BR-038: Candidates may apply only to published jobs
  if (params.jobStatus !== 'published') {
    throw new DomainError(
      'VALIDATION_FAILED',
      'This job is not accepting applications right now (BR-16).'
    );
  }

  // BR-15 & BR-039: Duplicate active application check
  if (
    hasActiveApplicationFor(params.existingApplications, params.jobId, params.candidateProfileId)
  ) {
    throw new DomainError('CONFLICT', 'An active application for this job already exists (BR-15).');
  }

  const now = new Date().toISOString();
  return {
    id: params.id || crypto.randomUUID(),
    jobId: params.jobId,
    candidateId: params.candidateProfileId,
    status: 'submitted',
    coverLetter: params.coverLetter?.trim(),
    attachedEvidenceIds: params.attachedEvidenceIds || [],
    submittedAt: now,
    createdAt: now,
    updatedAt: now,
  };
}

/**
 * The candidate answers an offer (GAP-050, DEC-C01): accepting moves
 * `offered` to `hired` and records the hire; declining is a withdrawal. Every
 * other move after submission stays with the hiring team (BR-040).
 */
export function candidateAcceptsOffer(
  from: ApplicationState,
  to: ApplicationState,
  isCandidateOwner: boolean
): boolean {
  return isCandidateOwner && from === 'offered' && to === 'hired';
}

/**
 * Transitions an application's state along the ATS candidate pipeline (BR-03, BR-040, BR-041).
 */
export function transitionApplicationState(
  application: JobApplication,
  targetState: ApplicationState,
  actor: {
    userId: string;
    roles: Role[];
    isCandidateOwner: boolean;
    isRecruiterForJob: boolean;
  },
  reason?: string
): JobApplication {
  if (!canTransitionApplication(application.status, targetState)) {
    throw new DomainError(
      'INVALID_STATE_TRANSITION',
      `Cannot transition application from ${application.status} to ${targetState} (BR-041).`
    );
  }

  // Candidate withdrawal permission
  if (targetState === 'withdrawn') {
    if (!actor.isCandidateOwner) {
      throw new DomainError('FORBIDDEN', 'Only the candidate may withdraw their application.');
    }
  } else if (!candidateAcceptsOffer(application.status, targetState, actor.isCandidateOwner)) {
    // ATS Pipeline transitions (in_review, shortlisted, interviewing, offered, hired, rejected)
    // Nobody decides their own application, whatever roles they hold (GAP-302).
    if (actor.isCandidateOwner) {
      throw new DomainError(
        'FORBIDDEN',
        'You cannot decide your own application. Another member of the hiring team has to (BR-040).'
      );
    }
    if (!actor.isRecruiterForJob && !actor.roles.includes('platform_admin')) {
      throw new DomainError(
        'FORBIDDEN',
        'Only authorized recruiters for this job may advance candidates (BR-040).'
      );
    }
  }

  const now = new Date().toISOString();
  const updated: JobApplication = {
    ...application,
    status: targetState,
    updatedAt: now,
  };

  if (targetState === 'withdrawn') {
    updated.withdrawnAt = now;
  } else if (targetState === 'rejected') {
    updated.rejectedAt = now;
    // Record only a reason someone actually gave (C-18); never a default.
    updated.rejectionReason = reason?.trim() || undefined;
  } else if (targetState === 'hired') {
    updated.hiredAt = now;
  }

  return updated;
}

/**
 * The application as its candidate may see it. The rejection reason is the
 * hiring team's private note (BR-19: recruiter-scoped, never candidate-visible),
 * so it is left out (C-18).
 */
export function applicationForCandidate(application: JobApplication): JobApplication {
  const { rejectionReason: _rejectionReason, ...visible } = application;
  return visible;
}

/**
 * Whether the hiring team may read the candidate's profile, work history and
 * evidence because of this application. A withdrawal ends that (GAP-373).
 */
export function sharesCandidateWithTeam(application: Pick<JobApplication, 'status'>): boolean {
  return application.status !== 'withdrawn';
}

/** What the hiring team keeps of an application that was withdrawn: status and dates. */
export function withdrawnApplicationForTeam(application: JobApplication): JobApplication {
  return {
    id: application.id,
    jobId: application.jobId,
    candidateId: application.candidateId,
    status: application.status,
    attachedEvidenceIds: [],
    submittedAt: application.submittedAt,
    withdrawnAt: application.withdrawnAt,
    createdAt: application.createdAt,
    updatedAt: application.updatedAt,
  };
}
