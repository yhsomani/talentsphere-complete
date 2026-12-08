/**
 * Gamification: XP summary, transactions, badges, leaderboard and activity
 * claims (F-22, F-23, BR-25, WF-11). XP is issued only by server events through
 * createXpAwarder (CF-31, CF-32); there is no self-claim route. Moved out of server.ts with no behaviour
 * change (ADR-022, plan TS-12). The gamification, badge and XP Maps stay owned
 * by server.ts (settings, account erasure and the challenge and LMS routes use
 * them); these routes update them in place, as before.
 */
import crypto from 'node:crypto';
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import {
  computeLeaderboard,
  DAILY_XP_CAP,
  calculateLevel,
  evaluateEligibleBadges,
  processXpAward,
  type AuthPayload,
  type Badge,
  type Connection,
  type GamificationProfile,
  type LeaderboardUserRecord,
  type UserBadge,
  type XpTransaction,
} from '@talentsphere/domain';
import { GetLeaderboardQuerySchema } from '@talentsphere/contracts';

export interface XpAwarderDeps {
  dispatchJob(event: {
    type: string;
    payload: Record<string, unknown>;
    enqueuedAt?: string;
  }): Promise<void>;
  getOrCreateGamificationProfile(userId: string): GamificationProfile;
  gamificationProfilesByUserId: Map<string, GamificationProfile>;
  badgesById: ReadonlyMap<string, Badge>;
  userBadgesByUserId: Map<string, UserBadge[]>;
  xpTransactionsByUserId: Map<string, XpTransaction[]>;
  /** `type:id` of each counted completion; badges read this, not the XP ledger. */
  completionsByUserId: Map<string, Set<string>>;
  connectionsByUserId: ReadonlyMap<string, Connection[]>;
}

export interface GamificationRouteDeps extends Pick<
  XpAwarderDeps,
  'getOrCreateGamificationProfile' | 'badgesById' | 'userBadgesByUserId' | 'xpTransactionsByUserId'
> {
  extractUser(req: FastifyRequest): AuthPayload;
  usersById: ReadonlyMap<string, { email: string }>;
  profilesByUserId: ReadonlyMap<string, { fullName?: string }>;
}

export function registerGamificationRoutes(
  app: FastifyInstance,
  deps: GamificationRouteDeps
): void {
  const {
    extractUser,
    getOrCreateGamificationProfile,
    badgesById,
    userBadgesByUserId,
    xpTransactionsByUserId,
    usersById,
    profilesByUserId,
  } = deps;

  app.get('/api/v1/gamification/summary', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const profile = getOrCreateGamificationProfile(session.userId);
    const levelInfo = calculateLevel(profile.totalXp);

    const userTxs = xpTransactionsByUserId.get(session.userId) || [];
    const today = new Date().toISOString().slice(0, 10);
    const todayTxs = userTxs.filter((t) => t.createdAt.startsWith(today));
    const todayXp = todayTxs.reduce((sum, t) => sum + t.amount, 0);
    const remainingDailyCap = Math.max(0, DAILY_XP_CAP - todayXp);

    const userBadges = userBadgesByUserId.get(session.userId) || [];

    return reply.status(200).send({
      profile,
      levelInfo,
      todayXp,
      dailyCap: DAILY_XP_CAP,
      remainingDailyCap,
      badgesCount: userBadges.length,
      recentTransactions: userTxs.slice(0, 10),
    });
  });

  app.get('/api/v1/gamification/transactions', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const userTxs = xpTransactionsByUserId.get(session.userId) || [];
    return reply.status(200).send({ transactions: userTxs });
  });

  app.get('/api/v1/gamification/badges', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const userBadges = userBadgesByUserId.get(session.userId) || [];
    const earnedBadgeMap = new Map(userBadges.map((ub) => [ub.badgeId, ub.awardedAt]));

    const allBadges = Array.from(badgesById.values()).map((b) => ({
      ...b,
      isEarned: earnedBadgeMap.has(b.id),
      awardedAt: earnedBadgeMap.get(b.id),
    }));

    return reply.status(200).send({ badges: allBadges });
  });

  app.get('/api/v1/gamification/leaderboard', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const query = GetLeaderboardQuerySchema.parse(req.query || {});

    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 3600 * 1000).toISOString();

    const records: LeaderboardUserRecord[] = [];
    for (const [userId, user] of usersById.entries()) {
      const gProfile = getOrCreateGamificationProfile(userId);
      const userProfile = profilesByUserId.get(userId);
      const displayName = userProfile?.fullName || user.email.split('@')[0];
      const badges = userBadgesByUserId.get(userId) || [];
      const txs = xpTransactionsByUserId.get(userId) || [];

      const weeklyXp = txs
        .filter((t) => t.createdAt >= sevenDaysAgo)
        .reduce((sum, t) => sum + t.amount, 0);

      records.push({
        userId,
        displayName,
        totalXp: gProfile.totalXp,
        level: gProfile.currentLevel,
        currentStreak: gProfile.currentStreak,
        badgesCount: badges.length,
        weeklyXp,
      });
    }

    const leaderboard = computeLeaderboard(records, query.period, query.limit);
    const fullLeaderboard = computeLeaderboard(records, query.period, records.length);
    const currentUserEntry = fullLeaderboard.find((e) => e.userId === session.userId);
    const currentUserRank = currentUserEntry ? currentUserEntry.rank : null;

    return reply.status(200).send({
      period: query.period,
      leaderboard,
      currentUserRank,
      totalParticipants: records.length,
    });
  });
}

export interface XpAwardInput {
  userId: string;
  amount: number;
  referenceType: string;
  referenceId: string;
  description?: string;
  /**
   * The server event is a real completion (a course finished), counted toward
   * badges even when no XP is paid (xpReward 0, or the daily cap is spent).
   */
  completion?: boolean;
}

export interface XpAwardOutcome {
  awarded: number;
  isDuplicate: boolean;
  isCapReached: boolean;
}

export interface XpAwarder {
  awardXp(input: XpAwardInput): Promise<XpAwardOutcome>;
  /** Award any badge the user now qualifies for; call it when a counted event happens. */
  evaluateBadges(userId: string): Promise<void>;
}

/**
 * The only way XP is issued (CF-31, CF-32, BR-25). Server events call it after
 * the thing that earns XP has happened (a course completed, a challenge
 * submitted); no client can name an amount. One award per (user, referenceType,
 * referenceId), 200 XP a day, and the gamification profile, badges and jobs
 * update together. Badges do not depend on XP being paid.
 */
export function createXpAwarder(deps: XpAwarderDeps): XpAwarder {
  const {
    dispatchJob,
    getOrCreateGamificationProfile,
    gamificationProfilesByUserId,
    badgesById,
    userBadgesByUserId,
    xpTransactionsByUserId,
    completionsByUserId,
    connectionsByUserId,
  } = deps;

  const evaluateBadges = async (userId: string): Promise<void> => {
    const profile = getOrCreateGamificationProfile(userId);
    const userBadges = userBadgesByUserId.get(userId) || [];
    const completions = Array.from(completionsByUserId.get(userId) ?? []);
    const newlyEligible = evaluateEligibleBadges(
      {
        totalXp: profile.totalXp,
        completedChallengesCount: completions.filter((c) => c.startsWith('challenge:')).length,
        completedCoursesCount: completions.filter((c) => c.startsWith('course:')).length,
        currentStreak: profile.currentStreak,
        connectionsCount: (connectionsByUserId.get(userId) || []).filter(
          (c) => c.status === 'accepted'
        ).length,
      },
      Array.from(badgesById.values()),
      userBadges.map((b) => b.badgeId)
    );
    if (newlyEligible.length === 0) return;

    const now = new Date().toISOString();
    for (const badge of newlyEligible) {
      userBadges.push({
        id: crypto.randomUUID(),
        userId,
        badgeId: badge.id,
        awardedAt: now,
      });
      await dispatchJob({
        type: 'gamification.badge.unlocked',
        payload: { userId, badgeId: badge.id, badgeSlug: badge.slug, badgeName: badge.name },
        enqueuedAt: now,
      });
    }
    userBadgesByUserId.set(userId, userBadges);
  };

  const awardXp = async (input: XpAwardInput): Promise<XpAwardOutcome> => {
    if (input.completion) {
      const set = completionsByUserId.get(input.userId) ?? new Set<string>();
      set.add(`${input.referenceType}:${input.referenceId}`);
      completionsByUserId.set(input.userId, set);
    }

    const profile = getOrCreateGamificationProfile(input.userId);
    const existingTxs = xpTransactionsByUserId.get(input.userId) || [];
    const result = processXpAward({
      userId: input.userId,
      amount: input.amount,
      referenceType: input.referenceType,
      referenceId: input.referenceId,
      description: input.description,
      profile,
      existingTransactions: existingTxs,
    });

    if (result.transaction && !result.isDuplicate) {
      existingTxs.unshift(result.transaction);
      xpTransactionsByUserId.set(input.userId, existingTxs);
      gamificationProfilesByUserId.set(input.userId, result.updatedProfile);
      await dispatchJob({
        type: 'gamification.xp.awarded',
        payload: {
          userId: input.userId,
          amount: result.awardedAmount,
          referenceType: input.referenceType,
          referenceId: input.referenceId,
        },
        enqueuedAt: result.transaction.createdAt,
      });
    }
    await evaluateBadges(input.userId);

    return {
      awarded: result.isDuplicate ? 0 : result.awardedAmount,
      isDuplicate: result.isDuplicate,
      isCapReached: result.isCapReached,
    };
  };

  return { awardXp, evaluateBadges };
}
