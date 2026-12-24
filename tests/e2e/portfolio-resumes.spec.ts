import { test, expect } from '@playwright/test';

const API_BASE = 'http://127.0.0.1:4000/api/v1';

// Portfolio (F-26) and Resumes (F-13): create through the real forms, then confirm
// the item comes back from the server after a reload.
test.describe('E2E: Portfolio and resumes (F-26, F-13)', () => {
  const email = `e2e.portfolio.${Date.now()}@example.com`;
  const password = 'Password123!Secure';
  const projectTitle = `Portfolio check ${Date.now()}`;
  const resumeTitle = `Resume check ${Date.now()}`;

  test.beforeAll(async ({ request }) => {
    const res = await request.post(`${API_BASE}/auth/register`, {
      data: {
        email,
        password,
        dateOfBirth: '1990-05-17',
        fullName: 'Portfolio E2E Candidate',
        role: 'candidate',
      },
    });
    expect(res.status()).toBe(201);
  });

  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Email Address').fill(email);
    await page.getByLabel('Password').fill(password);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page).toHaveURL(/\/dashboard/);
  });

  test('adds a portfolio project and shows it after reload (F-26)', async ({ page }) => {
    await page.goto('/portfolio');
    await page.getByLabel('Project title').fill(projectTitle);
    await page
      .getByLabel('What you built and what you did')
      .fill('A project added by the end to end test to check the portfolio form.');
    await page.getByLabel('Live link (optional)').fill('https://example.com/demo');
    await page.getByTestId('portfolio-add').click();
    await expect(page.getByTestId('portfolio-created')).toBeVisible();

    await page.reload();
    await expect(page.getByTestId('portfolio-list')).toContainText(projectTitle);
  });

  test('creates a resume and shows it after reload (F-13)', async ({ page }) => {
    await page.goto('/resumes');
    await page.getByLabel('Resume title (optional)').fill(resumeTitle);
    await page.getByLabel('Headline (optional)').fill('Headline from the resume check');
    await page.getByTestId('resume-create').click();
    await expect(page.getByTestId('resume-created')).toBeVisible();
    // Résumés are stored in the database since T-007 (ADR-038). This API runs
    // without PostgreSQL, so it labels every answer in-memory; that résumé
    // routes are durable is checked by tests/e2e/durability-sweep.spec.ts and
    // tests/pg/resumes.test.ts instead.

    await page.reload();
    await expect(page.getByTestId('resume-list')).toContainText(resumeTitle);
  });

  test('uploads a résumé file, keeps it after reload, downloads and deletes it (GAP-054)', async ({
    page,
  }) => {
    await page.goto('/resumes');
    const name = `cv-${Date.now()}.pdf`;
    await page.getByLabel('Upload a resume you already have').setInputFiles({
      name,
      mimeType: 'application/pdf',
      buffer: Buffer.from('%PDF-1.4\n1 0 obj << >> endobj\ntrailer << >>\n%%EOF\n'),
    });
    await page.getByTestId('resume-file-upload').click();
    await expect(page.getByTestId('resume-file-done')).toContainText(name);

    await page.reload();
    const row = page.getByTestId('resume-files').locator('li', { hasText: name });
    await expect(row).toBeVisible();

    const download = page.waitForEvent('download');
    await row.getByRole('button', { name: `Download ${name}` }).click();
    expect((await download).suggestedFilename()).toBe(name);

    await row.getByRole('button', { name: `Delete ${name}` }).click();
    // Deleting asks first; cancelling keeps the file.
    await page.getByTestId('confirm-cancel').click();
    await expect(row).toBeVisible();
    await row.getByRole('button', { name: `Delete ${name}` }).click();
    await page.getByTestId('confirm-accept').click();
    await expect(page.getByTestId('resume-file-done')).toContainText(`Deleted "${name}"`);
    await page.reload();
    await expect(page.getByTestId('resume-files').locator('li', { hasText: name })).toHaveCount(0);
  });

  test('refuses a file that is not a PDF or Word document', async ({ page }) => {
    await page.goto('/resumes');
    await page.getByLabel('Upload a resume you already have').setInputFiles({
      name: 'notes.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from('just text pretending to be a PDF'),
    });
    await page.getByTestId('resume-file-upload').click();
    await expect(page.getByTestId('resume-file-error')).toBeVisible();
    await expect(
      page.getByTestId('resume-files').locator('li', { hasText: 'notes.pdf' })
    ).toHaveCount(0);
  });
});
