import { afterEach, describe, expect, it } from 'vitest';
import Fastify, { type FastifyInstance } from 'fastify';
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

const opened: Array<{ app: FastifyInstance; gates: Array<{ release(): void }> }> = [];

afterEach(async () => {
  // Release every gate even when an assertion failed, so a failure reports
  // the assertion and not a five-second timeout; then close the app.
  for (const entry of opened.splice(0)) {
    for (const gate of entry.gates) gate.release();
    await entry.app.close();
  }
});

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
  // What the database holds: one row per candidate and skill, as the store keeps it.
  const rows = new Map<string, SkillFreshnessRecord>();
  const saves: SkillFreshnessRecord[] = [];
  const gates: Array<{ release(): void }> = [];
  const store = {
    gate: undefined as Promise<void> | undefined,
    entered: deferred(), // resolves when a write has reached the store
    async loadAll() {
      return [];
    },
    async eraseCandidate(candidateId: string) {
      for (const [key, row] of rows) if (row.candidateId === candidateId) rows.delete(key);
    },
    async save(r: SkillFreshnessRecord) {
      store.entered.release();
      if (store.gate) await store.gate;
      saves.push(r);
      rows.set(`${r.candidateId}:${r.skillId}`, r);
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
  opened.push({ app, gates });
  return { app, store, gates, byCandidate, rows, saves, startedAt: Date.now() };
}

/** Holds the store's next write until the returned gate is released. */
function holdWrites(store: { gate: Promise<void> | undefined }, gates: Array<{ release(): void }>) {
  const gate = deferred();
  gates.push(gate);
  store.gate = gate.promise;
  return gate;
}

const reverify = (app: FastifyInstance) =>
  app.inject({
    method: 'POST',
    url: `/api/v1/skills/${SKILL_ID}/reverify`,
    headers: { 'x-user': USER_ID },
    payload: { source: 'self_attestation' },
  });

const register = (app: FastifyInstance) =>
  app.inject({
    method: 'POST',
    url: '/api/v1/skills/freshness',
    headers: { 'x-user': USER_ID },
    payload: { skillId: SKILL_ID, category: 'fast_changing' },
  });

const refreshAll = (app: FastifyInstance) =>
  app.inject({
    method: 'POST',
    url: '/api/v1/skills/freshness/refresh-all',
    headers: { 'x-user': 'admin-1', 'x-roles': 'platform_admin' },
  });

describe('Skill freshness writes are one at a time per record (GAP-212)', () => {
  it('refresh-all skips a record whose write is in flight instead of overwriting it', async () => {
    const { app, store, gates, byCandidate, saves, startedAt } = build();
    const gate = holdWrites(store, gates);

    const reverifying = reverify(app); // takes the record, then waits in the store
    await store.entered.promise;

    const refreshed = await refreshAll(app);
    expect(refreshed.statusCode).toBe(200);
    expect(JSON.parse(refreshed.body).skipped).toBe(1);

    gate.release();
    expect((await reverifying).statusCode).toBe(200);

    expect(saves).toHaveLength(1); // only the re-verify was written
    const held = byCandidate.get(PROFILE_ID)!.get(SKILL_ID)!;
    expect(new Date(held.updatedAt).getTime()).toBeGreaterThanOrEqual(startedAt);
    expect(held).toEqual(saves[0]); // Map and store agree
  });

  it('refresh-all goes on after a record that cannot be saved, and counts it', async () => {
    const { app, store, byCandidate } = build();
    const records = byCandidate.get(PROFILE_ID)!;
    const first = records.get(SKILL_ID)!;
    records.set('skill-sql', { ...first, id: 'rec-2', skillId: 'skill-sql' });
    const save = store.save;
    store.save = async (r) => {
      if (r.skillId === SKILL_ID) throw new Error('connection lost');
      return save(r);
    };

    const refreshed = await refreshAll(app);
    expect(refreshed.statusCode).toBe(200);
    expect(refreshed.json()).toMatchObject({ skipped: 0, failed: 1 });
    expect(records.get(SKILL_ID)).toBe(first); // still what the store holds
    expect(records.get('skill-sql')!.updatedAt).not.toBe(first.updatedAt);
  });

  it('refuses a second re-verify of the same skill while the first is writing', async () => {
    const { app, store, gates, byCandidate, saves } = build();
    const gate = holdWrites(store, gates);

    const first = reverify(app);
    await store.entered.promise;
    const second = await reverify(app);
    expect(second.statusCode).toBe(409);

    gate.release();
    expect((await first).statusCode).toBe(200);
    expect(saves).toHaveLength(1);
    expect(byCandidate.get(PROFILE_ID)!.get(SKILL_ID)).toEqual(saves[0]);
  });

  it('refuses a second register of the same skill while the first is writing', async () => {
    const { app, store, gates, saves } = build();
    const gate = holdWrites(store, gates);

    const first = register(app);
    await store.entered.promise;
    const second = await register(app);
    expect(second.statusCode).toBe(409);

    gate.release();
    expect((await first).statusCode).toBe(201);
    expect(saves).toHaveLength(1);
  });

  it('refresh-all still recomputes records nobody is writing', async () => {
    const { app, saves } = build();
    const refreshed = await refreshAll(app);
    expect(refreshed.statusCode).toBe(200);
    expect(JSON.parse(refreshed.body).skipped).toBe(0);
    expect(saves).toHaveLength(1);
  });

  // Account erasure deletes the candidate's rows, then their Map entry. A
  // refresh-all that had already started its write used to put the row back,
  // so an erased person's freshness data reappeared in the database.
  it('does not leave an erased candidate’s freshness row behind after a racing refresh-all', async () => {
    const { app, store, gates, byCandidate, rows } = build();
    // Seed the row the way a real save would have left it.
    rows.set(`${PROFILE_ID}:${SKILL_ID}`, byCandidate.get(PROFILE_ID)!.get(SKILL_ID)!);
    const gate = holdWrites(store, gates);

    const refreshing = refreshAll(app);
    await store.entered.promise; // refresh-all is now inside its write

    // Erasure, in the order server.ts runs it: store first, then the Map.
    await store.eraseCandidate(PROFILE_ID);
    byCandidate.delete(PROFILE_ID);

    gate.release();
    expect((await refreshing).statusCode).toBe(200);
    expect(rows.size).toBe(0);
    expect(byCandidate.has(PROFILE_ID)).toBe(false);
  });
});
