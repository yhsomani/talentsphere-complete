import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { colors, spacing, motion, breakpoints } from '../../packages/ui/src/index.js';

describe('PWA Frontend Shell & Design System (E-13, E-14, F-02, F-03)', () => {
  const webDir = path.resolve('apps/web');

  describe('PWA Web App Manifest', () => {
    it('provides a valid manifest.webmanifest with standalone display', () => {
      const manifestPath = path.join(webDir, 'public/manifest.webmanifest');
      expect(fs.existsSync(manifestPath)).toBe(true);

      const manifestContent = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
      expect(manifestContent.name).toBe('TalentSphere Career OS');
      expect(manifestContent.short_name).toBe('TalentSphere');
      expect(manifestContent.display).toBe('standalone');
      expect(manifestContent.start_url).toBe('/');
      expect(manifestContent.theme_color).toBe(colors.surface.page);
      expect(manifestContent.background_color).toBe(colors.surface.page);
    });
  });

  describe('HTML Shell & Meta Tags', () => {
    it('contains accessibility, viewport, and PWA link tags in index.html', () => {
      const htmlPath = path.join(webDir, 'index.html');
      expect(fs.existsSync(htmlPath)).toBe(true);

      const html = fs.readFileSync(htmlPath, 'utf8');
      expect(html).toContain(
        '<meta name="viewport" content="width=device-width, initial-scale=1.0"'
      );
      expect(html).toContain('<link rel="manifest" href="/manifest.webmanifest"');
      expect(html).toContain('<title>TalentSphere — Career Operating System</title>');
    });
  });

  describe('Fallback description', () => {
    // GAP-238 (owner decision, 2026-12-14): the description a crawler or the
    // install prompt sees is the landing page's own. One sentence, four places;
    // this keeps them equal so the shell cannot drift back to vision wording.
    it('is the same sentence in the landing page, the HTML shell, the page-meta hook and the manifest', () => {
      const read = (file: string) => fs.readFileSync(path.join(webDir, file), 'utf8');
      const landing = /usePageMeta\(\s*'[^']*',\s*'([^']+)'/.exec(
        read('src/pages/LandingPage.tsx')
      )?.[1];
      expect(landing, 'the landing page sets a description').toBeTruthy();

      const html = /<meta\s+name="description"\s+content="([^"]+)"/.exec(read('index.html'))?.[1];
      const hook = /const BASE_DESCRIPTION =\s*'([^']+)'/.exec(
        read('src/hooks/usePageMeta.ts')
      )?.[1];
      const manifest = JSON.parse(read('public/manifest.webmanifest')).description;

      expect(html).toBe(landing);
      expect(hook).toBe(landing);
      expect(manifest).toBe(landing);
    });
  });

  describe('Design Tokens & Responsive Breakpoints', () => {
    it('keeps text and control edges readable on every surface they sit on', () => {
      const channel = (v: number) =>
        v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4;
      const luminance = (hex: string) => {
        const [r, g, b] = [1, 3, 5].map((i) => channel(parseInt(hex.slice(i, i + 2), 16)));
        return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
      };
      const contrast = (a: string, b: string) => {
        const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
        return (hi! + 0.05) / (lo! + 0.05);
      };
      const { ink, inverse, line, surface, action, flag, danger } = colors;
      const { overlay: _overlay, ...solid } = surface;
      const surfaces = Object.values(solid);
      const text: Array<[string, string]> = [
        ...[...surfaces, action.tint, flag.tint, danger.tint].flatMap(
          (on): Array<[string, string]> => Object.values(ink).map((c) => [c, on])
        ),
        ...[...surfaces, action.tint].flatMap((on): Array<[string, string]> => [
          [action.text, on],
          [danger.base, on],
        ]),
        [action.on, action.base],
        [action.on, action.hover],
        [inverse.text, danger.base],
        [inverse.text, danger.hover],
        [inverse.text, ink.strong],
        [danger.base, danger.tint],
        [ink.strong, flag.base],
        [ink.strong, flag.tint],
      ];
      // WCAG 2.2 AA: 4.5:1 for text (1.4.3), 3:1 for the edge of a control (1.4.11).
      for (const [fg, bg] of text) {
        expect(contrast(fg, bg), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
      }
      for (const bg of surfaces) {
        expect(contrast(line.control, bg), `edge on ${bg}`).toBeGreaterThanOrEqual(3);
      }
    });

    it('defines spacing and motion scales', () => {
      expect(spacing.none).toBe('0px');
      expect(spacing.xs).toBe('4px');
      expect(spacing.md).toBe('16px');
      expect(spacing['2xl']).toBe('48px');

      expect(motion.duration.fast).toBe('120ms');
      expect(motion.duration.instant).toBe('0ms');
    });

    it('defines standard responsive layout breakpoints', () => {
      expect(breakpoints.sm).toBe('640px');
      expect(breakpoints.md).toBe('768px');
      expect(breakpoints.lg).toBe('1024px');
    });
  });
});
