import { describe, it, expect } from 'vitest';
import {
  DEFAULT_PLATFORM_BADGES,
  type Badge,
  type Connection,
  type GamificationProfile,
} from '../../packages/domain/src/index.js';
import { createXpAwarder } from '../../apps/api/src/gamification-routes.js';

function setup() {
  const profiles = new Map<string, GamificationProfile>();
  const jobs: Array<{ type: string; payload: Record<string, unknown> }> = [];
  const badgesById = new Map<string, Badge>(
    DEFAULT_PLATFORM_BADGES.map((b, i) => [`b${i}`, { ...b, id: `b${i}` }])
  );
  const deps = {
    dispatchJob: async (e: { type: string; payload: Record<string, unknown> }) => {
      jobs.push(e);
    },
    getOrCreateGamificationProfile: (userId: string) => {
      let p = profiles.get(userId);
      if (!p) {
        const now = new Date().toISOString();
        p = {
          userId,
          totalXp: 0,
          currentLevel: 1,
          currentStreak: 0,
          longestStreak: 0,
          createdAt: now,
          updatedAt: now,
        } as GamificationProfile;
        profiles.set(userId, p);
      }
      return p;
    },
    gamificationProfilesByUserId: profiles,
    badgesById,
    userBadgesByUserId: new Map(),
    xpTransactionsByUserId: new Map(),
    completionsByUserId: new Map<string, Set<string>>(),
    connectionsByUserId: new Map<string, Connection[]>(),
  };
  const awarder = createXpAwarder(deps);
  return { award: awarder.awardXp, evaluateBadges: awarder.evaluateBadges, profiles, jobs, deps };
}

describe('createXpAwarder (CF-31, CF-32, BR-25)', () => {
  it('awards once per reference and updates the profile, badge and jobs', async () => {
    const { award, profiles, jobs, deps } = setup();
    const first = await award({
      userId: 'u1',
      amount: 50,
      referenceType: 'course',
      referenceId: 'c1',
      completion: true,
    });
    expect(first).toEqual({ awarded: 50, isDuplicate: false, isCapReached: false });
    expect(profiles.get('u1')?.totalXp).toBe(50);
    expect(deps.userBadgesByUserId.get('u1')).toHaveLength(1);
    expect(jobs.map((j) => j.type)).toContain('gamification.badge.unlocked');
    expect(jobs.map((j) => j.type)).toContain('gamification.xp.awarded');

    const again = await award({
      userId: 'u1',
      amount: 50,
      referenceType: 'course',
      referenceId: 'c1',
    });
    expect(again).toEqual({ awarded: 0, isDuplicate: true, isCapReached: false });
    expect(profiles.get('u1')?.totalXp).toBe(50);
  });

  it('caps at 200 XP a day, with a partial award then a rejection', async () => {
    const { award, profiles } = setup();
    await award({ userId: 'u1', amount: 150, referenceType: 'course', referenceId: 'a' });
    const partial = await award({
      userId: 'u1',
      amount: 100,
      referenceType: 'course',
      referenceId: 'b',
    });
    expect(partial.awarded).toBe(50);
    const capped = await award({
      userId: 'u1',
      amount: 10,
      referenceType: 'course',
      referenceId: 'c',
    });
    expect(capped).toEqual({ awarded: 0, isDuplicate: false, isCapReached: true });
    expect(profiles.get('u1')?.totalXp).toBe(200);
  });

  it('awards the course badge for a completion that pays no XP', async () => {
    const { award, deps } = setup();
    await award({
      userId: 'u1',
      amount: 0,
      referenceType: 'course',
      referenceId: 'free',
      completion: true,
    });
    const slugs = (deps.userBadgesByUserId.get('u1') ?? []).map(
      (b: { badgeId: string }) => deps.badgesById.get(b.badgeId)?.slug
    );
    expect(slugs).toEqual(['first_course']);
  });

  it('awards the course badge once the daily cap is spent', async () => {
    const { award, deps } = setup();
    await award({ userId: 'u1', amount: 200, referenceType: 'daily', referenceId: 'x' });
    const capped = await award({
      userId: 'u1',
      amount: 50,
      referenceType: 'course',
      referenceId: 'c1',
      completion: true,
    });
    expect(capped.isCapReached).toBe(true);
    const slugs = (deps.userBadgesByUserId.get('u1') ?? []).map(
      (b: { badgeId: string }) => deps.badgesById.get(b.badgeId)?.slug
    );
    expect(slugs).toContain('first_course');
  });

  it('awards the connection badge from evaluateBadges without any XP', async () => {
    const { evaluateBadges, deps } = setup();
    deps.connectionsByUserId.set('u1', [{ status: 'accepted' } as Connection]);
    await evaluateBadges('u1');
    const slugs = (deps.userBadgesByUserId.get('u1') ?? []).map(
      (b: { badgeId: string }) => deps.badgesById.get(b.badgeId)?.slug
    );
    expect(slugs).toEqual(['first_connection']);
  });
});
