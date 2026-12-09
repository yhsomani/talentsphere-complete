import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { colors, spacing, radius } from '@talentsphere/ui';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { ApiError, apiJson, errorMessage } from '../lib/api.js';
import { useSession } from '../lib/SessionContext.js';
import {
  experienceLevelLabel,
  formatDate,
  formatSalaryRange,
  jobTypeLabel,
  skillRungLabel,
  workModeLabel,
} from '../lib/format.js';
import type { Application, EvidenceItem, Job, OrganizationRef, Skill } from '../lib/types.js';
import {
  Button,
  ButtonLink,
  Card,
  CardContent,
  Notice,
  StatusPill,
  TextArea,
  LoadError,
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

export const JobDetailPage: React.FC = () => {
  const { id = '' } = useParams();
  const session = useSession();
  const [data, setData] = useState<JobResponse | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  // A missing job is a final answer; only a failed fetch is worth retrying.
  const [loadRetryable, setLoadRetryable] = useState(true);
  const [myApplication, setMyApplication] = useState<Application | null>(null);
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
        setMyApplication(res.applications.find((a) => a.jobId === id) ?? null);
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
  const sendDraft = (keepalive = false) => {
    const next = draftPending.current;
    if (!next || (draftSaving.current && !keepalive) || inFlight.current) return;
    draftPending.current = null;
    draftSaving.current = true;
    apiJson(`/api/v1/jobs/${encodeURIComponent(next.jobId)}/draft`, {
      method: 'PUT',
      body: next.body,
      keepalive,
    })
      .then(() => currentJobId.current === next.jobId && setDraftStatus('saved'))
      .catch(() => currentJobId.current === next.jobId && setDraftStatus('failed'))
      .finally(() => {
        draftSaving.current = false;
        sendDraft();
      });
  };

  useEffect(() => {
    if (!canApply || !draftEdited.current || myApplication) return;
    draftPending.current = {
      jobId: id,
      body: JSON.stringify({ coverLetter, attachedEvidenceIds: attached }),
    };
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

  const apply = async (e: React.FormEvent) => {
    e.preventDefault();
    // Re-entry guard: a double click must not send two submissions.
    if (inFlight.current) return;
    inFlight.current = true;
    // Applying ends the draft: an edit not yet saved must not recreate it.
    draftPending.current = null;
    const forJob = id;
    const stillHere = () => currentJobId.current === forJob;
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
      if (stillHere()) setMyApplication(res.application);
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        // Already applied (another tab, a lost response): show server truth.
        const mine = await apiJson<{ applications: Application[] }>('/api/v1/applications/my')
          .then((r) => r.applications.find((a) => a.jobId === forJob) ?? null)
          .catch(() => null);
        if (mine) {
          if (stillHere()) setMyApplication(mine);
          return;
        }
      }
      if (stillHere()) setApplyError(errorMessage(err));
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  };

  if (loadError) {
    return (
      <div style={{ maxWidth: '760px', margin: '0 auto' }}>
        <h1 className="serif-display" style={{ fontSize: '2rem', fontWeight: 500 }}>
          Job not available
        </h1>
        {loadRetryable ? (
          <LoadError
            message={loadError}
            style={{ margin: `${spacing.md} 0` }}
            data-testid="job-error"
          />
        ) : (
          <Notice tone="error" style={{ margin: `${spacing.md} 0` }} data-testid="job-error">
            {loadError}
          </Notice>
        )}
        <ButtonLink to="/jobs" variant="outline">
          Back to jobs
        </ButtonLink>
      </div>
    );
  }

  if (!data) {
    return (
      <p style={{ color: colors.neutral[600] }} data-testid="job-loading">
        Loading job…
      </p>
    );
  }

  const { job, organization, requiredSkills } = data;
  const facts = [
    job.location,
    job.location.toLowerCase().includes((workModeLabel(job.workMode) ?? '~').toLowerCase())
      ? null
      : workModeLabel(job.workMode),
    jobTypeLabel(job.jobType),
    experienceLevelLabel(job.experienceLevel),
    formatSalaryRange(job.salaryRange),
  ].filter(Boolean);
  const isOpen = job.status === 'published';

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: spacing.xl,
        alignItems: 'flex-start',
      }}
    >
      <article style={{ flex: '2 1 460px', minWidth: 0 }}>
        <Link
          className="back-link"
          to="/jobs"
          style={{ color: colors.primary[700], fontSize: '0.875rem' }}
        >
          All jobs
        </Link>
        <h1
          className="serif-display"
          style={{
            fontSize: 'clamp(1.875rem, 1.5rem + 1.2vw, 2.5rem)',
            fontWeight: 500,
            marginTop: spacing.sm,
          }}
        >
          {job.title}
        </h1>
        <p style={{ fontSize: '1.0625rem', color: colors.neutral[800], marginTop: spacing.xs }}>
          {organization?.name ?? 'Company'}
        </p>
        <p style={{ color: colors.neutral[600], marginTop: '4px' }}>{facts.join(', ')}</p>
        {!isOpen && (
          <Notice tone="warning" style={{ marginTop: spacing.md }}>
            This posting is {job.status} and is not accepting applications.
          </Notice>
        )}
        {panelErrors.length > 0 && (
          <LoadError
            message={`We could not load ${listOf(panelErrors)}. The job itself is shown below.`}
            onRetry={() => setPanelLoad((n) => n + 1)}
            style={{ marginTop: spacing.md }}
            data-testid="job-panels-error"
          />
        )}

        <h2 style={{ fontSize: '1.125rem', marginTop: spacing.xl }}>About the role</h2>
        <p
          className="prose"
          style={{
            whiteSpace: 'pre-wrap',
            lineHeight: 1.7,
            color: colors.neutral[800],
            marginTop: spacing.sm,
          }}
        >
          {job.description}
        </p>

        {match && match.required > 0 ? (
          <section aria-labelledby="job-match-heading" data-testid="job-match">
            <h2 id="job-match-heading" style={{ fontSize: '1.125rem', marginTop: spacing.xl }}>
              Skills they’re looking for, and what you’ve shown
            </h2>
            <p
              style={{ color: colors.neutral[700], marginTop: spacing.xs }}
              data-testid="job-match-summary"
            >
              You’ve shown {match.shown} of {match.required}
              {match.verified > 0 ? `, ${match.verified} verified by someone else` : ''}.
            </p>
            <ul style={{ padding: 0, listStyle: 'none', marginTop: spacing.sm }}>
              {match.skills.map((skill) => (
                <li
                  key={skill.skillId}
                  data-testid="job-match-skill"
                  style={{
                    padding: `${spacing.sm} 0`,
                    borderTop: `1px solid ${colors.neutral[200]}`,
                  }}
                >
                  <strong>{skill.name ?? 'Skill'}</strong>
                  {skill.shown && skill.strongestRung ? (
                    <span style={{ color: colors.neutral[700] }}>
                      {' '}
                      ({skillRungLabel(skill.strongestRung)}), from{' '}
                      {skill.sources
                        .map((source) => source.title ?? 'a record')
                        .filter((title, i, all) => all.indexOf(title) === i)
                        .join(', ')}
                    </span>
                  ) : (
                    <span style={{ color: colors.neutral[600] }} data-testid="job-match-missing">
                      {' '}
                      (not shown yet).{' '}
                      <Link
                        className="action-link"
                        to="/evidence"
                        style={{ color: colors.primary[700] }}
                      >
                        Add evidence
                      </Link>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ) : (
          requiredSkills.length > 0 && (
            <>
              <h2 style={{ fontSize: '1.125rem', marginTop: spacing.xl }}>
                Skills they’re looking for
              </h2>
              <ul
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: spacing.sm,
                  padding: 0,
                  listStyle: 'none',
                  marginTop: spacing.sm,
                }}
              >
                {requiredSkills.map((skill) => (
                  <li
                    key={skill.id}
                    style={{
                      padding: '4px 12px',
                      borderRadius: radius.pill,
                      border: `1px solid ${colors.neutral[300]}`,
                      fontSize: '0.875rem',
                    }}
                  >
                    {skill.name}
                  </li>
                ))}
              </ul>
            </>
          )
        )}

        {organization?.description && (
          <>
            <h2 style={{ fontSize: '1.125rem', marginTop: spacing.xl }}>
              About {organization.name}
            </h2>
            <p style={{ lineHeight: 1.7, color: colors.neutral[800], marginTop: spacing.sm }}>
              {organization.description}
            </p>
          </>
        )}
      </article>

      <aside
        aria-label="Apply"
        style={{ flex: '1 1 280px', minWidth: 0, position: 'sticky', top: '88px' }}
      >
        <Card>
          <CardContent style={{ padding: spacing.lg }}>
            {myApplication ? (
              <div data-testid="apply-done">
                <h2 style={{ fontSize: '1.125rem' }}>You applied</h2>
                <p style={{ color: colors.neutral[700], margin: `${spacing.sm} 0` }}>
                  Sent {formatDate(myApplication.submittedAt ?? myApplication.createdAt)}. Current
                  status:
                </p>
                <StatusPill
                  kind="application"
                  status={myApplication.status}
                  data-testid={`apply-status-${job.id}`}
                />
                <p style={{ marginTop: spacing.md }}>
                  <Link
                    className="action-link"
                    to="/applications"
                    style={{ color: colors.primary[700], fontWeight: 600 }}
                  >
                    Track all your applications
                  </Link>
                </p>
              </div>
            ) : session.status === 'anonymous' ? (
              <div>
                <h2 style={{ fontSize: '1.125rem' }}>Interested?</h2>
                <p style={{ color: colors.neutral[700], margin: `${spacing.sm} 0 ${spacing.md}` }}>
                  Sign in or create a free account to apply.
                </p>
                <ButtonLink
                  to={`/login?return=${encodeURIComponent(`/jobs/${job.id}`)}`}
                  data-testid="apply-signin"
                  style={{ width: '100%' }}
                >
                  Sign in to apply
                </ButtonLink>
              </div>
            ) : session.isRecruiter ? (
              <p style={{ color: colors.neutral[700] }}>
                You’re signed in with a hiring account. Applications come from candidate accounts.
              </p>
            ) : session.isRestricted ? (
              <Notice tone="warning">
                Your account is restricted, so you can’t apply right now.
              </Notice>
            ) : !isOpen ? (
              <p style={{ color: colors.neutral[700] }}>This role is not accepting applications.</p>
            ) : (
              <form onSubmit={apply} data-testid="apply-form">
                <h2 style={{ fontSize: '1.125rem', marginBottom: spacing.md }}>
                  Apply for this role
                </h2>
                {applyError && (
                  <Notice
                    tone="error"
                    data-testid="apply-error"
                    style={{ marginBottom: spacing.md }}
                  >
                    {applyError}
                  </Notice>
                )}
                <TextArea
                  id="cover-letter"
                  label="Note to the hiring team (optional)"
                  maxLength={COVER_LETTER_MAX}
                  rows={6}
                  value={coverLetter}
                  onChange={(e) => {
                    draftEdited.current = true;
                    setCoverLetter(e.target.value);
                  }}
                  helperText={`${coverLetter.length}/${COVER_LETTER_MAX} characters`}
                  data-testid="apply-cover-letter"
                />
                {draftStatus !== 'idle' && (
                  <p
                    role="status"
                    data-testid="apply-draft-status"
                    style={{ fontSize: '0.8125rem', color: colors.neutral[600], margin: 0 }}
                  >
                    {draftStatus === 'saved'
                      ? 'Draft saved.'
                      : 'Your draft could not be saved; it is kept on this page.'}
                  </p>
                )}
                {evidence.length > 0 && (
                  <fieldset style={{ border: 'none', padding: 0, margin: `0 0 ${spacing.md}` }}>
                    <legend
                      style={{ fontSize: '0.8125rem', fontWeight: 600, marginBottom: spacing.xs }}
                    >
                      Attach evidence (optional)
                    </legend>
                    {evidence.map((item) => (
                      <label
                        key={item.id}
                        style={{
                          display: 'flex',
                          gap: spacing.sm,
                          fontSize: '0.875rem',
                          padding: '4px 0',
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={attached.includes(item.id)}
                          onChange={(e) => {
                            draftEdited.current = true;
                            setAttached((current) =>
                              e.target.checked
                                ? [...current, item.id]
                                : current.filter((x) => x !== item.id)
                            );
                          }}
                        />
                        {item.title}
                      </label>
                    ))}
                  </fieldset>
                )}
                <p role="status" data-testid="apply-progress" className="sr-only">
                  {submitting ? 'Sending your application…' : ''}
                </p>
                <Button
                  type="submit"
                  loading={submitting}
                  style={{ width: '100%' }}
                  data-testid={`apply-btn-${job.id}`}
                >
                  {submitting ? 'Sending application…' : 'Send application'}
                </Button>
                <p
                  style={{ fontSize: '0.75rem', color: colors.neutral[600], marginTop: spacing.sm }}
                >
                  The hiring team sees your profile, your note, the evidence you attach and how your
                  work history is verified.
                </p>
              </form>
            )}
          </CardContent>
        </Card>
      </aside>
    </div>
  );
};
