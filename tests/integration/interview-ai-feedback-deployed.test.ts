import Fastify from 'fastify';
import { describe, it, expect, vi } from 'vitest';
import {
  registerInterviewRoutes,
  type InterviewRouteDeps,
} from '../../apps/api/src/interview-routes.js';
import type { InterviewAssessment } from '../../packages/domain/src/index.js';

/** No AI provider is connected, so a deployed API must not store made-up feedback (GAP-344). */
async function requestFeedback(nodeEnv: string) {
  const app = Fastify();
  app.setErrorHandler((error, _req, reply) =>
    reply.status(500).send({ code: (error as { code?: string }).code })
  );
  const saveAiFeedback = vi.fn(async () => undefined);
  const routes = registerInterviewRoutes(app, {
    storage: { interviews: { saveAiFeedback } },
    extractUser: () => ({ userId: 'interviewer', roles: ['recruiter'] }),
    memberMay: () => true,
    persist: async () => undefined,
    auditLogs: { push: () => undefined },
    nodeEnv,
    profilesByUserId: new Map(),
    profilesById: new Map(),
    orgMembershipsByUserId: new Map(),
    applicationsById: new Map(),
    jobsById: new Map(),
  } as unknown as InterviewRouteDeps);
  routes.hydrate({
    questions: [],
    assessments: [
      { id: 'a1', orgId: 'org', interviewerUserId: 'interviewer', candidateProfileId: 'c1' },
    ] as unknown as InterviewAssessment[],
    scorecards: [],
    aiFeedbacks: [],
  });
  const res = await app.inject({
    method: 'POST',
    url: '/api/v1/interviews/assessments/a1/ai-feedback',
  });
  await app.close();
  return { res, saveAiFeedback };
}

describe('Integration: AI interview feedback in a deployed API (GAP-344)', () => {
  it.each(['staging', 'production'])('refuses in %s and stores nothing', async (nodeEnv) => {
    const { res, saveAiFeedback } = await requestFeedback(nodeEnv);
    expect(res.json().code).toBe('SERVICE_UNAVAILABLE');
    expect(saveAiFeedback).not.toHaveBeenCalled();
  });

  it('still answers with the local simulation in development', async () => {
    const { res, saveAiFeedback } = await requestFeedback('development');
    expect(res.statusCode).toBe(200);
    expect(saveAiFeedback).toHaveBeenCalledOnce();
  });
});
