import React, { useCallback, useEffect, useRef, useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { ApiError, apiJson, errorMessage } from '../lib/api.js';
import { createStableKeyer } from '../lib/idempotency.js';
import { formatDate } from '../lib/format.js';
import { useSession } from '../lib/SessionContext.js';
import { SessionErrorNotice } from '../components/SessionErrorNotice.js';
import {
  Button,
  ButtonLink,
  Check,
  Claim,
  Empty,
  Input,
  LoadError,
  Loading,
  Modal,
  Notice,
  Page,
  Select,
  TIER_LABEL,
  proofLevelFor,
} from '../components/ui/index.js';

// Mirrors the owner view of VerifiedWorkHistory (GET /candidates/:id/work-history):
// every value on this page comes from the API, never from client state.
interface ReferenceSummary {
  id: string;
  refereeName: string;
  relationship: string;
  status: 'requested' | 'submitted' | 'declined' | 'flagged';
  requestedAt: string;
  submittedAt?: string;
}

interface WorkHistoryEntry {
  id: string;
  companyName: string;
  title: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  corporateEmail?: string;
  emailVerifiedAt?: string;
  emailVerificationPending?: { email: string; expiresAt: string };
  verificationStatus: string;
  verificationScore: number;
  badgeTier: 'none' | 'bronze' | 'silver' | 'gold';
  references?: ReferenceSummary[];
  /** Set when the role came from an import (TS-08). */
  importedFrom?: string;
}

const IMPORT_SOURCE_LABEL: Record<string, string> = {
  json_resume: 'a JSON Resume file',
  csv_positions: 'a CSV file',
};

// Instant feedback only — the server enforces the real policy.
const DISPOSABLE_DOMAINS = [
  'mailinator.com',
  'tempmail.com',
  'guerrillamail.com',
  '10minutemail.com',
  'throwaway.com',
];

const RELATIONSHIP_OPTIONS = [
  { value: 'manager', label: 'Manager' },
  { value: 'peer', label: 'Peer / colleague' },
  { value: 'mentor', label: 'Mentor' },
  { value: 'direct_report', label: 'Someone who reported to me' },
  { value: 'client', label: 'Client' },
];

// The API refuses a new code within a minute of the last one (C-06,
// EMAIL_CODE_REISSUE_COOLDOWN_MS); the button waits it out instead of failing.
const NEW_CODE_COOLDOWN_MS = 60_000;

/** Per-record email verification: start a challenge, then confirm the code. */
const EmailVerification: React.FC<{ item: WorkHistoryEntry; onChanged: () => Promise<void> }> = ({
  item,
  onChanged,
}) => {
  const [email, setEmail] = useState(
    item.emailVerificationPending?.email ?? item.corporateEmail ?? ''
  );
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [newCodeLocked, setNewCodeLocked] = useState(false);
  // The address form starts closed: one open form per role card stacked
  // into a wall of inputs on a page with several roles (GAP-239).
  const [formOpen, setFormOpen] = useState(false);
  const [returnFocus, setReturnFocus] = useState(false);
  const pending = item.emailVerificationPending;
  const openButtonId = `verify-email-open-${item.id}`;

  useEffect(() => {
    if (!newCodeLocked) return;
    const timer = window.setTimeout(() => setNewCodeLocked(false), NEW_CODE_COOLDOWN_MS);
    return () => window.clearTimeout(timer);
  }, [newCodeLocked]);

  // After Cancel, focus goes back to the button that opened the form, not to
  // the top of the page.
  useEffect(() => {
    if (!returnFocus || formOpen) return;
    document.getElementById(openButtonId)?.focus();
    setReturnFocus(false);
  }, [returnFocus, formOpen, openButtonId]);

  if (item.emailVerifiedAt) {
    return (
      <>
        <p>
          <strong>Email verified</strong>
        </p>
        <p className="row__meta">{item.corporateEmail}</p>
      </>
    );
  }

  const send = async (address: string) => {
    if (busy) return;
    setError(null);
    setBusy(true);
    try {
      await apiJson(`/api/v1/candidates/work-history/${item.id}/verify-email`, {
        method: 'POST',
        body: JSON.stringify({ corporateEmail: address }),
      });
      setNewCodeLocked(true);
      await onChanged();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const confirm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy || !pending) return;
    setError(null);
    setBusy(true);
    try {
      await apiJson(`/api/v1/candidates/work-history/${item.id}/verify-email`, {
        method: 'POST',
        body: JSON.stringify({ corporateEmail: pending.email, verificationCode: code.trim() }),
      });
      setCode('');
      await onChanged();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="stack--sm">
      {error && <Notice tone="error">{error}</Notice>}
      {pending ? (
        <form onSubmit={confirm} data-testid={`verify-code-form-${item.id}`}>
          <p className="gap-below">
            We sent a 6-digit code to <strong>{pending.email}</strong>. It expires{' '}
            {new Date(pending.expiresAt).toLocaleTimeString([], {
              hour: 'numeric',
              minute: '2-digit',
            })}
            .
          </p>
          <Input
            id={`verify-code-${item.id}`}
            label="Verification code"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            required
            value={code}
            onChange={(e) => setCode(e.target.value)}
            data-testid={`verify-code-input-${item.id}`}
          />
          <div className="cluster">
            <Button
              type="submit"
              size="sm"
              variant="primary"
              loading={busy}
              data-testid={`verify-code-submit-${item.id}`}
            >
              Confirm email
            </Button>
            <Button
              size="sm"
              disabled={busy || newCodeLocked}
              onClick={() => void send(pending.email)}
              data-testid={`verify-code-new-${item.id}`}
            >
              Send a new code
            </Button>
          </div>
          {newCodeLocked && (
            <p className="row__meta gap-above" data-testid={`verify-code-new-wait-${item.id}`}>
              You can ask for a new code in a minute.
            </p>
          )}
        </form>
      ) : formOpen ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void send(email.trim());
          }}
          data-testid={`verify-email-form-${item.id}`}
        >
          <Input
            id={`verify-email-${item.id}`}
            label="Work email"
            hint={`An address at ${item.companyName}. We will send it a code.`}
            type="email"
            required
            autoFocus
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            data-testid={`verify-email-input-${item.id}`}
          />
          <div className="cluster">
            <Button
              type="submit"
              size="sm"
              variant="primary"
              loading={busy}
              data-testid={`verify-email-send-${item.id}`}
            >
              Send code
            </Button>
            <Button
              size="sm"
              disabled={busy}
              onClick={() => {
                setError(null);
                setFormOpen(false);
                setReturnFocus(true);
              }}
              data-testid={`verify-email-cancel-${item.id}`}
            >
              Cancel
            </Button>
          </div>
        </form>
      ) : (
        <>
          <p>Not confirmed yet. Use an address at this employer.</p>
          <Button
            id={openButtonId}
            size="sm"
            onClick={() => setFormOpen(true)}
            aria-label={`Verify work email — ${item.companyName}`}
            data-testid={openButtonId}
          >
            Verify work email
          </Button>
        </>
      )}
    </div>
  );
};

const REFERENCE_STATUS: Record<ReferenceSummary['status'], string> = {
  requested: 'Waiting for response',
  submitted: 'Received',
  declined: 'Declined',
  flagged: 'Under review',
};

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** Everything that goes with a role when it is removed, in plain words. */
function removalConsequences(item: WorkHistoryEntry): string[] {
  const refs = item.references ?? [];
  const received = refs.filter((r) => r.status === 'submitted');
  const waiting = refs.filter((r) => r.status === 'requested');
  const lines: string[] = [];
  if (received.length > 0) {
    lines.push(
      `${plural(received.length, 'reference', 'references')} you received (${received
        .map((r) => r.refereeName)
        .join(', ')}). They cannot be restored; the referee would have to respond again.`
    );
  }
  if (waiting.length > 0) {
    lines.push(
      `${plural(waiting.length, 'reference request', 'reference requests')} still waiting. The ${
        waiting.length === 1 ? 'link' : 'links'
      } we sent will stop working.`
    );
  }
  if (item.emailVerifiedAt) lines.push('Your confirmed work email for this role.');
  else if (item.emailVerificationPending) {
    lines.push('The verification code we sent to your work email will stop working.');
  }
  return lines;
}

export const EvidencePage: React.FC = () => {
  usePageMeta(
    'Work History',
    'Add your work history, confirm your work email, and ask managers or colleagues to vouch for you.'
  );
  const session = useSession();
  const userId = session.user?.id;

  const [entries, setEntries] = useState<WorkHistoryEntry[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);
  // The list failed to load: shown with the shared retry, never as an empty list.
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isRefModalOpen, setIsRefModalOpen] = useState(false);
  const [selectedEntryId, setSelectedEntryId] = useState<string | null>(null);
  // One pending flag per form: a shared flag let one form's submission hide
  // (or wipe) the other form's state.
  const [addSubmitting, setAddSubmitting] = useState(false);
  const [refSubmitting, setRefSubmitting] = useState(false);
  // Stable clientRequestId per form — unchanged across retries of an
  // unedited payload so the server can deduplicate replays.
  const addKeyer = useRef(createStableKeyer());
  const refKeyer = useRef(createStableKeyer());

  const [company, setCompany] = useState('');
  const [title, setTitle] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [isCurrent, setIsCurrent] = useState(false);
  const [email, setEmail] = useState('');
  const [addError, setAddError] = useState<string | null>(null);

  const [refName, setRefName] = useState('');
  const [refEmail, setRefEmail] = useState('');
  const [refRole, setRefRole] = useState('manager');
  const [refError, setRefError] = useState<string | null>(null);
  const [refSuccess, setRefSuccess] = useState<string | null>(null);

  const [removeTarget, setRemoveTarget] = useState<WorkHistoryEntry | null>(null);
  const [removeBusy, setRemoveBusy] = useState(false);
  const [removeError, setRemoveError] = useState<string | null>(null);
  const [removed, setRemoved] = useState<string | null>(null);
  // The removed role's card (and the button that opened the dialog) is gone,
  // so focus goes to the confirmation instead of falling to the page body.
  const removedRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (removed) removedRef.current?.focus();
  }, [removed]);

  const loadEntries = useCallback(async () => {
    if (!userId) return;
    try {
      const data = await apiJson<{ workHistories: WorkHistoryEntry[] }>(
        `/api/v1/candidates/${userId}/work-history`
      );
      setEntries(data.workHistories ?? []);
      setNotice(null);
      setLoadError(null);
    } catch (err) {
      // Never render an empty state for data we failed to fetch — say so, with
      // the server's reason (GAP-063), and let the person try again in place.
      setLoadError(`Could not load your work history. ${errorMessage(err)}`);
    } finally {
      setLoadingList(false);
    }
  }, [userId]);

  useEffect(() => {
    void loadEntries();
  }, [loadEntries]);

  const resetAddForm = () => {
    setCompany('');
    setTitle('');
    setStartDate('');
    setEndDate('');
    setIsCurrent(false);
    setEmail('');
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddError(null);

    if (!company.trim() || !title.trim() || !startDate) {
      setAddError('Please fill in the company, job title and start date.');
      return;
    }
    if (!isCurrent && endDate && new Date(endDate) < new Date(startDate)) {
      setAddError('End date cannot be before the start date.');
      return;
    }
    const domain = email.includes('@') ? email.split('@')[1].toLowerCase() : '';
    if (domain && DISPOSABLE_DOMAINS.includes(domain)) {
      setAddError('Disposable and temporary email addresses cannot verify employment.');
      return;
    }
    // Re-entry guard in the handler itself — don't rely solely on the
    // disabled attribute for duplicate-request protection.
    if (addSubmitting) return;

    const payload = {
      companyName: company.trim(),
      title: title.trim(),
      startDate,
      isCurrent,
      ...(isCurrent || !endDate ? {} : { endDate }),
    };

    setAddSubmitting(true);
    try {
      const created = await apiJson<{ workHistory: WorkHistoryEntry }>(
        '/api/v1/candidates/work-history',
        {
          method: 'POST',
          body: JSON.stringify({ ...payload, clientRequestId: addKeyer.current(payload) }),
        }
      );

      // A work email starts a verification: a code goes to that mailbox and
      // the record shows "verify" until the code is entered.
      let verifyNotice: string | null = null;
      if (email.trim()) {
        try {
          await apiJson(`/api/v1/candidates/work-history/${created.workHistory.id}/verify-email`, {
            method: 'POST',
            body: JSON.stringify({ corporateEmail: email.trim() }),
          });
        } catch (err) {
          verifyNotice = `Saved, but we could not start email verification: ${errorMessage(err)}`;
        }
      }

      setIsAddModalOpen(false);
      resetAddForm();
      await loadEntries();
      // Set after the refetch, never before: loadEntries clears stale notices
      // on success and would otherwise wipe this message unseen.
      if (verifyNotice) setNotice(verifyNotice);
    } catch (err) {
      setAddError(errorMessage(err));
    } finally {
      setAddSubmitting(false);
    }
  };

  const handleReferenceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRefError(null);
    setRefSuccess(null);

    if (!refName.trim() || !refEmail.trim()) {
      setRefError("Please provide the person's name and email address.");
      return;
    }
    const domain = refEmail.split('@')[1]?.toLowerCase();
    if (domain && DISPOSABLE_DOMAINS.includes(domain)) {
      setRefError('Disposable email addresses are not accepted for references.');
      return;
    }
    if (!selectedEntryId) {
      setRefError('No employment record selected.');
      return;
    }
    if (refSubmitting) return;

    const payload = {
      workHistoryId: selectedEntryId,
      refereeName: refName.trim(),
      refereeEmail: refEmail.trim(),
      relationship: refRole,
    };

    setRefSubmitting(true);
    try {
      const created = await apiJson<{ reference: { status: ReferenceSummary['status'] } }>(
        `/api/v1/candidates/work-history/${selectedEntryId}/references/request`,
        {
          method: 'POST',
          body: JSON.stringify({
            refereeName: payload.refereeName,
            refereeEmail: payload.refereeEmail,
            relationship: payload.relationship,
            clientRequestId: refKeyer.current(payload),
          }),
        }
      );
      // Server-confirmed state only — the score changes when the referee
      // actually responds, not when we ask.
      const status = REFERENCE_STATUS[created.reference?.status] ?? created.reference?.status;
      setRefSuccess(
        `Request sent to ${payload.refereeEmail} (status: ${status}). They will get a private link to respond.`
      );
      await loadEntries();
      setTimeout(() => {
        setIsRefModalOpen(false);
        setRefSuccess(null);
        setRefName('');
        setRefEmail('');
      }, 1500);
    } catch (err) {
      setRefError(errorMessage(err));
    } finally {
      setRefSubmitting(false);
    }
  };

  const openRemove = (item: WorkHistoryEntry) => {
    setRemoveError(null);
    setRemoved(null);
    setRemoveTarget(item);
  };

  const handleRemove = async () => {
    if (!removeTarget || removeBusy) return;
    const target = removeTarget;
    setRemoveBusy(true);
    setRemoveError(null);
    try {
      await apiJson(`/api/v1/candidates/work-history/${target.id}`, { method: 'DELETE' });
      setRemoveTarget(null);
      await loadEntries();
      setRemoved(`Removed ${target.title} at ${target.companyName} from your work history.`);
    } catch (err) {
      if (err instanceof ApiError && err.status === 404) {
        // Removed already (another tab, a retry): the outcome the person wanted.
        setRemoveTarget(null);
        await loadEntries();
        setRemoved(`${target.title} at ${target.companyName} was already removed.`);
      } else {
        setRemoveError(errorMessage(err));
      }
    } finally {
      setRemoveBusy(false);
    }
  };

  const closeRemove = () => setRemoveTarget(null);
  const consequences = removeTarget ? removalConsequences(removeTarget) : [];

  return (
    <Page
      title="Work history"
      lead="Each role starts as a claim. Confirm a work email at that employer, then ask a manager or colleague to vouch for you. Recruiters see how a role was verified, never your email address."
      actions={
        <>
          <Button
            variant="primary"
            data-testid="add-work-history-btn"
            onClick={() => {
              setRemoved(null);
              setIsAddModalOpen(true);
            }}
          >
            Add a role
          </Button>
          <ButtonLink to="/import" data-testid="import-link">
            Import from a file
          </ButtonLink>
        </>
      }
    >
      <div className="stack">
        {loadError && (
          <LoadError
            message={loadError}
            data-testid="evidence-load-error"
            onRetry={() => void loadEntries()}
          />
        )}
        {notice && (
          <Notice tone="error" data-testid="evidence-notice">
            {notice}
          </Notice>
        )}
        {removed && (
          <div ref={removedRef} tabIndex={-1}>
            <Notice tone="success" data-testid="work-history-removed">
              {removed}
            </Notice>
          </div>
        )}

        {session.status === 'error' ? (
          // The list waits for the signed-in user; without a confirmed session
          // it would wait forever, so say so and offer a retry (audit FE-03).
          <SessionErrorNotice />
        ) : loadingList ? (
          <Loading label="Loading your work history…" data-testid="evidence-loading" />
        ) : entries.length === 0 && !notice && !loadError ? (
          <Empty title="No roles yet" data-testid="evidence-empty">
            Add your current or most recent job. You can confirm it with your work email straight
            away.
          </Empty>
        ) : (
          entries.length > 0 && (
            <ul data-testid="work-history-list">
              {entries.map((item) => (
                <Claim
                  as="li"
                  key={item.id}
                  className="claim--role"
                  data-testid={`work-history-${item.id}`}
                  level={proofLevelFor(item.badgeTier)}
                  proofTitle={TIER_LABEL[item.badgeTier]}
                  proof={
                    <>
                      <div className="proofline">
                        <h3>Work email</h3>
                        <div>
                          <EmailVerification item={item} onChanged={loadEntries} />
                        </div>
                      </div>
                      <div className="proofline">
                        <h3>References</h3>
                        <div className="stack--sm">
                          {(item.references ?? []).length > 0 && (
                            <ul className="stack--sm">
                              {(item.references ?? []).map((ref) => (
                                <li
                                  key={ref.id}
                                  className="spread"
                                  data-testid={`reference-${ref.id}`}
                                >
                                  <span>
                                    {ref.refereeName}{' '}
                                    <span className="muted">
                                      ({ref.relationship.replace('_', ' ')})
                                    </span>
                                  </span>
                                  <strong>{REFERENCE_STATUS[ref.status]}</strong>
                                </li>
                              ))}
                            </ul>
                          )}
                          <Button
                            size="sm"
                            data-testid={`request-ref-${item.id}`}
                            aria-label={`Request a reference — ${item.companyName}`}
                            onClick={() => {
                              setRemoved(null);
                              setSelectedEntryId(item.id);
                              setIsRefModalOpen(true);
                            }}
                          >
                            Request a reference
                          </Button>
                        </div>
                      </div>
                    </>
                  }
                >
                  <h2>{item.title}</h2>
                  <p className="claim__org">{item.companyName}</p>
                  <p className="row__meta">
                    {formatDate(item.startDate)} to{' '}
                    {item.isCurrent ? 'now' : formatDate(item.endDate)}
                  </p>
                  {item.importedFrom && (
                    <p className="row__meta" data-testid="work-history-imported">
                      Imported from {IMPORT_SOURCE_LABEL[item.importedFrom] ?? 'a file'}, not yet
                      verified
                    </p>
                  )}
                  <div className="score">
                    <span>
                      Verification score <strong>{item.verificationScore}</strong> of 100
                    </span>
                    <div
                      role="progressbar"
                      aria-valuenow={item.verificationScore}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`Verification score for ${item.companyName}`}
                      className="score__bar"
                    >
                      <span style={{ width: `${item.verificationScore}%` }} />
                    </div>
                  </div>
                  <Button
                    variant="quiet"
                    size="sm"
                    className="btn--flush"
                    data-testid={`remove-role-${item.id}`}
                    aria-label={`Remove role — ${item.title} at ${item.companyName}`}
                    onClick={() => openRemove(item)}
                  >
                    Remove role
                  </Button>
                </Claim>
              ))}
            </ul>
          )
        )}
        {entries.length > 0 && (
          <details className="more">
            <summary>How the score is worked out</summary>
            <p className="prose">
              A confirmed work email adds 40 points. A manager&apos;s reference adds 30, or 20 from
              a peer. A second reference adds 15, and strong ratings add 10.
            </p>
          </details>
        )}
      </div>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        busy={addSubmitting}
        title="Add a role"
      >
        <form onSubmit={handleAddSubmit} data-testid="add-employment-form" noValidate>
          {addError && (
            <Notice tone="error" className="gap-below" data-testid="add-error">
              {addError}
            </Notice>
          )}
          <Input
            id="company-name"
            label="Company"
            required
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            data-testid="input-company"
          />
          <Input
            id="job-title"
            label="Job title"
            required
            autoComplete="organization-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            data-testid="input-title"
          />
          <div className="fields fields--2">
            <Input
              id="start-date"
              type="date"
              label="Start date"
              required
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              data-testid="input-start-date"
            />
            <Input
              id="end-date"
              type="date"
              label="End date"
              disabled={isCurrent}
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              data-testid="input-end-date"
            />
          </div>
          <div className="field">
            <Check
              checked={isCurrent}
              onChange={(e) => setIsCurrent(e.target.checked)}
              data-testid="input-is-current"
              label="I currently work here"
            />
          </div>
          <Input
            id="corporate-email"
            type="email"
            label="Work email"
            optional
            hint="We send a one-time code to confirm you can receive mail there. Personal webmail is not accepted."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            data-testid="input-corporate-email"
          />
          <div className="cluster">
            <Button
              type="submit"
              variant="primary"
              data-testid="submit-employment-btn"
              loading={addSubmitting}
            >
              {addSubmitting ? 'Saving…' : 'Save role'}
            </Button>
            <Button disabled={addSubmitting} onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={isRefModalOpen}
        onClose={() => setIsRefModalOpen(false)}
        busy={refSubmitting}
        title="Request a reference"
        description="They receive a private link to confirm your role and dates and rate your work. You never see their answers before they are submitted."
      >
        <form onSubmit={handleReferenceSubmit} data-testid="request-reference-form" noValidate>
          {refError && (
            <Notice tone="error" className="gap-below" data-testid="ref-error">
              {refError}
            </Notice>
          )}
          {refSuccess && (
            <Notice tone="success" className="gap-below" data-testid="ref-success">
              {refSuccess}
            </Notice>
          )}
          <Input
            id="ref-name"
            label="Their full name"
            required
            value={refName}
            onChange={(e) => setRefName(e.target.value)}
            data-testid="input-ref-name"
          />
          <Input
            id="ref-email"
            type="email"
            label="Their email"
            required
            value={refEmail}
            onChange={(e) => setRefEmail(e.target.value)}
            data-testid="input-ref-email"
          />
          <Select
            id="ref-role"
            label="How do you know them?"
            value={refRole}
            onChange={(e) => setRefRole(e.target.value)}
            data-testid="select-ref-role"
            options={RELATIONSHIP_OPTIONS}
          />
          <div className="cluster">
            <Button
              type="submit"
              variant="primary"
              data-testid="submit-reference-btn"
              loading={refSubmitting}
            >
              {refSubmitting ? 'Sending…' : 'Send request'}
            </Button>
            <Button disabled={refSubmitting} onClick={() => setIsRefModalOpen(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={removeTarget !== null}
        onClose={closeRemove}
        busy={removeBusy}
        title="Remove this role?"
        description={
          removeTarget
            ? `${removeTarget.title} at ${removeTarget.companyName} will be removed from your work history. This cannot be undone.`
            : undefined
        }
      >
        <div className="stack">
          {removeError && (
            <Notice tone="error" data-testid="remove-role-error">
              {removeError}
            </Notice>
          )}
          {removeTarget && (
            <div className="stack--sm" data-testid="remove-role-consequences">
              {consequences.length > 0 && (
                <>
                  <p>This also removes:</p>
                  <ul className="bullets">
                    {consequences.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </>
              )}
              <p>Recruiters will no longer see this role.</p>
            </div>
          )}
          <div className="cluster">
            <Button
              variant="danger"
              data-testid="remove-role-confirm"
              loading={removeBusy}
              onClick={() => void handleRemove()}
            >
              {removeBusy ? 'Removing…' : 'Remove role'}
            </Button>
            <Button disabled={removeBusy} onClick={closeRemove}>
              Keep it
            </Button>
          </div>
        </div>
      </Modal>
    </Page>
  );
};
