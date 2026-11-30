/**
 * Alumni networks (F-125, F-12, F-09, F-40): affiliations, the institution
 * directory, groups and mentorship. Moved out of server.ts with no behaviour
 * change (ADR-022, plan TS-12). The alumni Maps stay owned by server.ts
 * (account erasure clears a person's affiliations, memberships and mentorship
 * requests); these routes update them in place, as before.
 */
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import {
  assertEmailDomainVerificationAvailable,
  createAlumniAffiliation,
  createAlumniGroup,
  createAlumniMentorshipRequest,
  DomainError,
  filterAlumniDirectory,
  joinAlumniGroup,
  matchesInstitutionDomain,
  respondToAlumniMentorship,
  type AlumniAffiliation,
  type AlumniGroup,
  type AlumniGroupMember,
  type AlumniMentorshipRequest,
  type AuthPayload,
  type UserSettings,
} from '@talentsphere/domain';
import {
  CreateAlumniAffiliationInputSchema,
  CreateAlumniGroupInputSchema,
  JoinAlumniGroupInputSchema,
  QueryAlumniDirectoryInputSchema,
  RequestAlumniMentorshipInputSchema,
  RespondAlumniMentorshipInputSchema,
  VerifyAlumniAffiliationInputSchema,
} from '@talentsphere/contracts';
import type { StoredOrganization, StoredOrgMembership, StoredUser } from './storage/index.js';

export interface AlumniRouteDeps {
  extractUser(req: FastifyRequest): AuthPayload;
  dispatchJob(event: {
    type: string;
    payload: Record<string, unknown>;
    enqueuedAt?: string;
  }): Promise<void>;
  usersById: ReadonlyMap<string, StoredUser>;
  profilesByUserId: ReadonlyMap<string, { fullName?: string }>;
  userSettingsByUserId: ReadonlyMap<string, UserSettings>;
  organizationsById: ReadonlyMap<string, StoredOrganization>;
  orgMembershipsByUserId: ReadonlyMap<string, StoredOrgMembership[]>;
  alumniAffiliationsById: Map<string, AlumniAffiliation>;
  alumniAffiliationsByUserId: Map<string, AlumniAffiliation[]>;
  alumniAffiliationsByInstitutionId: Map<string, AlumniAffiliation[]>;
  alumniGroupsById: Map<string, AlumniGroup>;
  alumniGroupsByInstitutionId: Map<string, AlumniGroup[]>;
  alumniGroupMembersByGroupId: Map<string, AlumniGroupMember[]>;
  alumniMentorshipRequestsById: Map<string, AlumniMentorshipRequest>;
  alumniMentorshipByInstitutionId: Map<string, AlumniMentorshipRequest[]>;
}

export function registerAlumniRoutes(app: FastifyInstance, deps: AlumniRouteDeps): void {
  const {
    extractUser,
    dispatchJob,
    usersById,
    profilesByUserId,
    userSettingsByUserId,
    organizationsById,
    orgMembershipsByUserId,
    alumniAffiliationsById,
    alumniAffiliationsByUserId,
    alumniAffiliationsByInstitutionId,
    alumniGroupsById,
    alumniGroupsByInstitutionId,
    alumniGroupMembersByGroupId,
    alumniMentorshipRequestsById,
    alumniMentorshipByInstitutionId,
  } = deps;

  function getUserVerifiedInstitutions(userId: string): string[] {
    const userAffiliations = alumniAffiliationsByUserId.get(userId) || [];
    return userAffiliations
      .filter((aff) => aff.verificationStatus === 'verified')
      .map((aff) => aff.institutionId);
  }

  // 1. Submit Alumni Affiliation
  /**
   * Institution authority (security audit SEC-04): a platform admin, or an
   * account holding the institution_admin role that is an owner or admin of
   * THIS institution's organization. The role alone used to open every
   * institution's directory, groups and verifications.
   */
  const administersInstitution = (
    session: { userId: string; roles: string[] },
    institutionId: string
  ): boolean =>
    session.roles.includes('platform_admin') ||
    (session.roles.includes('institution_admin') &&
      (orgMembershipsByUserId.get(session.userId) || []).some(
        (m) => m.orgId === institutionId && (m.role === 'owner' || m.role === 'admin')
      ));

  app.post('/api/v1/alumni/affiliations', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const input = CreateAlumniAffiliationInputSchema.parse(req.body);

    const org = organizationsById.get(input.institutionId);
    if (!org) {
      throw new DomainError('NOT_FOUND', 'Institution not found.');
    }

    const userAffs = alumniAffiliationsByUserId.get(session.userId) || [];
    const duplicate = userAffs.find(
      (a) =>
        a.institutionId === input.institutionId &&
        a.degreeType === input.degreeType &&
        a.graduationYear === input.graduationYear
    );
    if (duplicate) {
      throw new DomainError(
        'CONFLICT',
        'An affiliation with this degree and graduation year already exists for this institution.'
      );
    }

    const user = usersById.get(session.userId);
    const userEmail = user?.email || session.email;
    const institutionDomain = org.website
      ? org.website
          .replace(/^https?:\/\//i, '')
          .replace(/\/.*$/, '')
          .toLowerCase()
      : undefined;

    const affiliation = createAlumniAffiliation({
      userId: session.userId,
      institutionId: input.institutionId,
      degreeType: input.degreeType,
      fieldOfStudy: input.fieldOfStudy,
      graduationYear: input.graduationYear,
      verificationMethod: input.verificationMethod,
      userEmail,
      institutionDomain,
      // Account emails are not confirmed at registration (A02-001), so the
      // address cannot prove the affiliation (C-16). Pass the real flag once
      // account-email verification exists.
      userEmailVerified: false,
    });

    alumniAffiliationsById.set(affiliation.id, affiliation);

    userAffs.unshift(affiliation);
    alumniAffiliationsByUserId.set(session.userId, userAffs);

    const instAffs = alumniAffiliationsByInstitutionId.get(affiliation.institutionId) || [];
    instAffs.unshift(affiliation);
    alumniAffiliationsByInstitutionId.set(affiliation.institutionId, instAffs);

    await dispatchJob({
      type: 'alumni.affiliation.created',
      payload: {
        affiliationId: affiliation.id,
        userId: affiliation.userId,
        institutionId: affiliation.institutionId,
        status: affiliation.verificationStatus,
      },
      enqueuedAt: affiliation.createdAt,
    });

    return reply.status(201).send({
      message: 'Alumni affiliation submitted successfully.',
      affiliation,
    });
  });

  // 2. Verify Alumni Affiliation (by email domain match or seat code)
  app.post(
    '/api/v1/alumni/affiliations/:id/verify',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const input = VerifyAlumniAffiliationInputSchema.parse(req.body);

      const affiliation = alumniAffiliationsById.get(id);
      if (!affiliation) {
        throw new DomainError('NOT_FOUND', 'Alumni affiliation not found.');
      }

      const isOwner = affiliation.userId === session.userId;
      const isAdmin = administersInstitution(session, affiliation.institutionId);
      if (!isOwner && !isAdmin) {
        throw new DomainError('FORBIDDEN', 'Access denied to verify this affiliation.');
      }

      if (input.verificationMethod === 'email_domain') {
        // Closed until account emails are confirmed (C-16): see the create route.
        assertEmailDomainVerificationAvailable(false);
        const org = organizationsById.get(affiliation.institutionId);
        const user = usersById.get(affiliation.userId);
        const userEmail = user?.email || session.email;
        if (!org?.website || !matchesInstitutionDomain(userEmail, org.website)) {
          throw new DomainError(
            'VALIDATION_FAILED',
            'User email domain does not match institution domain.'
          );
        }
        affiliation.verificationStatus = 'verified';
        affiliation.verificationMethod = 'email_domain';
        affiliation.verifiedAt = new Date().toISOString();
      } else if (input.verificationMethod === 'institutional_seat') {
        // Seat codes are not issued or checked by anything yet, so a seat is
        // confirmed by the institution itself, not claimed by its holder with
        // any four characters (gap G-31).
        if (!administersInstitution(session, affiliation.institutionId)) {
          throw new DomainError(
            'FORBIDDEN',
            'An institutional seat is confirmed by an administrator of that institution.'
          );
        }
        if (!input.seatCode || input.seatCode.trim().length === 0) {
          throw new DomainError(
            'VALIDATION_FAILED',
            'Institutional verification seat code is required.'
          );
        }
        if (input.seatCode.trim().length < 4) {
          throw new DomainError(
            'VALIDATION_FAILED',
            'Institutional verification seat code is invalid.'
          );
        }
        affiliation.verificationStatus = 'verified';
        affiliation.verificationMethod = 'institutional_seat';
        affiliation.verifiedAt = new Date().toISOString();
      }

      alumniAffiliationsById.set(affiliation.id, affiliation);

      await dispatchJob({
        type: 'alumni.affiliation.verified',
        payload: {
          affiliationId: affiliation.id,
          userId: affiliation.userId,
          institutionId: affiliation.institutionId,
          method: affiliation.verificationMethod,
        },
        enqueuedAt: affiliation.verifiedAt,
      });

      return reply.status(200).send({
        message: 'Alumni affiliation verified successfully.',
        affiliation,
      });
    }
  );

  // 3. Get Authenticated User's Alumni Affiliations
  app.get('/api/v1/alumni/affiliations/my', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const userAffs = alumniAffiliationsByUserId.get(session.userId) || [];
    return reply.status(200).send({
      affiliations: userAffs,
      total: userAffs.length,
    });
  });

  // 4. Institutional Alumni Directory Discovery (Strict Cross-Institution Isolation BR-F125-03)
  app.get(
    '/api/v1/alumni/institutions/:institutionId/directory',
    async (req: FastifyRequest<{ Params: { institutionId: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { institutionId } = req.params;

      const org = organizationsById.get(institutionId);
      if (!org) {
        throw new DomainError('NOT_FOUND', 'Institution not found.');
      }

      const query = QueryAlumniDirectoryInputSchema.parse(req.query || {});
      const userVerifiedInsts = getUserVerifiedInstitutions(session.userId);
      const isPrivileged = administersInstitution(session, institutionId);

      if (!userVerifiedInsts.includes(institutionId) && !isPrivileged) {
        throw new DomainError(
          'TENANT_ISOLATION_VIOLATION',
          'Access denied: You must be a verified alumni or member of this institution to browse its directory.'
        );
      }

      const instAffs = alumniAffiliationsByInstitutionId.get(institutionId) || [];
      const enriched = instAffs.map((aff) => {
        const userProfile = profilesByUserId.get(aff.userId);
        const u = usersById.get(aff.userId);
        return {
          ...aff,
          user: {
            fullName: userProfile?.fullName || 'Alumni Member',
            // Only for members who chose to show their address (SEC-04: the
            // directory handed every member's email to every viewer).
            email:
              (userSettingsByUserId.get(aff.userId) as { showEmail?: boolean } | undefined)
                ?.showEmail === true
                ? u?.email
                : undefined,
          },
        };
      });

      const callerInsts =
        isPrivileged && !userVerifiedInsts.includes(institutionId)
          ? [institutionId, ...userVerifiedInsts]
          : userVerifiedInsts;

      const directory = filterAlumniDirectory({
        callerUserId: session.userId,
        callerVerifiedInstitutions: callerInsts,
        targetInstitutionId: institutionId,
        affiliations: enriched,
        filters: query,
      });

      return reply.status(200).send({
        institutionId,
        directory,
        total: directory.length,
      });
    }
  );

  // 5. Create Alumni Group
  app.post(
    '/api/v1/alumni/institutions/:institutionId/groups',
    async (req: FastifyRequest<{ Params: { institutionId: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { institutionId } = req.params;

      const org = organizationsById.get(institutionId);
      if (!org) {
        throw new DomainError('NOT_FOUND', 'Institution not found.');
      }

      const input = CreateAlumniGroupInputSchema.parse(req.body);
      const userVerifiedInsts = getUserVerifiedInstitutions(session.userId);
      const isPrivileged = administersInstitution(session, institutionId);
      const creatorInsts =
        isPrivileged && !userVerifiedInsts.includes(institutionId)
          ? [institutionId, ...userVerifiedInsts]
          : userVerifiedInsts;

      const { group, creatorMembership } = createAlumniGroup({
        institutionId,
        name: input.name,
        description: input.description,
        chapterLocation: input.chapterLocation,
        createdBy: session.userId,
        creatorVerifiedInstitutions: creatorInsts,
      });

      alumniGroupsById.set(group.id, group);
      const instGroups = alumniGroupsByInstitutionId.get(institutionId) || [];
      instGroups.unshift(group);
      alumniGroupsByInstitutionId.set(institutionId, instGroups);

      const members = [creatorMembership];
      alumniGroupMembersByGroupId.set(group.id, members);

      return reply.status(201).send({
        message: 'Alumni group created successfully.',
        group,
        membership: creatorMembership,
      });
    }
  );

  // 6. List Alumni Groups for Institution
  app.get(
    '/api/v1/alumni/institutions/:institutionId/groups',
    async (req: FastifyRequest<{ Params: { institutionId: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { institutionId } = req.params;

      const org = organizationsById.get(institutionId);
      if (!org) {
        throw new DomainError('NOT_FOUND', 'Institution not found.');
      }

      const userVerifiedInsts = getUserVerifiedInstitutions(session.userId);
      const isPrivileged = administersInstitution(session, institutionId);

      if (!userVerifiedInsts.includes(institutionId) && !isPrivileged) {
        throw new DomainError(
          'TENANT_ISOLATION_VIOLATION',
          'Access denied: You must be a verified alumni or member of this institution to view groups.'
        );
      }

      const groups = alumniGroupsByInstitutionId.get(institutionId) || [];
      return reply.status(200).send({
        institutionId,
        groups,
        total: groups.length,
      });
    }
  );

  // 7. Join Alumni Group
  app.post(
    '/api/v1/alumni/groups/:id/join',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;

      const group = alumniGroupsById.get(id);
      if (!group) {
        throw new DomainError('NOT_FOUND', 'Alumni group not found.');
      }

      const input = JoinAlumniGroupInputSchema.parse(req.body || {});
      const userVerifiedInsts = getUserVerifiedInstitutions(session.userId);
      const isPrivileged = administersInstitution(session, group.institutionId);
      // Moderation of a group is granted by the institution, not claimed by the joiner.
      if (input.role === 'moderator' && !isPrivileged) {
        throw new DomainError(
          'FORBIDDEN',
          'Only an institution administrator can join a group as a moderator.'
        );
      }
      const userInsts =
        isPrivileged && !userVerifiedInsts.includes(group.institutionId)
          ? [group.institutionId, ...userVerifiedInsts]
          : userVerifiedInsts;

      const members = alumniGroupMembersByGroupId.get(id) || [];
      const existing = members.find((m) => m.userId === session.userId);
      if (existing) {
        return reply.status(200).send({
          message: 'Already a member of this alumni group.',
          membership: existing,
        });
      }

      const membership = joinAlumniGroup({
        groupId: id,
        userId: session.userId,
        groupInstitutionId: group.institutionId,
        userVerifiedInstitutions: userInsts,
        role: input.role,
      });

      members.push(membership);
      alumniGroupMembersByGroupId.set(id, members);

      return reply.status(200).send({
        message: 'Joined alumni group successfully.',
        membership,
      });
    }
  );

  // 8. List Members of Alumni Group
  app.get(
    '/api/v1/alumni/groups/:id/members',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;

      const group = alumniGroupsById.get(id);
      if (!group) {
        throw new DomainError('NOT_FOUND', 'Alumni group not found.');
      }

      const userVerifiedInsts = getUserVerifiedInstitutions(session.userId);
      const isPrivileged = administersInstitution(session, group.institutionId);
      if (!userVerifiedInsts.includes(group.institutionId) && !isPrivileged) {
        throw new DomainError('TENANT_ISOLATION_VIOLATION', 'Access denied to group members.');
      }

      const members = alumniGroupMembersByGroupId.get(id) || [];
      return reply.status(200).send({
        groupId: id,
        members,
        total: members.length,
      });
    }
  );

  // 9. Request Alumni Mentorship
  app.post(
    '/api/v1/alumni/mentorship/request',
    async (req: FastifyRequest, reply: FastifyReply) => {
      const session = extractUser(req);
      const input = RequestAlumniMentorshipInputSchema.parse(req.body);

      if (input.mentorId === session.userId) {
        throw new DomainError('FORBIDDEN', 'Cannot request mentorship from oneself');
      }

      const menteeInsts = getUserVerifiedInstitutions(session.userId);
      const mentorInsts = getUserVerifiedInstitutions(input.mentorId);
      const isPrivileged = session.roles.includes('platform_admin');
      const effectiveMenteeInsts =
        isPrivileged && !menteeInsts.includes(input.institutionId)
          ? [input.institutionId, ...menteeInsts]
          : menteeInsts;

      const mentorshipRequest = createAlumniMentorshipRequest({
        mentorId: input.mentorId,
        menteeId: session.userId,
        institutionId: input.institutionId,
        menteeVerifiedInstitutions: effectiveMenteeInsts,
        mentorVerifiedInstitutions: mentorInsts,
        focusAreas: input.focusAreas,
      });

      alumniMentorshipRequestsById.set(mentorshipRequest.id, mentorshipRequest);
      const instMentorships = alumniMentorshipByInstitutionId.get(input.institutionId) || [];
      instMentorships.unshift(mentorshipRequest);
      alumniMentorshipByInstitutionId.set(input.institutionId, instMentorships);

      await dispatchJob({
        type: 'alumni.mentorship.requested',
        payload: {
          mentorshipId: mentorshipRequest.id,
          mentorId: mentorshipRequest.mentorId,
          menteeId: mentorshipRequest.menteeId,
          institutionId: mentorshipRequest.institutionId,
        },
        enqueuedAt: mentorshipRequest.requestedAt,
      });

      return reply.status(201).send({
        message: 'Alumni mentorship request submitted successfully.',
        mentorshipRequest,
      });
    }
  );

  // 10. Respond to Alumni Mentorship (Accept, Decline, Complete)
  app.post(
    '/api/v1/alumni/mentorship/:id/respond',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const input = RespondAlumniMentorshipInputSchema.parse(req.body);

      const request = alumniMentorshipRequestsById.get(id);
      if (!request) {
        throw new DomainError('NOT_FOUND', 'Mentorship request not found.');
      }

      const updated = respondToAlumniMentorship({
        request,
        responderId: session.userId,
        action: input.action,
      });

      alumniMentorshipRequestsById.set(updated.id, updated);

      return reply.status(200).send({
        message: 'Mentorship request status updated successfully.',
        mentorshipRequest: updated,
      });
    }
  );

  // 11. List Authenticated User's Mentorship Requests
  app.get('/api/v1/alumni/mentorship/my', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const userMentorships = Array.from(alumniMentorshipRequestsById.values()).filter(
      (m) => m.mentorId === session.userId || m.menteeId === session.userId
    );

    return reply.status(200).send({
      mentorships: userMentorships,
      total: userMentorships.length,
    });
  });
}
