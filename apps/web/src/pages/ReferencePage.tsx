import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { apiErrorFromResponse, requestFailureMessage } from '../lib/api.js';
import { formatDate } from '../lib/format.js';
import { Button, Loading, Notice, Page, TextArea } from '../components/ui/index.js';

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

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setError(null);
    if (confirmTitle === null || confirmDates === null) {
      setError('Answer both questions about the role first.');
      return;
    }
    const missing = RATINGS.filter((r) => !r.optional && !ratings[r.key]);
    if (missing.length > 0) {
      setError(`Rate: ${missing.map((m) => m.label.toLowerCase()).join(', ')}.`);
      return;
    }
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
      setDone(true);
      // The link is single-use: drop the token from the address bar.
      window.history.replaceState(null, '', window.location.pathname);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'We could not record your reference.');
    } finally {
      setBusy(false);
    }
  };

  const yesNo = (name: string, value: boolean | null, set: (v: boolean) => void) => (
    <div className="choices">
      {[true, false].map((option) => (
        <label key={String(option)} className="check">
          <input type="radio" name={name} checked={value === option} onChange={() => set(option)} />
          {option ? 'Yes' : 'No'}
        </label>
      ))}
    </div>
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
        <Notice tone="success" data-testid="reference-done">
          Thank you. Your reference for {request?.candidateName} has been recorded.
        </Notice>
      )}

      {loadState === 'unavailable' && !done && (
        <Notice tone="error" data-testid="reference-unavailable">
          <p>
            We could not load this reference request right now. Your link has not been used; check
            your connection and try again.
          </p>
          <Button size="sm" onClick={() => setAttempt((n) => n + 1)} data-testid="reference-retry">
            Try again
          </Button>
        </Notice>
      )}

      {loadState === 'ready' && request && !done && (
        <>
          <p className="gap-below">
            <strong>{request.candidateName}</strong> listed you, {request.refereeName}, as their{' '}
            {request.relationship.replace('_', ' ')} at <strong>{request.companyName}</strong>. Your
            answers are shared with companies they apply to; they cannot edit them.
          </p>
          <form onSubmit={submit} data-testid="reference-form">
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
                        onChange={() => setRatings((r) => ({ ...r, [rating.key]: n }))}
                        data-testid={`rating-${rating.key}-${n}`}
                      />
                      {SCALE_LABEL[n]}
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
            <div className="question">
              <TextArea
                id="reference-notes"
                label="Anything else a future employer should know?"
                optional
                maxLength={2000}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
            {error && (
              <Notice tone="error" className="gap-below" data-testid="reference-error">
                {error}
              </Notice>
            )}
            <Button type="submit" variant="primary" loading={busy} data-testid="reference-submit">
              Submit reference
            </Button>
          </form>
        </>
      )}
    </Page>
  );
};
