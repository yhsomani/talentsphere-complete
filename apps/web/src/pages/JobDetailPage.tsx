import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { ApiError, apiJson, errorMessage } from '../lib/api.js';
import { ReportButton } from '../components/ReportButton.js';
import { useSession } from '../lib/SessionContext.js';
import {
  experienceLevelLabel,
  formatDate,
  formatSalaryRange,
  jobTypeLabel,
  skillRungLabel,
  workModeLabel,
} from '../lib/format.js';
import {
  ENDED_APPLICATION_STATUSES,
  type Application,
  type EvidenceItem,
  type Job,
  type OrganizationRef,
  type Skill,
} from '../lib/types.js';
import {
  Button,
  ButtonLink,
  Check,
  Facts,
  LoadError,
  Loading,
  Notice,
  Page,
  ProofMark,
  RecordStatus,
  TextArea,
  skillProof,
} from '../components/ui/index.js';

interface JobResponse {
  job: Job;
  organization?: OrganizationRef & { website?: string; description?: string };
  requiredSkills: Skill[];
}

interface SkillMatch {
  required: number;
  shown: number;
  verified: number;
  skills: Array<{
    skillId: string;
    name: string | null;
    shown: boolean;
    strongestRung: string | null;
    sources: Array<{ sourceRef: string; rung: string; title: string | null }>;
  }>;
}

const COVER_LETTER_MAX = 3000;

/** "a", "a and b", "a, b and c". */
const listOf = (items: string[]) =>
  items.length < 2 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`;

/** What became of an application that ended, for someone who may apply again. */
const EARLIER_APPLICATION: Record<string, string> = {
  withdrawn: 'You withdrew your last application to this job. You can apply again.',
  rejected: 'Your last application to this job did not move forward. You can apply again.',
  expired: 'Your last application to this job expired. You can apply again.',
};

/** The newest application to a job (the API lists them newest first), split by whether it blocks another. */
const splitForJob = (applications: Application[], jobId: string) => {
  const forJob = applications.filter((a) => a.jobId === jobId);
  return {
    current: forJob.find((a) => !ENDED_APPLICATION_STATUSES.includes(a.status)) ?? null,
    earlier: forJob[0] ?? null,
  };
};

export const JobDetailPage: React.FC = () => {
  const { id = '' } = useParams();
  const session = useSession();
  const [data, setData] = useState<JobResponse | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  // A missing job is a final answer; only a failed fetch is worth retrying.
  const [loadRetryable, setLoadRetryable] = useState(true);
  const [myApplication, setMyApplication] = useState<Application | null>(null);
  const [earlier, setEarlier] = useState<Application | null>(null);
  const [evidence, setEvidence] = useState<EvidenceItem[]>([]);
  const [match, setMatch] = useState<SkillMatch | null>(null);
  // Your own details for this job load beside it; a failure is named, not
  // shown as "nothing there" (GAP-063). Retry re-runs only those loads.
  const [panelErrors, setPanelErrors] = useState<string[]>([]);
  const [panelLoad, setPanelLoad] = useState(0);
  const [attached, setAttached] = useState<string[]>([]);
  const [coverLetter, setCoverLetter] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [applyError, setApplyError] = useState<string | null>(null);
  const inFlight = useRef(false);
  // Application draft autosave (GAP-053): the note and attached evidence are
  // saved to the durable draft API as the person types, and restored on load.
  const draftEdited = useRef(false);
  const [draftStatus, setDraftStatus] = useState<'idle' | 'saved' | 'failed'>('idle');
  // The job this page is showing right now. A submission started on one job
  // must never land on another if the user navigates while it is in flight.
  const currentJobId = useRef(id);
  currentJobId.current = id;

  usePageMeta(
    data ? `${data.job.title} at ${data.organization?.name ?? 'a company'}` : 'Job',
    data ? data.job.description.slice(0, 150) : 'Job details on TalentSphere.'
  );

  useEffect(() => {
    let cancelled = false;
    setData(null);
    setLoadError(null);
    setMyApplication(null);
    setEarlier(null);
    setApplyError(null);
    setCoverLetter('');
    setAttached([]);
    setMatch(null);
    draftEdited.current = false;
    setDraftStatus('idle');
    apiJson<JobResponse>(`/api/v1/jobs/${encodeURIComponent(id)}`)
      .then((res) => !cancelled && setData(res))
      .catch((err) => {
        if (cancelled) return;
        const notFound = err instanceof ApiError && err.status === 404;
        setLoadRetryable(!notFound);
        setLoadError(
          notFound ? 'This job does not exist or is no longer open.' : errorMessage(err)
        );
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  const canApply = session.status === 'ready' && !session.isRecruiter && !session.isRestricted;

  useEffect(() => {
    if (!canApply) return;
    let cancelled = false;
    setPanelErrors([]);
    const failed = (what: string) => () => {
      if (!cancelled) setPanelErrors((current) => [...current.filter((w) => w !== what), what]);
    };
    apiJson<{ applications: Application[] }>('/api/v1/applications/my')
      .then((res) => {
        if (cancelled) return;
        const mine = splitForJob(res.applications, id);
        setMyApplication(mine.current);
        setEarlier(mine.earlier);
      })
      .catch(failed('whether you have applied'));
    apiJson<{ evidence: EvidenceItem[] }>('/api/v1/evidence/mine')
      .then((res) => !cancelled && setEvidence(res.evidence))
      .catch(failed('your evidence'));
    apiJson<SkillMatch>(`/api/v1/jobs/${encodeURIComponent(id)}/match`)
      .then((res) => !cancelled && setMatch(res))
      .catch(failed('how your skills match'));
    // No draft answers 404; nothing to restore then.
    apiJson<{ draft: { coverLetter?: string; attachedEvidenceIds?: string[] } }>(
      `/api/v1/jobs/${encodeURIComponent(id)}/draft`
    )
      .then((res) => {
        if (cancelled || draftEdited.current) return;
        setCoverLetter(res.draft.coverLetter ?? '');
        setAttached(res.draft.attachedEvidenceIds ?? []);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [canApply, id, panelLoad]);

  // One save at a time; edits made meanwhile are sent when it finishes. Leaving
  // the page (keepalive) skips that wait: the browser may cancel the later
  // retry, so the newest edit goes out at once and the API keeps the latest
  // write when it overlaps the save already in flight.
  const draftSaving = useRef(false);
  const draftPending = useRef<{ jobId: string; body: string } | null>(null);
  const draftBody = () => ({
    jobId: id,
    body: JSON.stringify({ coverLetter, attachedEvidenceIds: attached }),
  });
  const sendDraft = (keepalive = false) => {
    const next = draftPending.current;
    if (!next || (draftSaving.current && !keepalive) || inFlight.current) return;
    draftPending.current = null;
    draftSaving.current = true;
    let failed = false;
    apiJson(`/api/v1/jobs/${encodeURIComponent(next.jobId)}/draft`, {
      method: 'PUT',
      body: next.body,
      keepalive,
    })
      .then(() => currentJobId.current === next.jobId && setDraftStatus('saved'))
      .catch(() => {
        // Keep the edit for the next save, or for when the person leaves the page.
        failed = draftPending.current === null;
        draftPending.current ??= next;
        if (currentJobId.current === next.jobId) setDraftStatus('failed');
      })
      .finally(() => {
        draftSaving.current = false;
        if (!failed) sendDraft();
      });
  };

  useEffect(() => {
    if (!canApply || !draftEdited.current || myApplication) return;
    draftPending.current = draftBody();
    const timer = window.setTimeout(() => sendDraft(), 800);
    return () => window.clearTimeout(timer);
  }, [canApply, id, coverLetter, attached, myApplication]);

  // Leaving the job or closing the tab sends the last unsaved edit.
  useEffect(() => {
    const flush = () => sendDraft(true);
    window.addEventListener('pagehide', flush);
    return () => {
      window.removeEventListener('pagehide', flush);
      flush();
    };
  }, [id]);

  // The form that held focus is replaced by the result, so focus moves there.
  const [focusResult, setFocusResult] = useState(false);
  useEffect(() => {
    if (!focusResult) return;
    document.getElementById('applied-heading')?.focus();
    setFocusResult(false);
  }, [focusResult]);

  const apply = async (e: React.FormEvent) => {
    e.preventDefault();
    // Re-entry guard: a double click must not send two submissions.
    if (inFlight.current) return;
    inFlight.current = true;
    // Applying ends the draft: an edit not yet saved must not recreate it.
    draftPending.current = null;
    const forJob = id;
    const stillHere = () => currentJobId.current === forJob;
    const unsent = draftEdited.current ? draftBody() : null;
    const sent = (application: Application) => {
      if (!stillHere()) return;
      setMyApplication(application);
      setFocusResult(true);
    };
    setSubmitting(true);
    setApplyError(null);
    try {
      const res = await apiJson<{ application: Application }>(
        `/api/v1/jobs/${encodeURIComponent(forJob)}/apply`,
        {
          method: 'POST',
          body: JSON.stringify({
            ...(coverLetter.trim() ? { coverLetter: coverLetter.trim() } : {}),
            ...(attached.length > 0 ? { attachedEvidenceIds: attached } : {}),
          }),
        }
      );
      sent(res.application);
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        // Already applied (another tab, a lost response): show server truth.
        const mine = await apiJson<{ applications: Application[] }>('/api/v1/applications/my')
          .then((r) => splitForJob(r.applications, forJob).current)
          .catch(() => null);
        if (mine) {
          sent(mine);
          return;
        }
      }
      if (stillHere()) setApplyError(errorMessage(err));
      // Nothing was sent, so the note is a draft again.
      draftPending.current ??= unsent;
    } finally {
      inFlight.current = false;
      setSubmitting(false);
      sendDraft();
    }
  };

  const back = { to: '/jobs', label: 'All jobs' };

  if (loadError) {
    return (
      <Page title="Job not available" back={back} width="narrow">
        <LoadError message={loadError} retryable={loadRetryable} data-testid="job-error" />
      </Page>
    );
  }
  if (!data) {
    return <Loading label="Loading job…" rows={4} data-testid="job-loading" />;
  }

  const { job, organization, requiredSkills } = data;
  const isOpen = job.status === 'published';
  const ownJob = session.memberships.some((m) => m.orgId === job.orgId);
  const signIn = `/login?return=${encodeURIComponent(`/jobs/${job.id}`)}`;

  const applyPanel = () => {
    if (myApplication) {
      return (
        <div data-testid="apply-done" className="stack--sm">
          <h2 id="applied-heading" tabIndex={-1}>
            You applied
          </h2>
          <p>Sent {formatDate(myApplication.submittedAt ?? myApplication.createdAt)}.</p>
          <p>
            <RecordStatus
              kind="application"
              status={myApplication.status}
              data-testid={`apply-status-${job.id}`}
            />
          </p>
          <Link to="/applications" className="tap">
            Track all your applications
          </Link>
        </div>
      );
    }
    if (session.status === 'anonymous') {
      return (
        <div className="stack--sm">
          <h2>Apply for this role</h2>
          <p>Sign in or create a free account to apply.</p>
          <div className="cluster gap-above">
            <ButtonLink to={signIn} variant="primary" data-testid="apply-signin">
              Sign in to apply
            </ButtonLink>
          </div>
        </div>
      );
    }
    if (session.isRecruiter) {
      return (
        <p>You’re signed in with a hiring account. Applications come from candidate accounts.</p>
      );
    }
    if (session.isRestricted) {
      return (
        <Notice tone="warning">Your account is restricted, so you can’t apply right now.</Notice>
      );
    }
    if (!isOpen) return <p>This role is not accepting applications.</p>;
    return (
      <form onSubmit={apply} data-testid="apply-form">
        <h2 className="gap-below">{earlier ? 'Apply again' : 'Apply for this role'}</h2>
        {earlier && (
          <p className="gap-below" data-testid="apply-earlier">
            {EARLIER_APPLICATION[earlier.status]}
          </p>
        )}
        {applyError && (
          <Notice tone="error" className="gap-below" data-testid="apply-error">
            {applyError}
          </Notice>
        )}
        <TextArea
          id="cover-letter"
          label="Note to the hiring team"
          optional
          maxLength={COVER_LETTER_MAX}
          rows={7}
          value={coverLetter}
          onChange={(e) => {
            draftEdited.current = true;
            setCoverLetter(e.target.value);
          }}
          hint={`${coverLetter.length}/${COVER_LETTER_MAX} characters`}
          data-testid="apply-cover-letter"
        />
        {evidence.length > 0 && (
          <fieldset className="field">
            <legend className="field__label">
              Attach evidence <span className="field__optional">(optional)</span>
            </legend>
            {evidence.map((item) => (
              <Check
                key={item.id}
                checked={attached.includes(item.id)}
                onChange={(e) => {
                  draftEdited.current = true;
                  setAttached((current) =>
                    e.target.checked ? [...current, item.id] : current.filter((x) => x !== item.id)
                  );
                }}
                label={item.title}
              />
            ))}
          </fieldset>
        )}
        <p role="status" data-testid="apply-progress" className="sr-only">
          {submitting ? 'Sending your application…' : ''}
        </p>
        <div className="cluster">
          <Button
            type="submit"
            variant="primary"
            loading={submitting}
            data-testid={`apply-btn-${job.id}`}
          >
            {submitting ? 'Sending application…' : 'Send application'}
          </Button>
          {draftStatus !== 'idle' && (
            <span role="status" className="small muted" data-testid="apply-draft-status">
              {draftStatus === 'saved'
                ? 'Draft saved.'
                : 'Your draft could not be saved; it is kept on this page.'}
            </span>
          )}
        </div>
        <p className="small muted gap-above">
          The hiring team sees your profile, your note, the evidence you attach and how your work
          history is verified.
        </p>
      </form>
    );
  };

  return (
    <Page title={job.title} lead={organization?.name ?? 'Company'} back={back}>
      <div className="beside">
        <article className="stack--lg">
          {!isOpen && (
            <Notice tone="warning">
              This posting is {job.status} and is not accepting applications.
            </Notice>
          )}
          {panelErrors.length > 0 && (
            <LoadError
              message={`We could not load ${listOf(panelErrors)}. The job itself is shown below.`}
              onRetry={() => setPanelLoad((n) => n + 1)}
              data-testid="job-panels-error"
            />
          )}
          <Facts
            items={[
              { label: 'Location', value: job.location },
              { label: 'Work mode', value: workModeLabel(job.workMode) },
              { label: 'Type', value: jobTypeLabel(job.jobType) },
              { label: 'Experience', value: experienceLevelLabel(job.experienceLevel) },
              { label: 'Pay', value: formatSalaryRange(job.salaryRange) },
            ]}
          />
          <section>
            <h2>About the role</h2>
            <p className="prose prewrap gap-above">{job.description}</p>
          </section>

          {match && match.required > 0 ? (
            <section aria-labelledby="job-match-heading" data-testid="job-match">
              <h2 id="job-match-heading">Skills they’re looking for, and what you’ve shown</h2>
              <p className="gap-above" data-testid="job-match-summary">
                You’ve shown {match.shown} of {match.required}
                {match.verified > 0 ? `, ${match.verified} verified by someone else` : ''}.
              </p>
              <ul className="rows gap-above">
                {match.skills.map((skill) => (
                  <li key={skill.skillId} className="skillrow" data-testid="job-match-skill">
                    <ProofMark level={skillProof(skill.shown, skill.strongestRung)} />
                    <span>
                      <strong>{skill.name ?? 'Skill'}</strong>{' '}
                      {skill.shown && skill.strongestRung ? (
                        <>
                          ({skillRungLabel(skill.strongestRung)}), from{' '}
                          {skill.sources
                            .map((source) => source.title ?? 'a record')
                            .filter((title, i, all) => all.indexOf(title) === i)
                            .join(', ')}
                        </>
                      ) : (
                        <span data-testid="job-match-missing">
                          (not shown yet). <Link to="/evidence">Add evidence</Link>
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ) : (
            requiredSkills.length > 0 && (
              <section>
                <h2>Skills they’re looking for</h2>
                <ul className="tags gap-above">
                  {requiredSkills.map((skill) => (
                    <li key={skill.id} className="tag">
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </section>
            )
          )}

          {organization?.description && (
            <section>
              <h2>About {organization.name}</h2>
              <p className="prose prewrap gap-above">{organization.description}</p>
            </section>
          )}

          {session.status === 'ready' && !session.isRestricted && !ownJob && (
            <div className="cluster">
              <ReportButton
                targetType="job"
                targetId={job.id}
                what="this job"
                note="The hiring team is not told who reported it."
                data-testid="report-job"
              >
                Report this job
              </ReportButton>
            </div>
          )}
        </article>
        <aside aria-label="Apply" className="inset beside__aside">
          {applyPanel()}
        </aside>
      </div>
    </Page>
  );
};
