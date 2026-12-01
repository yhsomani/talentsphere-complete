/**
 * GAP-001: the production page policy (Content-Security-Policy in
 * deploy/oracle/Caddyfile, the same in deploy/coolify) must not break the
 * app. The test reads the policy from the Caddyfile, puts it on every HTML
 * page the preview server returns, and records any violation the browser
 * reports while the main pages load. In production the API is same-origin
 * (/api behind Caddy); here it runs on its own port, so only that origin is
 * added to connect-src.
 */
import fs from 'node:fs';
import path from 'node:path';
import { test, expect, type Page } from '@playwright/test';
import { API_BASE, registerAccount, useSession } from './fixtures.js';

function caddyPolicy(file: string): string {
  const text = fs.readFileSync(path.resolve(file), 'utf8');
  const match = text.match(/Content-Security-Policy "([^"]+)"/);
  if (!match) throw new Error(`${file} has no Content-Security-Policy`);
  return match[1];
}

const POLICY = caddyPolicy('deploy/oracle/Caddyfile');
const API_ORIGIN = new URL(API_BASE).origin;
const TEST_POLICY = POLICY.replace("connect-src 'self'", `connect-src 'self' ${API_ORIGIN}`);

async function withPolicy(page: Page): Promise<string[]> {
  const violations: string[] = [];
  await page.exposeFunction('__reportCsp', (v: string) => violations.push(v));
  await page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', (e) => {
      (window as unknown as { __reportCsp: (v: string) => void }).__reportCsp(
        `${e.violatedDirective} blocked ${e.blockedURI || 'inline'}`
      );
    });
  });
  await page.route('**/*', async (route) => {
    if (route.request().resourceType() !== 'document') return route.continue();
    const response = await route.fetch();
    await route.fulfill({
      response,
      headers: { ...response.headers(), 'content-security-policy': TEST_POLICY },
    });
  });
  return violations;
}

test('both Caddyfiles send the same page policy, HSTS and Permissions-Policy', () => {
  expect(caddyPolicy('deploy/coolify/Caddyfile')).toBe(POLICY);
  for (const file of ['deploy/oracle/Caddyfile', 'deploy/coolify/Caddyfile']) {
    const text = fs.readFileSync(path.resolve(file), 'utf8');
    expect(text).toMatch(/Strict-Transport-Security "max-age=\d+"/);
    expect(text).toMatch(/Permissions-Policy "/);
  }
  expect(POLICY).toContain("script-src 'self'");
  expect(POLICY).not.toMatch(/script-src[^;]*unsafe/);
  expect(POLICY).toContain("frame-ancestors 'none'");
});

test('the main pages load under the production policy with no violation', async ({
  page,
  request,
}) => {
  const violations = await withPolicy(page);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));

  for (const route of ['/', '/login', '/jobs', '/checkout']) {
    await page.goto(route);
    await page.waitForLoadState('networkidle');
  }
  await useSession(page, await registerAccount(request, 'csp-cand'));
  for (const route of ['/dashboard', '/profile', '/evidence', '/applications', '/settings']) {
    await page.goto(route);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('h1').first()).toBeVisible();
  }

  expect(violations).toEqual([]);
  expect(errors).toEqual([]);
});

test('the policy is in force: an injected inline script does not run', async ({ page }) => {
  const violations = await withPolicy(page);
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await page.addScriptTag({ content: 'window.__inline = 1' }).catch(() => undefined);
  expect(
    await page.evaluate(() => (window as unknown as { __inline?: number }).__inline)
  ).toBeUndefined();
  await expect.poll(() => violations.some((v) => v.startsWith('script-src'))).toBe(true);
});
