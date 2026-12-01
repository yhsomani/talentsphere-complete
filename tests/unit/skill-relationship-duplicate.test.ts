import { describe, expect, it } from 'vitest';
import { createSkillRelationship } from '../../packages/domain/src/skills.js';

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
