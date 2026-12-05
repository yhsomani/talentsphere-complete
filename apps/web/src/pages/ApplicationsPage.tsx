import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { colors, spacing, radius } from '@talentsphere/ui';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { apiJson, errorMessage } from '../lib/api.js';
import { formatDate } from '../lib/format.js';
import { ACTIVE_APPLICATION_STATUSES, type Application } from '../lib/types.js';
import {
  Button,
  ButtonLink,
  EmptyState,
  Modal,
  Notice,
  PageHeader,
  StatusPill,
  LoadError,
} from '../components/ui/index.js';

/** What the status means for the candidate, in plain words. */
const STATUS_EXPLANATION: Record<string, string> = {
  submitted: 'The hiring team has your application but has not opened it yet.',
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

  const load = useCallback(async () => {
    try {
      const res = await apiJson<{ applications: Application[] }>('/api/v1/applications/my');
      setApplications(res.applications);
      setError(null);
    } catch (err) {
      setError(errorMessage(err));
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  // Withdrawing, declining an offer (a withdrawal) and accepting an offer
  // (GAP-050) are the only moves a candidate makes on their own application.
  const move = async (application: Application | null, targetState: 'withdrawn' | 'hired') => {
    if (!application || busy) return;
    setBusy(true);
    setActionError(null);
    try {
      await apiJson(`/api/v1/applications/${application.id}/transition`, {
        method: 'POST',
        body: JSON.stringify({ applicationId: application.id, targetState }),
      });
      setWithdrawing(null);
      setAccepting(null);
      await load();
      setFocusClosed(true);
    } catch (err) {
      setActionError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const active = (applications ?? []).filter((a) => ACTIVE_APPLICATION_STATUSES.includes(a.status));
  const closed = (applications ?? []).filter(
    (a) => !ACTIVE_APPLICATION_STATUSES.includes(a.status)
  );

  const renderList = (list: Application[], testId: string) => (
    <ul
      data-testid={testId}
      style={{
        listStyle: 'none',
        padding: 0,
        margin: 0,
        backgroundColor: colors.surface.raised,
        border: `1px solid ${colors.neutral[200]}`,
        borderRadius: radius.base,
      }}
    >
      {list.map((application, index) => (
        <li
          key={application.id}
          data-testid={`application-${application.id}`}
          style={{
            padding: `${spacing.md} ${spacing.lg}`,
            borderTop: index === 0 ? 'none' : `1px solid ${colors.neutral[200]}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: spacing.md,
          }}
        >
          <div style={{ minWidth: 0, flex: '1 1 320px' }}>
            {application.job ? (
              <Link
                to={`/jobs/${application.jobId}`}
                style={{ fontWeight: 700, color: colors.neutral[900], textDecoration: 'none' }}
              >
                {application.job.title}
              </Link>
            ) : (
              <strong>Job no longer available</strong>
            )}
            <div style={{ color: colors.neutral[700] }}>
              {application.job?.organization?.name ?? ''}
            </div>
            <div style={{ color: colors.neutral[600], fontSize: '0.8125rem', marginTop: '4px' }}>
              Applied {formatDate(application.submittedAt ?? application.createdAt)}. Last update{' '}
              {formatDate(application.updatedAt)}. {STATUS_EXPLANATION[application.status]}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: spacing.sm }}>
            <StatusPill
              kind="application"
              status={application.status}
              data-testid={`application-status-${application.id}`}
            />
            {application.status === 'offered' && (
              <Button
                size="sm"
                onClick={() => {
                  setActionError(null);
                  setAccepting(application);
                }}
                data-testid={`accept-offer-${application.id}`}
              >
                Accept offer
              </Button>
            )}
            {ACTIVE_APPLICATION_STATUSES.includes(application.status) && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  setActionError(null);
                  setWithdrawing(application);
                }}
                data-testid={`withdraw-${application.id}`}
              >
                {application.status === 'offered' ? 'Decline offer' : 'Withdraw'}
              </Button>
            )}
          </div>
        </li>
      ))}
    </ul>
  );

  return (
    <div>
      <PageHeader
        title="Your applications"
        intro="Every job you applied to and where it stands. Statuses change when the hiring team moves your application."
        actions={
          <ButtonLink to="/jobs" variant="outline">
            Browse jobs
          </ButtonLink>
        }
      />

      {error && (
        <LoadError
          message={`Could not load your applications: ${error}`}
          onRetry={() => void load()}
        />
      )}
      {!error && applications === null && <p style={{ color: colors.neutral[600] }}>Loading…</p>}

      {applications !== null && applications.length === 0 && (
        <EmptyState
          title="You haven’t applied to anything yet"
          description="Find a role that fits and apply — you can attach evidence and a short note."
          action={<ButtonLink to="/jobs">Browse jobs</ButtonLink>}
        />
      )}

      {active.length > 0 && (
        <section aria-labelledby="active-heading" style={{ marginBottom: spacing.xl }}>
          <h2 id="active-heading" style={{ fontSize: '1.125rem', marginBottom: spacing.sm }}>
            In progress ({active.length})
          </h2>
          {renderList(active, 'applications-active')}
        </section>
      )}
      {closed.length > 0 && (
        <section aria-labelledby="closed-heading">
          <h2
            id="closed-heading"
            tabIndex={-1}
            style={{ fontSize: '1.125rem', marginBottom: spacing.sm }}
          >
            Closed ({closed.length})
          </h2>
          {renderList(closed, 'applications-closed')}
        </section>
      )}

      <Modal
        isOpen={withdrawing !== null}
        onClose={() => setWithdrawing(null)}
        busy={busy}
        title={
          withdrawing?.status === 'offered' ? 'Decline this offer?' : 'Withdraw this application?'
        }
        description={
          withdrawing?.status === 'offered'
            ? `${jobLabel(withdrawing)}The hiring team will see that you declined. This cannot be undone.`
            : `${jobLabel(withdrawing)}The hiring team will see that you withdrew. You can apply again later.`
        }
      >
        {actionError && (
          <Notice tone="error" style={{ marginBottom: spacing.md }}>
            {actionError}
          </Notice>
        )}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: spacing.sm }}>
          <Button variant="secondary" disabled={busy} onClick={() => setWithdrawing(null)}>
            Keep application
          </Button>
          <Button
            loading={busy}
            onClick={() => void move(withdrawing, 'withdrawn')}
            data-testid="confirm-withdraw"
          >
            {withdrawing?.status === 'offered' ? 'Decline offer' : 'Withdraw application'}
          </Button>
        </div>
      </Modal>

      <Modal
        isOpen={accepting !== null}
        onClose={() => setAccepting(null)}
        busy={busy}
        title="Accept this offer?"
        description={`${jobLabel(accepting)}The hiring team will see that you accepted, and the application closes as hired. This cannot be undone.`}
      >
        {actionError && (
          <Notice tone="error" style={{ marginBottom: spacing.md }}>
            {actionError}
          </Notice>
        )}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: spacing.sm }}>
          <Button variant="secondary" disabled={busy} onClick={() => setAccepting(null)}>
            Not yet
          </Button>
          <Button
            loading={busy}
            onClick={() => void move(accepting, 'hired')}
            data-testid="confirm-accept-offer"
          >
            Accept offer
          </Button>
        </div>
      </Modal>
    </div>
  );
};
