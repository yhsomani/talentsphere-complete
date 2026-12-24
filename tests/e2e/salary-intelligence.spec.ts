import { test, expect } from '@playwright/test';

const API_BASE = 'http://127.0.0.1:4000/api/v1';

test.describe('E2E: Salary Intelligence & Compensation Benchmarks (F-86, BR-177..BR-183)', () => {
  let jordanToken: string;
  let jordanUserId: string;
  let alexToken: string;
  let morganToken: string;
  let jordanReportId: string;

  test.beforeAll(async ({ request }) => {
    // 1. Register Jordan
    const res1 = await request.post(`${API_BASE}/auth/register`, {
      data: {
        email: `jordan.salary.${Date.now()}@example.com`,
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'Jordan Architect',
        role: 'candidate',
      },
    });
    expect(res1.status()).toBe(201);
    const data1 = await res1.json();
    jordanToken = data1.token;
    jordanUserId = data1.user.id;

    // 2. Register Alex
    const res2 = await request.post(`${API_BASE}/auth/register`, {
      data: {
        email: `alex.salary.${Date.now()}@example.com`,
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'Alex Architect',
        role: 'candidate',
      },
    });
    expect(res2.status()).toBe(201);
    alexToken = (await res2.json()).token;

    // 3. Register Morgan
    const res3 = await request.post(`${API_BASE}/auth/register`, {
      data: {
        email: `morgan.salary.${Date.now()}@example.com`,
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'Morgan Architect',
        role: 'candidate',
      },
    });
    expect(res3.status()).toBe(201);
    morganToken = (await res3.json()).token;
  });

  test('submits salary reports and protects candidate privacy under k-anonymity (BR-178)', async ({
    request,
  }) => {
    // 1. Jordan submits report 1
    const sub1 = await request.post(`${API_BASE}/salaries/reports`, {
      headers: { authorization: `Bearer ${jordanToken}` },
      data: {
        jobTitle: 'Staff Distributed Systems Architect',
        standardizedRole: 'backend_engineer',
        seniorityLevel: 'principal',
        location: 'San Francisco, CA',
        currency: 'USD',
        baseSalaryMinor: 18000000, // $180,000
        bonusMinor: 2000000,
        equityAnnualMinor: 5000000,
        yearsOfExperience: 9,
        companyName: 'Apex Cloud Systems',
        verificationType: 'self_reported',
      },
    });
    expect(sub1.status()).toBe(201);
    const sub1Data = await sub1.json();
    expect(sub1Data.report.verificationWeight).toBe(0.5);
    jordanReportId = sub1Data.report.id;

    // 2. Alex submits report 2
    const sub2 = await request.post(`${API_BASE}/salaries/reports`, {
      headers: { authorization: `Bearer ${alexToken}` },
      data: {
        jobTitle: 'Principal Backend Engineer',
        standardizedRole: 'backend_engineer',
        seniorityLevel: 'principal',
        location: 'San Francisco, CA',
        currency: 'USD',
        baseSalaryMinor: 20000000, // $200,000
        bonusMinor: 3000000,
        equityAnnualMinor: 7000000,
        yearsOfExperience: 10,
        companyName: 'Apex Cloud Systems',
        verificationType: 'employment_verified',
      },
    });
    expect(sub2.status()).toBe(201);
    const sub2Data = await sub2.json();
    // The claim in the body is ignored: nothing checks employment yet (GAP-343).
    expect(sub2Data.report.verificationWeight).toBe(0.5);

    // 3. Query benchmark with only 2 reports: must enforce k-anonymity privacy (BR-178)
    const benchSparse = await request.get(
      `${API_BASE}/salaries/benchmarks?role=backend_engineer&level=principal`
    );
    expect(benchSparse.status()).toBe(200);
    const sparseData = await benchSparse.json();
    expect(sparseData.status).toBe('insufficient_data');
    expect(sparseData.actualCount).toBe(2);
    expect(sparseData.minRequired).toBe(10);

    // The caller cannot lower the threshold (G-27).
    const benchLowered = await request.get(
      `${API_BASE}/salaries/benchmarks?role=backend_engineer&level=principal&minCohortSize=1`
    );
    const loweredData = await benchLowered.json();
    expect(loweredData.status).toBe('insufficient_data');
    expect(loweredData.minRequired).toBe(10);
  });

  test('aggregates compensation benchmarks once cohort threshold is met (BR-178, BR-180, BR-183)', async ({
    request,
  }) => {
    // 1. Morgan submits report 3
    const sub3 = await request.post(`${API_BASE}/salaries/reports`, {
      headers: { authorization: `Bearer ${morganToken}` },
      data: {
        jobTitle: 'Principal Cloud Architect',
        standardizedRole: 'backend_engineer',
        seniorityLevel: 'principal',
        location: 'San Francisco, CA',
        currency: 'USD',
        baseSalaryMinor: 22000000, // $220,000
        bonusMinor: 4000000,
        equityAnnualMinor: 9000000,
        yearsOfExperience: 11,
        companyName: 'Apex Cloud Systems',
        verificationType: 'self_reported',
      },
    });
    expect(sub3.status()).toBe(201);

    // Three people are not enough to show a company's pay (BR-180, ADR-028).
    const hiddenRes = await request.get(`${API_BASE}/salaries/company/Apex%20Cloud%20Systems`);
    expect(await hiddenRes.json()).toMatchObject({
      status: 'insufficient_reports',
      reportCount: 3,
      minRequired: 10,
    });

    // Seven more reporters at the same company, so the role cohort (BR-178)
    // and the company (BR-180) both reach 10 people.
    for (const [n, base, equity] of [
      [4, 17000000, 4000000],
      [5, 23000000, 10000000],
      [6, 16000000, 3000000],
      [7, 24000000, 11000000],
      [8, 19000000, 6000000],
      [9, 21000000, 8000000],
      [10, 20000000, 7000000],
    ]) {
      const reg = await request.post(`${API_BASE}/auth/register`, {
        data: {
          email: `e2e.salary.${n}.${Date.now()}@example.com`,
          password: 'Password123!Secure',
          dateOfBirth: '1990-05-17',
          fullName: `Salary Reporter ${n}`,
          role: 'candidate',
        },
      });
      expect(reg.status()).toBe(201);
      const sub = await request.post(`${API_BASE}/salaries/reports`, {
        headers: { authorization: `Bearer ${(await reg.json()).token}` },
        data: {
          jobTitle: 'Principal Engineer',
          standardizedRole: 'backend_engineer',
          seniorityLevel: 'principal',
          location: 'San Francisco, CA',
          currency: 'USD',
          baseSalaryMinor: base,
          bonusMinor: 3000000,
          equityAnnualMinor: equity,
          yearsOfExperience: 12,
          companyName: 'Apex Cloud Systems',
          verificationType: 'self_reported',
        },
      });
      expect(sub.status()).toBe(201);
    }

    // 2. Query benchmark: now available!
    const benchRes = await request.get(
      `${API_BASE}/salaries/benchmarks?role=backend_engineer&level=principal`
    );
    expect(benchRes.status()).toBe(200);
    const benchData = await benchRes.json();
    expect(benchData.status).toBe('available');
    expect(benchData.benchmark.sampleCount).toBe(10);
    expect(benchData.benchmark.p50Minor).toBe(20000000); // Median: $200,000
    // No individual salaries in the answer (REV-05).
    expect(benchData.benchmark).not.toHaveProperty('minMinor');
    expect(benchData.benchmark).not.toHaveProperty('maxMinor');
    expect(benchData.benchmark.equityP50Minor).toBe(7000000); // Median equity

    // 3. Query company compensation summary (Apex Cloud Systems, 10 people, BR-180)
    const companyRes = await request.get(`${API_BASE}/salaries/company/Apex%20Cloud%20Systems`);
    expect(companyRes.status()).toBe(200);
    const companyData = await companyRes.json();
    expect(companyData.status).toBe('available');
    expect(companyData.reportCount).toBe(10);
    expect(companyData.medianBaseMinor).toBe(20000000);
  });

  test('withdraws salary submission and updates live aggregates (BR-181)', async ({ request }) => {
    // 1. Jordan withdraws their report
    const delRes = await request.delete(`${API_BASE}/salaries/reports/${jordanReportId}`, {
      headers: { authorization: `Bearer ${jordanToken}` },
    });
    expect(delRes.status()).toBe(200);
    const delData = await delRes.json();
    expect(delData.report.status).toBe('withdrawn');

    // 2. Query benchmark again: the cohort is now 9 people, below k-anonymity!
    const benchRes = await request.get(
      `${API_BASE}/salaries/benchmarks?role=backend_engineer&level=principal`
    );
    expect(benchRes.status()).toBe(200);
    const benchData = await benchRes.json();
    expect(benchData.status).toBe('insufficient_data');
    expect(benchData.actualCount).toBe(9);
  });
});
