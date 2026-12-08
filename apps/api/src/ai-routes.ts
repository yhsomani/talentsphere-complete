/**
 * Central AI gateway and career assistant (F-11, SSOT section 16). Moved out
 * of server.ts with no behaviour change (ADR-022, plan TS-12). The
 * conversation, message and usage-meter Maps stay owned by server.ts because
 * account erasure clears them; these routes update them in place, as before.
 */
import crypto from 'node:crypto';
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import {
  aiQuotaForEntitlements,
  aiTierForPlan,
  assertAIAssistanceAllowed,
  assertWithinAIQuota,
  createAIConversationEntity,
  DomainError,
  estimateTokens,
  generateCareerAssistantResponse,
  sanitizePromptInput,
  type AIConversation,
  type AIMessage,
  type AITier,
  type AIUsageMeter,
  type AssessmentSession,
  type AuthPayload,
  type Entitlements,
  type Skill,
  type SkillFreshnessRecord,
} from '@talentsphere/domain';
import { AIChatInputSchema, CreateAIConversationInputSchema } from '@talentsphere/contracts';

export interface AiRouteDeps {
  extractUser(req: FastifyRequest): AuthPayload;
  dispatchJob(event: {
    type: string;
    payload: Record<string, unknown>;
    enqueuedAt?: string;
  }): Promise<void>;
  currentEntitlements(userId: string): Promise<Entitlements>;
  /** The user's settings, read through the durable store; `undefined` when none were saved. */
  readSettings(userId: string): Promise<{ aiDataUsageConsent: boolean } | undefined>;
  profilesByUserId: ReadonlyMap<string, { id: string }>;
  assessmentSessionsByCandidateId: ReadonlyMap<string, AssessmentSession[]>;
  skillFreshnessByCandidateId: ReadonlyMap<string, Map<string, SkillFreshnessRecord>>;
  skillsById: ReadonlyMap<string, Skill>;
  aiConversationsById: Map<string, AIConversation>;
  aiConversationsByUserId: Map<string, AIConversation[]>;
  aiMessagesByConversationId: Map<string, AIMessage[]>;
  aiUsageMetersByUserAndDate: Map<string, AIUsageMeter>;
}

export function registerAiRoutes(app: FastifyInstance, deps: AiRouteDeps): void {
  const {
    extractUser,
    dispatchJob,
    currentEntitlements,
    readSettings,
    profilesByUserId,
    assessmentSessionsByCandidateId,
    skillFreshnessByCandidateId,
    skillsById,
    aiConversationsById,
    aiConversationsByUserId,
    aiMessagesByConversationId,
    aiUsageMetersByUserAndDate,
  } = deps;

  const getOrCreateAIUsageMeter = (userId: string, tier: AITier = 'free'): AIUsageMeter => {
    const periodDate = new Date().toISOString().slice(0, 10);
    const key = `${userId}:${periodDate}`;
    let meter = aiUsageMetersByUserAndDate.get(key);
    if (!meter) {
      meter = {
        id: crypto.randomUUID(),
        userId,
        periodDate,
        tokensConsumed: 0,
        requestsCount: 0,
        tier,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      aiUsageMetersByUserAndDate.set(key, meter);
    }
    return meter;
  };

  app.post('/api/v1/ai/conversations', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const input = CreateAIConversationInputSchema.parse(req.body || {});

    const conversation = createAIConversationEntity(session.userId, input.title, input.purpose);
    aiConversationsById.set(conversation.id, conversation);

    const userConvs = aiConversationsByUserId.get(session.userId) || [];
    userConvs.unshift(conversation);
    aiConversationsByUserId.set(session.userId, userConvs);

    return reply.status(201).send({ conversation });
  });

  app.get('/api/v1/ai/conversations', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const conversations = aiConversationsByUserId.get(session.userId) || [];
    return reply.status(200).send({ conversations });
  });

  app.get(
    '/api/v1/ai/conversations/:id',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;

      const conversation = aiConversationsById.get(id);
      if (!conversation) {
        throw new DomainError('NOT_FOUND', `Conversation with ID "${id}" not found.`);
      }

      if (conversation.userId !== session.userId) {
        throw new DomainError('FORBIDDEN', 'Access denied to conversation.');
      }

      const messages = aiMessagesByConversationId.get(id) || [];
      return reply.status(200).send({ conversation, messages });
    }
  );

  app.post('/api/v1/ai/career-assistant/chat', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const profile = profilesByUserId.get(session.userId);

    // 1. Mandatory server-side assessment session AI prohibition (SSOT Section D, TRD Section 7)
    if (profile) {
      const activeSessions = (assessmentSessionsByCandidateId.get(profile.id) || []).filter(
        (s) => s.status === 'in_progress'
      );
      assertAIAssistanceAllowed(activeSessions);
    }

    const input = AIChatInputSchema.parse(req.body);

    // 2. Context Firewall & Prompt Injection Defense (WIT-007, APP_FLOW.md)
    const { sanitized } = sanitizePromptInput(input.prompt);

    // 3. Entitlement Quota Check (SSOT Section 16.4: Free-User Cost Invariant)
    // The quota follows the stored, Stripe-verified subscription, never a client hint.
    const entitlements = await currentEntitlements(session.userId);
    const meter = getOrCreateAIUsageMeter(session.userId, aiTierForPlan(entitlements.planTier));
    meter.tier = aiTierForPlan(entitlements.planTier);
    const requestedTokens = estimateTokens(input.prompt);
    assertWithinAIQuota(meter, requestedTokens, aiQuotaForEntitlements(entitlements));

    // 4. Conversation Management
    let conversation: AIConversation;
    if (input.conversationId) {
      const existing = aiConversationsById.get(input.conversationId);
      if (!existing) {
        throw new DomainError(
          'NOT_FOUND',
          `Conversation with ID "${input.conversationId}" not found.`
        );
      }
      if (existing.userId !== session.userId) {
        throw new DomainError('FORBIDDEN', 'Access denied to conversation.');
      }
      conversation = existing;
    } else {
      conversation = createAIConversationEntity(session.userId, input.prompt.slice(0, 30));
      aiConversationsById.set(conversation.id, conversation);
      const userConvs = aiConversationsByUserId.get(session.userId) || [];
      userConvs.unshift(conversation);
      aiConversationsByUserId.set(session.userId, userConvs);
    }

    // 5. Store user message
    const userMsg: AIMessage = {
      id: crypto.randomUUID(),
      conversationId: conversation.id,
      senderRole: 'user',
      content: input.prompt,
      sanitizedContent: sanitized,
      tokensUsed: requestedTokens,
      model: 'talentsphere-career-v1',
      createdAt: new Date().toISOString(),
    };

    const convMessages = aiMessagesByConversationId.get(conversation.id) || [];
    convMessages.push(userMsg);

    // 6. Generate AI response with advisory provenance
    // The user's real skills: the freshness records keyed by profile id (C-19).
    // Profile data reaches the assistant only with the user's consent
    // ("Allow TalentSphere AI to use my profile data", default off; CF-35).
    const ownProfileId = profilesByUserId.get(session.userId)?.id;
    const consented = (await readSettings(session.userId))?.aiDataUsageConsent === true;
    const candidateSkills = consented
      ? [...(skillFreshnessByCandidateId.get(ownProfileId ?? '')?.values() ?? [])]
          .map((record) => skillsById.get(record.skillId)?.name)
          .filter((name): name is string => Boolean(name))
      : undefined; // no consent: the assistant must not claim the profile is empty
    const aiResult = generateCareerAssistantResponse({
      conversationId: conversation.id,
      prompt: input.prompt,
      candidateSkills,
    });

    convMessages.push(aiResult.message);
    aiMessagesByConversationId.set(conversation.id, convMessages);
    conversation.updatedAt = new Date().toISOString();

    // 7. Update usage meter
    meter.tokensConsumed += aiResult.provenance.tokensUsed;
    meter.requestsCount += 1;
    meter.updatedAt = new Date().toISOString();

    // 8. Enqueue async worker job for interaction telemetry
    await dispatchJob({
      type: 'ai.interaction.logged',
      payload: {
        userId: session.userId,
        conversationId: conversation.id,
        tokensUsed: aiResult.provenance.tokensUsed,
      },
      enqueuedAt: new Date().toISOString(),
    });

    return reply.status(200).send({
      conversationId: conversation.id,
      message: aiResult.message,
      provenance: aiResult.provenance,
    });
  });

  app.get('/api/v1/ai/usage', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const entitlements = await currentEntitlements(session.userId);
    const meter = getOrCreateAIUsageMeter(session.userId, aiTierForPlan(entitlements.planTier));
    meter.tier = aiTierForPlan(entitlements.planTier);
    return reply.status(200).send({
      usage: meter,
      limits: aiQuotaForEntitlements(entitlements),
    });
  });
}
