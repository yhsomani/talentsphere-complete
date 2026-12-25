/**
 * Application draft autosave (GAP-053, plan R-32): the note to the hiring team
 * survives a reload, and the draft is gone once the application is sent.
 */
import { test, expect } from '@playwright/test';
import { API_BASE, publishJob, registerAccount, useSession } from './fixtures.js';

test('keeps the cover note across a reload and clears it after applying', async ({
  page,
  request,
}) => {
  const { jobId } = await publishJob(request, {});
  const candidate = await registerAccount(request, 'draft-autosave');
  await useSession(page, candidate);

  await page.goto(`/jobs/${jobId}`);
  const note = page.getByTestId('apply-cover-letter');
  await note.fill('I shipped the billing service you describe.');
  await expect(page.getByTestId('apply-draft-status')).toHaveText('Draft saved.');

  await page.reload();
  await expect(note).toHaveValue('I shipped the billing service you describe.');

  await page.getByTestId(`apply-btn-${jobId}`).click();
  await expect(page.getByTestId('apply-done')).toBeVisible();
  const draft = await request.get(`${API_BASE}/jobs/${jobId}/draft`, {
    headers: { authorization: `Bearer ${candidate.token}` },
  });
  expect(draft.status()).toBe(404);
});

test('saves the last edit when the person leaves the job page at once', async ({
  page,
  request,
}) => {
  const { jobId } = await publishJob(request, {});
  const candidate = await registerAccount(request, 'draft-flush');
  await useSession(page, candidate);

  await page.goto(`/jobs/${jobId}`);
  await page.getByTestId('apply-cover-letter').fill('Typed just before leaving.');
  await page.getByTestId('nav-jobs').first().click();
  await expect(page).toHaveURL(/\/jobs$/);

  await expect
    .poll(async () => {
      const res = await request.get(`${API_BASE}/jobs/${jobId}/draft`, {
        headers: { authorization: `Bearer ${candidate.token}` },
      });
      return res.ok() ? (await res.json()).draft.coverLetter : null;
    })
    .toBe('Typed just before leaving.');
});

test('names evidence that can no longer be sent, and offers it only to remove it', async ({
  page,
  request,
}) => {
  const { jobId } = await publishJob(request, {});
  const candidate = await registerAccount(request, 'draft-revoked');
  const headers = { authorization: `Bearer ${candidate.token}` };
  const add = async (title: string) => {
    const res = await request.post(`${API_BASE}/evidence`, {
      headers,
      data: {
        type: 'project',
        title,
        description: 'My own work here.',
        source: 'github',
        provenance: 'direct',
        recencyDate: '2026-01-01',
      },
    });
    expect(res.status()).toBe(201);
    return (await res.json()).evidence.id as string;
  };
  const revoke = async (id: string) =>
    expect(
      (
        await request.post(`${API_BASE}/evidence/${id}/revoke`, {
          headers,
          data: { reason: 'No longer correct.' },
        })
      ).ok()
    ).toBe(true);
  const kept = await add('Release pipeline');
  const chosen = await add('Billing service');
  const never = await add('Old prototype');
  const draft = await request.put(`${API_BASE}/jobs/${jobId}/draft`, {
    headers,
    data: { coverLetter: 'Hello.', attachedEvidenceIds: [kept, chosen] },
  });
  expect(draft.ok()).toBe(true);
  await revoke(chosen);
  await revoke(never);

  await useSession(page, candidate);
  await page.goto(`/jobs/${jobId}`);
  await expect(page.getByLabel('Release pipeline')).toBeChecked();
  await expect(page.getByLabel('Old prototype')).toHaveCount(0);
  const refused = page.getByLabel('Billing service (revoked: it cannot be sent)');
  await refused.uncheck();
  await expect(refused).toBeFocused();
  await page.getByTestId(`apply-btn-${jobId}`).click();
  await expect(page.getByTestId('apply-done')).toBeVisible();
});

// GAP-267: the save that goes out as the page closes does not wait for the one
// before it. When the older one arrives last, the newer text has to stay.
test('keeps the last edit when an older save arrives after it', async ({ page, request }) => {
  const { jobId } = await publishJob(request, {});
  const candidate = await registerAccount(request, 'draft-order');
  await useSession(page, candidate);
  await page.goto(`/jobs/${jobId}`);
  const headers = { authorization: `Bearer ${candidate.token}` };

  // The first save is held on its way and arrives after the second.
  let held: { body: string; deliver: (status: number) => void } | undefined;
  await page.route(`**/api/v1/jobs/${jobId}/draft`, async (route) => {
    if (route.request().method() !== 'PUT' || held) return route.continue();
    const body = route.request().postData()!;
    await new Promise<number>((deliver) => (held = { body, deliver })).catch(() => 0);
    await route.abort().catch(() => undefined);
  });
  const note = page.getByTestId('apply-cover-letter');
  await note.fill('The older text.');
  await expect.poll(() => held?.body).toContain('The older text.');
  await note.fill('The older text, and the last words.');
  await page.getByTestId('nav-jobs').first().click();
  await expect(page).toHaveURL(/\/jobs$/);
  const stored = async () => {
    const res = await request.get(`${API_BASE}/jobs/${jobId}/draft`, { headers });
    return res.ok() ? (await res.json()).draft.coverLetter : null;
  };
  await expect.poll(stored).toBe('The older text, and the last words.');

  const late = await request.put(`${API_BASE}/jobs/${jobId}/draft`, {
    headers: { ...headers, 'content-type': 'application/json' },
    data: held!.body,
  });
  expect(late.status()).toBe(409);
  held!.deliver(0);
  expect(await stored()).toBe('The older text, and the last words.');
});

test('evidence that went away with an undone import does not block the application', async ({
  page,
  request,
}) => {
  const job = await publishJob(request);
  const candidate = await registerAccount(request, 'draft-undone');
  const call = async (method: string, path: string, data?: unknown) => {
    const res = await request.fetch(`${API_BASE}${path}`, {
      method,
      headers: { authorization: `Bearer ${candidate.token}` },
      data,
    });
    expect(res.ok(), `${method} ${path}`).toBe(true);
    return res.json();
  };
  const made = (
    await call('POST', '/imports', {
      source: 'csv_certifications',
      content: 'name,issuer,issued_date\nCloud Architect,Contoso,2024-01-01\n',
    })
  ).import;
  await call('POST', `/imports/${made.id}/commit`, { accept: [{ itemId: made.items[0].id }] });
  const [item] = (await call('GET', '/evidence/mine')).evidence;
  await call('PUT', `/jobs/${job.jobId}/draft`, {
    coverLetter: 'Please see my certificate.',
    attachedEvidenceIds: [item.id],
  });
  await call('POST', `/imports/${made.id}/undo`);

  await useSession(page, candidate);
  await page.goto(`/jobs/${job.jobId}`);
  await expect(page.getByTestId('apply-cover-letter')).toHaveValue('Please see my certificate.');
  await page.getByTestId(`apply-btn-${job.jobId}`).click();
  await expect(page.getByTestId('apply-success')).toBeVisible();
});

test('evidence that another tab added to the draft is sent', async ({ page, request }) => {
  const job = await publishJob(request);
  const candidate = await registerAccount(request, 'draft-other-tab');
  const headers = { authorization: `Bearer ${candidate.token}` };
  await useSession(page, candidate);
  const drafts = `**/api/v1/jobs/${job.jobId}/draft`;
  await page.route(drafts, (route) => route.fulfill({ status: 503, json: {} }));
  const listed = page.waitForResponse('**/api/v1/evidence/mine');
  await page.goto(`/jobs/${job.jobId}`);
  await listed;
  await expect(page.getByTestId('apply-draft-error')).toBeVisible();

  const made = await request.post(`${API_BASE}/evidence`, {
    headers,
    data: {
      type: 'self_declaration',
      title: 'Added elsewhere',
      description: 'In another tab.',
      source: 'Self',
      provenance: 'Self-declared',
      recencyDate: '2026-01-15',
    },
  });
  expect(made.status()).toBe(201);
  const evidenceId = (await made.json()).evidence.id;
  const saved = await request.put(`${API_BASE}/jobs/${job.jobId}/draft`, {
    headers,
    data: { coverLetter: 'From the other tab.', attachedEvidenceIds: [evidenceId] },
  });
  expect(saved.status()).toBe(200);

  await page.unroute(drafts);
  await page.getByTestId('apply-draft-error').getByRole('button', { name: 'Try again' }).click();
  await expect(page.getByTestId('apply-cover-letter')).toHaveValue('From the other tab.');
  const sent = page.waitForRequest('**/apply');
  await page.getByTestId(`apply-btn-${job.jobId}`).click();
  expect((await sent).postDataJSON().attachedEvidenceIds).toEqual([evidenceId]);
  await expect(page.getByTestId('apply-success')).toBeVisible();
});

test('a skill comparison that failed is not reported for a job that closed since', async ({
  page,
  request,
}) => {
  const job = await publishJob(request);
  await useSession(page, await registerAccount(request, 'match-gone'));
  let status = 503;
  await page.route(`**/api/v1/jobs/${job.jobId}/match`, (route) =>
    route.fulfill({ status, json: {} })
  );
  await page.goto(`/jobs/${job.jobId}`);
  const error = page.getByTestId('job-panels-error');
  await expect(error).toBeVisible();
  status = 404;
  await error.getByRole('button', { name: 'Try again' }).click();
  await expect(error).toHaveCount(0);
});

test('an older read of the evidence that fails late does not report a problem', async ({
  page,
  request,
}) => {
  const job = await publishJob(request);
  const candidate = await registerAccount(request, 'draft-late');
  const headers = { authorization: `Bearer ${candidate.token}` };
  const made = await request.post(`${API_BASE}/evidence`, {
    headers,
    data: {
      type: 'self_declaration',
      title: 'Kept',
      description: 'Still there.',
      source: 'Self',
      provenance: 'Self-declared',
      recencyDate: '2026-01-15',
    },
  });
  expect(made.status()).toBe(201);
  const evidenceId = (await made.json()).evidence.id;
  await request.put(`${API_BASE}/jobs/${job.jobId}/draft`, {
    headers,
    data: { coverLetter: 'With proof.', attachedEvidenceIds: [evidenceId] },
  });
  await useSession(page, candidate);
  let reads = 0;
  let failFirst = () => {};
  const second = new Promise<void>((resolve) => (failFirst = resolve));
  await page.route('**/api/v1/evidence/mine', async (route) => {
    reads += 1;
    if (reads > 1) return route.continue();
    await second;
    await route.fulfill({ status: 503, json: {} });
  });
  await page.goto(`/jobs/${job.jobId}`);
  await expect(page.getByTestId('apply-cover-letter')).toHaveValue('With proof.');
  const failed = page.waitForResponse(
    (r) => r.url().endsWith('/evidence/mine') && r.status() === 503
  );
  failFirst();
  await failed;
  await expect(page.getByRole('checkbox', { name: /Kept/ })).toBeChecked();
  await expect(page.getByTestId('job-panels-error')).toHaveCount(0);
});
