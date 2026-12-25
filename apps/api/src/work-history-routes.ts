/**
 * Work history, work-email verification and employment references (F-94, F-84,
 * F-162). Moved out of server.ts with no behaviour change (ADR-022, plan
 * TS-12). The Maps stay owned by server.ts because persist(), boot hydration,
 * data export, account erasure and import read or fill them; every write goes
 * through persist().
 */
import crypto from 'node:crypto';
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { emailDeliveryConfigured, type ServerEnv } from '@talentsphere/config';
import {
  DomainError,
  REFERENCE_RECEIVED_TITLE,
  assertCorporateEmailEligible,
  assertEmailCodeIssuable,
  assertReferenceRequestAllowed,
  buildWorkHistoryGraph,
  calculateVerificationScoreAndBadge,
  canViewProfile,
  createWorkHistory,
  isPlatformAdmin,
  statusForOthers,
  isVerifiedHiringViewer,
  referenceLinkExpired,
  requestEmploymentReference,
  resolveEmployerDomain,
  submitEmploymentReference,
  verifyCorporateEmail,
  type AuthPayload,
  type EmploymentReference,
  type ImportSource,
  type Notification,
  type NotificationType,
  type Profile,
  type Role,
  type VerifiedWorkHistory,
} from '@talentsphere/domain';
import {
  CreateWorkHistoryInputSchema,
  QueryWorkHistoryGraphSchema,
  RequestEmploymentReferenceInputSchema,
  SubmitEmploymentReferenceInputSchema,
  VerifyWorkHistoryEmailInputSchema,
} from '@talentsphere/contracts';
import { createTurns } from './in-turn.js';
import type {
  CoreOp,
  EmailChallenge,
  StoredOrganization,
  StoredReference,
  StoredUser,
  StoredWorkHistory,
} from './storage/index.js';

export interface WorkHistoryRouteDeps {
  env: ServerEnv;
  extractUser(req: FastifyRequest): AuthPayload;
  /** Null when the request has no valid session, instead of a 401. */
  maybeExtractUser(req: FastifyRequest): AuthPayload | null;
  /** The session sent with the request, whether or not it is still valid. */
  sessionSourceOf(req: FastifyRequest): unknown;
  persist(...ops: CoreOp[]): Promise<void>;
  sha256Hex(value: string): string;
  /** Keyed: a code has a million values, so a plain hash of it can be reversed (GAP-314). */
  hashWorkEmailCode(workHistoryId: string, code: string): string;
  safeEqualHex(a: string, b: string): boolean;
  /** The notification to store, or null when the recipient does not want it. */
  notificationFor(params: {
    recipientId: string;
    type: NotificationType;
    title: string;
    body: string;
    referenceType?: string;
    referenceId?: string;
  }): Notification | null;
  /** The candidate applied to a team of this member, and has not withdrawn. */
  sharedWithTeamOf(candidate: Profile, member: Profile): boolean;
  viewerIsConnected(viewerId: string | undefined, profile: { userId: string }): boolean;
  hasHiringMembership(userId: string | undefined): boolean;
  /** Shared with account erasure. */
  cancelQueuedWorkHistoryEmails(historyIds: string[], referenceIds: string[]): Promise<void>;
  usersById: ReadonlyMap<string, StoredUser>;
  usersByEmail: ReadonlyMap<string, StoredUser>;
  profilesById: ReadonlyMap<string, Profile>;
  profilesByUserId: ReadonlyMap<string, Profile>;
  organizationsById: ReadonlyMap<string, StoredOrganization>;
  importSourceByRecordId: ReadonlyMap<string, ImportSource>;
  verifiedWorkHistoriesById: ReadonlyMap<string, StoredWorkHistory>;
  verifiedWorkHistoriesByCandidateId: ReadonlyMap<string, StoredWorkHistory[]>;
  employmentReferencesById: ReadonlyMap<string, StoredReference>;
  employmentReferencesByHistoryId: ReadonlyMap<string, StoredReference[]>;
  /** Key: `${candidateId}:${clientRequestId}`. */
  workHistoriesByClientRequest: ReadonlyMap<string, StoredWorkHistory>;
  /** Key: `${candidateId}:${clientRequestId}`. */
  referencesByClientRequest: ReadonlyMap<string, StoredReference>;
  emailChallengesByHistoryId: ReadonlyMap<string, EmailChallenge>;
  /** Send times per budget key. Written here; account erasure clears a person's keys. */
  sendLog: Map<string, number[]>;
}

export function registerWorkHistoryRoutes(app: FastifyInstance, deps: WorkHistoryRouteDeps): void {
  const {
    env,
    extractUser,
    maybeExtractUser,
    sessionSourceOf,
    persist,
    sha256Hex,
    hashWorkEmailCode,
    safeEqualHex,
    notificationFor,
    sharedWithTeamOf,
    viewerIsConnected,
    hasHiringMembership,
    cancelQueuedWorkHistoryEmails,
    usersById,
    usersByEmail,
    profilesById,
    profilesByUserId,
    organizationsById,
    importSourceByRecordId,
    verifiedWorkHistoriesById,
    verifiedWorkHistoriesByCandidateId,
    employmentReferencesById,
    employmentReferencesByHistoryId,
    workHistoriesByClientRequest,
    referencesByClientRequest,
    emailChallengesByHistoryId,
    sendLog,
  } = deps;

  const EMAIL_CHALLENGE_TTL_MS = 15 * 60 * 1000;
  const EMAIL_CHALLENGE_MAX_ATTEMPTS = 5;
  // Sliding-window send logs for the budgets in assertEmailCodeIssuable /
  // assertReferenceRequestAllowed (C-06). Keys: `code-user:<id>`,
  // `code-addr:<email>`, `ref-user:<id>`. Per process, like the limiter store.
  // A send is reserved synchronously right after its budget check (no await
  // in between), so parallel requests see each other; a failed send releases
  // its reservation (K-05).
  const HOUR_MS = 60 * 60 * 1000;
  const sendsWithin = (key: string, windowMs: number): number => {
    const now = Date.now();
    const recent = (sendLog.get(key) || []).filter((t) => now - t < windowMs);
    if (recent.length) sendLog.set(key, recent);
    else sendLog.delete(key);
    return recent.length;
  };
  // Keys are pruned when read again; ones never read again are swept here,
  // at most once a minute once the log is large (K-12). 24 h is the longest
  // window any budget reads.
  let lastSendLogSweepMs = 0;
  const reserveSends = (...keys: string[]): (() => void) => {
    // A unique stamp per reservation, so release removes exactly this one.
    const now = Date.now();
    const stamp = now + Math.random() / 2;
    for (const key of keys) sendLog.set(key, [...(sendLog.get(key) || []), stamp]);
    if (sendLog.size > 10_000 && now - lastSendLogSweepMs >= 60_000) {
      lastSendLogSweepMs = now;
      for (const [key, times] of sendLog) {
        if (now - times[times.length - 1] >= 24 * HOUR_MS) sendLog.delete(key);
      }
    }
    return () => {
      for (const key of keys) {
        const list = sendLog.get(key);
        const at = list ? list.indexOf(stamp) : -1;
        if (list && at >= 0) list.splice(at, 1);
        if (list && list.length === 0) sendLog.delete(key);
      }
    };
  };

  // Response projections: replay keys and token hashes never leave the API.
  const publicWorkHistory = (
    h: StoredWorkHistory
  ): VerifiedWorkHistory & { importedFrom?: ImportSource } => {
    const { clientRequestId: _replayKey, ...rest } = h;
    const importedFrom = importSourceByRecordId.get(h.id);
    return importedFrom ? { ...rest, importedFrom } : rest;
  };
  const publicReference = (r: StoredReference): Omit<EmploymentReference, 'token'> => {
    const { tokenHash: _tokenHash, clientRequestId: _replayKey, ...rest } = r;
    return rest;
  };

  // Both replay guards read, wait for the store and then write, so two copies
  // of one request sent together take turns: the second sees the first's record.
  const createTurn = createTurns();
  const referenceTurn = createTurns();

  // 1. Add Work History Entry (F-94)
  app.post('/api/v1/candidates/work-history', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const body = CreateWorkHistoryInputSchema.parse(req.body);
    return createTurn(session.userId, async () => {
      // Replay guard: retrying the same submission (double tap, timeout after
      // the server already committed) must not create a second record.
      const dedupeKey = body.clientRequestId
        ? `${session.userId}:${body.clientRequestId}`
        : undefined;
      if (dedupeKey) {
        const existing = workHistoriesByClientRequest.get(dedupeKey);
        if (existing) {
          return reply.status(200).send({
            workHistory: publicWorkHistory(existing),
            message: 'Attestation already recorded for this submission.',
            deduplicated: true,
          });
        }
      }

      if (body.companyId && !organizationsById.has(body.companyId)) {
        throw new DomainError(
          'VALIDATION_FAILED',
          'companyId does not match a known organization.'
        );
      }

      const candidateId = session.userId;

      const history = createWorkHistory({
        candidateId,
        companyName: body.companyName,
        companyId: body.companyId,
        title: body.title,
        employmentType: body.employmentType,
        startDate: body.startDate,
        endDate: body.endDate,
        isCurrent: body.isCurrent,
        description: body.description,
        corporateEmail: body.corporateEmail,
        skills: body.skills,
      });

      const stored: StoredWorkHistory = { ...history, clientRequestId: body.clientRequestId };
      await persist({ kind: 'workHistory', value: stored });

      return reply.status(201).send({
        workHistory: publicWorkHistory(stored),
        message: 'Work history record created successfully.',
      });
    });
  });

  /**
   * Every mailbox the candidate controls (K-01): the account email, each
   * role's verified work email, and each address with a pending code. None
   * may vouch for them.
   */
  const candidateMailboxes = (candidateId: string): string[] => {
    const mailboxes: string[] = [];
    const accountEmail = usersById.get(candidateId)?.email;
    if (accountEmail) mailboxes.push(accountEmail);
    for (const history of verifiedWorkHistoriesByCandidateId.get(candidateId) ?? []) {
      if (history.corporateEmail) mailboxes.push(history.corporateEmail);
      const pending = emailChallengesByHistoryId.get(history.id)?.email;
      if (pending) mailboxes.push(pending);
    }
    return mailboxes;
  };
  /** The candidate's references on all their roles (K-01). */
  const candidateReferences = (candidateId: string): StoredReference[] =>
    (verifiedWorkHistoriesByCandidateId.get(candidateId) ?? []).flatMap(
      (history) => employmentReferencesByHistoryId.get(history.id) ?? []
    );

  // 2. Verify Corporate Email for Work History (F-94) — two steps.
  //
  // Step 1 (no verificationCode): policy check, then a single-use 6-digit code
  // is sent to the address. Step 2 (with verificationCode): the code proves the
  // candidate controls the mailbox, and only then is the record marked
  // email-verified. Previously step 1 alone marked the record verified, so
  // anyone could claim any corporate address they could type.
  app.post(
    '/api/v1/candidates/work-history/:id/verify-email',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const body = VerifyWorkHistoryEmailInputSchema.parse(req.body);

      const workHistory = verifiedWorkHistoriesById.get(id);
      if (!workHistory) {
        throw new DomainError('NOT_FOUND', `Work history record "${id}" not found.`);
      }

      if (workHistory.candidateId !== session.userId && !isPlatformAdmin(session.roles)) {
        // The same answer as for an unknown id (GAP-291).
        throw new DomainError('NOT_FOUND', `Work history record "${id}" not found.`);
      }

      // Only a domain the employer's organization claims can attest (Q1-02).
      const companyDomain = resolveEmployerDomain(workHistory, organizationsById.values());

      const email = body.corporateEmail.trim().toLowerCase();

      if (!body.verificationCode) {
        // Without a mail provider queued work fails permanently; do not say a code was sent.
        if (
          (env.NODE_ENV === 'production' || env.NODE_ENV === 'staging') &&
          !emailDeliveryConfigured(env)
        ) {
          throw new DomainError(
            'SERVICE_UNAVAILABLE',
            'Work-email verification is unavailable until email delivery is configured.'
          );
        }
        assertCorporateEmailEligible(email, companyDomain);
        assertEmailCodeIssuable({
          existing: emailChallengesByHistoryId.get(id),
          issuesByAccountLastHour: sendsWithin(`code-user:${session.userId}`, HOUR_MS),
          issuesToAddressLastDay: sendsWithin(`code-addr:${email}`, 24 * HOUR_MS),
          now: new Date(),
        });
        const releaseSend = reserveSends(`code-user:${session.userId}`, `code-addr:${email}`);
        const code = crypto.randomInt(0, 1_000_000).toString().padStart(6, '0');
        const now = new Date();
        const challenge: EmailChallenge = {
          workHistoryId: id,
          email,
          codeHash: hashWorkEmailCode(id, code),
          attempts: 0,
          expiresAt: new Date(now.getTime() + EMAIL_CHALLENGE_TTL_MS).toISOString(),
          createdAt: now.toISOString(),
        };
        // The worker delivers the code; it is never returned to the browser
        // that asked for it. The code and its email are saved together, so a
        // code never waits without its email (GAP-041), and a failure leaves
        // no cooldown and gives the budget back (K-05).
        try {
          await persist(
            { kind: 'emailChallenge', value: challenge },
            {
              kind: 'queueJob',
              value: {
                kind: 'work_history.email_verification_requested',
                payload: { workHistoryId: id, to: email, code, expiresAt: challenge.expiresAt },
              },
              // An earlier code no longer works. Still waiting for the
              // provider, its email could arrive after the new one.
              replaces: { payloadField: 'workHistoryId', values: [id] },
            }
          );
        } catch (err) {
          releaseSend();
          if (err instanceof DomainError) throw err;
          req.log.error({ err }, 'work email code could not be saved and queued');
          throw new DomainError('SERVICE_UNAVAILABLE', 'Verification email could not be queued.');
        }
        return reply.status(202).send({
          status: 'verification_pending',
          email,
          expiresAt: challenge.expiresAt,
          message: `Verification email queued for ${email}. Delivery is pending; enter the code after it arrives.`,
        });
      }

      const challenge = emailChallengesByHistoryId.get(id);
      if (!challenge || challenge.email !== email) {
        throw new DomainError(
          'VALIDATION_FAILED',
          'No verification is pending for this address. Request a new code.'
        );
      }
      if (Date.parse(challenge.expiresAt) <= Date.now()) {
        await persist({ kind: 'emailChallengeDelete', workHistoryId: id, base: challenge });
        throw new DomainError('VALIDATION_FAILED', 'This code has expired. Request a new code.');
      }
      if (challenge.attempts >= EMAIL_CHALLENGE_MAX_ATTEMPTS) {
        throw new DomainError(
          'RATE_LIMIT_EXCEEDED',
          'Too many incorrect codes. Request a new code.'
        );
      }
      if (!safeEqualHex(hashWorkEmailCode(id, body.verificationCode.trim()), challenge.codeHash)) {
        // base: two concurrent wrong guesses must count as two attempts —
        // the loser of the race is refused (409), never folded into one.
        await persist({
          kind: 'emailChallenge',
          value: { ...challenge, attempts: challenge.attempts + 1 },
          base: challenge,
        });
        throw new DomainError('VALIDATION_FAILED', 'That code is not correct.');
      }

      const existingRefs = employmentReferencesByHistoryId.get(id) || [];

      const updatedHistory = verifyCorporateEmail({
        workHistory,
        corporateEmail: email,
        companyDomain,
        references: existingRefs,
        candidateMailboxes: candidateMailboxes(workHistory.candidateId),
        otherReferees: candidateReferences(workHistory.candidateId),
      });

      const saved: StoredWorkHistory = {
        ...updatedHistory,
        clientRequestId: workHistory.clientRequestId,
      };
      await persist(
        { kind: 'workHistory', value: saved, base: workHistory },
        { kind: 'emailChallengeDelete', workHistoryId: id, base: challenge }
      );

      return reply.status(200).send({
        workHistory: publicWorkHistory(saved),
        message: 'Corporate email verified successfully.',
      });
    }
  );

  // 3. Request Employment Reference (F-94)
  app.post(
    '/api/v1/candidates/work-history/:id/references/request',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const body = RequestEmploymentReferenceInputSchema.parse(req.body);
      return referenceTurn(id, async () => {
        // Replay guard: a retried request with the same clientRequestId returns
        // the original reference instead of emailing the referee twice.
        const dedupeKey = body.clientRequestId
          ? `${session.userId}:${body.clientRequestId}`
          : undefined;
        if (dedupeKey) {
          const existing = referencesByClientRequest.get(dedupeKey);
          if (existing) {
            return reply.status(200).send({
              reference: publicReference(existing),
              message: 'Reference request already created for this submission.',
              deduplicated: true,
            });
          }
        }

        const workHistory = verifiedWorkHistoriesById.get(id);
        if (!workHistory) {
          throw new DomainError('NOT_FOUND', `Work history record "${id}" not found.`);
        }

        if (workHistory.candidateId !== session.userId && !isPlatformAdmin(session.roles)) {
          // The same answer as for an unknown id (GAP-291).
          throw new DomainError('NOT_FOUND', `Work history record "${id}" not found.`);
        }

        if (
          (env.NODE_ENV === 'production' || env.NODE_ENV === 'staging') &&
          !emailDeliveryConfigured(env)
        ) {
          throw new DomainError(
            'SERVICE_UNAVAILABLE',
            'Reference invitations are unavailable until email delivery is configured.'
          );
        }
        assertReferenceRequestAllowed({
          requestsByAccountLastHour: sendsWithin(`ref-user:${session.userId}`, HOUR_MS),
        });

        const refereeUserId = usersByEmail.get(body.refereeEmail.trim().toLowerCase())?.id;

        // Anti-self checks compare against the candidate, also when an admin
        // asks on their behalf (C-17).
        const requested = requestEmploymentReference({
          workHistoryId: id,
          candidateId: workHistory.candidateId,
          candidateUserId: workHistory.candidateId,
          candidateEmail: usersById.get(workHistory.candidateId)?.email,
          refereeUserId,
          refereeName: body.refereeName,
          refereeEmail: body.refereeEmail,
          relationship: body.relationship,
          roleCorporateEmail: workHistory.corporateEmail,
          candidateMailboxes: candidateMailboxes(workHistory.candidateId),
          existingReferences: employmentReferencesByHistoryId.get(id) ?? [],
        });

        // The one-time token is the referee's credential. It is emailed to the
        // referee (worker) and stored only as a hash; the candidate never sees
        // it, so the candidate cannot submit their own reference.
        const { token, ...rest } = requested;
        const stored: StoredReference = {
          ...rest,
          tokenHash: token ? sha256Hex(token) : undefined,
          clientRequestId: body.clientRequestId,
        };
        const releaseSend = reserveSends(`ref-user:${session.userId}`);
        const candidateName = profilesByUserId.get(workHistory.candidateId)?.fullName;
        // The request and its invitation are saved together (GAP-041): after a
        // failure, a retry (same or new clientRequestId) asks again (K-02).
        try {
          await persist(
            { kind: 'reference', value: stored },
            {
              kind: 'queueJob',
              value: {
                kind: 'reference.requested',
                payload: {
                  referenceId: stored.id,
                  to: stored.refereeEmail,
                  refereeName: stored.refereeName,
                  candidateName,
                  companyName: workHistory.companyName,
                  title: workHistory.title,
                  token,
                },
              },
            }
          );
        } catch (err) {
          releaseSend();
          if (err instanceof DomainError) throw err;
          req.log.error({ err }, 'reference invitation could not be saved and queued');
          throw new DomainError('SERVICE_UNAVAILABLE', 'Reference invitation could not be queued.');
        }

        return reply.status(201).send({
          reference: publicReference(stored),
          message: 'Employment reference request queued; email delivery is pending.',
        });
      });
    }
  );

  // Referee-facing: what am I being asked to vouch for? Requires the emailed
  // token (sent as a header so it stays out of URLs and access logs).
  app.get(
    '/api/v1/references/:refId',
    async (req: FastifyRequest<{ Params: { refId: string } }>, reply: FastifyReply) => {
      const reference = employmentReferencesById.get(req.params.refId);
      const presented = req.headers['x-reference-token'];
      const token = typeof presented === 'string' ? presented.trim() : '';
      if (
        !reference ||
        !reference.tokenHash ||
        !token ||
        !safeEqualHex(sha256Hex(token), reference.tokenHash) ||
        referenceLinkExpired(reference)
      ) {
        // One answer for "no such reference" and "wrong token": the endpoint
        // must not confirm which reference ids exist.
        throw new DomainError('NOT_FOUND', 'This reference link is invalid or has been used.');
      }
      const history = verifiedWorkHistoriesById.get(reference.workHistoryId);
      return reply.status(200).send({
        reference: {
          id: reference.id,
          status: reference.status,
          relationship: reference.relationship,
          refereeName: reference.refereeName,
          candidateName: profilesByUserId.get(reference.candidateId)?.fullName ?? 'The candidate',
          companyName: history?.companyName,
          title: history?.title,
          startDate: history?.startDate,
          endDate: history?.endDate,
          isCurrent: history?.isCurrent,
        },
      });
    }
  );

  // 4. Submit Employment Reference (F-94)
  app.post(
    '/api/v1/candidates/work-history/references/:refId/submit',
    async (req: FastifyRequest<{ Params: { refId: string } }>, reply: FastifyReply) => {
      const session = maybeExtractUser(req);
      const { refId } = req.params;
      const body = SubmitEmploymentReferenceInputSchema.parse(req.body);

      const reference = employmentReferencesById.get(refId);
      if (!reference) {
        throw new DomainError('NOT_FOUND', `Employment reference "${refId}" not found.`);
      }

      if (session && session.userId === reference.candidateId) {
        throw new DomainError('FORBIDDEN', 'Candidate cannot submit their own reference.');
      }

      // Proof that the submitter received the referee's email. The token is
      // REQUIRED: an omitted token used to skip the check entirely, so anyone
      // holding the reference id (the candidate gets it in the request
      // response) could submit a glowing reference for themselves.
      // Sign-in alone is not accepted as proof: account emails are not
      // verified, so an account named after the referee's address proves
      // nothing about who controls that mailbox.
      if (
        !body.token ||
        !reference.tokenHash ||
        !safeEqualHex(sha256Hex(body.token.trim()), reference.tokenHash) ||
        referenceLinkExpired(reference)
      ) {
        throw new DomainError(
          'UNAUTHORIZED',
          'This reference can only be submitted from the link sent to the referee.'
        );
      }

      const submitted = submitEmploymentReference({
        reference,
        confirmDates: body.confirmDates,
        confirmTitle: body.confirmTitle,
        ratings: {
          technicalProficiency: body.technicalProficiency,
          collaborationRating: body.collaborationRating,
          deliveryReliability: body.deliveryReliability,
          leadershipRating: body.leadershipRating,
        },
        endorsedSkills: body.endorsedSkills,
        summaryNotes: body.summaryNotes,
      });
      // Single use: the token dies with the submission. The referee is the
      // account that presented the token while signed in, or nobody: the
      // address-based guess made when the reference was requested proves
      // nothing (account emails are not verified), and it is what peer
      // review trusts (review REV-03).
      const updatedRef: StoredReference = {
        ...submitted,
        refereeId: session?.userId,
        tokenHash: undefined,
        clientRequestId: reference.clientRequestId,
      };

      // base on both: the token is single use, and the role's score must be
      // computed from the references as they are, not as they were.
      const ops: CoreOp[] = [{ kind: 'reference', value: updatedRef, base: reference }];
      const workHistory = verifiedWorkHistoriesById.get(reference.workHistoryId);
      let updatedHistory: StoredWorkHistory | undefined;
      if (workHistory) {
        const refs = (employmentReferencesByHistoryId.get(reference.workHistoryId) || []).map(
          (r) => (r.id === refId ? updatedRef : r)
        );
        const { score, badgeTier, status } = calculateVerificationScoreAndBadge(workHistory, refs, {
          candidateMailboxes: candidateMailboxes(workHistory.candidateId),
        });
        updatedHistory = {
          ...workHistory,
          verificationScore: score,
          badgeTier,
          verificationStatus: status,
          updatedAt: new Date().toISOString(),
        };
        ops.push({ kind: 'workHistory', value: updatedHistory, base: workHistory });
      }
      const candidateProfileId = profilesByUserId.get(reference.candidateId)?.id;
      const referenceNotice = candidateProfileId
        ? notificationFor({
            recipientId: candidateProfileId,
            type: 'reference_received',
            title: REFERENCE_RECEIVED_TITLE,
            body: workHistory
              ? `For ${workHistory.title} at ${workHistory.companyName}.` +
                (updatedHistory && updatedHistory.badgeTier !== 'none'
                  ? ` That role is now ${updatedHistory.badgeTier} tier.`
                  : '')
              : 'Their response is now part of your work history.',
            referenceType: 'work_history',
            referenceId: reference.workHistoryId,
          })
        : null;
      if (referenceNotice) ops.push({ kind: 'notification', value: referenceNotice });
      await persist(...ops);

      return reply.status(200).send({
        reference: publicReference(updatedRef),
        // The referee sees the outcome of their own submission, not the
        // candidate's record (no corporate email or description).
        workHistory: updatedHistory
          ? {
              id: updatedHistory.id,
              verificationScore: updatedHistory.verificationScore,
              badgeTier: updatedHistory.badgeTier,
              verificationStatus: updatedHistory.verificationStatus,
            }
          : undefined,
        message: 'Employment reference submitted successfully.',
      });
    }
  );

  /**
   * Who is reading a candidate's work history, and may they? A work history
   * is part of the profile, so it follows the profile's visibility exactly as
   * GET /profile/:id does (gap G-03: it used to be readable by anyone).
   * `candidateId` is the person's user id; the graph also accepts a profile id.
   */
  const workHistoryReader = (req: FastifyRequest, candidateId: string) => {
    // A token that was sent but is expired or revoked is a 401, so the web
    // app signs the person in again instead of showing a private profile's
    // own owner a "forbidden" (review REV-12). No token: an anonymous read.
    const session = sessionSourceOf(req) ? extractUser(req) : null;
    const profile = profilesByUserId.get(candidateId) ?? profilesById.get(candidateId);
    if (!profile) {
      throw new DomainError('NOT_FOUND', 'Candidate not found.');
    }
    // A hiring team the candidate applied to sees their work history whatever
    // the profile's visibility, as the pipeline already shows their profile
    // and evidence (review REV-08).
    const viewerProfile = session ? profilesByUserId.get(session.userId) : undefined;
    const appliedToViewer = !!viewerProfile && sharedWithTeamOf(profile, viewerProfile);
    if (
      !appliedToViewer &&
      !canViewProfile(profile, session?.userId, (session?.roles ?? []) as Role[], {
        isConnected: viewerIsConnected(session?.userId, profile),
        hasHiringMembership: hasHiringMembership(session?.userId),
      })
    ) {
      throw new DomainError(
        'FORBIDDEN',
        'This profile is private or restricted to authorized roles.'
      );
    }
    const isOwnerOrAdmin =
      !!session && (session.userId === profile.userId || isPlatformAdmin(session.roles));
    // Hiring accounts see every role a visible profile lists, with its status;
    // everyone else sees only roles that were verified.
    const seesUnverified =
      isOwnerOrAdmin ||
      appliedToViewer ||
      (!!session && isVerifiedHiringViewer(session.roles, hasHiringMembership(session.userId)));
    return { profile, userId: profile.userId, isOwnerOrAdmin, seesUnverified };
  };

  // 5. Get Candidate Work History Records (F-94)
  app.get(
    '/api/v1/candidates/:candidateId/work-history',
    async (req: FastifyRequest<{ Params: { candidateId: string } }>, reply: FastifyReply) => {
      const { userId, isOwnerOrAdmin, seesUnverified } = workHistoryReader(
        req,
        req.params.candidateId
      );
      const allHistories = verifiedWorkHistoriesByCandidateId.get(userId) || [];

      const filtered = seesUnverified
        ? allHistories
        : allHistories.filter((h) => h.verificationStatus === 'verified' || h.badgeTier !== 'none');

      // A recruiter browsing a candidate sees where they worked and how it
      // was verified — not the private mailbox used to verify it.
      const projected = filtered.map((h) => {
        const view = publicWorkHistory(h);
        if (isOwnerOrAdmin) {
          // The owner also sees where each verification stands, so the page
          // can resume an open email challenge and show reference progress.
          const challenge = emailChallengesByHistoryId.get(h.id);
          return {
            ...view,
            emailVerificationPending:
              challenge && Date.parse(challenge.expiresAt) > Date.now()
                ? { email: challenge.email, expiresAt: challenge.expiresAt }
                : undefined,
            references: (employmentReferencesByHistoryId.get(h.id) || []).map((r) => ({
              id: r.id,
              refereeName: r.refereeName,
              relationship: r.relationship,
              status: r.status,
              requestedAt: r.requestedAt,
              submittedAt: r.submittedAt,
            })),
          };
        }
        // The time of the last change moves when a referee answers, so beside no
        // visible reference it would tell that one said no (GAP-374).
        const { corporateEmail: _mailbox, updatedAt: _changed, ...shown } = view;
        return {
          ...shown,
          verificationStatus: statusForOthers(h.verificationStatus),
        };
      });

      return reply.status(200).send({
        workHistories: projected,
        total: filtered.length,
      });
    }
  );

  // 6. Get Candidate Work History Network & Graph (F-162)
  app.get(
    '/api/v1/candidates/:candidateId/work-history-graph',
    async (
      req: FastifyRequest<{
        Params: { candidateId: string };
        Querystring: { includeUnverified?: boolean };
      }>,
      reply: FastifyReply
    ) => {
      const query = QueryWorkHistoryGraphSchema.parse(req.query);
      const { profile, userId, isOwnerOrAdmin, seesUnverified } = workHistoryReader(
        req,
        req.params.candidateId
      );
      const candidateName =
        profile.fullName || usersById.get(userId)?.email.split('@')[0] || 'Candidate';

      const histories = verifiedWorkHistoriesByCandidateId.get(userId) || [];
      const historyIds = new Set(histories.map((h) => h.id));
      const references = Array.from(employmentReferencesById.values()).filter((ref) =>
        historyIds.has(ref.workHistoryId)
      );

      const graph = buildWorkHistoryGraph({
        candidateId: userId,
        candidateName,
        workHistories: histories,
        references,
        includeUnverified: Boolean(seesUnverified && query.includeUnverified),
        // Referees are named, and their ratings shown, only to the candidate
        // and platform admins.
        redactReferees: !isOwnerOrAdmin,
      });

      return reply.status(200).send({ graph });
    }
  );

  // 7. Remove a role from your own work history. Before this, a mistaken
  // entry could only be removed by deleting the whole account. Its references
  // and any open email verification go with it (FK cascade in Postgres,
  // applyToReadModel here); a referee's link stops working. Owner only: an
  // administrator removing someone's record is a moderation decision with its
  // own trail, not this route.
  app.delete(
    '/api/v1/candidates/work-history/:id',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const history = verifiedWorkHistoriesById.get(id);
      if (!history) {
        throw new DomainError('NOT_FOUND', `Work history record "${id}" not found.`);
      }
      if (history.candidateId !== session.userId) {
        // The same answer as for an unknown id (GAP-291).
        throw new DomainError('NOT_FOUND', `Work history record "${id}" not found.`);
      }
      const references = employmentReferencesByHistoryId.get(id) || [];
      await persist({ kind: 'workHistoryDelete', id });
      await cancelQueuedWorkHistoryEmails(
        [id],
        references.map((r) => r.id)
      );
      return reply.status(200).send({
        message: `Removed ${history.title} at ${history.companyName} from your work history.`,
        removed: { id, references: references.length },
      });
    }
  );
}
