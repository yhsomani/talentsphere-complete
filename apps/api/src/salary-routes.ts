/**
 * Salary intelligence and compensation benchmarks (F-86, BR-177..BR-183).
 * Moved out of server.ts (ADR-022, plan TS-12). Reports are durable (CF-43):
 * every write goes to `storage.salaries` first, then to the read-model Maps
 * these routes own; `hydrate` rebuilds the Maps at boot and `eraseUser`
 * removes a user's reports on account erasure.
 */
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import {
  createSalaryReport,
  DomainError,
  queryCompanySalarySummary,
  querySalaryBenchmark,
  withdrawSalaryReport,
  type AuthPayload,
  type SalaryReport,
} from '@talentsphere/domain';
import { SalaryBenchmarkQuerySchema, SubmitSalaryReportInputSchema } from '@talentsphere/contracts';
import type { Storage } from './storage/index.js';

export interface SalaryRouteDeps {
  extractUser(req: FastifyRequest): AuthPayload;
  auditLogs: { push(entry: unknown): void };
  storage: Pick<Storage, 'salaries'>;
}

export interface SalaryRoutes {
  hydrate(reports: SalaryReport[]): void;
  eraseUser(userId: string): Promise<void>;
}

export function registerSalaryRoutes(app: FastifyInstance, deps: SalaryRouteDeps): SalaryRoutes {
  const { extractUser, auditLogs, storage } = deps;
  const salaryReportsById = new Map<string, SalaryReport>();
  const salaryReportsByUserId = new Map<string, SalaryReport[]>();

  // The durable write is an await between the daily-limit check and the Map
  // update, so two submissions could both pass the check. One chain per user,
  // in this process, keeps check and write together.
  const userLocks = new Map<string, Promise<unknown>>();
  const erasedUserIds = new Set<string>();
  const lockedByUser = async <R>(userId: string, fn: () => Promise<R>): Promise<R> => {
    const previous = userLocks.get(userId) ?? Promise.resolve();
    const run = previous.catch(() => undefined).then(fn);
    const tail = run.catch(() => undefined);
    userLocks.set(userId, tail);
    try {
      return await run;
    } finally {
      if (userLocks.get(userId) === tail) userLocks.delete(userId);
    }
  };

  app.post('/api/v1/salaries/reports', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const input = SubmitSalaryReportInputSchema.parse(req.body);

    const report = await lockedByUser(session.userId, async () => {
      if (erasedUserIds.has(session.userId)) {
        throw new DomainError('FORBIDDEN', 'This account has been erased.');
      }
      const userReports = salaryReportsByUserId.get(session.userId) || [];
      const today = new Date().toISOString().slice(0, 10);
      const reportsToday = userReports.filter((r) => r.createdAt.startsWith(today));
      if (reportsToday.length >= 5) {
        throw new DomainError(
          'RATE_LIMIT_EXCEEDED',
          'Daily salary submission limit reached (5 submissions/day).'
        );
      }

      const existingRoleReports = Array.from(salaryReportsById.values()).filter(
        (r) =>
          r.standardizedRole === input.standardizedRole.toLowerCase() &&
          r.seniorityLevel === input.seniorityLevel
      );

      const report = createSalaryReport({
        userId: session.userId,
        jobTitle: input.jobTitle,
        standardizedRole: input.standardizedRole,
        seniorityLevel: input.seniorityLevel,
        location: input.location,
        countryCode: input.countryCode,
        workMode: input.workMode,
        currency: input.currency,
        baseSalaryMinor: input.baseSalaryMinor,
        bonusMinor: input.bonusMinor,
        equityAnnualMinor: input.equityAnnualMinor,
        yearsOfExperience: input.yearsOfExperience,
        companyName: input.companyName,
        companySize: input.companySize,
        industry: input.industry,
        verificationType: input.verificationType,
        existingRoleReports,
      });

      await storage.salaries.saveReport(report);
      salaryReportsById.set(report.id, report);
      userReports.push(report);
      salaryReportsByUserId.set(session.userId, userReports);
      return report;
    });

    auditLogs.push({
      event: 'salary_report.submitted',
      actorId: session.userId,
      targetId: report.id,
      metadata: {
        role: report.standardizedRole,
        level: report.seniorityLevel,
        status: report.status,
      },
      timestamp: new Date().toISOString(),
    });

    return reply.status(201).send({
      message: 'Salary report submitted successfully.',
      report,
    });
  });

  app.get('/api/v1/salaries/reports/my', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const reports = salaryReportsByUserId.get(session.userId) || [];
    return reply.status(200).send({ reports });
  });

  app.delete(
    '/api/v1/salaries/reports/:id',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;

      const report = salaryReportsById.get(id);
      if (!report) {
        throw new DomainError('NOT_FOUND', `Salary report with ID ${id} not found.`);
      }

      const withdrawn = await lockedByUser(session.userId, async () => {
        // Re-read inside the lock: a concurrent withdrawal or erasure may have won.
        const current = salaryReportsById.get(id);
        if (!current) throw new DomainError('NOT_FOUND', `Salary report with ID ${id} not found.`);
        const next = withdrawSalaryReport(current, session.userId);
        await storage.salaries.saveReport(next);
        salaryReportsById.set(next.id, next);
        const userReports = salaryReportsByUserId.get(session.userId) || [];
        const idx = userReports.findIndex((r) => r.id === next.id);
        if (idx >= 0) userReports[idx] = next;
        return next;
      });

      auditLogs.push({
        event: 'salary_report.withdrawn',
        actorId: session.userId,
        targetId: withdrawn.id,
        timestamp: new Date().toISOString(),
      });

      return reply.status(200).send({
        message: 'Salary report withdrawn successfully (BR-181).',
        report: withdrawn,
      });
    }
  );

  app.get('/api/v1/salaries/benchmarks', async (req: FastifyRequest, reply: FastifyReply) => {
    const query = SalaryBenchmarkQuerySchema.parse(req.query || {});
    const allReports = Array.from(salaryReportsById.values());

    const result = querySalaryBenchmark(
      allReports,
      {
        role: query.role,
        level: query.level,
        location: query.location,
        currency: query.currency,
      },
      query.minCohortSize
    );

    return reply.status(200).send(result);
  });

  app.get(
    '/api/v1/salaries/company/:companyName',
    async (req: FastifyRequest<{ Params: { companyName: string } }>, reply: FastifyReply) => {
      const { companyName } = req.params;
      const allReports = Array.from(salaryReportsById.values());

      const result = queryCompanySalarySummary(allReports, companyName, 3);
      return reply.status(200).send(result);
    }
  );

  return {
    hydrate(reports) {
      for (const r of reports) {
        salaryReportsById.set(r.id, r);
        const list = salaryReportsByUserId.get(r.userId) || [];
        list.push(r);
        salaryReportsByUserId.set(r.userId, list);
      }
    },
    async eraseUser(userId) {
      // Same lock as the writes: an in-flight submit finishes first and is then
      // deleted; one queued behind us is refused by the erased-user check.
      await lockedByUser(userId, async () => {
        erasedUserIds.add(userId);
        await storage.salaries.eraseUser(userId);
        for (const r of salaryReportsByUserId.get(userId) || []) salaryReportsById.delete(r.id);
        salaryReportsByUserId.delete(userId);
      });
    },
  };
}
