import { test, expect } from '@playwright/test';

test('unverified privacy contacts are not represented as a staffed DPO or an SLA', async ({
  page,
}) => {
  await page.goto('/privacy');
  await expect(page.getByTestId('legal-draft-notice')).toBeVisible();
  await expect(page.getByTestId('privacy-contact-unconfigured')).toBeVisible();
  await expect(page.getByText('Response SLA: Within 48 business hours')).toHaveCount(0);
  await expect(page.locator('a[href="mailto:privacy@talentsphere.dev"]')).toHaveCount(0);
  await expect(page.locator('a[href="mailto:security@talentsphere.dev"]')).toHaveCount(0);
});

// The policy may only describe what the product does (conflict C-26): none of
// these capabilities exist, and the last two exist but were denied.
test('the privacy policy does not promise protections the product lacks', async ({ page }) => {
  await page.goto('/privacy');
  const policy = page.locator('main');
  await expect(policy.locator('h1')).toHaveText('TalentSphere Privacy Policy');
  await expect(policy).not.toContainText(
    /laplace|differential privacy|re-identification|cryptographic|JSON-LD|proctored|strictly anonymized|personal or disposable webmail/i
  );
  await expect(policy).not.toContainText(/data export and a grace period/i);
  await expect(policy).toContainText('at least 10 different people');
  await expect(policy).toContainText('Download my data');
});
