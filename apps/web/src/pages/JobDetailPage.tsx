// Registry: F-25, F-36.
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { useUnsavedChanges } from '../hooks/useUnsavedChanges.js';
import { ApiError, apiJson, errorMessage } from '../lib/api.js';
import { signedInAccount } from '../lib/session.js';
import { ReportButton } from '../components/ReportButton.js';
import { useSession } from '../lib/SessionContext.js';
import {
  experienceLevelLabel,
  formatDate,
  formatSalaryRange,
  jobTypeLabel,
  skillRungLabel,
  workModeLabel,
  jobPostedLine,
} from '../lib/format.js';
import {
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
import { SessionErrorNotice } from '../components/SessionErrorNotice.js';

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

const COVER_LETTER_MAX = 5000;

interface Draft {
  coverLetter?: string;
  attachedEvidenceIds?: string[];
}

/**
 * The saved draft has to be read before anything is written over it. `conflict`:
 * the person typed while it could not be read, and the two differ.
 */
type DraftLoad =
  | { jobId: string; status: 'loading' | 'ready' | 'failed' }
  | { jobId: string; status: 'conflict'; saved: Draft };

/** ADR-051: after one of these the same job can be applied to again, at once. */
const EARLIER_OUTCOME: Record<string, string> = {
  withdrawn: 'You withdrew your earlier application',
  rejected: 'Your earlier application did not move forward',
  expired: 'Your earlier application expired',
};

/** The application that counts for this job: an open one, else the newest (the API lists newest first). */
const currentApplication = (applications: Application[], jobId: string): Application | null => {
  const forJob = applications.filter((a) => a.jobId === jobId);
  return forJob.find((a) => !(a.status in EARLIER_OUTCOME)) ?? forJob[0] ?? null;
};

/** Your own details that load beside the job, by the name a failure gives them. */
type Panel = 'whether you have applied' | 'your evidence' | 'how your skills match';

/** The server refuses these with an application. */
const cannotAttach = (item: EvidenceItem) => item.status === 'revoked' || item.status === 'expired';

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
  // Null until it has been read.
  const [evidence, setEvidence] = useState<EvidenceItem[] | null>(null);
  // Counts the reads of the evidence, and the one whose answer is shown. A list that
  // is older than the draft cannot tell what is gone.
  const evidenceAsked = useRef(0);
  const [evidenceRead, setEvidenceRead] = useState(0);
  const [match, setMatch] = useState<SkillMatch | null>(null);
  // Your own details for this job load beside it; a failure is named, not
  // shown as "nothing there" (GAP-063). Retry re-runs only those loads.
  const [panelErrors, setPanelErrors] = useState<Panel[]>([]);
  // The job whose "have you applied" check has answered, either way.
  const [appliedCheckedFor, setAppliedCheckedFor] = useState<string | null>(null);
  // Set when this visit sent the application, so the confirmation takes focus.
  const [sentFor, setSentFor] = useState<string | null>(null);
  const [draftLoad, setDraftLoad] = useState<DraftLoad>({ jobId: id, status: 'loading' });
  const [attached, setAttached] = useState<string[]>([]);
  const [takenOut, setTakenOut] = useState<string[]>([]);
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
    setDraftLoad({ jobId: id, status: 'loading' });
    setSentFor(null);
    apiJson<JobResponse>(`/api/v1/jobs/${encodeURIComponent(id)}`)
      .then((res) => !cancelled && setData(res))
      .catch(async (err) => {
        const notFound = err instanceof ApiError && err.status === 404;
        // A job that is paused or closed is hidden from everyone but its team. Someone
        // who applied may still have to answer an offer: their application holds the job.
        const applied =
          notFound && signedInAccount()
            ? await apiJson<{ applications: Application[] }>('/api/v1/applications/my')
                .then((res) => currentApplication(res.applications, id)?.job)
                .catch(() => undefined)
            : undefined;
        if (cancelled) return;
        if (applied) {
          setData({ job: applied, organization: applied.organization, requiredSkills: [] });
          return;
        }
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
  // An application that still stands. A closed one leaves the form open again.
  const standing =
    myApplication && !(myApplication.status in EARLIER_OUTCOME) ? myApplication : null;

  // Each load ignores an answer for a job the page no longer shows.
  const loadPanel = useCallback(async (panel: Panel) => {
    const forJob = currentJobId.current;
    const asked = panel === 'your evidence' ? ++evidenceAsked.current : 0;
    // Only the newest read of the evidence counts, also when it is an older one that fails.
    const stillHere = () =>
      currentJobId.current === forJob && (!asked || asked === evidenceAsked.current);
    try {
      if (panel === 'whether you have applied') {
        const res = await apiJson<{ applications: Application[] }>('/api/v1/applications/my');
        if (!stillHere()) return;
        setMyApplication(currentApplication(res.applications, forJob));
      } else if (panel === 'your evidence') {
        const res = await apiJson<{ evidence: EvidenceItem[] }>('/api/v1/evidence/mine');
        if (!stillHere()) return;
        setEvidence(res.evidence);
        setEvidenceRead(asked);
      } else {
        const res = await apiJson<SkillMatch>(`/api/v1/jobs/${encodeURIComponent(forJob)}/match`);
        if (!stillHere()) return;
        setMatch(res);
      }
      setPanelErrors((current) => current.filter((p) => p !== panel));
    } catch (err) {
      // A job that is no longer public has no match to show.
      if (panel === 'how your skills match' && err instanceof ApiError && err.status === 404) {
        if (!stillHere()) return;
        setMatch(null);
        setPanelErrors((current) => current.filter((p) => p !== panel));
        return;
      }
      if (stillHere()) setPanelErrors((current) => [...current.filter((p) => p !== panel), panel]);
    }
    if (stillHere() && panel === 'whether you have applied') setAppliedCheckedFor(forJob);
  }, []);

  useEffect(() => {
    if (!canApply) return;
    setPanelErrors([]);
    void loadPanel('whether you have applied');
    void loadPanel('your evidence');
    void loadPanel('how your skills match');
  }, [canApply, id, loadPanel]);

  // The job whose draft has been read: a session check must not read it again.
  const draftReadFor = useRef<string | null>(null);
  const loadDraft = useCallback(async () => {
    const forJob = currentJobId.current;
    let saved: Draft | null = null;
    try {
      const res = await apiJson<{ draft: Draft }>(
        `/api/v1/jobs/${encodeURIComponent(forJob)}/draft`
      );
      saved = res.draft;
    } catch (err) {
      // Only 404 means there is no draft. Anything else: we do not know.
      if (!(err instanceof ApiError && err.status === 404)) {
        if (currentJobId.current === forJob) setDraftLoad({ jobId: forJob, status: 'failed' });
        return;
      }
    }
    // Another tab can have added the evidence that this draft names, and some can be
    // gone: read it before the application can be sent.
    if (saved?.attachedEvidenceIds?.length && currentJobId.current === forJob)
      await loadPanel('your evidence');
    if (currentJobId.current !== forJob) return;
    draftReadFor.current = forJob;
    if (saved && draftEdited.current) {
      setDraftLoad({ jobId: forJob, status: 'conflict', saved });
      return;
    }
    if (saved) {
      setCoverLetter(saved.coverLetter ?? '');
      setAttached(saved.attachedEvidenceIds ?? []);
    }
    setDraftLoad({ jobId: forJob, status: 'ready' });
  }, [loadPanel]);

  useEffect(() => {
    draftReadFor.current = null;
  }, [id]);

  useEffect(() => {
    if (canApply && draftReadFor.current !== id) void loadDraft();
  }, [canApply, id, loadDraft]);

  const draftState = draftLoad.jobId === id ? draftLoad.status : 'loading';
  // The retry button is gone once the two drafts are offered: move focus there.
  const conflictRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (draftState === 'conflict') conflictRef.current?.focus();
  }, [draftState]);

  // The question and its buttons go away: the note it was about takes the focus.
  const draftChosen = () => {
    setDraftLoad({ jobId: id, status: 'ready' });
    document.getElementById('cover-letter')?.focus();
  };

  // What was typed and is not saved anywhere: ask before it is thrown away.
  useUnsavedChanges(
    draftEdited.current &&
      !standing &&
      (draftState === 'failed' || draftState === 'conflict' || draftStatus === 'failed')
  );

  // One save at a time; edits made meanwhile are sent when it finishes. Leaving
  // the page (keepalive) skips that wait: the browser may cancel the later
  // retry, so the newest edit goes out at once and the API keeps the edit with
  // the highest number when it overlaps the save already in flight.
  const draftSaving = useRef(false);
  const draftPending = useRef<{ jobId: string; number: number; body: string } | null>(null);
  // Every edit has a number, so that the API can refuse one that arrives after a
  // newer one (GAP-267).
  const draftWriter = useRef(crypto.randomUUID());
  const editNumber = useRef(0);
  const newestSent = useRef(0);
  // Whose draft this is. When somebody else signs in, this page is closed, which
  // would send the last edit with their cookie (GAP-324).
  const draftOwner = useRef(session.account);
  // Evidence that cannot be sent stays in the list when the draft already holds
  // it, so that it can be taken out, and does not vanish under the person's hands.
  const offeredEvidence = (evidence ?? []).filter(
    (item) => !cannotAttach(item) || attached.includes(item.id) || takenOut.includes(item.id)
  );
  // A draft can name evidence that is gone, for example after an import was undone.
  // Nothing on the page could take it out, and the API refuses the whole application.
  const sendable =
    evidence && evidenceRead === evidenceAsked.current
      ? attached.filter((itemId) => evidence.some((item) => item.id === itemId))
      : attached;
  const draftBody = () => {
    const number = ++editNumber.current;
    return {
      jobId: id,
      number,
      body: JSON.stringify({
        coverLetter,
        attachedEvidenceIds: sendable,
        revision: { writer: draftWriter.current, number },
      }),
    };
  };
  const sendDraft = (keepalive = false) => {
    const next = draftPending.current;
    if (signedInAccount() !== draftOwner.current) return;
    if (!next || (draftSaving.current && !keepalive) || inFlight.current) return;
    draftPending.current = null;
    draftSaving.current = true;
    newestSent.current = next.number;
    let failed = false;
    apiJson(`/api/v1/jobs/${encodeURIComponent(next.jobId)}/draft`, {
      method: 'PUT',
      body: next.body,
      keepalive,
    })
      .then(() => currentJobId.current === next.jobId && setDraftStatus('saved'))
      .catch(() => {
        // A newer edit is on its way or saved: this one has nothing left to keep.
        if (next.number < newestSent.current) return;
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
    // Never write over a saved draft that has not been read.
    if (!canApply || draftState !== 'ready' || !draftEdited.current || standing) return;
    draftPending.current = draftBody();
    const timer = window.setTimeout(() => sendDraft(), 800);
    return () => window.clearTimeout(timer);
  }, [canApply, draftState, id, coverLetter, attached, standing]);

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
  useEffect(() => {
    if (sentFor) document.getElementById('applied-heading')?.focus();
  }, [sentFor]);

  const apply = async (e: React.FormEvent) => {
    e.preventDefault();
    // Re-entry guard: a double click must not send two submissions.
    // Before the saved draft is read, the note on screen may not be theirs yet.
    if (inFlight.current || draftState === 'loading') return;
    inFlight.current = true;
    // Applying ends the draft: an edit not yet saved must not recreate it.
    draftPending.current = null;
    const forJob = id;
    const stillHere = () => currentJobId.current === forJob;
    const unsent = draftEdited.current && draftState === 'ready' ? draftBody() : null;
    const sent = (application: Application) => {
      if (!stillHere()) return;
      draftPending.current = null;
      setSentFor(forJob);
      setMyApplication(application);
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
            ...(sendable.length > 0 ? { attachedEvidenceIds: sendable } : {}),
          }),
        }
      );
      sent(res.application);
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        // Already applied (another tab, a lost response): show server truth.
        const mine = await apiJson<{ applications: Application[] }>('/api/v1/applications/my')
          .then((r) => currentApplication(r.applications, forJob))
          .catch(() => null);
        if (mine && !(mine.status in EARLIER_OUTCOME)) {
          sent(mine);
          return;
        }
      }
      if (stillHere()) setApplyError(errorMessage(err));
      // Evidence can go while the page is open: read it again, so that a retry leaves it out.
      if (err instanceof ApiError && err.status === 404) void loadPanel('your evidence');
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
    return (
      <Page title="Job" back={back}>
        <Loading label="Loading job…" rows={4} data-testid="job-loading" />
      </Page>
    );
  }

  const { job, organization, requiredSkills } = data;
  const isOpen = job.status === 'published';
  const ownJob = session.memberships.some((m) => m.orgId === job.orgId);
  const signIn = `/login?return=${encodeURIComponent(`/jobs/${job.id}`)}`;

  const applyPanel = () => {
    if (session.status === 'loading') {
      return <Loading label="Checking your account…" rows={1} data-testid="apply-loading" />;
    }
    if (session.status === 'error') return <SessionErrorNotice />;
    if (canApply && !standing && appliedCheckedFor !== id) {
      return <Loading label="Checking your applications…" rows={2} data-testid="apply-loading" />;
    }
    if (standing) {
      return (
        <div data-testid="apply-done" className="stack--sm">
          <h2 id="applied-heading" tabIndex={-1}>
            You applied
          </h2>
          {sentFor === id && (
            <Notice tone="success" data-testid="apply-success">
              Your application was sent.
            </Notice>
          )}
          <p>Sent {formatDate(standing.submittedAt ?? standing.createdAt)}.</p>
          <p>
            <RecordStatus
              kind="application"
              status={standing.status}
              data-testid={`apply-status-${job.id}`}
            />
          </p>
          <p className="row__meta">
            News about it appears here and in your notifications. We do not send it by email.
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
    const earlier = myApplication && (
      <p className="gap-below" data-testid="apply-earlier">
        {EARLIER_OUTCOME[myApplication.status]} (sent{' '}
        {formatDate(myApplication.submittedAt ?? myApplication.createdAt)}).{' '}
        <Link to="/applications">See your applications</Link>
      </p>
    );
    if (!isOpen) {
      return (
        <>
          {earlier}
          <p>This role is not accepting applications.</p>
        </>
      );
    }
    return (
      <form onSubmit={apply} data-testid="apply-form">
        <h2 className="gap-below">{earlier ? 'Apply again' : 'Apply for this role'}</h2>
        {earlier}
        {applyError && (
          <Notice tone="error" className="gap-below" data-testid="apply-error">
            {applyError}
          </Notice>
        )}
        {draftLoad.jobId === id && draftLoad.status === 'failed' && (
          <LoadError
            message="We could not load your saved draft. Nothing typed here is saved for now, so the saved draft stays as it is."
            onRetry={loadDraft}
            data-testid="apply-draft-error"
          />
        )}
        {draftLoad.jobId === id && draftLoad.status === 'conflict' && (
          <div ref={conflictRef} tabIndex={-1}>
            <Notice tone="warning" className="gap-below" data-testid="apply-draft-conflict">
              <p>You have a saved draft that differs from what is here. Which should we keep?</p>
              {draftLoad.saved.coverLetter && (
                <p className="prose prewrap">{draftLoad.saved.coverLetter}</p>
              )}
              <div className="cluster">
                <Button
                  size="sm"
                  onClick={() => {
                    draftEdited.current = false;
                    setCoverLetter(draftLoad.saved.coverLetter ?? '');
                    setAttached(draftLoad.saved.attachedEvidenceIds ?? []);
                    draftChosen();
                  }}
                >
                  Use the saved draft
                </Button>
                <Button size="sm" onClick={draftChosen}>
                  Keep what is here
                </Button>
              </div>
            </Notice>
          </div>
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
          hint={
            draftState === 'loading'
              ? 'Restoring your saved draft…'
              : `${coverLetter.length}/${COVER_LETTER_MAX} characters`
          }
          readOnly={draftState === 'loading'}
          data-testid="apply-cover-letter"
        />
        {offeredEvidence.length > 0 && (
          <fieldset className="field">
            <legend className="field__label">
              Attach evidence <span className="field__optional">(optional)</span>
            </legend>
            {offeredEvidence.map((item) => (
              <Check
                key={item.id}
                checked={attached.includes(item.id)}
                disabled={draftState === 'loading'}
                onChange={(e) => {
                  draftEdited.current = true;
                  if (cannotAttach(item)) setTakenOut((ids) => [...ids, item.id]);
                  setAttached((current) =>
                    e.target.checked ? [...current, item.id] : current.filter((x) => x !== item.id)
                  );
                }}
                label={
                  cannotAttach(item)
                    ? `${item.title} (${item.status}: it cannot be sent)`
                    : item.title
                }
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
            disabled={draftState === 'loading'}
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
          The hiring team sees your profile, your note, the evidence you attach, and each role in
          your work history with its dates and how far it is verified.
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
              onRetry={() => Promise.all(panelErrors.map(loadPanel))}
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
              { label: 'Listed', value: jobPostedLine(job) },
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
                        <span data-testid="job-match-missing">(not shown yet)</span>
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
