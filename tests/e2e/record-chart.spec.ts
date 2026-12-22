/**
 * The career record draws every role, however short and even behind another one:
 * choosing a role lights up its lines (verification finding N-4).
 */
import { test, expect } from '@playwright/test';
import { API_BASE, registerAccount, useSession } from './fixtures.js';

test('every role has lines of its own when it is chosen', async ({ page, request }) => {
  const person = await registerAccount(request, 'record', 'candidate');
  const roles = [
    { title: 'Long role', startDate: '1998-01-01', endDate: '2024-01-01' },
    { title: 'Three weeks', startDate: '2010-03-01', endDate: '2010-03-22' },
    { title: 'Side role', startDate: '2012-01-01', endDate: '2014-01-01' },
  ];
  for (const role of roles) {
    const res = await request.post(`${API_BASE}/candidates/work-history`, {
      headers: { authorization: `Bearer ${person.token}` },
      data: { companyName: `${role.title} Ltd`, isCurrent: false, ...role },
    });
    expect(res.status(), await res.text()).toBe(201);
  }
  await useSession(page, person);
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/evidence');
    for (const { title } of roles) {
      await page
        .getByTestId('record-roles')
        .getByRole('button', { name: new RegExp(title) })
        .click();
      const lit = page.locator('.record__lines [data-on="true"]').filter({ visible: true });
      expect(await lit.count(), `${title} at ${width}`).toBeGreaterThan(0);
    }
  }
});
