/**
 * Skill supply and demand forecasting (F-151, F-84, F-86, F-97). Moved out of
 * server.ts with no behaviour change (ADR-022, plan TS-12). The market-signal and
 * forecast Maps are read by nothing else in server.ts, so this module owns them.
 */
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import {
  assertPlatformAdmin,
  computeSkillForecast,
  DomainError,
  rankTopEmergingSkills,
  recordSkillMarketSignal,
  type AuthPayload,
  type Skill,
  type SkillForecast,
  type SkillMarketSignal,
} from '@talentsphere/domain';
import {
  GenerateSkillForecastInputSchema,
  QuerySkillForecastInputSchema,
  RecordSkillMarketSignalInputSchema,
  TopEmergingSkillsQuerySchema,
} from '@talentsphere/contracts';

export interface SkillForecastRouteDeps {
  extractUser(req: FastifyRequest): AuthPayload;
  dispatchJob(event: {
    type: string;
    payload: Record<string, unknown>;
    enqueuedAt?: string;
  }): Promise<void>;
  skillsById: ReadonlyMap<string, Skill>;
}

export function registerSkillForecastRoutes(
  app: FastifyInstance,
  deps: SkillForecastRouteDeps
): void {
  const { extractUser, dispatchJob, skillsById } = deps;
  const skillMarketSignalsBySkillId = new Map<string, SkillMarketSignal[]>();
  const skillForecastsBySkillId = new Map<string, SkillForecast>();

  // No market signals are pre-loaded: a forecast exists only for a skill that has
  // recorded signals. Nothing here invents demand, candidate or salary figures.

  // 1. Get Top Emerging Skills (trajectory & scarcity ranking)
  app.get(
    '/api/v1/skills/forecast/top-growth',
    async (req: FastifyRequest, reply: FastifyReply) => {
      const query = TopEmergingSkillsQuerySchema.parse(req.query);
      const limit = query.limit ?? 10;

      const skillsWithForecasts: Array<{
        skillId: string;
        skillName: string;
        forecast: SkillForecast;
      }> = [];

      for (const skill of skillsById.values()) {
        const signals = skillMarketSignalsBySkillId.get(skill.id) || [];
        // A skill with no recorded market data has no forecast to rank.
        if (signals.length === 0) continue;

        let forecast = skillForecastsBySkillId.get(skill.id);
        if (!forecast) {
          forecast = computeSkillForecast({
            skillId: skill.id,
            signals,
            forecastHorizonMonths: 12,
            skillCategory: skill.category,
          });
          skillForecastsBySkillId.set(skill.id, forecast);
        }

        skillsWithForecasts.push({
          skillId: skill.id,
          skillName: skill.name,
          forecast,
        });
      }

      const ranked = rankTopEmergingSkills(skillsWithForecasts, limit);

      return reply.status(200).send({
        topEmergingSkills: ranked,
        total: ranked.length,
      });
    }
  );

  // 2. Record Real-time Labor Market Signal for a Skill
  app.post(
    '/api/v1/skills/:skillId/market-signals',
    async (req: FastifyRequest<{ Params: { skillId: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      // Signals feed the public forecasts, so only the platform may supply them:
      // any signed-in account could otherwise move a skill's demand and salary figures.
      assertPlatformAdmin(session.roles);
      const { skillId } = req.params;

      const skill = skillsById.get(skillId);
      if (!skill) {
        throw new DomainError('NOT_FOUND', `Skill with ID "${skillId}" not found.`);
      }

      const input = RecordSkillMarketSignalInputSchema.parse(req.body);

      const signal = recordSkillMarketSignal({
        skillId,
        demandPostingsCount: input.demandPostingsCount,
        activeCandidatesCount: input.activeCandidatesCount,
        avgSalaryOffered: input.avgSalaryOffered,
        geographicRegion: input.geographicRegion,
        industry: input.industry,
      });

      const list = skillMarketSignalsBySkillId.get(skillId) || [];
      list.push(signal);
      skillMarketSignalsBySkillId.set(skillId, list);

      // Invalidate cached forecast so subsequent reads compute fresh metrics
      skillForecastsBySkillId.delete(skillId);

      await dispatchJob({
        type: 'skill.market_signal_recorded',
        payload: {
          signalId: signal.id,
          skillId,
          demandPostingsCount: signal.demandPostingsCount,
          activeCandidatesCount: signal.activeCandidatesCount,
          recordedByUserId: session.userId,
        },
        enqueuedAt: signal.recordedAt,
      });

      return reply.status(201).send({
        message: 'Skill market signal recorded successfully.',
        signal,
      });
    }
  );

  // 3. Query 12-Month (or custom) Skill Supply/Demand Forecast
  app.get(
    '/api/v1/skills/:skillId/forecast',
    async (req: FastifyRequest<{ Params: { skillId: string } }>, reply: FastifyReply) => {
      const { skillId } = req.params;

      const skill = skillsById.get(skillId);
      if (!skill) {
        throw new DomainError('NOT_FOUND', `Skill with ID "${skillId}" not found.`);
      }

      const query = QuerySkillForecastInputSchema.parse(req.query);
      const horizon = query.forecastHorizonMonths ?? 12;

      const signals = skillMarketSignalsBySkillId.get(skillId) || [];
      if (signals.length === 0) {
        throw new DomainError('NOT_FOUND', 'No market data has been recorded for this skill yet.');
      }

      const prevForecast = skillForecastsBySkillId.get(skillId);
      const forecast = computeSkillForecast({
        skillId,
        signals,
        forecastHorizonMonths: horizon,
        skillCategory: skill.category,
        previousForecast: prevForecast,
      });

      skillForecastsBySkillId.set(skillId, forecast);

      return reply.status(200).send({
        skillId,
        skillName: skill.name,
        category: skill.category,
        forecast,
      });
    }
  );

  // 4. Generate/Recompute Skill Forecast (Admin / Recruiter / On-demand)
  app.post(
    '/api/v1/skills/:skillId/forecast/generate',
    async (req: FastifyRequest<{ Params: { skillId: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      // Recomputing replaces the cached forecast everyone reads (route comment: Admin / Recruiter).
      if (
        !session.roles.some((r) => ['platform_admin', 'recruiter', 'hiring_manager'].includes(r))
      ) {
        throw new DomainError(
          'FORBIDDEN',
          'Only recruiters and platform admins can regenerate forecasts.'
        );
      }
      const { skillId } = req.params;

      const skill = skillsById.get(skillId);
      if (!skill) {
        throw new DomainError('NOT_FOUND', `Skill with ID "${skillId}" not found.`);
      }

      const input = GenerateSkillForecastInputSchema.parse(req.body);

      const signals = skillMarketSignalsBySkillId.get(skillId) || [];
      if (signals.length === 0) {
        throw new DomainError('NOT_FOUND', 'No market data has been recorded for this skill yet.');
      }

      const prevForecast = skillForecastsBySkillId.get(skillId);
      const forecast = computeSkillForecast({
        skillId,
        signals,
        forecastHorizonMonths: input.forecastHorizonMonths,
        skillCategory: input.skillCategory || skill.category,
        prerequisiteDepth: input.prerequisiteDepth,
        previousForecast: prevForecast,
      });

      skillForecastsBySkillId.set(skillId, forecast);

      await dispatchJob({
        type: 'skill.forecast_generated',
        payload: {
          skillId,
          horizonMonths: forecast.forecastHorizonMonths,
          demandGrowthPct: forecast.demandGrowthPct,
          scarcityIndex: forecast.scarcityIndex,
          generatedByUserId: session.userId,
        },
        enqueuedAt: forecast.generatedAt,
      });

      return reply.status(201).send({
        message: 'Skill forecast generated successfully.',
        skillId,
        skillName: skill.name,
        forecast,
      });
    }
  );
}
