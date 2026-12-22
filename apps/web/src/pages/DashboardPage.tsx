import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { apiJson } from '../lib/api.js';
import { useSession } from '../lib/SessionContext.js';
import { formatDate } from '../lib/format.js';
import {
  ACTIVE_APPLICATION_STATUSES,
  type Application,
  type EvidenceItem,
  type Job,
} from '../lib/types.js';
import {
  ButtonLink,
  Facts,
  LoadError,
  Loading,
  Notice,
  Page,
  RecordStatus,
  Section,
} from '../components/ui/index.js';
import { SessionErrorNotice } from '../components/SessionErrorNotice.js';

interface WorkHistorySummary {
  id: string;
  emailVerifiedAt?: string;
  badgeTier: string;
  references?: Array<{ status: string }>;
}

interface Step {
  done: boolean;
  title: string;
  detail: string;
  to: string;
  action: string;
}

/**
 * What to do next, from the account's real data. It is an ordered list because
 * each step builds on the last; only the first open one asks for attention.
 */
const NextSteps: React.FC<{ steps: Step[] }> = ({ steps }) => {
  const done = steps.filter((s) => s.done).length;
  const next = steps.findIndex((s) => !s.done);
  return (
    <Section
      first
      title={next < 0 ? 'You’re all set' : 'Next steps'}
      lead={next < 0 ? 'Every step here is done.' : `${done} of ${steps.length} done.`}
    >
      <ol className="steps" data-testid="next-steps">
        {steps.map((step, i) => (
          <li key={step.title} data-testid={`step-${i + 1}`} data-done={step.done}>
            <span className="steps__mark" aria-hidden="true" />
            <div>
              <h3>
                {step.title}
                {step.done && <span className="sr-only"> (done)</span>}
              </h3>
              {!step.done && <p>{step.detail}</p>}
            </div>
            {!step.done && (
              <ButtonLink to={step.to} size="sm" variant={i === next ? 'primary' : 'secondary'}>
                {step.action}
              </ButtonLink>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
};

const CandidateDashboard: React.FC = () => {
  const session = useSession();
  const profile = session.profile;
  const [applications, setApplications] = useState<Application[] | null>(null);
  const [history, setHistory] = useState<WorkHistorySummary[] | null>(null);
  const [evidence, setEvidence] = useState<EvidenceItem[] | null>(null);
  const [jobs, setJobs] = useState<Job[] | null>(null);
  const [failed, setFailed] = useState(false);
  // Whether a career goal is set (GAP-052). A failed read leaves it unknown and
  // hides that step rather than failing the whole dashboard.
  const [hasGoal, setHasGoal] = useState<boolean | null>(null);

  useEffect(() => {
    if (!session.user) return;
    let cancelled = false;
    Promise.all([
      apiJson<{ applications: Application[] }>('/api/v1/applications/my'),
      apiJson<{ workHistories: WorkHistorySummary[] }>(
        `/api/v1/candidates/${session.user.id}/work-history`
      ),
      apiJson<{ evidence: EvidenceItem[] }>('/api/v1/evidence/mine'),
      apiJson<{ jobs: Job[] }>('/api/v1/jobs'),
      // Loaded with the rest so the step does not appear late and shift the list.
      apiJson<{ goal: unknown }>('/api/v1/goals/mine').then(
        (res) => Boolean(res.goal),
        () => null
      ),
    ])
      .then(([a, h, e, j, goal]) => {
        if (cancelled) return;
        setHasGoal(goal);
        setApplications(a.applications);
        setHistory(h.workHistories);
        setEvidence(e.evidence);
        setJobs(j.jobs);
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [session.user]);

  if (failed) return <LoadError message="Could not load your dashboard." />;
  if (!applications || !history || !evidence || !jobs) {
    return <Loading label="Loading your dashboard…" rows={4} data-testid="dashboard-loading" />;
  }

  const active = applications.filter((a) => ACTIVE_APPLICATION_STATUSES.includes(a.status));
  const verifiedRoles = history.filter((h) => h.emailVerifiedAt).length;
  const referencesIn = history.reduce(
    (n, h) => n + (h.references ?? []).filter((r) => r.status === 'submitted').length,
    0
  );
  const appliedJobIds = new Set(applications.map((a) => a.jobId));
  const freshJobs = jobs.filter((j) => !appliedJobIds.has(j.id)).slice(0, 3);

  const steps: Step[] = [
    {
      done: Boolean(profile?.headline && profile?.location),
      title: 'Complete your profile',
      detail: 'Add a headline and location so recruiters know what you do and where.',
      to: '/profile',
      action: 'Edit profile',
    },
    {
      done: history.length > 0,
      title: 'Add your work history',
      detail: 'List your current or most recent role.',
      to: '/evidence',
      action: 'Add a role',
    },
    ...(hasGoal === null
      ? []
      : [
          {
            done: hasGoal,
            title: 'Set a career goal',
            detail: 'Name the role you want next and see which skills its postings ask for.',
            to: '/goal',
            action: 'Set a goal',
          },
        ]),
    {
      done: verifiedRoles > 0,
      title: 'Verify a role',
      detail: 'Confirm a work email at that employer. It raises the role to bronze.',
      to: '/evidence',
      action: 'Verify',
    },
    {
      done: applications.length > 0,
      title: 'Apply to a job',
      detail: 'Companies see your profile and how your history is verified.',
      to: '/jobs',
      action: 'Browse jobs',
    },
  ];

  const offers = applications.filter((a) => a.status === 'offered');

  return (
    <div className="stack--lg">
      {offers.length > 0 && (
        <Notice tone="warning" className="notice--row" data-testid="offer-waiting">
          <span>
            {offers.length === 1 ? (
              <>
                You have an offer for <strong>{offers[0].job?.title ?? 'a job'}</strong>
                {offers[0].job?.organization ? ` at ${offers[0].job.organization.name}` : ''}.
              </>
            ) : (
              `You have ${offers.length} offers waiting for an answer.`
            )}
          </span>
          <ButtonLink to="/applications" size="sm">
            Answer the offer
          </ButtonLink>
        </Notice>
      )}

      <section aria-label="Summary" className="figures">
        <Facts
          figures
          items={[
            {
              label: 'Applications in progress',
              value: active.length,
              testId: 'figure-active-applications',
            },
            {
              label: 'Roles with a confirmed work email',
              value: `${verifiedRoles} of ${history.length}`,
              testId: 'figure-verified-roles',
            },
            { label: 'References received', value: referencesIn, testId: 'figure-references' },
            { label: 'Evidence items', value: evidence.length, testId: 'figure-evidence' },
          ]}
        />
      </section>

      <div className="beside">
        <NextSteps steps={steps} />

        <div>
          {applications.length > 0 && (
            <Section
              first
              title="Recent applications"
              actions={<Link to="/applications">All applications</Link>}
            >
              <ul className="rows">
                {applications.slice(0, 5).map((a) => (
                  <li key={a.id} className="row row--tight">
                    <p>
                      <Link to={`/jobs/${a.jobId}`}>{a.job?.title ?? 'Job'}</Link>
                    </p>
                    <p className="spread">
                      <span className="row__meta">{a.job?.organization?.name}</span>
                      <RecordStatus kind="application" status={a.status} />
                    </p>
                  </li>
                ))}
              </ul>
            </Section>
          )}
          <Section
            first
            title="New jobs"
            actions={
              <Link to="/jobs" aria-label="All jobs">
                All jobs
              </Link>
            }
          >
            {freshJobs.length === 0 ? (
              <p>No new roles since you last applied.</p>
            ) : (
              <ul className="rows">
                {freshJobs.map((j) => (
                  <li key={j.id} className="row row--tight">
                    <p>
                      <Link to={`/jobs/${j.id}`}>{j.title}</Link>
                    </p>
                    <p className="row__meta">
                      {[j.organization?.name, j.location].filter(Boolean).join(', ')}. Posted{' '}
                      {formatDate(j.updatedAt)}.
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </Section>
        </div>
      </div>
    </div>
  );
};

const RecruiterDashboard: React.FC = () => {
  const [orgs, setOrgs] = useState<Array<{ id: string; name: string }> | null>(null);
  const [jobs, setJobs] = useState<Job[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    apiJson<{ organizations: Array<{ id: string; name: string }> }>('/api/v1/organizations/mine')
      .then(async (res) => {
        if (cancelled) return;
        setOrgs(res.organizations);
        if (res.organizations[0]) {
          const j = await apiJson<{ jobs: Job[] }>(
            `/api/v1/organizations/${res.organizations[0].id}/jobs`
          );
          if (!cancelled) setJobs(j.jobs);
        } else {
          setJobs([]);
        }
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, []);

  if (failed) return <LoadError message="Could not load your dashboard." />;
  if (!orgs || !jobs) {
    return <Loading label="Loading your dashboard…" rows={4} data-testid="dashboard-loading" />;
  }

  const count = (status: string) =>
    jobs.reduce((n, j) => n + (j.applicationCounts?.[status] ?? 0), 0);
  const published = jobs.filter((j) => j.status === 'published').length;
  const activeApplicants = ACTIVE_APPLICATION_STATUSES.reduce((n, s) => n + count(s), 0);
  const anyApplicantMoved = jobs.some((j) =>
    Object.entries(j.applicationCounts ?? {}).some(([s, n]) => s !== 'submitted' && n > 0)
  );

  const steps: Step[] = [
    {
      done: orgs.length > 0,
      title: 'Set up your company',
      detail: 'Jobs are posted on behalf of a company.',
      to: '/hiring',
      action: 'Set up',
    },
    {
      done: jobs.length > 0,
      title: 'Post a job',
      detail: 'Describe the role, location and pay range.',
      to: '/hiring',
      action: 'Post a job',
    },
    {
      done: published > 0,
      title: 'Publish it',
      detail: 'Published jobs appear on the Jobs page.',
      to: '/hiring',
      action: 'Go to jobs',
    },
    {
      done: anyApplicantMoved,
      title: 'Review applicants',
      detail: 'Move people through review, shortlist, interviews and offer.',
      to: '/hiring',
      action: 'Review',
    },
  ];

  const hiring = jobs.filter((j) => ['published', 'paused'].includes(j.status));

  return (
    <div className="stack--lg">
      <section aria-label="Summary" className="figures">
        <Facts
          figures
          items={[
            {
              label: 'Waiting for first review',
              value: count('submitted'),
              testId: 'figure-unreviewed',
            },
            {
              label: 'Active applicants',
              value: activeApplicants,
              testId: 'figure-active-applicants',
            },
            { label: 'Published jobs', value: published, testId: 'figure-published-jobs' },
            { label: 'Hired', value: count('hired'), testId: 'figure-hired' },
          ]}
        />
      </section>
      <div className={hiring.length > 0 ? 'beside' : undefined}>
        <NextSteps steps={steps} />
        {hiring.length > 0 && (
          <Section first title="Open jobs" actions={<Link to="/hiring">All your jobs</Link>}>
            <ul className="rows">
              {hiring.slice(0, 5).map((j) => {
                const waiting = j.applicationCounts?.submitted ?? 0;
                return (
                  <li key={j.id} className="row row--tight">
                    <p>
                      <Link to={`/hiring/jobs/${j.id}`}>{j.title}</Link>
                    </p>
                    <p className="row__meta">
                      {waiting === 0
                        ? 'No applications waiting for a first review.'
                        : `${waiting} waiting for a first review.`}
                    </p>
                  </li>
                );
              })}
            </ul>
          </Section>
        )}
      </div>
    </div>
  );
};

export const DashboardPage: React.FC = () => {
  usePageMeta('Dashboard', 'Your applications, work history and what to do next on TalentSphere.');
  const session = useSession();

  const name = session.profile?.fullName;
  return (
    <Page
      title={name ?? 'Dashboard'}
      lead={
        session.isRestricted
          ? undefined
          : session.isRecruiter
            ? session.memberships[0]?.organizationName
              ? `Hiring at ${session.memberships[0].organizationName}.`
              : 'Set up your company to start hiring.'
            : session.profile?.headline || 'Your applications, work history and what to do next.'
      }
      actions={
        session.isRecruiter && !session.isRestricted ? (
          <ButtonLink to="/hiring" data-testid="dashboard-hiring-link">
            Open hiring
          </ButtonLink>
        ) : undefined
      }
    >
      {session.status === 'error' ? (
        <SessionErrorNotice />
      ) : session.status !== 'ready' ? (
        <Loading label="Loading your dashboard…" rows={4} data-testid="dashboard-loading" />
      ) : session.isRestricted ? (
        <Notice tone="warning" data-testid="restricted-notice">
          <p>
            Your account is restricted. If this followed a report, you can read the decision and
            appeal it. You can still download or delete your data and change your password from your
            profile.
          </p>
          <div className="cluster">
            <ButtonLink to="/reports" data-testid="restricted-reports-link">
              Reports and decisions
            </ButtonLink>
            <ButtonLink to="/profile" data-testid="restricted-profile-link">
              Go to your profile
            </ButtonLink>
          </div>
        </Notice>
      ) : session.isRecruiter ? (
        <RecruiterDashboard />
      ) : (
        <CandidateDashboard />
      )}
    </Page>
  );
};
