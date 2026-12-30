// Registry: F-05, F-06, F-56.
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { useUnsavedChanges } from '../hooks/useUnsavedChanges.js';
import { ApiError, apiJson, errorMessage } from '../lib/api.js';
import { createStableKeyer } from '../lib/idempotency.js';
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
import { SessionErrorNotice } from '../components/SessionErrorNotice.js';
import { useAction } from '../hooks/useAction.js';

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

/** A handle as far as it is typed: it may still end in a hyphen. */
const handleSoFar = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/\p{M}+/gu, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+/, '')
    .slice(0, 50);
const slugify = (value: string) => handleSoFar(value).replace(/-+$/, '');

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

/** Support address of this deployment; without VITE_SUPPORT_EMAIL there is no contact link. */
const SUPPORT_EMAIL: string | undefined = import.meta.env.VITE_SUPPORT_EMAIL || undefined;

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
  const [fieldError, setFieldError] = useState<{ id: string; message: string } | null>(null);

  const invalid = (id: string, message: string) => {
    setFieldError({ id, message });
    document.getElementById(id)?.focus();
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setFieldError(null);
    setError(null);
    const finalSlug = slugify(slug || name);
    if (name.trim().length < 2) {
      invalid('org-name', 'Enter your company name.');
      return;
    }
    if (finalSlug.length < 2) {
      invalid('org-slug', 'Enter a handle of at least 2 letters (a to z) or numbers.');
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
      if (err instanceof ApiError && err.status === 409) {
        setSlugEdited(true);
        invalid('org-slug', `The handle “${finalSlug}” is already taken. Choose another.`);
      } else {
        setError(errorMessage(err));
      }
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
          maxLength={100}
          label="Company name"
          required
          autoComplete="organization"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (!slugEdited) setSlug(slugify(e.target.value));
          }}
          error={fieldError?.id === 'org-name' ? fieldError.message : undefined}
          data-testid="org-name"
        />
        <Input
          id="org-slug"
          label="Company handle"
          hint="A short name that no other company here uses. Lowercase letters, numbers and hyphens."
          value={slug}
          onChange={(e) => {
            setSlugEdited(true);
            setSlug(handleSoFar(e.target.value));
          }}
          error={fieldError?.id === 'org-slug' ? fieldError.message : undefined}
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
  skillsFailed: boolean;
  onRetrySkills: () => Promise<void>;
  /** `notice` says what now exists, or is null when nothing was saved. */
  onClose: (notice: string | null) => void;
  /** Reads the company's jobs again; null when they could not be read. */
  reloadJobs: () => Promise<Job[] | null>;
}> = ({ orgId, skills, skillsFailed, onRetrySkills, onClose, reloadJobs }) => {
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
  const [fieldError, setFieldError] = useState<{ id: string; message: string } | null>(null);
  const jobKeyer = useRef(createStableKeyer());
  const inFlight = useRef(false);
  // The job this form already created. If publishing failed after the create
  // succeeded, a retry publishes that draft instead of creating a second job
  // (audit FE-04). No route edits a job, so the fields are locked from then on:
  // a later change would be silently lost.
  const [draftId, setDraftId] = useState<string | null>(null);
  // The jobs that existed before a create whose reply was lost. A job with this
  // form's text that is not among them is the one that create made.
  const jobsBefore = useRef<ReadonlySet<string> | null>(null);
  // Set while nobody can tell whether that create saved the job. The fields are
  // locked then too: a job found later has the details that were sent, not new ones.
  const [unsure, setUnsure] = useState(false);
  const draftNotice = `“${title.trim()}” is saved as a draft. It is not published.`;
  const unsureNotice = `We could not check whether “${title.trim()}” was saved. Look for it in the list before you post it again.`;
  const close = () => onClose(draftId ? draftNotice : unsure ? unsureNotice : null);
  const dirty =
    !draftId &&
    !unsure &&
    (Boolean(title || location || description || salaryMin || salaryMax || experienceLevel) ||
      skillIds.length > 0 ||
      workMode !== 'remote' ||
      jobType !== 'full_time' ||
      currency !== 'USD' ||
      !publishNow);
  useUnsavedChanges(dirty);
  const errorFor = (id: string) => (fieldError?.id === id ? fieldError.message : undefined);
  const invalid = (id: string, message: string) => {
    setFieldError({ id, message });
    document.getElementById(id)?.focus();
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlight.current) return;
    setError(null);
    setFieldError(null);
    if (title.trim().length < 3)
      return invalid('job-title', 'Give the job a title of at least 3 characters.');
    if (location.trim().length < 2)
      return invalid('job-location', 'Add a location (a city, a region or “Remote”).');
    if (description.trim().length < 10)
      return invalid('job-description', 'Describe the role in at least a sentence.');
    const min = salaryMin ? Math.round(Number(salaryMin) * 100) : undefined;
    const max = salaryMax ? Math.round(Number(salaryMax) * 100) : undefined;
    if ((min === undefined) !== (max === undefined)) {
      return invalid(
        min === undefined ? 'job-salary-min' : 'job-salary-max',
        'Give both ends of the salary range, or leave both empty.'
      );
    }
    // Also for a draft: pay cannot be added later, so it could never be published.
    if (min === undefined) {
      return invalid(
        'job-salary-min',
        'Give the pay range. A job cannot be published without it, and it cannot be added later.'
      );
    }
    if (
      min !== undefined &&
      max !== undefined &&
      (Number.isNaN(min) || Number.isNaN(max) || min < 0 || max < min)
    ) {
      return invalid(
        min < 0 ? 'job-salary-min' : 'job-salary-max',
        'The salary range must be two positive numbers, lowest first.'
      );
    }

    const madeHere = (jobs: Job[] | null) =>
      jobs?.find(
        (job) =>
          !jobsBefore.current?.has(job.id) &&
          job.title === title.trim() &&
          job.location === location.trim() &&
          job.description === description.trim()
      )?.id;
    /** Creates the job once, also when the reply to the create is lost. */
    const createJob = async (): Promise<string> => {
      const jobs = await reloadJobs();
      if (!jobs) {
        throw new Error(
          jobsBefore.current
            ? 'We could not check whether your last try saved the job. Check your connection and try again.'
            : 'We could not reach your job list, so nothing was sent. Check your connection and try again.'
        );
      }
      if (jobsBefore.current) {
        setUnsure(false);
        const made = madeHere(jobs);
        if (made) return made;
      }
      jobsBefore.current ??= new Set(jobs.map((job) => job.id));
      try {
        const details = {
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
        };
        const created = await apiJson<{ job: Job }>('/api/v1/jobs', {
          method: 'POST',
          // A retry of the same details returns the first job (GAP-337).
          body: JSON.stringify({ ...details, clientRequestId: jobKeyer.current(details) }),
        });
        return created.job.id;
      } catch (err) {
        if (err instanceof ApiError && err.status >= 400 && err.status < 500) {
          jobsBefore.current = null; // Refused, so nothing was saved.
          throw err;
        }
        const made = madeHere(await reloadJobs());
        if (made) return made;
        // Not listed proves nothing: the server may still be saving it.
        setUnsure(true);
        throw err;
      }
    };

    inFlight.current = true;
    setBusy(true);
    let jobId = draftId;
    try {
      jobId ??= await createJob();
      if (publishNow) {
        await apiJson(`/api/v1/jobs/${jobId}/status`, {
          method: 'PATCH',
          body: JSON.stringify({ status: 'published' }),
        }).catch(async (err) => {
          // Only the reply may have been lost: then the job is live.
          const jobs = await reloadJobs();
          if (jobs?.find((job) => job.id === jobId)?.status === 'published') return;
          // The draft exists; say exactly what did not happen.
          throw new Error(`Saved as a draft, but publishing failed: ${errorMessage(err)}`);
        });
      }
      await reloadJobs();
      onClose(publishNow ? `“${title.trim()}” is published.` : draftNotice);
    } catch (err) {
      setDraftId(jobId);
      setError(errorMessage(err));
      // A draft may exist now; refresh so the list is truthful either way.
      await reloadJobs();
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  };

  return (
    <Modal isOpen onClose={close} busy={busy} dirty={dirty} title="Post a job" wide>
      <form onSubmit={submit} data-testid="job-form" noValidate>
        <fieldset disabled={busy || draftId !== null || unsure}>
          <Input
            id="job-title"
            maxLength={150}
            label="Job title"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            error={errorFor('job-title')}
            data-testid="job-title"
          />
          <Input
            id="job-location"
            maxLength={100}
            label="Location"
            required
            hint="A city, a region, or “Remote”."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            error={errorFor('job-location')}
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
            error={errorFor('job-description')}
            data-testid="job-description"
          />
          <fieldset className="group">
            <legend>
              Yearly salary range <span className="field__optional">(required)</span>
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
                error={errorFor('job-salary-min')}
              />
              <Input
                id="job-salary-max"
                label="To"
                type="number"
                min={0}
                inputMode="numeric"
                value={salaryMax}
                onChange={(e) => setSalaryMax(e.target.value)}
                error={errorFor('job-salary-max')}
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
          {skillsFailed && (
            <LoadError
              message="The list of skills could not be loaded. You can post the job without skills, but they cannot be added later."
              onRetry={onRetrySkills}
              data-testid="job-skills-error"
            />
          )}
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
        </fieldset>
        {error && (
          <Notice tone="error" className="gap-below" data-testid="job-form-error">
            {error}
            {draftId && ' The draft’s details can no longer be changed here.'}
            {unsure && ' The job may be saved, so its details are locked until we can check.'}
          </Notice>
        )}
        <div className="cluster">
          <Button type="submit" variant="primary" loading={busy} data-testid="job-submit">
            {publishNow ? 'Publish job' : 'Save draft'}
          </Button>
          <Button disabled={busy} onClick={close}>
            {draftId ? 'Keep as draft' : 'Cancel'}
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
  // With the company they belong to: Back changes the company without a click here.
  const [loaded, setLoaded] = useState<{ orgId: string; jobs?: Job[]; error?: string }>();
  const [mayCreate, setMayCreate] = useState(false);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [skillsFailed, setSkillsFailed] = useState(false);
  const [orgsError, setOrgsError] = useState<string | null>(null);
  // The company a new job is written for; a form for another company closes.
  const [formFor, setFormFor] = useState<string | null>(null);
  const { run, isPending } = useAction();
  const [statusError, setStatusError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  // Only the latest jobs request may answer: a slow one for another company must not.
  const jobsRequest = useRef(0);

  const selectedOrg = orgs?.find((o) => o.id === params.get('org')) ?? orgs?.[0];
  const selectedOrgId = selectedOrg?.id;
  const shown = loaded?.orgId === selectedOrgId ? loaded : undefined;
  const jobs = shown?.jobs ?? null;
  const jobsError = shown?.error ?? null;
  const mayManageJobs = selectedOrg?.permissions?.includes('manage_jobs') ?? false;
  const mayReview = selectedOrg?.permissions?.includes('review_candidates') ?? false;

  const loadOrgs = useCallback(async () => {
    try {
      const res = await apiJson<{ organizations: Organization[]; mayCreate: boolean }>(
        '/api/v1/organizations/mine'
      );
      setOrgs(res.organizations);
      setMayCreate(res.mayCreate);
      setOrgsError(null);
    } catch (err) {
      setOrgsError(errorMessage(err));
    }
  }, []);

  const loadJobs = useCallback(async (): Promise<Job[] | null> => {
    if (!selectedOrgId) return null;
    const request = ++jobsRequest.current;
    try {
      const res = await apiJson<{ jobs: Job[] }>(`/api/v1/organizations/${selectedOrgId}/jobs`);
      if (request === jobsRequest.current) setLoaded({ orgId: selectedOrgId, jobs: res.jobs });
      return res.jobs;
    } catch (err) {
      const error = errorMessage(err);
      if (request === jobsRequest.current) {
        setLoaded((l) => ({
          ...(l?.orgId === selectedOrgId ? l : {}),
          orgId: selectedOrgId,
          error,
        }));
      }
      return null;
    }
  }, [selectedOrgId]);

  const loadSkills = useCallback(async () => {
    try {
      const res = await apiJson<{ skills: Skill[] }>('/api/v1/skills');
      setSkills(res.skills);
      setSkillsFailed(false);
    } catch {
      setSkillsFailed(true);
    }
  }, []);

  const hires = session.status === 'ready' && session.isRecruiter && !session.isRestricted;
  useEffect(() => {
    if (!hires) return;
    void loadOrgs();
    void loadSkills();
  }, [hires, loadOrgs, loadSkills]);

  useEffect(() => {
    void loadJobs();
    // What was said about one company's jobs does not stand over another's.
    return () => {
      setStatusError(null);
      if (selectedOrgId) setNotice(null);
    };
  }, [loadJobs, selectedOrgId]);

  // One change at a time per job; other rows stay usable.
  const changeStatus = (job: Job, to: string) =>
    run(`job:${job.id}`, () =>
      run(`job:${job.id}:${to}`, async () => {
        setStatusError(null);
        setNotice(null);
        // In the same update as the notice, so the dialog's focus return
        // runs first and the message keeps the focus.
        const changed = () => {
          if (to === 'closed') setClosing(null);
          setNotice(`“${job.title}” is ${to}.`);
        };
        try {
          await apiJson(`/api/v1/jobs/${job.id}/status`, {
            method: 'PATCH',
            body: JSON.stringify({ status: to }),
          });
          await loadJobs();
          changed();
        } catch (err) {
          // Only the reply may have been lost: show where the job stands now.
          const now = (await loadJobs())?.find((j) => j.id === job.id)?.status;
          if (now === to) return changed();
          setStatusError(`${job.title}: ${errorMessage(err)}`);
        }
      })
    );
  // Closing is permanent, so it is confirmed first (audit FE-06).
  const [closing, setClosing] = useState<Job | null>(null);
  const closingBusy = closing !== null && isPending(`job:${closing.id}`);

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

  if (!hires) {
    return (
      <Page title="Hiring" width="narrow">
        {session.status === 'error' ? (
          <SessionErrorNotice />
        ) : session.isRestricted ? (
          <Notice tone="warning">
            Your account is restricted, so you can’t hire right now. You can{' '}
            <Link to="/reports">read the decision and appeal it</Link>.
          </Notice>
        ) : (
          <Loading label="Checking your account…" rows={2} />
        )}
      </Page>
    );
  }

  return (
    <Page
      title={selectedOrg ? `Hiring at ${selectedOrg.name}` : 'Hiring'}
      actions={
        selectedOrg && mayManageJobs ? (
          <Button
            variant="primary"
            onClick={() => {
              setNotice(null);
              setFormFor(selectedOrg.id);
            }}
            data-testid="post-job-btn"
          >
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
              setParams({ org: e.target.value });
            }}
            options={orgs.map((o) => ({ value: o.id, label: o.name }))}
          />
        </div>
      )}

      <div className="stack gap-below">
        {orgsError && <LoadError message={orgsError} onRetry={loadOrgs} />}
        {jobsError && <LoadError message={jobsError} onRetry={loadJobs} />}
        {notice && (
          <Notice tone="success" takeFocus data-testid="hiring-notice">
            {notice}
          </Notice>
        )}
        {selectedOrg && !mayManageJobs && (
          <Notice tone="info" data-testid="hiring-role-notice">
            {mayReview
              ? `You can review applicants at ${selectedOrg.name}. Posting and changing jobs is for its owners, admins and recruiters.`
              : `You can see the jobs at ${selectedOrg.name}. Your role there does not include posting jobs or reviewing applicants.`}
          </Notice>
        )}
        {statusError && !closing && (
          <Notice tone="error" data-testid="job-status-error">
            {statusError}
          </Notice>
        )}
      </div>

      {!orgsError && !jobsError && (orgs === null || (selectedOrg && jobs === null)) && (
        <Loading label="Loading your jobs…" />
      )}
      {orgs?.length === 0 && !mayCreate && (
        <Section title="Your company is not here yet">
          <div data-testid="company-by-team" className="stack--sm">
            <p>
              During early access, the TalentSphere team sets up each company. Once yours is added
              to your account, you post jobs and review applicants here.
            </p>
            {SUPPORT_EMAIL && (
              <p>
                Write to <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> from the address
                you signed up with, with the company’s name and website.
              </p>
            )}
          </div>
        </Section>
      )}
      {orgs?.length === 0 && mayCreate && (
        <CreateOrganization
          onCreated={async () => {
            await loadOrgs();
            setNotice('Your company is set up.');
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
            const rowBusy = isPending(`job:${job.id}`);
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
                      loading={isPending(`job:${job.id}:${a.to}`)}
                      disabled={rowBusy && !isPending(`job:${job.id}:${a.to}`)}
                      aria-label={`${a.label} ${job.title}`}
                      onClick={() => {
                        if (a.to !== 'closed') return void changeStatus(job, a.to);
                        setStatusError(null);
                        setClosing(job);
                      }}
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

      {selectedOrg && formFor === selectedOrg.id && (
        <JobForm
          orgId={selectedOrg.id}
          skills={skills}
          skillsFailed={skillsFailed}
          onRetrySkills={loadSkills}
          onClose={(saved) => {
            setFormFor(null);
            setNotice(saved);
          }}
          reloadJobs={loadJobs}
        />
      )}

      <Modal
        isOpen={closing !== null}
        onClose={() => setClosing(null)}
        busy={closingBusy}
        title={`Close ${closing?.title ?? 'this job'}?`}
        description="A closed job stops taking applications and cannot be reopened. Applicants who are still waiting are told, and their applications stay open. To stop applications for a while, pause it instead."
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
              loading={closingBusy}
              data-testid="confirm-close-job"
              onClick={() => {
                if (closing) void changeStatus(closing, 'closed');
              }}
            >
              Close job
            </Button>
            <Button disabled={closingBusy} onClick={() => setClosing(null)}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </Page>
  );
};
