// Registry: F-06.
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { ApiError, apiJson, errorMessage } from '../lib/api.js';
import {
  applicationStatusLabel,
  evidenceStatusLabel,
  formatDate,
  formatRolePeriod,
  jobStatusLabel,
} from '../lib/format.js';
import { createStableKeyer } from '../lib/idempotency.js';
import { useSession } from '../lib/SessionContext.js';
import {
  APPLICATION_TRANSITIONS,
  JOB_TRANSITIONS,
  type Applicant,
  type Job,
} from '../lib/types.js';
import {
  Button,
  Claim,
  ConfirmDialog,
  Empty,
  LoadError,
  Loading,
  LongList,
  Modal,
  Notice,
  Page,
  proofLevelFor,
  RecordStatus,
  STAGE_NAMES,
  Avatar,
  DateIcon,
  Meta,
  PlaceIcon,
  TextArea,
  TIER_LABEL,
  TIER_MEANING,
} from '../components/ui/index.js';
import { useAction } from '../hooks/useAction.js';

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
  const { memberships, user } = useSession();
  const [job, setJob] = useState<Job | null>(null);
  const [applicants, setApplicants] = useState<Applicant[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  // A missing job, or one that belongs to another company, will not appear on a second try.
  const [errorFinal, setErrorFinal] = useState(false);
  // Reviewing applicants does not include changing the job (ADR-032). True while
  // it is not known, because the server decides.
  const [managesJobs, setManagesJobs] = useState(true);
  const mayManageJob = managesJobs || Boolean(user?.roles.includes('platform_admin'));
  // The company of a job whose applicants this account may not read.
  const [refusedOrg, setRefusedOrg] = useState<string | null>(null);
  const [filter, setFilter] = useState('active');
  const { run, isPending } = useAction();
  // What the last change did: in the applicant's card while it is shown.
  const [notice, setNotice] = useState<{ id: string; text: string } | null>(null);
  // Offer and hire cannot be moved back, so they are confirmed first.
  const [confirming, setConfirming] = useState<{ applicant: Applicant; to: string } | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  // The applicant whose button is still there to press again: the error stands
  // in that card. Otherwise it stands above the list and takes the focus.
  const [errorCard, setErrorCard] = useState<string | null>(null);
  const [rejecting, setRejecting] = useState<Applicant | null>(null);
  const [reason, setReason] = useState('');
  const [reading, setReading] = useState<Applicant | null>(null);
  const navigate = useNavigate();
  const [messaging, setMessaging] = useState<Applicant | null>(null);
  const [firstMessage, setFirstMessage] = useState('');
  const [firstMessageMissing, setFirstMessageMissing] = useState(false);
  const [messageBusy, setMessageBusy] = useState(false);
  const [messageError, setMessageError] = useState<string | null>(null);
  const messageKeyer = React.useRef(createStableKeyer());

  usePageMeta(
    job ? `Applicants for ${job.title}` : 'Applicants',
    'Review and move applicants through your hiring pipeline.'
  );

  // Only the latest load may be shown: an older reply would undo a newer change.
  const loadsStarted = useRef(0);

  // `quiet`: after a change the page stays when only the refresh fails.
  const load = useCallback(
    async (quiet = false) => {
      const started = ++loadsStarted.current;
      const isLatest = () => started === loadsStarted.current;
      try {
        const [jobRes, appsRes, mine] = await Promise.all([
          apiJson<{ job: Job }>(`/api/v1/jobs/${encodeURIComponent(id)}`),
          apiJson<{ applications: Applicant[] }>(
            `/api/v1/jobs/${encodeURIComponent(id)}/applications`
          ),
          quiet
            ? null
            : apiJson<{ organizations: { id: string; permissions?: string[] }[] }>(
                '/api/v1/organizations/mine'
              ).catch(() => null),
        ]);
        const now = { job: jobRes.job, applicants: appsRes.applications };
        if (mine) {
          const org = mine.organizations.find((o) => o.id === jobRes.job.orgId);
          setManagesJobs(org?.permissions?.includes('manage_jobs') ?? false);
        }
        if (!isLatest()) return now;
        setJob(jobRes.job);
        setApplicants(appsRes.applications);
        setError(null);
        setErrorFinal(false);
        return now;
      } catch (err) {
        if (quiet || !isLatest()) return null;
        const final = err instanceof ApiError && (err.status === 403 || err.status === 404);
        setErrorFinal(final);
        setError(
          final ? 'This job does not exist or belongs to another company.' : errorMessage(err)
        );
        // A colleague without review rights can see the job but not who applied.
        if (err instanceof ApiError && err.status === 403) {
          const seen = await apiJson<{ job: Job }>(`/api/v1/jobs/${encodeURIComponent(id)}`).catch(
            () => null
          );
          setRefusedOrg(seen?.job.orgId ?? null);
        }
        return null;
      }
    },
    [id]
  );

  useEffect(() => {
    void load();
  }, [load]);

  // After a change the pressed button is gone, and the card too when it leaves this
  // list. The message in the card takes the focus; with no card, the filter does.
  useEffect(() => {
    if (!notice || notice.id === id || document.getElementById(`applicant-name-${notice.id}`)) {
      return;
    }
    document.querySelector<HTMLElement>('[data-current-filter]')?.focus();
  }, [notice, id]);

  // One change at a time per applicant; other applicants stay usable.
  const move = (applicant: Applicant, targetState: string, why?: string) =>
    run(`app:${applicant.id}`, () =>
      run(`app:${applicant.id}:${targetState}`, async () => {
        setActionError(null);
        setNotice(null);
        const name = applicant.candidate?.fullName ?? 'Applicant';
        const closeDialogs = () => {
          setRejecting(null);
          setConfirming(null);
        };
        // In the same update as the notice, so the dialog's focus return
        // runs first and the message keeps the focus.
        const moved = () => {
          closeDialogs();
          setNotice({
            id: applicant.id,
            text: `${name} is now: ${applicationStatusLabel(targetState)}.`,
          });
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
          // The change is recorded: show it even if the list cannot be fetched again.
          setApplicants(
            (list) =>
              list?.map((a) => (a.id === applicant.id ? { ...a, status: targetState } : a)) ?? null
          );
          await load(true);
          moved();
        } catch (err) {
          // The move may have been recorded and only the reply lost, or a teammate or
          // the applicant may have been first: show where the application stands now.
          const now = (await load(true))?.applicants.find((a) => a.id === applicant.id)?.status;
          if (now === targetState) return moved();
          if (now && now !== applicant.status) {
            closeDialogs();
            setErrorCard(null);
            setActionError(
              `${name}: this application changed before your move. It is now: ${applicationStatusLabel(now)}.`
            );
          } else {
            setErrorCard(applicant.id);
            setActionError(`${name}: ${errorMessage(err)}`);
          }
        }
      })
    );

  // Starts the conversation with this applicant (or adds to the one that
  // exists — two people share one) and opens it.
  const sendFirstMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const content = firstMessage.trim();
    if (!messaging || messageBusy) return;
    if (!content) {
      setFirstMessageMissing(true);
      document.getElementById('first-message')?.focus();
      return;
    }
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

  const changeJobStatus = async (to: string) => {
    if (!job) return;
    await run('job', () =>
      run(`job:${to}`, async () => {
        setActionError(null);
        setNotice(null);
        const changed = () => {
          if (to === 'closed') setConfirmingClose(false);
          setNotice({ id: job.id, text: `This job is ${to}.` });
        };
        try {
          await apiJson(`/api/v1/jobs/${job.id}/status`, {
            method: 'PATCH',
            body: JSON.stringify({ status: to }),
          });
          setJob((j) => j && { ...j, status: to });
          await load(true);
          changed();
        } catch (err) {
          // Only the reply may have been lost, or a teammate may have been first.
          const now = (await load(true))?.job.status;
          if (now === to) return changed();
          setErrorCard(null);
          if (now && now !== job.status) {
            setConfirmingClose(false);
            setActionError(
              `This job changed before your choice. It is now: ${jobStatusLabel(now)}.`
            );
          } else {
            setActionError(errorMessage(err));
          }
        }
      })
    );
  };
  // Closing is permanent (a closed job can only be archived), so it is
  // confirmed first, like rejecting an applicant (audit FE-06).
  const [confirmingClose, setConfirmingClose] = useState(false);

  if (error) {
    return (
      <Page title="Applicants" back={{ to: '/hiring', label: 'Back to hiring' }} width="narrow">
        <LoadError
          message={
            errorFinal && memberships.some((m) => m.orgId === refusedOrg)
              ? 'Your role at the company does not include reviewing applicants. That is for its owners, admins, recruiters and hiring managers.'
              : error
          }
          data-testid="hiring-job-error"
          retryable={!errorFinal}
          onRetry={() => load()}
        />
      </Page>
    );
  }
  if (!job || !applicants) {
    return (
      <Page title="Applicants" back={{ to: '/hiring', label: 'Back to hiring' }}>
        <Loading label="Loading applicants…" rows={4} />
      </Page>
    );
  }

  const current = FILTERS.find((f) => f.key === filter) ?? FILTERS[0];
  const shown = applicants.filter((a) => current.statuses.includes(a.status));
  const jobActions = JOB_ACTIONS.filter(
    (a) => mayManageJob && JOB_TRANSITIONS[job.status]?.includes(a.to)
  );
  const rejectBusy = rejecting !== null && isPending(`app:${rejecting.id}`);
  const confirmBusy = confirming !== null && isPending(`app:${confirming.applicant.id}`);
  const pageError =
    actionError && !rejecting && !confirming && !confirmingClose ? actionError : null;
  const errorInCard = shown.some((a) => a.id === errorCard);
  const noticeInCard = shown.some((a) => a.id === notice?.id);
  const noticeBox = notice && (
    <Notice
      tone="success"
      role={noticeInCard ? undefined : 'presentation'}
      takeFocus={noticeInCard || notice.id === job.id}
      className="gap-above gap-below"
      data-testid="pipeline-announcement"
    >
      {notice.text}
    </Notice>
  );

  const card = (applicant: Applicant) => {
    const next = APPLICATION_TRANSITIONS[applicant.status] ?? [];
    const forward = STAGE_ACTIONS.filter((s) => next.includes(s.to));
    const canReject = next.includes('rejected');
    const summary = applicant.workHistorySummary;
    const rowBusy = isPending(`app:${applicant.id}`);
    const name = applicant.candidate?.fullName ?? 'Candidate';
    // On the board the stage is the heading above the person.
    const Name = filter === 'active' ? 'h3' : 'h2';
    return (
      <Claim
        as="li"
        key={applicant.id}
        data-testid={`applicant-${applicant.id}`}
        level={summary.roles === 0 ? 'none' : proofLevelFor(summary.bestTier)}
        proofTitle={
          applicant.status === 'withdrawn'
            ? 'Withdrawn, so no longer shown'
            : summary.roles === 0
              ? 'No work history added'
              : TIER_MEANING[summary.bestTier]
        }
        proof={
          summary.roles > 0 && (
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
              <details className="more">
                <summary>See each role</summary>
                <ul className="stack--sm roles" data-testid="applicant-roles">
                  {applicant.workHistory.map((role) => (
                    <li key={role.id}>
                      <p>
                        <strong>{role.title}</strong>, {role.companyName}
                      </p>
                      <p className="row__meta">{formatRolePeriod(role)}</p>
                      <p className="row__meta">
                        {TIER_LABEL[role.badgeTier]}
                        {role.emailVerified && '. Work email confirmed'}
                      </p>
                    </li>
                  ))}
                </ul>
              </details>
            </>
          )
        }
      >
        <div className="applicant">
          <Avatar name={name} />
          <div>
            <Name id={`applicant-name-${applicant.id}`} className="row__title">
              {name}
            </Name>
            {applicant.candidate?.headline && (
              <p className="row__meta">{applicant.candidate.headline}</p>
            )}
          </div>
        </div>
        {/* On the board the column says it. */}
        <div className={filter === 'active' ? 'sr-only' : undefined}>
          <RecordStatus
            kind="application"
            status={applicant.status}
            data-testid={`applicant-status-${applicant.id}`}
          />
        </div>
        <Meta
          items={[
            {
              icon: DateIcon,
              text: `Applied ${formatDate(applicant.submittedAt ?? applicant.createdAt)}`,
            },
            { icon: PlaceIcon, text: applicant.candidate?.location },
          ]}
        />
        {applicant.status === 'rejected' && applicant.rejectionReason && (
          <p className="gap-above">Reason recorded: {applicant.rejectionReason}</p>
        )}

        {notice?.id === applicant.id && noticeBox}
        {pageError && errorCard === applicant.id && (
          <Notice tone="error" className="gap-above" data-testid="pipeline-error">
            {pageError}
          </Notice>
        )}

        <div className="row__actions">
          {forward.map((stage) => (
            <Button
              key={stage.to}
              size="sm"
              // Amber marks who is waiting for a first answer; the others are under way.
              variant={applicant.status === 'submitted' ? 'primary' : 'secondary'}
              loading={isPending(`app:${applicant.id}:${stage.to}`)}
              disabled={rowBusy && !isPending(`app:${applicant.id}:${stage.to}`)}
              onClick={() => {
                if (stage.to !== 'offered' && stage.to !== 'hired') {
                  return void move(applicant, stage.to);
                }
                setActionError(null);
                setConfirming({ applicant, to: stage.to });
              }}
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
              setFirstMessageMissing(false);
              setMessaging(applicant);
            }}
            aria-label={`Message ${applicant.candidate?.fullName ?? 'this applicant'}`}
            data-testid={`message-${applicant.id}`}
          >
            Message
          </Button>
        </div>
        <div className="row__actions applicant__more">
          {(applicant.coverLetter || applicant.evidence.length > 0) && (
            <Button
              variant="quiet"
              size="sm"
              className="btn--flush"
              onClick={() => setReading(applicant)}
            >
              Read application
            </Button>
          )}
          {canReject && (
            <Button
              size="sm"
              variant="quiet"
              disabled={rowBusy}
              onClick={() => {
                setActionError(null);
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
          <Link to={`/jobs/${job.id}`} className="tap">
            See it as candidates do
          </Link>
        </span>
      }
      actions={jobActions.map((a) => (
        <Button
          key={a.to}
          variant={a.to === 'published' ? 'primary' : 'secondary'}
          loading={isPending(`job:${a.to}`)}
          disabled={isPending('job') && !isPending(`job:${a.to}`)}
          onClick={() => {
            if (a.to !== 'closed') return void changeJobStatus(a.to);
            setActionError(null);
            setConfirmingClose(true);
          }}
          data-testid={`job-action-${a.to}`}
        >
          {a.label}
        </Button>
      ))}
    >
      {/* Always mounted, so a screen reader hears the message arrive. */}
      <div role="status">{!noticeInCard && noticeBox}</div>
      {pageError && !errorInCard && (
        <Notice tone="error" takeFocus className="gap-below" data-testid="pipeline-error">
          {pageError}
        </Notice>
      )}

      {/* A filter, not tabs: there is no tab panel and no arrow-key model, so
          toggle buttons in a labelled group describe it truthfully (FE-11). */}
      <div role="group" aria-label="Filter applicants" className="segments gap-below">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            aria-pressed={f.key === filter}
            data-current-filter={f.key === filter || undefined}
            onClick={() => {
              // A message that changed place would take the focus from this button.
              setNotice(null);
              setActionError(null);
              setFilter(f.key);
            }}
            data-testid={`pipeline-filter-${f.key}`}
          >
            {f.label} ({applicants.filter((a) => f.statuses.includes(a.status)).length})
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <Empty
          title={applicants.length === 0 ? 'No applications yet' : 'Nobody in this group'}
          data-testid="pipeline-empty"
        >
          {applicants.length > 0
            ? 'Choose another group above to see the other applicants.'
            : job.status === 'published'
              ? 'They appear here as soon as someone applies.'
              : 'Publish the job so candidates can find it.'}
        </Empty>
      ) : filter === 'active' ? (
        // The board: a column for each stage, in the order people move through them.
        <div className="board">
          {current.statuses.map((stage) => {
            const here = shown.filter((a) => a.status === stage);
            return (
              <section
                key={stage}
                aria-labelledby={`stage-${stage}`}
                data-empty={here.length === 0}
              >
                <h2 id={`stage-${stage}`}>
                  {stage === 'submitted' ? 'To review' : STAGE_NAMES[stage]}{' '}
                  <span className="board__count">{here.length}</span>
                </h2>
                {here.length === 0 ? (
                  <p>Nobody here</p>
                ) : (
                  <LongList name={`stage-${stage}`} items={here} keep={(a) => a.id === notice?.id}>
                    {card}
                  </LongList>
                )}
              </section>
            );
          })}
        </div>
      ) : (
        <LongList
          name={`group-${current.key}`}
          items={shown}
          keep={(a) => a.id === notice?.id}
          className="board__closed"
        >
          {card}
        </LongList>
      )}

      <Modal
        isOpen={reading !== null}
        onClose={() => setReading(null)}
        title={`Application from ${reading?.candidate?.fullName ?? 'this applicant'}`}
        wide
      >
        {reading && (
          <div className="stack" data-testid="application-text">
            {reading.coverLetter && <p className="prose prewrap">{reading.coverLetter}</p>}
            {reading.evidence.length > 0 && (
              <div>
                <h3>Attached evidence</h3>
                <ul className="bullets">
                  {reading.evidence.map((ev) => (
                    <li key={ev.id}>
                      {ev.title} <span className="muted">({evidenceStatusLabel(ev)})</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </Modal>

      <Modal
        isOpen={rejecting !== null}
        onClose={() => setRejecting(null)}
        busy={rejectBusy}
        dirty={reason.trim() !== ''}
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
            loading={rejectBusy}
            data-testid="confirm-reject"
            onClick={() => {
              if (rejecting) void move(rejecting, 'rejected', reason.trim() || undefined);
            }}
          >
            Don’t move forward
          </Button>
          <Button disabled={rejectBusy} onClick={() => setRejecting(null)}>
            Cancel
          </Button>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={confirming !== null}
        title={
          confirming?.to === 'hired'
            ? `Mark ${confirming.applicant.candidate?.fullName ?? 'this applicant'} as hired?`
            : `Make an offer to ${confirming?.applicant.candidate?.fullName ?? 'this applicant'}?`
        }
        confirmLabel={confirming?.to === 'hired' ? 'Mark hired' : 'Make offer'}
        busy={confirmBusy}
        error={actionError}
        onClose={() => setConfirming(null)}
        onConfirm={() => {
          if (confirming) void move(confirming.applicant, confirming.to);
        }}
      >
        <p>
          {confirming?.to === 'hired'
            ? 'Hired is the final stage. It cannot be changed afterwards.'
            : 'Their status becomes “Offer made”. You cannot move them back to an earlier stage.'}
        </p>
      </ConfirmDialog>

      <Modal
        isOpen={confirmingClose}
        onClose={() => setConfirmingClose(false)}
        busy={isPending('job')}
        title={`Close ${job.title}?`}
        description="A closed job stops taking applications and cannot be reopened. Applicants who are still waiting are told, and their applications stay open. To stop applications for a while, pause it instead."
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
              loading={isPending('job')}
              data-testid="confirm-close-job"
              onClick={() => void changeJobStatus('closed')}
            >
              Close job
            </Button>
            <Button disabled={isPending('job')} onClick={() => setConfirmingClose(false)}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={messaging !== null}
        onClose={() => setMessaging(null)}
        busy={messageBusy}
        dirty={firstMessage.trim() !== ''}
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
            onChange={(e) => {
              setFirstMessage(e.target.value);
              setFirstMessageMissing(false);
            }}
            error={firstMessageMissing ? 'Write a message first.' : undefined}
            data-testid="first-message-input"
          />
          <div className="cluster">
            <Button
              type="submit"
              variant="primary"
              loading={messageBusy}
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
