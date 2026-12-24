// Registry: F-95.
import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAction } from '../hooks/useAction.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { apiJson, errorMessage } from '../lib/api.js';
import { skillRungLabel } from '../lib/format.js';
import {
  Button,
  ConfirmDialog,
  Input,
  LoadError,
  Loading,
  Notice,
  Page,
  ProofMark,
  Section,
  skillProof,
} from '../components/ui/index.js';

// Mirrors GET /api/v1/goals/mine (plan TS-13, ADR-034).
interface GoalSkill {
  skillId: string;
  name: string | null;
  requiredBy: number;
  shown: boolean;
  strongestRung: string | null;
  sources: Array<{ sourceRef: string; title: string | null }>;
  nextStep: { kind: 'show' | 'verify'; produces: string } | null;
}
interface GoalView {
  goal: { title: string; createdAt: string; updatedAt: string } | null;
  plan: { matchingPostings: number; shown: number; verified: number; skills: GoalSkill[] } | null;
}

const sourceTitles = (skill: GoalSkill) =>
  skill.sources
    .map((s) => s.title ?? 'a record')
    .filter((title, i, all) => all.indexOf(title) === i)
    .join(', ');

/**
 * Career goal (TS-13, §6.5): name the role you want, see the skills live
 * postings for it ask for, how you meet each, and one next step per skill.
 */
export const GoalPage: React.FC = () => {
  usePageMeta('Your goal', 'Pick a target role and see the skills to show for it.');
  const [view, setView] = useState<GoalView | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [titleMissing, setTitleMissing] = useState(false);
  const { run, isPending } = useAction();
  const saving = isPending('save');
  const clearing = isPending('clear');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [askingClear, setAskingClear] = useState(false);
  const [clearError, setClearError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoadError(null);
    try {
      const res = await apiJson<GoalView>('/api/v1/goals/mine');
      setView(res);
      setTitle(res.goal?.title ?? '');
    } catch (err) {
      setLoadError(errorMessage(err));
    }
  }, []);
  useEffect(() => {
    void load();
  }, [load]);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (clearing) return;
    if (title.trim().length < 2) {
      setTitleMissing(true);
      document.getElementById('goal-title')?.focus();
      return;
    }
    void run('save', async () => {
      setError(null);
      setSuccess(null);
      try {
        setView(
          await apiJson<GoalView>('/api/v1/goals/mine', {
            method: 'PUT',
            body: JSON.stringify({ title: title.trim() }),
          })
        );
        setSuccess('Goal saved.');
      } catch (err) {
        setError(errorMessage(err));
      }
    });
  };

  const clear = () =>
    run('clear', async () => {
      setError(null);
      setSuccess(null);
      setClearError(null);
      try {
        await apiJson('/api/v1/goals/mine', { method: 'DELETE' });
        setView({ goal: null, plan: null });
        setTitle('');
        setAskingClear(false);
        setSuccess('Goal cleared.');
      } catch (err) {
        setClearError(errorMessage(err));
      }
    });

  const plan = view?.plan;
  return (
    <Page
      title="Your goal"
      lead="Name the role you are aiming for. We look at the open postings for it, list the skills they ask for, and show how your evidence meets each one. Only you see your goal."
    >
      {loadError && <LoadError message={loadError} onRetry={load} />}
      {!loadError && !view && <Loading label="Loading your goal…" />}
      {view && (
        <form onSubmit={save} data-testid="goal-form" className="formcol gap-below">
          {success && (
            <Notice tone="success" takeFocus className="gap-below" data-testid="goal-success">
              {success}
            </Notice>
          )}
          {error && (
            <Notice tone="error" className="gap-below" data-testid="goal-error">
              {error}
            </Notice>
          )}
          <Input
            id="goal-title"
            label="Target role"
            value={title}
            maxLength={80}
            onChange={(e) => {
              setTitle(e.target.value);
              if (e.target.value.trim().length >= 2) setTitleMissing(false);
            }}
            error={titleMissing ? 'Enter a role of at least 2 characters.' : undefined}
            hint="For example: Data Engineer"
            data-testid="goal-title"
          />
          <div className="cluster">
            <Button
              type="submit"
              variant={view.goal ? 'secondary' : 'primary'}
              loading={saving}
              data-testid="goal-save"
            >
              {view.goal ? 'Update goal' : 'Set goal'}
            </Button>
            {view.goal && (
              <Button
                variant="quiet"
                loading={clearing}
                onClick={() => {
                  setClearError(null);
                  setAskingClear(true);
                }}
                data-testid="goal-clear"
              >
                Clear goal
              </Button>
            )}
          </div>
        </form>
      )}

      {view?.goal && plan && (
        <Section
          headingId="goal-plan-heading"
          title={`What ${view.goal.title} postings ask for`}
          className="gap-section"
          data-testid="goal-plan"
        >
          {plan.matchingPostings === 0 ? (
            <p className="prose" data-testid="goal-no-postings">
              No open postings match this role yet, so there is nothing to compare. Try a broader
              title, or check back when more roles are posted.
            </p>
          ) : (
            <>
              <p className="gap-below" data-testid="goal-summary">
                From {plan.matchingPostings} open{' '}
                {plan.matchingPostings === 1 ? 'posting' : 'postings'}. You’ve shown {plan.shown} of{' '}
                {plan.skills.length} skills
                {plan.verified > 0 ? `, ${plan.verified} verified by someone else` : ''}.
              </p>
              <ul className="rows">
                {plan.skills.map((skill) => (
                  <li key={skill.skillId} className="skillrow" data-testid="goal-skill">
                    <ProofMark level={skillProof(skill.shown, skill.strongestRung)} />
                    <div>
                      <p>
                        <strong>{skill.name ?? 'Skill'}</strong>{' '}
                        <span className="muted">
                          (asked for by {skill.requiredBy} of {plan.matchingPostings})
                        </span>
                      </p>
                      <p>
                        {skill.shown && skill.strongestRung
                          ? `Shown, ${skillRungLabel(skill.strongestRung)}, from ${sourceTitles(skill)}.`
                          : 'Not shown yet.'}
                      </p>
                      <p className="prose" data-testid="goal-step">
                        {skill.nextStep?.kind === 'show' && (
                          <>
                            Next: <Link to="/evidence">add evidence that shows it</Link>. It counts
                            as self-reported until someone checks it.
                          </>
                        )}
                        {skill.nextStep?.kind === 'verify' &&
                          'Next: ask a colleague who worked with you, or your institution, to review that evidence, so it counts as checked by someone else.'}
                        {!skill.nextStep && 'Done: checked by someone else.'}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </Section>
      )}

      <ConfirmDialog
        isOpen={askingClear}
        title="Clear your goal?"
        confirmLabel="Clear goal"
        cancelLabel="Keep it"
        danger
        busy={clearing}
        error={clearError}
        onConfirm={() => void clear()}
        onClose={() => setAskingClear(false)}
      >
        <p>The target role and its skill comparison are removed. Your evidence is not affected.</p>
      </ConfirmDialog>
    </Page>
  );
};
