import { DomainError, type Role } from './core.js';

/**
 * How much experience a job asks for (plan TS-09, finding P-07). "Fresher"
 * means a recent graduate or someone with no paid experience yet.
 */
export const EXPERIENCE_LEVELS = ['fresher', 'junior', 'mid', 'senior'] as const;
export type ExperienceLevel = (typeof EXPERIENCE_LEVELS)[number];

export type JobStatus =
  'draft' | 'pending_approval' | 'approved' | 'published' | 'paused' | 'closed' | 'archived';

export interface Job {
  id: string;
  orgId: string;
  title: string;
  description: string;
  location: string;
  workMode?: 'remote' | 'hybrid' | 'onsite';
  jobType?: 'full_time' | 'part_time' | 'contract' | 'internship';
  experienceLevel?: ExperienceLevel;
  status: JobStatus;
  requiredSkillIds: string[];
  salaryRange?: {
    minMinor: number;
    maxMinor: number;
    currency: string;
  };
  createdAt: string;
  updatedAt: string;
}

export const ALLOWED_JOB_TRANSITIONS: Record<JobStatus, JobStatus[]> = {
  draft: ['pending_approval', 'published', 'archived'],
  pending_approval: ['approved', 'draft', 'archived'],
  approved: ['published', 'draft', 'archived'],
  published: ['paused', 'closed', 'archived'],
  paused: ['published', 'closed', 'archived'],
  closed: ['archived'],
  archived: [],
};

export function canTransitionJob(from: JobStatus, to: JobStatus): boolean {
  return ALLOWED_JOB_TRANSITIONS[from]?.includes(to) ?? false;
}

export interface CreateJobParams {
  id?: string;
  orgId: string;
  title: string;
  description: string;
  location: string;
  workMode?: 'remote' | 'hybrid' | 'onsite';
  jobType?: 'full_time' | 'part_time' | 'contract' | 'internship';
  experienceLevel?: ExperienceLevel;
  requiredSkillIds?: string[];
  salaryRange?: {
    minMinor: number;
    maxMinor: number;
    currency: string;
  };
  actor: {
    userId: string;
    roles: Role[];
    orgId?: string;
  };
}

/**
 * Creates a job posting.
 * Under BR-01 & BR-12: Must be created by an authorized recruiter for their organization.
 */
export function createJobPosting(params: CreateJobParams): Job {
  const isAuthorizedRecruiter =
    params.actor.roles.includes('recruiter') || params.actor.roles.includes('platform_admin');

  if (!isAuthorizedRecruiter) {
    throw new DomainError('FORBIDDEN', 'Only recruiters or administrators may post jobs (BR-01).');
  }

  if (
    params.actor.orgId &&
    params.actor.orgId !== params.orgId &&
    !params.actor.roles.includes('platform_admin')
  ) {
    throw new DomainError(
      'FORBIDDEN',
      'Recruiters may only post jobs for their assigned organization (BR-12).'
    );
  }

  if (!params.title || params.title.trim().length < 3) {
    throw new DomainError('VALIDATION_FAILED', 'Job title must be at least 3 characters.');
  }

  if (!params.description || params.description.trim().length < 10) {
    throw new DomainError('VALIDATION_FAILED', 'Job description must be at least 10 characters.');
  }

  if (!params.location || params.location.trim().length < 2) {
    throw new DomainError('VALIDATION_FAILED', 'Job location must be at least 2 characters.');
  }

  if (params.salaryRange) {
    if (
      params.salaryRange.minMinor < 0 ||
      params.salaryRange.maxMinor < params.salaryRange.minMinor
    ) {
      throw new DomainError(
        'VALIDATION_FAILED',
        'Invalid salary range: min must be non-negative and max >= min.'
      );
    }
  }

  const now = new Date().toISOString();
  return {
    id: params.id || crypto.randomUUID(),
    orgId: params.orgId,
    title: params.title.trim(),
    description: params.description.trim(),
    location: params.location.trim(),
    workMode: params.workMode,
    jobType: params.jobType,
    experienceLevel: params.experienceLevel,
    status: 'draft',
    requiredSkillIds: params.requiredSkillIds || [],
    salaryRange: params.salaryRange,
    createdAt: now,
    updatedAt: now,
  };
}

/**
 * The company's open jobs, closed because nobody who runs the company is left
 * to answer applicants (ADR-024). Drafts and finished jobs stay as they are.
 */
export function closeOpenJobs(jobs: readonly Job[], nowIso: string): { from: Job; to: Job }[] {
  return jobs
    .filter((job) => canTransitionJob(job.status, 'closed'))
    .map((from) => ({ from, to: { ...from, status: 'closed', updatedAt: nowIso } }));
}

/**
 * The company's published jobs, paused because its last active owner or admin
 * left, was demoted or was suspended (GAP-376). Whoever takes over can publish
 * them again, so the applicants are not told that the job ended.
 */
export function pauseOpenJobs(jobs: readonly Job[], nowIso: string): { from: Job; to: Job }[] {
  return jobs
    .filter((job) => job.status === 'published')
    .map((from) => ({ from, to: { ...from, status: 'paused', updatedAt: nowIso } }));
}

/** Whether this change ends a job that people could apply to, so that applicants are told (GAP-306). */
export function endsOpenJob(from: JobStatus, to: JobStatus): boolean {
  const open = (status: JobStatus) => status === 'published' || status === 'paused';
  return open(from) && !open(to);
}

/**
 * A job that a moderator closed, after an appeal against that decision was
 * accepted (GAP-298). It is paused, not published: the hiring team decides
 * whether to open it again, and its plan limit applies when it does. A job the
 * team archived meanwhile stays archived. The only way out of `closed` besides
 * archiving; the team itself cannot reopen a job.
 */
export function reopenAfterAppeal(job: Job, nowIso: string): Job {
  return job.status === 'closed' ? { ...job, status: 'paused', updatedAt: nowIso } : job;
}

/**
 * Transitions job lifecycle status with role and ownership checks.
 */
export function transitionJobStatus(
  job: Job,
  targetStatus: JobStatus,
  actor: { userId: string; roles: Role[]; orgId?: string }
): Job {
  const isAuthorized =
    actor.roles.includes('platform_admin') ||
    (actor.roles.includes('recruiter') && actor.orgId === job.orgId);

  if (!isAuthorized) {
    throw new DomainError(
      'FORBIDDEN',
      'You do not have permission to manage this job posting (BR-12).'
    );
  }

  if (!canTransitionJob(job.status, targetStatus)) {
    throw new DomainError(
      'INVALID_STATE_TRANSITION',
      `Cannot transition job from ${job.status} to ${targetStatus} (BR-11).`
    );
  }

  // Pay is stated before a job first becomes public. Resuming a paused job is
  // exempt: it was public already and a posted job cannot be edited.
  if (targetStatus === 'published' && job.status !== 'paused' && !job.salaryRange) {
    throw new DomainError(
      'VALIDATION_FAILED',
      'A job needs a pay range before it can be published. Create the posting again with one.'
    );
  }

  const now = new Date().toISOString();
  return {
    ...job,
    status: targetStatus,
    updatedAt: now,
  };
}
