import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SessionErrorNotice } from '../components/SessionErrorNotice.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { mayLeavePage, useUnsavedChanges } from '../hooks/useUnsavedChanges.js';
import { apiJson, errorMessage } from '../lib/api.js';
import { formatDateTime, sentence } from '../lib/format.js';
import {
  decisionsFor,
  isOpenReport,
  outcomeLabel,
  queueOrder,
  reasonLabel,
  targetLabel,
  type ModerationAppeal,
  type ModerationReport,
} from '../lib/moderation.js';
import { useSession } from '../lib/SessionContext.js';
import {
  Button,
  Empty,
  LoadError,
  Loading,
  LongList,
  Notice,
  Page,
  Row,
  Section,
  Select,
  Status,
  TextArea,
} from '../components/ui/index.js';

const NOTES_MIN = 3;
const NOTES_ERROR = `Write at least ${NOTES_MIN} characters.`;

/** Sends one decision; keeps the form open, with the reason, when it fails. */
function useDecision(send: () => Promise<string>, onDone: (message: string) => void) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const run = async () => {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      onDone(await send());
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };
  return { busy, error, run };
}

const DecideReport: React.FC<{
  report: ModerationReport;
  isPlatformAdmin: boolean;
  onDone: (message: string) => void;
  onCancel: () => void;
}> = ({ report, isPlatformAdmin, onDone, onCancel }) => {
  const options = decisionsFor(report, isPlatformAdmin);
  const [action, setAction] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ action?: string; notes?: string }>({});
  useUnsavedChanges(notes.trim() !== '');
  const { busy, error, run } = useDecision(async () => {
    const res = await apiJson<{ report: ModerationReport; pendingApproval?: boolean }>(
      `/api/v1/moderation/reports/${report.id}/resolve`,
      { method: 'POST', body: JSON.stringify({ action, resolutionNotes: notes.trim() }) }
    );
    return res.pendingApproval
      ? 'Ban proposed. The account is not banned until a second platform admin makes the same decision on this report, within 24 hours.'
      : `Decision saved: ${outcomeLabel(res.report).toLowerCase()}.`;
  }, onDone);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = {
      action: action ? undefined : 'Choose a decision.',
      notes: notes.trim().length < NOTES_MIN ? NOTES_ERROR : undefined,
    };
    setErrors(next);
    if (!next.action && !next.notes) void run();
  };

  return (
    <form onSubmit={submit} className="stack gap-above" data-testid="decide-form" noValidate>
      {error && (
        <Notice tone="error" data-testid="decide-error">
          {error}
        </Notice>
      )}
      <Select
        id={`decision-${report.id}`}
        label="Decision"
        autoFocus
        value={action}
        error={errors.action}
        hint={
          action === 'user_banned'
            ? 'A ban needs two platform admins to make the same decision.'
            : action === 'content_removed'
              ? 'Applicants are told that the job closed. The hiring team can open it again only after a successful appeal.'
              : undefined
        }
        options={[{ value: '', label: 'Choose a decision' }, ...options]}
        onChange={(e) => {
          setAction(e.target.value);
          setErrors((c) => ({ ...c, action: undefined }));
        }}
        data-testid="decide-action"
      />
      <TextArea
        id={`notes-${report.id}`}
        label="Reason for the decision"
        value={notes}
        error={errors.notes}
        maxLength={2000}
        hint="Anyone you act against can read this. The person who reported it cannot. Do not name the person who reported it."
        onChange={(e) => {
          setNotes(e.target.value);
          setErrors((c) => ({ ...c, notes: undefined }));
        }}
        data-testid="decide-notes"
      />
      <div className="cluster">
        <Button type="submit" variant="primary" loading={busy} data-testid="decide-submit">
          {busy ? 'Saving…' : 'Save decision'}
        </Button>
        <Button onClick={onCancel} disabled={busy}>
          Cancel
        </Button>
      </div>
    </form>
  );
};

const ReportRow: React.FC<{
  report: ModerationReport;
  viewerId?: string;
  isPlatformAdmin: boolean;
  deciding: boolean;
  onDecide: (open: boolean) => void;
  onDone: (message: string) => void;
}> = ({ report, viewerId, isPlatformAdmin, deciding, onDecide, onDone }) => {
  const open = isOpenReport(report);
  const message = report.reportedMessage;
  const conflict =
    report.reporterId === viewerId
      ? 'You reported this'
      : message?.senderUserId === viewerId
        ? 'You sent this message'
        : null;
  const start = useDecision(async () => {
    await apiJson(`/api/v1/moderation/reports/${report.id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status: 'under_review' }),
    });
    return 'Review started.';
  }, onDone);
  // Cancel takes the form away: the button that opened it gets the focus back.
  const decideId = `decide-${report.id}`;
  const cancelled = useRef(false);
  useEffect(() => {
    if (!deciding && cancelled.current) document.getElementById(decideId)?.focus();
    cancelled.current = false;
  }, [deciding, decideId]);

  return (
    <Row
      id={`report-row-${report.id}`}
      data-testid={`report-${report.id}`}
      side={<Status tone={open ? 'open' : 'done'}>{outcomeLabel(report)}</Status>}
    >
      <h3 className="row__title">
        {reasonLabel(report.reason)}, about {targetLabel(report.targetType)}
      </h3>
      <p className="row__meta">
        {sentence(report.severity)} severity. Reported {formatDateTime(report.createdAt)}.
      </p>
      {report.targetType === 'job' ? (
        <p>
          <Link to={`/jobs/${report.targetId}`}>Open the job</Link>
        </p>
      ) : message ? (
        <blockquote className="quoted" data-testid="reported-message">
          <p className="row__meta">
            {message.senderName ?? 'Deleted account'}, {formatDateTime(message.sentAt)}
          </p>
          <p className="prose prewrap">{message.content}</p>
        </blockquote>
      ) : report.targetType === 'message' ? (
        <p className="row__meta" data-testid="reported-message-missing">
          The message cannot be shown: it is gone, or the person who reported it did not receive it.
        </p>
      ) : (
        <p className="row__meta">
          {sentence(targetLabel(report.targetType).replace(/^an? /, ''))} ID {report.targetId}
        </p>
      )}
      {report.details ? (
        <p className="prose prewrap" data-testid="report-details">
          {report.details}
        </p>
      ) : (
        <p className="row__meta">The person who reported it added no details.</p>
      )}
      {report.resolutionNotes && (
        <p className="prose prewrap">Reason for the decision: {report.resolutionNotes}</p>
      )}
      {open &&
        (conflict ? (
          <p className="row__meta" data-testid="report-own">
            {conflict}, so another moderator has to decide it.
          </p>
        ) : deciding ? (
          <DecideReport
            report={report}
            isPlatformAdmin={isPlatformAdmin}
            onDone={onDone}
            onCancel={() => {
              cancelled.current = true;
              onDecide(false);
            }}
          />
        ) : (
          <>
            {start.error && <Notice tone="error">{start.error}</Notice>}
            <div className="row__actions">
              <Button
                id={decideId}
                size="sm"
                onClick={() => onDecide(true)}
                data-testid="report-decide"
              >
                Decide
              </Button>
              {report.status === 'pending' && (
                <Button
                  size="sm"
                  variant="quiet"
                  loading={start.busy}
                  onClick={() => void start.run()}
                  data-testid="report-start"
                >
                  Start review
                </Button>
              )}
            </div>
          </>
        ))}
    </Row>
  );
};

const AppealRow: React.FC<{
  appeal: ModerationAppeal;
  report?: ModerationReport;
  viewerId?: string;
  isPlatformAdmin: boolean;
  onDone: (message: string) => void;
}> = ({ appeal, report, viewerId, isPlatformAdmin, onDone }) => {
  // The server refuses these too (assertMayDecideAppeal); say so before the form is filled in.
  const conflict =
    report?.resolvedBy === viewerId
      ? 'You made this decision'
      : appeal.appellantId === viewerId
        ? 'This is your appeal'
        : report?.reporterId === viewerId
          ? 'You reported this'
          : null;
  const banStands = report?.actionTaken === 'user_banned' && !isPlatformAdmin;
  const [notes, setNotes] = useState('');
  const [decision, setDecision] = useState('');
  const [errors, setErrors] = useState<{ decision?: string; notes?: string }>({});
  useUnsavedChanges(notes.trim() !== '');
  const { busy, error, run } = useDecision(async () => {
    await apiJson(`/api/v1/moderation/appeals/${appeal.id}/review`, {
      method: 'POST',
      body: JSON.stringify({ decision, decisionNotes: notes.trim() }),
    });
    setNotes('');
    return decision === 'upheld'
      ? 'Appeal accepted. The decision is reversed.'
      : 'Appeal turned down. The decision stands.';
  }, onDone);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = {
      decision: decision ? undefined : 'Choose a decision.',
      notes: notes.trim().length < NOTES_MIN ? NOTES_ERROR : undefined,
    };
    setErrors(next);
    if (!next.decision && !next.notes) void run();
  };

  return (
    <Row id={`appeal-row-${appeal.id}`} data-testid={`appeal-${appeal.id}`}>
      <h3 className="row__title">
        {report
          ? `${outcomeLabel(report)}: ${reasonLabel(report.reason).toLowerCase()}, about ${targetLabel(report.targetType)}`
          : 'Appeal'}
      </h3>
      <p className="row__meta">Appealed {formatDateTime(appeal.createdAt)}.</p>
      {report?.resolutionNotes && (
        <p className="prose prewrap">Reason for the decision: {report.resolutionNotes}</p>
      )}
      <p className="prose prewrap">Appeal: {appeal.reason}</p>
      {conflict ? (
        <p className="row__meta" data-testid="appeal-own">
          {conflict}, so another moderator has to decide the appeal.
        </p>
      ) : (
        <form onSubmit={submit} className="stack gap-above" noValidate>
          {error && (
            <Notice tone="error" data-testid="appeal-review-error">
              {error}
            </Notice>
          )}
          <Select
            id={`appeal-decision-${appeal.id}`}
            label="Decision on the appeal"
            value={decision}
            error={errors.decision}
            options={[
              { value: '', label: 'Choose a decision' },
              { value: 'denied', label: 'Turn down, the decision stands' },
              ...(banStands ? [] : [{ value: 'upheld', label: 'Accept, reverse the decision' }]),
            ]}
            hint={
              decision === 'upheld' && report?.targetType === 'job'
                ? 'The job goes back to the hiring team, paused. They decide whether to publish it again.'
                : banStands
                  ? 'Only a platform admin can accept an appeal against a ban.'
                  : undefined
            }
            onChange={(e) => {
              setDecision(e.target.value);
              setErrors((c) => ({ ...c, decision: undefined }));
            }}
            data-testid="appeal-decision"
          />
          <TextArea
            id={`appeal-notes-${appeal.id}`}
            label="Reason"
            rows={2}
            value={notes}
            error={errors.notes}
            maxLength={2000}
            onChange={(e) => {
              setNotes(e.target.value);
              setErrors((c) => ({ ...c, notes: undefined }));
            }}
            data-testid="appeal-notes"
          />
          <Button type="submit" loading={busy} data-testid="appeal-review-submit">
            {busy ? 'Saving…' : 'Save decision'}
          </Button>
        </form>
      )}
    </Row>
  );
};

/** Reports waiting for a decision, and appeals against decisions (F-24, F-17). */
export const ModerationPage: React.FC = () => {
  usePageMeta('Moderation', 'Decide reports and appeals.');
  // The server checks the role on every route; this only keeps the page from asking.
  const session = useSession();
  const roles = session.user?.roles ?? [];
  const isPlatformAdmin = roles.includes('platform_admin');
  const allowed =
    session.status === 'ready' &&
    !session.isRestricted &&
    (isPlatformAdmin || roles.includes('moderator'));

  const [reports, setReports] = useState<ModerationReport[] | null>(null);
  const [appeals, setAppeals] = useState<ModerationAppeal[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [show, setShow] = useState<'open' | 'decided'>('open');
  // Reports with an open form. A form that is being written stays when something
  // else on the page is decided.
  const [deciding, setDeciding] = useState<ReadonlySet<string>>(new Set());
  const setOpen = (id: string, open: boolean) =>
    setDeciding((current) => {
      const next = new Set(current);
      if (open) next.add(id);
      else next.delete(id);
      return next;
    });
  const [notice, setNotice] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const [r, a] = await Promise.all([
        apiJson<{ reports: ModerationReport[] }>('/api/v1/moderation/reports'),
        apiJson<{ appeals: ModerationAppeal[] }>('/api/v1/moderation/appeals'),
      ]);
      setReports(r.reports);
      setAppeals(a.appeals);
      setError(null);
    } catch (err) {
      setError(errorMessage(err));
    }
  }, []);
  useEffect(() => {
    if (allowed) void load();
  }, [allowed, load]);

  // The form that had focus is gone: go to the message about what happened. Somebody
  // who already writes in another form stays there; the message is read out anyway.
  const noticeRef = useRef<HTMLDivElement>(null);
  const done = (message: string, rowId: string) => {
    setNotice(message);
    void load();
    const active = document.activeElement;
    const free = !active || active === document.body;
    if (free || document.getElementById(rowId)?.contains(active)) noticeRef.current?.focus();
  };

  if (session.status === 'loading') return <Loading label="Loading…" />;
  if (session.status === 'error') {
    return (
      <Page title="Moderation" width="narrow">
        <SessionErrorNotice />
      </Page>
    );
  }
  if (!allowed) {
    return (
      <div data-testid="moderation-forbidden">
        <Page title="Moderation" width="narrow">
          <Notice tone="error">Only moderators and platform administrators can open this.</Notice>
        </Page>
      </div>
    );
  }

  const shown = queueOrder(reports ?? []).filter((r) => isOpenReport(r) === (show === 'open'));
  const waiting = appeals.filter((a) => a.status === 'pending' || a.status === 'under_review');

  return (
    <Page title="Moderation" lead="Reports from people on TalentSphere, and appeals.">
      <div role="status" ref={noticeRef} tabIndex={-1}>
        {notice && (
          <Notice tone="success" className="gap-below" data-testid="moderation-notice">
            {notice}
          </Notice>
        )}
      </div>
      {error && (
        <LoadError message={error} onRetry={() => void load()} data-testid="moderation-error" />
      )}
      {!reports ? (
        !error && <Loading label="Loading reports…" rows={3} />
      ) : (
        <>
          <Section title="Reports" first>
            <div className="stack">
              <div className="inline-form">
                <Select
                  id="moderation-show"
                  label="Show"
                  value={show}
                  options={[
                    { value: 'open', label: 'Waiting for a decision' },
                    { value: 'decided', label: 'Decided' },
                  ]}
                  onChange={(e) => {
                    if (deciding.size > 0 && !mayLeavePage()) return;
                    setShow(e.target.value as 'open' | 'decided');
                    setDeciding(new Set());
                  }}
                  data-testid="moderation-show"
                />
              </div>
              {shown.length === 0 ? (
                <Empty
                  as="h3"
                  title={show === 'open' ? 'Nothing is waiting' : 'Nothing decided yet'}
                >
                  {show === 'open'
                    ? 'New reports appear here.'
                    : 'Reports move here once someone decides them.'}
                </Empty>
              ) : (
                <LongList name={`reports-${show}`} items={shown} className="rows">
                  {(r) => (
                    <ReportRow
                      key={r.id}
                      report={r}
                      viewerId={session.user?.id}
                      isPlatformAdmin={isPlatformAdmin}
                      deciding={deciding.has(r.id)}
                      onDecide={(open) => {
                        setOpen(r.id, open);
                        setNotice(null);
                      }}
                      onDone={(message) => {
                        setOpen(r.id, false);
                        done(message, `report-row-${r.id}`);
                      }}
                    />
                  )}
                </LongList>
              )}
            </div>
          </Section>
          <Section title="Appeals">
            {waiting.length === 0 ? (
              <p data-testid="appeals-empty">No appeals are waiting.</p>
            ) : (
              <ul className="rows">
                {waiting.map((a) => (
                  <AppealRow
                    key={a.id}
                    appeal={a}
                    report={reports.find((r) => r.id === a.reportId)}
                    viewerId={session.user?.id}
                    isPlatformAdmin={isPlatformAdmin}
                    onDone={(message) => done(message, `appeal-row-${a.id}`)}
                  />
                ))}
              </ul>
            )}
          </Section>
        </>
      )}
    </Page>
  );
};
