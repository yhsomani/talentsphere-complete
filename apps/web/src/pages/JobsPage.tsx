import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { apiJson, errorMessage } from '../lib/api.js';
import { useSession } from '../lib/SessionContext.js';
import {
  EXPERIENCE_LEVEL_OPTIONS,
  JOB_TYPE_OPTIONS,
  experienceLevelLabel,
  formatDate,
  formatSalaryRange,
  jobTypeLabel,
  workModeLabel,
} from '../lib/format.js';
import type { Application, Job } from '../lib/types.js';
import {
  Button,
  ButtonLink,
  Empty,
  Input,
  LoadError,
  Loading,
  Page,
  RecordStatus,
  Avatar,
  ClockIcon,
  LevelIcon,
  Meta,
  PayIcon,
  PlaceIcon,
  Select,
} from '../components/ui/index.js';

const WORK_MODE_FILTERS = [
  { value: '', label: 'Any work mode' },
  { value: 'remote', label: 'Remote' },
  { value: 'hybrid', label: 'Hybrid' },
  { value: 'onsite', label: 'On-site' },
];
const JOB_TYPE_FILTERS = [{ value: '', label: 'Any type' }, ...JOB_TYPE_OPTIONS];
const EXPERIENCE_FILTERS = [{ value: '', label: 'Any experience' }, ...EXPERIENCE_LEVEL_OPTIONS];

type Filter = 'q' | 'mode' | 'type' | 'experience';

/** Published jobs from the API, nothing else. The filters live in the address, so Back and shared links keep them. */
export const JobsPage: React.FC = () => {
  usePageMeta('Jobs', 'Open roles posted by companies hiring on TalentSphere.');
  const session = useSession();
  const [jobs, setJobs] = useState<Job[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [applied, setApplied] = useState<Record<string, string>>({});
  const [params, setParams] = useSearchParams();
  const filter = (name: Filter) => params.get(name) ?? '';
  const setFilter = (name: Filter, value: string) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (value) next.set(name, value);
        else next.delete(name);
        return next;
      },
      { replace: true }
    );
  const query = filter('q');
  const workMode = filter('mode');
  const jobType = filter('type');
  const experience = filter('experience');

  const load = useCallback(async () => {
    try {
      const data = await apiJson<{ jobs: Job[] }>('/api/v1/jobs');
      setJobs(data.jobs);
      setError(null);
    } catch (err) {
      setError(errorMessage(err));
    }
  }, []);
  useEffect(() => {
    void load();
  }, [load]);

  // Applied state comes from the server so a refresh never re-offers Apply.
  const [appliedError, setAppliedError] = useState<string | null>(null);
  const candidate = session.status === 'ready' && !session.isRecruiter && !session.isRestricted;
  const loadApplied = useCallback(async () => {
    try {
      const data = await apiJson<{ applications: Application[] }>('/api/v1/applications/my');
      const byJob: Record<string, string> = {};
      for (const a of data.applications) {
        // The most recent application per job wins (re-applying is allowed).
        if (!byJob[a.jobId]) byJob[a.jobId] = a.status;
      }
      setApplied(byJob);
      setAppliedError(null);
    } catch (err) {
      setAppliedError(errorMessage(err));
    }
  }, []);
  useEffect(() => {
    if (candidate) void loadApplied();
  }, [candidate, loadApplied]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (jobs ?? []).filter(
      (job) =>
        (!workMode || job.workMode === workMode) &&
        (!jobType || job.jobType === jobType) &&
        (!experience || job.experienceLevel === experience) &&
        (!q ||
          [job.title, job.location, job.organization?.name ?? '', job.description]
            .join(' ')
            .toLowerCase()
            .includes(q))
    );
  }, [jobs, query, workMode, jobType, experience]);

  return (
    <Page
      title="Jobs"
      lead="Open roles from companies hiring on TalentSphere."
      actions={
        session.isRecruiter ? (
          <ButtonLink to="/hiring" data-testid="jobs-post-link">
            Post a job
          </ButtonLink>
        ) : undefined
      }
    >
      <div className="browse">
        <div role="search" className="inset filters">
          <Input
            id="jobs-search"
            label="Search"
            type="search"
            placeholder="Title, company or location"
            value={query}
            onChange={(e) => setFilter('q', e.target.value)}
            data-testid="jobs-search"
          />
          <Select
            id="jobs-work-mode"
            label="Work mode"
            value={workMode}
            onChange={(e) => setFilter('mode', e.target.value)}
            options={WORK_MODE_FILTERS}
          />
          <Select
            id="jobs-type"
            label="Job type"
            value={jobType}
            onChange={(e) => setFilter('type', e.target.value)}
            options={JOB_TYPE_FILTERS}
            data-testid="jobs-type-filter"
          />
          <Select
            id="jobs-experience"
            label="Experience"
            value={experience}
            onChange={(e) => setFilter('experience', e.target.value)}
            options={EXPERIENCE_FILTERS}
            data-testid="jobs-experience-filter"
          />
        </div>

        <div className="browse__list">
          {error && (
            <LoadError
              message={`Could not load jobs: ${error}`}
              onRetry={load}
              data-testid="jobs-error"
            />
          )}
          {candidate && appliedError && (
            <LoadError
              message={`Could not check which jobs you have applied to: ${appliedError}`}
              onRetry={loadApplied}
              data-testid="jobs-applied-error"
            />
          )}
          {!error && jobs === null && <Loading label="Loading jobs…" data-testid="jobs-loading" />}

          {jobs?.length === 0 && (
            <Empty
              title="No open roles yet"
              action={
                session.isRecruiter ? (
                  <ButtonLink to="/hiring" variant="primary">
                    Post a job
                  </ButtonLink>
                ) : (
                  <ButtonLink to="/evidence">Add work history</ButtonLink>
                )
              }
            >
              {session.isRecruiter
                ? 'Post the first job for your company. It appears here once you publish it.'
                : 'Companies publish roles here as they start hiring. Until then, add your work history so you are ready to apply.'}
            </Empty>
          )}

          {jobs !== null && jobs.length > 0 && (
            <>
              <div className="spread filters__result">
                <p aria-live="polite">
                  {visible.length === jobs.length
                    ? `${jobs.length} open ${jobs.length === 1 ? 'role' : 'roles'}`
                    : `${visible.length} of ${jobs.length} roles match`}
                </p>
                {(query || workMode || jobType || experience) && (
                  <Button
                    variant="quiet"
                    size="sm"
                    className="btn--flush"
                    onClick={() => {
                      setParams({}, { replace: true });
                      // This button goes away: start again at the search.
                      document.getElementById('jobs-search')?.focus();
                    }}
                  >
                    Clear filters
                  </Button>
                )}
              </div>
              <ul className="rows" data-testid="jobs-list">
                {visible.map((job) => {
                  const mode = workModeLabel(job.workMode);
                  const sayMode =
                    mode && !job.location.toLowerCase().includes(mode.toLowerCase()) ? mode : null;
                  const pay = formatSalaryRange(job.salaryRange);
                  const myStatus = applied[job.id];
                  return (
                    <li key={job.id} className="row jobrow" data-testid={`job-card-${job.id}`}>
                      <Avatar name={job.organization?.name} square />
                      <div>
                        <h2 className="row__title">
                          <Link to={`/jobs/${job.id}`} data-testid={`job-link-${job.id}`}>
                            {job.title}
                          </Link>
                        </h2>
                        <p className="row__meta">{job.organization?.name ?? 'Company'}</p>
                        <Meta
                          items={[
                            {
                              icon: PlaceIcon,
                              text: [job.location, sayMode].filter(Boolean).join(', '),
                            },
                            { icon: ClockIcon, text: jobTypeLabel(job.jobType) },
                            { icon: LevelIcon, text: experienceLevelLabel(job.experienceLevel) },
                            { icon: PayIcon, text: pay },
                          ]}
                        />
                      </div>
                      <div className="jobrow__end">
                        {myStatus ? (
                          <RecordStatus
                            kind="application"
                            status={myStatus}
                            data-testid={`apply-status-${job.id}`}
                          />
                        ) : (
                          <p className="row__meta">Posted {formatDate(job.updatedAt)}</p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
              {visible.length === 0 && (
                <Empty title="No roles match these filters">
                  Try a shorter search, or clear the filters to see every open role.
                </Empty>
              )}
            </>
          )}
        </div>
      </div>
    </Page>
  );
};
