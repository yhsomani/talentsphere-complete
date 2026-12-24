import { describe, it, expect, beforeAll } from 'vitest';
import { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';

describe('Integration: Salary Intelligence & Compensation Benchmarks (F-86, BR-177..BR-183)', () => {
  let app: FastifyInstance;
  let user1Token: string;
  let user1Id: string;
  let user2Token: string;
  let user2Id: string;
  let user3Token: string;
  let user3Id: string;
  let submittedReportId: string;

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      PORT: '0',
      DATABASE_URL: 'postgresql://postgres:postgres@localhost:54322/postgres',
      SUPABASE_URL: 'http://localhost:54321',
      SUPABASE_ANON_KEY: 'test-anon-key',
      SUPABASE_SERVICE_ROLE_KEY: 'test-service-key',
    });
    await app.ready();

    // 1. Register User 1
    const res1 = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: `sal.user1.${Date.now()}@example.com`,
        password: 'Password123!',
        dateOfBirth: '1990-05-17',
        fullName: 'Dev Alpha',
        role: 'candidate',
      },
    });
    expect(res1.statusCode).toBe(201);
    const body1 = JSON.parse(res1.payload);
    user1Token = body1.token;
    user1Id = body1.user.id;

    // 2. Register User 2
    const res2 = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: `sal.user2.${Date.now()}@example.com`,
        password: 'Password123!',
        dateOfBirth: '1990-05-17',
        fullName: 'Dev Beta',
        role: 'candidate',
      },
    });
    expect(res2.statusCode).toBe(201);
    const body2 = JSON.parse(res2.payload);
    user2Token = body2.token;
    user2Id = body2.user.id;

    // 3. Register User 3
    const res3 = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: `sal.user3.${Date.now()}@example.com`,
        password: 'Password123!',
        dateOfBirth: '1990-05-17',
        fullName: 'Dev Gamma',
        role: 'candidate',
      },
    });
    expect(res3.statusCode).toBe(201);
    const body3 = JSON.parse(res3.payload);
    user3Token = body3.token;
    user3Id = body3.user.id;
  });

  it('rejects unauthenticated salary report submissions', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/salaries/reports',
      payload: {
        jobTitle: 'Backend Engineer',
        standardizedRole: 'backend_engineer',
        seniorityLevel: 'mid',
        location: 'San Francisco, CA',
        baseSalaryMinor: 14000000,
        yearsOfExperience: 4,
      },
    });

    expect(res.statusCode).toBe(401);
  });

  it('validates submission schema and rejects invalid salary numbers', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/salaries/reports',
      headers: { authorization: `Bearer ${user1Token}` },
      payload: {
        jobTitle: 'Engineer',
        standardizedRole: 'backend_engineer',
        seniorityLevel: 'mid',
        location: 'San Francisco, CA',
        baseSalaryMinor: -50000, // Invalid: must be positive
        yearsOfExperience: 3,
      },
    });

    expect(res.statusCode).toBe(400);
    const body = JSON.parse(res.payload);
    expect(body.error.code).toBe('VALIDATION_FAILED');
  });

  it('counts every report as self-reported, whatever the caller claims (BR-177, GAP-343)', async () => {
    // 1. Self reported (weight = 0.5)
    const selfRes = await app.inject({
      method: 'POST',
      url: '/api/v1/salaries/reports',
      headers: { authorization: `Bearer ${user1Token}` },
      payload: {
        jobTitle: 'Senior Cloud Systems Architect',
        standardizedRole: 'backend_engineer',
        seniorityLevel: 'senior',
        location: 'San Francisco, CA',
        baseSalaryMinor: 17500000,
        bonusMinor: 2000000,
        equityAnnualMinor: 4000000,
        yearsOfExperience: 7,
        companyName: 'CloudScale Technologies',
        companySize: 'enterprise',
        industry: 'Cloud Infrastructure',
        verificationType: 'self_reported',
      },
    });

    expect(selfRes.statusCode).toBe(201);
    const selfBody = JSON.parse(selfRes.payload);
    expect(selfBody.report.id).toBeDefined();
    expect(selfBody.report.verificationWeight).toBe(0.5);
    expect(selfBody.report.status).toBe('verified');
    submittedReportId = selfBody.report.id;

    // 2. A claim in the body is not evidence: nothing checks employment yet
    const claimedRes = await app.inject({
      method: 'POST',
      url: '/api/v1/salaries/reports',
      headers: { authorization: `Bearer ${user2Token}` },
      payload: {
        jobTitle: 'Senior Backend Engineer',
        standardizedRole: 'backend_engineer',
        seniorityLevel: 'senior',
        location: 'San Francisco, CA',
        baseSalaryMinor: 18500000,
        bonusMinor: 2500000,
        equityAnnualMinor: 5000000,
        yearsOfExperience: 8,
        companyName: 'CloudScale Technologies',
        verificationType: 'employment_verified',
      },
    });

    expect(claimedRes.statusCode).toBe(201);
    const verifiedBody = JSON.parse(claimedRes.payload);
    expect(verifiedBody.report.verificationType).toBe('self_reported');
    expect(verifiedBody.report.verificationWeight).toBe(0.5);
  });

  it('allows candidate to view their submitted reports', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/api/v1/salaries/reports/my',
      headers: { authorization: `Bearer ${user1Token}` },
    });

    expect(res.statusCode).toBe(200);
    const body = JSON.parse(res.payload);
    expect(body.reports.length).toBeGreaterThanOrEqual(1);
    expect(body.reports.some((r: any) => r.id === submittedReportId)).toBe(true);
  });

  it('enforces k-anonymity privacy protection before minimum cohort is reached (BR-178)', async () => {
    // We currently have 2 backend_engineer:senior reporters. BR-178 requires >= 10 people (ADR-028).
    const res = await app.inject({
      method: 'GET',
      url: '/api/v1/salaries/benchmarks?role=backend_engineer&level=senior',
    });

    expect(res.statusCode).toBe(200);
    const body = JSON.parse(res.payload);
    expect(body.status).toBe('insufficient_data');
    expect(body.minRequired).toBe(10);
    expect(body.actualCount).toBe(2);
    expect(body.message).toContain('BR-178');
  });

  it('never lets the caller lower the cohort threshold (G-27)', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/api/v1/salaries/benchmarks?role=backend_engineer&level=senior&minCohortSize=1',
    });
    const body = JSON.parse(res.payload);
    expect(body.status).toBe('insufficient_data');
    expect(body.minRequired).toBe(10);
    expect(body.benchmark).toBeUndefined();
  });

  it('returns comprehensive percentile distribution once cohort reaches k-anonymity (BR-178, BR-183)', async () => {
    // User 3 submits 3rd report for backend_engineer:senior
    const res3 = await app.inject({
      method: 'POST',
      url: '/api/v1/salaries/reports',
      headers: { authorization: `Bearer ${user3Token}` },
      payload: {
        jobTitle: 'Senior Infrastructure Software Engineer',
        standardizedRole: 'backend_engineer',
        seniorityLevel: 'senior',
        location: 'San Francisco, CA',
        baseSalaryMinor: 19500000,
        bonusMinor: 3000000,
        equityAnnualMinor: 6000000,
        yearsOfExperience: 9,
        companyName: 'CloudScale Technologies',
        verificationType: 'self_reported',
      },
    });
    expect(res3.statusCode).toBe(201);

    // Three people are not enough to show a company's pay (BR-180, ADR-028).
    const threePeople = await app.inject({
      method: 'GET',
      url: '/api/v1/salaries/company/CloudScale Technologies',
    });
    const threeBody = JSON.parse(threePeople.payload);
    expect(threeBody.status).toBe('insufficient_reports');
    expect(threeBody.minRequired).toBe(10);
    expect(threeBody.medianBaseMinor).toBeUndefined();

    // Seven more reporters at the same company, so the role cohort and the
    // company both reach ten people.
    for (const [n, base, bonus, equity] of [
      [4, 16500000, 1500000, 3000000],
      [5, 20500000, 3500000, 7000000],
      [6, 16000000, 1000000, 2000000],
      [7, 21000000, 4000000, 8000000],
      [8, 17000000, 2000000, 4500000],
      [9, 20000000, 3000000, 5500000],
      [10, 18500000, 2500000, 5000000],
    ]) {
      const reg = await app.inject({
        method: 'POST',
        url: '/api/v1/auth/register',
        payload: {
          email: `sal.user${n}.${Date.now()}@example.com`,
          password: 'Password123!',
          dateOfBirth: '1990-05-17',
          fullName: `Dev ${n}`,
          role: 'candidate',
        },
      });
      const token = JSON.parse(reg.payload).token;
      const report = await app.inject({
        method: 'POST',
        url: '/api/v1/salaries/reports',
        headers: { authorization: `Bearer ${token}` },
        payload: {
          jobTitle: 'Senior Backend Engineer',
          standardizedRole: 'backend_engineer',
          seniorityLevel: 'senior',
          location: 'San Francisco, CA',
          baseSalaryMinor: base,
          bonusMinor: bonus,
          equityAnnualMinor: equity,
          yearsOfExperience: 8,
          companyName: 'CloudScale Technologies',
          verificationType: 'self_reported',
        },
      });
      expect(report.statusCode).toBe(201);
    }

    // Now ten different people have reported (BR-178: k >= 10) -> benchmark available!
    const benchmarkRes = await app.inject({
      method: 'GET',
      url: '/api/v1/salaries/benchmarks?role=backend_engineer&level=senior',
    });

    expect(benchmarkRes.statusCode).toBe(200);
    const body = JSON.parse(benchmarkRes.payload);
    expect(body.status).toBe('available');
    expect(body.benchmark.sampleCount).toBe(10);
    expect(body.benchmark.p50Minor).toBe(18500000); // Median of 160k..210k
    // No individual salaries in the answer (REV-05).
    expect(body.benchmark).not.toHaveProperty('minMinor');
    expect(body.benchmark).not.toHaveProperty('maxMinor');
    expect(body.benchmark).not.toHaveProperty('meanMinor');
    expect(body.benchmark.equityP50Minor).toBe(5000000); // Median equity
    expect(body.benchmark.bonusP50Minor).toBe(2500000); // Median bonus
  });

  it('filters the benchmark by location (REV-05)', async () => {
    // All ten reports are in San Francisco: another city has no cohort.
    const elsewhere = JSON.parse(
      (
        await app.inject({
          method: 'GET',
          url: '/api/v1/salaries/benchmarks?role=backend_engineer&level=senior&location=Berlin',
        })
      ).payload
    );
    expect(elsewhere.status).toBe('insufficient_data');
    expect(elsewhere.actualCount).toBe(0);
    const here = JSON.parse(
      (
        await app.inject({
          method: 'GET',
          url: '/api/v1/salaries/benchmarks?role=backend_engineer&level=senior&location=San%20Francisco,%20CA',
        })
      ).payload
    );
    expect(here.status).toBe('available');
    expect(here.benchmark.sampleCount).toBe(10);
  });

  it('enforces company reporting threshold of 10 people (BR-180, ADR-028)', async () => {
    // 1. Company with reports from 10 people (CloudScale Technologies)
    const availableRes = await app.inject({
      method: 'GET',
      url: '/api/v1/salaries/company/CloudScale Technologies',
    });

    expect(availableRes.statusCode).toBe(200);
    const availableBody = JSON.parse(availableRes.payload);
    expect(availableBody.status).toBe('available');
    expect(availableBody.reportCount).toBe(10);
    expect(availableBody.medianBaseMinor).toBe(18500000);

    // 2. Company without reports
    const sparseRes = await app.inject({
      method: 'GET',
      url: '/api/v1/salaries/company/Startup Unicorn',
    });

    expect(sparseRes.statusCode).toBe(200);
    const sparseBody = JSON.parse(sparseRes.payload);
    expect(sparseBody.status).toBe('insufficient_reports');
    expect(sparseBody.minRequired).toBe(10);
  });

  it('enforces withdrawal rights and ownership (BR-181)', async () => {
    // User 2 cannot withdraw User 1's report (403 FORBIDDEN)
    const unauthorizedRes = await app.inject({
      method: 'DELETE',
      url: `/api/v1/salaries/reports/${submittedReportId}`,
      headers: { authorization: `Bearer ${user2Token}` },
    });
    expect(unauthorizedRes.statusCode).toBe(403);

    // User 1 withdraws their own report (200 OK)
    const withdrawRes = await app.inject({
      method: 'DELETE',
      url: `/api/v1/salaries/reports/${submittedReportId}`,
      headers: { authorization: `Bearer ${user1Token}` },
    });
    expect(withdrawRes.statusCode).toBe(200);
    const withdrawBody = JSON.parse(withdrawRes.payload);
    expect(withdrawBody.report.status).toBe('withdrawn');

    // After withdrawal, the cohort drops from 10 people to 9 -> below k-anonymity!
    const benchmarkRes = await app.inject({
      method: 'GET',
      url: '/api/v1/salaries/benchmarks?role=backend_engineer&level=senior',
    });
    const benchBody = JSON.parse(benchmarkRes.payload);
    expect(benchBody.status).toBe('insufficient_data');
    expect(benchBody.actualCount).toBe(9);

    // The company's figures disappear with it.
    const companyRes = await app.inject({
      method: 'GET',
      url: '/api/v1/salaries/company/CloudScale Technologies',
    });
    expect(JSON.parse(companyRes.payload)).toMatchObject({
      status: 'insufficient_reports',
      reportCount: 9,
    });
  });
});
