/**
 * Reports, moderator decisions and appeals (F-24). Moved out of server.ts with
 * no behaviour change (ADR-022, plan TS-12). The report and appeal Maps stay
 * owned by server.ts because boot hydration reads them; a decision that changes
 * an account or a job is written through persist().
 */
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import type { RateLimitOptions } from '@fastify/rate-limit';
import {
  DomainError,
  accountStatusWithout,
  assertMayDecideAppeal,
  assertModeratorAuthority,
  assertNotOwnModerationCase,
  createModerationAppeal,
  createModerationReport,
  isAccountSanction,
  isPlatformAdmin,
  resolveModerationReport,
  reviewModerationAppeal,
  scanContentForAbuse,
  stricterStatus,
  transitionReportStatus,
  type AuthPayload,
  type EmployerReview,
  type Evidence,
  type Job,
  type Message,
  type ModerationAppeal,
  type ModerationReport,
  type OrgAction,
  type PortfolioProject,
  type Profile,
  type SanctionedStatus,
  type ThreadParticipant,
} from '@talentsphere/domain';
import {
  CreateModerationAppealInputSchema,
  CreateModerationReportInputSchema,
  ResolveModerationReportInputSchema,
  ReviewModerationAppealInputSchema,
  ScanContentInputSchema,
  UpdateModerationReportStatusInputSchema,
} from '@talentsphere/contracts';
import type { CoreOp, Storage, StoredUser } from './storage/index.js';

export interface ModerationRouteDeps {
  extractUser(req: FastifyRequest): AuthPayload;
  accountBudget(group: string, max: number): RateLimitOptions;
  persist(...ops: CoreOp[]): Promise<void>;
  dispatchJob(event: {
    type: string;
    payload: Record<string, unknown>;
    enqueuedAt?: string;
  }): Promise<void>;
  storage: Pick<Storage, 'moderation' | 'adminAudit'>;
  auditLogs: { push(entry: unknown): void };
  canInOrg(session: AuthPayload, orgId: string, action: OrgAction): boolean;
  /** Membership only, without the platform-admin pass of canInOrg. */
  memberMay(userId: string, orgId: string, action: OrgAction): boolean;
  accountAccess(account: StoredUser): 'full' | 'restricted' | 'none';
  /** The password value of an erased account, which no decision may bring back. */
  ERASED_CREDENTIAL: string;
  usersById: ReadonlyMap<string, StoredUser>;
  profilesById: ReadonlyMap<string, Profile>;
  profilesByUserId: ReadonlyMap<string, Profile>;
  jobsById: ReadonlyMap<string, Job>;
  evidenceById: ReadonlyMap<string, Evidence>;
  messagesById: ReadonlyMap<string, Message>;
  threadParticipantsByThreadId: ReadonlyMap<string, ThreadParticipant[]>;
  employerReviewsById: ReadonlyMap<string, EmployerReview>;
  portfolioProjectsById: ReadonlyMap<string, PortfolioProject>;
  /** Written here: a decision is stored first, then the Map changes. */
  moderationReportsById: Map<string, ModerationReport>;
  moderationAppealsById: Map<string, ModerationAppeal>;
}

export function registerModerationRoutes(app: FastifyInstance, deps: ModerationRouteDeps): void {
  const {
    extractUser,
    accountBudget,
    persist,
    dispatchJob,
    storage,
    auditLogs,
    canInOrg,
    memberMay,
    accountAccess,
    ERASED_CREDENTIAL,
    usersById,
    profilesById,
    profilesByUserId,
    jobsById,
    evidenceById,
    messagesById,
    threadParticipantsByThreadId,
    employerReviewsById,
    portfolioProjectsById,
    moderationReportsById,
    moderationAppealsById,
  } = deps;

  // 1. Scan content for abuse prior to publication (BR-125). Signed-in only
  // (GAP-011): an anonymous scan is free compute and lets anyone tune spam
  // against the filter without an account.
  app.post(
    '/api/v1/moderation/scan',
    { config: { rateLimit: accountBudget('moderation-scan', 30) } },
    async (req: FastifyRequest, reply: FastifyReply) => {
      extractUser(req);
      const input = ScanContentInputSchema.parse(req.body);
      const scanResult = scanContentForAbuse(input.text);
      return reply.status(200).send({ scanResult });
    }
  );

  // 2. Submit a moderation report
  app.post(
    '/api/v1/moderation/reports',
    { config: { rateLimit: accountBudget('moderation-report', 10) } },
    async (req: FastifyRequest, reply: FastifyReply) => {
      const session = extractUser(req);
      const input = CreateModerationReportInputSchema.parse(req.body);
      const existingReports = Array.from(moderationReportsById.values());

      const report = createModerationReport({
        reporterId: session.userId,
        targetType: input.targetType,
        targetId: input.targetId,
        reason: input.reason,
        details: input.details,
        existingReports,
      });

      // The duplicate and open-report checks read this map, so the new report
      // takes its place in the same synchronous step as the check: concurrent
      // requests from one account cannot all pass against the same snapshot.
      // A failed save gives the slot back.
      moderationReportsById.set(report.id, report);
      try {
        await storage.moderation.saveReport(report);
      } catch (err) {
        moderationReportsById.delete(report.id);
        throw err;
      }

      await dispatchJob({
        type: 'moderation.report_created',
        payload: {
          reportId: report.id,
          targetType: report.targetType,
          targetId: report.targetId,
          severity: report.severity,
        },
        enqueuedAt: new Date().toISOString(),
      });

      return reply.status(201).send({ report });
    }
  );

  // 3. Get reporter's own submitted reports
  /** Pending permanent bans: report id → the admin who proposed it (BR-068). */
  const pendingBanProposals = new Map<
    string,
    { userId: string; roles: string[]; proposedAt: number }
  >();
  const BAN_PROPOSAL_TTL_MS = 24 * 60 * 60 * 1000;

  /**
   * May this session appeal a decision on this report? The account it was
   * about, the hiring team of a job it was about, or the author of the
   * content it was about (SEC-07).
   */
  const mayAppealModerationDecision = (report: ModerationReport, session: AuthPayload): boolean => {
    switch (report.targetType) {
      case 'user':
        return report.targetId === session.userId;
      case 'job': {
        const job = jobsById.get(report.targetId);
        return !!job && canInOrg(session, job.orgId, 'manage_jobs');
      }
      case 'message': {
        const message = messagesById.get(report.targetId);
        return !!message && profilesById.get(message.senderId)?.userId === session.userId;
      }
      case 'evidence': {
        const evidence = evidenceById.get(report.targetId);
        return !!evidence && profilesById.get(evidence.subjectId)?.userId === session.userId;
      }
      case 'review':
        return employerReviewsById.get(report.targetId)?.reviewerId === session.userId;
      case 'portfolio_project':
        return portfolioProjectsById.get(report.targetId)?.userId === session.userId;
      default:
        return false;
    }
  };

  /**
   * The message a report is about, or undefined. Anyone can file a report with
   * any id, so it counts only when the reporter received it: a person in that
   * conversation, not its author. Otherwise a report would open other people's
   * private messages to a moderator (GAP-295).
   */
  const reportedMessage = (report: ModerationReport): Message | undefined => {
    if (report.targetType !== 'message') return undefined;
    const message = messagesById.get(report.targetId);
    const reporterProfileId = profilesByUserId.get(report.reporterId)?.id;
    if (!message || !reporterProfileId || message.senderId === reporterProfileId) return undefined;
    const participants = threadParticipantsByThreadId.get(message.threadId) ?? [];
    return participants.some((p) => p.userId === reporterProfileId) ? message : undefined;
  };

  /** The account a decision on this report can suspend: the person, or the message's author. */
  const accountReported = (report: ModerationReport): string | undefined => {
    if (report.targetType === 'user') return report.targetId;
    // Receipt was checked when the sender was suspended. The reporter may have
    // erased their account since, which must not make that decision permanent.
    const decided = report.status === 'resolved' && isAccountSanction(report);
    const message = decided ? messagesById.get(report.targetId) : reportedMessage(report);
    return message && profilesById.get(message.senderId)?.userId;
  };

  /** A report as a moderator reads it: with the reported message, never the rest of the conversation. */
  const moderatorView = (report: ModerationReport) => {
    const message = reportedMessage(report);
    if (!message) return report;
    const sender = profilesById.get(message.senderId);
    return {
      ...report,
      reportedMessage: {
        content: message.content,
        sentAt: message.createdAt,
        senderName: sender?.fullName,
        senderUserId: sender?.userId,
      },
    };
  };

  /**
   * Is this report about the person or their content? The appeal rule, without
   * its platform-admin pass for jobs: a moderator is not on every hiring team.
   */
  const isModerationSubject = (report: ModerationReport, session: AuthPayload): boolean => {
    if (report.targetType === 'job') {
      const job = jobsById.get(report.targetId);
      return !!job && memberMay(session.userId, job.orgId, 'manage_jobs');
    }
    if (report.targetType === 'user') {
      return (
        report.targetId === session.userId ||
        profilesById.get(report.targetId)?.userId === session.userId
      );
    }
    return mayAppealModerationDecision(report, session);
  };

  app.get('/api/v1/moderation/reports/my', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const myReports = Array.from(moderationReportsById.values()).filter(
      (r) => r.reporterId === session.userId
    );
    // Enforcement decisions about this account or its content, so the person
    // can find and appeal them (SEC-07). Only decided, appealable ones: a
    // pending report shown to its subject tips them off and, with its
    // timestamp, can identify the reporter (review R2-3). Neither the
    // reporter nor the deciding moderator is named.
    const aboutMe = Array.from(moderationReportsById.values())
      .filter(
        (r) =>
          r.status === 'resolved' &&
          r.actionTaken !== 'none' &&
          r.actionTaken !== 'dismissed' &&
          mayAppealModerationDecision(r, session)
      )
      .map(
        ({ reporterId: _reporter, details: _details, resolvedBy: _resolvedBy, ...rest }) => rest
      );
    return reply.status(200).send({ reports: myReports, total: myReports.length, aboutMe });
  });

  // 4. Moderator Queue: List reports with optional filters
  app.get('/api/v1/moderation/reports', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    assertModeratorAuthority(session.roles);

    const query = req.query as
      { status?: string; targetType?: string; severity?: string } | undefined;
    let list = Array.from(moderationReportsById.values());

    if (query?.status) {
      list = list.filter((r) => r.status === query.status);
    }
    if (query?.targetType) {
      list = list.filter((r) => r.targetType === query.targetType);
    }
    if (query?.severity) {
      list = list.filter((r) => r.severity === query.severity);
    }

    return reply.status(200).send({ reports: list.map(moderatorView), total: list.length });
  });

  // 5. Get report details
  app.get(
    '/api/v1/moderation/reports/:id',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const report = moderationReportsById.get(id);
      if (!report) {
        throw new DomainError('NOT_FOUND', `Moderation report with ID "${id}" not found.`);
      }

      const isModerator = session.roles.includes('moderator') || isPlatformAdmin(session.roles);
      if (!isModerator && report.reporterId !== session.userId) {
        throw new DomainError('FORBIDDEN', 'Access denied to this moderation report.');
      }

      return reply.status(200).send({ report: isModerator ? moderatorView(report) : report });
    }
  );

  // Reports being changed right now, and the accounts they are about. Every step
  // below checks the case, waits for the store and only then updates the Maps, so
  // two people acting at once would both pass the check, and the case and the
  // account could end up disagreeing. The account counts too: two reports about
  // one person both decide whether that person is suspended.
  // One set is enough: there is one API process per database (ADR-015).
  const casesInProgress = new Set<string>();
  const oneAtATime =
    (
      reportIdOf: (id: string) => string | undefined,
      handler: (
        req: FastifyRequest<{ Params: { id: string } }>,
        reply: FastifyReply
      ) => Promise<unknown>
    ) =>
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      extractUser(req);
      const reportId = reportIdOf(req.params.id) ?? req.params.id;
      const report = moderationReportsById.get(reportId);
      const accountId = report && accountReported(report);
      const keys = accountId ? [reportId, `account:${accountId}`] : [reportId];
      if (keys.some((key) => casesInProgress.has(key))) {
        throw new DomainError(
          'CONFLICT',
          'Someone else is changing this case, or another case about the same account, right now. Reload it and try again.'
        );
      }
      for (const key of keys) casesInProgress.add(key);
      try {
        return await handler(req, reply);
      } finally {
        for (const key of keys) casesInProgress.delete(key);
      }
    };

  // 6. Transition report status (BR-34)
  app.patch(
    '/api/v1/moderation/reports/:id/status',
    oneAtATime(
      (id) => id,
      async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
        const session = extractUser(req);
        const { id } = req.params;
        const input = UpdateModerationReportStatusInputSchema.parse(req.body);

        const report = moderationReportsById.get(id);
        if (!report) {
          throw new DomainError('NOT_FOUND', `Moderation report with ID "${id}" not found.`);
        }

        assertModeratorAuthority(session.roles);
        assertNotOwnModerationCase(report, session.userId, isModerationSubject(report, session));
        const updated = transitionReportStatus(report, input.status, {
          userId: session.userId,
          roles: session.roles,
        });
        await storage.moderation.saveReport(updated);
        moderationReportsById.set(id, updated);

        return reply.status(200).send({ report: updated });
      }
    )
  );

  // 7. Resolve moderation report with enforcement action (BR-068, WIT-008, WIT-013)
  app.post(
    '/api/v1/moderation/reports/:id/resolve',
    oneAtATime(
      (id) => id,
      async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
        const session = extractUser(req);
        const { id } = req.params;
        const input = ResolveModerationReportInputSchema.parse(req.body);

        const report = moderationReportsById.get(id);
        if (!report) {
          throw new DomainError('NOT_FOUND', `Moderation report with ID "${id}" not found.`);
        }

        assertModeratorAuthority(session.roles);
        const reportedAccountId = accountReported(report);
        if (report.targetType === 'message') {
          if (reportedAccountId === session.userId) {
            throw new DomainError(
              'FORBIDDEN',
              'You cannot decide a report about your own message.'
            );
          }
          if (input.action === 'user_banned') {
            throw new DomainError(
              'VALIDATION_FAILED',
              'A message report can suspend its sender. Report the account to ban it.'
            );
          }
          if (
            input.action === 'user_suspended' &&
            (!reportedAccountId || !usersById.has(reportedAccountId))
          ) {
            throw new DomainError(
              'VALIDATION_FAILED',
              'There is no sender to suspend: the message is gone, or the person who reported it did not receive it.'
            );
          }
        }
        // Nobody decides their own case (security audit SEC-06, Q1-04).
        assertNotOwnModerationCase(report, session.userId, isModerationSubject(report, session));
        // Suspending or banning a platform admin is a platform admin's decision,
        // never a moderator's (SEC-06: a moderator could lock every admin out).
        if (
          reportedAccountId &&
          (input.action === 'user_suspended' || input.action === 'user_banned') &&
          isPlatformAdmin(usersById.get(reportedAccountId)?.roles) &&
          !isPlatformAdmin(session.roles)
        ) {
          throw new DomainError(
            'FORBIDDEN',
            'Only a platform admin can suspend or ban a platform admin.'
          );
        }

        // A permanent ban takes two platform admins acting with their own
        // sessions (BR-068). The second approver used to be an id the first
        // admin typed into the request (SEC-06); now the first call proposes the
        // ban and a different admin's call confirms it. secondApproverId in the
        // body is ignored.
        let secondApproverId: string | undefined;
        let secondApproverRoles: string[] | undefined;
        if (input.action === 'user_banned') {
          if (report.status === 'resolved' || report.status === 'dismissed') {
            throw new DomainError(
              'INVALID_STATE_TRANSITION',
              `Report with ID "${report.id}" has already reached terminal status "${report.status}".`
            );
          }
          let proposal = pendingBanProposals.get(report.id);
          // A proposal lapses after a day, or when its proposer is no longer an
          // active platform admin; otherwise it would block every later ban on
          // this report (review R2-7).
          if (proposal) {
            const proposer = usersById.get(proposal.userId);
            // Every real session has an account; test-mode tokens may not, and
            // then the roles recorded with the proposal stand.
            const stillAdmin = proposer
              ? accountAccess(proposer) === 'full' && isPlatformAdmin(proposer.roles)
              : isPlatformAdmin(proposal.roles);
            if (!stillAdmin || Date.now() - proposal.proposedAt > BAN_PROPOSAL_TTL_MS) {
              pendingBanProposals.delete(report.id);
              proposal = undefined;
            }
          }
          if (!proposal || proposal.userId === session.userId) {
            if (!isPlatformAdmin(session.roles)) {
              throw new DomainError(
                'FORBIDDEN',
                'Permanent account termination requires Platform Admin authority (BR-068).'
              );
            }
            pendingBanProposals.set(report.id, {
              userId: session.userId,
              roles: session.roles,
              proposedAt: Date.now(),
            });
            auditLogs.push({
              event: 'moderation.ban_proposed',
              actorId: session.userId,
              targetId: report.id,
              timestamp: new Date().toISOString(),
            });
            return reply.status(202).send({
              report,
              pendingApproval: true,
              message: 'Ban proposed. A second platform admin must confirm it.',
            });
          }
          secondApproverId = proposal.userId;
          secondApproverRoles = usersById.get(proposal.userId)?.roles ?? proposal.roles;
        }

        const resolved = resolveModerationReport({
          report,
          action: input.action,
          resolutionNotes: input.resolutionNotes,
          resolver: { userId: session.userId, roles: session.roles },
          secondApproverId,
          secondApproverRoles,
        });

        // The account or the job first, the decision after it: if the first fails,
        // the case is still open and can be decided again; the other way round it
        // would say "suspended" about an active account and refuse a second try.
        if (resolved.actionTaken === 'user_suspended' && reportedAccountId) {
          const user = usersById.get(reportedAccountId);
          if (user) {
            const status = stricterStatus(
              (user.status ?? 'active') as SanctionedStatus,
              'suspended'
            );
            await persist({ kind: 'user', base: user, value: { ...user, status } });
          }
        } else if (resolved.actionTaken === 'user_banned' && resolved.targetType === 'user') {
          const user = usersById.get(resolved.targetId);
          if (user) {
            await persist({ kind: 'user', base: user, value: { ...user, status: 'deactivated' } });
          }
        } else if (resolved.actionTaken === 'content_removed' && resolved.targetType === 'job') {
          const job = jobsById.get(resolved.targetId);
          if (job && job.status !== 'closed' && job.status !== 'archived') {
            await persist({
              kind: 'job',
              base: job,
              value: { ...job, status: 'closed', updatedAt: new Date().toISOString() },
            });
          }
        }

        await storage.moderation.saveReport(resolved);
        moderationReportsById.set(id, resolved);
        pendingBanProposals.delete(id);

        await dispatchJob({
          type: 'moderation.report_resolved',
          payload: {
            reportId: resolved.id,
            action: resolved.actionTaken,
            targetId: resolved.targetId,
          },
          enqueuedAt: new Date().toISOString(),
        });

        return reply.status(200).send({ report: resolved });
      }
    )
  );

  // 8. Submit an appeal against an adverse moderation action (WIT-013, BR-154)
  app.post(
    '/api/v1/moderation/reports/:id/appeal',
    oneAtATime(
      (id) => id,
      async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
        const session = extractUser(req);
        const { id } = req.params;
        const input = CreateModerationAppealInputSchema.parse(req.body);

        const report = moderationReportsById.get(id);
        if (!report) {
          throw new DomainError('NOT_FOUND', `Moderation report with ID "${id}" not found.`);
        }

        // Only whoever the decision was about may appeal it (security audit
        // SEC-07: anyone could, and a reporter could pre-empt the real appeal,
        // since one pending appeal per report is allowed).
        if (!mayAppealModerationDecision(report, session)) {
          throw new DomainError(
            'FORBIDDEN',
            'Only the person or team this decision was about can appeal it.'
          );
        }

        const existingAppeals = Array.from(moderationAppealsById.values());
        const appeal = createModerationAppeal(
          report,
          session.userId,
          input.reason,
          existingAppeals
        );
        await storage.moderation.saveAppeal(appeal);
        moderationAppealsById.set(appeal.id, appeal);

        await dispatchJob({
          type: 'moderation.appeal_submitted',
          payload: { appealId: appeal.id, reportId: report.id, appellantId: appeal.appellantId },
          enqueuedAt: new Date().toISOString(),
        });

        return reply.status(201).send({ appeal });
      }
    )
  );

  // 9. List appeals (Moderator Queue)
  app.get('/api/v1/moderation/appeals', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    assertModeratorAuthority(session.roles);

    const appeals = Array.from(moderationAppealsById.values());
    return reply.status(200).send({ appeals, total: appeals.length });
  });

  /** What an account's status is once this one decision about it no longer counts. */
  const statusWithoutDecision = async (accountId: string, decision: ModerationReport) => {
    // A suspension in the console names its own report, which is counted below.
    const change = (
      await storage.adminAudit.list({
        eventName: 'USER_STATUS_UPDATED',
        targetId: accountId,
        limit: 100,
      })
    ).find((entry) => !entry.metadata.reportId);
    return accountStatusWithout({
      reversedReportId: decision.id,
      reports: Array.from(moderationReportsById.values()).filter(
        (r) => isAccountSanction(r) && accountReported(r) === accountId
      ),
      lastAdminChange: change && {
        status: change.metadata.newStatus as SanctionedStatus,
        at: change.createdAt,
      },
    });
  };

  // 10. Review and decide on an appeal
  app.post(
    '/api/v1/moderation/appeals/:id/review',
    oneAtATime(
      (id) => moderationAppealsById.get(id)?.reportId,
      async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
        const session = extractUser(req);
        const { id } = req.params;
        const input = ReviewModerationAppealInputSchema.parse(req.body);

        const appeal = moderationAppealsById.get(id);
        if (!appeal) {
          throw new DomainError('NOT_FOUND', `Appeal with ID "${id}" not found.`);
        }

        assertModeratorAuthority(session.roles);
        const decided = moderationReportsById.get(appeal.reportId);
        if (decided) {
          assertMayDecideAppeal({
            report: decided,
            appeal,
            decision: input.decision,
            reviewer: { userId: session.userId, roles: session.roles },
            isSubject: isModerationSubject(decided, session),
          });
        }

        const reviewed = reviewModerationAppeal(appeal, input.decision, input.decisionNotes, {
          userId: session.userId,
          roles: session.roles,
        });

        // If appeal is upheld, the report's penalty is reversed; the appeal and
        // the report are stored together, then the Maps change (TS-03).
        const original =
          reviewed.status === 'upheld' ? moderationReportsById.get(reviewed.reportId) : undefined;
        const reversed: ModerationReport | undefined = original && {
          ...original,
          actionTaken: 'dismissed',
          status: 'dismissed',
          updatedAt: new Date().toISOString(),
        };
        // Only the decision under appeal is undone (GAP-296): a warning changed no
        // account, and another suspension or ban stays. Read before anything is saved.
        const accountId = original && isAccountSanction(original) && accountReported(original);
        // The account is read first, so a change made meanwhile refuses this one.
        const user = accountId ? usersById.get(accountId) : undefined;
        const restoredStatus = accountId
          ? await statusWithoutDecision(accountId, original)
          : undefined;
        // The account first, for the same reason as when a report is decided.
        if (restoredStatus && user && user.passwordHash !== ERASED_CREDENTIAL) {
          await persist({ kind: 'user', base: user, value: { ...user, status: restoredStatus } });
        }
        await storage.moderation.saveAppealReview(reviewed, reversed);
        moderationAppealsById.set(id, reviewed);

        if (reversed) {
          moderationReportsById.set(reversed.id, reversed);
        }

        await dispatchJob({
          type: 'moderation.appeal_reviewed',
          payload: { appealId: reviewed.id, status: reviewed.status },
          enqueuedAt: new Date().toISOString(),
        });

        return reply.status(200).send({ appeal: reviewed });
      }
    )
  );
}
