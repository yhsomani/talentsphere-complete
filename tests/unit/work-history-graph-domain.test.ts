import { describe, it, expect } from 'vitest';
import {
  validateWorkHistoryDates,
  calculateTenureMonths,
  verifyCorporateEmailDomain,
  extractDomain,
  calculateVerificationScoreAndBadge,
  mailboxKey,
  createWorkHistory,
  verifyCorporateEmail,
  requestEmploymentReference,
  submitEmploymentReference,
  buildWorkHistoryGraph,
  assertEmailCodeIssuable,
  assertReferenceRequestAllowed,
  EMAIL_CODE_REISSUE_COOLDOWN_MS,
  EMAIL_CODE_MAX_ISSUES_PER_HOUR,
  EMAIL_CODE_MAX_ISSUES_PER_ADDRESS_PER_DAY,
  REFERENCE_REQUESTS_MAX_PER_HOUR,
  DomainError,
  type VerifiedWorkHistory,
  type EmploymentReference,
} from '../../packages/domain/src/index.js';

describe('Verified Work History Network & References Domain (F-162, F-94, F-84)', () => {
  const fixedNow = '2026-09-25T12:00:00.000Z';

  describe('Date Validation & Anti-Resume Fraud (F-94)', () => {
    it('accepts valid historical start and end dates', () => {
      expect(() =>
        validateWorkHistoryDates('2021-01-01', '2023-05-15', false, fixedNow)
      ).not.toThrow();
    });

    it('accepts current employment with no end date', () => {
      expect(() => validateWorkHistoryDates('2024-01-01', undefined, true, fixedNow)).not.toThrow();
    });

    // 02:00 on 24 December in Mumbai is still 23 December in UTC.
    it("accepts today's date everywhere on earth, and nothing later", () => {
      const nowIso = '2026-12-23T20:30:00.000Z';
      expect(() => validateWorkHistoryDates('2026-12-24', undefined, true, nowIso)).not.toThrow();
      expect(() =>
        validateWorkHistoryDates('2020-01-01', '2026-12-24', false, nowIso)
      ).not.toThrow();
      expect(() => validateWorkHistoryDates('2026-12-25', undefined, true, nowIso)).toThrow(
        'Start date cannot be in the future.'
      );
      // No place is a day ahead before 10:00 UTC.
      expect(() =>
        validateWorkHistoryDates('2026-12-24', undefined, true, '2026-12-23T09:00:00.000Z')
      ).toThrow('Start date cannot be in the future.');
    });

    it('throws validation error if start date is in the future', () => {
      expect(() => validateWorkHistoryDates('2027-01-01', undefined, true, fixedNow)).toThrow(
        DomainError
      );

      expect(() => validateWorkHistoryDates('2027-01-01', undefined, true, fixedNow)).toThrow(
        expect.objectContaining({
          code: 'VALIDATION_FAILED',
          message: expect.stringContaining('Start date cannot be in the future'),
        })
      );
    });

    it('throws validation error if end date precedes start date', () => {
      expect(() => validateWorkHistoryDates('2023-01-01', '2022-01-01', false, fixedNow)).toThrow(
        expect.objectContaining({
          code: 'VALIDATION_FAILED',
          message: expect.stringContaining('End date cannot precede start date'),
        })
      );
    });

    it('throws validation error if current employment has an end date', () => {
      expect(() => validateWorkHistoryDates('2023-01-01', '2024-01-01', true, fixedNow)).toThrow(
        expect.objectContaining({
          code: 'VALIDATION_FAILED',
          message: expect.stringContaining('Current employment cannot have an end date'),
        })
      );
    });

    it('throws validation error if date formats are invalid', () => {
      expect(() => validateWorkHistoryDates('2023/01/01', undefined, true, fixedNow)).toThrow(
        DomainError
      );
    });
  });

  describe('Tenure Calculation', () => {
    it('calculates tenure accurately for finished employment', () => {
      const months = calculateTenureMonths('2021-01-01', '2023-01-01', false, fixedNow);
      expect(months).toBe(24);
    });

    it('calculates tenure accurately for ongoing current role', () => {
      const months = calculateTenureMonths('2025-09-01', undefined, true, fixedNow);
      // from 2025-09 to 2026-09 is 12 months
      expect(months).toBe(12);
    });

    it('returns at least 1 month for short or same-month tenure', () => {
      const months = calculateTenureMonths('2026-09-01', '2026-09-10', false, fixedNow);
      expect(months).toBe(1);
    });
  });

  describe('Corporate Email Attestation & Anti-Fraud (F-94)', () => {
    it('extracts root domain from web URL correctly', () => {
      expect(extractDomain('https://www.stripe.com/careers')).toBe('stripe.com');
      expect(extractDomain('http://meta.com:8080')).toBe('meta.com');
      expect(extractDomain('apple.com')).toBe('apple.com');
    });

    it('verifies exact and subdomain corporate email matches', () => {
      expect(verifyCorporateEmailDomain('alice@stripe.com', 'https://stripe.com')).toBe(true);
      expect(verifyCorporateEmailDomain('bob@eng.stripe.com', 'stripe.com')).toBe(true);
      expect(verifyCorporateEmailDomain('charlie@other.com', 'stripe.com')).toBe(false);
      expect(verifyCorporateEmailDomain('anyone@anything.com', 'https://com')).toBe(false);
    });

    it('rejects disposable email addresses with validation error', () => {
      try {
        verifyCorporateEmailDomain('fraud@mailinator.com', 'stripe.com');
        expect.unreachable();
      } catch (err: any) {
        expect(err.code).toBe('VALIDATION_FAILED');
        expect(err.message).toContain('Disposable email');
      }
    });

    it('rejects consumer webmail addresses for corporate verification', () => {
      try {
        verifyCorporateEmailDomain('john.doe@gmail.com', 'google.com');
        expect.unreachable();
      } catch (err: any) {
        expect(err.code).toBe('VALIDATION_FAILED');
        expect(err.message).toContain('Generic webmail');
      }
    });
  });

  describe('Work History Creation & Corporate Email Verification', () => {
    it('creates unverified work history record', () => {
      const wh = createWorkHistory({
        candidateId: 'cand_123',
        companyName: 'Acme Corp',
        title: 'Senior Engineer',
        startDate: '2022-01-01',
        endDate: '2024-01-01',
        isCurrent: false,
        skills: ['TypeScript', 'Node.js'],
        nowIso: fixedNow,
      });

      expect(wh.candidateId).toBe('cand_123');
      expect(wh.companyName).toBe('Acme Corp');
      expect(wh.verificationStatus).toBe('unverified');
      expect(wh.verificationScore).toBe(0);
      expect(wh.badgeTier).toBe('none');
      expect(wh.skills).toEqual(['TypeScript', 'Node.js']);
    });

    it('verifies corporate email and promotes verification status', () => {
      const wh = createWorkHistory({
        candidateId: 'cand_123',
        companyName: 'Acme Corp',
        title: 'Senior Engineer',
        startDate: '2022-01-01',
        isCurrent: true,
        skills: ['TypeScript', 'Fastify'],
        nowIso: fixedNow,
      });

      const verified = verifyCorporateEmail({
        workHistory: wh,
        corporateEmail: 'eng@acme.com',
        companyDomain: 'acme.com',
        nowIso: fixedNow,
      });

      expect(verified.corporateEmail).toBe('eng@acme.com');
      expect(verified.emailVerifiedAt).toBe(fixedNow);
      expect(verified.verificationStatus).toBe('verified');
      // Only independent proof counts; two self-declared skills add nothing.
      expect(verified.verificationScore).toBe(40);
      expect(verified.badgeTier).toBe('bronze');
    });

    it('throws error when corporate email does not match provided domain', () => {
      const wh = createWorkHistory({
        candidateId: 'cand_123',
        companyName: 'Acme Corp',
        title: 'Senior Engineer',
        startDate: '2022-01-01',
        isCurrent: true,
        nowIso: fixedNow,
      });

      expect(() =>
        verifyCorporateEmail({
          workHistory: wh,
          corporateEmail: 'hacker@different.com',
          companyDomain: 'acme.com',
          nowIso: fixedNow,
        })
      ).toThrow(DomainError);
    });
  });

  describe('Referee System & Anti-Self Checks (F-94)', () => {
    it('creates employment reference request with token', () => {
      const ref = requestEmploymentReference({
        workHistoryId: 'wh_1',
        candidateId: 'cand_1',
        candidateUserId: 'user_cand',
        candidateEmail: 'candidate@example.com',
        refereeUserId: 'user_referee',
        refereeName: 'Jane Manager',
        refereeEmail: 'manager@example.com',
        relationship: 'manager',
        nowIso: fixedNow,
      });

      expect(ref.status).toBe('requested');
      expect(ref.relationship).toBe('manager');
      expect(ref.token).toBeDefined();
      expect(ref.refereeEmail).toBe('manager@example.com');
    });

    it('rejects self-referee attempt where candidate user ID matches referee user ID', () => {
      try {
        requestEmploymentReference({
          workHistoryId: 'wh_1',
          candidateId: 'cand_1',
          candidateUserId: 'user_same',
          refereeUserId: 'user_same',
          refereeName: 'Self',
          refereeEmail: 'other@example.com',
          relationship: 'manager',
          nowIso: fixedNow,
        });
        expect.unreachable();
      } catch (err: any) {
        expect(err.code).toBe('CONFLICT');
        expect(err.message).toContain('Candidate cannot act as their own referee');
      }
    });

    it('rejects self-referee attempt where candidate email matches referee email', () => {
      try {
        requestEmploymentReference({
          workHistoryId: 'wh_1',
          candidateId: 'cand_1',
          candidateUserId: 'user_cand',
          candidateEmail: 'myself@domain.com',
          refereeName: 'Myself',
          refereeEmail: 'MYSELF@domain.com',
          relationship: 'peer',
          nowIso: fixedNow,
        });
        expect.unreachable();
      } catch (err: any) {
        expect(err.code).toBe('CONFLICT');
        expect(err.message).toContain('Candidate email cannot match referee email');
      }
    });

    it('submits structured reference ratings and endorsements', () => {
      const ref = requestEmploymentReference({
        workHistoryId: 'wh_1',
        candidateId: 'cand_1',
        candidateUserId: 'user_cand',
        candidateEmail: 'candidate@example.com',
        refereeName: 'Jane Manager',
        refereeEmail: 'manager@example.com',
        relationship: 'manager',
        nowIso: fixedNow,
      });

      const submitted = submitEmploymentReference({
        reference: ref,
        token: ref.token,
        confirmDates: true,
        confirmTitle: true,
        ratings: {
          technicalProficiency: 5,
          collaborationRating: 4,
          deliveryReliability: 5,
          leadershipRating: 4,
        },
        endorsedSkills: ['Architecture', 'Kubernetes'],
        summaryNotes: 'Outstanding team player and architect.',
        nowIso: fixedNow,
      });

      expect(submitted.status).toBe('submitted');
      expect(submitted.submittedAt).toBe(fixedNow);
      expect(submitted.confirmDates).toBe(true);
      expect(submitted.ratings?.technicalProficiency).toBe(5);
      expect(submitted.endorsedSkills).toContain('Architecture');
    });

    it('rejects invalid rating values (< 1 or > 5)', () => {
      const ref = requestEmploymentReference({
        workHistoryId: 'wh_1',
        candidateId: 'cand_1',
        candidateUserId: 'user_cand',
        refereeName: 'Jane Manager',
        refereeEmail: 'manager@example.com',
        relationship: 'manager',
        nowIso: fixedNow,
      });

      try {
        submitEmploymentReference({
          reference: ref,
          confirmDates: true,
          confirmTitle: true,
          ratings: {
            technicalProficiency: 6, // invalid
            collaborationRating: 4,
            deliveryReliability: 5,
          },
          nowIso: fixedNow,
        });
        expect.unreachable();
      } catch (err: any) {
        expect(err.code).toBe('VALIDATION_FAILED');
        expect(err.message).toContain(
          'Rating technicalProficiency must be an integer between 1 and 5'
        );
      }
    });

    it('rejects re-submitting already submitted reference', () => {
      const ref = requestEmploymentReference({
        workHistoryId: 'wh_1',
        candidateId: 'cand_1',
        candidateUserId: 'user_cand',
        refereeName: 'Jane Manager',
        refereeEmail: 'manager@example.com',
        relationship: 'manager',
        nowIso: fixedNow,
      });

      const submitted = submitEmploymentReference({
        reference: ref,
        confirmDates: true,
        confirmTitle: true,
        ratings: {
          technicalProficiency: 5,
          collaborationRating: 5,
          deliveryReliability: 5,
        },
        nowIso: fixedNow,
      });

      expect(() =>
        submitEmploymentReference({
          reference: submitted,
          confirmDates: true,
          confirmTitle: true,
          ratings: {
            technicalProficiency: 4,
            collaborationRating: 4,
            deliveryReliability: 4,
          },
          nowIso: fixedNow,
        })
      ).toThrow(DomainError);
    });
  });

  describe('Confidence Scoring & Badge Tiers', () => {
    it('calculates gold badge tier for corporate email + manager reference + skills', () => {
      const wh: VerifiedWorkHistory = {
        id: 'wh_1',
        candidateId: 'cand_1',
        companyName: 'Google',
        title: 'Staff SWE',
        employmentType: 'full_time',
        startDate: '2020-01-01',
        endDate: '2024-01-01',
        isCurrent: false,
        corporateEmail: 'alice@google.com',
        emailVerifiedAt: fixedNow,
        verificationStatus: 'verified',
        verificationScore: 0,
        badgeTier: 'none',
        skills: ['Go', 'Distributed Systems'],
        createdAt: fixedNow,
        updatedAt: fixedNow,
      };

      const managerRef: EmploymentReference = {
        id: 'ref_1',
        workHistoryId: 'wh_1',
        candidateId: 'cand_1',
        refereeName: 'Bob Manager',
        refereeEmail: 'bob@google.com',
        relationship: 'manager',
        status: 'submitted',
        confirmDates: true,
        confirmTitle: true,
        ratings: {
          technicalProficiency: 5,
          collaborationRating: 5,
          deliveryReliability: 5,
        },
        endorsedSkills: ['Go'],
        requestedAt: fixedNow,
        submittedAt: fixedNow,
        createdAt: fixedNow,
        updatedAt: fixedNow,
      };

      const peerRef: EmploymentReference = {
        id: 'ref_2',
        workHistoryId: 'wh_1',
        candidateId: 'cand_1',
        refereeName: 'Carol Peer',
        refereeEmail: 'carol@google.com',
        relationship: 'peer',
        status: 'submitted',
        confirmDates: true,
        confirmTitle: true,
        ratings: {
          technicalProficiency: 5,
          collaborationRating: 4,
          deliveryReliability: 5,
        },
        endorsedSkills: ['Distributed Systems'],
        requestedAt: fixedNow,
        submittedAt: fixedNow,
        createdAt: fixedNow,
        updatedAt: fixedNow,
      };

      // Email (40) + Manager (30) + 2 refs bonus (15) + High ratings bonus (10) + Skills (5) = 100
      const { score, badgeTier, status } = calculateVerificationScoreAndBadge(wh, [
        managerRef,
        peerRef,
      ]);

      expect(score).toBe(100);
      expect(badgeTier).toBe('gold');
      expect(status).toBe('verified');
    });

    it('calculates silver badge for corporate email without references', () => {
      const wh: VerifiedWorkHistory = {
        id: 'wh_1',
        candidateId: 'cand_1',
        companyName: 'Google',
        title: 'SWE',
        employmentType: 'full_time',
        startDate: '2023-01-01',
        isCurrent: true,
        corporateEmail: 'alice@google.com',
        emailVerifiedAt: fixedNow,
        verificationStatus: 'verified',
        verificationScore: 0,
        badgeTier: 'none',
        skills: ['TypeScript'],
        createdAt: fixedNow,
        updatedAt: fixedNow,
      };

      const { score, badgeTier, status } = calculateVerificationScoreAndBadge(wh, []);
      expect(score).toBe(40);
      expect(badgeTier).toBe('bronze'); // 40 is bronze (< 50)
      expect(status).toBe('verified');
    });

    it('never upgrades a verification badge for self-declared skills without endorsements', () => {
      const noEvidence = calculateVerificationScoreAndBadge(
        { skills: ['TypeScript', 'React', 'Node.js'] },
        []
      );
      expect(noEvidence).toEqual({ score: 0, badgeTier: 'none', status: 'unverified' });

      const emailOnly = calculateVerificationScoreAndBadge(
        { emailVerifiedAt: fixedNow, skills: ['TypeScript', 'React'] },
        []
      );
      expect(emailOnly.score).toBe(40);
      expect(emailOnly.badgeTier).toBe('bronze');
    });
  });

  describe('Work History Network & Graph Construction (F-162)', () => {
    it('builds multi-entity graph with candidate, companies, referees, skills, and summary metrics', () => {
      const wh1: VerifiedWorkHistory = {
        id: 'wh_1',
        candidateId: 'cand_1',
        companyName: 'Acme Technologies',
        companyId: 'org_acme',
        title: 'Backend Lead',
        employmentType: 'full_time',
        startDate: '2021-01-01',
        endDate: '2023-01-01',
        isCurrent: false,
        corporateEmail: 'cand@acme.com',
        emailVerifiedAt: fixedNow,
        verificationStatus: 'verified',
        verificationScore: 85,
        badgeTier: 'gold',
        skills: ['Node.js', 'PostgreSQL'],
        createdAt: fixedNow,
        updatedAt: fixedNow,
      };

      const wh2: VerifiedWorkHistory = {
        id: 'wh_2',
        candidateId: 'cand_1',
        companyName: 'Stripe',
        companyId: 'org_stripe',
        title: 'Senior Infrastructure Engineer',
        employmentType: 'full_time',
        startDate: '2023-01-01',
        isCurrent: true,
        verificationStatus: 'unverified',
        verificationScore: 0,
        badgeTier: 'none',
        skills: ['Kubernetes'],
        createdAt: fixedNow,
        updatedAt: fixedNow,
      };

      const ref1: EmploymentReference = {
        id: 'ref_1',
        workHistoryId: 'wh_1',
        candidateId: 'cand_1',
        refereeName: 'Sarah Connor',
        refereeEmail: 'sarah@acme.com',
        relationship: 'manager',
        status: 'submitted',
        confirmDates: true,
        confirmTitle: true,
        ratings: {
          technicalProficiency: 5,
          collaborationRating: 5,
          deliveryReliability: 5,
        },
        endorsedSkills: ['PostgreSQL', 'System Design'],
        requestedAt: fixedNow,
        submittedAt: fixedNow,
        createdAt: fixedNow,
        updatedAt: fixedNow,
      };

      // 1. Build graph including unverified roles
      const graphFull = buildWorkHistoryGraph({
        candidateId: 'cand_1',
        candidateName: 'Alex Mercer',
        workHistories: [wh1, wh2],
        references: [ref1],
        includeUnverified: true,
      });

      expect(graphFull.candidateId).toBe('cand_1');
      expect(graphFull.nodes.some((n) => n.type === 'candidate' && n.label === 'Alex Mercer')).toBe(
        true
      );
      expect(
        graphFull.nodes.some((n) => n.type === 'company' && n.label === 'Acme Technologies')
      ).toBe(true);
      expect(graphFull.nodes.some((n) => n.type === 'company' && n.label === 'Stripe')).toBe(true);
      expect(
        graphFull.nodes.some((n) => n.type === 'reference' && n.label.includes('Sarah Connor'))
      ).toBe(true);
      expect(graphFull.nodes.some((n) => n.type === 'skill' && n.label === 'PostgreSQL')).toBe(
        true
      );

      // Check edges
      expect(graphFull.edges.some((e) => e.type === 'employed_at')).toBe(true);
      expect(graphFull.edges.some((e) => e.type === 'referred_by')).toBe(true);
      expect(graphFull.edges.some((e) => e.type === 'managed_by')).toBe(true);
      expect(graphFull.edges.some((e) => e.type === 'endorsed_skill')).toBe(true);

      // Check summary
      expect(graphFull.summary.totalRoles).toBe(2);
      expect(graphFull.summary.verifiedRoles).toBe(1);
      expect(graphFull.summary.totalReferences).toBe(1);
      expect(graphFull.summary.averageReferenceRating).toBe(5);
      expect(graphFull.summary.aggregateTrustScore).toBe(85);
      expect(graphFull.summary.topVerifiedSkills[0].skill).toBe('PostgreSQL');

      // 2. Build graph excluding unverified roles
      const graphVerifiedOnly = buildWorkHistoryGraph({
        candidateId: 'cand_1',
        candidateName: 'Alex Mercer',
        workHistories: [wh1, wh2],
        references: [ref1],
        includeUnverified: false,
      });

      expect(graphVerifiedOnly.nodes.some((n) => n.label === 'Stripe')).toBe(false);
      expect(graphVerifiedOnly.nodes.some((n) => n.label === 'Acme Technologies')).toBe(true);

      // 3. A referee who did not confirm the role is the candidate's business only:
      // for others the graph is the one without that reference (GAP-374).
      const build = (references: EmploymentReference[], redactReferees: boolean) =>
        buildWorkHistoryGraph({
          candidateId: 'cand_1',
          candidateName: 'Alex Mercer',
          workHistories: [wh1, wh2],
          references,
          includeUnverified: true,
          redactReferees,
        });
      const denied = { ...ref1, id: 'ref_no', confirmTitle: false };
      expect(build([ref1, denied], true)).toEqual(build([ref1], true));
      expect(build([ref1], true).edges.filter((e) => e.type === 'referred_by')).toHaveLength(1);
      expect(build([denied], false).edges.find((e) => e.type === 'referred_by')?.weight).toBe(0.5);
    });

    it('keeps employers and skills apart when their names are not in Latin letters', () => {
      const role = (companyName: string, skill: string) =>
        createWorkHistory({
          candidateId: 'cand_1',
          companyName,
          title: 'Engineer',
          startDate: '2020-01-01',
          endDate: '2021-01-01',
          skills: [skill],
        });
      const graph = buildWorkHistoryGraph({
        candidateId: 'cand_1',
        candidateName: 'Asha Rao',
        workHistories: [role('टाटा', '数据'), role('काका', '分析')],
        references: [],
        includeUnverified: true,
      });
      const labels = (type: string) =>
        graph.nodes.filter((n) => n.type === type).map((n) => n.label);
      expect(labels('company')).toEqual(['टाटा', 'काका']);
      expect(labels('skill')).toEqual(['数据', '分析']);
    });
  });

  describe('One mailbox cannot supply every reference (C-17)', () => {
    const request = (overrides: Record<string, unknown> = {}) =>
      requestEmploymentReference({
        workHistoryId: 'wh_1',
        candidateId: 'cand_1',
        candidateUserId: 'user_cand',
        candidateEmail: 'candidate@example.com',
        refereeName: 'Bob Manager',
        refereeEmail: 'bob@google.com',
        relationship: 'manager',
        nowIso: fixedNow,
        ...overrides,
      });

    it("refuses the role's own work email as its referee, case-insensitively", () => {
      expect(() =>
        request({ refereeEmail: 'Alice@Google.com', roleCorporateEmail: 'alice@google.com' })
      ).toThrow(/work email on this role/);
    });

    it('refuses asking the same address twice for one role, unless it declined', () => {
      expect(() =>
        request({ existingReferences: [{ refereeEmail: 'BOB@google.com', status: 'requested' }] })
      ).toThrow(/already asked/);
      expect(() =>
        request({ existingReferences: [{ refereeEmail: 'bob@google.com', status: 'submitted' }] })
      ).toThrow(/already asked/);
      expect(
        request({ existingReferences: [{ refereeEmail: 'bob@google.com', status: 'declined' }] })
          .status
      ).toBe('requested');
      expect(
        request({ existingReferences: [{ refereeEmail: 'carol@google.com', status: 'requested' }] })
          .status
      ).toBe('requested');
    });

    it('lets an unanswered request be re-asked once its link has expired (K-02)', () => {
      const daysBefore = (days: number) =>
        new Date(Date.parse(fixedNow) - days * 24 * 60 * 60 * 1000).toISOString();
      const existing = (status: string, requestedAt: string) => ({
        existingReferences: [{ refereeEmail: 'bob@google.com', status, requestedAt }],
      });
      expect(request(existing('requested', daysBefore(31))).status).toBe('requested');
      expect(() => request(existing('requested', daysBefore(29)))).toThrow(/already asked/);
      expect(() => request(existing('submitted', daysBefore(400)))).toThrow(/already asked/);
      expect(() => request(existing('flagged', daysBefore(400)))).toThrow(/already asked/);
    });

    it('does not give the two-reference bonus for one mailbox answering twice', () => {
      const wh: VerifiedWorkHistory = {
        id: 'wh_1',
        candidateId: 'cand_1',
        companyName: 'Google',
        title: 'Staff SWE',
        employmentType: 'full_time',
        startDate: '2020-01-01',
        endDate: '2024-01-01',
        isCurrent: false,
        corporateEmail: 'alice@google.com',
        emailVerifiedAt: fixedNow,
        verificationStatus: 'verified',
        verificationScore: 0,
        badgeTier: 'none',
        skills: ['Go', 'Distributed Systems'],
        createdAt: fixedNow,
        updatedAt: fixedNow,
      };
      const ref = (id: string, refereeEmail: string): EmploymentReference => ({
        id,
        workHistoryId: 'wh_1',
        candidateId: 'cand_1',
        refereeName: 'Bob Manager',
        refereeEmail,
        relationship: 'manager',
        status: 'submitted',
        confirmDates: true,
        confirmTitle: true,
        ratings: { technicalProficiency: 5, collaborationRating: 5, deliveryReliability: 5 },
        endorsedSkills: ['Go', 'Distributed Systems'],
        requestedAt: fixedNow,
        submittedAt: fixedNow,
        createdAt: fixedNow,
        updatedAt: fixedNow,
      });
      // Email (40) + Manager (30) + ratings (10) + skills (5); no +15 for one person.
      const same = calculateVerificationScoreAndBadge(wh, [
        ref('ref_1', 'bob@google.com'),
        ref('ref_2', 'BOB@google.com'),
      ]);
      expect(same.score).toBe(85);
      const distinct = calculateVerificationScoreAndBadge(wh, [
        ref('ref_1', 'bob@google.com'),
        ref('ref_2', 'carol@google.com'),
      ]);
      expect(distinct.score).toBe(100);
    });
  });
});

describe("A referee is never one of the candidate's own mailboxes (K-01)", () => {
  const fixedNow = '2026-09-25T12:00:00.000Z';
  const wh: VerifiedWorkHistory = {
    id: 'wh_1',
    candidateId: 'cand_1',
    companyName: 'X',
    title: 'Engineer',
    employmentType: 'full_time',
    startDate: '2020-01-01',
    endDate: '2024-01-01',
    isCurrent: false,
    corporateEmail: 'a@x.io',
    emailVerifiedAt: fixedNow,
    verificationStatus: 'verified',
    verificationScore: 0,
    badgeTier: 'none',
    skills: [],
    createdAt: fixedNow,
    updatedAt: fixedNow,
  };
  const ref = (
    id: string,
    refereeEmail: string,
    extra: Partial<EmploymentReference> = {}
  ): EmploymentReference => ({
    id,
    workHistoryId: 'wh_1',
    candidateId: 'cand_1',
    refereeName: 'Ref',
    refereeEmail,
    relationship: 'manager',
    status: 'submitted',
    confirmDates: true,
    confirmTitle: true,
    ratings: { technicalProficiency: 5, collaborationRating: 5, deliveryReliability: 5 },
    endorsedSkills: [],
    requestedAt: fixedNow,
    submittedAt: fixedNow,
    createdAt: fixedNow,
    updatedAt: fixedNow,
    ...extra,
  });

  it('normalises an address to its mailbox for comparison', () => {
    expect(mailboxKey(' Me+Ref@X.io ')).toBe('me@x.io');
    expect(mailboxKey('me@x.io')).toBe('me@x.io');
  });

  it("scores nothing for a reference from the role's own mailbox behind a +tag", () => {
    const result = calculateVerificationScoreAndBadge(wh, [ref('r1', 'A+ref@x.io')]);
    expect(result.score).toBe(40);
    expect(result.badgeTier).toBe('bronze');
  });

  it("scores nothing for a reference from another of the candidate's mailboxes", () => {
    const result = calculateVerificationScoreAndBadge(wh, [ref('r1', 'b@y.io')], {
      candidateMailboxes: ['B@y.io'],
    });
    expect(result.score).toBe(40);
  });

  it('counts one mailbox behind two +tags, or one account, as one referee', () => {
    // Email (40) + manager (30) + ratings (10); no +15.
    expect(
      calculateVerificationScoreAndBadge(wh, [ref('r1', 'me+a@z.io'), ref('r2', 'me+b@z.io')]).score
    ).toBe(80);
    expect(
      calculateVerificationScoreAndBadge(wh, [
        ref('r1', 'one@z.io', { refereeId: 'u1' }),
        ref('r2', 'two@z.io', { refereeId: 'u1' }),
      ]).score
    ).toBe(80);
    expect(
      calculateVerificationScoreAndBadge(wh, [
        ref('r1', 'one@z.io', { refereeId: 'u1' }),
        ref('r2', 'two@z.io'),
      ]).score
    ).toBe(95);
  });

  it('refuses a work email that is a live referee on one of the roles', () => {
    const unverified = { ...wh, corporateEmail: undefined, emailVerifiedAt: undefined };
    const verify = (status: 'requested' | 'submitted', requestedAt: string) =>
      verifyCorporateEmail({
        workHistory: unverified,
        corporateEmail: 'me@x.io',
        companyDomain: 'x.io',
        otherReferees: [{ refereeEmail: 'me+ref@x.io', status, requestedAt }],
        nowIso: fixedNow,
      });
    expect(() => verify('requested', fixedNow)).toThrow(/is a referee on one of your roles/);
    expect(() => verify('submitted', '2025-01-01T00:00:00.000Z')).toThrow(DomainError);
    // An unanswered request whose link expired no longer stands (K-02).
    expect(verify('requested', '2026-08-01T00:00:00.000Z').emailVerifiedAt).toBe(fixedNow);
  });

  it("refuses another of the candidate's mailboxes as a referee", () => {
    const ask = (refereeEmail: string) =>
      requestEmploymentReference({
        workHistoryId: 'wh_1',
        candidateId: 'cand_1',
        candidateUserId: 'user_cand',
        candidateEmail: 'candidate@example.com',
        refereeName: 'Ref',
        refereeEmail,
        relationship: 'manager',
        roleCorporateEmail: 'a@x.io',
        candidateMailboxes: ['b@y.io'],
        nowIso: fixedNow,
      });
    expect(() => ask('B+1@y.io')).toThrow(/belongs to you on another role/);
    expect(() => ask('a+ref@x.io')).toThrow(/work email on this role/);
    expect(() => ask('candidate+x@example.com')).toThrow(/Candidate email cannot match/);
    expect(ask('colleague@x.io').status).toBe('requested');
  });
});

describe('sending budget for work-email codes and reference invitations (C-06)', () => {
  const now = new Date('2026-11-20T12:00:00.000Z');
  const ago = (ms: number) => ({ createdAt: new Date(now.getTime() - ms).toISOString() });
  const base = { issuesByAccountLastHour: 0, issuesToAddressLastDay: 0, now };

  it('refuses a new code inside the 60-second cooldown and allows it after', () => {
    expect(EMAIL_CODE_REISSUE_COOLDOWN_MS).toBe(60_000);
    expect(() => assertEmailCodeIssuable({ ...base, existing: ago(59_000) })).toThrow(
      /less than a minute/
    );
    expect(() => assertEmailCodeIssuable({ ...base, existing: ago(61_000) })).not.toThrow();
    expect(() => assertEmailCodeIssuable(base)).not.toThrow();
  });

  it('caps issues per account per hour and per address per day', () => {
    expect(() =>
      assertEmailCodeIssuable({
        ...base,
        issuesByAccountLastHour: EMAIL_CODE_MAX_ISSUES_PER_HOUR - 1,
      })
    ).not.toThrow();
    expect(() =>
      assertEmailCodeIssuable({ ...base, issuesByAccountLastHour: EMAIL_CODE_MAX_ISSUES_PER_HOUR })
    ).toThrow(/in an hour/);
    expect(() =>
      assertEmailCodeIssuable({
        ...base,
        issuesToAddressLastDay: EMAIL_CODE_MAX_ISSUES_PER_ADDRESS_PER_DAY,
      })
    ).toThrow(/this address today/);
  });

  it('caps reference requests per account per hour', () => {
    expect(() =>
      assertReferenceRequestAllowed({
        requestsByAccountLastHour: REFERENCE_REQUESTS_MAX_PER_HOUR - 1,
      })
    ).not.toThrow();
    let code: string | undefined;
    try {
      assertReferenceRequestAllowed({ requestsByAccountLastHour: REFERENCE_REQUESTS_MAX_PER_HOUR });
    } catch (err) {
      code = (err as { code?: string }).code;
    }
    expect(code).toBe('RATE_LIMIT_EXCEEDED');
  });
});
