import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  colors,
  motion,
  radius,
  spacing,
  typography,
  zIndex,
} from '../../packages/ui/src/index.js';

// GAP-066: colours in the web app come from packages/ui/src/tokens.ts. A raw
// colour in feature code drifts from the palette the next time it changes.
const webSrc = join(__dirname, '../../apps/web/src');
const tokensCss = join(webSrc, 'styles/tokens.css');
// Hex, and every CSS colour function: rgb(), hsl(), hwb(), lab(), lch(),
// oklab(), oklch(), color() and color-mix().
const COLOUR = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\(/g;

function sourceFiles(dir: string, ext = /\.(ts|tsx)$/): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path, ext);
    return ext.test(name) ? [path] : [];
  });
}

function tokenValues(node: unknown): string[] {
  if (typeof node === 'string') return [node.toLowerCase()];
  return Object.values(node as Record<string, unknown>).flatMap(tokenValues);
}

describe('web source uses colour tokens, not hex literals (GAP-066)', () => {
  it('has no hex or functional colour literal in any .ts or .tsx file', () => {
    const files = sourceFiles(webSrc);
    expect(files.length).toBeGreaterThan(20);
    const found = files.flatMap((file) =>
      readFileSync(file, 'utf8')
        .split('\n')
        .flatMap((line, i) =>
          (line.match(COLOUR) ?? []).map((hit) => `${relative(webSrc, file)}:${i + 1} ${hit}`)
        )
    );
    expect(found).toEqual([]);
  });

  it('uses radius tokens for the 4px, pill and circle radii', () => {
    const RADIUS = /borderRadius: ?('4px'|'999px'|999\b|'50%')/g;
    const found = sourceFiles(webSrc).flatMap((file) =>
      readFileSync(file, 'utf8')
        .split('\n')
        .flatMap((line, i) =>
          (line.match(RADIUS) ?? []).map((m) => `${relative(webSrc, file)}:${i + 1} ${m}`)
        )
    );
    expect(found).toEqual([]);
  });

  it('takes every corner radius from the radius tokens (GAP-066)', () => {
    // TypeScript: borderRadius is a radius.* token, or zero.
    const BORDER_RADIUS = /\bborderRadius:\s+(?!radius\.|0\b|'0)\S/;
    const inCode = sourceFiles(webSrc).flatMap((file) =>
      readFileSync(file, 'utf8')
        .split('\n')
        .flatMap((line, i) =>
          BORDER_RADIUS.test(line) ? [`${relative(webSrc, file)}:${i + 1} ${line.trim()}`] : []
        )
    );
    expect(inCode).toEqual([]);

    // CSS: border-radius is a var(--radius-*), 50% or 0.
    const ALLOWED = /^(var\(--radius-[\w-]+\)|50%|0)$/;
    const inCss = sourceFiles(webSrc, /\.css$/).flatMap((file) =>
      readFileSync(file, 'utf8')
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .split('\n')
        .flatMap((line, i) => {
          const value = /^\s*border-radius:\s*([^;]+?)(?:\s*!important)?;/.exec(line)?.[1];
          if (value === undefined) return [];
          const words = value.split(/\s+(?![^(]*\))/);
          return words.every((word) => ALLOWED.test(word))
            ? []
            : [`${relative(webSrc, file)}:${i + 1} ${line.trim()}`];
        })
    );
    expect(inCss).toEqual([]);
  });

  it('takes every stacking value from the zIndex tokens (GAP-066)', () => {
    // TypeScript: no numeric zIndex literal.
    const literal = /\bzIndex: ?-?\d/;
    const inCode = sourceFiles(webSrc).flatMap((file) =>
      readFileSync(file, 'utf8')
        .split('\n')
        .flatMap((line, i) => (literal.test(line) ? [`${relative(webSrc, file)}:${i + 1}`] : []))
    );
    expect(inCode).toEqual([]);

    // CSS: z-index is a var(--z-*).
    const inCss = sourceFiles(webSrc, /\.css$/).flatMap((file) =>
      readFileSync(file, 'utf8')
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .split('\n')
        .flatMap((line, i) =>
          /^\s*z-index:/.test(line) && !/z-index:\s*var\(--z-[\w-]+\);/.test(line)
            ? [`${relative(webSrc, file)}:${i + 1} ${line.trim()}`]
            : []
        )
    );
    expect(inCss).toEqual([]);
  });

  it('keeps CSS colours in the tokens.css :root block, each equal to a token', () => {
    const root = /^:root \{\n([\s\S]*?)\n\}/m.exec(readFileSync(tokensCss, 'utf8'));
    expect(root).not.toBeNull();
    const normalise = (value: string) => value.toLowerCase().replace(/\s+/g, '');
    const palette = new Set(tokenValues(colors).map(normalise));

    // Inside :root, every custom property that is not a size is a colour, and
    // must be a token value (hex, rgba(), a named colour or oklch() alike).
    const declared = [...root![1].matchAll(/^\s*(--[\w-]+):\s*([^;]+);/gm)];
    expect(declared.length).toBeGreaterThan(5);
    const SIZE = /^-?[\d.]+(px|rem|em|%|vh|vw|ms)?$/;
    const offPalette = declared
      // Easings are checked against the motion tokens below.
      .filter(([, name]) => !name!.startsWith('--ease-'))
      .filter(([, , value]) => !SIZE.test(value!.trim()) && !palette.has(normalise(value!)))
      .map(([, name, value]) => `${name}: ${value}`);
    expect(offPalette).toEqual([]);

    // Outside it, a colour-bearing declaration or a custom property may hold
    // only var(--...), sizes, border styles and CSS keywords: any colour
    // syntax (red, #fff, rgba(), oklch(), color()) fails.
    const PROPERTY = new RegExp(
      '(?:^|[\\s;{])(' +
        [
          'background(?:-color|-image)?',
          'mask(?:-image)?',
          'border-image(?:-source)?',
          'border(?:-(?:top|right|bottom|left|block|inline)(?:-(?:start|end))?)?(?:-color)?',
          'outline(?:-color)?',
          '(?:box|text)-shadow',
          'column-rule(?:-color)?',
          '(?:[\\w-]+-)?color',
          'fill',
          'stroke',
          '--[\\w-]+',
        ].join('|') +
        '):\\s*([^;}]+)',
      'g'
    );
    const ALLOWED = new Set([
      'transparent',
      'currentcolor',
      'inherit',
      'initial',
      'unset',
      'none',
      'solid',
      'dashed',
      'dotted',
      'double',
      'inset',
      '!important',
    ]);
    const cssFiles = sourceFiles(webSrc, /\.css$/);
    expect(cssFiles.length).toBeGreaterThan(1);
    let checked = 0;
    const outside = cssFiles.flatMap((file) => {
      const text = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
      const body = file === tokensCss ? text.replace(root![0], '') : text;
      return [...body.matchAll(PROPERTY)].flatMap(([, property, value]) => {
        checked += 1;
        const rest = value!
          .replace(/var\(--[\w-]+\)/g, ' ')
          .split(/[\s,]+/)
          .filter((word) => word && !SIZE.test(word) && !ALLOWED.has(word.toLowerCase()));
        return rest.length ? [`${relative(webSrc, file)} ${property}: ${value!.trim()}`] : [];
      });
    });
    expect(checked).toBeGreaterThan(30);
    expect(outside).toEqual([]);
  });

  it('mirrors every token in tokens.css with the same value (GAP-066)', () => {
    const css = readFileSync(tokensCss, 'utf8');
    const kebab = (name: string) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
    const group = (prefix: string, values: Record<string, string | number>) =>
      Object.entries(values).map(([key, value]) => [`--${prefix}-${kebab(key)}`, String(value)]);
    const { shadow, ...palette } = colors;
    const { none: _none, ...space } = spacing;
    const expected = [
      ...Object.entries(palette).flatMap(([name, values]) => group(name, values)),
      ['--shadow', shadow],
      ...group('space', space),
      ...group('radius', radius),
      ...group('text', typography.size),
      ...group('z', zIndex),
      ['--duration-fast', motion.duration.fast],
      ['--duration-normal', motion.duration.normal],
      ['--ease-out', motion.easing.easeOut],
    ];
    const actual = new Map(
      [...css.matchAll(/^\s*(--[\w-]+):\s*([^;]+);/gm)].map(([, name, value]) => [name, value])
    );
    for (const [name, value] of expected) {
      expect(actual.get(name), `${name} must equal its token`).toBe(value);
    }
  });

  it('draws one focus outline for every control and never hides it', () => {
    const css = sourceFiles(webSrc, /\.css$/).map((file) =>
      readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
    );
    // An outline, not a box-shadow: a shadow disappears in forced-colors mode.
    const base = readFileSync(join(webSrc, 'styles/base.css'), 'utf8');
    expect(base).toMatch(/^:focus-visible \{\n\s*outline: 3px solid var\(--ink-strong\);/m);
    // Only containers that receive focus from script (main, a dialog, a heading) drop it.
    const hidden = css.flatMap((text) =>
      [...text.matchAll(/([^{}]+)\{[^}]*outline:\s*(?:none|0)\b[^}]*\}/g)].map(([, selector]) =>
        selector!.trim().replace(/\s+/g, ' ')
      )
    );
    expect(hidden.sort()).toEqual([
      '.main:focus',
      '.modal-panel:focus',
      "main:focus-visible, [tabindex='-1']:focus-visible",
    ]);
  });

  // C-02: tests/e2e/responsive.spec.ts flags computed text below 12px on the pages
  // it visits. This covers every stylesheet, including states no test opens.
  it('uses no font size below 12px (C-02)', () => {
    const px = (size: string) =>
      size.endsWith('rem') ? parseFloat(size) * 16 : size.endsWith('px') ? parseFloat(size) : NaN;
    for (const size of Object.values(typography.size)) expect(px(size)).toBeGreaterThanOrEqual(12);
    const small = sourceFiles(webSrc, /\.css$/).flatMap((file) =>
      [...readFileSync(file, 'utf8').matchAll(/font-size:\s*([\d.]+(?:rem|px))/g)]
        .filter(([, size]) => px(size!) < 12)
        .map(([hit]) => `${relative(webSrc, file)} ${hit}`)
    );
    expect(small).toEqual([]);
  });
});
