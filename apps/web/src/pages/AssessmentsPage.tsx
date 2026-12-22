import { Link } from 'react-router-dom';
import React, { useCallback, useEffect, useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { sentence } from '../lib/format.js';
import { apiJson, errorMessage } from '../lib/api.js';
import {
  Button,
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
  const [busy, setBusy] = useState<string | null>(null);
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

  const start = async (challenge: Challenge) => {
    if (busy) return;
    setBusy(challenge.id);
    setError(null);
    setSaved(null);
    try {
      const { session } = await apiJson<{ session: AssessmentSession }>(
        `/api/v1/challenges/${challenge.id}/start-session`,
        { method: 'POST' }
      );
      setCode('');
      setActive({ challenge, session });
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(null);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!active || busy) return;
    if (!code.trim()) {
      setError('Write your solution before submitting.');
      return;
    }
    setBusy(active.challenge.id);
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
    } finally {
      setBusy(null);
    }
  };

  return (
    <Page title="Challenges" lead="Coding challenges you can take in a timed session.">
      <div className="stack gap-below">
        <Notice tone="info" data-testid="challenges-notice">
          Submitted code is not run yet. Your solution is saved as unverified evidence and is not
          scored.
        </Notice>
        {saved && (
          <Notice tone="success" data-testid="challenge-saved">
            Solution saved. It was not run, so it has no score and counts as unverified evidence.
            {saved.xpEarned > 0 ? ` You earned ${saved.xpEarned} XP.` : ''}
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
            <h2>{active.challenge.title}</h2>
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
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              data-testid="challenge-code"
            />
            {error && (
              <Notice tone="error" className="gap-below" data-testid="challenge-error">
                {error}
              </Notice>
            )}
            <div className="cluster">
              <Button
                type="submit"
                variant="primary"
                loading={busy === active.challenge.id}
                data-testid="challenge-submit"
              >
                Submit solution
              </Button>
              <Button
                onClick={() => {
                  setError(null);
                  setActive(null);
                }}
              >
                Leave session
              </Button>
            </div>
          </form>
        </div>
      ) : (
        <>
          {loadError && <LoadError message={loadError} onRetry={() => void load()} />}
          {!loadError && challenges === null && <Loading label="Loading challenges…" />}
          {challenges?.length === 0 && (
            <Empty title="No challenges are published yet" data-testid="challenges-empty">
              Meanwhile, add the skills you have to your <Link to="/profile">profile</Link>.
            </Empty>
          )}
          <ul className="rows rows--bare" data-testid="challenge-list">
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
                    size="sm"
                    loading={busy === c.id}
                    aria-label={`Start session: ${c.title}`}
                    onClick={() => void start(c)}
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
    </Page>
  );
};
