import { describe, expect, it } from 'vitest';
import { createSkillRelationship } from '../../packages/domain/src/skills.js';
import { PgSkillRelationshipStore } from '../../apps/api/src/storage/skill-relationship-store.js';

// A relationship is unique per source, target and kind, as the
// skill_relationships table requires (migration 00002; GAP-040, ADR-040).
describe('createSkillRelationship duplicates', () => {
  it('refuses a second relationship of the same kind between the same skills', () => {
    const first = createSkillRelationship([], {
      sourceSkillId: 'a',
      targetSkillId: 'b',
      relationshipType: 'correlates_with',
    });
    expect(() =>
      createSkillRelationship([first], {
        sourceSkillId: 'a',
        targetSkillId: 'b',
        relationshipType: 'correlates_with',
      })
    ).toThrow(/already/);
    expect(
      createSkillRelationship([first], {
        sourceSkillId: 'a',
        targetSkillId: 'b',
        relationshipType: 'subskill_of',
      }).relationshipType
    ).toBe('subskill_of');
  });
});

describe('skill relationship storage', () => {
  it('rounds the weight to the two places the table keeps', () => {
    const r = createSkillRelationship([], {
      sourceSkillId: 'a',
      targetSkillId: 'b',
      relationshipType: 'correlates_with',
      weight: 0.555,
    });
    expect(r.weight).toBe(0.56);
  });

  it('answers a unique-key race as a conflict, not a server error', async () => {
    const pool = {
      query: async () => {
        throw Object.assign(new Error('duplicate key'), { code: '23505' });
      },
    };
    const store = new PgSkillRelationshipStore(pool as never);
    const r = createSkillRelationship([], {
      sourceSkillId: 'a',
      targetSkillId: 'b',
      relationshipType: 'correlates_with',
    });
    await expect(store.insert(r)).rejects.toMatchObject({ code: 'CONFLICT' });
  });
});
