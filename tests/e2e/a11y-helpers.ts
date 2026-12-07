import { expect, type Page } from '@playwright/test';

/**
 * WCAG 1.4.3 contrast, computed in the browser (axe's own check runs in accessibility-axe.spec.ts; this one also covers placeholders and translucent text):
 * each visible element with its own text against the first opaque background
 * above it, 4.5:1 or 3:1 for large text. Text over an image or gradient, or
 * inside a translucent ancestor, is skipped rather than passed; so are hidden
 * text and disabled controls, which 1.4.3 exempts. Placeholder text counts, and
 * translucent text is blended over its background. Returns one line per failure.
 */
export async function contrastFailures(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const parse = (c: string) => {
      const m = c.match(/rgba?\(([^)]+)\)/);
      if (!m) return null;
      const [r, g, b, a = 1] = m[1]
        .split(/[\s,/]+/)
        .filter(Boolean)
        .map(Number);
      return { r, g, b, a };
    };
    const lum = ({ r, g, b }: { r: number; g: number; b: number }) => {
      const ch = (v: number) => {
        const s = v / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      };
      return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
    };
    const out: string[] = [];
    for (const el of Array.from(document.body.querySelectorAll<HTMLElement>('*'))) {
      // An empty field shows its placeholder, which has no text node: measure
      // it through ::placeholder.
      const field = el as HTMLInputElement;
      const showsPlaceholder =
        el.matches('input, textarea') && !field.value && Boolean(field.placeholder?.trim());
      const ownText = showsPlaceholder
        ? field.placeholder.trim()
        : Array.from(el.childNodes)
            .filter((n) => n.nodeType === Node.TEXT_NODE)
            .map((n) => n.textContent ?? '')
            .join('')
            .trim();
      if (!ownText) continue;
      const style = getComputedStyle(el);
      const textColor = showsPlaceholder
        ? getComputedStyle(el, '::placeholder').color
        : style.color;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0 || style.visibility === 'hidden') continue;
      // Hidden text and disabled controls are exempt from 1.4.3.
      if (el.closest('.sr-only, [aria-hidden="true"], :disabled, [aria-disabled="true"]')) {
        continue;
      }
      const raw = parse(textColor);
      if (!raw || raw.a === 0) continue;
      let bg: ReturnType<typeof parse> = null;
      let skipped = false;
      for (let node: HTMLElement | null = el; node; node = node.parentElement) {
        const s = getComputedStyle(node);
        if (s.backgroundImage !== 'none' || Number(s.opacity) < 1) {
          skipped = true;
          break;
        }
        const c = parse(s.backgroundColor);
        if (c && c.a === 1) {
          bg = c;
          break;
        }
      }
      if (skipped) continue;
      bg ??= { r: 255, g: 255, b: 255, a: 1 };
      // Translucent text is measured as it renders: blended over its background.
      const mix = (f: number, b: number) => Math.round(f * raw.a + b * (1 - raw.a));
      const fg = { r: mix(raw.r, bg.r), g: mix(raw.g, bg.g), b: mix(raw.b, bg.b), a: 1 };
      const [hi, lo] = [lum(fg), lum(bg)].sort((x, y) => y - x);
      const ratio = (hi + 0.05) / (lo + 0.05);
      const size = parseFloat(style.fontSize);
      const large = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700);
      if (ratio < (large ? 3 : 4.5)) {
        const what = showsPlaceholder ? 'placeholder ' : '';
        out.push(`${what}"${ownText.slice(0, 40)}" ${s(fg)} on ${s(bg)} = ${ratio.toFixed(2)}`);
      }
    }
    function s(c: { r: number; g: number; b: number }) {
      return `rgb(${c.r}, ${c.g}, ${c.b})`;
    }
    return out;
  });
}

/**
 * The per-route checks for pages audited one at a time (detail pages, the
 * recruiter screens): the page stays on its route, is not the 404 page, shows
 * `mustShow` when given, has one h1 and no skipped
 * heading level, names every visible control, meets text contrast and does
 * not scroll sideways at 320px. Returns one line per finding.
 */
export async function routeFindings(
  page: Page,
  path: string,
  mustShow?: string
): Promise<string[]> {
  await page.goto(path);
  // A bounce to /login would still show one h1 and audit the wrong page. A
  // fragment (the reference link's #token) is not part of the pathname.
  const pathname = path.split('#')[0];
  await expect(page).toHaveURL((url) => url.pathname === pathname);
  await expect(page.locator('h1'), `${pathname} must have exactly one h1`).toHaveCount(1);
  await page.waitForLoadState('networkidle');
  // The catch-all route keeps the requested path, so a removed or misspelt
  // route would otherwise audit the 404 page.
  await expect(page.getByTestId('not-found-home'), `${path} rendered the 404 page`).toHaveCount(0);
  // A detail page has its own "not available" state: require the record it was
  // seeded with, so an error screen is never the page audited.
  if (mustShow) {
    await expect(page.getByText(mustShow).first(), `${path} must show "${mustShow}"`).toBeVisible();
  }
  const findings: string[] = [];
  if (!(await page.locator('h1').innerText()).trim()) findings.push('the h1 is empty');

  const levels = await page
    .locator('h1, h2, h3, h4, h5, h6')
    .evaluateAll((nodes) =>
      nodes
        .filter((n) => (n as HTMLElement).offsetParent !== null || n.tagName === 'H1')
        .map((n) => Number(n.tagName.slice(1)))
    );
  if (levels[0] !== 1) findings.push(`outline starts at h${levels[0]}`);
  for (let i = 1; i < levels.length; i++) {
    if (levels[i] - levels[i - 1] > 1) findings.push(`h${levels[i - 1]} jumps to h${levels[i]}`);
  }

  findings.push(
    ...(await page.evaluate(() => {
      const unnamed: string[] = [];
      const controls = document.querySelectorAll<HTMLElement>(
        'a[href], button, input:not([type="hidden"]), select, textarea, [role="button"], [role="link"]'
      );
      controls.forEach((el, i) => {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        const id = el.getAttribute('id');
        // aria-labelledby names a control only through elements that exist
        // and have text.
        const labelledBy = (el.getAttribute('aria-labelledby') ?? '')
          .split(/\s+/)
          .filter(Boolean)
          .map((ref) => document.getElementById(ref)?.textContent?.trim() ?? '')
          .join(' ')
          .trim();
        const named =
          (el.textContent ?? '').trim() ||
          el.getAttribute('aria-label')?.trim() ||
          labelledBy ||
          el.getAttribute('title')?.trim() ||
          (el.matches('input, select, textarea') &&
            ((id && document.querySelector(`label[for="${id}"]`)) || el.closest('label')));
        if (!named) unnamed.push(`control #${i} <${el.tagName.toLowerCase()}> has no name`);
      });
      return unnamed;
    }))
  );

  findings.push(...(await contrastFailures(page)).map((f) => `contrast ${f}`));

  await page.setViewportSize({ width: 320, height: 800 });
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  if (overflow > 1) findings.push(`overflows by ${overflow}px at 320px wide`);
  await page.setViewportSize({ width: 1280, height: 720 });

  return findings.map((f) => `${pathname}: ${f}`);
}
