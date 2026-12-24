import { test, expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';

const API_BASE = 'http://127.0.0.1:4000/api/v1';

// Edit a resume on the Resumes page (F-13, T-104).
test.describe('E2E: edit a resume (F-13)', () => {
  let token = '';
  let resumeId = '';

  test.beforeEach(async ({ page, request }) => {
    const email = `resume.edit.${Date.now()}.${Math.random().toString(36).slice(2)}@example.com`;
    const password = 'Password123!Secure';
    const registered = await request.post(`${API_BASE}/auth/register`, {
      data: {
        email,
        password,
        dateOfBirth: '1990-05-17',
        fullName: 'Resume Editor',
        role: 'candidate',
      },
    });
    expect(registered.status()).toBe(201);
    token = (await registered.json()).token;
    const created = await request.post(`${API_BASE}/resumes`, {
      headers: { authorization: `Bearer ${token}` },
      data: {
        title: 'First version',
        template: 'minimal',
        headline: 'Old headline',
        summary: 'Old summary.',
        contactEmail: 'old@example.com',
        skills: [{ name: 'TypeScript' }],
      },
    });
    expect(created.status()).toBe(201);
    resumeId = (await created.json()).resume.id;

    await page.goto('/login');
    await page.getByLabel('Email Address').fill(email);
    await page.getByLabel('Password').fill(password);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page).toHaveURL(/\/dashboard/);
    await page.goto('/resumes');
  });

  test('changes are saved, and what the form does not show is kept', async ({ page, request }) => {
    const edit = page.getByRole('button', { name: 'Edit First version' });
    await edit.click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByLabel('Resume title')).toHaveValue('First version');
    await expect(dialog.getByLabel('Template')).toHaveValue('minimal');
    await expect(dialog.getByLabel('Headline (optional)')).toHaveValue('Old headline');
    await expect(dialog.getByLabel('Summary (optional)')).toHaveValue('Old summary.');
    await expect(dialog.getByLabel('Contact email (optional)')).toHaveValue('old@example.com');
    const { violations } = await new AxeBuilder({ page }).include('[role=dialog]').analyze();
    expect(violations.map((v) => v.id)).toEqual([]);

    await dialog.getByLabel('Resume title').fill('Second version');
    await dialog.getByLabel('Template').selectOption('technical');
    await dialog.getByLabel('Headline (optional)').fill('');
    await dialog.getByLabel('Summary (optional)').fill('New summary.');
    await dialog.getByRole('button', { name: 'Save changes' }).click();

    await expect(dialog).toBeHidden();
    await expect(page.getByTestId('resume-saved')).toHaveText('Saved “Second version”.');
    await expect(page.getByRole('button', { name: 'Edit Second version' })).toBeFocused();
    const list = page.getByTestId('resume-list');
    await expect(list).toContainText('Template: Technical');
    await expect(list).not.toContainText('Old headline');

    await page.reload();
    await expect(list).toContainText('Second version');
    const stored = await request.get(`${API_BASE}/resumes/${resumeId}`, {
      headers: { authorization: `Bearer ${token}` },
    });
    expect((await stored.json()).resume).toMatchObject({
      title: 'Second version',
      headline: '',
      summary: 'New summary.',
      contactEmail: 'old@example.com',
      skills: [{ name: 'TypeScript' }],
    });
  });

  test('a problem is named and nothing typed is lost', async ({ page }) => {
    await page.getByRole('button', { name: 'Edit First version' }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByLabel('Resume title').fill('  ');
    await dialog.getByLabel('Contact email (optional)').fill('');
    await dialog.getByRole('button', { name: 'Save changes' }).click();
    await expect(dialog.getByText('Enter a title.')).toBeVisible();
    await expect(
      dialog.getByText('This address can be changed but not removed. Enter an email address.')
    ).toBeVisible();
    await expect(dialog.getByLabel('Resume title')).toBeFocused();

    await dialog.getByLabel('Resume title').fill('Second version');
    await dialog.getByLabel('Contact email (optional)').fill('new@example.com');
    await page.route('**/api/v1/resumes/*', (route) =>
      route.fulfill({ status: 500, contentType: 'application/json', body: '{}' })
    );
    await dialog.getByRole('button', { name: 'Save changes' }).click();
    await expect(dialog.getByTestId('resume-edit-error')).toBeVisible();
    await expect(dialog.getByLabel('Resume title')).toHaveValue('Second version');

    await page.unroute('**/api/v1/resumes/*');
    await dialog.getByRole('button', { name: 'Save changes' }).click();
    await expect(dialog).toBeHidden();
    await expect(page.getByTestId('resume-list')).toContainText('Second version');
  });

  test('an address the server refuses is marked in its field, and two clicks save once', async ({
    page,
  }) => {
    await page.getByRole('button', { name: 'Edit First version' }).click();
    const dialog = page.getByRole('dialog');
    const email = dialog.getByLabel('Contact email (optional)');
    await email.fill('not-an-address');
    await dialog.getByRole('button', { name: 'Save changes' }).click();
    await expect(email).toHaveAttribute('aria-invalid', 'true');
    await expect(email).toBeFocused();

    await email.fill('new@example.com');
    await expect(email).not.toHaveAttribute('aria-invalid', 'true');
    let sent = 0;
    page.on('request', (r) => {
      if (r.method() === 'PATCH') sent += 1;
    });
    await dialog.getByTestId('resume-edit-save').evaluate((button: HTMLElement) => {
      button.click();
      button.click();
    });
    await expect(page.getByTestId('resume-saved')).toBeVisible();
    expect(sent).toBe(1);
  });

  test('a resume is deleted after a confirmation, and stays deleted (GAP-309)', async ({
    page,
  }) => {
    const remove = page.getByRole('button', { name: 'Delete First version' });
    await remove.click();
    const dialog = page.getByRole('dialog', { name: 'Delete this resume?' });
    await expect(dialog).toContainText('Applications you already sent do not change.');
    const { violations } = await new AxeBuilder({ page }).include('[role=dialog]').analyze();
    expect(violations.map((v) => v.id)).toEqual([]);
    await page.getByTestId('confirm-cancel').click();
    await expect(remove).toBeFocused();

    await page.route(`**/api/v1/resumes/${resumeId}`, (route) => route.abort());
    await remove.click();
    await page.getByTestId('confirm-accept').click();
    await expect(page.getByTestId('confirm-error')).toContainText('Could not reach TalentSphere');
    await page.unroute(`**/api/v1/resumes/${resumeId}`);
    await page.getByTestId('confirm-accept').click();
    await expect(dialog).toBeHidden();
    await expect(page.getByTestId('resume-saved')).toHaveText('Deleted “First version”.');
    await expect(page.locator('#main-content')).toBeFocused();
    await expect(remove).toHaveCount(0);
    await page.reload();
    await expect(page.getByRole('button', { name: /^New resume|Create/ }).first()).toBeVisible();
    await expect(remove).toHaveCount(0);
  });
});
