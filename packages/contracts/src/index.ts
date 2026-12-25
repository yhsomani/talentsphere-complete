import { z } from 'zod';

/**
 * Shared field validators for values that reach Postgres columns. Each of
 * these used to pass validation and then fail inside the database (a 500 in
 * STORAGE=pg) or be silently stored in memory mode: an impossible date like
 * 2023-02-30, a 300-character email, a salary of 1e20, a duplicated id.
 */
const isRealCalendarDate = (value: string): boolean => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    year >= 1900 &&
    year <= 2100 &&
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
};

/** A YYYY-MM-DD date that exists on the calendar (1900–2100). */
export const calendarDate = (field: string) =>
  z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, `${field} must be in YYYY-MM-DD format`)
    .refine(isRealCalendarDate, `${field} must be a real calendar date`);

/** RFC 5321 caps an address at 254 characters; surrounding spaces are dropped. */
export const emailAddress = (message?: string) =>
  z.string().trim().max(254, 'Email must be at most 254 characters').email(message);

/**
 * A link a browser may follow. z.string().url() also accepts javascript:,
 * data: and file: URLs, which become stored XSS when rendered as an anchor.
 */
export const httpUrl = (max = 2048) =>
  z
    .string()
    .url()
    .max(max)
    .refine(
      (value) => /^https?:\/\//i.test(value),
      'Use a link that starts with http:// or https://'
    );

const uuidSchema = z.guid();
/**
 * Whether a path id can name a row in a `uuid` column. Stores call it before
 * querying, so a malformed id from the URL is "not found" (404), never a
 * database error (GAP-014).
 */
export const isUuid = (value: string): boolean => uuidSchema.safeParse(value).success;

/** Minor units (cents); 1e12 is ten billion in the major unit — far above any salary. */
export const MAX_SALARY_MINOR = 1_000_000_000_000;
const salaryMinor = () => z.number().int().nonnegative().max(MAX_SALARY_MINOR);

/** A bounded id list with duplicates removed (duplicates violated join-table keys). */
const uniqueIdList = (item: z.ZodType<string>, max = 50) =>
  z
    .array(item)
    .max(max)
    .transform((ids) => Array.from(new Set(ids)));

type WithoutDefault<F> = F extends z.ZodDefault<infer Inner extends z.ZodType> ? Inner : F;

/**
 * A partial of an object schema that does NOT apply defaults. Zod 4 applies a
 * field's default inside `.partial()`, so a PATCH that left a field out would
 * reset it to its default: a portfolio project's visibility back to "public",
 * a resume's evidence links to none. Each field here is optional and, when
 * absent, stays absent.
 */
const partialWithoutDefaults = <T extends z.ZodRawShape>(schema: z.ZodObject<T>) =>
  z.object(
    Object.fromEntries(
      Object.entries(schema.shape).map(([key, field]) => [
        key,
        ((field instanceof z.ZodDefault ? field.unwrap() : field) as z.ZodType).optional(),
      ])
    )
  ) as unknown as z.ZodObject<{ [K in keyof T]: z.ZodOptional<WithoutDefault<T[K]>> }>;

/**
 * Standard Canonical Error Envelope
 * Per Section 20 of Master Execution Prompt and docs/engineering/API_CONTRACTS.md
 */
export const ErrorEnvelopeSchema = z.object({
  error: z.object({
    code: z.string(),
    message: z.string(),
    request_id: z.string(),
    details: z.unknown().optional(),
  }),
});

export type ErrorEnvelope = z.infer<typeof ErrorEnvelopeSchema>;

/**
 * Standard Pagination Schema
 */
export const PaginationQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
});

export type PaginationQuery = z.infer<typeof PaginationQuerySchema>;

export const PaginatedMetaSchema = z.object({
  page: z.number().int().positive(),
  limit: z.number().int().positive(),
  total: z.number().int().nonnegative(),
  totalPages: z.number().int().nonnegative(),
  hasMore: z.boolean(),
});

export type PaginatedMeta = z.infer<typeof PaginatedMetaSchema>;

/** One page of a list, only when asked for: without `page` or `limit` a list is sent whole. */
const optionalPage = {
  page: z.coerce.number().int().positive().max(1_000_000).optional(),
  limit: z.coerce.number().int().positive().max(100).optional(),
};
const searchWords = z.string().trim().max(200).optional();

/** A person's name, the same at sign-up and when the profile is saved. */
const fullName = () =>
  z
    .string()
    .trim()
    .min(2, 'Full name must be at least 2 characters')
    .max(120, 'Full name must be at most 120 characters');

/**
 * Authentication Contracts
 */
export const RegisterInputSchema = z.object({
  email: emailAddress(),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(256, 'Password must be at most 256 characters'),
  fullName: fullName(),
  role: z.enum(['candidate', 'recruiter']).default('candidate'),
  /** Read once, to check the minimum age (BR-272). It is not stored or logged. */
  dateOfBirth: calendarDate('dateOfBirth'),
});

export type RegisterInput = z.infer<typeof RegisterInputSchema>;

export const LoginInputSchema = z.object({
  email: emailAddress(),
  password: z.string().min(1, 'Password is required').max(1024),
});

export type LoginInput = z.infer<typeof LoginInputSchema>;

const newPassword = () =>
  z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(256, 'Password must be at most 256 characters');

export const ChangePasswordInputSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required').max(1024),
  newPassword: newPassword(),
});

export type ChangePasswordInput = z.infer<typeof ChangePasswordInputSchema>;

/** Query of a file upload; the body is the file's bytes with its Content-Type (ADR-020). */
export const FileUploadQuerySchema = z.object({
  purpose: z.enum(['resume', 'profile_photo', 'import']),
  name: z.string().trim().min(1, 'File name is required').max(255),
});

export type FileUploadQuery = z.infer<typeof FileUploadQuerySchema>;

/** Query of a signed local file read (ADR-020). */
export const FileContentQuerySchema = z.object({
  expires: z.coerce.number().int().positive(),
  signature: z.string().regex(/^[0-9a-f]{64}$/),
});

/** Start a profile import from a file's text (plan TS-08, ADR-033). */
export const CreateImportInputSchema = z.object({
  source: z.enum([
    'json_resume',
    'csv_positions',
    'csv_education',
    'csv_skills',
    'csv_certifications',
  ]),
  // The domain gives the clear "too large" message; this only bounds the body.
  content: z
    .string()
    .min(1, 'The file is empty')
    .max(600 * 1024),
});

export type CreateImportInput = z.infer<typeof CreateImportInputSchema>;

/** Confirm an import: the entries to add, each optionally edited (ADR-033). */
export const CommitImportInputSchema = z.object({
  accept: z
    .array(
      z.object({
        itemId: z.guid(),
        edit: z
          .record(z.string(), z.union([z.string().max(3000), z.boolean(), z.null()]))
          .optional(),
      })
    )
    .max(300),
});

export type CommitImportInput = z.infer<typeof CommitImportInputSchema>;

/** Which CSV template to download (ADR-033). */
// Career goal v1 (plan TS-13, ADR-034): the role title a person aims for.
export const SetCareerGoalInputSchema = z
  .object({ title: z.string().trim().min(2).max(80) })
  .strict();

export const ImportTemplateParamsSchema = z.object({
  source: z.enum(['csv_positions', 'csv_education', 'csv_skills', 'csv_certifications']),
});

/** Ask for a password reset link (ADR-019). */
export const PasswordResetRequestInputSchema = z.object({
  email: emailAddress(),
});

export type PasswordResetRequestInput = z.infer<typeof PasswordResetRequestInputSchema>;

/** Set a new password with the token from a reset link (ADR-019). */
export const PasswordResetConfirmInputSchema = z.object({
  token: z.string().min(1, 'Reset link is incomplete').max(256),
  newPassword: newPassword(),
});

export type PasswordResetConfirmInput = z.infer<typeof PasswordResetConfirmInputSchema>;

/**
 * Profile Contracts
 */
export const UpdateProfileInputSchema = z.object({
  fullName: fullName().optional(),
  headline: z.string().max(160).optional(),
  bio: z.string().max(2000).optional(),
  location: z.string().max(100).optional(),
  privacy: z.enum(['public', 'connections_only', 'recruiters_only', 'private']).optional(),
});

export type UpdateProfileInput = z.infer<typeof UpdateProfileInputSchema>;

/**
 * Evidence Contracts
 */
export const CreateEvidenceInputSchema = z.object({
  type: z.enum([
    'self_declaration',
    'course_completion',
    'assessment',
    'project',
    'work_experience',
    'contribution',
    'employer_verification',
    'institution_credential',
    'external_verification',
  ]),
  title: z.string().min(3).max(200),
  description: z.string().max(5000),
  source: z.string().max(500),
  provenance: z.string().max(500),
  recencyDate: calendarDate('recencyDate'),
  skillIds: uniqueIdList(z.guid()).optional(),
});

export type CreateEvidenceInput = z.infer<typeof CreateEvidenceInputSchema>;

export const VerifyEvidenceInputSchema = z.object({
  verificationLevel: z.enum(['peer_reviewed', 'institution_verified', 'authority_verified']),
  notes: z.string().max(1000).optional(),
});

export type VerifyEvidenceInput = z.infer<typeof VerifyEvidenceInputSchema>;

export const DisputeEvidenceInputSchema = z.object({
  reason: z.string().min(5).max(1000),
});

export type DisputeEvidenceInput = z.infer<typeof DisputeEvidenceInputSchema>;

export const RevokeEvidenceInputSchema = z.object({
  reason: z.string().min(5).max(1000),
});

export type RevokeEvidenceInput = z.infer<typeof RevokeEvidenceInputSchema>;

/**
 * Skills & Taxonomy Contracts (BR-141..147)
 */
export const CreateSkillInputSchema = z.object({
  slug: z
    .string()
    .min(2)
    .max(50)
    .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens'),
  name: z.string().min(2).max(100),
  category: z.string().min(2).max(100),
  description: z.string().max(1000).optional(),
});

export type CreateSkillInput = z.infer<typeof CreateSkillInputSchema>;

export const CreateSkillRelationshipInputSchema = z.object({
  sourceSkillId: z.guid(),
  targetSkillId: z.guid(),
  relationshipType: z.enum(['prerequisite_of', 'subskill_of', 'supersedes', 'correlates_with']),
  weight: z.number().min(0).max(1).default(1.0),
});

export type CreateSkillRelationshipInput = z.infer<typeof CreateSkillRelationshipInputSchema>;

/**
 * Organization Contracts
 */
export const CreateOrganizationInputSchema = z.object({
  name: z.string().min(2).max(100),
  slug: z
    .string()
    .min(2)
    .max(50)
    .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens'),
  website: httpUrl().optional(),
  description: z.string().max(1000).optional(),
});

export type CreateOrganizationInput = z.infer<typeof CreateOrganizationInputSchema>;

/**
 * Adding a member grants access to the organization's jobs and candidate
 * pipeline. Ownership is deliberately not grantable here.
 */
export const AddOrganizationMemberInputSchema = z.object({
  userId: z.guid(),
  role: z.enum(['admin', 'recruiter', 'hiring_manager', 'member']).default('recruiter'),
});

export type AddOrganizationMemberInput = z.infer<typeof AddOrganizationMemberInputSchema>;

/** Gives a member another role. Ownership cannot be granted here either. */
export const UpdateOrganizationMemberInputSchema = z.object({
  role: z.enum(['admin', 'recruiter', 'hiring_manager', 'member']),
});

export type UpdateOrganizationMemberInput = z.infer<typeof UpdateOrganizationMemberInputSchema>;

/**
 * Job Marketplace Contracts (F-04, F-05, BR-01..BR-12)
 */
export const CreateJobInputSchema = z
  .object({
    orgId: z.guid(),
    title: z.string().min(3).max(150),
    description: z.string().min(10).max(10000),
    location: z.string().min(2).max(100),
    workMode: z.enum(['remote', 'hybrid', 'onsite']).optional(),
    jobType: z.enum(['full_time', 'part_time', 'contract', 'internship']).optional(),
    /** Matches EXPERIENCE_LEVELS in packages/domain/src/jobs.ts (TS-09). */
    experienceLevel: z.enum(['fresher', 'junior', 'mid', 'senior']).optional(),
    requiredSkillIds: uniqueIdList(z.guid()).optional(),
    salaryMinMinor: salaryMinor().optional(),
    salaryMaxMinor: salaryMinor().optional(),
    currency: z.string().length(3).default('USD'),
    /** Client-generated id: a retry of the same submission returns the first job (GAP-337). */
    clientRequestId: z.string().min(1).max(100).optional(),
  })
  // One end alone was dropped without a word (GAP-336).
  .refine((job) => (job.salaryMinMinor === undefined) === (job.salaryMaxMinor === undefined), {
    path: ['salaryMaxMinor'],
    message: 'Give both ends of the salary range, or neither.',
  });

export type CreateJobInput = z.infer<typeof CreateJobInputSchema>;

/** `GET /api/v1/jobs`: every option may be left out. */
export const ListJobsQuerySchema = z.object({
  search: searchWords,
  workMode: CreateJobInputSchema.shape.workMode,
  jobType: CreateJobInputSchema.shape.jobType,
  experienceLevel: CreateJobInputSchema.shape.experienceLevel,
  ...optionalPage,
});

export type ListJobsQuery = z.infer<typeof ListJobsQuerySchema>;

export const UpdateJobStatusInputSchema = z.object({
  status: z.enum([
    'draft',
    'pending_approval',
    'approved',
    'published',
    'paused',
    'closed',
    'archived',
  ]),
});

export type UpdateJobStatusInput = z.infer<typeof UpdateJobStatusInputSchema>;

/**
 * Job Application & ATS Pipeline Contracts (F-06, BR-02, BR-15..BR-041)
 */
export const SubmitApplicationInputSchema = z.object({
  coverLetter: z.string().max(3000).optional(),
  attachedEvidenceIds: uniqueIdList(z.guid()).optional(),
});

export type SubmitApplicationInput = z.infer<typeof SubmitApplicationInputSchema>;

export const TransitionApplicationInputSchema = z.object({
  applicationId: z.guid(),
  targetState: z.enum([
    'draft',
    'submitted',
    'in_review',
    'shortlisted',
    'interviewing',
    'offered',
    'hired',
    'rejected',
    'withdrawn',
  ]),
  reason: z.string().max(500).optional(),
});

export type TransitionApplicationInput = z.infer<typeof TransitionApplicationInputSchema>;

/**
 * Challenges Arena & Assessment Contracts (F-08, BR-24..BR-051)
 */
export const CreateChallengeInputSchema = z.object({
  slug: z
    .string()
    .min(2)
    .max(50)
    .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens'),
  title: z.string().min(3).max(150),
  description: z.string().min(10).max(10000),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  category: z.string().min(2).max(100),
  skillIds: z.array(z.guid()).optional(),
  testCases: z
    .array(
      z.object({
        id: z.string().optional(),
        input: z.string(),
        expectedOutput: z.string(),
        isHidden: z.boolean().default(false),
      })
    )
    .min(2),
  timeLimitMs: z.number().int().min(100).max(30000).default(5000),
  memoryLimitMb: z.number().int().min(64).max(512).default(512),
  policyMode: z
    .enum(['AI_PROHIBITED', 'AI_RESTRICTED', 'AI_ALLOWED', 'POST_ASSESSMENT_ONLY'])
    .default('AI_PROHIBITED'),
});

export type CreateChallengeInput = z.infer<typeof CreateChallengeInputSchema>;

export const SubmitChallengeSolutionInputSchema = z.object({
  sessionId: z.guid().optional(),
  language: z.enum(['typescript', 'javascript', 'python', 'rust', 'go']),
  code: z.string().min(1).max(50000),
});

export type SubmitChallengeSolutionInput = z.infer<typeof SubmitChallengeSolutionInputSchema>;

/**
 * AI Assistant & Gateway Query Contract
 */
export const AIAssistantQueryInputSchema = z.object({
  prompt: z.string().min(1).max(2000),
});

export type AIAssistantQueryInput = z.infer<typeof AIAssistantQueryInputSchema>;

/**
 * LMS & Course Contracts (F-07, BR-21..BR-048, BR-091, BR-092)
 */
export const CreateCourseInputSchema = z.object({
  title: z.string().min(3).max(200),
  slug: z
    .string()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens'),
  description: z.string().min(10).max(5000),
  level: z.enum(['beginner', 'intermediate', 'advanced']).default('beginner'),
  estimatedDurationMinutes: z.number().int().min(10).max(10000).default(60),
  passingScorePercent: z.number().int().min(1).max(100).default(70),
  xpReward: z.number().int().min(0).max(200).default(50),
  skillIds: z.array(z.guid()).optional(),
});

export type CreateCourseInput = z.infer<typeof CreateCourseInputSchema>;

export const CreateCourseModuleInputSchema = z.object({
  title: z.string().min(2).max(200),
  description: z.string().max(1000).optional(),
  orderIndex: z.number().int().min(0),
});

export type CreateCourseModuleInput = z.infer<typeof CreateCourseModuleInputSchema>;

export const CreateLessonInputSchema = z.object({
  title: z.string().min(2).max(200),
  contentType: z.enum(['text', 'video', 'interactive', 'quiz']).default('text'),
  contentBody: z.string().min(5).max(100000),
  durationMinutes: z.number().int().min(1).max(300).default(10),
  orderIndex: z.number().int().min(0),
  prerequisiteLessonId: z.guid().optional(),
  isFreePreview: z.boolean().default(false),
});

export type CreateLessonInput = z.infer<typeof CreateLessonInputSchema>;

/** GET /courses/:id/progress. The server owns lock state (BR-047, BR-22); clients only display it. */
export const CourseProgressResponseSchema = z
  .object({
    enrolled: z.boolean(),
    completedLessonIds: z.array(z.string()).optional(),
    nextLessonId: z.string().nullable().optional(),
    locked: z.record(z.string(), z.string()).optional(),
  })
  .passthrough();

export type CourseProgressResponse = z.infer<typeof CourseProgressResponseSchema>;

/**
 * Direct Messaging Contracts (F-10, WF-10, BR-214)
 */
export const CreateThreadInputSchema = z.object({
  recipientId: z.guid(),
  initialMessage: z.string().min(1).max(5000),
  subject: z.string().max(200).optional(),
  clientMessageId: z.string().max(100).optional(),
});

export type CreateThreadInput = z.infer<typeof CreateThreadInputSchema>;

export const SendMessageInputSchema = z.object({
  content: z.string().min(1).max(5000),
  clientMessageId: z.string().max(100).optional(),
});

export type SendMessageInput = z.infer<typeof SendMessageInputSchema>;

/**
 * Notification Center Contracts (F-14, BR-120)
 */
export const MarkNotificationsReadInputSchema = z.object({
  notificationIds: z.array(z.guid()).max(200).optional(),
  all: z.boolean().optional(),
});

export type MarkNotificationsReadInput = z.infer<typeof MarkNotificationsReadInputSchema>;

export const UpdateNotificationPreferencesInputSchema = z.object({
  allowMessages: z.boolean().optional(),
  allowMentions: z.boolean().optional(),
  allowApplications: z.boolean().optional(),
  allowCourseUpdates: z.boolean().optional(),
  emailDigestFrequency: z.enum(['realtime', 'daily', 'weekly', 'never']).optional(),
});

export type UpdateNotificationPreferencesInput = z.infer<
  typeof UpdateNotificationPreferencesInputSchema
>;

/**
 * AI Gateway & Career Assistant Contracts (F-11, SSOT Section 16)
 */
export const CreateAIConversationInputSchema = z.object({
  title: z.string().min(1).max(150).optional(),
  purpose: z.string().min(1).max(64).default('career_guidance'),
});

export type CreateAIConversationInput = z.infer<typeof CreateAIConversationInputSchema>;

export const AIChatInputSchema = z.object({
  conversationId: z.guid().optional(),
  prompt: z.string().min(1).max(2000),
});

export type AIChatInput = z.infer<typeof AIChatInputSchema>;

/**
 * Resume Builder Contracts (F-13, BR-26)
 */
export const ResumeExperienceSchema = z.object({
  id: z.string().optional(),
  company: z.string().min(1).max(200),
  title: z.string().min(1).max(200),
  location: z.string().max(200).optional(),
  startDate: z.string().min(1),
  endDate: z.string().optional(),
  isCurrent: z.boolean().default(false),
  description: z.string().max(3000).optional(),
  highlights: z.array(z.string().max(500)).optional(),
});

export const ResumeEducationSchema = z.object({
  id: z.string().optional(),
  institution: z.string().min(1).max(200),
  degree: z.string().min(1).max(200),
  fieldOfStudy: z.string().max(200).optional(),
  startDate: z.string().min(1),
  endDate: z.string().optional(),
  gpa: z.string().max(20).optional(),
});

export const ResumeSkillItemSchema = z.object({
  name: z.string().min(1).max(100),
  category: z.string().max(100).optional(),
  level: z.string().max(50).optional(),
  evidenceId: z.guid().optional(),
});

export const CreateResumeInputSchema = z.object({
  title: z.string().min(1).max(255).optional(),
  template: z.enum(['modern', 'minimal', 'executive', 'technical']).default('modern'),
  headline: z.string().max(255).optional(),
  summary: z.string().max(5000).optional(),
  contactEmail: z.string().email().max(255).optional(),
  contactPhone: z.string().max(64).optional(),
  location: z.string().max(255).optional(),
  websiteUrl: httpUrl(500).optional(),
  experience: z.array(ResumeExperienceSchema).default([]),
  education: z.array(ResumeEducationSchema).default([]),
  skills: z.array(ResumeSkillItemSchema).default([]),
  evidenceIds: z.array(z.guid()).default([]),
  isPrimary: z.boolean().default(false),
});

export type CreateResumeInput = z.infer<typeof CreateResumeInputSchema>;

export const UpdateResumeInputSchema = partialWithoutDefaults(CreateResumeInputSchema);
export type UpdateResumeInput = z.infer<typeof UpdateResumeInputSchema>;

export const ExportResumeInputSchema = z.object({
  format: z.enum(['json', 'markdown', 'html', 'pdf']).default('markdown'),
});

export type ExportResumeInput = z.infer<typeof ExportResumeInputSchema>;

/**
 * Professional Networking Contracts (F-09)
 */
export const RequestConnectionInputSchema = z.object({
  recipientId: z.guid(),
  note: z.string().max(500).optional(),
});

export type RequestConnectionInput = z.infer<typeof RequestConnectionInputSchema>;

export const RespondConnectionInputSchema = z.object({
  action: z.enum(['accept', 'reject']),
});

export type RespondConnectionInput = z.infer<typeof RespondConnectionInputSchema>;

/**
 * Portfolio Showcase Contracts (F-26)
 */
export const PortfolioProjectMediaSchema = z.object({
  id: z.string().optional(),
  mediaUrl: httpUrl(),
  mediaType: z.enum(['image', 'video', 'document']).default('image'),
  caption: z.string().max(255).optional(),
  orderIndex: z.number().int().min(0).default(0),
});

export type PortfolioProjectMediaInput = z.infer<typeof PortfolioProjectMediaSchema>;

export const CreatePortfolioProjectInputSchema = z.object({
  title: z.string().min(2).max(200),
  description: z.string().min(10).max(10000),
  projectUrl: httpUrl(500).optional(),
  repoUrl: httpUrl(500).optional(),
  visibility: z
    .enum(['public', 'connections_only', 'recruiters_only', 'private'])
    .default('public'),
  featured: z.boolean().default(false),
  orderIndex: z.number().int().min(0).default(0),
  skillIds: z.array(z.guid()).default([]),
  evidenceIds: z.array(z.guid()).default([]),
  media: z.array(PortfolioProjectMediaSchema).default([]),
});

export type CreatePortfolioProjectInput = z.infer<typeof CreatePortfolioProjectInputSchema>;

export const UpdatePortfolioProjectInputSchema = partialWithoutDefaults(
  CreatePortfolioProjectInputSchema
);
export type UpdatePortfolioProjectInput = z.infer<typeof UpdatePortfolioProjectInputSchema>;

/**
 * Gamification & XP Ledger Contracts (F-22, F-23, BR-25)
 */
export const GetLeaderboardQuerySchema = z.object({
  period: z.enum(['weekly', 'all_time']).default('all_time'),
  limit: z.coerce.number().int().min(1).max(100).default(50),
});

export type GetLeaderboardQuery = z.infer<typeof GetLeaderboardQuerySchema>;

/**
 * Account Settings, Privacy & GDPR Erasure Contracts (F-15, §31, BR-06)
 */
const isLanguageTag = (value: string): boolean => {
  try {
    return Intl.getCanonicalLocales(value).length === 1;
  } catch {
    return false;
  }
};

const isTimeZone = (value: string): boolean => {
  try {
    new Intl.DateTimeFormat('en', { timeZone: value });
    return true;
  } catch {
    return false;
  }
};

export const UpdateUserSettingsInputSchema = z.object({
  theme: z.enum(['light', 'dark', 'system']).optional(),
  language: z
    .string()
    .min(2)
    .max(10)
    .refine(isLanguageTag, 'Use a language tag such as en or en-GB.')
    .optional(),
  timezone: z
    .string()
    .min(1)
    .max(64)
    .refine(isTimeZone, 'Use a time zone such as UTC or Europe/London.')
    .optional(),
  profileVisibility: z
    .enum(['public', 'connections_only', 'recruiters_only', 'private'])
    .optional(),
  showEmail: z.boolean().optional(),
  showActivity: z.boolean().optional(),
  allowConnectionRequests: z.boolean().optional(),
  allowDirectMessages: z.enum(['everyone', 'connections_only', 'none']).optional(),
  searchEngineIndexing: z.boolean().optional(),
  emailNotifications: z.boolean().optional(),
  pushNotifications: z.boolean().optional(),
  marketingEmails: z.boolean().optional(),
  digestFrequency: z.enum(['realtime', 'daily', 'weekly', 'none']).optional(),
  // Two-factor sign-in is not built (GAP-013): the switch may only be off, so
  // no client can show an account as protected when it is not (GAP-224).
  twoFactorEnabled: z
    .literal(false, { error: 'Two-factor sign-in is not available yet.' })
    .optional(),
  // Stored AI keys were removed because nothing used them (GAP-224): a key is
  // refused, so nobody believes that it was saved.
  byoAiKey: z.never({ error: 'AI keys cannot be saved.' }).optional(),
  aiDataUsageConsent: z.boolean().optional(),
});

export type UpdateUserSettingsInput = z.infer<typeof UpdateUserSettingsInputSchema>;

export const RequestErasureInputSchema = z.object({
  reason: z.string().max(1000).optional(),
  confirm: z.literal(true, {
    error: 'You must explicitly confirm account deletion to initiate the 30-day grace period.',
  }),
});

export type RequestErasureInput = z.infer<typeof RequestErasureInputSchema>;

export const CancelErasureInputSchema = z.object({
  requestId: z.guid(),
});

export type CancelErasureInput = z.infer<typeof CancelErasureInputSchema>;

// Fresh erasure requires the current password (C-04): a stolen or left-open
// session alone cannot destroy an account. Not required to resume an
// interrupted erasure, whose credential is already gone.
export const ExecuteErasureInputSchema = z.object({
  currentPassword: z
    .string()
    .min(1, 'Enter your current password to delete your account.')
    .max(1024),
});

export type ExecuteErasureInput = z.infer<typeof ExecuteErasureInputSchema>;

export const RequestDataExportInputSchema = z.object({
  format: z.enum(['json', 'csv']).default('json'),
});

export type RequestDataExportInput = z.infer<typeof RequestDataExportInputSchema>;

/**
 * Billing & Subscriptions Contracts (F-16, Section 64, WF-16, WIT-016)
 */
export const SubscribePlanInputSchema = z.object({
  planTier: z.enum(['free', 'candidate_pro', 'recruiter_starter', 'recruiter_enterprise']),
  billingCycle: z.enum(['monthly', 'yearly']).default('monthly'),
  paymentMethodId: z.string().min(1).max(100).optional(),
  idempotencyKey: z.string().min(1).max(128).optional(),
});

export type SubscribePlanInput = z.infer<typeof SubscribePlanInputSchema>;

/**
 * Starts a Stripe Checkout session. The client names a plan and cycle only:
 * the price, amount and currency come from the server-side catalog, never
 * from this request.
 */
export const CreateCheckoutSessionInputSchema = z.object({
  planTier: z.enum(['candidate_pro', 'recruiter_starter', 'recruiter_enterprise']),
  billingCycle: z.enum(['monthly', 'yearly']).default('monthly'),
  idempotencyKey: z.string().min(1).max(128).optional(),
});

export type CreateCheckoutSessionInput = z.infer<typeof CreateCheckoutSessionInputSchema>;

export const CancelSubscriptionInputSchema = z.object({
  immediate: z.boolean().default(false),
  reason: z.string().max(500).optional(),
});

export type CancelSubscriptionInput = z.infer<typeof CancelSubscriptionInputSchema>;

export const ProcessPaymentWebhookInputSchema = z.object({
  eventType: z.string().min(1).max(64),
  idempotencyKey: z.string().min(1).max(128),
  subscriptionId: z.guid().optional(),
  userId: z.guid(),
  amountCents: z.number().int().min(0),
  currency: z.string().length(3).default('USD'),
});

export type ProcessPaymentWebhookInput = z.infer<typeof ProcessPaymentWebhookInputSchema>;

/**
 * Platform Administration & Governance Contracts (F-17, F-35, BR-06, BR-28, BR-29, BR-067, BR-068)
 */
/** `GET /api/v1/admin/users`: every option may be left out. */
export const AdminListUsersQuerySchema = z.object({
  search: searchWords,
  status: z.string().max(50).optional(),
  ...optionalPage,
});

/**
 * One admin may suspend or reactivate an account. A ban (`deactivated`) goes
 * through a report and takes two platform admins (BR-068, GAP-320).
 */
export const AdminUpdateUserStatusInputSchema = z.object({
  status: z.enum(['active', 'suspended']),
  reason: z.string().min(3).max(500),
});

export type AdminUpdateUserStatusInput = z.infer<typeof AdminUpdateUserStatusInputSchema>;

/** Every role the domain recognizes (packages/domain/src/core.ts `Role`). */
export const ROLE_VALUES = [
  'candidate',
  'recruiter',
  'hiring_manager',
  'course_author',
  'instructor',
  'institution_admin',
  'platform_admin',
  'moderator',
  'verification_staff',
  'service_account',
] as const;

export const AdminUpdateUserRolesInputSchema = z.object({
  // Previously any string was accepted and stored as a role.
  roles: z
    .array(z.enum(ROLE_VALUES))
    .min(1)
    .transform((roles) => Array.from(new Set(roles))),
});

export type AdminUpdateUserRolesInput = z.infer<typeof AdminUpdateUserRolesInputSchema>;

export const AdminToggleFeatureFlagInputSchema = z.object({
  enabled: z.boolean(),
  description: z.string().max(255).optional(),
});

export type AdminToggleFeatureFlagInput = z.infer<typeof AdminToggleFeatureFlagInputSchema>;

export const AdminSetMaintenanceModeInputSchema = z.object({
  inMaintenance: z.boolean(),
  reason: z.string().max(255).optional(),
});

export type AdminSetMaintenanceModeInput = z.infer<typeof AdminSetMaintenanceModeInputSchema>;

export const AdminQueryAuditLogsSchema = z.object({
  actorId: z.guid().optional(),
  eventName: z.string().optional(),
  limit: z.coerce.number().int().min(1).max(100).default(50),
});

export type AdminQueryAuditLogs = z.infer<typeof AdminQueryAuditLogsSchema>;

/**
 * Multi-Entity Search & Command Palette Contracts (F-20, F-34, F-32)
 */
export const SearchQueryInputSchema = z.object({
  query: z.string().min(1).max(200),
  type: z
    .enum([
      'all',
      'jobs',
      'skills',
      'courses',
      'challenges',
      'profiles',
      'commands',
      'companies',
      'projects',
    ])
    .default('all'),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  location: z.string().max(100).optional(),
  level: z.string().max(50).optional(),
  minScore: z.coerce.number().min(0).max(100).optional(),
});

export type SearchQueryInput = z.infer<typeof SearchQueryInputSchema>;

export const AutocompleteQueryInputSchema = z.object({
  query: z.string().min(1).max(100),
  limit: z.coerce.number().int().min(1).max(20).default(5),
});

export type AutocompleteQueryInput = z.infer<typeof AutocompleteQueryInputSchema>;

export const ClearSearchHistoryInputSchema = z.object({
  olderThanDays: z.number().int().min(0).optional(),
});

export type ClearSearchHistoryInput = z.infer<typeof ClearSearchHistoryInputSchema>;

/**
 * Trust, Safety & Moderation Contracts (F-24, BR-34, BR-068, BR-125, BR-269, WIT-008, WIT-013)
 */
export const ScanContentInputSchema = z.object({
  text: z.string().min(1).max(10000),
});

export type ScanContentInput = z.infer<typeof ScanContentInputSchema>;

export const CreateModerationReportInputSchema = z.object({
  targetType: z.enum(['user', 'job', 'message', 'evidence', 'review', 'portfolio_project']),
  targetId: z.string().min(1).max(128),
  reason: z.enum([
    'spam',
    'harassment',
    'fraud',
    'inappropriate',
    'intellectual_property',
    'security_violation',
    'other',
  ]),
  details: z.string().max(2000).optional(),
});

export type CreateModerationReportInput = z.infer<typeof CreateModerationReportInputSchema>;

export const UpdateModerationReportStatusInputSchema = z.object({
  status: z.enum(['pending', 'under_review', 'resolved', 'dismissed']),
});

export type UpdateModerationReportStatusInput = z.infer<
  typeof UpdateModerationReportStatusInputSchema
>;

export const ResolveModerationReportInputSchema = z.object({
  action: z.enum([
    'none',
    'warning',
    'content_removed',
    'user_suspended',
    'user_banned',
    'dismissed',
  ]),
  resolutionNotes: z.string().min(3).max(2000),
  secondApproverId: z.guid().optional(),
});

export type ResolveModerationReportInput = z.infer<typeof ResolveModerationReportInputSchema>;

export const CreateModerationAppealInputSchema = z.object({
  reason: z.string().min(10).max(2000),
});

export type CreateModerationAppealInput = z.infer<typeof CreateModerationAppealInputSchema>;

export const ReviewModerationAppealInputSchema = z.object({
  decision: z.enum(['upheld', 'denied']),
  decisionNotes: z.string().min(3).max(2000),
});

export type ReviewModerationAppealInput = z.infer<typeof ReviewModerationAppealInputSchema>;

/**
 * Saved Searches & Job Alerts Contracts (F-32, F-04, F-25, Section 7)
 */
export const SearchCriteriaSchema = z.object({
  query: z.string().max(200).optional(),
  location: z.string().max(120).optional(),
  workMode: z.enum(['remote', 'hybrid', 'onsite']).optional(),
  jobType: z.enum(['full_time', 'part_time', 'contract', 'internship']).optional(),
  requiredSkillIds: z.array(z.guid()).optional(),
  salaryMinMinor: z.number().int().min(0).optional(),
});

export type SearchCriteriaInput = z.infer<typeof SearchCriteriaSchema>;

export const CreateSavedSearchInputSchema = z.object({
  title: z.string().min(2).max(100),
  criteria: SearchCriteriaSchema.default({}),
  alertFrequency: z.enum(['instant', 'daily', 'weekly', 'never']).default('daily'),
});

export type CreateSavedSearchInput = z.infer<typeof CreateSavedSearchInputSchema>;

export const UpdateSavedSearchInputSchema = z.object({
  title: z.string().min(2).max(100).optional(),
  criteria: SearchCriteriaSchema.optional(),
  alertFrequency: z.enum(['instant', 'daily', 'weekly', 'never']).optional(),
  isActive: z.boolean().optional(),
});

export type UpdateSavedSearchInput = z.infer<typeof UpdateSavedSearchInputSchema>;

/**
 * Application Draft Autosave Contracts (F-36, BR-18, SSOT 1015)
 */
export const SaveApplicationDraftInputSchema = z.object({
  resumeId: z.guid().optional(),
  coverLetter: z.string().max(5000).optional(),
  answers: z.record(z.string(), z.unknown()).default({}),
  attachedEvidenceIds: z.array(z.guid()).default([]),
  stepIndex: z.number().int().min(0).max(50).default(0),
  // Optimistic concurrency (M-66, UI_UX_DESIGN_SYSTEM.md): when provided, the save is rejected
  // with 409 CONFLICT if another writer advanced the draft since this version.
  // Omitting it preserves the original last-write-wins behavior.
  expectedVersion: z.number().int().positive().optional(),
  // Which edit this is (GAP-267): `writer` names one open page and `number` counts
  // its edits. A save with a lower number than one already stored is refused with
  // 409, because requests can arrive in another order than they were sent.
  revision: z
    .object({ writer: z.string().min(8).max(64), number: z.number().int().positive() })
    .optional(),
});

export type SaveApplicationDraftInput = z.infer<typeof SaveApplicationDraftInputSchema>;

export const RestoreApplicationDraftVersionInputSchema = z.object({
  targetVersion: z.number().int().positive(),
});

export type RestoreApplicationDraftVersionInput = z.infer<
  typeof RestoreApplicationDraftVersionInputSchema
>;

/**
 * Product Analytics & Telemetry Contracts (F-19, F-31, BR-27)
 */
export const RecordAnalyticsEventInputSchema = z.object({
  eventType: z.string().min(2).max(100),
  anonymousId: z.string().max(100).optional(),
  metadata: z.record(z.string(), z.unknown()).default({}),
});

export type RecordAnalyticsEventInput = z.infer<typeof RecordAnalyticsEventInputSchema>;

export const RecordAnalyticsEventBatchInputSchema = z.object({
  events: z.array(RecordAnalyticsEventInputSchema).min(1).max(100),
});

export type RecordAnalyticsEventBatchInput = z.infer<typeof RecordAnalyticsEventBatchInputSchema>;

/**
 * Certificate Verification & Revocation Contracts (F-52, S-02)
 */
export const RevokeCertificateInputSchema = z.object({
  reason: z.string().min(5).max(1000),
});

export type RevokeCertificateInput = z.infer<typeof RevokeCertificateInputSchema>;

/**
 * Job Templates Contracts (F-37, F-05, BR-01, BR-12, BR-144)
 */
export const ScreeningQuestionSchema = z.object({
  id: z.string().optional(),
  question: z.string().min(3).max(500),
  required: z.boolean().default(false),
  idealAnswer: z.string().max(1000).optional(),
});

export type ScreeningQuestion = z.infer<typeof ScreeningQuestionSchema>;

export const CreateJobTemplateInputSchema = z.object({
  orgId: z.guid(),
  templateName: z.string().min(2).max(150),
  title: z.string().min(3).max(255),
  description: z.string().min(10).max(20000),
  location: z.string().min(1).max(255),
  workMode: z.enum(['remote', 'hybrid', 'onsite']).optional(),
  jobType: z.enum(['full_time', 'part_time', 'contract', 'internship']).optional(),
  requiredSkillIds: uniqueIdList(z.string()).default([]),
  salaryMinMinor: salaryMinor().optional(),
  salaryMaxMinor: salaryMinor().optional(),
  currency: z.string().length(3).default('USD'),
  department: z.string().max(100).optional(),
  screeningQuestions: z.array(ScreeningQuestionSchema).default([]),
});

export type CreateJobTemplateInput = z.infer<typeof CreateJobTemplateInputSchema>;

export const UpdateJobTemplateInputSchema = z.object({
  templateName: z.string().min(2).max(150).optional(),
  title: z.string().min(3).max(255).optional(),
  description: z.string().min(10).max(20000).optional(),
  location: z.string().min(1).max(255).optional(),
  workMode: z.enum(['remote', 'hybrid', 'onsite']).optional(),
  jobType: z.enum(['full_time', 'part_time', 'contract', 'internship']).optional(),
  requiredSkillIds: uniqueIdList(z.string()).optional(),
  salaryMinMinor: salaryMinor().nullable().optional(),
  salaryMaxMinor: salaryMinor().nullable().optional(),
  currency: z.string().length(3).optional(),
  department: z.string().max(100).optional(),
  screeningQuestions: z.array(ScreeningQuestionSchema).optional(),
  isArchived: z.boolean().optional(),
});

export type UpdateJobTemplateInput = z.infer<typeof UpdateJobTemplateInputSchema>;

export const InstantiateJobFromTemplateInputSchema = z.object({
  title: z.string().min(3).max(255).optional(),
  description: z.string().min(10).max(20000).optional(),
  location: z.string().min(1).max(255).optional(),
  workMode: z.enum(['remote', 'hybrid', 'onsite']).optional(),
  jobType: z.enum(['full_time', 'part_time', 'contract', 'internship']).optional(),
  requiredSkillIds: uniqueIdList(z.string()).optional(),
  salaryMinMinor: salaryMinor().optional(),
  salaryMaxMinor: salaryMinor().optional(),
  currency: z.string().length(3).optional(),
});

export type InstantiateJobFromTemplateInput = z.infer<typeof InstantiateJobFromTemplateInputSchema>;

export const SaveJobAsTemplateInputSchema = z.object({
  templateName: z.string().min(2).max(150),
  department: z.string().max(100).optional(),
  screeningQuestions: z.array(ScreeningQuestionSchema).default([]),
});

export type SaveJobAsTemplateInput = z.infer<typeof SaveJobAsTemplateInputSchema>;

/**
 * Salary Intelligence & Compensation Benchmarks Contracts (F-86, BR-177..BR-183)
 */
export const SubmitSalaryReportInputSchema = z.object({
  jobTitle: z.string().min(2).max(255),
  standardizedRole: z.string().min(2).max(100),
  seniorityLevel: z.enum(['entry', 'mid', 'senior', 'lead', 'principal', 'director', 'executive']),
  location: z.string().min(2).max(255),
  countryCode: z.string().length(2).default('US'),
  workMode: z.enum(['remote', 'hybrid', 'onsite']).optional(),
  currency: z.string().length(3).default('USD'),
  baseSalaryMinor: z.number().int().positive(),
  bonusMinor: z.number().int().nonnegative().optional(),
  equityAnnualMinor: z.number().int().nonnegative().optional(),
  yearsOfExperience: z.number().nonnegative(),
  companyName: z.string().max(255).optional(),
  companySize: z.enum(['seed', 'early', 'midsize', 'enterprise']).optional(),
  industry: z.string().max(100).optional(),
  // Ignored by the server: every report counts as self-reported (GAP-343).
  verificationType: z.enum(['self_reported', 'employment_verified']).default('self_reported'),
});

export type SubmitSalaryReportInput = z.infer<typeof SubmitSalaryReportInputSchema>;

export const SalaryBenchmarkQuerySchema = z.object({
  role: z.string().optional(),
  level: z
    .enum(['entry', 'mid', 'senior', 'lead', 'principal', 'director', 'executive'])
    .optional(),
  location: z.string().optional(),
  currency: z.string().length(3).default('USD'),
  // Can only raise BR-178's floor of 5; lower values are treated as 5 (G-27).
  minCohortSize: z.coerce.number().int().min(1).max(20).default(5),
});

export type SalaryBenchmarkQuery = z.infer<typeof SalaryBenchmarkQuerySchema>;

/**
 * Application Feedback Loop Contracts (F-122, BR-217..BR-224, P-02)
 */
export const CreateApplicationFeedbackInputSchema = z.object({
  reasonCategory: z.enum([
    'skills_gap',
    'experience_gap',
    'culture_fit',
    'overqualified',
    'position_filled',
    'compensation_mismatch',
    'other',
  ]),
  stage: z.string().min(2).max(50).default('screening'),
  strengths: z.string().min(5).max(3000),
  areasForImprovement: z.string().min(5).max(3000),
  actionableAdvice: z.string().min(5).max(3000),
  suggestedSkillIds: z.array(z.string()).default([]),
  isAiAssisted: z.boolean().default(false),
  humanReviewed: z.boolean().default(true),
});

export type CreateApplicationFeedbackInput = z.infer<typeof CreateApplicationFeedbackInputSchema>;

export const CreateFeedbackTemplateInputSchema = z.object({
  templateName: z.string().min(2).max(150),
  stage: z.string().min(2).max(50),
  reasonCategory: z.enum([
    'skills_gap',
    'experience_gap',
    'culture_fit',
    'overqualified',
    'position_filled',
    'compensation_mismatch',
    'other',
  ]),
  defaultStrengths: z.string().max(3000).optional(),
  defaultAreasForImprovement: z.string().max(3000).optional(),
  defaultActionableAdvice: z.string().max(3000).optional(),
});

export type CreateFeedbackTemplateInput = z.infer<typeof CreateFeedbackTemplateInputSchema>;

/**
 * Skill Decay & Freshness Tracking Contracts (F-123, BR-225..BR-232)
 */
export const RegisterSkillFreshnessInputSchema = z.object({
  skillId: z.string().min(1).max(100),
  category: z.enum(['fast_changing', 'moderate', 'stable', 'foundational']).default('moderate'),
  // A client can only vouch for itself. Challenge, course, certification and
  // evidence sources, and the verification date, are the server's to set.
  verificationSource: z.enum(['self_attestation']).default('self_attestation'),
});

export type RegisterSkillFreshnessInput = z.infer<typeof RegisterSkillFreshnessInputSchema>;

export const ReverifySkillInputSchema = z.object({
  source: z.enum(['self_attestation']).default('self_attestation'),
});

export type ReverifySkillInput = z.infer<typeof ReverifySkillInputSchema>;

/**
 * Technical Interview Assessment Platform Contracts (F-88, S-06, BR-169..BR-176)
 */
export const CreateInterviewQuestionInputSchema = z.object({
  orgId: z.guid(),
  title: z.string().min(1).max(200),
  statement: z.string().min(1).max(10000),
  category: z.enum(['code', 'design', 'behavioral', 'text']),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  durationMinutes: z.number().int().min(5).max(180).default(30),
  expectedCompetencies: z.array(z.string().min(1).max(100)).default([]),
  testCases: z
    .array(
      z.object({
        input: z.string(),
        expectedOutput: z.string(),
        isHidden: z.boolean().default(false),
      })
    )
    .default([]),
});

export type CreateInterviewQuestionInput = z.infer<typeof CreateInterviewQuestionInputSchema>;

export const ScheduleInterviewAssessmentInputSchema = z.object({
  orgId: z.guid(),
  applicationId: z.guid().optional(),
  candidateProfileId: z.guid(),
  interviewerUserId: z.guid(),
  title: z.string().min(1).max(200),
  scheduledAt: z.string().datetime(),
  durationMinutes: z.number().int().min(15).max(240).default(60),
  meetingUrl: httpUrl().optional(),
  questionIds: z.array(z.guid()).default([]),
});

export type ScheduleInterviewAssessmentInput = z.infer<
  typeof ScheduleInterviewAssessmentInputSchema
>;

export const SetRecordingConsentInputSchema = z.object({
  consent: z.boolean(),
});

export type SetRecordingConsentInput = z.infer<typeof SetRecordingConsentInputSchema>;

export const SubmitInterviewScorecardInputSchema = z.object({
  technicalCorrectness: z.number().int().min(1).max(5),
  communication: z.number().int().min(1).max(5),
  problemSolving: z.number().int().min(1).max(5),
  codeQuality: z.number().int().min(1).max(5),
  recommendation: z.enum(['strong_yes', 'yes', 'neutral', 'no', 'strong_no']),
  strengths: z.string().min(1).max(5000),
  areasForImprovement: z.string().min(1).max(5000),
  privateNotes: z.string().max(5000).optional(),
});

export type SubmitInterviewScorecardInput = z.infer<typeof SubmitInterviewScorecardInputSchema>;

export const CompensateInterviewScorecardInputSchema = z.object({
  technicalCorrectness: z.number().int().min(1).max(5),
  communication: z.number().int().min(1).max(5),
  problemSolving: z.number().int().min(1).max(5),
  codeQuality: z.number().int().min(1).max(5),
  recommendation: z.enum(['strong_yes', 'yes', 'neutral', 'no', 'strong_no']),
  strengths: z.string().min(1).max(5000),
  areasForImprovement: z.string().min(1).max(5000),
  compensationReason: z.string().min(1).max(1000),
  privateNotes: z.string().max(5000).optional(),
});

export type CompensateInterviewScorecardInput = z.infer<
  typeof CompensateInterviewScorecardInputSchema
>;

export const ExecuteInterviewCodeInputSchema = z.object({
  code: z.string().min(1).max(50000),
  language: z.enum(['javascript', 'typescript', 'python']).default('javascript'),
  questionId: z.guid().optional(),
  customTestCases: z
    .array(
      z.object({
        input: z.string(),
        expectedOutput: z.string(),
        isHidden: z.boolean().default(false),
      })
    )
    .optional(),
});

export type ExecuteInterviewCodeInput = z.infer<typeof ExecuteInterviewCodeInputSchema>;

/**
 * Multi-Context Reputation Engine Contracts (F-144, S-03)
 */
export const AddReputationSignalInputSchema = z.object({
  targetUserId: z.guid().optional(),
  context: z.enum(['candidate', 'instructor', 'employer', 'peer', 'community', 'mentor']),
  domain: z.string().min(1).max(100).default('general'),
  signalType: z.enum([
    'credential',
    'endorsement',
    'review',
    'contribution',
    'peer_feedback',
    'assessment',
    'penalty',
  ]),
  rawValue: z.number().min(-100).max(100),
  weight: z.number().min(0).max(5).default(1.0),
  decayHalfLifeDays: z.number().int().min(30).max(3650).default(365),
  evidenceReferenceId: z.guid().optional(),
  notes: z.string().max(2000).optional(),
});

export type AddReputationSignalInput = z.infer<typeof AddReputationSignalInputSchema>;

export const StartRecoveryPlanInputSchema = z.object({
  context: z.enum(['candidate', 'instructor', 'employer', 'peer', 'community', 'mentor']),
  penaltySignalId: z.guid(),
  targetReboundPoints: z.number().positive(),
  tasks: z
    .array(
      z.object({
        description: z.string().min(1).max(500),
        points: z.number().positive(),
      })
    )
    .min(1),
});

export type StartRecoveryPlanInput = z.infer<typeof StartRecoveryPlanInputSchema>;

/**
 * Warm Introduction Paths Contracts (F-121, S-11, BR-209..BR-216)
 */
export const UpdateWarmIntroPreferencesInputSchema = z.object({
  optOutIntroducer: z.boolean().optional(),
  blockAllIncomingIntros: z.boolean().optional(),
  blockedUserIds: z.array(z.guid()).optional(),
});

export type UpdateWarmIntroPreferencesInput = z.infer<typeof UpdateWarmIntroPreferencesInputSchema>;

export const CreateWarmIntroRequestInputSchema = z.object({
  targetUserId: z.guid(),
  introducerUserId: z.guid(),
  purpose: z.string().min(1).max(200),
  note: z.string().min(1).max(500),
});

export type CreateWarmIntroRequestInput = z.infer<typeof CreateWarmIntroRequestInputSchema>;

export const RespondWarmIntroRequestInputSchema = z.object({
  decision: z.enum(['approve', 'decline']),
  reason: z.string().max(500).optional(),
});

export type RespondWarmIntroRequestInput = z.infer<typeof RespondWarmIntroRequestInputSchema>;

/**
 * Referral Request System Contracts (F-142, S-11, BR-233..BR-240)
 */
export const CreateReferralRequestInputSchema = z.object({
  referrerId: z.guid(),
  jobId: z.guid(),
  pitch: z.string().min(1).max(300),
  resumeId: z.guid().optional(),
});

export type CreateReferralRequestInput = z.infer<typeof CreateReferralRequestInputSchema>;

export const RespondReferralRequestInputSchema = z.object({
  action: z.enum(['refer', 'forward', 'decline']),
  declineReason: z.string().max(500).optional(),
  forwardedToUserId: z.guid().optional(),
});

export type RespondReferralRequestInput = z.infer<typeof RespondReferralRequestInputSchema>;

/**
 * Activity & Contribution Tracking Contracts (F-146, S-09)
 */
export const RecordActivityEventInputSchema = z.object({
  category: z.enum(['learning', 'creation', 'collaboration', 'social']),
  activityType: z.string().min(1).max(100),
  // Ignored by the server, like occurredAt: each event counts once, now (GAP-342).
  weight: z.number().positive().max(10).optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
  occurredAt: z.string().datetime().optional(),
});

export type RecordActivityEventInput = z.infer<typeof RecordActivityEventInputSchema>;

/**
 * Instructor Reputation System Contracts (F-148, F-72, F-144)
 */
export const SubmitInstructorMetricsInputSchema = z.object({
  completionRate: z.number().min(0).max(100),
  daysSinceLastCourseUpdate: z.number().int().min(0),
  avgQaResponseHours: z.number().min(0).max(720),
  qaAnsweredRate: z.number().min(0).max(100),
  activeCoursesCount: z.number().int().min(0),
  reviews: z
    .array(
      z.object({
        id: z.string().min(1),
        rating: z.number().min(1).max(5),
        isVerifiedEnrollment: z.boolean(),
        createdAt: z.string().datetime().optional(),
      })
    )
    .optional(),
});

export type SubmitInstructorMetricsInput = z.infer<typeof SubmitInstructorMetricsInputSchema>;

export const CreateInstructorEndorsementInputSchema = z.object({
  skillDomain: z.string().min(1).max(50).default('general'),
  notes: z.string().max(1000).optional(),
});

export type CreateInstructorEndorsementInput = z.infer<
  typeof CreateInstructorEndorsementInputSchema
>;

export const SubmitInstructorReviewInputSchema = z.object({
  rating: z.number().min(1).max(5),
  // Ignored by the server: verified status is derived from real enrollment data.
  isVerifiedEnrollment: z.boolean().optional(),
  feedback: z.string().max(2000).optional(),
});

export type SubmitInstructorReviewInput = z.infer<typeof SubmitInstructorReviewInputSchema>;

/**
 * Peer Credibility Networks & Skill Endorsement Contracts (F-150, F-110, F-144)
 */
export const CreateSkillEndorsementInputSchema = z.object({
  recipientId: z.guid(),
  skillId: z.string().min(1).max(128),
  notes: z.string().max(1000).optional(),
});

export type CreateSkillEndorsementInput = z.infer<typeof CreateSkillEndorsementInputSchema>;

/**
 * Alumni Networks Contracts (F-125, F-12, F-09, F-40)
 */
export const CreateAlumniAffiliationInputSchema = z.object({
  institutionId: z.guid(),
  degreeType: z.enum(['bachelors', 'masters', 'phd', 'bootcamp', 'certification', 'other']),
  fieldOfStudy: z.string().min(1).max(200),
  graduationYear: z.number().int().min(1950).max(2050),
  verificationMethod: z
    .enum(['email_domain', 'institutional_seat', 'manual_review', 'unverified'])
    .default('unverified'),
});

export type CreateAlumniAffiliationInput = z.infer<typeof CreateAlumniAffiliationInputSchema>;

export const VerifyAlumniAffiliationInputSchema = z.object({
  verificationMethod: z.enum(['email_domain', 'institutional_seat']),
  seatCode: z.string().optional(),
});

export type VerifyAlumniAffiliationInput = z.infer<typeof VerifyAlumniAffiliationInputSchema>;

export const QueryAlumniDirectoryInputSchema = z.object({
  graduationYear: z.coerce.number().int().min(1950).max(2050).optional(),
  minGraduationYear: z.coerce.number().int().min(1950).max(2050).optional(),
  maxGraduationYear: z.coerce.number().int().min(1950).max(2050).optional(),
  fieldOfStudy: z.string().optional(),
  degreeType: z
    .enum(['bachelors', 'masters', 'phd', 'bootcamp', 'certification', 'other'])
    .optional(),
  search: z.string().optional(),
});

export type QueryAlumniDirectoryInput = z.infer<typeof QueryAlumniDirectoryInputSchema>;

export const CreateAlumniGroupInputSchema = z.object({
  name: z.string().min(1).max(200),
  description: z.string().max(2000).optional(),
  chapterLocation: z.string().max(200).default('Global'),
});

export type CreateAlumniGroupInput = z.infer<typeof CreateAlumniGroupInputSchema>;

export const JoinAlumniGroupInputSchema = z.object({
  role: z.enum(['member', 'moderator']).default('member'),
});

export type JoinAlumniGroupInput = z.infer<typeof JoinAlumniGroupInputSchema>;

export const RequestAlumniMentorshipInputSchema = z.object({
  mentorId: z.guid(),
  institutionId: z.guid(),
  focusAreas: z.array(z.string().min(1).max(100)).max(10).optional(),
});

export type RequestAlumniMentorshipInput = z.infer<typeof RequestAlumniMentorshipInputSchema>;

export const RespondAlumniMentorshipInputSchema = z.object({
  action: z.enum(['accept', 'decline', 'complete']),
});

export type RespondAlumniMentorshipInput = z.infer<typeof RespondAlumniMentorshipInputSchema>;

/**
 * Employer Reputation & Brand System Contracts (F-149, F-75, F-56, F-144)
 */
export const SubmitEmployerReviewInputSchema = z.object({
  employmentStatus: z.enum(['current', 'former', 'candidate']),
  hiringRating: z.number().min(1).max(5),
  cultureRating: z.number().min(1).max(5),
  growthRating: z.number().min(1).max(5),
  compensationRating: z.number().min(1).max(5),
  leadershipRating: z.number().min(1).max(5),
  title: z.string().min(1).max(200),
  feedback: z.string().max(3000).optional(),
  isVerifiedEmployee: z.boolean().default(false),
});

export type SubmitEmployerReviewInput = z.infer<typeof SubmitEmployerReviewInputSchema>;

export const SubmitEmployerMetricsInputSchema = z.object({
  avgTimeToHireDays: z.number().min(1).max(365).optional(),
  offerAcceptanceRate: z.number().min(0).max(100).optional(),
  offerRescindedRate: z.number().min(0).max(100).optional(),
  salaryTransparencyIndex: z.number().min(0).max(100).optional(),
  internalPromotionRate: z.number().min(0).max(100).optional(),
});

export type SubmitEmployerMetricsInput = z.infer<typeof SubmitEmployerMetricsInputSchema>;

/**
 * Skill Supply/Demand Forecasting Contracts (F-151, F-84, F-86, F-97)
 */
export const RecordSkillMarketSignalInputSchema = z.object({
  demandPostingsCount: z.number().int().min(0),
  activeCandidatesCount: z.number().int().min(0),
  avgSalaryOffered: z.number().positive().optional(),
  geographicRegion: z.string().min(1).max(100).default('Global'),
  industry: z.string().min(1).max(100).default('Technology'),
});

export type RecordSkillMarketSignalInput = z.infer<typeof RecordSkillMarketSignalInputSchema>;

export const GenerateSkillForecastInputSchema = z.object({
  forecastHorizonMonths: z.number().int().min(1).max(36).default(12),
  skillCategory: z.string().max(100).optional(),
  prerequisiteDepth: z.number().int().min(0).max(10).default(0),
});

export type GenerateSkillForecastInput = z.infer<typeof GenerateSkillForecastInputSchema>;

export const QuerySkillForecastInputSchema = z.object({
  forecastHorizonMonths: z.coerce.number().int().min(1).max(36).default(12),
});

export type QuerySkillForecastInput = z.infer<typeof QuerySkillForecastInputSchema>;

export const TopEmergingSkillsQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export type TopEmergingSkillsQuery = z.infer<typeof TopEmergingSkillsQuerySchema>;

/**
 * Career Trajectory Analysis & Progression Benchmarks Contracts (F-152, F-85, BR-157..BR-163)
 */
export const RecordCareerTransitionInputSchema = z.object({
  fromRole: z.string().min(1).max(100),
  toRole: z.string().min(1).max(100),
  fromCompanyId: z.guid().optional(),
  toCompanyId: z.guid().optional(),
  transitionDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional(),
  salaryDelta: z.number(),
  timeInRoleMonths: z.number().int().min(1).max(600),
  consentFlag: z.boolean(),
});

export type RecordCareerTransitionInput = z.infer<typeof RecordCareerTransitionInputSchema>;

export const QueryCareerBenchmarksQuerySchema = z.object({
  fromRole: z.string().min(1).max(100).optional(),
  toRole: z.string().min(1).max(100).optional(),
  industry: z.string().max(100).optional(),
  // Can only raise BR-160's floor of 20; lower values are treated as 20 (SEC-05).
  minSamples: z.coerce.number().int().min(0).max(1000).default(20),
});

export type QueryCareerBenchmarksQuery = z.infer<typeof QueryCareerBenchmarksQuerySchema>;

export const CalculateTransitionProbabilityInputSchema = z.object({
  fromRole: z.string().min(1).max(100),
  toRole: z.string().min(1).max(100),
  industry: z.string().max(100).default('Technology'),
  baselineSalary: z.number().positive().optional(),
});

export type CalculateTransitionProbabilityInput = z.infer<
  typeof CalculateTransitionProbabilityInputSchema
>;

export const CareerProgressionPathwaysQuerySchema = z.object({
  originRole: z.string().min(1).max(100),
  industry: z.string().max(100).default('Technology'),
  // Accepted for compatibility and ignored: the server always suppresses
  // pathways below BR-160's threshold (SEC-05).
  enforceKAnonymity: z
    .preprocess((val) => {
      if (typeof val === 'string') return val.toLowerCase() === 'true';
      if (typeof val === 'boolean') return val;
      return true;
    }, z.boolean())
    .default(true),
  baselineSalary: z.coerce.number().positive().optional(),
});

export type CareerProgressionPathwaysQuery = z.infer<typeof CareerProgressionPathwaysQuerySchema>;

export const EvaluateMilestoneReadinessInputSchema = z.object({
  targetRole: z.string().min(1).max(100),
  candidateSkills: z.array(z.string().min(1).max(100)).min(1),
  requiredSkills: z.array(z.string().min(1).max(100)).optional(),
  yearsOfExperience: z.number().min(0).max(50),
  requiredYearsOfExperience: z.number().min(0).max(50).optional(),
  educationLevel: z
    .enum(['none', 'bootcamp', 'associate', 'bachelor', 'master', 'doctorate'])
    .default('bachelor'),
  requiredEducationLevel: z
    .enum(['none', 'bootcamp', 'associate', 'bachelor', 'master', 'doctorate'])
    .default('bachelor'),
});

export type EvaluateMilestoneReadinessInput = z.infer<typeof EvaluateMilestoneReadinessInputSchema>;

/**
 * Learning Impact Dashboard & Outcome Correlation Contracts (F-153, F-114, BR-189..BR-193, OD-51)
 */
export const RecordLearningOutcomeInputSchema = z.object({
  courseId: z.guid(),
  hiredWithin12m: z.boolean().default(false),
  salaryGrowthPct: z.number().optional(),
  jobSatisfactionScore: z.number().min(1.0).max(5.0).optional(),
  retentionMonths: z.number().int().min(0).max(120).optional(),
  promotedWithin18m: z.boolean().default(false),
  skillsUsedOnJob: z.array(z.string().min(1).max(100)).default([]),
  consentFlag: z.boolean(),
});

export type RecordLearningOutcomeInput = z.infer<typeof RecordLearningOutcomeInputSchema>;

export const QueryLearningImpactInputSchema = z.object({
  // Can only raise BR-189's floor of 30; lower values are treated as 30 (G-27).
  minCohortSize: z.coerce.number().int().min(0).max(1000).default(30),
});

export type QueryLearningImpactInput = z.infer<typeof QueryLearningImpactInputSchema>;

export const ComputeLearningImpactInputSchema = z.object({
  enrolledCount: z.number().int().min(0).optional(),
});

export type ComputeLearningImpactInput = z.infer<typeof ComputeLearningImpactInputSchema>;

export const LearningImpactDashboardQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export type LearningImpactDashboardQuery = z.infer<typeof LearningImpactDashboardQuerySchema>;

/**
 * Talent Pool Intelligence & Analytics Contracts (F-158, F-92, BR-200, BR-201)
 */
export const CreateTalentPoolInputSchema = z.object({
  orgId: z.guid().optional(),
  name: z.string().min(1).max(120),
  description: z.string().max(500).optional(),
  targetRole: z.string().max(120).optional(),
  targetSkills: z.array(z.string().min(1).max(100)).default([]),
});

export type CreateTalentPoolInput = z.infer<typeof CreateTalentPoolInputSchema>;

export const AddPoolMemberInputSchema = z.object({
  candidateId: z.guid(),
  source: z
    .enum(['search', 'referral', 'inbound_application', 'alumni', 'outreach'])
    .default('search'),
  costMinorUnits: z.number().int().min(0).default(0),
  notes: z.string().max(500).optional(),
});

export type AddPoolMemberInput = z.infer<typeof AddPoolMemberInputSchema>;

export const UpdatePoolMemberStatusInputSchema = z.object({
  status: z.enum([
    'sourced',
    'contacted',
    'screening',
    'interviewing',
    'offered',
    'hired',
    'archived',
  ]),
});

export type UpdatePoolMemberStatusInput = z.infer<typeof UpdatePoolMemberStatusInputSchema>;

export const QueryPoolIntelligenceInputSchema = z.object({
  kThreshold: z.coerce.number().int().min(5).max(50).default(10),
});

export type QueryPoolIntelligenceInput = z.infer<typeof QueryPoolIntelligenceInputSchema>;

/**
 * Behavioral Talent Discovery Contracts (F-159, F-146, F-150)
 */
export const DiscoverBehavioralTalentQuerySchema = z.object({
  skills: z.string().optional(),
  minCompositeScore: z.coerce.number().min(0).max(100).optional(),
  minActivityScore: z.coerce.number().min(0).max(100).optional(),
  minReputationScore: z.coerce.number().min(0).max(100).optional(),
  maxDaysSinceActive: z.coerce.number().int().min(1).max(365).optional(),
  minEndorsements: z.coerce.number().int().min(0).max(100).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  offset: z.coerce.number().int().min(0).default(0),
});

export type DiscoverBehavioralTalentQuery = z.infer<typeof DiscoverBehavioralTalentQuerySchema>;

export const ComputeBehavioralProfileInputSchema = z.object({
  candidateId: z.guid().optional(),
  weights: z
    .object({
      activity: z.number().min(0).max(1),
      reputation: z.number().min(0).max(1),
      peerCredibility: z.number().min(0).max(1),
      learningVelocity: z.number().min(0).max(1),
      emergingExpertise: z.number().min(0).max(1),
    })
    .optional(),
  rawSignals: z
    .object({
      contributionsCount30d: z.number().int().min(0).default(0),
      challengesCompleted: z.number().int().min(0).default(0),
      reputationOverallScore: z.number().min(0).max(100).default(70),
      verifiedEndorsements: z
        .array(
          z.object({
            endorserWeight: z.number().min(0).max(10).default(1.0),
            isReciprocalRing: z.boolean().optional(),
          })
        )
        .default([]),
      coursesCompletedLast90d: z.number().int().min(0).default(0),
      emergingSkillsCount: z.number().int().min(0).default(0),
      highlightedSkills: z.array(z.string()).default([]),
      lastActiveDate: z.string().optional(),
    })
    .optional(),
});

export type ComputeBehavioralProfileInput = z.infer<typeof ComputeBehavioralProfileInputSchema>;

/**
 * Talent Segmentation & Classification Contracts (F-160, F-84, F-85, BR-200)
 */
export const ClassifyCandidateInputSchema = z.object({
  candidateId: z.guid().optional(),
  skills: z.array(z.string().min(1).max(100)).optional(),
  yearsOfExperience: z.number().min(0).max(60).optional(),
  lastActiveDays: z.number().int().min(0).max(1000).optional(),
  isStealthMode: z.boolean().optional(),
  recentApplicationCount: z.number().int().min(0).optional(),
  verifiedEvidenceCount: z.number().int().min(0).optional(),
  assessmentsPassedCount: z.number().int().min(0).optional(),
  skillDecayRiskCount: z.number().int().min(0).optional(),
  milestoneReadinessScore: z.number().min(0).max(100).optional(),
});

export type ClassifyCandidateInput = z.infer<typeof ClassifyCandidateInputSchema>;

export const QuerySegmentDistributionInputSchema = z.object({
  kThreshold: z.coerce.number().int().min(5).max(50).default(10),
});

export type QuerySegmentDistributionInput = z.infer<typeof QuerySegmentDistributionInputSchema>;

export const FilterSegmentedTalentQuerySchema = z.object({
  specialization: z.string().optional(),
  seniorityTier: z.string().optional(),
  engagementSegment: z.string().optional(),
  readinessBand: z.string().optional(),
  minConfidenceScore: z.coerce.number().min(0).max(100).optional(),
  minYearsOfExperience: z.coerce.number().min(0).max(50).optional(),
  maxYearsOfExperience: z.coerce.number().min(0).max(50).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  offset: z.coerce.number().int().min(0).default(0),
});

export type FilterSegmentedTalentQuery = z.infer<typeof FilterSegmentedTalentQuerySchema>;

/**
 * Verified Work History Network & References Contracts (F-162, F-94, F-84)
 */
export const CreateWorkHistoryInputSchema = z.object({
  companyName: z.string().min(1, 'Company name is required').max(150),
  companyId: z.guid().optional(),
  title: z.string().min(1, 'Job title is required').max(150),
  employmentType: z
    .enum(['full_time', 'part_time', 'contract', 'internship', 'freelance'])
    .default('full_time'),
  startDate: calendarDate('startDate'),
  endDate: calendarDate('endDate').optional(),
  isCurrent: z.boolean().default(false),
  description: z.string().max(3000).optional(),
  corporateEmail: emailAddress('Valid corporate email is required').optional(),
  skills: z.array(z.string().min(1).max(100)).default([]),
  // Replay guard: a retried submit reuses the same key so the server returns
  // the original record instead of creating a duplicate (WF-10 idiom).
  clientRequestId: z.string().min(1).max(100).optional(),
});

export type CreateWorkHistoryInput = z.infer<typeof CreateWorkHistoryInputSchema>;

export const VerifyWorkHistoryEmailInputSchema = z.object({
  corporateEmail: emailAddress('Valid corporate email is required'),
  verificationCode: z.string().min(4).max(32).optional(),
});

export type VerifyWorkHistoryEmailInput = z.infer<typeof VerifyWorkHistoryEmailInputSchema>;

export const RequestEmploymentReferenceInputSchema = z.object({
  refereeName: z.string().min(2, 'Referee name must be at least 2 characters').max(150),
  refereeEmail: emailAddress('Valid referee email is required'),
  relationship: z.enum(['manager', 'peer', 'direct_report', 'mentor', 'client']),
  // Replay guard: a retried submit reuses the same key so the server returns
  // the original request instead of emailing the referee twice (WF-10 idiom).
  clientRequestId: z.string().min(1).max(100).optional(),
});

export type RequestEmploymentReferenceInput = z.infer<typeof RequestEmploymentReferenceInputSchema>;

export const SubmitEmploymentReferenceInputSchema = z.object({
  token: z.string().min(6).optional(),
  confirmDates: z.boolean(),
  confirmTitle: z.boolean(),
  technicalProficiency: z.number().int().min(1).max(5),
  collaborationRating: z.number().int().min(1).max(5),
  deliveryReliability: z.number().int().min(1).max(5),
  leadershipRating: z.number().int().min(1).max(5).optional(),
  endorsedSkills: z.array(z.string().min(1).max(100)).default([]),
  summaryNotes: z.string().max(2000).optional(),
});

export type SubmitEmploymentReferenceInput = z.infer<typeof SubmitEmploymentReferenceInputSchema>;

/**
 * A boolean query-string flag. `z.coerce.boolean()` is `Boolean(value)`, which
 * reads the string "false" as true; this accepts true/false/1/0 (any case)
 * and rejects anything else as a validation error (C-15, A08-013).
 */
export const queryBoolean = z.preprocess((value) => {
  if (typeof value === 'string') {
    const normalised = value.trim().toLowerCase();
    if (normalised === 'true' || normalised === '1') return true;
    if (normalised === 'false' || normalised === '0') return false;
  }
  return value;
}, z.boolean());

export const QueryWorkHistoryGraphSchema = z.object({
  includeUnverified: queryBoolean.default(false),
});

export type QueryWorkHistoryGraph = z.infer<typeof QueryWorkHistoryGraphSchema>;
