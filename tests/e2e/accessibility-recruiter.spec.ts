/**
 * Accessibility checks on the recruiter's own screens (GAP-082). The candidate
 * routes are in accessibility.spec.ts; its beforeEach signs in a candidate on
 * every navigation, so the recruiter pages are audited here with their own
 * session, with the per-route checks in a11y-helpers.ts.
 */
import { test, expect } from '@playwright/test';
import { routeFindings } from './a11y-helpers.js';
import { API_BASE, publishJob, registerAccount, useSession } from './fixtures.js';

test('recruiter screens pass the per-route accessibility checks', async ({ page, request }) => {
  const recruiter = await registerAccount(request, 'a11y-rec', 'recruiter');
  const job = await publishJob(request, { recruiter });
  const candidate = await registerAccount(request, 'a11y-rec-thread');
  // A hiring team may message only a candidate who applied to one of its jobs.
  const applied = await request.post(`${API_BASE}/jobs/${job.jobId}/apply`, {
    headers: { authorization: `Bearer ${candidate.token}` },
    data: { coverLetter: 'I have run production platforms for six years.' },
  });
  expect(applied.status()).toBe(201);
  const thread = await request.post(`${API_BASE}/threads`, {
    headers: { authorization: `Bearer ${recruiter.token}` },
    data: {
      recipientId: candidate.profile.id,
      subject: 'Platform role',
      initialMessage: 'Are you free for a call on Thursday?',
    },
  });
  expect(thread.status()).toBe(201);
  const threadId = (await thread.json()).thread.id as string;
  await useSession(page, recruiter);

  const findings: string[] = [];
  // Detail pages name the record they must show, so an error state fails.
  for (const [path, mustShow] of [
    ['/dashboard'],
    ['/hiring'],
    [`/hiring/jobs/${job.jobId}`, job.title],
    ['/messages'],
    [`/messages/${threadId}`, 'Platform role'],
    ['/notifications'],
    ['/settings'],
  ]) {
    findings.push(...(await routeFindings(page, path!, mustShow)));
  }
  expect(findings).toEqual([]);
});
