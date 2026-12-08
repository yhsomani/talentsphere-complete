/**
 * Erasure racing an in-flight salary write (CF-43, Codex review of #232).
 * The store is slow on purpose, so a submission is still awaiting its durable
 * write when erasure starts. Erasure must run after it and delete what it
 * wrote, and a submission queued behind erasure must be refused.
 */
import { describe, expect, it } from 'vitest';
import Fastify from 'fastify';
import type { SalaryReport } from '../../packages/domain/src/index.js';
import { registerSalaryRoutes } from '../../apps/api/src/salary-routes.js';
import type { SalaryStore } from '../../apps/api/src/storage/salary-store.js';

const USER = '11111111-1111-4111-8111-111111111111';

const body = (baseSalaryMinor: number) => ({
  jobTitle: 'Staff Engineer',
  standardizedRole: 'software engineer',
  seniorityLevel: 'senior',
  location: 'Berlin',
  countryCode: 'DE',
  currency: 'EUR',
  baseSalaryMinor,
  yearsOfExperience: 7,
});

function setup() {
  const rows = new Map<string, SalaryReport>();
  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
  const storage: { salaries: SalaryStore } = {
    salaries: {
      async loadAll() {
        return [...rows.values()];
      },
      async saveReport(r) {
        await sleep(40);
        rows.set(r.id, r);
      },
      async eraseUser(userId) {
        for (const [id, r] of rows) if (r.userId === userId) rows.delete(id);
      },
    },
  };
  const app = Fastify();
  const routes = registerSalaryRoutes(app, {
    extractUser: () => ({ userId: USER }) as never,
    auditLogs: { push() {} },
    storage,
  });
  return { app, rows, routes };
}

describe('Salary erasure serializes with in-flight writes', () => {
  it('deletes a report whose write was still in flight when erasure started', async () => {
    const { app, rows, routes } = setup();
    const submit = app.inject({
      method: 'POST',
      url: '/api/v1/salaries/reports',
      payload: body(9000000),
    });
    await new Promise((r) => setTimeout(r, 10)); // submission is now inside saveReport
    await routes.eraseUser(USER);
    expect((await submit).statusCode).toBe(201);
    expect(rows.size).toBe(0);
    const mine = await app.inject({ method: 'GET', url: '/api/v1/salaries/reports/my' });
    expect(mine.json().reports).toHaveLength(0);
  });

  it('refuses a submission that reaches the lock after erasure', async () => {
    const { app, rows, routes } = setup();
    const erase = routes.eraseUser(USER);
    const late = await app.inject({
      method: 'POST',
      url: '/api/v1/salaries/reports',
      payload: body(9000001),
    });
    await erase;
    expect(late.statusCode).not.toBe(201);
    expect(rows.size).toBe(0);
  });
});
