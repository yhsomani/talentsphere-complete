// Registry: F-94.
import React, { useEffect, useMemo, useState } from 'react';
import { useUnsavedChanges } from '../hooks/useUnsavedChanges.js';
import { useParams } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { apiErrorFromResponse, requestFailureMessage } from '../lib/api.js';
import { formatDate } from '../lib/format.js';
import { Button, ConfirmDialog, Loading, Notice, Page, TextArea } from '../components/ui/index.js';

interface ReferenceRequest {
  id: string;
  status: string;
  relationship: string;
  refereeName: string;
  candidateName: string;
  companyName?: string;
  title?: string;
  startDate?: string;
  endDate?: string;
  isCurrent?: boolean;
}

const RATINGS: ReadonlyArray<{ key: string; label: string; optional?: boolean }> = [
  { key: 'technicalProficiency', label: 'Skill at the job' },
  { key: 'collaborationRating', label: 'Working with others' },
  { key: 'deliveryReliability', label: 'Delivering what they committed to' },
  { key: 'leadershipRating', label: 'Leadership', optional: true },
];

const SCALE = [1, 2, 3, 4, 5];
const SCALE_LABEL: Record<number, string> = {
  1: 'Poor',
  2: 'Fair',
  3: 'Good',
  4: 'Very good',
  5: 'Excellent',
};

/**
 * The referee's landing page, reached from the emailed link
 * /reference/:id#token=…  The token lives in the URL fragment, which browsers
 * never send to a server, and it is sent to the API in a header. Referees do
 * not need an account.
 */
export const ReferencePage: React.FC = () => {
  usePageMeta('Give a reference', 'Confirm a former colleague’s role and rate their work.');
  const { id = '' } = useParams();
  const token = useMemo(
    () => new URLSearchParams(window.location.hash.slice(1)).get('token') ?? '',
    []
  );
  const [request, setRequest] = useState<ReferenceRequest | null>(null);
  // 'unavailable': the link may be fine but the service could not answer
  // (offline, throttled, server fault) — a referee often has one chance to
  // respond, so that is never reported as a dead link (audit FE-05).
  const [loadState, setLoadState] = useState<'loading' | 'ready' | 'invalid' | 'unavailable'>(
    'loading'
  );
  const [attempt, setAttempt] = useState(0);
  const [confirmTitle, setConfirmTitle] = useState<boolean | null>(null);
  const [confirmDates, setConfirmDates] = useState<boolean | null>(null);
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [notes, setNotes] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [confirming, setConfirming] = useState(false);
  // Questions left unanswered at the last attempt, by radio group name.
  const [unanswered, setUnanswered] = useState<readonly string[]>([]);

  useUnsavedChanges(
    !done &&
      loadState === 'ready' &&
      (confirmTitle !== null ||
        confirmDates !== null ||
        Object.keys(ratings).length > 0 ||
        notes.trim() !== '')
  );

  const answered = (name: string) => setUnanswered((u) => u.filter((n) => n !== name));

  useEffect(() => {
    if (!token) {
      setLoadState('invalid');
      return;
    }
    setLoadState('loading');
    fetch(`/api/v1/references/${encodeURIComponent(id)}`, {
      headers: { 'x-reference-token': token },
      // A hung load must end in the "unavailable" state with its retry button.
      signal: AbortSignal.timeout(20_000),
    })
      .then(async (res) => {
        // Only "not found / not yours / gone" means the link itself is dead.
        if (res.status === 403 || res.status === 404 || res.status === 410) {
          setLoadState('invalid');
          return;
        }
        if (!res.ok) {
          setLoadState('unavailable');
          return;
        }
        const body = await res.json();
        setRequest(body.reference);
        setLoadState(body.reference.status === 'requested' ? 'ready' : 'invalid');
      })
      .catch(() => setLoadState('unavailable'));
  }, [id, token, attempt]);

  // A reference cannot be taken back or changed, so it is checked first and
  // then confirmed.
  const review = (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setError(null);
    const missing = RATINGS.filter((r) => !r.optional && !ratings[r.key]);
    const open = [
      ...(confirmTitle === null ? ['confirm-title'] : []),
      ...(confirmDates === null ? ['confirm-dates'] : []),
      ...missing.map((r) => r.key),
    ];
    setUnanswered(open);
    if (open.length === 0) {
      setConfirming(true);
      return;
    }
    setError(
      confirmTitle === null || confirmDates === null
        ? 'Answer both questions about the role first.'
        : `Rate: ${missing.map((m) => m.label.toLowerCase()).join(', ')}.`
    );
    document.querySelector<HTMLInputElement>(`input[name="${open[0]}"]`)?.focus();
  };

  const submit = async () => {
    if (busy) return;
    setError(null);
    setBusy(true);
    try {
      let res: Response;
      try {
        // Plain fetch: the visitor may be signed in as someone else, and a 401
        // here must not send them to the sign-in page (see lib/api.ts).
        res = await fetch(
          `/api/v1/candidates/work-history/references/${encodeURIComponent(id)}/submit`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              token,
              confirmTitle,
              confirmDates,
              ...ratings,
              ...(notes.trim() ? { summaryNotes: notes.trim() } : {}),
            }),
            signal: AbortSignal.timeout(20_000),
          }
        );
      } catch (err) {
        // No response: offline, DNS, timeout. Never the browser's own text.
        setError(requestFailureMessage(err));
        return;
      }
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        // A 4xx explains the link or the answers; a 5xx body is masked and a 429
        // says how long to wait, as in apiJson (GAP-294).
        throw new Error(
          res.status < 500 && res.status !== 429
            ? (body?.error?.message ?? 'We could not record your reference.')
            : apiErrorFromResponse(res, body).message
        );
      }
      setConfirming(false);
      setDone(true);
      // The link is single-use: drop the token from the address bar.
      window.history.replaceState(null, '', window.location.pathname);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'We could not record your reference.');
    } finally {
      setBusy(false);
    }
  };

  const questionError = (name: string) =>
    unanswered.includes(name) && (
      <p className="field__error" id={`${name}-error`}>
        Choose an answer.
      </p>
    );

  const invalidProps = (name: string) =>
    unanswered.includes(name) ? { 'aria-invalid': true, 'aria-describedby': `${name}-error` } : {};

  const yesNo = (name: string, value: boolean | null, set: (v: boolean) => void) => (
    <>
      <div className="choices">
        {[true, false].map((option) => (
          <label key={String(option)} className="check">
            <input
              type="radio"
              name={name}
              checked={value === option}
              onChange={() => {
                set(option);
                answered(name);
              }}
              {...invalidProps(name)}
            />
            {option ? 'Yes' : 'No'}
          </label>
        ))}
      </div>
      {questionError(name)}
    </>
  );

  return (
    <Page title="Give a reference" width="narrow">
      {loadState === 'loading' && <Loading label="Loading the reference request…" />}

      {loadState === 'invalid' && !done && (
        <Notice tone="warning" data-testid="reference-invalid">
          This link is invalid or has already been used. If someone asked you for a reference, ask
          them to send a new request.
        </Notice>
      )}

      {done && (
        <Notice tone="success" takeFocus data-testid="reference-done">
          Thank you. Your reference for {request?.candidateName} has been recorded.
        </Notice>
      )}

      {loadState === 'unavailable' && !done && (
        <Notice tone="error" data-testid="reference-unavailable">
          <p>
            We could not load this reference request right now. Your link has not been used; check
            your connection and try again.
          </p>
          <Button
            size="sm"
            onClick={() => {
              // The button goes while the request loads again.
              document.getElementById('main-content')?.focus();
              setAttempt((n) => n + 1);
            }}
            data-testid="reference-retry"
          >
            Try again
          </Button>
        </Notice>
      )}

      {loadState === 'ready' && request && !done && (
        <>
          <p className="gap-below">
            <strong>{request.candidateName}</strong> listed you, {request.refereeName}, as their{' '}
            {request.relationship.replace('_', ' ')} at <strong>{request.companyName}</strong>.
          </p>
          <p className="gap-below" data-testid="reference-readers">
            {request.candidateName} can read your answers and your note, and cannot change them.
            Companies do not see them. They see how well the role is confirmed and, from three
            references on, their average rating.
          </p>
          <form onSubmit={review} data-testid="reference-form">
            <fieldset className="question">
              <legend>Was their title “{request.title}”?</legend>
              {yesNo('confirm-title', confirmTitle, setConfirmTitle)}
            </fieldset>
            <fieldset className="question">
              <legend>
                Did they work there from {formatDate(request.startDate)} to{' '}
                {request.isCurrent ? 'now' : formatDate(request.endDate)}?
              </legend>
              {yesNo('confirm-dates', confirmDates, setConfirmDates)}
            </fieldset>
            {RATINGS.map((rating) => (
              <fieldset key={rating.key} className="question">
                <legend>
                  {rating.label}
                  {rating.optional && <span className="field__optional"> (optional)</span>}
                </legend>
                <div className="choices choices--scale">
                  {SCALE.map((n) => (
                    <label key={n} className="check">
                      <input
                        type="radio"
                        name={rating.key}
                        checked={ratings[rating.key] === n}
                        onChange={() => {
                          setRatings((r) => ({ ...r, [rating.key]: n }));
                          answered(rating.key);
                        }}
                        {...invalidProps(rating.key)}
                        data-testid={`rating-${rating.key}-${n}`}
                      />
                      {SCALE_LABEL[n]}
                    </label>
                  ))}
                </div>
                {questionError(rating.key)}
              </fieldset>
            ))}
            <div className="question">
              <TextArea
                id="reference-notes"
                label="Anything you want to add?"
                optional
                maxLength={2000}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
            {error && !confirming && (
              <Notice tone="error" className="gap-below" data-testid="reference-error">
                {error}
              </Notice>
            )}
            <Button type="submit" variant="primary" loading={busy} data-testid="reference-submit">
              Submit reference
            </Button>
          </form>
          <ConfirmDialog
            isOpen={confirming}
            title="Submit your reference?"
            confirmLabel="Submit reference"
            busy={busy}
            error={error}
            onConfirm={() => void submit()}
            onClose={() => {
              setConfirming(false);
              setError(null);
            }}
          >
            <p>This link works once. You cannot change your answers after you submit.</p>
          </ConfirmDialog>
        </>
      )}
    </Page>
  );
};
