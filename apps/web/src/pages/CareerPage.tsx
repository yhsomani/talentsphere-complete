import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { apiJson, errorMessage } from '../lib/api.js';
import { yearsOfExperience, type WorkRole } from '../lib/career.js';
import { useSession } from '../lib/SessionContext.js';
import { SessionErrorNotice } from '../components/SessionErrorNotice.js';
import {
  Button,
  LoadError,
  Loading,
  Notice,
  Page,
  Section,
  Select,
} from '../components/ui/index.js';

interface Milestone {
  title: string;
  type: string;
  estimatedWeeks: number;
  priority: string;
}

interface Readiness {
  targetRole: string;
  overallReadinessScore: number;
  skillsOverlapPct: number;
  experienceReadinessPct: number;
  educationReadinessPct: number;
  requiredSkills: string[];
  missingPrerequisites: string[];
  recommendedMilestones: Milestone[];
}

// The roles the scorer has skill requirements for; any other title gets generic requirements.
const ROLES = [
  'Senior Software Engineer',
  'Staff Engineer',
  'Principal Architect',
  'Engineering Manager',
  'Lead Data Scientist',
];

const EDUCATION = [
  { value: '', label: 'Choose your highest education' },
  { value: 'none', label: 'No formal qualification' },
  { value: 'bootcamp', label: 'Bootcamp' },
  { value: 'associate', label: 'Associate degree' },
  { value: 'bachelor', label: 'Bachelor’s degree' },
  { value: 'master', label: 'Master’s degree' },
  { value: 'doctorate', label: 'Doctorate' },
];

const PRIORITY_ORDER: Record<string, number> = { high: 0, medium: 1, low: 2 };

/**
 * Career readiness (F-91): pick a target role and see how ready you are, with the missing
 * milestones. Skills and years of experience come from the candidate's own profile, so the
 * result reflects what they have listed, not evidence anyone has verified.
 */
export const CareerPage: React.FC = () => {
  usePageMeta('Career readiness', 'See how ready you are for a target role and what is missing.');
  const session = useSession();
  const userId = session.user?.id;
  const [skills, setSkills] = useState<string[] | null>(null);
  const [years, setYears] = useState(0);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [role, setRole] = useState(ROLES[0]);
  const [education, setEducation] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [educationMissing, setEducationMissing] = useState(false);
  const [result, setResult] = useState<Readiness | null>(null);

  const load = useCallback(async () => {
    if (!userId) return;
    try {
      const [catalog, mine, history] = await Promise.all([
        apiJson<{ skills: { id: string; name: string }[] }>('/api/v1/skills'),
        apiJson<{ records: { skillId: string }[] }>('/api/v1/skills/freshness/my'),
        apiJson<{ workHistories: WorkRole[] }>(`/api/v1/candidates/${userId}/work-history`),
      ]);
      const names = new Map(catalog.skills.map((s) => [s.id, s.name]));
      setSkills(mine.records.flatMap((r) => (names.has(r.skillId) ? [names.get(r.skillId)!] : [])));
      setYears(yearsOfExperience(history.workHistories));
      setLoadError(null);
    } catch (err) {
      setLoadError(errorMessage(err));
    }
  }, [userId]);

  useEffect(() => {
    void load();
  }, [load]);

  const check = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy || !skills) return;
    if (!education) {
      setEducationMissing(true);
      setError('Choose your highest education first.');
      document.getElementById('career-education')?.focus();
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const { readiness } = await apiJson<{ readiness: Readiness }>(
        '/api/v1/career/milestones/readiness',
        {
          method: 'POST',
          body: JSON.stringify({
            targetRole: role,
            candidateSkills: skills,
            yearsOfExperience: Math.min(50, years),
            educationLevel: education,
          }),
        }
      );
      setResult(readiness);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const milestones = [...(result?.recommendedMilestones ?? [])].sort(
    (a, b) => (PRIORITY_ORDER[a.priority] ?? 3) - (PRIORITY_ORDER[b.priority] ?? 3)
  );

  return (
    <div data-testid="career-page">
      <Page
        title="Career readiness"
        lead="Pick a role you are aiming for and see how close you are."
      >
        {loadError && <LoadError message={loadError} onRetry={load} />}
        {/* Without a confirmed session nothing loads: say so, not an endless skeleton. */}
        {session.status === 'error' && skills === null ? (
          <SessionErrorNotice />
        ) : (
          !loadError && skills === null && <Loading label="Loading your profile…" />
        )}

        {skills?.length === 0 && (
          <Notice tone="info" data-testid="career-no-skills">
            Add at least one skill to your profile first, so there is something to compare.{' '}
            <Link to="/profile">Go to your profile</Link>
          </Notice>
        )}

        {skills && skills.length > 0 && (
          <form onSubmit={check} className="formcol" noValidate>
            <p className="gap-below" data-testid="career-basis">
              Based on {skills.length} {skills.length === 1 ? 'skill' : 'skills'} and about {years}{' '}
              {years === 1 ? 'year' : 'years'} of experience from your profile.
            </p>
            <Select
              id="career-role"
              label="Target role"
              value={role}
              options={ROLES.map((r) => ({ value: r, label: r }))}
              onChange={(e) => setRole(e.target.value)}
              data-testid="career-role"
            />
            <Select
              id="career-education"
              label="Highest education"
              value={education}
              options={EDUCATION}
              onChange={(e) => {
                setEducation(e.target.value);
                setEducationMissing(false);
                setError(null);
              }}
              {...(educationMissing
                ? { 'aria-invalid': true, 'aria-describedby': 'career-error' }
                : {})}
              data-testid="career-education"
            />
            {error && (
              <Notice
                tone="error"
                className="gap-below"
                id="career-error"
                data-testid="career-error"
              >
                {error}
              </Notice>
            )}
            <Button type="submit" variant="primary" loading={busy} data-testid="career-submit">
              Check readiness
            </Button>
          </form>
        )}

        <p className="sr-only" role="status">
          {result
            ? `Readiness for ${result.targetRole}: ${result.overallReadinessScore} percent.`
            : ''}
        </p>

        {result && (
          <Section title={result.targetRole} className="gap-section" data-testid="career-result">
            <div className="stack--lg">
              <div>
                <p className="figure" data-testid="career-score">
                  {result.overallReadinessScore} out of 100
                </p>
                <ul className="rows gap-above formcol" data-testid="career-breakdown">
                  <li className="row row--tight">
                    Skills match: {Math.round(result.skillsOverlapPct)}% (counts for 50%)
                  </li>
                  <li className="row row--tight">
                    Experience: {Math.round(result.experienceReadinessPct)}% (counts for 35%)
                  </li>
                  <li className="row row--tight">
                    Education: {Math.round(result.educationReadinessPct)}% (counts for 15%)
                  </li>
                </ul>
              </div>
              <div>
                <h3>Skills this role asks for</h3>
                <p data-testid="career-skills-line">
                  {result.requiredSkills.length - result.missingPrerequisites.length} of{' '}
                  {result.requiredSkills.length} covered.
                  {result.missingPrerequisites.length > 0 && (
                    <>
                      {' '}
                      Missing:{' '}
                      <span data-testid="career-missing">
                        {result.missingPrerequisites.join(', ')}
                      </span>
                    </>
                  )}
                </p>
              </div>
              <div>
                <h3>What to work on</h3>
                {milestones.length === 0 ? (
                  <p data-testid="career-no-milestones">
                    Nothing missing. You meet what this role asks for.
                  </p>
                ) : (
                  <ol className="rows gap-above" data-testid="career-milestones">
                    {milestones.map((m) => (
                      <li key={m.title} className="row row--tight">
                        <span>
                          {m.title}{' '}
                          <span className="muted">
                            ({m.priority} priority, about {m.estimatedWeeks} weeks)
                          </span>
                        </span>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
              <p className="prose small">
                This compares what you have listed on your profile with TalentSphere’s default
                requirements for the role. Nothing here is verified, and it guarantees nothing.
              </p>
            </div>
          </Section>
        )}
      </Page>
    </div>
  );
};
