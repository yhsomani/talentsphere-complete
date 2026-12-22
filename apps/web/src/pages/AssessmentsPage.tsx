import { Link } from 'react-router-dom';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useAction } from '../hooks/useAction.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { useUnsavedChanges } from '../hooks/useUnsavedChanges.js';
import { sentence } from '../lib/format.js';
import { apiJson, errorMessage } from '../lib/api.js';
import {
  Button,
  ConfirmDialog,
  Empty,
  LoadError,
  Loading,
  Notice,
  Page,
  Select,
  TextArea,
} from '../components/ui/index.js';

interface PublicTestCase {
  id: string;
  input: string;
  expectedOutput: string;
}

interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: string;
  category: string;
  timeLimitMs: number;
  policyMode: string;
  publicTestCases: PublicTestCase[];
}

interface AssessmentSession {
  id: string;
  timeLimitSeconds: number;
}

interface SubmitResponse {
  evidence?: { id: string };
  xpEarned: number;
}

const LANGUAGES = [
  { value: 'typescript', label: 'TypeScript' },
  { value: 'javascript', label: 'JavaScript' },
  { value: 'python', label: 'Python' },
  { value: 'rust', label: 'Rust' },
  { value: 'go', label: 'Go' },
];

/**
 * Challenges (F-08): start a timed session, write a solution, submit it. The platform does
 * not run submitted code yet, so a submission is saved as unverified evidence and is not
 * scored. This page says so instead of showing the API's placeholder pass/score.
 */
export const AssessmentsPage: React.FC = () => {
  usePageMeta(
    'Challenges',
    'Coding challenges. Submitted solutions are saved but not run or scored yet.'
  );
  const [challenges, setChallenges] = useState<Challenge[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [active, setActive] = useState<{ challenge: Challenge; session: AssessmentSession } | null>(
    null
  );
  const [language, setLanguage] = useState('typescript');
  const [code, setCode] = useState('');
  const { run, isPending } = useAction();
  // One session is open at a time, so one start runs at a time.
  const [starting, setStarting] = useState<string | null>(null);
  const [codeMissing, setCodeMissing] = useState(false);
  const [askingLeave, setAskingLeave] = useState(false);
  // Where focus goes after leaving a session: the button that started it.
  const [leftId, setLeftId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState<SubmitResponse | null>(null);

  const load = useCallback(async () => {
    try {
      setChallenges((await apiJson<{ challenges: Challenge[] }>('/api/v1/challenges')).challenges);
      setLoadError(null);
    } catch (err) {
      setLoadError(errorMessage(err));
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const submitting = isPending('submit');
  useUnsavedChanges(Boolean(active && code.trim()));

  // Starting replaces the list, so focus moves to the session that opened.
  const sessionRef = useRef<HTMLHeadingElement>(null);
  const sessionId = active?.session.id;
  useEffect(() => {
    if (sessionId) sessionRef.current?.focus();
  }, [sessionId]);
  useEffect(() => {
    if (!leftId || active) return;
    document.getElementById(`challenge-start-${leftId}`)?.focus();
    setLeftId(null);
  }, [leftId, active]);

  const start = (challenge: Challenge) => {
    if (starting) return;
    setStarting(challenge.id);
    void run(`start:${challenge.id}`, async () => {
      setError(null);
      setSaved(null);
      try {
        const { session } = await apiJson<{ session: AssessmentSession }>(
          `/api/v1/challenges/${challenge.id}/start-session`,
          { method: 'POST' }
        );
        setCode('');
        setCodeMissing(false);
        setActive({ challenge, session });
      } catch (err) {
        setError(errorMessage(err));
      } finally {
        setStarting(null);
      }
    });
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!active) return;
    if (!code.trim()) {
      setCodeMissing(true);
      setError('Write your solution before submitting.');
      document.getElementById('challenge-code')?.focus();
      return;
    }
    void run('submit', async () => {
      setCodeMissing(false);
      setError(null);
      try {
        const result = await apiJson<SubmitResponse>(
          `/api/v1/challenges/${active.challenge.id}/submit`,
          {
            method: 'POST',
            body: JSON.stringify({ sessionId: active.session.id, language, code }),
          }
        );
        setSaved(result);
        setActive(null);
      } catch (err) {
        setError(errorMessage(err));
      }
    });
  };

  const leave = () => {
    setAskingLeave(false);
    setError(null);
    setLeftId(active?.challenge.id ?? null);
    setActive(null);
  };

  return (
    <Page title="Challenges" lead="Coding challenges you can take in a timed session.">
      <div className="stack gap-below">
        <Notice tone="info" data-testid="challenges-notice">
          Submitted code is not run yet. Your solution is saved as unverified evidence and is not
          scored.
        </Notice>
        {saved && (
          <Notice tone="success" takeFocus data-testid="challenge-saved">
            {`Solution saved. It was not run, so it has no score and counts as unverified evidence.${
              saved.xpEarned > 0 ? ` You earned ${saved.xpEarned} XP.` : ''
            }`}
          </Notice>
        )}
        {error && !active && (
          <Notice tone="error" data-testid="challenge-error">
            {error}
          </Notice>
        )}
      </div>

      {active ? (
        <div className="solve" data-testid="challenge-session">
          <section className="stack">
            <h2 ref={sessionRef} tabIndex={-1}>
              {active.challenge.title}
            </h2>
            <p className="prose prewrap">{active.challenge.description}</p>
            <p className="row__meta">
              Session time limit: {Math.round(active.session.timeLimitSeconds / 60)} minutes.
              {active.challenge.policyMode === 'AI_PROHIBITED'
                ? ' AI assistance is turned off while this session is open.'
                : ''}
            </p>
            {active.challenge.publicTestCases.length > 0 && (
              <div>
                <h3>Examples</h3>
                <ul className="rows rows--bare" data-testid="challenge-examples">
                  {active.challenge.publicTestCases.map((tc) => (
                    <li key={tc.id} className="row row--tight">
                      <span>
                        Input <code>{tc.input}</code> gives <code>{tc.expectedOutput}</code>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
          <form onSubmit={submit} noValidate>
            <Select
              id="challenge-language"
              label="Language"
              value={language}
              options={LANGUAGES}
              onChange={(e) => setLanguage(e.target.value)}
            />
            <TextArea
              id="challenge-code"
              label="Your solution"
              className="control code"
              rows={14}
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                setCodeMissing(false);
              }}
              {...(codeMissing
                ? { 'aria-invalid': true, 'aria-describedby': 'challenge-submit-error' }
                : {})}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              data-testid="challenge-code"
            />
            {error && (
              <Notice
                tone="error"
                className="gap-below"
                id="challenge-submit-error"
                data-testid="challenge-error"
              >
                {error}
              </Notice>
            )}
            <div className="cluster">
              <Button
                type="submit"
                variant="primary"
                loading={submitting}
                data-testid="challenge-submit"
              >
                Submit solution
              </Button>
              <Button
                {...(submitting ? { 'aria-disabled': true } : {})}
                onClick={() => {
                  if (submitting) return;
                  if (code.trim()) setAskingLeave(true);
                  else leave();
                }}
                data-testid="challenge-leave"
              >
                Leave session
              </Button>
            </div>
          </form>
        </div>
      ) : (
        <>
          {loadError && <LoadError message={loadError} onRetry={load} />}
          {!loadError && challenges === null && <Loading label="Loading challenges…" />}
          {challenges?.length === 0 && (
            <Empty title="No challenges are published yet" data-testid="challenges-empty">
              Meanwhile, add the skills you have to your <Link to="/profile">profile</Link>.
            </Empty>
          )}
          <ul className="rows rows--bare tiles" data-testid="challenge-list">
            {challenges?.map((c) => (
              <li key={c.id} className="row row--side">
                <div className="row__main">
                  <h2 className="row__title">{c.title}</h2>
                  <p className="prose">{c.description}</p>
                  <p className="row__meta">
                    {sentence(c.difficulty)}, {c.category}
                  </p>
                </div>
                <div className="row__side">
                  <Button
                    id={`challenge-start-${c.id}`}
                    size="sm"
                    loading={starting === c.id}
                    {...(starting && starting !== c.id ? { 'aria-disabled': true } : {})}
                    aria-label={`Start session: ${c.title}`}
                    onClick={() => start(c)}
                    data-testid="challenge-start"
                  >
                    Start session
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      <ConfirmDialog
        isOpen={askingLeave}
        title="Leave this session?"
        confirmLabel="Leave and discard"
        cancelLabel="Keep working"
        danger
        onConfirm={leave}
        onClose={() => setAskingLeave(false)}
      >
        <p>The solution you typed has not been submitted and will be lost.</p>
      </ConfirmDialog>
    </Page>
  );
};
