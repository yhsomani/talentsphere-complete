import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import { colors, focus, radius, zIndex } from '../../packages/ui/src/index.js';

// GAP-066: colours in the web app come from packages/ui/src/tokens.ts. A raw
// colour in feature code drifts from the palette the next time it changes.
const webSrc = join(__dirname, '../../apps/web/src');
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

    // CSS: border-radius is a var(--radius-*), 50%, 0, or the 2px that softens
    // the keyboard focus outline on plain links.
    const layout = readFileSync(join(webSrc, 'styles/layout.css'), 'utf8');
    const mirrored = {
      '--radius-md': radius.md,
      '--radius-lg': radius.lg,
      '--radius-xl': radius.xl,
      '--radius-pill': radius.pill,
    };
    for (const [name, value] of Object.entries(mirrored)) {
      expect(layout, `${name} must equal the radius token`).toMatch(
        new RegExp(`^\\s*${name}:\\s*${value};`, 'm')
      );
    }
    const ALLOWED = /^(var\(--radius-[\w-]+\)|50%|0|2px)$/;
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

    // CSS: z-index is a var(--z-*) whose :root value equals the token.
    const layout = readFileSync(join(webSrc, 'styles/layout.css'), 'utf8');
    const mirrored = {
      '--z-header': zIndex.header,
      '--z-skip-link': zIndex.skipLink,
    };
    for (const [name, value] of Object.entries(mirrored)) {
      expect(layout, `${name} must equal the zIndex token`).toMatch(
        new RegExp(`^\\s*${name}:\\s*${value};`, 'm')
      );
    }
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

  it('keeps CSS colours in the layout.css :root block, each equal to a token', () => {
    const layout = join(webSrc, 'styles/layout.css');
    const root = /^:root \{\n([\s\S]*?)\n\}/m.exec(readFileSync(layout, 'utf8'));
    expect(root).not.toBeNull();
    const normalise = (value: string) => value.toLowerCase().replace(/\s+/g, '');
    const palette = new Set(tokenValues(colors).map(normalise));

    // Inside :root, every custom property that is not a size is a colour, and
    // must be a token value (hex, rgba(), a named colour or oklch() alike).
    const declared = [...root![1].matchAll(/^\s*(--[\w-]+):\s*([^;]+);/gm)];
    expect(declared.length).toBeGreaterThan(5);
    const SIZE = /^-?[\d.]+(px|rem|em|%|vh|vw)?$/;
    const offPalette = declared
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
      const body = file === layout ? text.replace(root![0], '') : text;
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

  it('takes focus rings from the focus tokens (GAP-066)', () => {
    expect(focus.ring).toBe(`0 0 0 2px ${colors.surface.raised}, 0 0 0 4px ${colors.primary[600]}`);
    expect(focus.inputRing).toBe(`0 0 0 3px ${colors.primary[100]}`);
    expect(focus.inputErrorRing).toBe(`0 0 0 3px ${colors.semantic.errorRing}`);

    const button = readFileSync(join(webSrc, 'components/ui/Button.tsx'), 'utf8');
    const input = readFileSync(join(webSrc, 'components/ui/Input.tsx'), 'utf8');
    expect(button).toContain('focus.ring');
    expect(input).toContain('focus.inputRing');
    expect(input).toContain('focus.inputErrorRing');

    const INLINE_RING = /boxShadow[^;\n]*0 0 0 /;
    const inlineRings = sourceFiles(webSrc).flatMap((file) =>
      readFileSync(file, 'utf8')
        .split('\n')
        .flatMap((line, i) =>
          INLINE_RING.test(line) ? [`${relative(webSrc, file)}:${i + 1} ${line.trim()}`] : []
        )
    );
    expect(inlineRings).toEqual([]);
  });
});
