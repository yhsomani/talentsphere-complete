/**
 * Platform administration (F-17, F-35, BR-06, BR-28, BR-29, BR-067, BR-068):
 * accounts and roles, feature flags, the audit log, diagnostics and maintenance
 * mode. Moved out of server.ts with no behaviour change (ADR-022, plan TS-12).
 * The accounts and the open reactivation proposals stay owned by server.ts,
 * which also uses them when a saved change reaches the read model; every write
 * goes through persist().
 */
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import {
  DomainError,
  assertPlatformAdmin,
  computeSystemHealth,
  createAdminAuditLog,
  suspendDirectly,
  updateFeatureFlagState,
  validateAdminRoleChange,
  grantsPlatformAdmin,
  validateUserStatusTransition,
  type AuthPayload,
  type Role,
  type SystemDiagnostics,
  QUEUE_DELAY_LIMIT_SECONDS,
} from '@talentsphere/domain';
import {
  AdminListUsersQuerySchema,
  AdminQueryAuditLogsSchema,
  AdminSetMaintenanceModeInputSchema,
  AdminToggleFeatureFlagInputSchema,
  AdminUpdateUserRolesInputSchema,
  AdminUpdateUserStatusInputSchema,
} from '@talentsphere/contracts';
import type { createTurns } from './in-turn.js';
import { pageOf } from './list-page.js';
import type { createAdminProposals } from './admin-proposals.js';
import { DURABLE_ROUTES } from './durability.js';
import type { CoreOp, Storage, StoredUser } from './storage/index.js';

export interface AdminRouteDeps {
  extractUser(req: FastifyRequest): AuthPayload;
  /** Account changes by admins, one at a time (GAP-332). */
  adminTurn: ReturnType<typeof createTurns>;
  persist(...ops: CoreOp[]): Promise<void>;
  dispatchJob(event: {
    type: string;
    payload: Record<string, unknown>;
    enqueuedAt?: string;
  }): Promise<void>;
  storage: Storage;
  usersById: ReadonlyMap<string, StoredUser>;
  reactivationProposals: ReturnType<typeof createAdminProposals>;
  adminGrantProposals: ReturnType<typeof createAdminProposals>;
  pauseJobsLeftBy: (before: StoredUser) => Promise<void>;
  systemInMaintenance(): Promise<boolean>;
  /** Key of the feature flag that holds maintenance mode. */
  MAINTENANCE_FLAG: string;
  /** Password hash of an account that was deleted by its owner. */
  ERASED_CREDENTIAL: string;
}

export function registerAdminRoutes(app: FastifyInstance, deps: AdminRouteDeps): void {
  const {
    extractUser,
    adminTurn,
    persist,
    dispatchJob,
    storage,
    usersById,
    reactivationProposals,
    adminGrantProposals,
    pauseJobsLeftBy,
    systemInMaintenance,
    MAINTENANCE_FLAG,
    ERASED_CREDENTIAL,
  } = deps;

  // The handler checks its own admin when its turn comes: of two admins who demote
  // or suspend each other, the second is no longer one and is refused (GAP-332).
  const inTurn =
    (
      handler: (
        req: FastifyRequest<{ Params: { id: string } }>,
        reply: FastifyReply
      ) => Promise<unknown>
    ) =>
    (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) =>
      adminTurn('accounts', () => handler(req, reply));

  // 1. List users (Admin)
  app.get('/api/v1/admin/users', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    assertPlatformAdmin(session.roles);

    const asked = AdminListUsersQuerySchema.parse(req.query);
    const { search, status } = asked;
    let users = Array.from(usersById.values());

    if (status) {
      users = users.filter((u) => (u.status || 'active') === status);
    }
    if (search) {
      const q = search.toLowerCase();
      users = users.filter((u) => u.email.toLowerCase().includes(q));
    }

    const sanitizedUsers = pageOf(users, asked).map((u) => ({
      id: u.id,
      email: u.email,
      roles: u.roles,
      status: u.status || 'active',
      createdAt: u.createdAt,
    }));

    return reply.status(200).send({
      users: sanitizedUsers,
      total: users.length,
    });
  });

  // 2. Update user status (Admin - with anti-lockout BR-29, BR-068)
  app.patch(
    '/api/v1/admin/users/:id/status',
    inTurn(async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      assertPlatformAdmin(session.roles);

      const { id } = req.params;
      const targetUser = usersById.get(id);
      if (!targetUser) {
        throw new DomainError('NOT_FOUND', `User with ID "${id}" not found.`);
      }

      const input = AdminUpdateUserStatusInputSchema.parse(req.body);
      const oldStatus = targetUser.status || 'active';

      // An erased account is `deactivated` too, and nothing is left to give back.
      if (targetUser.passwordHash === ERASED_CREDENTIAL) {
        throw new DomainError(
          'INVALID_STATE_TRANSITION',
          'This account was deleted by its owner and cannot be changed.'
        );
      }
      validateUserStatusTransition(oldStatus, input.status, session.userId, targetUser.id);

      // A ban takes two platform admins, so lifting one does too (BR-068).
      const liftsBan = oldStatus === 'deactivated';
      const proposer = liftsBan
        ? reactivationProposals.confirmedBy(targetUser.id, session)
        : undefined;
      if (liftsBan && !proposer) {
        await persist({
          kind: 'adminAudit',
          value: createAdminAuditLog({
            eventName: 'USER_REACTIVATION_PROPOSED',
            actorId: session.userId,
            targetId: targetUser.id,
            targetType: 'user',
            metadata: { reason: input.reason },
          }),
        });
        reactivationProposals.propose(targetUser.id, session);
        return reply.status(202).send({
          pendingApproval: true,
          message: 'Reactivation proposed. A second platform admin must confirm it.',
          user: {
            id: targetUser.id,
            email: targetUser.email,
            roles: targetUser.roles,
            status: oldStatus,
          },
        });
      }

      const savedUser: StoredUser = { ...targetUser, status: input.status };
      const decision =
        input.status === 'suspended'
          ? suspendDirectly({ accountId: targetUser.id, reason: input.reason, admin: session })
          : undefined;
      const auditLog = createAdminAuditLog({
        eventName: 'USER_STATUS_UPDATED',
        actorId: session.userId,
        targetId: targetUser.id,
        targetType: 'user',
        metadata: {
          oldStatus,
          newStatus: input.status,
          reason: input.reason,
          ...(decision && { reportId: decision.id }),
          ...(proposer && { proposedBy: proposer.userId }),
        },
      });
      // The change, its audit row and the decision the person can appeal commit
      // together (GAP-006, GAP-320).
      await persist(
        { kind: 'user', value: savedUser, base: targetUser },
        ...(decision ? [{ kind: 'moderationReport' as const, value: decision }] : []),
        { kind: 'adminAudit', value: auditLog }
      );
      if (savedUser.status === 'suspended') await pauseJobsLeftBy(targetUser);

      await dispatchJob({
        type: 'admin.user.status_updated',
        payload: {
          userId: targetUser.id,
          newStatus: input.status,
          updatedBy: session.userId,
        },
        enqueuedAt: auditLog.createdAt,
      });

      return reply.status(200).send({
        message: 'User status updated successfully.',
        user: {
          id: savedUser.id,
          email: savedUser.email,
          roles: savedUser.roles,
          status: savedUser.status,
        },
        auditLog,
      });
    })
  );

  // 3. Update user roles (Admin)
  app.patch(
    '/api/v1/admin/users/:id/roles',
    inTurn(async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      assertPlatformAdmin(session.roles);

      const { id } = req.params;
      const targetUser = usersById.get(id);
      if (!targetUser) {
        throw new DomainError('NOT_FOUND', `User with ID "${id}" not found.`);
      }

      const input = AdminUpdateUserRolesInputSchema.parse(req.body);
      validateAdminRoleChange(session.userId, targetUser, input.roles);
      const oldRoles = [...targetUser.roles];

      // The first call proposes the new admin, a second admin confirms (BR-068).
      const grantsAdmin = grantsPlatformAdmin(oldRoles, input.roles);
      const proposer = grantsAdmin
        ? adminGrantProposals.confirmedBy(targetUser.id, session)
        : undefined;
      if (grantsAdmin && !proposer) {
        await persist({
          kind: 'adminAudit',
          value: createAdminAuditLog({
            eventName: 'PLATFORM_ADMIN_PROPOSED',
            actorId: session.userId,
            targetId: targetUser.id,
            targetType: 'user',
            metadata: { oldRoles, newRoles: input.roles },
          }),
        });
        adminGrantProposals.propose(targetUser.id, session);
        return reply.status(202).send({
          pendingApproval: true,
          message: 'Platform admin proposed. A second platform admin must confirm it.',
          user: {
            id: targetUser.id,
            email: targetUser.email,
            roles: targetUser.roles,
            status: targetUser.status || 'active',
          },
        });
      }
      const savedUser: StoredUser = { ...targetUser, roles: input.roles as Role[] };
      const auditLog = createAdminAuditLog({
        eventName: 'USER_ROLES_UPDATED',
        actorId: session.userId,
        targetId: targetUser.id,
        targetType: 'user',
        metadata: {
          oldRoles,
          newRoles: input.roles,
          ...(proposer && { proposedBy: proposer.userId }),
        },
      });
      // The change and its audit row commit together (GAP-006).
      await persist(
        { kind: 'user', value: savedUser, base: targetUser },
        { kind: 'adminAudit', value: auditLog }
      );

      if (grantsAdmin) await pauseJobsLeftBy(targetUser);

      return reply.status(200).send({
        message: 'User roles updated successfully.',
        user: {
          id: savedUser.id,
          email: savedUser.email,
          roles: savedUser.roles,
          status: savedUser.status || 'active',
        },
        auditLog,
      });
    })
  );

  // 4. List feature flags (Admin)
  app.get('/api/v1/admin/feature-flags', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    assertPlatformAdmin(session.roles);

    const flags = await storage.featureFlags.list();
    return reply.status(200).send({
      flags,
      total: flags.length,
    });
  });

  // 5. Update/toggle feature flag (Admin)
  app.put(
    '/api/v1/admin/feature-flags/:key',
    async (req: FastifyRequest<{ Params: { key: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      assertPlatformAdmin(session.roles);

      const { key } = req.params;
      const input = AdminToggleFeatureFlagInputSchema.parse(req.body);

      const existingFlag = (await storage.featureFlags.get(key)) || {
        key,
        enabled: false,
        description: input.description,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const updated = updateFeatureFlagState(existingFlag, input.enabled, input.description);

      const auditLog = createAdminAuditLog({
        eventName: 'FEATURE_FLAG_UPDATED',
        actorId: session.userId,
        targetId: key,
        targetType: 'feature_flag',
        metadata: {
          key,
          enabled: updated.enabled,
          description: updated.description,
        },
      });
      // The flag and its audit row commit together (GAP-006).
      await persist(
        { kind: 'featureFlag', value: updated },
        { kind: 'adminAudit', value: auditLog }
      );

      return reply.status(200).send({
        message: 'Feature flag updated successfully.',
        flag: updated,
        auditLog,
      });
    }
  );

  // 6. Query admin audit logs (BR-067)
  app.get(
    '/api/v1/admin/audit-logs',
    async (
      req: FastifyRequest<{
        Querystring: { actorId?: string; eventName?: string; limit?: string };
      }>,
      reply: FastifyReply
    ) => {
      const session = extractUser(req);
      assertPlatformAdmin(session.roles);

      const query = AdminQueryAuditLogsSchema.parse(req.query);
      const limited = await storage.adminAudit.list(query);

      return reply.status(200).send({
        logs: limited,
        total: limited.length,
      });
    }
  );

  // 7. System health & diagnostics (BR-28)
  app.get('/api/v1/admin/health-diagnostics', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    assertPlatformAdmin(session.roles);

    // Measured, not assumed (Phase 1): one live storage round-trip per query.
    const dbHealth = await storage.health();

    // Database reachability alone cannot prove the queue is processed.
    // The worker writes its heartbeat only from its actual claim loop.
    const worker = await storage.workerHeartbeat();
    // A live worker can still be stuck or too slow, so the wait counts as well.
    const queueDelay = await storage.jobs.delay();
    const keepingUp = queueDelay.oldestWaitingSeconds <= QUEUE_DELAY_LIMIT_SECONDS;
    const queueOperational = storage.mode === 'pg' && dbHealth.ok && worker.alive && keepingUp;

    const inMaintenance = await systemInMaintenance();
    const status = computeSystemHealth({
      dbConnected: dbHealth.ok,
      queueOperational,
      inMaintenance,
    });

    const diagnostics: SystemDiagnostics = {
      status,
      database: dbHealth.ok ? 'connected' : 'disconnected',
      queue: queueOperational ? 'operational' : 'degraded',
      inMaintenance,
      uptimeSeconds: Math.floor(process.uptime()),
      // Phase 1 (users → pg): switch to a COUNT query when users leave the Map.
      registeredUsersCount: usersById.size,
      activeJobsCount: await storage.jobs.countActive(),
      oldestWaitingJobSeconds: queueDelay.oldestWaitingSeconds,
      deadJobsCount: queueDelay.deadJobs,
      evaluatedAt: new Date().toISOString(),
    };

    return reply.status(200).send({
      diagnostics,
      worker: {
        alive: worker.alive,
        lastSeenAt: worker.lastSeenAt,
        thresholdSeconds: 45,
      },
      writerLease: storage.mode === 'pg' ? storage.writerLeaseHealthy() : false,
      // ADR-015: what survives a restart, stated rather than implied.
      persistence: {
        coreLoop: storage.core.durable ? 'postgres' : 'memory (not durable)',
        durableRouteCount: storage.core.durable ? DURABLE_ROUTES.size : 0,
        note: storage.core.durable
          ? 'Routes in durableRouteCount keep their data in PostgreSQL. Any other response ' +
            'carries x-talentsphere-durability: ephemeral, and what it holds is lost on restart.'
          : 'STORAGE=memory: nothing is durable.',
      },
    });
  });

  // 8. Toggle maintenance mode
  app.post('/api/v1/admin/maintenance', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    assertPlatformAdmin(session.roles);

    const input = AdminSetMaintenanceModeInputSchema.parse(req.body);
    const now = new Date().toISOString();
    const previous = await storage.featureFlags.get(MAINTENANCE_FLAG);
    const flag = {
      key: MAINTENANCE_FLAG,
      enabled: input.inMaintenance,
      description:
        'Maintenance mode: writes answer 503 outside admin, sign-in and the Stripe webhook',
      createdAt: previous?.createdAt ?? now,
      updatedAt: now,
    };

    const auditLog = createAdminAuditLog({
      eventName: 'MAINTENANCE_MODE_TOGGLED',
      actorId: session.userId,
      metadata: {
        inMaintenance: input.inMaintenance,
        reason: input.reason,
      },
    });
    // The flag and its audit row commit together (GAP-006).
    await persist({ kind: 'featureFlag', value: flag }, { kind: 'adminAudit', value: auditLog });

    return reply.status(200).send({
      message: `System maintenance mode ${input.inMaintenance ? 'enabled' : 'disabled'}.`,
      inMaintenance: input.inMaintenance,
      auditLog,
    });
  });
}
