import { describe, expect, it } from 'vitest';
import {
  ORG_ACTIONS,
  ORG_ROLES,
  assertMembershipChangeAllowed,
  orgRoleAllows,
} from '../../packages/domain/src/org-roles.js';

describe('Organization role policy (TS-04, ADR-032)', () => {
  it('gives each role exactly its actions', () => {
    const table = Object.fromEntries(
      ORG_ROLES.map((role) => [role, ORG_ACTIONS.filter((a) => orgRoleAllows(role, a))])
    );
    expect(table).toEqual({
      owner: ['view_jobs', 'manage_jobs', 'review_candidates', 'manage_organization'],
      admin: ['view_jobs', 'manage_jobs', 'review_candidates', 'manage_organization'],
      recruiter: ['view_jobs', 'manage_jobs', 'review_candidates'],
      hiring_manager: ['view_jobs', 'review_candidates'],
      member: ['view_jobs'],
    });
  });

  it('refuses a missing or unknown role', () => {
    for (const action of ORG_ACTIONS) {
      expect(orgRoleAllows(undefined, action)).toBe(false);
      expect(orgRoleAllows('superuser', action)).toBe(false);
    }
  });

  it('decides who may change a membership (GAP-303)', () => {
    const attempt = (over: Partial<Parameters<typeof assertMembershipChangeAllowed>[0]>) => {
      try {
        assertMembershipChangeAllowed({
          kind: 'remove',
          actorManages: false,
          isSelf: false,
          targetRole: 'member',
          ...over,
        });
        return 'allowed';
      } catch (err) {
        return (err as { code: string }).code;
      }
    };
    expect(attempt({ actorManages: true })).toBe('allowed');
    expect(attempt({ actorManages: true, kind: 'change_role' })).toBe('allowed');
    expect(attempt({ isSelf: true })).toBe('allowed');
    expect(attempt({})).toBe('FORBIDDEN');
    // Nobody gives themselves another role by leaving being allowed.
    expect(attempt({ isSelf: true, kind: 'change_role' })).toBe('FORBIDDEN');
    // A stranger is refused before learning whether the person is a member.
    expect(attempt({ targetRole: undefined })).toBe('FORBIDDEN');
    expect(attempt({ actorManages: true, targetRole: undefined })).toBe('NOT_FOUND');
    expect(attempt({ actorManages: true, targetRole: 'owner' })).toBe('FORBIDDEN');
    expect(attempt({ isSelf: true, targetRole: 'owner' })).toBe('FORBIDDEN');
  });
});
