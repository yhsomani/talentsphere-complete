import type { Page } from '@playwright/test';

/**
 * WCAG 1.4.3 contrast, computed in the browser (no axe in this repo, GAP-082):
 * each visible element with its own text against the first opaque background
 * above it, 4.5:1 or 3:1 for large text. Text over an image or gradient, or
 * inside a translucent ancestor, is skipped rather than passed; so are hidden
 * text and disabled controls, which 1.4.3 exempts. Returns one line per failure.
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
      const ownText = Array.from(el.childNodes)
        .filter((n) => n.nodeType === Node.TEXT_NODE)
        .map((n) => n.textContent ?? '')
        .join('')
        .trim();
      if (!ownText) continue;
      const style = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0 || style.visibility === 'hidden') continue;
      // Hidden text and disabled controls are exempt from 1.4.3.
      if (el.closest('.sr-only, [aria-hidden="true"], :disabled, [aria-disabled="true"]')) {
        continue;
      }
      const fg = parse(style.color);
      if (!fg || fg.a < 1) continue;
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
      const [hi, lo] = [lum(fg), lum(bg)].sort((x, y) => y - x);
      const ratio = (hi + 0.05) / (lo + 0.05);
      const size = parseFloat(style.fontSize);
      const large = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700);
      if (ratio < (large ? 3 : 4.5)) {
        out.push(`"${ownText.slice(0, 40)}" ${style.color} on ${s(bg)} = ${ratio.toFixed(2)}`);
      }
    }
    function s(c: { r: number; g: number; b: number }) {
      return `rgb(${c.r}, ${c.g}, ${c.b})`;
    }
    return out;
  });
}
