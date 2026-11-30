/**
 * Job templates (F-37, F-05, BR-01, BR-12, BR-144). Moved out of server.ts
 * with no behaviour change (ADR-022, plan TS-12). The template Maps are read
 * only here, so this module owns them.
 */
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import {
  archiveJobTemplate,
  createJobTemplate,
  DomainError,
  instantiateJobFromTemplate,
  updateJobTemplate,
  type AuthPayload,
  type Job,
  type JobTemplate,
  type OrgAction,
  type Skill,
} from '@talentsphere/domain';
import {
  CreateJobTemplateInputSchema,
  InstantiateJobFromTemplateInputSchema,
  SaveJobAsTemplateInputSchema,
  UpdateJobTemplateInputSchema,
} from '@talentsphere/contracts';
import type { CoreOp, StoredOrgMembership } from './storage/index.js';

export interface JobTemplateRouteDeps {
  extractUser(req: FastifyRequest): AuthPayload;
  memberMay(userId: string, orgId: string, action: OrgAction): boolean;
  persist(...ops: CoreOp[]): Promise<void>;
  auditLogs: { push(entry: unknown): void };
  orgMembershipsByUserId: ReadonlyMap<string, StoredOrgMembership[]>;
  skillsById: ReadonlyMap<string, Skill>;
  jobsById: ReadonlyMap<string, Job>;
}

export function registerJobTemplateRoutes(app: FastifyInstance, deps: JobTemplateRouteDeps): void {
  const {
    extractUser,
    memberMay,
    persist,
    auditLogs,
    orgMembershipsByUserId,
    skillsById,
    jobsById,
  } = deps;

  const jobTemplatesById = new Map<string, JobTemplate>();
  const jobTemplatesByOrgId = new Map<string, JobTemplate[]>();

  app.post('/api/v1/job-templates', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const input = CreateJobTemplateInputSchema.parse(req.body);

    const isMember = memberMay(session.userId, input.orgId, 'manage_jobs');
    const isAdmin = session.roles.includes('platform_admin');

    if (!isMember && !isAdmin) {
      throw new DomainError(
        'FORBIDDEN',
        'Recruiters may only create templates for their assigned organization (BR-12).'
      );
    }

    if (input.requiredSkillIds && input.requiredSkillIds.length > 0) {
      for (const skillId of input.requiredSkillIds) {
        if (!skillsById.has(skillId)) {
          throw new DomainError(
            'VALIDATION_FAILED',
            `Skill ID ${skillId} is not a valid canonical skill (BR-144).`
          );
        }
      }
    }

    const template = createJobTemplate({
      orgId: input.orgId,
      templateName: input.templateName,
      title: input.title,
      description: input.description,
      location: input.location,
      workMode: input.workMode,
      jobType: input.jobType,
      requiredSkillIds: input.requiredSkillIds,
      salaryRange:
        input.salaryMinMinor !== undefined && input.salaryMaxMinor !== undefined
          ? {
              minMinor: input.salaryMinMinor,
              maxMinor: input.salaryMaxMinor,
              currency: input.currency,
            }
          : undefined,
      department: input.department,
      screeningQuestions: input.screeningQuestions,
      actor: {
        userId: session.userId,
        roles: session.roles,
        orgId: input.orgId,
      },
    });

    jobTemplatesById.set(template.id, template);
    const list = jobTemplatesByOrgId.get(template.orgId) || [];
    list.push(template);
    jobTemplatesByOrgId.set(template.orgId, list);

    auditLogs.push({
      event: 'job_template.created',
      actorId: session.userId,
      targetId: template.id,
      timestamp: new Date().toISOString(),
    });

    return reply.status(201).send({ template });
  });

  app.get(
    '/api/v1/job-templates',
    async (
      req: FastifyRequest<{ Querystring: { orgId?: string; includeArchived?: string } }>,
      reply: FastifyReply
    ) => {
      const session = extractUser(req);
      const { orgId, includeArchived } = req.query;
      const isAdmin = session.roles.includes('platform_admin');
      const userMemberships = orgMembershipsByUserId.get(session.userId) || [];

      let templates: JobTemplate[] = [];

      if (orgId) {
        const isMember = memberMay(session.userId, orgId, 'view_jobs');
        if (!isMember && !isAdmin) {
          throw new DomainError(
            'FORBIDDEN',
            'Access to templates is restricted to organization members (BR-12).'
          );
        }
        templates = jobTemplatesByOrgId.get(orgId) || [];
      } else {
        if (isAdmin) {
          templates = Array.from(jobTemplatesById.values());
        } else {
          const allowedOrgIds = new Set(userMemberships.map((m) => m.orgId));
          templates = Array.from(jobTemplatesById.values()).filter((t) =>
            allowedOrgIds.has(t.orgId)
          );
        }
      }

      if (includeArchived !== 'true') {
        templates = templates.filter((t) => !t.isArchived);
      }

      return reply.status(200).send({ templates });
    }
  );

  app.get(
    '/api/v1/job-templates/:id',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;

      const template = jobTemplatesById.get(id);
      if (!template) {
        throw new DomainError('NOT_FOUND', `Job template with ID ${id} not found.`);
      }

      const isMember = memberMay(session.userId, template.orgId, 'view_jobs');
      const isAdmin = session.roles.includes('platform_admin');

      if (!isMember && !isAdmin) {
        throw new DomainError(
          'FORBIDDEN',
          'Access to template is restricted to organization members (BR-12).'
        );
      }

      return reply.status(200).send({ template });
    }
  );

  app.patch(
    '/api/v1/job-templates/:id',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const input = UpdateJobTemplateInputSchema.parse(req.body);

      const template = jobTemplatesById.get(id);
      if (!template) {
        throw new DomainError('NOT_FOUND', `Job template with ID ${id} not found.`);
      }

      const isMember = memberMay(session.userId, template.orgId, 'manage_jobs');
      const isAdmin = session.roles.includes('platform_admin');

      if (!isMember && !isAdmin) {
        throw new DomainError(
          'FORBIDDEN',
          'Access to template is restricted to organization members (BR-12).'
        );
      }

      if (input.requiredSkillIds && input.requiredSkillIds.length > 0) {
        for (const skillId of input.requiredSkillIds) {
          if (!skillsById.has(skillId)) {
            throw new DomainError(
              'VALIDATION_FAILED',
              `Skill ID ${skillId} is not a valid canonical skill (BR-144).`
            );
          }
        }
      }

      let salaryRange: { minMinor: number; maxMinor: number; currency: string } | null | undefined =
        undefined;
      if (input.salaryMinMinor === null || input.salaryMaxMinor === null) {
        salaryRange = null;
      } else if (input.salaryMinMinor !== undefined && input.salaryMaxMinor !== undefined) {
        salaryRange = {
          minMinor: input.salaryMinMinor,
          maxMinor: input.salaryMaxMinor,
          currency: input.currency || template.salaryRange?.currency || 'USD',
        };
      }

      const updated = updateJobTemplate(template, {
        templateName: input.templateName,
        title: input.title,
        description: input.description,
        location: input.location,
        workMode: input.workMode,
        jobType: input.jobType,
        requiredSkillIds: input.requiredSkillIds,
        salaryRange,
        department: input.department,
        screeningQuestions: input.screeningQuestions,
        isArchived: input.isArchived,
        actor: {
          userId: session.userId,
          roles: session.roles,
          orgId: template.orgId,
        },
      });

      jobTemplatesById.set(updated.id, updated);
      const orgList = jobTemplatesByOrgId.get(template.orgId) || [];
      const idx = orgList.findIndex((t) => t.id === updated.id);
      if (idx >= 0) orgList[idx] = updated;

      auditLogs.push({
        event: 'job_template.updated',
        actorId: session.userId,
        targetId: updated.id,
        timestamp: new Date().toISOString(),
      });

      return reply.status(200).send({
        message: 'Job template updated successfully.',
        template: updated,
      });
    }
  );

  app.delete(
    '/api/v1/job-templates/:id',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;

      const template = jobTemplatesById.get(id);
      if (!template) {
        throw new DomainError('NOT_FOUND', `Job template with ID ${id} not found.`);
      }

      const isMember = memberMay(session.userId, template.orgId, 'manage_jobs');
      const isAdmin = session.roles.includes('platform_admin');

      if (!isMember && !isAdmin) {
        throw new DomainError(
          'FORBIDDEN',
          'Access to template is restricted to organization members (BR-12).'
        );
      }

      const archived = archiveJobTemplate(template, {
        userId: session.userId,
        roles: session.roles,
        orgId: template.orgId,
      });

      jobTemplatesById.set(archived.id, archived);
      const orgList = jobTemplatesByOrgId.get(template.orgId) || [];
      const idx = orgList.findIndex((t) => t.id === archived.id);
      if (idx >= 0) orgList[idx] = archived;

      auditLogs.push({
        event: 'job_template.archived',
        actorId: session.userId,
        targetId: archived.id,
        timestamp: new Date().toISOString(),
      });

      return reply.status(200).send({
        message: 'Job template archived successfully.',
        template: archived,
      });
    }
  );

  app.post(
    '/api/v1/job-templates/:id/instantiate',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const input = InstantiateJobFromTemplateInputSchema.parse(req.body || {});

      const template = jobTemplatesById.get(id);
      if (!template) {
        throw new DomainError('NOT_FOUND', `Job template with ID ${id} not found.`);
      }

      const isMember = memberMay(session.userId, template.orgId, 'manage_jobs');
      const isAdmin = session.roles.includes('platform_admin');

      if (!isMember && !isAdmin) {
        throw new DomainError(
          'FORBIDDEN',
          'Only recruiters of this organization can instantiate jobs from its templates (BR-12).'
        );
      }

      if (input.requiredSkillIds && input.requiredSkillIds.length > 0) {
        for (const skillId of input.requiredSkillIds) {
          if (!skillsById.has(skillId)) {
            throw new DomainError(
              'VALIDATION_FAILED',
              `Skill ID ${skillId} is not a valid canonical skill (BR-144).`
            );
          }
        }
      }

      let salaryRange = undefined;
      if (input.salaryMinMinor !== undefined && input.salaryMaxMinor !== undefined) {
        salaryRange = {
          minMinor: input.salaryMinMinor,
          maxMinor: input.salaryMaxMinor,
          currency: input.currency || template.salaryRange?.currency || 'USD',
        };
      }

      const job = instantiateJobFromTemplate(
        template,
        {
          title: input.title,
          description: input.description,
          location: input.location,
          workMode: input.workMode,
          jobType: input.jobType,
          requiredSkillIds: input.requiredSkillIds,
          salaryRange,
        },
        {
          userId: session.userId,
          roles: session.roles,
          orgId: template.orgId,
        }
      );

      await persist({ kind: 'job', value: job });

      auditLogs.push({
        event: 'job.instantiated_from_template',
        actorId: session.userId,
        targetId: job.id,
        metadata: { templateId: template.id },
        timestamp: new Date().toISOString(),
      });

      return reply.status(201).send({
        message: 'Job instantiated successfully from template.',
        job,
      });
    }
  );

  app.post(
    '/api/v1/jobs/:id/save-as-template',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const input = SaveJobAsTemplateInputSchema.parse(req.body);

      const job = jobsById.get(id);
      if (!job) {
        throw new DomainError('NOT_FOUND', `Job with ID ${id} not found.`);
      }

      const isMember = memberMay(session.userId, job.orgId, 'manage_jobs');
      const isAdmin = session.roles.includes('platform_admin');

      if (!isMember && !isAdmin) {
        throw new DomainError(
          'FORBIDDEN',
          'Only recruiters of this organization can save its jobs as templates (BR-12).'
        );
      }

      const template = createJobTemplate({
        orgId: job.orgId,
        templateName: input.templateName,
        title: job.title,
        description: job.description,
        location: job.location,
        workMode: job.workMode,
        jobType: job.jobType,
        requiredSkillIds: job.requiredSkillIds,
        salaryRange: job.salaryRange,
        department: input.department,
        screeningQuestions: input.screeningQuestions,
        actor: {
          userId: session.userId,
          roles: session.roles,
          orgId: job.orgId,
        },
      });

      jobTemplatesById.set(template.id, template);
      const list = jobTemplatesByOrgId.get(template.orgId) || [];
      list.push(template);
      jobTemplatesByOrgId.set(template.orgId, list);

      auditLogs.push({
        event: 'job_template.saved_from_job',
        actorId: session.userId,
        targetId: template.id,
        metadata: { sourceJobId: job.id },
        timestamp: new Date().toISOString(),
      });

      return reply.status(201).send({
        message: 'Template created from job requisition successfully.',
        template,
      });
    }
  );
}
