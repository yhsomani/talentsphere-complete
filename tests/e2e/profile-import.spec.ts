/**
 * Import v1 (plan TS-08, ADR-033): a person reads a JSON Resume file, reviews
 * the entries (a duplicate and an entry that needs a date are left unticked),
 * fixes the date, confirms, sees the roles on Work history marked as
 * imported and unverified, and then undoes the import.
 */
import { test, expect } from '@playwright/test';
import { registerAccount, useSession } from './fixtures.js';

test.use({ viewport: { width: 390, height: 844 } });

const resume = {
  basics: { name: 'Imported Person' },
  work: [
    { name: 'Northwind', position: 'Data Engineer', startDate: '2021-03' },
    { name: 'NORTHWIND', position: 'data engineer', startDate: '2021-03-15' },
    { name: 'Tailspin', position: 'Analyst' },
  ],
  skills: [{ name: 'TypeScript' }],
  references: [{ name: 'Someone Else', reference: 'Private words' }],
};

test('imports a JSON Resume after review, shows the source, and undoes it', async ({
  page,
  request,
}) => {
  const account = await registerAccount(request, 'profile-import');
  await useSession(page, account);
  await page.goto('/import');

  await page.getByTestId('import-file').setInputFiles({
    name: 'resume.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(resume)),
  });
  await page.getByTestId('import-start').click();

  const review = page.getByTestId('import-review');
  await expect(review).toBeVisible();
  await expect(page.getByTestId('import-item')).toHaveCount(4);
  await expect(page.getByTestId('import-item-duplicate')).toHaveCount(1);
  await expect(page.getByTestId('import-item-problem')).toContainText('Start date is missing');
  await expect(page.getByTestId('import-ignored')).toContainText('references (1)');
  await expect(review).not.toContainText('Private words');
  await expect(page.getByTestId('import-confirm')).toHaveText('Add 2 selected');

  await page.getByLabel('Start month').fill('2019-06');
  await expect(page.getByTestId('import-confirm')).toHaveText('Add 3 selected');
  await page.getByTestId('import-confirm').click();
  await expect(page.getByTestId('import-done')).toContainText('Added 3 entries');

  await page.goto('/evidence');
  await expect(page.getByTestId('work-history-imported')).toHaveCount(2);
  await expect(page.getByTestId('work-history-imported').first()).toContainText(
    'Imported from a JSON Resume file, not yet verified'
  );

  await page.goto('/import');
  await page.getByTestId('import-undo').click();
  await page.getByTestId('confirm-accept').click();
  await expect(page.getByTestId('import-done')).toContainText('Removed 3 entries');
  await page.goto('/evidence');
  await expect(page.getByTestId('work-history-imported')).toHaveCount(0);

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth
  );
  expect(overflow).toBe(false);
});

test('an import without roles does not point at the work history, which would not show it', async ({
  page,
  request,
}) => {
  const account = await registerAccount(request, 'skill-import');
  await useSession(page, account);
  await page.goto('/import');
  await page.getByTestId('import-source').selectOption('csv_skills');
  await page.getByTestId('import-file').setInputFiles({
    name: 'skills.csv',
    mimeType: 'text/csv',
    buffer: Buffer.from('name\nTypeScript\n'),
  });
  await page.getByTestId('import-start').click();
  await page.getByTestId('import-confirm').click();
  const done = page.getByTestId('import-done');
  await expect(done).toContainText('Added 1 entry');
  await expect(done).toContainText('when you apply for a job');
  await expect(done.getByRole('link')).toHaveCount(0);
});

test('a date the file did not make clear is asked for, not dropped', async ({ page, request }) => {
  await useSession(page, await registerAccount(request, 'import-dates'));
  await page.goto('/import');
  await page.getByLabel(/kind of file|file type|format/i).selectOption('csv_education');
  await page.getByTestId('import-file').setInputFiles({
    name: 'education.csv',
    mimeType: 'text/csv',
    buffer: Buffer.from(
      'institution,degree,start_date,end_date\nCity,BSc,Autumn 2016,03/04/2019\nTown,MSc,Sep-19,June 2021\n'
    ),
  });
  await page.getByTestId('import-start').click();
  await expect(page.getByTestId('import-item-problem')).toHaveText(
    'Start date “Autumn 2016” is not clear. End date “03/04/2019” is not clear.'
  );
  // What was read is shown, so it can be checked.
  await expect(page.getByTestId('import-item').nth(1)).toContainText(/Sep.* 2019 to .*Jun.* 2021/);
  await expect(page.getByTestId('import-confirm')).toHaveText('Add 1 selected');
  await page.getByLabel('Start month').fill('2016-09');
  await expect(page.getByTestId('import-confirm')).toHaveText('Add 1 selected');
  await page.getByLabel('End month').fill('2019-04');
  await expect(page.getByTestId('import-confirm')).toHaveText('Add 2 selected');
  await page.getByTestId('import-confirm').click();
  await expect(page.getByTestId('import-done')).toContainText('Added 2 entries');
});

test.describe('a confirm that does not come back as planned', () => {
  test.beforeEach(async ({ page, request }) => {
    await useSession(page, await registerAccount(request, 'import-refused'));
    await page.goto('/import');
    await page.getByTestId('import-source').selectOption('csv_education');
    await page.getByTestId('import-file').setInputFiles({
      name: 'education.csv',
      mimeType: 'text/csv',
      buffer: Buffer.from(
        'institution,degree,start_date,end_date\nCity,BSc,Autumn 2016,June 2015\nTown,MSc,Sep 2019,June 2021\n'
      ),
    });
    await page.getByTestId('import-start').click();
    await page.getByLabel('Start month').fill('2016-09');
  });

  test('a refused entry says why, and what was typed and unticked stays', async ({ page }) => {
    const [refused, unticked] = [0, 1].map((i) => page.getByTestId('import-item').nth(i));
    await unticked.getByTestId('import-item-check').uncheck();
    await page.getByTestId('import-confirm').click();
    await expect(page.getByTestId('import-error')).toBeVisible();
    await expect(refused.getByTestId('import-item-refused')).toContainText(/end date/i);
    await expect(page.getByLabel('Start month')).toHaveValue('2016-09');
    await expect(unticked.getByTestId('import-item-check')).not.toBeChecked();

    await page.getByLabel('Start month').fill('2014-09');
    await expect(refused.getByTestId('import-item-refused')).toHaveCount(0);
    await page.getByTestId('import-confirm').click();
    await expect(page.getByTestId('import-done')).toContainText('Added 1 entry');

    // The file box is empty again, so there is nothing to read twice.
    await page.getByTestId('import-start').click();
    await expect(page.getByTestId('import-error')).toHaveText('Choose a file first.');
  });

  test('a saved import whose answer was lost is shown as saved', async ({ page }) => {
    await page.getByLabel('Start month').fill('2014-09');
    await page.route('**/api/v1/imports/*/commit', async (route) => {
      await route.fetch();
      await route.abort('connectionreset');
    });
    await page.getByTestId('import-confirm').click();
    await expect(page.getByTestId('import-done')).toContainText('Added 2 entries');
    await expect(page.getByTestId('import-error')).toHaveCount(0);
    await expect(page.getByTestId('import-history-row')).toContainText('2 added');
  });
});

test('an import that another tab confirmed first is described as it was saved', async ({
  page,
  request,
}) => {
  await useSession(page, await registerAccount(request, 'import-two-tabs'));
  await page.goto('/import');
  await page.getByTestId('import-file').setInputFiles({
    name: 'resume.json',
    mimeType: 'application/json',
    buffer: Buffer.from(
      JSON.stringify({ work: [resume.work[0]], skills: resume.skills, basics: resume.basics })
    ),
  });
  await page.getByTestId('import-start').click();
  await expect(page.getByTestId('import-confirm')).toHaveText('Add 2 selected');
  // The other tab confirms only the last entry, the skill, a moment earlier.
  await page.route('**/api/v1/imports/*/commit', async (route) => {
    const { accept } = route.request().postDataJSON();
    const first = await route.fetch({ postData: { accept: accept.slice(-1) } });
    expect(first.ok()).toBe(true);
    await route.continue();
  });
  await page.getByTestId('import-confirm').click();
  await expect(page.getByTestId('import-done')).toContainText(
    'already confirmed. It added 1 entry'
  );
  await expect(page.getByRole('link', { name: 'See your work history' })).toHaveCount(0);
});
