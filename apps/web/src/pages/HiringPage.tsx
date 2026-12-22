import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { ApiError, apiJson, errorMessage } from '../lib/api.js';
import { useSession } from '../lib/SessionContext.js';
import { EXPERIENCE_LEVEL_OPTIONS, formatDate } from '../lib/format.js';
import {
  ACTIVE_APPLICATION_STATUSES,
  JOB_TRANSITIONS,
  type Job,
  type Skill,
} from '../lib/types.js';
import {
  Button,
  ButtonLink,
  Check,
  Empty,
  Input,
  LoadError,
  Loading,
  Modal,
  Notice,
  Page,
  RecordStatus,
  Section,
  Select,
  TextArea,
} from '../components/ui/index.js';

interface Organization {
  id: string;
  name: string;
  slug: string;
  website?: string;
  description?: string;
  membershipRole: string;
  /** What this account's role allows in the organization (ADR-032). */
  permissions?: string[];
}

const slugify = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 50);

const WORK_MODES = [
  { value: 'remote', label: 'Remote' },
  { value: 'hybrid', label: 'Hybrid' },
  { value: 'onsite', label: 'On-site' },
];
const JOB_TYPES = [
  { value: 'full_time', label: 'Full-time' },
  { value: 'part_time', label: 'Part-time' },
  { value: 'contract', label: 'Contract' },
  { value: 'internship', label: 'Internship' },
];
const CURRENCIES = ['USD', 'EUR', 'GBP', 'INR', 'CAD', 'AUD'].map((c) => ({ value: c, label: c }));

/** Status changes offered as buttons, in the words a hiring team uses. */
const JOB_ACTIONS: ReadonlyArray<{ to: string; label: string }> = [
  { to: 'published', label: 'Publish' },
  { to: 'paused', label: 'Pause' },
  { to: 'closed', label: 'Close' },
];

const CreateOrganization: React.FC<{ onCreated: () => Promise<void> }> = ({ onCreated }) => {
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [slugEdited, setSlugEdited] = useState(false);
  const [website, setWebsite] = useState('');
  const [description, setDescription] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setError(null);
    const finalSlug = slug || slugify(name);
    if (name.trim().length < 2 || finalSlug.length < 2) {
      setError('Enter your company name.');
      return;
    }
    setBusy(true);
    try {
      await apiJson('/api/v1/organizations', {
        method: 'POST',
        body: JSON.stringify({
          name: name.trim(),
          slug: finalSlug,
          ...(website.trim() ? { website: website.trim() } : {}),
          ...(description.trim() ? { description: description.trim() } : {}),
        }),
      });
      await onCreated();
    } catch (err) {
      setError(
        err instanceof ApiError && err.status === 409
          ? `The handle “${finalSlug}” is already taken. Choose another.`
          : errorMessage(err)
      );
      if (err instanceof ApiError && err.status === 409) setSlugEdited(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Section
      title="Set up your company"
      lead="Jobs are posted on behalf of a company. You become its owner and can post right away."
      split
    >
      <form onSubmit={submit} data-testid="org-form" className="formcol" noValidate>
        <Input
          id="org-name"
          label="Company name"
          required
          autoComplete="organization"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (!slugEdited) setSlug(slugify(e.target.value));
          }}
          data-testid="org-name"
        />
        <Input
          id="org-slug"
          label="Company handle"
          hint="Lowercase letters, numbers and hyphens. Used in links to your company."
          value={slug}
          onChange={(e) => {
            setSlugEdited(true);
            setSlug(slugify(e.target.value));
          }}
          data-testid="org-slug"
        />
        <Input
          id="org-website"
          label="Website"
          optional
          type="url"
          hint="Starting with https://"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
        <TextArea
          id="org-description"
          label="What does the company do?"
          optional
          maxLength={1000}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        {error && (
          <Notice tone="error" className="gap-below" data-testid="org-error">
            {error}
          </Notice>
        )}
        <Button type="submit" variant="primary" loading={busy} data-testid="org-submit">
          Create company
        </Button>
      </form>
    </Section>
  );
};

const JobForm: React.FC<{
  orgId: string;
  skills: Skill[];
  onClose: () => void;
  onSaved: () => Promise<void>;
}> = ({ orgId, skills, onClose, onSaved }) => {
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [workMode, setWorkMode] = useState('remote');
  const [jobType, setJobType] = useState('full_time');
  const [experienceLevel, setExperienceLevel] = useState('');
  const [description, setDescription] = useState('');
  const [salaryMin, setSalaryMin] = useState('');
  const [salaryMax, setSalaryMax] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [skillIds, setSkillIds] = useState<string[]>([]);
  const [publishNow, setPublishNow] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inFlight = useRef(false);
  // The job this form already created. If publishing failed after the create
  // succeeded, a retry publishes that draft instead of creating a second job
  // (audit FE-04).
  const createdJobId = useRef<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlight.current) return;
    setError(null);
    if (title.trim().length < 3) return setError('Give the job a title of at least 3 characters.');
    if (location.trim().length < 2)
      return setError('Add a location (a city, a region or “Remote”).');
    if (description.trim().length < 10)
      return setError('Describe the role in at least a sentence.');
    const min = salaryMin ? Math.round(Number(salaryMin) * 100) : undefined;
    const max = salaryMax ? Math.round(Number(salaryMax) * 100) : undefined;
    if ((min === undefined) !== (max === undefined)) {
      return setError('Give both ends of the salary range, or leave both empty.');
    }
    if (
      min !== undefined &&
      max !== undefined &&
      (Number.isNaN(min) || Number.isNaN(max) || min < 0 || max < min)
    ) {
      return setError('The salary range must be two positive numbers, lowest first.');
    }

    inFlight.current = true;
    setBusy(true);
    try {
      let jobId = createdJobId.current;
      if (!jobId) {
        const created = await apiJson<{ job: Job }>('/api/v1/jobs', {
          method: 'POST',
          body: JSON.stringify({
            orgId,
            title: title.trim(),
            location: location.trim(),
            workMode,
            jobType,
            ...(experienceLevel ? { experienceLevel } : {}),
            description: description.trim(),
            ...(skillIds.length ? { requiredSkillIds: skillIds } : {}),
            ...(min !== undefined && max !== undefined
              ? { salaryMinMinor: min, salaryMaxMinor: max, currency }
              : {}),
          }),
        });
        jobId = created.job.id;
        createdJobId.current = jobId;
      }
      if (publishNow) {
        await apiJson(`/api/v1/jobs/${jobId}/status`, {
          method: 'PATCH',
          body: JSON.stringify({ status: 'published' }),
        }).catch((err) => {
          // The draft exists; say exactly what did not happen.
          throw new Error(`Saved as a draft, but publishing failed: ${errorMessage(err)}`);
        });
      }
      await onSaved();
      onClose();
    } catch (err) {
      setError(errorMessage(err));
      // A draft may exist now; refresh so the list is truthful either way.
      await onSaved().catch(() => undefined);
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  };

  return (
    <Modal isOpen onClose={onClose} busy={busy} title="Post a job" wide>
      <form onSubmit={submit} data-testid="job-form" noValidate>
        <Input
          id="job-title"
          label="Job title"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          data-testid="job-title"
        />
        <Input
          id="job-location"
          label="Location"
          required
          hint="A city, a region, or “Remote”."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          data-testid="job-location"
        />
        <div className="fields fields--3">
          <Select
            id="job-work-mode"
            label="Work mode"
            value={workMode}
            onChange={(e) => setWorkMode(e.target.value)}
            options={WORK_MODES}
          />
          <Select
            id="job-type"
            label="Employment type"
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            options={JOB_TYPES}
          />
          <Select
            id="job-experience"
            label="Experience"
            value={experienceLevel}
            onChange={(e) => setExperienceLevel(e.target.value)}
            options={[{ value: '', label: 'Not stated' }, ...EXPERIENCE_LEVEL_OPTIONS]}
            data-testid="job-experience"
          />
        </div>
        <TextArea
          id="job-description"
          label="Description"
          required
          rows={8}
          maxLength={10000}
          hint="What the person will do, what you need from them, and how you work."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          data-testid="job-description"
        />
        <fieldset className="group">
          <legend>
            Yearly salary range <span className="field__optional">(optional)</span>
          </legend>
          <div className="fields fields--3">
            <Input
              id="job-salary-min"
              label="From"
              type="number"
              min={0}
              inputMode="numeric"
              value={salaryMin}
              onChange={(e) => setSalaryMin(e.target.value)}
            />
            <Input
              id="job-salary-max"
              label="To"
              type="number"
              min={0}
              inputMode="numeric"
              value={salaryMax}
              onChange={(e) => setSalaryMax(e.target.value)}
            />
            <Select
              id="job-currency"
              label="Currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              options={CURRENCIES}
            />
          </div>
        </fieldset>
        {skills.length > 0 && (
          <fieldset className="group">
            <legend>
              Skills <span className="field__optional">(optional)</span>
            </legend>
            <div className="picks">
              {skills.map((skill) => (
                <Check
                  key={skill.id}
                  label={skill.name}
                  checked={skillIds.includes(skill.id)}
                  onChange={(e) =>
                    setSkillIds((current) =>
                      e.target.checked
                        ? [...current, skill.id]
                        : current.filter((s) => s !== skill.id)
                    )
                  }
                />
              ))}
            </div>
          </fieldset>
        )}
        <div className="group">
          <Check
            checked={publishNow}
            onChange={(e) => setPublishNow(e.target.checked)}
            data-testid="job-publish-now"
            label="Publish now"
            hint="Otherwise it is saved as a draft only your team can see."
          />
        </div>
        {error && (
          <Notice tone="error" className="gap-below" data-testid="job-form-error">
            {error}
          </Notice>
        )}
        <div className="cluster">
          <Button type="submit" variant="primary" loading={busy} data-testid="job-submit">
            {publishNow ? 'Publish job' : 'Save draft'}
          </Button>
          <Button disabled={busy} onClick={onClose}>
            Cancel
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export const HiringPage: React.FC = () => {
  usePageMeta('Hiring', 'Post jobs for your company and review the people who apply.');
  const session = useSession();
  const [params, setParams] = useSearchParams();
  const [orgs, setOrgs] = useState<Organization[] | null>(null);
  const [jobs, setJobs] = useState<Job[] | null>(null);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [statusBusy, setStatusBusy] = useState<string | null>(null);
  const [statusError, setStatusError] = useState<string | null>(null);

  const selectedOrg = orgs?.find((o) => o.id === params.get('org')) ?? orgs?.[0];
  const selectedOrgId = selectedOrg?.id;
  const mayManageJobs = selectedOrg?.permissions?.includes('manage_jobs') ?? false;
  const mayReview = selectedOrg?.permissions?.includes('review_candidates') ?? false;

  const loadOrgs = useCallback(async () => {
    try {
      const res = await apiJson<{ organizations: Organization[] }>('/api/v1/organizations/mine');
      setOrgs(res.organizations);
      setError(null);
    } catch (err) {
      setError(errorMessage(err));
    }
  }, []);

  const loadJobs = useCallback(async () => {
    if (!selectedOrgId) return;
    try {
      const res = await apiJson<{ jobs: Job[] }>(`/api/v1/organizations/${selectedOrgId}/jobs`);
      setJobs(res.jobs);
    } catch (err) {
      setError(errorMessage(err));
    }
  }, [selectedOrgId]);

  useEffect(() => {
    void loadOrgs();
    apiJson<{ skills: Skill[] }>('/api/v1/skills')
      .then((res) => setSkills(res.skills))
      .catch(() => undefined);
  }, [loadOrgs]);

  useEffect(() => {
    void loadJobs();
  }, [loadJobs]);

  const changeStatus = async (job: Job, to: string): Promise<boolean> => {
    if (statusBusy) return false;
    setStatusBusy(job.id);
    setStatusError(null);
    try {
      await apiJson(`/api/v1/jobs/${job.id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: to }),
      });
      await loadJobs();
      return true;
    } catch (err) {
      setStatusError(`${job.title}: ${errorMessage(err)}`);
      return false;
    } finally {
      setStatusBusy(null);
    }
  };
  // Closing is permanent, so it is confirmed first (audit FE-06).
  const [closing, setClosing] = useState<Job | null>(null);

  if (session.status === 'ready' && !session.isRecruiter) {
    return (
      <Page title="Hiring" width="narrow">
        <Notice tone="info">
          Hiring tools are for hiring accounts. Your account is set up to find work, so{' '}
          <Link to="/jobs">browse jobs</Link> instead.
        </Notice>
      </Page>
    );
  }

  return (
    <Page
      title={selectedOrg ? `Hiring at ${selectedOrg.name}` : 'Hiring'}
      lead={
        selectedOrg
          ? 'Your postings and the people who applied.'
          : 'Set up your company to start posting jobs.'
      }
      actions={
        selectedOrg && mayManageJobs ? (
          <Button variant="primary" onClick={() => setFormOpen(true)} data-testid="post-job-btn">
            Post a job
          </Button>
        ) : undefined
      }
    >
      {orgs && orgs.length > 1 && (
        <div className="formcol">
          <Select
            id="hiring-org"
            label="Company"
            value={selectedOrg?.id}
            onChange={(e) => {
              setJobs(null);
              setParams({ org: e.target.value });
            }}
            options={orgs.map((o) => ({ value: o.id, label: o.name }))}
          />
        </div>
      )}

      <div className="stack gap-below">
        {error && <LoadError message={error} />}
        {selectedOrg && !mayManageJobs && (
          <Notice tone="info" data-testid="hiring-role-notice">
            {mayReview
              ? `You can review applicants at ${selectedOrg.name}. Posting and changing jobs is for its owners, admins and recruiters.`
              : `You can see the jobs at ${selectedOrg.name}. To post jobs or review applicants, ask an owner or admin to change your role.`}
          </Notice>
        )}
        {statusError && !closing && (
          <Notice tone="error" data-testid="job-status-error">
            {statusError}
          </Notice>
        )}
      </div>

      {!error && (orgs === null || (selectedOrg && jobs === null)) && (
        <Loading label="Loading your jobs…" />
      )}
      {orgs?.length === 0 && (
        <CreateOrganization
          onCreated={async () => {
            await loadOrgs();
            await session.refresh();
          }}
        />
      )}

      {selectedOrg && jobs?.length === 0 && (
        <Empty title="No jobs posted yet">
          {mayManageJobs
            ? 'Post your first role. Candidates see it on the Jobs page once it is published.'
            : 'Jobs appear here once someone at the company posts one.'}
        </Empty>
      )}

      {selectedOrg && jobs !== null && jobs.length > 0 && (
        <ul className="rows" data-testid="hiring-jobs">
          {jobs.map((job) => {
            const counts = job.applicationCounts ?? {};
            const activeCount = ACTIVE_APPLICATION_STATUSES.reduce(
              (n, s) => n + (counts[s] ?? 0),
              0
            );
            const newCount = counts.submitted ?? 0;
            const actions = JOB_ACTIONS.filter((a) => JOB_TRANSITIONS[job.status]?.includes(a.to));
            return (
              <li key={job.id} className="row postrow" data-testid={`hiring-job-${job.id}`}>
                <div>
                  <h2 className="row__title">
                    {mayReview ? <Link to={`/hiring/jobs/${job.id}`}>{job.title}</Link> : job.title}
                  </h2>
                  <p className="row__meta">
                    {job.location}. Updated {formatDate(job.updatedAt)}.
                  </p>
                </div>
                <div>
                  <RecordStatus
                    kind="job"
                    status={job.status}
                    data-testid={`hiring-job-status-${job.id}`}
                  />
                  <p>
                    {activeCount === 0
                      ? 'No active applicants'
                      : `${activeCount} active applicant${activeCount === 1 ? '' : 's'}`}
                    {newCount > 0 && (
                      <>
                        , <strong>{newCount} not yet reviewed</strong>
                      </>
                    )}
                  </p>
                </div>
                <div className="postrow__actions">
                  {mayReview && (
                    <ButtonLink to={`/hiring/jobs/${job.id}`} size="sm">
                      Review applicants
                    </ButtonLink>
                  )}
                  {(mayManageJobs ? actions : []).map((a) => (
                    <Button
                      key={a.to}
                      size="sm"
                      variant={a.to === 'published' ? 'primary' : 'quiet'}
                      loading={statusBusy === job.id}
                      aria-label={`${a.label} ${job.title}`}
                      onClick={() =>
                        a.to === 'closed' ? setClosing(job) : void changeStatus(job, a.to)
                      }
                      data-testid={`job-action-${a.to}-${job.id}`}
                    >
                      {a.label}
                    </Button>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {formOpen && selectedOrg && (
        <JobForm
          orgId={selectedOrg.id}
          skills={skills}
          onClose={() => setFormOpen(false)}
          onSaved={loadJobs}
        />
      )}

      <Modal
        isOpen={closing !== null}
        onClose={() => setClosing(null)}
        busy={statusBusy !== null}
        title={`Close ${closing?.title ?? 'this job'}?`}
        description="A closed job stops taking applications and cannot be reopened. To stop applications for a while, pause it instead."
      >
        <div className="stack">
          {statusError && (
            <Notice tone="error" data-testid="close-job-error">
              {statusError}
            </Notice>
          )}
          <div className="cluster">
            <Button
              variant="danger"
              loading={statusBusy !== null}
              data-testid="confirm-close-job"
              onClick={async () => {
                if (closing && (await changeStatus(closing, 'closed'))) setClosing(null);
              }}
            >
              Close job
            </Button>
            <Button disabled={statusBusy !== null} onClick={() => setClosing(null)}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </Page>
  );
};
