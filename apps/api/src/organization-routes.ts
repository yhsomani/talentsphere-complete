// Registry: F-56.
import crypto from 'node:crypto';
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import {
  DomainError,
  ORG_ACTIONS,
  assertMembershipChangeAllowed,
  createAdminAuditLog,
  isPlatformAdmin,
  orgRoleAllows,
  type AuthPayload,
  type Job,
  type JobApplication,
  type OrgAction,
  type Profile,
} from '@talentsphere/domain';
import {
  AddOrganizationMemberInputSchema,
  CreateOrganizationInputSchema,
  UpdateOrganizationMemberInputSchema,
} from '@talentsphere/contracts';
import type {
  CoreOp,
  StoredOrganization,
  StoredOrgMembership,
  StoredUser,
} from './storage/index.js';

export interface OrganizationRouteDeps {
  extractUser: (req: FastifyRequest) => AuthPayload;
  canCreateOrganization: (roles: AuthPayload['roles']) => boolean;
  canInOrg: (
    session: Pick<AuthPayload, 'userId' | 'roles'> | null | undefined,
    orgId: string,
    action: OrgAction
  ) => boolean;
  memberMay: (userId: string, orgId: string, action: OrgAction) => boolean;
  organizationsById: ReadonlyMap<string, StoredOrganization>;
  organizationsBySlug: ReadonlyMap<string, StoredOrganization>;
  orgMembershipsByOrgId: ReadonlyMap<string, StoredOrgMembership[]>;
  orgMembershipsByUserId: ReadonlyMap<string, StoredOrgMembership[]>;
  jobsByOrgId: ReadonlyMap<string, Job[]>;
  applicationsByJobId: ReadonlyMap<string, JobApplication[]>;
  usersById: ReadonlyMap<string, StoredUser>;
  profilesByUserId: ReadonlyMap<string, Profile>;
  persist: (...requested: CoreOp[]) => Promise<void>;
  /** After somebody stopped managing the company: pauses its jobs when nobody else does. */
  pauseJobsOf: (orgId: string) => Promise<void>;
}

/** Organization endpoints. Route behavior and authorization remain in the API layer. */
export function registerOrganizationRoutes(
  app: FastifyInstance,
  deps: OrganizationRouteDeps
): void {
  const {
    extractUser,
    canCreateOrganization,
    canInOrg,
    memberMay,
    organizationsById,
    organizationsBySlug,
    orgMembershipsByOrgId,
    orgMembershipsByUserId,
    jobsByOrgId,
    applicationsByJobId,
    usersById,
    profilesByUserId,
    persist,
    pauseJobsOf,
  } = deps;

  app.post('/api/v1/organizations', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    if (!canCreateOrganization(session.roles)) {
      throw new DomainError(
        'FORBIDDEN',
        'During the closed beta, companies are set up by the TalentSphere team. Contact support to have your company added.'
      );
    }
    const input = CreateOrganizationInputSchema.parse(req.body);

    if (organizationsBySlug.has(input.slug)) {
      throw new DomainError('CONFLICT', `Organization with slug "${input.slug}" already exists.`);
    }

    const orgId = crypto.randomUUID();
    const now = new Date().toISOString();
    const org: StoredOrganization = {
      id: orgId,
      name: input.name,
      slug: input.slug,
      website: input.website,
      description: input.description,
      createdAt: now,
    };

    const membership: StoredOrgMembership = {
      id: crypto.randomUUID(),
      orgId,
      userId: session.userId,
      role: 'owner',
      createdAt: now,
    };

    // One transaction: an organization never exists without its owner.
    await persist({ kind: 'organization', value: org }, { kind: 'membership', value: membership });

    return reply.status(201).send({ organization: org, membership });
  });

  // Organizations the signed-in user belongs to, with their role in each.
  app.get('/api/v1/organizations/mine', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const organizations = (orgMembershipsByUserId.get(session.userId) || [])
      .map((m) => {
        const org = organizationsById.get(m.orgId);
        // What the role allows here, so screens offer only actions that will work.
        const permissions = ORG_ACTIONS.filter((action) => orgRoleAllows(m.role, action));
        return org ? { ...org, membershipRole: m.role, permissions } : null;
      })
      .filter(Boolean);
    // Whether this account may create one, so a page does not offer a form that is refused.
    return reply
      .status(200)
      .send({ organizations, mayCreate: canCreateOrganization(session.roles) });
  });

  // Every posting of an organization, in any status — the hiring team's view.
  // Includes per-job application counts by status for the pipeline overview.
  app.get(
    '/api/v1/organizations/:id/jobs',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      if (!organizationsById.has(id)) {
        throw new DomainError('NOT_FOUND', `Organization with ID ${id} not found.`);
      }
      if (!canInOrg(session, id, 'view_jobs')) {
        throw new DomainError('FORBIDDEN', 'Only members of this organization can see its jobs.');
      }
      const jobs = [...(jobsByOrgId.get(id) || [])]
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .map((job) => {
          const counts: Record<string, number> = {};
          for (const application of applicationsByJobId.get(job.id) || []) {
            counts[application.status] = (counts[application.status] ?? 0) + 1;
          }
          return { ...job, applicationCounts: counts };
        });
      return reply.status(200).send({ jobs });
    }
  );

  app.get(
    '/api/v1/organizations/:id',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const { id } = req.params;
      const org = organizationsById.get(id);
      if (!org) {
        throw new DomainError('NOT_FOUND', `Organization with ID ${id} not found.`);
      }
      return reply.status(200).send({ organization: org });
    }
  );

  app.post(
    '/api/v1/organizations/:id/members',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const org = organizationsById.get(id);
      if (!org) {
        throw new DomainError('NOT_FOUND', `Organization with ID ${id} not found.`);
      }

      const isOwnerOrAdmin = memberMay(session.userId, id, 'manage_organization');
      const isAdmin = isPlatformAdmin(session.roles);
      if (!isOwnerOrAdmin && !isAdmin) {
        throw new DomainError('FORBIDDEN', 'Only organization owner or admin can add members.');
      }

      const body = AddOrganizationMemberInputSchema.parse(req.body ?? {});
      const targetUserId = body.userId;
      if (!usersById.has(targetUserId)) {
        throw new DomainError('NOT_FOUND', 'No account exists for that user id.');
      }
      // Ownership is not grantable through this endpoint: an admin could
      // otherwise mint co-owners and an owner could not be told apart from
      // someone who merely added themselves (privilege escalation).
      const existing = (orgMembershipsByOrgId.get(id) || []).find((m) => m.userId === targetUserId);
      if (existing) {
        throw new DomainError('CONFLICT', 'That user is already a member of this organization.');
      }

      const membership: StoredOrgMembership = {
        id: crypto.randomUUID(),
        orgId: id,
        userId: targetUserId,
        role: body.role,
        createdAt: new Date().toISOString(),
      };

      await persist({ kind: 'membership', value: membership });

      return reply.status(201).send({ membership });
    }
  );

  const requireOrganization = (id: string): StoredOrganization => {
    const org = organizationsById.get(id);
    if (!org) throw new DomainError('NOT_FOUND', `Organization with ID ${id} not found.`);
    return org;
  };
  const membershipOf = (orgId: string, userId: string): StoredOrgMembership | undefined =>
    (orgMembershipsByOrgId.get(orgId) || []).find((m) => m.userId === userId);

  // Who belongs to the organization, for the people who manage it.
  app.get(
    '/api/v1/organizations/:id/members',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const org = requireOrganization(req.params.id);
      if (!canInOrg(session, org.id, 'manage_organization')) {
        throw new DomainError(
          'FORBIDDEN',
          'Only the owner or an admin of this company can see its members.'
        );
      }
      const members = (orgMembershipsByOrgId.get(org.id) || []).map((m) => ({
        userId: m.userId,
        fullName: profilesByUserId.get(m.userId)?.fullName,
        role: m.role,
        createdAt: m.createdAt,
      }));
      return reply.status(200).send({ members });
    }
  );

  const stoppedManaging = (before: StoredOrgMembership, after?: StoredOrgMembership) =>
    orgRoleAllows(before.role, 'manage_organization') &&
    !(after && orgRoleAllows(after.role, 'manage_organization')) &&
    // Our own staff set companies up; they do not run their hiring (GAP-333).
    !isPlatformAdmin(usersById.get(before.userId)?.roles);

  // A new role counts from the next request: every check reads the membership.
  app.patch(
    '/api/v1/organizations/:id/members/:userId',
    async (
      req: FastifyRequest<{ Params: { id: string; userId: string } }>,
      reply: FastifyReply
    ) => {
      const session = extractUser(req);
      const org = requireOrganization(req.params.id);
      const membership = membershipOf(org.id, req.params.userId);
      assertMembershipChangeAllowed({
        kind: 'change_role',
        actorManages: canInOrg(session, org.id, 'manage_organization'),
        isSelf: req.params.userId === session.userId,
        targetRole: membership?.role,
      });
      const { role } = UpdateOrganizationMemberInputSchema.parse(req.body ?? {});
      const updated: StoredOrgMembership = { ...membership!, role };
      if (role !== membership!.role) {
        await persist(
          { kind: 'membership', value: updated, base: membership },
          {
            kind: 'adminAudit',
            value: createAdminAuditLog({
              eventName: 'organization.member_role_changed',
              actorId: session.userId,
              targetId: updated.userId,
              targetType: 'user',
              metadata: { orgId: org.id, fromRole: membership!.role, toRole: role },
            }),
          }
        );
        if (stoppedManaging(membership!, updated)) await pauseJobsOf(org.id);
      }
      return reply.status(200).send({ membership: updated });
    }
  );

  // Ends a membership. The person's own account and applications stay as they are.
  app.delete(
    '/api/v1/organizations/:id/members/:userId',
    async (
      req: FastifyRequest<{ Params: { id: string; userId: string } }>,
      reply: FastifyReply
    ) => {
      const session = extractUser(req);
      const org = requireOrganization(req.params.id);
      const membership = membershipOf(org.id, req.params.userId);
      assertMembershipChangeAllowed({
        kind: 'remove',
        actorManages: canInOrg(session, org.id, 'manage_organization'),
        isSelf: req.params.userId === session.userId,
        targetRole: membership?.role,
      });
      await persist(
        { kind: 'membershipDelete', base: membership! },
        {
          kind: 'adminAudit',
          value: createAdminAuditLog({
            eventName: 'organization.member_removed',
            actorId: session.userId,
            targetId: membership!.userId,
            targetType: 'user',
            metadata: { orgId: org.id, role: membership!.role },
          }),
        }
      );
      if (stoppedManaging(membership!)) await pauseJobsOf(org.id);
      return reply.status(200).send({ message: 'The person is no longer a member.' });
    }
  );
}
