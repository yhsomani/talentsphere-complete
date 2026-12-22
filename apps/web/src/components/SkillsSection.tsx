import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiJson, errorMessage } from '../lib/api.js';
import { Button, LoadError, Loading, Notice, Section, Select } from './ui/index.js';

interface Skill {
  id: string;
  name: string;
  category: string;
}

interface FreshnessRecord {
  skillId: string;
  freshnessBand: string;
  verificationSource: string;
}

interface SkillGraph {
  prerequisites: Skill[];
  subskills: Skill[];
  correlations: Skill[];
}

interface MySkill {
  skill: Skill;
  band: string;
  source: string;
  graph: SkillGraph | null;
}

const label = (value: string) => value.replace(/_/g, ' ');

const GROUPS: ReadonlyArray<{ key: keyof SkillGraph; title: string }> = [
  { key: 'prerequisites', title: 'Learn first' },
  { key: 'subskills', title: 'Sub-skills' },
  { key: 'correlations', title: 'Often used with' },
];

/**
 * The candidate's skills with the skills related to each (F-84). Related skills come from the
 * taxonomy graph that platform admins curate; until one is defined the section says so.
 */
export const SkillsSection: React.FC = () => {
  const [catalog, setCatalog] = useState<Skill[]>([]);
  const [mine, setMine] = useState<MySkill[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pick, setPick] = useState('');
  const [adding, setAdding] = useState(false);
  const [addError, setAddError] = useState<string | null>(null);
  const [added, setAdded] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const [skills, records] = await Promise.all([
        apiJson<{ skills: Skill[] }>('/api/v1/skills'),
        apiJson<{ records: FreshnessRecord[] }>('/api/v1/skills/freshness/my'),
      ]);
      const byId = new Map(skills.skills.map((s) => [s.id, s]));
      // shortcut: one graph request per skill; fine for a profile's worth of skills,
      // batch it server-side if candidates routinely list dozens.
      const graphs = await Promise.allSettled(
        records.records.map((r) =>
          apiJson<{ graph: SkillGraph }>(`/api/v1/skills/${r.skillId}/graph`)
        )
      );
      if (document.activeElement?.closest('[data-testid="load-error-retry"]')) {
        document.getElementById('main-content')?.focus();
      }
      setCatalog(skills.skills);
      setMine(
        records.records.flatMap((r, i) => {
          const skill = byId.get(r.skillId);
          const g = graphs[i];
          return skill
            ? [
                {
                  skill,
                  band: r.freshnessBand,
                  source: r.verificationSource,
                  graph: g.status === 'fulfilled' ? g.value.graph : null,
                },
              ]
            : [];
        })
      );
      setError(null);
    } catch (err) {
      setError(errorMessage(err));
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const addSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pick || adding) return;
    setAdding(true);
    setAddError(null);
    setAdded(null);
    try {
      await apiJson('/api/v1/skills/freshness', {
        method: 'POST',
        body: JSON.stringify({ skillId: pick, verificationSource: 'self_attestation' }),
      });
      const name = catalog.find((s) => s.id === pick)?.name;
      setPick('');
      await load();
      // The button disables once the choice clears: the message takes focus.
      setAdded(`Added ${name ?? 'the skill'}.`);
    } catch (err) {
      setAddError(errorMessage(err));
    } finally {
      setAdding(false);
    }
  };

  const owned = new Set((mine ?? []).map((m) => m.skill.id));
  const options = [
    { value: '', label: 'Choose a skill' },
    ...catalog.filter((s) => !owned.has(s.id)).map((s) => ({ value: s.id, label: s.name })),
  ];

  return (
    <Section
      title="Skills"
      lead="The skills you list, and the skills that go with each one."
      split
      data-testid="skills"
    >
      <p className="cluster gap-below">
        <Link to="/goal" className="tap" data-testid="goal-link">
          Set a goal and see what open postings ask for
        </Link>
        <Link to="/career" className="tap">
          See how ready you are for a role
        </Link>
      </p>
      {error && <LoadError message={error} onRetry={load} />}
      {!error && mine === null && <Loading label="Loading your skills…" rows={1} />}
      {mine?.length === 0 && (
        <p data-testid="skills-empty">You have not added any skills yet. Add one below.</p>
      )}
      {mine && mine.length > 0 && (
        <ul className="rows" data-testid="skills-list">
          {mine.map(({ skill, band, source, graph }) => {
            const groups = graph ? GROUPS.filter((g) => graph[g.key].length > 0) : [];
            return (
              <li key={skill.id} className="row row--tight" data-testid="skill-item">
                <p>
                  <strong>{skill.name}</strong>{' '}
                  <span className="muted">
                    ({skill.category}, {label(band)}, {label(source)})
                  </span>
                </p>
                {groups.length > 0 ? (
                  <ul className="small" data-testid="skill-related">
                    {groups.map((g) => (
                      <li key={g.key}>
                        {`${g.title}: ${graph![g.key].map((s) => s.name).join(', ')}`}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="row__meta" data-testid="skill-no-related">
                    {graph
                      ? 'No related skills defined yet.'
                      : 'Related skills are unavailable right now.'}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      )}
      {addError && (
        <Notice tone="error" className="gap-above">
          {addError}
        </Notice>
      )}
      {added && (
        <Notice tone="success" takeFocus className="gap-above" data-testid="skill-added">
          {added}
        </Notice>
      )}
      {options.length > 1 && (
        <form onSubmit={addSkill} className="inline-form gap-above">
          <Select
            id="skills-add"
            label="Add a skill"
            value={pick}
            options={options}
            onChange={(e) => setPick(e.target.value)}
            data-testid="skills-add"
          />
          <Button type="submit" loading={adding} disabled={!pick}>
            Add skill
          </Button>
        </form>
      )}
    </Section>
  );
};
