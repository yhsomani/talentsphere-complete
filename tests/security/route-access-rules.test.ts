/**
 * Who may call each route (GAP-261).
 *
 * The Access column of docs/engineering/API_CONTRACTS.md states the rule of every
 * route. RULES below says, once per wording, who that lets in. Every route that
 * is neither open to everyone nor parked is then called by fourteen people: the
 * owner of the record, strangers, each company role, another company, and each
 * platform role. A wording or a route that is missing here fails the suite, so
 * a new route cannot arrive without a tested rule.
 *
 * All refusals run first, on real records and with valid bodies: a 400 would
 * prove nothing. After them everyone who is let in calls, deletions last.
 *
 * Not covered here: what "public, by visibility" shows to whom
 * (tests/integration/privacy-boundaries.test.ts), the credential of a "link
 * token" or "signed webhook" (route-authz-sweep.test.ts), and the access words
 * of parked routes, which answer 404 before any of this.
 */
import { readFileSync } from 'node:fs';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { PARKED_ROUTES } from '../../apps/api/src/parked.js';
import { buildApp } from '../../apps/api/src/server.js';
import {
  createSessionToken,
  ORG_ROLE_POLICY,
  type OrgAction,
} from '../../packages/domain/src/index.js';
import { grantPlatformAdmin } from '../helpers/admins.js';

type Json = Record<string, any>;

/** Platform roles of each person. Casey owns every personal record. */
const PEOPLE = {
  casey: ['candidate'],
  stranger: ['candidate'],
  boss: ['recruiter'],
  clerk: ['candidate'],
  hr: ['recruiter'],
  manager: ['recruiter'],
  member: ['recruiter'],
  outsider: ['recruiter'],
  author: ['instructor'],
  teacher: ['instructor'],
  dean: ['institution_admin'],
  verifier: ['verification_staff'],
  moderator: ['moderator'],
  admin: ['platform_admin'],
} as const;
type Person = keyof typeof PEOPLE;
const everyone = Object.keys(PEOPLE) as Person[];
const except = (...out: Person[]) => everyone.filter((p) => !out.includes(p));

/** Their roles in the company that posted the job. The outsider owns another one. */
const COMPANY: Partial<Record<Person, string>> = {
  boss: 'owner',
  clerk: 'admin',
  hr: 'recruiter',
  manager: 'hiring_manager',
  member: 'member',
};
const company = (action: OrgAction): Person[] => [
  ...everyone.filter((p) =>
    (ORG_ROLE_POLICY[action] as readonly string[]).includes(COMPANY[p] ?? '')
  ),
  // A platform admin passes every "company" value.
  'admin',
];

/** Wording of the Access column: who it lets in. Everybody else is refused. */
const RULES: Record<string, Person[]> = {
  own: ['casey'],
  'own, with the current password': everyone,
  'own, with the current password; a closed account may finish its own interrupted erasure':
    everyone,
  'own (reports filed, and decisions about the caller)': everyone,
  'own; `mayCreate` says whether `POST /organizations` would accept the caller': everyone,
  'own, while enrolled': ['casey'],
  'own, or platform admin': ['casey', 'admin'],
  "own; not the course's instructor": except('author'),
  'own; the job must be published, or company: `view_jobs`': company('view_jobs'),
  // The clerk has a candidate account and the admin founded the company: both are members.
  'own; not an account with role recruiter and without candidate; not a member of the company':
    except('boss', 'hr', 'manager', 'member', 'outsider', 'clerk', 'admin'),
  'own; not an account with role recruiter and without candidate': except(
    'boss',
    'hr',
    'manager',
    'member',
    'outsider'
  ),
  'own; company: `review_candidates` where the person applied and has not withdrawn; or platform admin':
    ['casey', ...company('review_candidates')],
  'own, or company: `review_candidates`': ['casey', ...company('review_candidates')],
  'own; or whoever verified it, except a peer; or role: verification_staff': [
    'casey',
    'verifier',
    'admin',
  ],
  'a confirmed referee, whoever verified it, or role: verification_staff, moderator': [
    'verifier',
    'moderator',
    'admin',
  ],
  'signed in': everyone,
  // The admin founded the company, so counts as one of its people. Casey is refused for writing
  // to themself, which is no question of access.
  'signed in; the two people are connected, or one applied to a job of a company where the other has `review_candidates`':
    [...company('review_candidates'), 'casey'],
  'participants: the people in the conversation': ['casey', 'boss'],
  'company: `view_jobs`': company('view_jobs'),
  'company: `review_candidates`': company('review_candidates'),
  "company: `review_candidates`, but not on one's own application; own, only to withdraw or accept an offer. Withdraw: own only":
    company('review_candidates'),
  'company: `manage_organization`': company('manage_organization'),
  "company: `manage_organization`; never the owner's own membership":
    company('manage_organization'),
  "company: `manage_organization`; own, to leave; never the owner's own membership": [
    ...company('manage_organization'),
    'member',
  ],
  'company: `manage_jobs`, recruiter account': company('manage_jobs').filter((p) => p !== 'clerk'),
  'role: instructor, course_author': ['author', 'teacher', 'admin'],
  "the course's instructor, or platform admin": ['author', 'admin'],
  "the course's instructor holding role instructor, or platform admin": ['author', 'admin'],
  "public when published; otherwise the course's instructor or platform admin": ['author', 'admin'],
  'public when published; otherwise company: `view_jobs`': company('view_jobs'),
  moderator: ['moderator', 'admin'],
  'moderator, or whoever filed it': ['moderator', 'admin', 'casey'],
  'moderator; not a case they filed or that is about them': ['moderator', 'admin'],
  'moderator; not a case they filed or that is about them. A ban needs two platform admins. Suspending an admin needs a platform admin':
    ['moderator', 'admin'],
  'moderator; not the appellant, the subject or whoever decided. Lifting a ban needs a platform admin':
    ['moderator'],
  'the person the decision is about; for a job, company: `manage_jobs`': ['stranger'],
  'platform admin': ['admin'],
  'platform admin; cannot remove their own admin role': ['admin'],
  'platform admin; not to suspend their own account; `active` or `suspended` only, and a suspension only of an active account. Lifting a ban needs two platform admins':
    ['admin'],
  // The suite runs with ORGANIZATION_CREATION=admins_only, as when deployed.
  'platform admin when deployed; signed in when `ORGANIZATION_CREATION` is `self_serve`': ['admin'],
  // Peer level, sent below. The other levels are EXTRA_CASES.
  'never the subject. Peer level: a confirmed referee, or role: verification_staff. Institution level: role: institution_admin, instructor. Authority level: role: verification_staff':
    ['verifier', 'admin'],
};

/**
 * "own" routes whose id names something shared, such as a job or a course: each
 * person acts on their own part, so nobody is refused, and nobody may be shown
 * Casey's.
 */
const EACH_THEIR_OWN = new Set([
  'GET /api/v1/jobs/:jobId/draft',
  'DELETE /api/v1/jobs/:jobId/draft',
  'POST /api/v1/jobs/:jobId/draft/restore',
  'DELETE /api/v1/jobs/:id/save',
  'POST /api/v1/skills/:skillId/reverify',
  'POST /api/v1/challenges/:id/start-session',
  'POST /api/v1/challenges/:id/submit',
  'GET /api/v1/courses/:id/progress',
]);

/** After these the person signs in again. They run last. */
const ENDS_SESSION = new Set([
  'POST /api/v1/auth/sign-out',
  'POST /api/v1/auth/sign-out-others',
  'POST /api/v1/auth/password',
]);

/** In everything Casey stores, so that it can be recognised in somebody else's answer. */
const SECRET = 'caseys-private-words';

/** Values for `:param` and bodies: `$name` is the id of a record made in beforeAll. */
type Case = { at?: Record<string, string>; body?: unknown };
const CASES: Record<string, Case> = {
  'POST /api/v1/auth/password': {
    body: { currentPassword: 'Password123!Secure', newPassword: 'Password123!Secure2' },
  },
  'POST /api/v1/files': {},
  'GET /api/v1/files/:id/url': { at: { id: '$file' } },
  'DELETE /api/v1/files/:id': { at: { id: '$file' } },
  'PATCH /api/v1/profile/me': { body: { headline: 'New words' } },
  'POST /api/v1/evidence': {
    body: {
      type: 'project',
      title: 'Another project',
      description: 'Built by me.',
      source: 'github',
      provenance: 'direct',
      recencyDate: '2026-01-01',
    },
  },
  'POST /api/v1/evidence/:id/verify': {
    at: { id: '$evidence' },
    body: { verificationLevel: 'peer_reviewed' },
  },
  'POST /api/v1/evidence/:id/dispute': {
    at: { id: '$evidence' },
    body: { reason: 'This does not look right.' },
  },
  'POST /api/v1/evidence/:id/revoke': {
    at: { id: '$evidence' },
    body: { reason: 'No longer correct.' },
  },
  'POST /api/v1/skills': { body: { slug: 'access-rules', name: 'Access rules', category: 'Test' } },
  'POST /api/v1/skills/relationships': {
    body: {
      sourceSkillId: '$skill',
      targetSkillId: '$otherSkill',
      relationshipType: 'correlates_with',
    },
  },
  'POST /api/v1/organizations': { body: { name: 'Third company', slug: 'third-company' } },
  'GET /api/v1/organizations/:id/jobs': { at: { id: '$org' } },
  'GET /api/v1/organizations/:id/members': { at: { id: '$org' } },
  'POST /api/v1/organizations/:id/members': {
    at: { id: '$org' },
    body: { userId: '$extra', role: 'member' },
  },
  'PATCH /api/v1/organizations/:id/members/:userId': {
    at: { id: '$org', userId: '$member' },
    body: { role: 'member' },
  },
  'DELETE /api/v1/organizations/:id/members/:userId': { at: { id: '$org', userId: '$member' } },
  'POST /api/v1/jobs': {
    body: {
      orgId: '$org',
      title: 'Second job',
      description: 'More work to do.',
      location: 'Remote',
      salaryMinMinor: 5_000_000,
      salaryMaxMinor: 7_000_000,
    },
  },
  'GET /api/v1/jobs/:id': { at: { id: '$draftJob' } },
  'GET /api/v1/jobs/:id/match': { at: { id: '$draftJob' } },
  'POST /api/v1/jobs/:id/save': { at: { id: '$draftJob' } },
  'DELETE /api/v1/jobs/:id/save': { at: { id: '$openJob' } },
  'PATCH /api/v1/jobs/:id/status': { at: { id: '$job' }, body: { status: 'paused' } },
  'PUT /api/v1/goals/mine': { body: { title: 'Staff engineer' } },
  'POST /api/v1/imports': { body: { source: 'csv_skills', content: 'Name\nTypeScript\n' } },
  'GET /api/v1/imports/templates/:source': { at: { source: 'csv_skills' } },
  'GET /api/v1/imports/:id': { at: { id: '$import' } },
  'POST /api/v1/imports/:id/commit': { at: { id: '$import' }, body: { accept: [] } },
  'POST /api/v1/imports/:id/undo': { at: { id: '$import' } },
  'DELETE /api/v1/imports/:id': { at: { id: '$import' } },
  'POST /api/v1/jobs/:id/apply': { at: { id: '$openJob' }, body: {} },
  'GET /api/v1/applications/:id': { at: { id: '$application' } },
  'GET /api/v1/jobs/:id/applications': { at: { id: '$job' } },
  'POST /api/v1/applications/:id/transition': {
    at: { id: '$application' },
    body: { applicationId: '$application', targetState: 'in_review' },
  },
  'POST /api/v1/skills/freshness': { body: { skillId: '$otherSkill' } },
  'GET /api/v1/candidates/:candidateProfileId/skills/freshness': {
    at: { candidateProfileId: '$caseyProfile' },
  },
  'POST /api/v1/skills/:skillId/reverify': { at: { skillId: '$skill' }, body: {} },
  'POST /api/v1/challenges': {
    body: {
      slug: 'second-challenge',
      title: 'Second challenge',
      description: 'Return the input again.',
      difficulty: 'easy',
      category: 'Basics',
      testCases: [
        { input: '1', expectedOutput: '1', isHidden: false },
        { input: '2', expectedOutput: '2', isHidden: true },
      ],
    },
  },
  'POST /api/v1/challenges/:id/start-session': { at: { id: '$challenge' } },
  'POST /api/v1/challenges/:id/submit': {
    at: { id: '$challenge' },
    body: { language: 'typescript', code: 'export const f = (x: string) => x;' },
  },
  'POST /api/v1/courses': {
    body: { title: 'Second course', slug: 'second-course', description: 'More to learn here.' },
  },
  'GET /api/v1/courses/:id': { at: { id: '$draftCourse' } },
  'POST /api/v1/courses/:id/modules': {
    at: { id: '$draftCourse' },
    body: { title: 'Another part', orderIndex: 5 },
  },
  'POST /api/v1/modules/:id/lessons': {
    at: { id: '$draftModule' },
    body: { title: 'Another lesson', contentBody: 'Read this text.', orderIndex: 5 },
  },
  'POST /api/v1/courses/:id/publish': { at: { id: '$draftCourse' } },
  'POST /api/v1/courses/:id/enroll': { at: { id: '$course' } },
  'GET /api/v1/courses/:id/progress': { at: { id: '$course' } },
  'POST /api/v1/lessons/:id/complete': { at: { id: '$lesson' } },
  'POST /api/v1/certificates/:certificateNumber/revoke': {
    at: { certificateNumber: '$certificate' },
    body: { reason: 'Issued in error.' },
  },
  'POST /api/v1/threads': { body: { recipientId: '$caseyProfile', initialMessage: 'Hello.' } },
  'GET /api/v1/threads/:id': { at: { id: '$thread' } },
  'POST /api/v1/threads/:id/messages': { at: { id: '$thread' }, body: { content: 'Hello again.' } },
  'POST /api/v1/threads/:id/read': { at: { id: '$thread' } },
  'POST /api/v1/notifications/mark-read': { body: { all: true } },
  'PATCH /api/v1/notifications/preferences': { body: { allowMentions: false } },
  'POST /api/v1/resumes': { body: { title: 'Another resume' } },
  'GET /api/v1/resumes/:id': { at: { id: '$resume' } },
  'PATCH /api/v1/resumes/:id': { at: { id: '$resume' }, body: { headline: 'New words' } },
  'DELETE /api/v1/resumes/:id': { at: { id: '$resume' } },
  'POST /api/v1/resumes/:id/export': { at: { id: '$resume' }, body: { format: 'json' } },
  'GET /api/v1/resumes/:id/exports': { at: { id: '$resume' } },
  'DELETE /api/v1/resumes/exports/:exportId': { at: { exportId: '$export' } },
  'POST /api/v1/career/milestones/readiness': {
    body: { targetRole: 'Engineer', candidateSkills: ['TypeScript'], yearsOfExperience: 3 },
  },
  'POST /api/v1/portfolio/projects': {
    body: { title: 'Another project', description: 'Something else I built.' },
  },
  'PATCH /api/v1/portfolio/projects/:id': { at: { id: '$project' }, body: { featured: true } },
  'DELETE /api/v1/portfolio/projects/:id': { at: { id: '$project' } },
  'PATCH /api/v1/settings': { body: { theme: 'dark' } },
  'POST /api/v1/settings/export': { body: {} },
  'POST /api/v1/settings/erasure/request': { body: { confirm: true } },
  'POST /api/v1/settings/erasure/cancel': { body: { requestId: '$erasure' } },
  'POST /api/v1/settings/erasure/execute': { body: { currentPassword: 'Not the password 1' } },
  'POST /api/v1/billing/checkout': { body: { planTier: 'candidate_pro' } },
  'POST /api/v1/billing/portal': { body: {} },
  'POST /api/v1/billing/subscribe': { body: { planTier: 'free' } },
  'POST /api/v1/billing/cancel': { body: {} },
  'PATCH /api/v1/admin/users/:id/status': {
    at: { id: '$teacher' },
    body: { status: 'active', reason: 'Nothing to change here.' },
  },
  'PATCH /api/v1/admin/users/:id/roles': {
    at: { id: '$teacher' },
    body: { roles: ['instructor'] },
  },
  'PUT /api/v1/admin/feature-flags/:key': { at: { key: 'beta_banner' }, body: { enabled: false } },
  'POST /api/v1/admin/maintenance': { body: { inMaintenance: false } },
  'POST /api/v1/moderation/scan': { body: { text: 'Hello there.' } },
  'POST /api/v1/moderation/reports': {
    body: { targetType: 'job', targetId: '$job', reason: 'spam' },
  },
  'GET /api/v1/moderation/reports/:id': { at: { id: '$openReport' } },
  'PATCH /api/v1/moderation/reports/:id/status': {
    at: { id: '$openReport' },
    body: { status: 'under_review' },
  },
  'POST /api/v1/moderation/reports/:id/resolve': {
    at: { id: '$openReport' },
    body: { action: 'warning', resolutionNotes: 'A first warning.' },
  },
  'POST /api/v1/moderation/reports/:id/appeal': {
    at: { id: '$decidedReport' },
    body: { reason: 'Please look at this again.' },
  },
  'POST /api/v1/moderation/appeals/:id/review': {
    at: { id: '$appeal' },
    body: { decision: 'denied', decisionNotes: 'The decision stands.' },
  },
  'POST /api/v1/jobs/saved-searches': { body: { title: 'Another search' } },
  'GET /api/v1/jobs/saved-searches/:id': { at: { id: '$search' } },
  'PATCH /api/v1/jobs/saved-searches/:id': { at: { id: '$search' }, body: { isActive: true } },
  'DELETE /api/v1/jobs/saved-searches/:id': { at: { id: '$search' } },
  'POST /api/v1/jobs/saved-searches/:id/run': { at: { id: '$search' } },
  'PATCH /api/v1/jobs/alerts/:id/read': { at: { id: '$alert' } },
  'PUT /api/v1/jobs/:jobId/draft': {
    at: { jobId: '$noteJob' },
    body: { coverLetter: 'A note of my own.' },
  },
  'GET /api/v1/jobs/:jobId/draft': { at: { jobId: '$noteJob' } },
  'DELETE /api/v1/jobs/:jobId/draft': { at: { jobId: '$noteJob' } },
  'POST /api/v1/jobs/:jobId/draft/restore': {
    at: { jobId: '$noteJob' },
    body: { targetVersion: 1 },
  },
  'POST /api/v1/candidates/work-history': {
    body: { companyName: 'Acme', title: 'Engineer', startDate: '2020-01-01' },
  },
  'POST /api/v1/candidates/work-history/:id/verify-email': {
    at: { id: '$workHistory' },
    body: { corporateEmail: 'casey@acme-corp.example' },
  },
  'POST /api/v1/candidates/work-history/:id/references/request': {
    at: { id: '$workHistory' },
    body: {
      refereeName: 'Robin',
      refereeEmail: 'robin@acme-corp.example',
      relationship: 'manager',
    },
  },
  'DELETE /api/v1/candidates/work-history/:id': { at: { id: '$workHistory' } },
};

/** Rules that depend on what is sent: tried besides the case above. */
const EXTRA_CASES: Array<{
  route: string;
  at: Record<string, string>;
  body: unknown;
  allow: Person[];
}> = [
  {
    route: 'POST /api/v1/evidence/:id/verify',
    at: { id: '$evidence' },
    body: { verificationLevel: 'institution_verified' },
    allow: ['author', 'teacher', 'dean', 'admin'],
  },
  {
    route: 'POST /api/v1/evidence/:id/verify',
    at: { id: '$evidence' },
    body: { verificationLevel: 'authority_verified' },
    allow: ['verifier', 'admin'],
  },
  {
    route: 'POST /api/v1/applications/:id/transition',
    at: { id: '$application' },
    body: { applicationId: '$application', targetState: 'withdrawn' },
    allow: ['casey'],
  },
  {
    route: 'POST /api/v1/moderation/reports/:id/appeal',
    at: { id: '$jobReport' },
    body: { reason: 'Please look at this again.' },
    allow: company('manage_jobs'),
  },
];

const doc = readFileSync('docs/engineering/API_CONTRACTS.md', 'utf8');
const rows = [...doc.matchAll(/^\| `([A-Z]+ \/api\/v1\/[^`]+)` \| ([^|]+) \|/gm)].map(
  ([, route, access]) => ({ route: route!, access: access!.trim() })
);
const PARKED = /; parked$/;
const open = (access: string) =>
  /^(public|link token|signed webhook|test only)\b/.test(access) && !/otherwise/.test(access);
const checked = rows.filter((r) => !PARKED.test(r.access) && !open(r.access));

describe('SEC: the declared access rule of every route (GAP-261)', () => {
  let app: FastifyInstance;
  const tokens = {} as Record<Person, string>;
  const ids: Record<string, string> = {};

  const fill = <T>(value: T): T =>
    JSON.parse(
      JSON.stringify(value).replace(/"\$(\w+)"/g, (_, name: string) => {
        if (!ids[name]) throw new Error(`No record named ${name}`);
        return JSON.stringify(ids[name]);
      })
    ) as T;

  const send = async (
    route: string,
    who: Person,
    at: Record<string, string> = {},
    body?: unknown
  ) => {
    const [method, path] = route.split(' ') as [string, string];
    const values = fill(at);
    const url = path.replace(/:(\w+)/g, (_, name: string) => {
      if (!values[name]) throw new Error(`${route}: no value for :${name}`);
      return encodeURIComponent(values[name]);
    });
    const upload = route === 'POST /api/v1/files';
    const res = await app.inject({
      method: method as never,
      url: upload ? `${url}?purpose=resume&name=cv.pdf` : url,
      headers: {
        authorization: `Bearer ${tokens[who]}`,
        ...(upload ? { 'content-type': 'application/pdf' } : {}),
      },
      ...(upload
        ? { payload: Buffer.from('%PDF-1.4\n%%EOF') }
        : body === undefined
          ? {}
          : { payload: fill(body) as never }),
    });
    return { status: res.statusCode, text: res.body };
  };
  const passwords: Partial<Record<Person, string>> = {};
  const signIn = async (who: Person) => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      remoteAddress: `10.1.0.${everyone.indexOf(who) + 1}`,
      payload: { email: `${who}@access.example`, password: passwords[who] ?? 'Password123!Secure' },
    });
    expect(res.statusCode, res.body).toBe(200);
    tokens[who] = res.json().token;
  };
  const make = async (
    route: string,
    who: Person,
    at?: Record<string, string>,
    body?: unknown
  ): Promise<Json> => {
    const res = await send(route, who, at, body);
    expect(res.status, `${route} as ${who}: ${res.text}`).toBeLessThan(300);
    return JSON.parse(res.text) as Json;
  };

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      LOG_LEVEL: 'fatal',
      ORGANIZATION_CREATION: 'admins_only',
      RATE_LIMIT_MAX_REQUESTS: '100000',
      AUTH_RATE_LIMIT_MAX_REQUESTS: '100000',
    } as never);
    await app.ready();

    const root = createSessionToken(crypto.randomUUID(), 'root@example.com', ['platform_admin']);
    let n = 0;
    for (const who of everyone) {
      n += 1;
      const roles = PEOPLE[who] as readonly string[];
      const registered = await app.inject({
        method: 'POST',
        url: '/api/v1/auth/register',
        remoteAddress: `10.1.0.${n}`,
        payload: {
          email: `${who}@access.example`,
          password: 'Password123!Secure',
          dateOfBirth: '1990-05-17',
          fullName: who,
          role: roles[0] === 'recruiter' ? 'recruiter' : 'candidate',
        },
      });
      expect(registered.statusCode, registered.body).toBe(201);
      const { user, profile } = registered.json();
      ids[who] = user.id;
      ids[`${who}Profile`] = profile.id;
      const giveRoles = async (token: string) => {
        const changed = await app.inject({
          method: 'PATCH',
          url: `/api/v1/admin/users/${user.id}/roles`,
          headers: { authorization: `Bearer ${token}` },
          payload: { roles },
        });
        return changed.statusCode;
      };
      if (roles.includes('platform_admin')) await grantPlatformAdmin(giveRoles);
      else expect(await giveRoles(root)).toBe(200);
      await signIn(who);
    }

    const extra = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      remoteAddress: '10.1.0.99',
      payload: {
        email: 'extra@access.example',
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'extra',
        role: 'recruiter',
      },
    });
    ids.extra = extra.json().user.id;

    // Two companies. Each founder needs a platform admin while creation is closed.
    const found = async (owner: Person, slug: string) => {
      const created = await make('POST /api/v1/organizations', 'admin', {}, { name: slug, slug });
      const id = created.organization.id as string;
      ids.newOrg = id;
      await make(
        'POST /api/v1/organizations/:id/members',
        'admin',
        { id: '$newOrg' },
        { userId: `$${owner}`, role: 'admin' }
      );
      return id;
    };
    ids.org = await found('boss', 'first-company');
    await found('outsider', 'other-company');
    for (const who of ['clerk', 'hr', 'manager', 'member'] as const) {
      await make(
        'POST /api/v1/organizations/:id/members',
        'boss',
        { id: '$org' },
        { userId: `$${who}`, role: COMPANY[who] }
      );
    }
    const newJob = async (publish: boolean) => {
      const { job } = await make(
        'POST /api/v1/jobs',
        'boss',
        {},
        {
          orgId: '$org',
          title: 'Engineer',
          description: 'Build the platform.',
          location: 'Remote',
          salaryMinMinor: 5_000_000,
          salaryMaxMinor: 7_000_000,
        }
      );
      ids.newJob = job.id;
      if (publish) {
        await make(
          'PATCH /api/v1/jobs/:id/status',
          'boss',
          { id: '$newJob' },
          { status: 'published' }
        );
      }
      return job.id as string;
    };
    ids.draftJob = await newJob(false);
    ids.job = await newJob(true);
    ids.openJob = await newJob(true);
    ids.closedJob = await newJob(true);
    ids.noteJob = await newJob(true);

    // Casey's records.
    const upload = await make('POST /api/v1/files', 'casey');
    ids.file = upload.file.id;
    ids.evidence = (
      await make(
        'POST /api/v1/evidence',
        'casey',
        {},
        {
          ...(CASES['POST /api/v1/evidence']!.body as Json),
          title: SECRET,
        }
      )
    ).evidence.id;
    const skills = (await make('GET /api/v1/skills', 'casey')).skills as Json[];
    ids.skill = skills[0]!.id;
    ids.otherSkill = skills[1]!.id;
    await make('POST /api/v1/skills/freshness', 'casey', {}, { skillId: '$skill' });
    await make('PUT /api/v1/goals/mine', 'casey', {}, { title: SECRET });
    ids.import = (
      await make(
        'POST /api/v1/imports',
        'casey',
        {},
        {
          source: 'csv_skills',
          content: `Name\n${SECRET}\n`,
        }
      )
    ).import.id;
    ids.application = (
      await make('POST /api/v1/jobs/:id/apply', 'casey', { id: '$job' }, { coverLetter: SECRET })
    ).application.id;
    await make(
      'PUT /api/v1/jobs/:jobId/draft',
      'casey',
      { jobId: '$noteJob' },
      { coverLetter: SECRET }
    );
    await make('POST /api/v1/jobs/:id/save', 'casey', { id: '$openJob' });
    ids.thread = (
      await make(
        'POST /api/v1/threads',
        'boss',
        {},
        {
          recipientId: '$caseyProfile',
          initialMessage: SECRET,
        }
      )
    ).thread.id;
    ids.resume = (await make('POST /api/v1/resumes', 'casey', {}, { title: SECRET })).resume.id;
    ids.export = (
      await make('POST /api/v1/resumes/:id/export', 'casey', { id: '$resume' }, { format: 'json' })
    ).export.id;
    ids.project = (
      await make(
        'POST /api/v1/portfolio/projects',
        'casey',
        {},
        {
          title: SECRET,
          description: 'Something private.',
          visibility: 'private',
        }
      )
    ).project.id;
    ids.search = (
      await make(
        'POST /api/v1/jobs/saved-searches',
        'casey',
        {},
        {
          title: SECRET,
          alertFrequency: 'instant',
        }
      )
    ).savedSearch.id;
    // A job published after the search makes the alert.
    await newJob(true);
    ids.alert = (await make('GET /api/v1/jobs/alerts', 'casey')).alerts[0].id;
    ids.workHistory = (
      await make(
        'POST /api/v1/candidates/work-history',
        'casey',
        {},
        {
          companyName: SECRET,
          title: 'Engineer',
          startDate: '2020-01-01',
        }
      )
    ).workHistory.id;

    ids.erasure = (
      await make('POST /api/v1/settings/erasure/request', 'casey', {}, { confirm: true })
    ).erasureRequest.id;

    // A challenge, a course that Casey finished, and one that is not published.
    ids.challenge = (
      await make(
        'POST /api/v1/challenges',
        'author',
        {},
        {
          ...(CASES['POST /api/v1/challenges']!.body as Json),
          slug: 'first-challenge',
        }
      )
    ).challenge.id;
    const newCourse = async (slug: string) => {
      const { course } = await make(
        'POST /api/v1/courses',
        'author',
        {},
        {
          title: slug,
          slug,
          description: 'Learn something here.',
        }
      );
      ids.newCourse = course.id;
      const { module } = await make(
        'POST /api/v1/courses/:id/modules',
        'author',
        { id: '$newCourse' },
        { title: 'First part', orderIndex: 0 }
      );
      ids.newModule = module.id;
      // A course needs three lessons and thirty minutes before it can be published.
      const lessons: string[] = [];
      for (const orderIndex of [0, 1, 2]) {
        const { lesson } = await make(
          'POST /api/v1/modules/:id/lessons',
          'author',
          { id: '$newModule' },
          {
            title: 'A lesson',
            contentBody: 'Read this text.',
            durationMinutes: 10,
            orderIndex,
          }
        );
        lessons.push(lesson.id);
      }
      return { course: course.id as string, module: module.id as string, lessons };
    };
    const finished = await newCourse('finished-course');
    ids.course = finished.course;
    ids.lesson = finished.lessons[0]!;
    await make('POST /api/v1/courses/:id/publish', 'author', { id: '$course' });
    await make('POST /api/v1/courses/:id/enroll', 'casey', { id: '$course' });
    for (const lesson of finished.lessons) {
      ids.newLesson = lesson;
      await make('POST /api/v1/lessons/:id/complete', 'casey', { id: '$newLesson' });
    }
    ids.certificate = (
      await make('GET /api/v1/certificates/my', 'casey')
    ).certificates[0].certificateNumber;
    const draft = await newCourse('draft-course');
    ids.draftCourse = draft.course;
    ids.draftModule = draft.module;

    // Reports: one open, one decided about a person, one decided about a job, one appealed.
    const report = async (targetType: string, targetId: string, decide?: string) => {
      const { report: filed } = await make(
        'POST /api/v1/moderation/reports',
        'casey',
        {},
        {
          targetType,
          targetId,
          reason: 'harassment',
          details: SECRET,
        }
      );
      ids.newReport = filed.id;
      if (decide) {
        await make(
          'POST /api/v1/moderation/reports/:id/resolve',
          // The admin set the company up, so may not decide about its job.
          targetType === 'job' ? 'moderator' : 'admin',
          { id: '$newReport' },
          { action: decide, resolutionNotes: 'Decided for this suite.' }
        );
      }
      return filed.id as string;
    };
    ids.decidedReport = await report('user', '$stranger', 'warning');
    ids.jobReport = await report('job', '$closedJob', 'content_removed');
    ids.appealedReport = await report('user', '$teacher', 'warning');
    ids.appeal = (
      await make(
        'POST /api/v1/moderation/reports/:id/appeal',
        'teacher',
        { id: '$appealedReport' },
        { reason: 'I did not do this.' }
      )
    ).appeal.id;
    ids.openReport = await report('user', '$outsider');
  });

  afterAll(() => app.close());

  it('has a tested rule for every wording and a case for every route with an id', () => {
    expect(checked.length).toBeGreaterThan(100);
    const wordings = new Set(checked.map((r) => r.access));
    expect([...wordings].filter((w) => !(w in RULES))).toEqual([]);
    expect(Object.keys(RULES).filter((w) => !wordings.has(w))).toEqual([]);
    const routes = new Set(checked.map((r) => r.route));
    expect([...routes].filter((r) => r.includes('/:') && !CASES[r])).toEqual([]);
    expect(
      [...Object.keys(CASES), ...EACH_THEIR_OWN].filter((route) => !routes.has(route))
    ).toEqual([]);
  });

  it('marks exactly the routes that parked.ts switches off as parked', () => {
    const marked = rows.filter((r) => PARKED.test(r.access)).map((r) => r.route);
    expect(marked.sort()).toEqual([...PARKED_ROUTES.keys()].sort());
  });

  const plan = [
    ...checked.map(({ route, access }) => {
      const shared =
        access === 'own' &&
        (!route.includes('/:') || EACH_THEIR_OWN.has(route)) &&
        // It names Casey's request in the body.
        route !== 'POST /api/v1/settings/erasure/cancel';
      return { route, ...CASES[route], allow: shared ? everyone : RULES[access]! };
    }),
    ...EXTRA_CASES,
  ];

  it('refuses everyone whom the rule does not let in, without naming the record', async () => {
    const failures: string[] = [];
    let refusals = 0;
    for (const { route, at, body, allow } of plan) {
      for (const who of except(...allow)) {
        const res = await send(route, who, at, body);
        refusals += 1;
        if (![403, 404].includes(res.status) || res.text.includes(SECRET)) {
          failures.push(`${route} as ${who} -> ${res.status} ${res.text.slice(0, 160)}`);
        }
      }
    }
    expect(failures).toEqual([]);
    expect(refusals).toBeGreaterThan(500);
  });

  it("lets in everyone whom the rule names, and never shows them Casey's records as their own", async () => {
    const failures: string[] = [];
    const order = (route: string) =>
      route.startsWith('GET')
        ? 0
        : ENDS_SESSION.has(route)
          ? 4
          : route === 'DELETE /api/v1/resumes/:id' // It takes its exports with it.
            ? 3
            : route.startsWith('DELETE') || /revoke$/.test(route)
              ? 2
              : 1;
    for (const { route, at, body, allow } of [...plan].sort(
      (a, b) => order(a.route) - order(b.route)
    )) {
      let served = false;
      for (const who of allow) {
        const res = await send(route, who, at, body);
        const mine = who === 'casey';
        const ownPart = EACH_THEIR_OWN.has(route) || !route.includes('/:');
        const own = /^own/.test(rows.find((r) => r.route === route)!.access);
        // 404: this person has no such record of their own, or the first caller removed it.
        const nothingThere = res.status === 404 && (served || (ownPart && !mine));
        // 503: payments are switched off here, which is said after the sign-in check.
        const off = res.status === 503 && res.text.includes('"billingMode":"disabled"');
        if (
          (!nothingThere && [400, 401, 403, 404].includes(res.status)) ||
          (res.status >= 500 && !off)
        ) {
          failures.push(`${route} as ${who} -> ${res.status} ${res.text.slice(0, 200)}`);
        }
        // The boss is the other half of Casey's conversation.
        const shared =
          who === 'boss' && ['GET /api/v1/threads', 'POST /api/v1/settings/export'].includes(route);
        if (own && ownPart && !mine && !shared && res.text.includes(SECRET)) {
          failures.push(`${route} shows ${who} a record of Casey`);
        }
        served ||= res.status < 300;
        if (ENDS_SESSION.has(route)) {
          if (route.endsWith('/password')) passwords[who] = 'Password123!Secure2';
          await signIn(who);
        }
      }
    }
    expect(failures).toEqual([]);
  });
});
