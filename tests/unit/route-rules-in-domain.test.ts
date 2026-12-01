import { describe, it, expect } from 'vitest';
import {
  CAREER_BENCHMARK_MIN_SAMPLES,
  LEARNING_IMPACT_MIN_COHORT,
  assertMayViewQuestionBank,
  benchmarkSampleFloor,
  learningImpactCohortFloor,
  validateAdminRoleChange,
} from '../../packages/domain/src/index.js';

// GAP-042: rules that used to be restated in route handlers now live in the
// domain package; these tests pin them there.
describe('Rules moved from routes into the domain (GAP-042)', () => {
  it('BR-29: an admin cannot remove their own platform_admin role', () => {
    const admin = { id: 'a', roles: ['platform_admin'] };
    expect(() => validateAdminRoleChange('a', admin, ['candidate'])).toThrow(/governance lockout/);
    expect(() =>
      validateAdminRoleChange('a', admin, ['platform_admin', 'recruiter'])
    ).not.toThrow();
    expect(() => validateAdminRoleChange('b', admin, ['candidate'])).not.toThrow();
  });

  it('BR-173: candidates cannot view a question bank; recruiters and admins can', () => {
    expect(() => assertMayViewQuestionBank(['candidate'])).toThrow(/BR-173/);
    expect(() => assertMayViewQuestionBank(['candidate', 'recruiter'])).not.toThrow();
    expect(() => assertMayViewQuestionBank(['candidate', 'platform_admin'])).not.toThrow();
    expect(() => assertMayViewQuestionBank(['hiring_manager'])).not.toThrow();
  });

  it('BR-160 and BR-189: a caller may raise a publication floor, never lower it', () => {
    expect(benchmarkSampleFloor()).toBe(CAREER_BENCHMARK_MIN_SAMPLES);
    expect(benchmarkSampleFloor(0)).toBe(20);
    expect(benchmarkSampleFloor(50)).toBe(50);
    expect(learningImpactCohortFloor()).toBe(LEARNING_IMPACT_MIN_COHORT);
    expect(learningImpactCohortFloor(5)).toBe(30);
    expect(learningImpactCohortFloor(40)).toBe(40);
  });
});
