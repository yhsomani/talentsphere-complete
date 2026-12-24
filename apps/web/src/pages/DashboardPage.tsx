// Registry: F-03.
import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { apiJson } from '../lib/api.js';
import { useSession } from '../lib/SessionContext.js';
import { jobTypeLabel } from '../lib/format.js';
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
  StageCounts,
  StageTrack,
  Avatar,
  Meta,
  PlaceIcon,
  ClockIcon,
} from '../components/ui/index.js';
import { NextMove, type Step } from '../components/NextMove.js';
import { RecordChart } from '../components/RecordChart.js';
import { SessionErrorNotice } from '../components/SessionErrorNotice.js';

interface WorkHistorySummary {
  id: string;
  title: string;
  companyName: string;
  verificationScore: number;
  startDate: string;
  endDate?: string | null;
  isCurrent?: boolean;
  emailVerifiedAt?: string;
  references?: Array<{ status: string }>;
}

interface CandidateData {
  applications: Application[];
  history: WorkHistorySummary[];
  evidence: EvidenceItem[];
  jobs: Job[];
}

type DataKey = keyof CandidateData;

const DATA_KEYS: readonly DataKey[] = ['applications', 'history', 'evidence', 'jobs'];

const DATA_NAMES: Record<DataKey, string> = {
  applications: 'your applications',
  history: 'your work history',
  evidence: 'your evidence',
  jobs: 'new jobs',
};

const fetchers: { [K in DataKey]: (userId: string) => Promise<CandidateData[K]> } = {
  applications: () =>
    apiJson<{ applications: Application[] }>('/api/v1/applications/my').then((r) => r.applications),
  history: (userId) =>
    apiJson<{ workHistories: WorkHistorySummary[] }>(
      `/api/v1/candidates/${userId}/work-history`
    ).then((r) => r.workHistories),
  evidence: () =>
    apiJson<{ evidence: EvidenceItem[] }>('/api/v1/evidence/mine').then((r) => r.evidence),
  jobs: () => apiJson<{ jobs: Job[] }>('/api/v1/jobs').then((r) => r.jobs),
};

/** The retry button is about to go: keep focus in the page. */
const keepFocus = () => {
  if (document.activeElement?.closest('[data-testid="load-error-retry"]')) {
    document.getElementById('main-content')?.focus();
  }
};

const CandidateDashboard: React.FC = () => {
  const session = useSession();
  const profile = session.profile;
  const [data, setData] = useState<Partial<CandidateData>>({});
  const [failed, setFailed] = useState<readonly DataKey[]>([]);
  const [settled, setSettled] = useState(false);

  // Each load stands alone: one failure leaves the rest of the page, and a
  // retry repeats only what failed.
  const load = useCallback(async (userId: string, keys: readonly DataKey[]) => {
    const results = await Promise.allSettled(keys.map((key) => fetchers[key](userId)));
    const loaded: Partial<CandidateData> = {};
    const lost: DataKey[] = [];
    results.forEach((result, i) => {
      if (result.status === 'fulfilled') Object.assign(loaded, { [keys[i]]: result.value });
      else lost.push(keys[i]);
    });
    return { loaded, lost };
  }, []);

  useEffect(() => {
    if (!session.user) return;
    let cancelled = false;
    void load(session.user.id, DATA_KEYS).then(({ loaded, lost }) => {
      if (cancelled) return;
      setData((current) => ({ ...current, ...loaded }));
      setFailed(lost);
      setSettled(true);
    });
    return () => {
      cancelled = true;
    };
  }, [session.user, load]);

  const retry = async () => {
    if (!session.user) return;
    const { loaded, lost } = await load(session.user.id, failed);
    if (lost.length === 0) keepFocus();
    setData((current) => ({ ...current, ...loaded }));
    setFailed(lost);
  };

  if (!settled) {
    return <Loading label="Loading your dashboard…" rows={4} data-testid="dashboard-loading" />;
  }

  const loadProblem =
    failed.length > 0 ? (
      <LoadError
        message={`Could not load ${failed.map((k) => DATA_NAMES[k]).join(', ')}.`}
        onRetry={retry}
      />
    ) : null;
  if (DATA_KEYS.every((k) => !data[k])) return loadProblem;

  const applications = data.applications ?? [];
  const history = data.history ?? [];
  const evidence = data.evidence ?? [];
  const jobs = data.jobs ?? [];
  const missing = 'Not loaded';

  const active = applications.filter((a) => ACTIVE_APPLICATION_STATUSES.includes(a.status));
  const verifiedRoles = history.filter((h) => h.emailVerifiedAt).length;
  const referencesIn = history.reduce(
    (n, h) => n + (h.references ?? []).filter((r) => r.status === 'submitted').length,
    0
  );
  const appliedJobIds = new Set(applications.map((a) => a.jobId));
  const freshJobs = jobs.filter((j) => !appliedJobIds.has(j.id)).slice(0, 3);

  // A step is offered only when the data that says whether it is done arrived.
  const steps: Step[] = [
    {
      done: Boolean(profile?.headline && profile?.location),
      title: 'Complete your profile',
      detail: 'Add a headline and location so recruiters know what you do and where.',
      to: '/profile',
      action: 'Edit profile',
    },
    ...(data.history
      ? [
          {
            done: history.length > 0,
            title: 'Add your work history',
            detail: 'List your current or most recent role.',
            to: '/evidence',
            action: 'Add a role',
          },
        ]
      : []),
    ...(data.history
      ? [
          {
            done: verifiedRoles > 0 || referencesIn > 0,
            title: 'Verify a role',
            detail:
              'Ask a manager or colleague for a reference. You can also confirm your work email, if the employer is on TalentSphere.',
            to: '/evidence',
            action: 'Verify',
          },
        ]
      : []),
    ...(data.applications
      ? [
          {
            done: applications.length > 0,
            title: 'Apply to a job',
            detail: 'The company sees your profile, your roles and how far each is verified.',
            to: '/jobs',
            action: 'Browse jobs',
          },
        ]
      : []),
  ];

  const offers = applications.filter((a) => a.status === 'offered');

  return (
    <div className="dash">
      {loadProblem}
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
            {offers.length === 1 ? 'Answer the offer' : 'Answer the offers'}
          </ButtonLink>
        </Notice>
      )}

      <div className="dash__grid">
        <div>
          <NextMove
            steps={steps}
            after={{
              title: 'Find your next role',
              detail: 'Keep your work history up to date, and apply when something fits.',
              to: '/jobs',
              action: 'Browse jobs',
            }}
          />
        </div>
        <div>
          <Section
            title="Your record"
            lead={
              history.length === 0
                ? undefined
                : history.every((h) => h.verificationScore === 0)
                  ? 'Each line is a stretch of your career. Get a reference for a role and its lines grow.'
                  : 'Each line is a stretch of your career. The taller it is, the better that role is proven.'
            }
            actions={
              history.length > 0 ? (
                <Link to="/evidence" className="tap">
                  Work history
                </Link>
              ) : undefined
            }
          >
            {!data.history ? (
              <p>Your work history could not be loaded.</p>
            ) : history.length === 0 ? (
              <div className="record__none">
                <p>
                  Your career appears here as a chart. Add a role, then ask someone you worked with
                  to vouch for it.
                </p>
                <ButtonLink to="/evidence" size="sm">
                  Add work history
                </ButtonLink>
              </div>
            ) : (
              <RecordChart roles={history} label="Your roles" />
            )}
            <Facts
              under
              items={[
                {
                  label: 'Applications in progress',
                  value: data.applications ? active.length : missing,
                  testId: 'figure-active-applications',
                },
                {
                  label: 'Roles confirmed by email',
                  value: data.history ? `${verifiedRoles} of ${history.length}` : missing,
                  testId: 'figure-verified-roles',
                },
                {
                  label: 'References received',
                  value: data.history ? referencesIn : missing,
                  testId: 'figure-references',
                },
                {
                  label: 'Evidence items',
                  value: data.evidence ? evidence.length : missing,
                  testId: 'figure-evidence',
                },
              ]}
            />
          </Section>
          {applications.length > 0 && (
            <Section
              first
              title="Recent applications"
              actions={
                <Link to="/applications" className="tap">
                  All applications
                </Link>
              }
            >
              <ul className="rows">
                {applications.slice(0, 4).map((a) => (
                  <li key={a.id} className="row row--tight row--avatar">
                    <Avatar name={a.job?.organization?.name} square />
                    <div>
                      <p>
                        <Link to={`/jobs/${a.jobId}`}>{a.job?.title ?? 'Job'}</Link>
                      </p>
                      <p className="row__meta">{a.job?.organization?.name}</p>
                    </div>
                    <div className="row__end">
                      <RecordStatus kind="application" status={a.status} />
                      {ACTIVE_APPLICATION_STATUSES.includes(a.status) && (
                        <StageTrack status={a.status} compact />
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </Section>
          )}
        </div>
        <div>
          <Section
            first
            title="New jobs"
            actions={
              <Link to="/jobs" className="tap" aria-label="All jobs">
                All jobs
              </Link>
            }
          >
            {!data.jobs ? (
              <p>Jobs could not be loaded.</p>
            ) : freshJobs.length === 0 ? (
              <p>
                {applications.length > 0
                  ? 'No new roles since you last applied.'
                  : 'No jobs are open right now.'}
              </p>
            ) : (
              <ul className="rows">
                {freshJobs.map((j) => (
                  <li key={j.id} className="row row--tight row--avatar">
                    <Avatar name={j.organization?.name} square />
                    <div>
                      <p>
                        <Link to={`/jobs/${j.id}`}>{j.title}</Link>
                      </p>
                      <p className="row__meta">{j.organization?.name}</p>
                      <Meta
                        items={[
                          { icon: PlaceIcon, text: j.location },
                          { icon: ClockIcon, text: jobTypeLabel(j.jobType) },
                        ]}
                      />
                    </div>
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

interface Company {
  id: string;
  name: string;
}

const RecruiterDashboard: React.FC = () => {
  const [orgs, setOrgs] = useState<Company[] | null>(null);
  const [mayCreate, setMayCreate] = useState(false);
  const [jobs, setJobs] = useState<Array<Job & { companyName: string }> | null>(null);
  const [failed, setFailed] = useState<'company' | 'jobs' | null>(null);

  // Every company of the account counts, not only the first.
  const loadJobs = useCallback(async (companies: Company[]) => {
    try {
      const perCompany = await Promise.all(
        companies.map(async (company) => {
          const res = await apiJson<{ jobs: Job[] }>(`/api/v1/organizations/${company.id}/jobs`);
          return res.jobs.map((job) => ({ ...job, companyName: company.name }));
        })
      );
      keepFocus();
      setJobs(perCompany.flat().sort((x, y) => y.createdAt.localeCompare(x.createdAt)));
      setFailed(null);
    } catch {
      setFailed('jobs');
    }
  }, []);

  const loadCompany = useCallback(async () => {
    try {
      const res = await apiJson<{ organizations: Company[]; mayCreate: boolean }>(
        '/api/v1/organizations/mine'
      );
      setOrgs(res.organizations);
      setMayCreate(res.mayCreate);
      setFailed(null);
      await loadJobs(res.organizations);
    } catch {
      setFailed('company');
    }
  }, [loadJobs]);

  useEffect(() => {
    void loadCompany();
  }, [loadCompany]);

  if (failed === 'company') {
    return <LoadError message="Could not load your company." onRetry={loadCompany} />;
  }
  if (failed === 'jobs' && orgs) {
    return <LoadError message="Could not load your jobs." onRetry={() => loadJobs(orgs)} />;
  }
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
    orgs.length === 0 && !mayCreate
      ? {
          done: false,
          title: 'Have your company added',
          detail: 'During early access, the TalentSphere team sets up each company.',
          to: '/hiring',
          action: 'See how',
        }
      : {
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
    <div className="dash">
      <div className="dash__grid">
        <div>
          <NextMove
            steps={steps}
            after={
              count('submitted') > 0
                ? {
                    title: `${count('submitted')} waiting for a first review`,
                    detail: 'Your team has not started a review of these applications yet.',
                    to: '/hiring',
                    action: 'Review applicants',
                  }
                : {
                    title: 'Nobody is waiting for you',
                    detail: 'Every application has had a first review.',
                    to: '/hiring',
                    action: 'Open hiring',
                  }
            }
          />
        </div>
        <div>
          <Section title="Applicants by stage">
            {jobs.length === 0 ? (
              <p>Post your first job, and the people who apply are counted here.</p>
            ) : (
              <>
                <StageCounts
                  count={count}
                  label="Applicants by stage"
                  toReviewTestId="figure-unreviewed"
                />
                <Facts
                  under
                  items={[
                    {
                      label: 'Active applicants',
                      value: activeApplicants,
                      testId: 'figure-active-applicants',
                    },
                    { label: 'Published jobs', value: published, testId: 'figure-published-jobs' },
                    { label: 'Hired', value: count('hired'), testId: 'figure-hired' },
                  ]}
                />
              </>
            )}
          </Section>
          {hiring.length > 0 && (
            <Section
              first
              title="Open jobs"
              actions={
                <Link to="/hiring" className="tap">
                  All your jobs
                </Link>
              }
            >
              <ul className="rows">
                {hiring.slice(0, 5).map((j) => {
                  const waiting = j.applicationCounts?.submitted ?? 0;
                  return (
                    <li key={j.id} className="row row--tight row--side">
                      <p>
                        <Link to={`/hiring/jobs/${j.id}`}>{j.title}</Link>
                      </p>
                      <p className="row__meta">
                        {orgs.length > 1 && `${j.companyName}. `}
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
          : !session.isRecruiter
            ? session.profile?.headline
            : session.memberships.length > 1
              ? `Hiring at ${session.memberships.length} companies.`
              : session.memberships[0]?.organizationName &&
                `Hiring at ${session.memberships[0].organizationName}.`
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
            Your account is restricted. You can read the reason and appeal the decision. You can
            still download or delete your data and change your password from your profile.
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
