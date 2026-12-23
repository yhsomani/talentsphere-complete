/**
 * The skill catalogue and its relations (F-84), and the readers of the
 * skill-signal ledger (plan TS-07, TS-13): the skill profile, the explained
 * job match and the career goal. Moved out of server.ts with
 * no behaviour change (ADR-022, plan TS-12); the shared read model is passed
 * in, so these routes see exactly what they saw before.
 */
import crypto from 'node:crypto';
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import {
  createSkillRelationship,
  DomainError,
  explainSkillMatch,
  isPlatformAdmin,
  normalizeGoalTitle,
  planCareerGoal,
  traverseSkillGraph,
  type AuthPayload,
  type Evidence,
  type Job,
  type OrgAction,
  type Skill,
  type SkillProfileEntry,
  type SkillRelationship,
} from '@talentsphere/domain';
import {
  CreateSkillInputSchema,
  CreateSkillRelationshipInputSchema,
  SetCareerGoalInputSchema,
} from '@talentsphere/contracts';
import { createTurns } from './in-turn.js';
import type { CoreOp, Storage } from './storage/index.js';

export interface SkillRouteDeps {
  storage: Pick<Storage, 'careerGoals' | 'skillRelationships'>;
  persist(...ops: CoreOp[]): Promise<void>;
  extractUser(req: FastifyRequest): AuthPayload;
  canInOrg(session: AuthPayload, orgId: string, action: OrgAction): boolean;
  jobsById: ReadonlyMap<string, Job>;
  profilesByUserId: ReadonlyMap<string, { id: string }>;
  skillsById: ReadonlyMap<string, Skill>;
  skillsBySlug: ReadonlyMap<string, Skill>;
  /** Owned by server.ts, which fills it at boot; a new relation is added here. */
  skillRelationships: SkillRelationship[];
  evidenceById: ReadonlyMap<string, Evidence>;
  skillProfileOf(subjectId: string): SkillProfileEntry[];
}

export function registerSkillRoutes(app: FastifyInstance, deps: SkillRouteDeps): void {
  const {
    storage,
    persist,
    extractUser,
    canInOrg,
    jobsById,
    profilesByUserId,
    skillsById,
    skillsBySlug,
    skillRelationships,
    evidenceById,
    skillProfileOf,
  } = deps;

  // Skills Taxonomy Endpoints (F-84, BR-141..147)
  app.get('/api/v1/skills', async () => {
    return { skills: Array.from(skillsById.values()) };
  });

  app.post('/api/v1/skills', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    if (!isPlatformAdmin(session.roles)) {
      throw new DomainError(
        'UNAUTHORIZED',
        'Skills taxonomy is curated by Platform Admin only (BR-141).'
      );
    }

    const input = CreateSkillInputSchema.parse(req.body);
    if (skillsBySlug.has(input.slug)) {
      throw new DomainError('CONFLICT', `Skill with slug "${input.slug}" already exists.`);
    }

    const now = new Date().toISOString();
    const skill: Skill = {
      id: crypto.randomUUID(),
      slug: input.slug,
      name: input.name,
      category: input.category,
      description: input.description,
      createdAt: now,
      updatedAt: now,
    };

    await persist({ kind: 'skill', value: skill });

    return reply.status(201).send({ skill });
  });

  // One relation at a time: the cycle check reads every stored relation, so two
  // opposite prerequisites sent together must not both pass it (BR-147).
  const relationshipTurn = createTurns();

  app.post('/api/v1/skills/relationships', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    if (!isPlatformAdmin(session.roles)) {
      throw new DomainError(
        'UNAUTHORIZED',
        'Only Platform Admins may define skill relationships (BR-141).'
      );
    }

    const input = CreateSkillRelationshipInputSchema.parse(req.body);
    if (!skillsById.has(input.sourceSkillId)) {
      throw new DomainError('NOT_FOUND', `Source skill ${input.sourceSkillId} not found.`);
    }
    if (!skillsById.has(input.targetSkillId)) {
      throw new DomainError('NOT_FOUND', `Target skill ${input.targetSkillId} not found.`);
    }

    const relationship = await relationshipTurn('all', async () => {
      const created = createSkillRelationship(skillRelationships, {
        sourceSkillId: input.sourceSkillId,
        targetSkillId: input.targetSkillId,
        relationshipType: input.relationshipType,
        weight: input.weight,
      });

      await storage.skillRelationships.insert(created);
      skillRelationships.push(created);
      return created;
    });

    return reply.status(201).send({ relationship });
  });

  app.get(
    '/api/v1/skills/:id/graph',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const { id } = req.params;
      const skill = skillsById.get(id);
      if (!skill) {
        throw new DomainError('NOT_FOUND', `Skill with ID ${id} not found.`);
      }

      const graph = traverseSkillGraph(skill, skillsById, skillRelationships, 5);
      return reply.status(200).send({ graph });
    }
  );

  // Skill profile (TS-07): derived from the skill-signal ledger, strongest
  // skills first. Each entry names the evidence it rests on, so the rung is
  // explained rather than asserted.
  app.get('/api/v1/skills/profile/me', async (req: FastifyRequest) => {
    const session = extractUser(req);
    const profile = profilesByUserId.get(session.userId);
    const entries = profile ? skillProfileOf(profile.id) : [];
    return {
      skills: entries.map((entry) => {
        const skill = skillsById.get(entry.skillId);
        return {
          ...entry,
          name: skill?.name ?? null,
          slug: skill?.slug ?? null,
          sources: entry.sources.map((source) => ({
            ...source,
            title:
              source.sourceModule === 'evidence'
                ? (evidenceById.get(source.sourceRef)?.title ?? null)
                : null,
          })),
        };
      }),
    };
  });

  // TS-13 career goal (ADR-034): the role a person aims for, the skills live
  // postings for that role require, how the person's skill profile meets
  // each, and the one next step per skill. Private to its owner; the plan is
  // computed on read, so a step is done as soon as its signal lands.
  const goalView = async (userId: string) => {
    const goal = await storage.careerGoals.get(userId);
    if (!goal) return { goal: null, plan: null };
    const profile = profilesByUserId.get(userId);
    const plan = planCareerGoal(
      goal.title,
      [...jobsById.values()],
      profile ? skillProfileOf(profile.id) : []
    );
    return {
      goal: { title: goal.title, createdAt: goal.createdAt, updatedAt: goal.updatedAt },
      plan: {
        ...plan,
        skills: plan.skills.map((entry) => ({
          ...entry,
          name: skillsById.get(entry.skillId)?.name ?? null,
          sources: entry.sources.map((source) => ({
            ...source,
            title:
              source.sourceModule === 'evidence'
                ? (evidenceById.get(source.sourceRef)?.title ?? null)
                : null,
          })),
        })),
      },
    };
  };

  app.get('/api/v1/goals/mine', async (req: FastifyRequest) => {
    const session = extractUser(req);
    return goalView(session.userId);
  });

  app.put('/api/v1/goals/mine', async (req: FastifyRequest) => {
    const session = extractUser(req);
    const input = SetCareerGoalInputSchema.parse(req.body);
    await storage.careerGoals.set(
      session.userId,
      normalizeGoalTitle(input.title),
      new Date().toISOString()
    );
    return goalView(session.userId);
  });

  app.delete('/api/v1/goals/mine', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    await storage.careerGoals.clear(session.userId);
    return reply.status(204).send();
  });

  // TS-13 explained match: how the signed-in person's skill profile meets this
  // posting's required skills, skill by skill, naming the records each rests
  // on. No score. Visible on the same terms as the posting itself.
  app.get(
    '/api/v1/jobs/:id/match',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const job = jobsById.get(id);
      if (!job || (job.status !== 'published' && !canInOrg(session, job.orgId, 'view_jobs'))) {
        throw new DomainError('NOT_FOUND', `Job with ID ${id} not found.`);
      }
      const profile = profilesByUserId.get(session.userId);
      const match = explainSkillMatch(
        job.requiredSkillIds,
        profile ? skillProfileOf(profile.id) : []
      );
      return reply.status(200).send({
        ...match,
        skills: match.skills.map((entry) => ({
          ...entry,
          name: skillsById.get(entry.skillId)?.name ?? null,
          sources: entry.sources.map((source) => ({
            ...source,
            title:
              source.sourceModule === 'evidence'
                ? (evidenceById.get(source.sourceRef)?.title ?? null)
                : null,
          })),
        })),
      });
    }
  );
}
