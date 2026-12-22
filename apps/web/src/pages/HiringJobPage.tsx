import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { ApiError, apiJson, errorMessage } from '../lib/api.js';
import { applicationStatusLabel, evidenceStatusLabel, formatDate } from '../lib/format.js';
import { createStableKeyer } from '../lib/idempotency.js';
import {
  APPLICATION_TRANSITIONS,
  JOB_TRANSITIONS,
  type Applicant,
  type Job,
} from '../lib/types.js';
import {
  Button,
  Claim,
  LoadError,
  Loading,
  Modal,
  Notice,
  Page,
  proofLevelFor,
  RecordStatus,
  TextArea,
  TIER_MEANING,
} from '../components/ui/index.js';

/** Pipeline moves offered to the hiring team, in the order they happen. */
const STAGE_ACTIONS: ReadonlyArray<{ to: string; label: string }> = [
  { to: 'in_review', label: 'Start review' },
  { to: 'shortlisted', label: 'Shortlist' },
  { to: 'interviewing', label: 'Move to interviews' },
  { to: 'offered', label: 'Make offer' },
  { to: 'hired', label: 'Mark hired' },
];

const FILTERS: ReadonlyArray<{ key: string; label: string; statuses: string[] }> = [
  {
    key: 'active',
    label: 'Active',
    statuses: ['submitted', 'in_review', 'shortlisted', 'interviewing', 'offered'],
  },
  { key: 'hired', label: 'Hired', statuses: ['hired'] },
  { key: 'closed', label: 'Not moving forward', statuses: ['rejected', 'withdrawn', 'expired'] },
];

const JOB_ACTIONS: ReadonlyArray<{ to: string; label: string }> = [
  { to: 'published', label: 'Publish' },
  { to: 'paused', label: 'Pause' },
  { to: 'closed', label: 'Close' },
];

export const HiringJobPage: React.FC = () => {
  const { id = '' } = useParams();
  const [job, setJob] = useState<Job | null>(null);
  const [applicants, setApplicants] = useState<Applicant[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  // A missing job, or one that belongs to another company, will not appear on a second try.
  const [errorFinal, setErrorFinal] = useState(false);
  const [filter, setFilter] = useState('active');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [rejecting, setRejecting] = useState<Applicant | null>(null);
  const [reason, setReason] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);
  const navigate = useNavigate();
  const [messaging, setMessaging] = useState<Applicant | null>(null);
  const [firstMessage, setFirstMessage] = useState('');
  const [messageBusy, setMessageBusy] = useState(false);
  const [messageError, setMessageError] = useState<string | null>(null);
  const messageKeyer = React.useRef(createStableKeyer());

  usePageMeta(
    job ? `Applicants for ${job.title}` : 'Applicants',
    'Review and move applicants through your hiring pipeline.'
  );

  const load = useCallback(async () => {
    try {
      const [jobRes, appsRes] = await Promise.all([
        apiJson<{ job: Job }>(`/api/v1/jobs/${encodeURIComponent(id)}`),
        apiJson<{ applications: Applicant[] }>(
          `/api/v1/jobs/${encodeURIComponent(id)}/applications`
        ),
      ]);
      setJob(jobRes.job);
      setApplicants(appsRes.applications);
      setError(null);
      setErrorFinal(false);
      return appsRes.applications;
    } catch (err) {
      const final = err instanceof ApiError && (err.status === 403 || err.status === 404);
      setErrorFinal(final);
      setError(
        final ? 'This job does not exist or belongs to another company.' : errorMessage(err)
      );
      return null;
    }
  }, [id]);

  useEffect(() => {
    void load();
  }, [load]);

  // After a move the pressed button is gone, and the card too when it leaves this
  // list. Focus goes to the applicant, or else to the filter, once it renders.
  const [focusOn, setFocusOn] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState('');
  useEffect(() => {
    if (!focusOn) return;
    (
      document.getElementById(`applicant-name-${focusOn}`) ??
      document.querySelector<HTMLElement>('[data-current-filter]')
    )?.focus();
    setFocusOn(null);
  }, [focusOn]);

  const move = async (applicant: Applicant, targetState: string, why?: string) => {
    if (busyId) return;
    setBusyId(applicant.id);
    setActionError(null);
    setAnnouncement('');
    const name = applicant.candidate?.fullName ?? 'Applicant';
    const moved = () => {
      setAnnouncement(`${name} is now: ${applicationStatusLabel(targetState)}.`);
      setFocusOn(applicant.id);
      return true;
    };
    try {
      await apiJson(`/api/v1/applications/${applicant.id}/transition`, {
        method: 'POST',
        body: JSON.stringify({
          applicationId: applicant.id,
          targetState,
          ...(why ? { reason: why } : {}),
        }),
      });
      await load();
      return moved();
    } catch (err) {
      // The move may have been recorded and only the reply lost, or a teammate or
      // the applicant may have been first: show where the application stands now.
      const now = (await load())?.find((a) => a.id === applicant.id)?.status;
      if (now === targetState) return moved();
      setActionError(
        now && now !== applicant.status
          ? `${name}: this application changed before your move. It is now: ${applicationStatusLabel(now)}.`
          : `${name}: ${errorMessage(err)}`
      );
      return false;
    } finally {
      setBusyId(null);
    }
  };

  // Starts the conversation with this applicant (or adds to the one that
  // exists — two people share one) and opens it.
  const sendFirstMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const content = firstMessage.trim();
    if (!messaging || !content || messageBusy) return;
    setMessageBusy(true);
    setMessageError(null);
    try {
      const res = await apiJson<{ thread: { id: string } }>('/api/v1/threads', {
        method: 'POST',
        body: JSON.stringify({
          recipientId: messaging.candidateId,
          subject: job?.title,
          initialMessage: content,
          clientMessageId: messageKeyer.current({ to: messaging.candidateId, content }),
        }),
      });
      navigate(`/messages/${res.thread.id}`);
    } catch (err) {
      setMessageError(errorMessage(err));
      setMessageBusy(false);
    }
  };

  const changeJobStatus = async (to: string): Promise<boolean> => {
    if (!job || busyId) return false;
    setBusyId(job.id);
    setActionError(null);
    try {
      await apiJson(`/api/v1/jobs/${job.id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: to }),
      });
      await load();
      return true;
    } catch (err) {
      setActionError(errorMessage(err));
      return false;
    } finally {
      setBusyId(null);
    }
  };
  // Closing is permanent (a closed job can only be archived), so it is
  // confirmed first, like rejecting an applicant (audit FE-06).
  const [confirmingClose, setConfirmingClose] = useState(false);

  if (error) {
    return (
      <Page title="Applicants" back={{ to: '/hiring', label: 'Back to hiring' }} width="narrow">
        <LoadError
          message={error}
          data-testid="hiring-job-error"
          retryable={!errorFinal}
          onRetry={() => void load()}
        />
      </Page>
    );
  }
  if (!job || !applicants) return <Loading label="Loading applicants…" rows={4} />;

  const current = FILTERS.find((f) => f.key === filter) ?? FILTERS[0];
  const shown = applicants.filter((a) => current.statuses.includes(a.status));
  const jobActions = JOB_ACTIONS.filter((a) => JOB_TRANSITIONS[job.status]?.includes(a.to));

  const card = (applicant: Applicant) => {
    const next = APPLICATION_TRANSITIONS[applicant.status] ?? [];
    const forward = STAGE_ACTIONS.filter((s) => next.includes(s.to));
    const canReject = next.includes('rejected');
    const summary = applicant.workHistorySummary;
    const isOpen = expanded === applicant.id;
    const name = applicant.candidate?.fullName ?? 'Candidate';
    return (
      <Claim
        as="li"
        key={applicant.id}
        data-testid={`applicant-${applicant.id}`}
        level={summary.roles === 0 ? 'none' : proofLevelFor(summary.bestTier)}
        proofTitle={summary.roles === 0 ? 'No work history added' : TIER_MEANING[summary.bestTier]}
        proof={
          summary.roles === 0 ? (
            <p>There is nothing to confirm yet.</p>
          ) : (
            <>
              {summary.bestTier !== 'none' && (
                <p>
                  Best verified role:{' '}
                  {summary.bestTier[0].toUpperCase() + summary.bestTier.slice(1)}
                </p>
              )}
              <p>
                {summary.roles} role{summary.roles === 1 ? '' : 's'} in work history,{' '}
                {summary.emailVerifiedRoles} with a confirmed work email.
              </p>
            </>
          )
        }
      >
        <div className="spread">
          <h2 id={`applicant-name-${applicant.id}`} tabIndex={-1} className="row__title">
            {name}
          </h2>
          <RecordStatus
            kind="application"
            status={applicant.status}
            data-testid={`applicant-status-${applicant.id}`}
          />
        </div>
        {applicant.candidate?.headline && <p>{applicant.candidate.headline}</p>}
        <p className="row__meta">
          Applied {formatDate(applicant.submittedAt ?? applicant.createdAt)}
          {applicant.candidate?.location ? `, ${applicant.candidate.location}` : ''}.
        </p>

        {(applicant.coverLetter || applicant.evidence.length > 0) && (
          <>
            <Button
              variant="quiet"
              size="sm"
              className="btn--flush"
              aria-expanded={isOpen}
              onClick={() => setExpanded(isOpen ? null : applicant.id)}
            >
              {isOpen ? 'Hide application' : 'Read application'}
            </Button>
            {isOpen && (
              <div className="inset stack">
                {applicant.coverLetter && <p className="prose prewrap">{applicant.coverLetter}</p>}
                {applicant.evidence.length > 0 && (
                  <div>
                    <h3>Attached evidence</h3>
                    <ul className="bullets">
                      {applicant.evidence.map((ev) => (
                        <li key={ev.id}>
                          {ev.title} <span className="muted">({evidenceStatusLabel(ev)})</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </>
        )}
        {applicant.status === 'rejected' && applicant.rejectionReason && (
          <p className="gap-above">Reason recorded: {applicant.rejectionReason}</p>
        )}

        <div className="cluster gap-above">
          {forward.map((stage) => (
            <Button
              key={stage.to}
              size="sm"
              variant="primary"
              loading={busyId === applicant.id}
              onClick={() => void move(applicant, stage.to)}
              data-testid={`move-${stage.to}-${applicant.id}`}
            >
              {stage.label}
            </Button>
          ))}
          <Button
            size="sm"
            onClick={() => {
              setFirstMessage('');
              setMessageError(null);
              setMessaging(applicant);
            }}
            aria-label={`Message ${applicant.candidate?.fullName ?? 'this applicant'}`}
            data-testid={`message-${applicant.id}`}
          >
            Message
          </Button>
          {canReject && (
            <Button
              size="sm"
              variant="quiet"
              disabled={busyId === applicant.id}
              onClick={() => {
                setReason('');
                setRejecting(applicant);
              }}
              data-testid={`reject-${applicant.id}`}
            >
              Don’t move forward
            </Button>
          )}
        </div>
      </Claim>
    );
  };

  return (
    <Page
      title={job.title}
      back={{ to: '/hiring', label: 'All jobs' }}
      lead={
        <span className="cluster">
          <RecordStatus kind="job" status={job.status} data-testid="hiring-job-status" />
          <span>
            {job.status === 'published'
              ? 'Visible on the Jobs page and accepting applications.'
              : 'Not visible to candidates.'}
          </span>
          <Link to={`/jobs/${job.id}`}>See it as candidates do</Link>
        </span>
      }
      actions={jobActions.map((a) => (
        <Button
          key={a.to}
          variant={a.to === 'published' ? 'primary' : 'secondary'}
          loading={busyId === job.id}
          onClick={() =>
            a.to === 'closed' ? setConfirmingClose(true) : void changeJobStatus(a.to)
          }
          data-testid={`job-action-${a.to}`}
        >
          {a.label}
        </Button>
      ))}
    >
      {actionError && !rejecting && !confirmingClose && (
        <Notice tone="error" className="gap-below" data-testid="pipeline-error">
          {actionError}
        </Notice>
      )}

      <p role="status" className="sr-only" data-testid="pipeline-announcement">
        {announcement}
      </p>

      {/* A filter, not tabs: there is no tab panel and no arrow-key model, so
          toggle buttons in a labelled group describe it truthfully (FE-11). */}
      <div role="group" aria-label="Filter applicants" className="segments gap-below">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            aria-pressed={f.key === filter}
            data-current-filter={f.key === filter || undefined}
            onClick={() => setFilter(f.key)}
            data-testid={`pipeline-filter-${f.key}`}
          >
            {f.label} ({applicants.filter((a) => f.statuses.includes(a.status)).length})
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="prose" data-testid="pipeline-empty">
          {applicants.length === 0
            ? job.status === 'published'
              ? 'No applications yet. They appear here as soon as someone applies.'
              : 'No applications yet. Publish the job so candidates can find it.'
            : 'Nobody in this group.'}
        </p>
      ) : (
        <ul>{shown.map(card)}</ul>
      )}

      <Modal
        isOpen={rejecting !== null}
        onClose={() => setRejecting(null)}
        busy={busyId !== null}
        title={`Don’t move forward with ${rejecting?.candidate?.fullName ?? 'this applicant'}?`}
        description={`Their status becomes “${applicationStatusLabel('rejected')}”. This cannot be undone.`}
      >
        {/* A failure is shown here, not behind the dialog (audit FE-08). */}
        {actionError && (
          <Notice tone="error" className="gap-below" data-testid="reject-error">
            {actionError}
          </Notice>
        )}
        <TextArea
          id="reject-reason"
          label="Reason"
          optional
          hint="Kept with the application for your team."
          maxLength={500}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />
        <div className="cluster">
          <Button
            variant="danger"
            loading={busyId !== null}
            data-testid="confirm-reject"
            onClick={async () => {
              if (!rejecting) return;
              const ok = await move(rejecting, 'rejected', reason.trim() || undefined);
              if (ok) setRejecting(null);
            }}
          >
            Don’t move forward
          </Button>
          <Button disabled={busyId !== null} onClick={() => setRejecting(null)}>
            Cancel
          </Button>
        </div>
      </Modal>

      <Modal
        isOpen={confirmingClose}
        onClose={() => setConfirmingClose(false)}
        busy={busyId !== null}
        title={`Close ${job.title}?`}
        description="A closed job stops taking applications and cannot be reopened. To stop applications for a while, pause it instead."
      >
        <div className="stack">
          {actionError && (
            <Notice tone="error" data-testid="close-job-error">
              {actionError}
            </Notice>
          )}
          <div className="cluster">
            <Button
              variant="danger"
              loading={busyId !== null}
              data-testid="confirm-close-job"
              onClick={async () => {
                if (await changeJobStatus('closed')) setConfirmingClose(false);
              }}
            >
              Close job
            </Button>
            <Button disabled={busyId !== null} onClick={() => setConfirmingClose(false)}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={messaging !== null}
        onClose={() => setMessaging(null)}
        busy={messageBusy}
        title={`Message ${messaging?.candidate?.fullName ?? 'this applicant'}`}
        description={`About ${job.title}. They are notified and can reply from Messages.`}
      >
        <form onSubmit={sendFirstMessage} data-testid="first-message-form" noValidate>
          {messageError && (
            <Notice tone="error" className="gap-below" data-testid="first-message-error">
              {messageError}
            </Notice>
          )}
          <TextArea
            id="first-message"
            label="Message"
            rows={5}
            maxLength={5000}
            value={firstMessage}
            onChange={(e) => setFirstMessage(e.target.value)}
            data-testid="first-message-input"
          />
          <div className="cluster">
            <Button
              type="submit"
              variant="primary"
              loading={messageBusy}
              disabled={firstMessage.trim().length === 0}
              data-testid="first-message-send"
            >
              {messageBusy ? 'Sending…' : 'Send'}
            </Button>
            <Button disabled={messageBusy} onClick={() => setMessaging(null)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </Page>
  );
};
