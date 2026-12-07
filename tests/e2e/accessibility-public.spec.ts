/**
 * Accessibility checks on the routes that need a real record or role
 * (GAP-082): a certificate's public verification page and a referee's link,
 * both opened signed out, and the admin console for a real platform admin.
 * The per-route checks are in a11y-helpers.ts; each page must show the
 * record it was seeded with, so a "not found" or "forbidden" state fails.
 */
import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '@playwright/test';
import { createSessionToken } from '../../packages/domain/src/index.js';
import { routeFindings } from './a11y-helpers.js';
import { ensureCourse } from './content.js';
import { API_BASE, outbox, registerAccount, useSession } from './fixtures.js';

test('verification, reference and admin pages pass the per-route checks', async ({
  page,
  request,
}) => {
  const candidate = await registerAccount(request, 'a11y-public');
  const auth = { authorization: `Bearer ${candidate.token}` };

  // A certificate, earned by completing every lesson of a course.
  const courseId = (await ensureCourse(request)).id;
  expect(
    (await request.post(`${API_BASE}/courses/${courseId}/enroll`, { headers: auth })).status()
  ).toBe(201);
  const detail = await (await request.get(`${API_BASE}/courses/${courseId}`)).json();
  let certificate: { certificateNumber: string; verificationProofHash: string } | undefined;
  for (const lesson of detail.course.modules.flatMap(
    (m: { lessons: { id: string }[] }) => m.lessons
  )) {
    const done = await (
      await request.post(`${API_BASE}/lessons/${lesson.id}/complete`, { headers: auth })
    ).json();
    if (done.completed) certificate = done.certificate;
  }
  expect(certificate, 'completing every lesson issues a certificate').toBeDefined();

  // A reference request; the referee's link comes from the dev outbox.
  const role = await request.post(`${API_BASE}/candidates/work-history`, {
    headers: auth,
    data: { companyName: 'Contoso', title: 'Site Reliability Engineer', startDate: '2021-03-01' },
  });
  expect(role.status()).toBe(201);
  const workHistoryId = (await role.json()).workHistory.id as string;
  const refereeEmail = `referee.${Date.now()}@contoso.example`;
  const asked = await request.post(
    `${API_BASE}/candidates/work-history/${workHistoryId}/references/request`,
    {
      headers: auth,
      data: { refereeName: 'Morgan Manager', refereeEmail, relationship: 'manager' },
    }
  );
  expect(asked.status()).toBe(201);
  const [invite] = (await outbox(request, 'reference.requested')).filter(
    (m: { to: string }) => m.to === refereeEmail
  );
  expect(invite, 'the reference request queues an email to the referee').toBeDefined();

  // A real administrator account. Roles come from the account on every
  // request; an ops identity bootstraps the grant, as for the first admin.
  const admin = await registerAccount(request, 'a11y-admin');
  const bootstrap = createSessionToken(
    '00000000-0000-4000-a000-00000000b007',
    'ops.bootstrap@talentsphere.internal',
    ['platform_admin']
  );
  const grant = await request.patch(`${API_BASE}/admin/users/${admin.user.id}/roles`, {
    headers: { authorization: `Bearer ${bootstrap}` },
    data: { roles: ['platform_admin'] },
  });
  expect(grant.status()).toBe(200);

  const findings: string[] = [];
  // Signed out: anyone holding the link opens these two.
  findings.push(
    ...(await routeFindings(
      page,
      `/verify/${certificate!.verificationProofHash}`,
      certificate!.certificateNumber
    )),
    ...(await routeFindings(
      page,
      `/reference/${invite.referenceId}#token=${invite.token}`,
      'listed you'
    ))
  );
  // Axe over the same two signed-out pages (GAP-082).
  for (const url of [
    `/verify/${certificate!.verificationProofHash}`,
    `/reference/${invite.referenceId}#token=${invite.token}`,
  ]) {
    await page.goto(url);
    await page.waitForLoadState('networkidle');
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    findings.push(...violations.map((v) => `${url.split('#')[0]}: axe ${v.id} (${v.impact})`));
  }
  await useSession(page, admin);
  findings.push(
    ...(await routeFindings(page, '/admin', 'Every change here is written to the audit log.'))
  );
  expect(findings).toEqual([]);
});
