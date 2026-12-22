import React, { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiJson, errorMessage } from '../lib/api.js';
import {
  REASON_OPTIONS,
  REPORT_NOTE_MAX,
  reportDetails,
  type ReportTarget,
} from '../lib/moderation.js';
import { Button, Modal, Notice, Select, TextArea } from './ui/index.js';

export interface ReportButtonProps {
  targetType: ReportTarget;
  targetId: string;
  /** What is being reported, e.g. "this job". */
  what: string;
  children: React.ReactNode;
  /** The reported message, sent along because a moderator cannot open the conversation. */
  copied?: { from: string; text: string };
  'aria-label'?: string;
  'data-testid'?: string;
}

/** Opens a short form that sends a report to the moderators (F-24). */
export const ReportButton: React.FC<ReportButtonProps> = ({
  targetType,
  targetId,
  what,
  children,
  copied,
  ...button
}) => {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [note, setNote] = useState('');
  const [reasonError, setReasonError] = useState<string>();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  const show = () => {
    setReason('');
    setNote('');
    setReasonError(undefined);
    setError(null);
    setSent(false);
    setOpen(true);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (!reason) {
      setReasonError('Choose a reason.');
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await apiJson('/api/v1/moderation/reports', {
        method: 'POST',
        body: JSON.stringify({
          targetType,
          targetId,
          reason,
          details: reportDetails(note, copied),
        }),
      });
      setSent(true);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <Button variant="quiet" size="sm" onClick={show} {...button}>
        {children}
      </Button>
      <Modal isOpen={open} onClose={() => setOpen(false)} busy={busy} title={`Report ${what}`}>
        {sent ? (
          <div className="stack">
            <Notice tone="success" data-testid="report-sent">
              Report sent. A moderator will look at it.
            </Notice>
            <p>
              You can follow it in <Link to="/reports">Reports and decisions</Link>.
            </p>
            <Button onClick={() => setOpen(false)}>Close</Button>
          </div>
        ) : (
          <form onSubmit={submit} className="stack" data-testid="report-form" noValidate>
            {error && (
              <Notice tone="error" data-testid="report-error">
                {error}
              </Notice>
            )}
            <Select
              id={`${id}-reason`}
              label="What is wrong?"
              value={reason}
              error={reasonError}
              options={[{ value: '', label: 'Choose a reason' }, ...REASON_OPTIONS]}
              onChange={(e) => {
                setReason(e.target.value);
                setReasonError(undefined);
              }}
              data-testid="report-reason"
            />
            <TextArea
              id={`${id}-note`}
              label="Anything the moderator should know"
              optional
              value={note}
              maxLength={REPORT_NOTE_MAX}
              onChange={(e) => setNote(e.target.value)}
              data-testid="report-note"
            />
            <p className="small muted">
              {copied
                ? 'A copy of this message goes with your report. The sender is not told who reported it.'
                : 'The hiring team is not told who reported it.'}
            </p>
            <div className="cluster">
              <Button type="submit" variant="primary" loading={busy} data-testid="report-submit">
                {busy ? 'Sending…' : 'Send report'}
              </Button>
              <Button onClick={() => setOpen(false)} disabled={busy}>
                Cancel
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </>
  );
};
