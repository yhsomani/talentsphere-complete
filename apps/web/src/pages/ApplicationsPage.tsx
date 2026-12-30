// Registry: F-04, F-06.
import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { apiJson, errorMessage } from '../lib/api.js';
import { formatDate, waitingLine } from '../lib/format.js';
import { useSession } from '../lib/SessionContext.js';
import { ACTIVE_APPLICATION_STATUSES, type Application } from '../lib/types.js';
import {
  Button,
  ButtonLink,
  Empty,
  LoadError,
  Loading,
  Modal,
  Notice,
  Page,
  RecordStatus,
  StageTrack,
  Avatar,
  ClockIcon,
  DateIcon,
  Meta,
} from '../components/ui/index.js';

/** What the status means for the candidate, in plain words. */
const STATUS_EXPLANATION: Record<string, string> = {
  submitted: 'The hiring team has your application but has not started a review yet.',
  in_review: 'The hiring team is reviewing your application.',
  shortlisted: 'You are on the shortlist.',
  interviewing: 'You are in the interview stage.',
  offered: 'You have an offer. Accept it here once you have agreed the details with the company.',
  hired: 'You were hired for this role.',
  rejected: 'The company decided not to move forward.',
  withdrawn: 'You withdrew this application.',
  expired: 'This application expired.',
};

/** "Title at Company. " for a confirmation, or nothing when the job is gone. */
const jobLabel = (application: Application | null): string =>
  application?.job
    ? `${application.job.title}${application.job.organization ? ` at ${application.job.organization.name}` : ''}. `
    : '';

export const ApplicationsPage: React.FC = () => {
  usePageMeta('Your applications', 'Track every job you applied to and where each one stands.');
  const [applications, setApplications] = useState<Application[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [withdrawing, setWithdrawing] = useState<Application | null>(null);
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [outcome, setOutcome] = useState('');
  // Said on the page when an answer came too late: the dialog it belonged to has closed.
  const [notice, setNotice] = useState<string | null>(null);
  const [accepting, setAccepting] = useState<Application | null>(null);
  // After an answer the button that opened the dialog has moved to the closed
  // list and is gone, so focus the closed list once it renders: keyboard and
  // screen-reader users keep their place.
  const [focusClosed, setFocusClosed] = useState(false);
  useEffect(() => {
    if (!focusClosed) return;
    document.getElementById('closed-heading')?.focus();
    setFocusClosed(false);
  }, [focusClosed, applications]);

  const session = useSession();
  // The server refuses a restricted account, and a purely hiring account has no applications.
  const applies =
    !session.isRestricted &&
    (!session.isRecruiter || Boolean(session.user?.roles.includes('candidate')));

  // `quiet`: a refresh nobody asked for leaves the list as it is when it fails.
  const load = useCallback(async (quiet = false) => {
    try {
      const res = await apiJson<{ applications: Application[] }>('/api/v1/applications/my');
      setApplications(res.applications);
      setError(null);
    } catch (err) {
      if (!quiet) setError(errorMessage(err));
    }
  }, []);

  const ready = session.status === 'ready' || session.status === 'error';
  useEffect(() => {
    if (ready && applies) void load();
  }, [ready, applies, load]);

  // The hiring team may have moved an application while this tab was away.
  const answering = busy || withdrawing !== null || accepting !== null;
  useEffect(() => {
    if (!ready || !applies || answering) return;
    const onReturn = () => {
      if (document.visibilityState === 'visible') void load(true);
    };
    document.addEventListener('visibilitychange', onReturn);
    return () => document.removeEventListener('visibilitychange', onReturn);
  }, [ready, applies, answering, load]);

  // Withdrawing, declining an offer (a withdrawal) and accepting an offer
  // (GAP-050) are the only moves a candidate makes on their own application.
  const move = async (application: Application | null, targetState: 'withdrawn' | 'hired') => {
    if (!application || busy) return;
    setBusy(true);
    setActionError(null);
    setOutcome('');
    setNotice(null);
    const done =
      targetState === 'hired'
        ? 'Offer accepted.'
        : application.status === 'offered'
          ? 'Offer declined.'
          : 'Application withdrawn.';
    try {
      await apiJson(`/api/v1/applications/${application.id}/transition`, {
        method: 'POST',
        body: JSON.stringify({ applicationId: application.id, targetState }),
      });
      setWithdrawing(null);
      setAccepting(null);
      setOutcome(done);
      // Show the new status even if the list cannot be fetched again.
      setApplications(
        (current) =>
          current?.map((a) => (a.id === application.id ? { ...a, status: targetState } : a)) ?? null
      );
      await load();
      setFocusClosed(true);
    } catch (err) {
      // The answer may have been recorded and only the reply lost, or the hiring
      // team may have moved the application first: show where it stands now.
      const latest = await apiJson<{ applications: Application[] }>('/api/v1/applications/my')
        .then((res) => res.applications)
        .catch(() => null);
      const now = latest?.find((a) => a.id === application.id)?.status;
      if (!latest || !now || now === application.status) {
        setActionError(errorMessage(err));
        return;
      }
      setApplications(latest);
      setWithdrawing(null);
      setAccepting(null);
      setFocusClosed(true);
      if (now === targetState) {
        setOutcome(done);
      } else {
        setNotice(
          `${jobLabel(application)}This application changed before your answer arrived. Your list now shows where it stands.`
        );
      }
    } finally {
      setBusy(false);
    }
  };

  const active = (applications ?? []).filter((a) => ACTIVE_APPLICATION_STATUSES.includes(a.status));
  const closed = (applications ?? []).filter(
    (a) => !ACTIVE_APPLICATION_STATUSES.includes(a.status)
  );

  const list = (items: Application[], testId: string) => (
    <ul className="rows" data-testid={testId}>
      {items.map((application) => {
        const open = ACTIVE_APPLICATION_STATUSES.includes(application.status);
        // An offer waits on the candidate, so it is not the employer's silence.
        const waiting =
          open && application.status !== 'offered' ? waitingLine(application.updatedAt) : null;
        return (
          <li
            key={application.id}
            className="row journey"
            data-testid={`application-${application.id}`}
          >
            <Avatar name={application.job?.organization?.name} square />
            <div className="journey__job">
              <h3 className="row__title">
                {application.job ? (
                  <Link to={`/jobs/${application.jobId}`}>{application.job.title}</Link>
                ) : (
                  'Job no longer available'
                )}
              </h3>
              {application.job?.organization && (
                <p className="row__meta">{application.job.organization.name}</p>
              )}
              <Meta
                items={[
                  {
                    icon: DateIcon,
                    text: `Applied ${formatDate(application.submittedAt ?? application.createdAt)}`,
                  },
                  { icon: ClockIcon, text: `Updated ${formatDate(application.updatedAt)}` },
                  ...(waiting ? [{ icon: ClockIcon, text: waiting }] : []),
                ]}
              />
            </div>
            <div className="journey__stage">
              <p>{STATUS_EXPLANATION[application.status]}</p>
              {open && <StageTrack status={application.status} />}
            </div>
            <div className="journey__end">
              <RecordStatus
                kind="application"
                status={application.status}
                data-testid={`application-status-${application.id}`}
              />
              {open && (
                <div className="row__actions">
                  {application.status === 'offered' && (
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => {
                        setActionError(null);
                        setAccepting(application);
                      }}
                      data-testid={`accept-offer-${application.id}`}
                    >
                      Accept offer
                    </Button>
                  )}
                  <Button
                    size="sm"
                    onClick={() => {
                      setActionError(null);
                      setWithdrawing(application);
                    }}
                    data-testid={`withdraw-${application.id}`}
                  >
                    {application.status === 'offered' ? 'Decline offer' : 'Withdraw'}
                  </Button>
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );

  const declining = withdrawing?.status === 'offered';

  if (!applies) {
    return (
      <Page title="Your applications" width="narrow">
        {session.isRestricted ? (
          <Notice tone="warning" data-testid="applications-restricted">
            Your account is restricted, so your applications are not shown. You can{' '}
            <Link to="/reports">read the decision and appeal it</Link>.
          </Notice>
        ) : (
          <Notice tone="info" data-testid="applications-hiring">
            You are signed in with a hiring account. Applications are sent from candidate accounts.
            The people who applied to your jobs are under <Link to="/hiring">Hiring</Link>.
          </Notice>
        )}
      </Page>
    );
  }

  return (
    <Page
      title="Your applications"
      lead="A status changes when the hiring team moves your application."
      actions={<ButtonLink to="/jobs">Browse jobs</ButtonLink>}
    >
      {error && (
        <LoadError message={`Could not load your applications: ${error}`} onRetry={() => load()} />
      )}
      {/* Always mounted, so a screen reader hears the message arrive. */}
      <div role="status">
        {outcome && (
          <Notice tone="success" role="presentation" data-testid="applications-outcome">
            {outcome}
          </Notice>
        )}
      </div>
      {notice && (
        <Notice tone="warning" className="gap-below" data-testid="applications-notice">
          {notice}
        </Notice>
      )}
      {!error && applications === null && <Loading label="Loading your applications…" />}

      {applications?.length === 0 && (
        <Empty
          title="You haven’t applied to anything yet"
          action={
            <ButtonLink to="/jobs" variant="primary">
              Browse jobs
            </ButtonLink>
          }
        >
          Find a role that fits and apply. You can add a short note.
        </Empty>
      )}

      {active.length > 0 && (
        <section aria-labelledby="active-heading" className="list-block">
          <h2 id="active-heading">In progress ({active.length})</h2>
          {list(active, 'applications-active')}
        </section>
      )}
      {closed.length > 0 && (
        <section aria-labelledby="closed-heading" className="list-block">
          <h2 id="closed-heading" tabIndex={-1}>
            Closed ({closed.length})
          </h2>
          {list(closed, 'applications-closed')}
        </section>
      )}

      <Modal
        isOpen={withdrawing !== null}
        onClose={() => setWithdrawing(null)}
        busy={busy}
        title={declining ? 'Decline this offer?' : 'Withdraw this application?'}
        description={
          declining
            ? `${jobLabel(withdrawing)}The hiring team will see that you declined, and can no longer read your application. This cannot be undone.`
            : `${jobLabel(withdrawing)}The hiring team will see that you withdrew, and can no longer read your application. You can apply again later.`
        }
      >
        <div className="stack">
          {actionError && <Notice tone="error">{actionError}</Notice>}
          <div className="cluster">
            <Button
              variant="danger"
              loading={busy}
              onClick={() => void move(withdrawing, 'withdrawn')}
              data-testid="confirm-withdraw"
            >
              {declining ? 'Decline offer' : 'Withdraw application'}
            </Button>
            <Button disabled={busy} onClick={() => setWithdrawing(null)}>
              Keep application
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={accepting !== null}
        onClose={() => setAccepting(null)}
        busy={busy}
        title="Accept this offer?"
        description={`${jobLabel(accepting)}The hiring team will see that you accepted, and the application closes as hired. This cannot be undone.`}
      >
        <div className="stack">
          {actionError && <Notice tone="error">{actionError}</Notice>}
          <div className="cluster">
            <Button
              variant="primary"
              loading={busy}
              onClick={() => void move(accepting, 'hired')}
              data-testid="confirm-accept-offer"
            >
              Accept offer
            </Button>
            <Button disabled={busy} onClick={() => setAccepting(null)}>
              Not yet
            </Button>
          </div>
        </div>
      </Modal>
    </Page>
  );
};
