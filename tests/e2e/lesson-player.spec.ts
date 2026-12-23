import { test, expect } from '@playwright/test';
import { API_BASE, registerAccount, useSession, type TestAccount } from './fixtures.js';
import { ensureCourse } from './content.js';

// Lesson player (F-07): open a course, enroll, read lessons in order, mark them complete,
// see progress that survives a reload, and finish with a verifiable certificate.
test.describe('E2E: Lesson player (F-07)', () => {
  async function signIn(page: import('@playwright/test').Page, account: TestAccount) {
    await page.goto('/login');
    await page.getByLabel('Email Address').fill(account.email);
    await page.getByLabel('Password').fill(account.password);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page).toHaveURL(/\/dashboard/);
  }

  // Found by looking at the screen at phone width (2026-12-14); axe cannot see
  // any of the three: the Enroll button sat in the middle of a sentence, modules
  // and the open lesson shared one bold style with no indent, and `all: unset`
  // on the lesson buttons removed their keyboard focus ring.
  test('the course page reads as a hierarchy and its lessons show keyboard focus', async ({
    page,
    request,
  }) => {
    const courseId: string = (await ensureCourse(request)).id;
    const account = await registerAccount(request, 'lesson.layout', 'candidate', 'Lena Layout');
    await useSession(page, account);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/learning/${courseId}`);

    // The Enroll button starts its own line instead of sitting inside the sentence.
    const notice = page.getByTestId('course-enroll').locator('xpath=ancestor::*[@role][1]');
    const enroll = await page.getByTestId('course-enroll').boundingBox();
    const box = await notice.boundingBox();
    expect(enroll && box, 'the enroll notice and button are laid out').toBeTruthy();
    expect(
      enroll!.x - box!.x,
      'the Enroll button must not sit mid-sentence (it should line up with the notice text)'
    ).toBeLessThanOrEqual(24);

    // Lessons are indented under their module heading (measured where the text
    // starts, since the indent is padding inside the button), and the open one is
    // not styled like a heading.
    const textStart = (selector: string) =>
      page.evaluate((sel) => {
        const el = document.querySelector(sel)!;
        const node = document.createTreeWalker(el, NodeFilter.SHOW_TEXT).nextNode()!;
        const range = document.createRange();
        range.selectNodeContents(node);
        return range.getBoundingClientRect().left;
      }, selector);
    const moduleX = await textStart('nav h2');
    const lessonX = await textStart('[data-testid="lesson-item"]');
    expect(lessonX, 'lessons are indented under the module title').toBeGreaterThan(moduleX + 8);
    const weights = await page.evaluate(() => ({
      module: getComputedStyle(document.querySelector('nav h2')!).fontWeight,
      open: getComputedStyle(document.querySelector('[data-testid="lesson-item"][aria-current]')!)
        .fontWeight,
    }));
    expect(Number(weights.open), 'the open lesson is not as heavy as a module title').toBeLessThan(
      Number(weights.module)
    );

    // Keyboard focus on a lesson is visible.
    await page.getByTestId('lesson-item').nth(1).focus();
    const outline = await page
      .getByTestId('lesson-item')
      .nth(1)
      .evaluate((el) => {
        const style = getComputedStyle(el);
        return { style: style.outlineStyle, width: parseFloat(style.outlineWidth) };
      });
    expect(
      outline.style !== 'none' && outline.width >= 2,
      'a focused lesson needs a visible outline'
    ).toBe(true);
  });

  test('a learner works through a course to a certificate', async ({ page, request }) => {
    const courseId: string = (await ensureCourse(request)).id;
    const detail = await (await request.get(`${API_BASE}/courses/${courseId}`)).json();
    const total: number = detail.course.modules.flatMap(
      (m: { lessons: unknown[] }) => m.lessons
    ).length;
    expect(total, 'the seeded course has several lessons across modules').toBeGreaterThanOrEqual(3);

    const account = await registerAccount(request, 'lesson.player');
    await signIn(page, account);

    // Open the course from the list.
    await page.goto('/learning');
    await page.locator(`[data-testid="learning-open"][href="/learning/${courseId}"]`).click();
    await expect(page).toHaveURL(new RegExp(`/learning/${courseId}$`));
    await expect(page.getByTestId('course-page')).toContainText(detail.course.title);

    // Before enrolling: a free-preview lesson is readable, the rest are gated.
    await expect(page.getByTestId('lesson-body')).toBeVisible();
    await page.getByTestId('lesson-item').nth(1).click();
    await expect(page.getByTestId('lesson-gated')).toBeVisible();

    await page.getByTestId('course-enroll').click();
    await expect(page.getByTestId('course-progress')).toHaveText(
      `0 of ${total} lessons complete (0%)`
    );

    // The last lesson sits in a later module, so it is locked and cannot be completed yet.
    await page.getByTestId('lesson-item').last().click();
    await expect(page.getByTestId('lesson-locked')).toContainText('Finish');
    await expect(page.getByTestId('lesson-complete')).toBeDisabled();

    // Complete the first lesson: progress moves and the page advances to the next lesson.
    await page.getByTestId('lesson-item').first().click();
    const firstTitle = await page.getByTestId('lesson-title').innerText();
    await page.getByTestId('lesson-complete').click();
    // A whole-number percentage: the server sends 33.33 for 1 of 3, and that is not shown raw.
    await expect(page.getByTestId('course-progress')).toHaveText(
      `1 of ${total} lessons complete (${Math.round(100 / total)}%)`
    );
    await expect(page.getByTestId('lesson-title')).not.toHaveText(firstTitle);

    // Progress is stored on the server, not in the page.
    await page.reload();
    await expect(page.getByTestId('course-progress')).toContainText(
      `1 of ${total} lessons complete`
    );
    await expect(page.getByTestId('lesson-item').first()).toContainText('Done');

    // Finish every remaining lesson in order.
    for (let done = 1; done < total; done++) {
      await page.getByTestId('lesson-complete').click();
      await expect(page.getByTestId('course-progress')).toContainText(
        `${done + 1} of ${total} lessons complete`
      );
    }
    await expect(page.getByTestId('course-progress')).toContainText('(100%)');
    await expect(page.getByTestId('course-complete')).toContainText('Certificate');

    // The certificate link opens the public verification page.
    await page.getByTestId('course-certificate-link').click();
    await expect(page).toHaveURL(/\/verify\/[0-9a-f]{64}$/);
    await expect(page.getByTestId('verify-status')).toContainText('Valid');
  });

  test('a course that does not exist is a final answer with no retry button', async ({
    page,
    request,
  }) => {
    const account = await registerAccount(request, 'lesson.missing');
    await signIn(page, account);
    await page.goto('/learning/c0000000-0000-0000-0000-00000000ffff');
    await expect(page.getByTestId('course-notfound')).toBeVisible();
    await expect(page.getByTestId('load-error-retry')).toHaveCount(0);
  });

  test('completing a lesson out of order is refused by the server with a clear message', async ({
    request,
  }) => {
    const courseId: string = (await ensureCourse(request)).id;
    const detail = await (await request.get(`${API_BASE}/courses/${courseId}`)).json();
    const lessons = detail.course.modules.flatMap((m: { lessons: { id: string }[] }) => m.lessons);
    const account = await registerAccount(request, 'lesson.order');
    const auth = { authorization: `Bearer ${account.token}` };
    await request.post(`${API_BASE}/courses/${courseId}/enroll`, { headers: auth });
    const res = await request.post(
      `${API_BASE}/lessons/${lessons[lessons.length - 1].id}/complete`,
      {
        headers: auth,
      }
    );
    expect(res.status()).toBe(422);
    expect((await res.json()).error.message).toMatch(/sequential|prerequisite|first/i);
  });
});
