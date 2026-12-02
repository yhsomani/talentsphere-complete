import { describe, expect, it } from 'vitest';
import Fastify from 'fastify';
import type { SkillFreshnessRecord } from '../../packages/domain/src/index.js';
import { registerSkillFreshnessRoutes } from '../../apps/api/src/skill-freshness-routes.js';

// GAP-212: skill freshness writes SQL then the Map. `refresh-all` used to hold
// a record across its database write, so a re-verify that landed in between
// was overwritten with the older record. The store here pauses mid-write so
// the overlap is exact, not a matter of timing.
const PROFILE_ID = 'profile-1';
const USER_ID = 'user-1';
const SKILL_ID = 'skill-ts';

const deferred = () => {
  let release!: () => void;
  const promise = new Promise<void>((resolve) => (release = resolve));
  return { promise, release };
};

function build() {
  const old = new Date(Date.now() - 2 * 365 * 24 * 3600 * 1000).toISOString();
  const record: SkillFreshnessRecord = {
    id: 'rec-1',
    candidateId: PROFILE_ID,
    skillId: SKILL_ID,
    category: 'fast_changing',
    lastVerifiedAt: old,
    freshnessScore: 10,
    freshnessBand: 'expired',
    isDemoted: true,
    verificationSource: 'evidence',
    createdAt: old,
    updatedAt: old,
  };
  const byCandidate = new Map<string, Map<string, SkillFreshnessRecord>>([
    [PROFILE_ID, new Map([[SKILL_ID, record]])],
  ]);
  const saves: SkillFreshnessRecord[] = [];
  const entered = deferred(); // resolves when a write has reached the store
  const store = {
    gate: undefined as Promise<void> | undefined,
    entered,
    async loadAll() {
      return [];
    },
    async eraseCandidate() {},
    async save(r: SkillFreshnessRecord) {
      entered.release();
      if (store.gate) await store.gate;
      saves.push(r);
    },
  };
  const app = Fastify();
  app.setErrorHandler((error, _req, reply) => {
    // The routes throw the compiled package's DomainError, a different class
    // from the source one, so read its code instead of using instanceof.
    const code = (error as { code?: string }).code ?? 'INTERNAL';
    return reply.status(code === 'CONFLICT' ? 409 : 500).send({ code });
  });
  registerSkillFreshnessRoutes(app, {
    storage: { skillFreshness: store },
    extractUser: (req) =>
      ({
        userId: req.headers['x-user'] as string,
        roles: String(req.headers['x-roles'] ?? '')
          .split(',')
          .filter(Boolean),
      }) as never,
    orgIdsWhere: () => new Set<string>(),
    auditLogs: { push() {} },
    skillFreshnessByCandidateId: byCandidate,
    profilesByUserId: new Map([[USER_ID, { id: PROFILE_ID }]]),
    profilesById: new Map([[PROFILE_ID, { userId: USER_ID }]]),
    skillsById: new Map([[SKILL_ID, {} as never]]),
    applicationsByCandidateId: new Map(),
    jobsById: new Map(),
  });
  return { app, store, byCandidate, saves, startedAt: Date.now() };
}

const reverify = (app: ReturnType<typeof build>['app']) =>
  app.inject({
    method: 'POST',
    url: `/api/v1/skills/${SKILL_ID}/reverify`,
    headers: { 'x-user': USER_ID },
    payload: { source: 'certification' },
  });

describe('Skill freshness writes are one at a time per record (GAP-212)', () => {
  it('refresh-all skips a record whose write is in flight instead of overwriting it', async () => {
    const { app, store, byCandidate, saves, startedAt } = build();
    const gate = deferred();
    store.gate = gate.promise;

    const reverifying = reverify(app); // takes the record, then waits in the store
    await store.entered.promise;

    const refreshed = await app.inject({
      method: 'POST',
      url: '/api/v1/skills/freshness/refresh-all',
      headers: { 'x-user': 'admin-1', 'x-roles': 'platform_admin' },
    });
    expect(refreshed.statusCode).toBe(200);
    expect(JSON.parse(refreshed.body).skipped).toBe(1);

    gate.release();
    expect((await reverifying).statusCode).toBe(200);

    expect(saves).toHaveLength(1); // only the re-verify was written
    const held = byCandidate.get(PROFILE_ID)!.get(SKILL_ID)!;
    expect(new Date(held.lastVerifiedAt).getTime()).toBeGreaterThanOrEqual(startedAt);
    expect(held).toEqual(saves[0]); // Map and store agree
  });

  it('refuses a second re-verify of the same skill while the first is writing', async () => {
    const { app, store, byCandidate, saves } = build();
    const gate = deferred();
    store.gate = gate.promise;

    const first = reverify(app);
    await store.entered.promise;
    const second = await reverify(app);
    expect(second.statusCode).toBe(409);

    gate.release();
    expect((await first).statusCode).toBe(200);
    expect(saves).toHaveLength(1);
    expect(byCandidate.get(PROFILE_ID)!.get(SKILL_ID)).toEqual(saves[0]);
  });

  it('refresh-all still recomputes records nobody is writing', async () => {
    const { app, saves } = build();
    const refreshed = await app.inject({
      method: 'POST',
      url: '/api/v1/skills/freshness/refresh-all',
      headers: { 'x-user': 'admin-1', 'x-roles': 'platform_admin' },
    });
    expect(refreshed.statusCode).toBe(200);
    expect(JSON.parse(refreshed.body).skipped).toBe(0);
    expect(saves).toHaveLength(1);
  });
});
