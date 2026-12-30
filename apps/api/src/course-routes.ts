/**
 * Courses, lessons, certificates and public proof checks (F-07, F-52, F-96).
 * Moved out of server.ts with no behaviour change (ADR-022, plan TS-12). The
 * Maps stay owned by server.ts because boot hydration fills them and data
 * export, account erasure and the learning modules read them.
 */
import crypto from 'node:crypto';
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import {
  DomainError,
  calculateCourseProgress,
  computeCourseLockState,
  courseCompletionEvidence,
  enrollUserInCourse,
  generatePublicProof,
  isPlatformAdmin,
  mintCourseCertificate,
  revokeCourseCertificate,
  revokeEvidenceOfCertificate,
  validateCoursePublishReadiness,
  verifyLessonPrerequisites,
  verifyPublicCertificateProof,
  verifySequentialModuleProgress,
  type AuthPayload,
  type Course,
  type CourseCertificate,
  type CourseEnrollment,
  type CourseModule,
  type Evidence,
  type Lesson,
  type LessonProgress,
  type Profile,
  type Skill,
} from '@talentsphere/domain';
import {
  CourseProgressResponseSchema,
  CreateCourseInputSchema,
  CreateCourseModuleInputSchema,
  CreateLessonInputSchema,
  RevokeCertificateInputSchema,
} from '@talentsphere/contracts';
import type { XpAwarder } from './gamification-routes.js';
import type { CoreOp, Storage } from './storage/index.js';

export interface CourseRouteDeps {
  extractUser(req: FastifyRequest): AuthPayload;
  /** Null when the request has no valid session, instead of a 401. */
  maybeExtractUser(req: FastifyRequest): AuthPayload | null;
  persist(...ops: CoreOp[]): Promise<void>;
  dispatchJob(event: {
    type: string;
    payload: Record<string, unknown>;
    enqueuedAt?: string;
  }): Promise<void>;
  storage: Pick<Storage, 'lms'>;
  awardXp: XpAwarder['awardXp'];
  auditLogs: { push(entry: unknown): void };
  profilesByUserId: ReadonlyMap<string, Profile>;
  skillsById: ReadonlyMap<string, Skill>;
  evidenceById: ReadonlyMap<string, Evidence>;
  coursesById: Map<string, Course>;
  coursesBySlug: Map<string, Course>;
  courseModulesById: Map<string, CourseModule>;
  lessonsById: Map<string, Lesson>;
  enrollmentsById: Map<string, CourseEnrollment>;
  /** Key: `${userId}:${courseId}`. */
  enrollmentsByUserAndCourse: Map<string, CourseEnrollment>;
  /** Key: `${enrollmentId}:${lessonId}`. */
  lessonProgressByEnrollmentAndLesson: Map<string, LessonProgress>;
  certificatesByNumber: Map<string, CourseCertificate>;
  certificatesByEnrollmentId: Map<string, CourseCertificate>;
  certificatesByProofHash: Map<string, CourseCertificate>;
  courseSkillsByCourseId: Map<string, string[]>;
}

export function registerCourseRoutes(app: FastifyInstance, deps: CourseRouteDeps): void {
  const {
    extractUser,
    maybeExtractUser,
    persist,
    dispatchJob,
    storage,
    awardXp,
    auditLogs,
    profilesByUserId,
    skillsById,
    evidenceById,
    coursesById,
    coursesBySlug,
    courseModulesById,
    lessonsById,
    enrollmentsById,
    enrollmentsByUserAndCourse,
    lessonProgressByEnrollmentAndLesson,
    certificatesByNumber,
    certificatesByEnrollmentId,
    certificatesByProofHash,
    courseSkillsByCourseId,
  } = deps;

  // LMS Endpoints (F-07)
  app.get(
    '/api/v1/courses',
    async (req: FastifyRequest<{ Querystring: { search?: string; level?: string } }>) => {
      const { search, level } = req.query;
      let list = Array.from(coursesById.values()).filter((c) => c.status === 'published');

      if (level) {
        list = list.filter((c) => c.level === level);
      }
      if (search) {
        const q = search.toLowerCase();
        list = list.filter(
          (c) => c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)
        );
      }

      const coursesWithSummary = list.map((c) => {
        const modules = Array.from(courseModulesById.values()).filter((m) => m.courseId === c.id);
        const moduleIds = new Set(modules.map((m) => m.id));
        const lessons = Array.from(lessonsById.values()).filter((l) => moduleIds.has(l.moduleId));
        return {
          ...c,
          moduleCount: modules.length,
          lessonCount: lessons.length,
          skillIds: courseSkillsByCourseId.get(c.id) || [],
        };
      });

      return { courses: coursesWithSummary };
    }
  );

  app.post('/api/v1/courses', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    // Completing a course mints evidence at the platform's top trust level,
    // so authoring one is a granted role, as for challenges (security audit
    // SEC-02: any account could author, take and pass its own course).
    if (!session.roles.some((r) => ['instructor', 'course_author', 'platform_admin'].includes(r))) {
      throw new DomainError(
        'FORBIDDEN',
        'Only instructors, course authors and platform admins can create courses.'
      );
    }
    const profile = profilesByUserId.get(session.userId);
    if (!profile) {
      throw new DomainError('NOT_FOUND', 'Profile not found. Please create a profile first.');
    }

    const input = CreateCourseInputSchema.parse(req.body);
    if (coursesBySlug.has(input.slug)) {
      throw new DomainError('CONFLICT', `Course with slug "${input.slug}" already exists.`);
    }

    const now = new Date().toISOString();
    const course: Course = {
      id: crypto.randomUUID(),
      instructorId: profile.id,
      title: input.title,
      slug: input.slug,
      description: input.description,
      status: 'draft',
      level: input.level,
      estimatedDurationMinutes: input.estimatedDurationMinutes,
      passingScorePercent: input.passingScorePercent,
      xpReward: input.xpReward,
      createdAt: now,
      updatedAt: now,
    };

    const skillIds = Array.from(new Set(input.skillIds ?? []));
    // An unknown skill would fail the stored foreign key (BR-144).
    for (const skillId of skillIds) {
      if (!skillsById.has(skillId)) {
        throw new DomainError('NOT_FOUND', `Canonical skill ${skillId} does not exist (BR-144).`);
      }
    }
    await storage.lms.saveCourse(course, skillIds);
    coursesById.set(course.id, course);
    coursesBySlug.set(course.slug, course);

    if (skillIds.length > 0) {
      courseSkillsByCourseId.set(course.id, skillIds);
    }

    return reply.status(201).send({ course });
  });

  app.get(
    '/api/v1/courses/:id',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const { id } = req.params;
      const course = coursesById.get(id) || coursesBySlug.get(id);
      if (!course) {
        throw new DomainError('NOT_FOUND', `Course with ID or slug "${id}" not found.`);
      }
      // An unpublished course (and its lesson text) is visible only to its instructor
      // and platform admins; everyone else gets the same 404 as for a missing course.
      if (course.status !== 'published') {
        const viewer = maybeExtractUser(req);
        const isInstructor =
          !!viewer && profilesByUserId.get(viewer.userId)?.id === course.instructorId;
        if (!isInstructor && !isPlatformAdmin(viewer?.roles)) {
          throw new DomainError('NOT_FOUND', `Course with ID or slug "${id}" not found.`);
        }
      }

      const modules = Array.from(courseModulesById.values())
        .filter((m) => m.courseId === course.id)
        .sort((a, b) => a.orderIndex - b.orderIndex);

      const modulesWithLessons = modules.map((m) => {
        const lessons = Array.from(lessonsById.values())
          .filter((l) => l.moduleId === m.id)
          .sort((a, b) => a.orderIndex - b.orderIndex);
        return {
          ...m,
          lessons,
        };
      });

      return reply.status(200).send({
        course: {
          ...course,
          modules: modulesWithLessons,
          skillIds: courseSkillsByCourseId.get(course.id) || [],
        },
      });
    }
  );

  app.post(
    '/api/v1/courses/:id/modules',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const course = coursesById.get(id);
      if (!course) {
        throw new DomainError('NOT_FOUND', `Course with ID "${id}" not found.`);
      }

      const profile = profilesByUserId.get(session.userId);
      if (course.instructorId !== profile?.id && !session.roles.includes('platform_admin' as any)) {
        throw new DomainError(
          'FORBIDDEN',
          'Only the course instructor or platform admin can add modules.'
        );
      }

      const input = CreateCourseModuleInputSchema.parse(req.body);
      const existing = Array.from(courseModulesById.values()).find(
        (m) => m.courseId === course.id && m.orderIndex === input.orderIndex
      );
      if (existing) {
        throw new DomainError(
          'CONFLICT',
          `Module with orderIndex ${input.orderIndex} already exists in this course.`
        );
      }

      const now = new Date().toISOString();
      const module: CourseModule = {
        id: crypto.randomUUID(),
        courseId: course.id,
        title: input.title,
        description: input.description,
        orderIndex: input.orderIndex,
        createdAt: now,
        updatedAt: now,
      };

      await storage.lms.saveModule(module);
      courseModulesById.set(module.id, module);
      return reply.status(201).send({ module });
    }
  );

  app.post(
    '/api/v1/modules/:id/lessons',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const module = courseModulesById.get(id);
      if (!module) {
        throw new DomainError('NOT_FOUND', `Module with ID "${id}" not found.`);
      }

      const course = coursesById.get(module.courseId);
      const profile = profilesByUserId.get(session.userId);
      if (
        course?.instructorId !== profile?.id &&
        !session.roles.includes('platform_admin' as any)
      ) {
        throw new DomainError(
          'FORBIDDEN',
          'Only the course instructor or platform admin can add lessons.'
        );
      }

      const input = CreateLessonInputSchema.parse(req.body);
      if (input.prerequisiteLessonId && !lessonsById.has(input.prerequisiteLessonId)) {
        throw new DomainError(
          'NOT_FOUND',
          `Prerequisite lesson with ID "${input.prerequisiteLessonId}" not found.`
        );
      }

      const existing = Array.from(lessonsById.values()).find(
        (l) => l.moduleId === module.id && l.orderIndex === input.orderIndex
      );
      if (existing) {
        throw new DomainError(
          'CONFLICT',
          `Lesson with orderIndex ${input.orderIndex} already exists in this module.`
        );
      }

      const now = new Date().toISOString();
      const lesson: Lesson = {
        id: crypto.randomUUID(),
        moduleId: module.id,
        title: input.title,
        contentType: input.contentType,
        contentBody: input.contentBody,
        durationMinutes: input.durationMinutes,
        orderIndex: input.orderIndex,
        prerequisiteLessonId: input.prerequisiteLessonId || null,
        isFreePreview: input.isFreePreview,
        createdAt: now,
        updatedAt: now,
      };

      await storage.lms.saveLesson(lesson);
      lessonsById.set(lesson.id, lesson);
      return reply.status(201).send({ lesson });
    }
  );

  app.post(
    '/api/v1/courses/:id/publish',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const course = coursesById.get(id);
      if (!course) {
        throw new DomainError('NOT_FOUND', `Course with ID "${id}" not found.`);
      }

      const profile = profilesByUserId.get(session.userId);
      if (course.instructorId !== profile?.id && !session.roles.includes('platform_admin' as any)) {
        throw new DomainError(
          'FORBIDDEN',
          'Only the course instructor or platform admin can publish this course.'
        );
      }

      const modules = Array.from(courseModulesById.values()).filter(
        (m) => m.courseId === course.id
      );
      const moduleIds = new Set(modules.map((m) => m.id));
      const lessons = Array.from(lessonsById.values()).filter((l) => moduleIds.has(l.moduleId));

      const readiness = validateCoursePublishReadiness(course, modules, lessons);
      if (!readiness.valid) {
        throw new DomainError(
          'VALIDATION_FAILED',
          `Course publish requirements not met: ${readiness.errors.join('; ')}`
        );
      }

      const published: Course = {
        ...course,
        status: 'published',
        updatedAt: new Date().toISOString(),
      };
      await storage.lms.saveCourse(published);
      Object.assign(course, published);

      return reply.status(200).send({
        message: 'Course published successfully',
        course,
      });
    }
  );

  app.post(
    '/api/v1/courses/:id/enroll',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const course = coursesById.get(id);
      if (!course) {
        throw new DomainError('NOT_FOUND', `Course with ID "${id}" not found.`);
      }

      const profile = profilesByUserId.get(session.userId);
      if (!profile) {
        throw new DomainError('NOT_FOUND', 'Profile not found. Please create a profile first.');
      }

      // A course's own instructor cannot earn its certificate (SEC-02).
      if (course.instructorId === profile.id) {
        throw new DomainError('FORBIDDEN', 'You cannot enrol in a course you teach.');
      }

      const existingEnrollments = Array.from(enrollmentsById.values());
      const enrollment = enrollUserInCourse(existingEnrollments, profile.id, course);

      await storage.lms.saveEnrollment(enrollment);
      enrollmentsById.set(enrollment.id, enrollment);
      enrollmentsByUserAndCourse.set(`${profile.id}:${course.id}`, enrollment);

      return reply.status(201).send({
        message: 'Enrolled successfully',
        enrollment,
      });
    }
  );

  app.get(
    '/api/v1/courses/:id/progress',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const course = coursesById.get(id);
      if (!course) {
        throw new DomainError('NOT_FOUND', `Course with ID "${id}" not found.`);
      }

      const profile = profilesByUserId.get(session.userId);
      if (!profile) {
        throw new DomainError('NOT_FOUND', 'Profile not found.');
      }

      const enrollment = enrollmentsByUserAndCourse.get(`${profile.id}:${course.id}`);
      if (!enrollment) {
        return reply.status(200).send({ enrolled: false });
      }

      const completedProgress = Array.from(lessonProgressByEnrollmentAndLesson.values()).filter(
        (p) => p.enrollmentId === enrollment.id && p.status === 'completed'
      );
      const completedLessonIds = completedProgress.map((p) => p.lessonId);
      const certificate = certificatesByEnrollmentId.get(enrollment.id);

      const courseModules = Array.from(courseModulesById.values()).filter(
        (m) => m.courseId === course.id
      );
      const courseModuleIds = new Set(courseModules.map((m) => m.id));
      const courseLessons = Array.from(lessonsById.values()).filter((l) =>
        courseModuleIds.has(l.moduleId)
      );
      const { locked, nextLessonId } = computeCourseLockState(
        courseModules,
        courseLessons,
        new Set(completedLessonIds)
      );

      return reply.status(200).send(
        CourseProgressResponseSchema.parse({
          enrolled: true,
          enrollment,
          completedLessonIds,
          certificate,
          nextLessonId,
          locked,
        })
      );
    }
  );

  app.post(
    '/api/v1/lessons/:id/complete',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const lesson = lessonsById.get(id);
      if (!lesson) {
        throw new DomainError('NOT_FOUND', `Lesson with ID "${id}" not found.`);
      }

      const module = courseModulesById.get(lesson.moduleId);
      if (!module) {
        throw new DomainError('NOT_FOUND', 'Module for lesson not found.');
      }

      const course = coursesById.get(module.courseId);
      if (!course) {
        throw new DomainError('NOT_FOUND', 'Course for lesson not found.');
      }

      const profile = profilesByUserId.get(session.userId);
      if (!profile) {
        throw new DomainError('NOT_FOUND', 'Profile not found.');
      }

      const enrollment = enrollmentsByUserAndCourse.get(`${profile.id}:${course.id}`);
      if (!enrollment || enrollment.status === 'dropped' || enrollment.status === 'expired') {
        throw new DomainError(
          'FORBIDDEN',
          'You must be actively enrolled in the course to complete lessons.'
        );
      }

      const progressKey = `${enrollment.id}:${lesson.id}`;
      // BR-21: Idempotent lesson completion
      if (lessonProgressByEnrollmentAndLesson.has(progressKey)) {
        return reply.status(200).send({
          message: 'Lesson already completed',
          progressPercent: enrollment.progressPercent,
          alreadyCompleted: true,
        });
      }

      // Retrieve all modules and lessons for this course to evaluate prerequisites and sequential modules
      const courseModules = Array.from(courseModulesById.values()).filter(
        (m) => m.courseId === course.id
      );
      const courseModuleIds = new Set(courseModules.map((m) => m.id));
      const courseLessons = Array.from(lessonsById.values()).filter((l) =>
        courseModuleIds.has(l.moduleId)
      );

      const completedProgressList = Array.from(lessonProgressByEnrollmentAndLesson.values()).filter(
        (p) => p.enrollmentId === enrollment.id && p.status === 'completed'
      );
      const completedLessonIds = new Set<string>(completedProgressList.map((p) => p.lessonId));

      // BR-047: Sequential module progress
      verifySequentialModuleProgress(courseModules, courseLessons, completedLessonIds, lesson);

      // BR-22: Direct prerequisite check
      verifyLessonPrerequisites(lesson, completedLessonIds);

      // Record lesson progress
      const now = new Date().toISOString();
      const progress: LessonProgress = {
        id: crypto.randomUUID(),
        enrollmentId: enrollment.id,
        lessonId: lesson.id,
        status: 'completed',
        completedAt: now,
      };
      completedLessonIds.add(lesson.id);

      // Calculate new progress percentage. The enrolment changes on a copy
      // until the store has the write.
      const next: CourseEnrollment = {
        ...enrollment,
        progressPercent: calculateCourseProgress(courseLessons.length, completedLessonIds.size),
        updatedAt: now,
      };

      let certificate: CourseCertificate | undefined;
      let awardedXp = 0;

      // Check course completion (BR-23, BR-048)
      const isCompleted = completedLessonIds.size === courseLessons.length;
      if (isCompleted && enrollment.status !== 'completed') {
        next.status = 'completed';
        next.completedAt = now;

        // Record the completion as evidence in the Talent Graph (BR-23); its
        // level is a domain rule (unverified: nothing was assessed) (C-20).
        const evidence = courseCompletionEvidence({
          subjectId: profile.id,
          course,
          nowIso: now,
        });

        await persist(
          { kind: 'evidence', value: evidence },
          {
            kind: 'queueJob',
            value: {
              kind: 'evidence.propagate',
              payload: {
                evidenceId: evidence.id,
                status: evidence.status,
                level: evidence.verificationLevel,
              },
            },
          }
        );

        // Mint zero-PII certificate (BR-150)
        certificate = mintCourseCertificate(enrollment.id, profile.id, course, evidence.id);
      }

      // Progress, enrolment and any certificate are stored together (TS-03).
      await storage.lms.recordLessonCompletion(progress, next, certificate);
      lessonProgressByEnrollmentAndLesson.set(progressKey, progress);
      Object.assign(enrollment, next);

      if (certificate) {
        certificatesByNumber.set(certificate.certificateNumber, certificate);
        certificatesByEnrollmentId.set(enrollment.id, certificate);
        certificatesByProofHash.set(certificate.verificationProofHash, certificate);

        // Server-issued XP: once per course, 200 XP/day (BR-25, CF-32).
        awardedXp = (
          await awardXp({
            userId: session.userId,
            completion: true,
            amount: course.xpReward,
            referenceType: 'course',
            referenceId: course.id,
            description: `Completed course "${course.title}"`,
          })
        ).awarded;

        await dispatchJob({
          type: 'lms.course.completed',
          payload: {
            courseId: course.id,
            userId: profile.id,
            certificateNumber: certificate.certificateNumber,
          },
          enqueuedAt: now,
        });
      }

      return reply.status(200).send({
        progress: enrollment.progressPercent,
        completed: enrollment.status === 'completed',
        certificate,
        xpAwarded: awardedXp,
      });
    }
  );

  // Public Certificate Verification Endpoint (Zero-PII verification BR-150, BR-155)
  app.get(
    '/api/v1/certificates/:certificateNumber',
    async (req: FastifyRequest<{ Params: { certificateNumber: string } }>, reply: FastifyReply) => {
      const { certificateNumber } = req.params;
      const cert = certificatesByNumber.get(certificateNumber);
      if (!cert) {
        throw new DomainError('NOT_FOUND', `Certificate "${certificateNumber}" not found.`);
      }

      const course = coursesById.get(cert.courseId);

      return reply.status(200).send({
        certificateNumber: cert.certificateNumber,
        courseTitle: course?.title || 'Unknown Course',
        status: cert.status,
        issuedAt: cert.issuedAt,
        verificationProofHash: cert.verificationProofHash,
        isValid: cert.status === 'verified',
      });
    }
  );

  // Unified Public Zero-PII Verification Endpoint (SSOT 1132, S-02, BR-150, F-52, F-96)
  app.get(
    '/api/v1/verify/:hash',
    async (req: FastifyRequest<{ Params: { hash: string } }>, reply: FastifyReply) => {
      const { hash } = req.params;

      // A. Check if hash matches an issued Course Certificate
      const cert = certificatesByProofHash.get(hash);
      if (cert) {
        const course = coursesById.get(cert.courseId);
        const proof = verifyPublicCertificateProof(hash, cert, course?.title);
        return reply.status(200).send({
          valid: proof.isValid,
          type: 'course_certificate',
          verification: proof,
        });
      }

      // B. Check if hash matches an issued Evidence Proof
      const allEvidence = Array.from(evidenceById.values());
      for (const ev of allEvidence) {
        const proof = generatePublicProof(ev);
        if (proof.proofHash === hash) {
          return reply.status(200).send({
            valid: ev.status === 'verified',
            type: 'evidence_proof',
            verification: {
              isValid: ev.status === 'verified',
              status: ev.status,
              verificationLevel: ev.verificationLevel,
              title: proof.title,
              type: proof.type,
              issuedAt: ev.createdAt,
              verifiedAt: proof.verifiedAt,
              proofHash: proof.proofHash,
              authority: 'TalentSphere Verifiable Evidence Registry (Zero-PII BR-150)',
            },
          });
        }
      }

      throw new DomainError(
        'NOT_FOUND',
        `No credential or verification proof found matching hash "${hash}".`
      );
    }
  );

  // Direct Certificate Verification Alias (F-52)
  app.get(
    '/api/v1/certificates/verify/:hash',
    async (req: FastifyRequest<{ Params: { hash: string } }>, reply: FastifyReply) => {
      const { hash } = req.params;
      const cert = certificatesByProofHash.get(hash);
      if (!cert) {
        throw new DomainError(
          'NOT_FOUND',
          `Certificate with verification proof hash "${hash}" not found.`
        );
      }

      const course = coursesById.get(cert.courseId);
      const proof = verifyPublicCertificateProof(hash, cert, course?.title);
      return reply.status(200).send({
        valid: proof.isValid,
        verification: proof,
      });
    }
  );

  // Learner's Earned Certificates (F-52)
  app.get('/api/v1/certificates/my', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const profile = profilesByUserId.get(session.userId);
    if (!profile) {
      throw new DomainError('NOT_FOUND', 'Profile not found.');
    }

    const userCerts = Array.from(certificatesByNumber.values())
      .filter((c) => c.userId === profile.id)
      .map((c) => {
        const course = coursesById.get(c.courseId);
        return {
          ...c,
          courseTitle: course?.title || 'Unknown Course',
          verificationUrl: `/verify/${c.verificationProofHash}`,
        };
      });

    return reply.status(200).send({
      certificates: userCerts,
      total: userCerts.length,
    });
  });

  // Revoke Certificate (Admin or Instructor authority, F-52, BR-154)
  app.post(
    '/api/v1/certificates/:certificateNumber/revoke',
    async (req: FastifyRequest<{ Params: { certificateNumber: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { certificateNumber } = req.params;
      const cert = certificatesByNumber.get(certificateNumber);
      if (!cert) {
        throw new DomainError('NOT_FOUND', `Certificate "${certificateNumber}" not found.`);
      }

      const input = RevokeCertificateInputSchema.parse(req.body);

      // A certificate already revoked reaches here only to finish the
      // evidence step a failed earlier attempt left undone (CF-41). The
      // authorisation and reason checks still run, on a copy that is not yet
      // revoked.
      const alreadyRevoked = cert.status === 'revoked';
      const pendingEvidence = cert.evidenceId ? evidenceById.get(cert.evidenceId) : undefined;
      if (alreadyRevoked && (!pendingEvidence || pendingEvidence.status === 'revoked')) {
        // Nothing left to finish: the domain rule rejects the repeat.
        revokeCourseCertificate(cert, input.reason, {
          userId: session.userId,
          roles: session.roles,
        });
      }
      const checked = revokeCourseCertificate(
        alreadyRevoked ? { ...cert, status: 'verified' } : cert,
        input.reason,
        {
          userId: session.userId,
          roles: session.roles,
          profileId: profilesByUserId.get(session.userId)?.id,
        },
        coursesById.get(cert.courseId)
      );
      // A retry keeps the stored reason and timestamp, not the retry's.
      const revoked = alreadyRevoked ? cert : checked;

      // The public proof reads the certificate status, so the certificate is
      // revoked first. A failure after this point leaves the evidence still
      // standing, which a retry of this route finishes (CF-41).
      if (!alreadyRevoked) {
        await storage.lms.revokeCertificate(revoked, session.userId);
        certificatesByNumber.set(revoked.certificateNumber, revoked);
        certificatesByProofHash.set(revoked.verificationProofHash, revoked);
        if (revoked.enrollmentId) certificatesByEnrollmentId.set(revoked.enrollmentId, revoked);
      }

      // The evidence the certificate was minted with stops vouching for it.
      // A no-op when it is already revoked.
      const linked = revoked.evidenceId ? evidenceById.get(revoked.evidenceId) : undefined;
      if (linked && linked.status !== 'revoked') {
        const withdrawn = revokeEvidenceOfCertificate(
          linked,
          revoked.revocationReason ?? input.reason,
          session.userId
        );
        await persist(
          { kind: 'evidence', value: withdrawn, base: linked },
          {
            kind: 'queueJob',
            value: {
              kind: 'evidence.propagate',
              payload: { evidenceId: withdrawn.id, status: withdrawn.status },
            },
          }
        );
      }

      auditLogs.push({
        event: 'certificate.revoked',
        actorId: session.userId,
        targetId: revoked.id,
        timestamp: new Date().toISOString(),
      });

      return reply.status(200).send({
        message: 'Certificate revoked successfully.',
        certificate: revoked,
      });
    }
  );
}
