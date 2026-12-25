import React, { useCallback, useEffect, useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { useUnsavedChanges } from '../hooks/useUnsavedChanges.js';
import { apiJson, errorMessage } from '../lib/api.js';
import { formatDate, sentence } from '../lib/format.js';
import {
  isOpenReport,
  outcomeLabel,
  reasonLabel,
  targetLabel,
  type ModerationReport,
} from '../lib/moderation.js';
import { useSession } from '../lib/SessionContext.js';
import {
  Button,
  Empty,
  LoadError,
  Loading,
  Notice,
  Page,
  Row,
  Section,
  Status,
  TextArea,
} from '../components/ui/index.js';

interface MyReports {
  reports: ModerationReport[];
  aboutMe: ModerationReport[];
}

const APPEAL_MIN = 10;

/** One decision about this account or its content, with the right to appeal it. */
const Decision: React.FC<{ report: ModerationReport }> = ({ report }) => {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [fieldError, setFieldError] = useState<string>();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const until = report.appealEligibleUntil;
  const canAppeal = Boolean(until && new Date(until).getTime() > Date.now());
  useUnsavedChanges(open && !sent && reason.trim() !== '');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (reason.trim().length < APPEAL_MIN) {
      setFieldError(`Write at least ${APPEAL_MIN} characters.`);
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await apiJson(`/api/v1/moderation/reports/${report.id}/appeal`, {
        method: 'POST',
        body: JSON.stringify({ reason: reason.trim() }),
      });
      setSent(true);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Row data-testid="decision-row">
      <h3 className="row__title">{outcomeLabel(report)}</h3>
      <p className="row__meta">
        About {targetLabel(report.targetType)}. Reason: {reasonLabel(report.reason)}. Decided{' '}
        {formatDate(report.resolvedAt)}.
      </p>
      {report.resolutionNotes && <p className="prose prewrap">{report.resolutionNotes}</p>}
      {sent ? (
        <Notice tone="success" takeFocus className="gap-above" data-testid="appeal-sent">
          Appeal sent. If it is accepted, this decision disappears from this page.
          {report.actionTaken === 'content_removed' &&
            ' The job then comes back paused, and you can publish it again.'}
        </Notice>
      ) : !canAppeal ? (
        <p className="row__meta">The time to appeal has passed.</p>
      ) : !open ? (
        <div className="row__actions">
          <Button size="sm" onClick={() => setOpen(true)} data-testid="appeal-open">
            Appeal this decision
          </Button>
          <span className="row__meta">You can appeal until {formatDate(until)}.</span>
        </div>
      ) : (
        <form onSubmit={submit} className="stack gap-above" noValidate>
          {error && (
            <Notice tone="error" data-testid="appeal-error">
              {error}
            </Notice>
          )}
          <TextArea
            id={`appeal-${report.id}`}
            label="Why should this decision change?"
            autoFocus
            value={reason}
            error={fieldError}
            maxLength={2000}
            onChange={(e) => {
              setReason(e.target.value);
              setFieldError(undefined);
            }}
            data-testid="appeal-reason"
          />
          <Button type="submit" variant="primary" loading={busy} data-testid="appeal-submit">
            {busy ? 'Sending…' : 'Send appeal'}
          </Button>
        </form>
      )}
    </Row>
  );
};

/**
 * What this person reported, and what was decided about them (F-24). A
 * suspended account reaches it too: the right to appeal is theirs above all.
 */
export const ReportsPage: React.FC = () => {
  usePageMeta('Reports and decisions', 'Follow your reports and appeal a moderation decision.');
  const { isRestricted } = useSession();
  const [data, setData] = useState<MyReports | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setData(await apiJson<MyReports>('/api/v1/moderation/reports/my'));
      setError(null);
    } catch (err) {
      setError(errorMessage(err));
    }
  }, []);
  useEffect(() => {
    void load();
  }, [load]);

  return (
    <Page
      title="Reports and decisions"
      lead="What you reported, and what moderators decided about your account or content."
    >
      {error ? (
        <LoadError message={error} onRetry={() => void load()} data-testid="reports-error" />
      ) : !data ? (
        <Loading label="Loading your reports…" rows={2} />
      ) : (
        <>
          <Section title="Decisions about you" first>
            {data.aboutMe.length === 0 ? (
              <p data-testid="decisions-empty">
                {isRestricted
                  ? 'There is no decision about your account to appeal here.'
                  : 'No decisions about your account or content.'}
              </p>
            ) : (
              <ul className="rows">
                {data.aboutMe.map((r) => (
                  <Decision key={r.id} report={r} />
                ))}
              </ul>
            )}
          </Section>
          <Section title="Your reports">
            {data.reports.length === 0 ? (
              <Empty as="h3" title="You have not reported anything">
                Use “Report” on a job or in a conversation when something is wrong.
              </Empty>
            ) : (
              <ul className="rows">
                {[...data.reports]
                  .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
                  .map((r) => (
                    <Row
                      key={r.id}
                      data-testid="my-report-row"
                      side={
                        <Status tone={isOpenReport(r) ? 'open' : 'done'}>{outcomeLabel(r)}</Status>
                      }
                    >
                      <h3 className="row__title">{reasonLabel(r.reason)}</h3>
                      <p className="row__meta">
                        {sentence(targetLabel(r.targetType))}, reported {formatDate(r.createdAt)}.
                      </p>
                    </Row>
                  ))}
              </ul>
            )}
          </Section>
        </>
      )}
    </Page>
  );
};
