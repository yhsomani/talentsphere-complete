import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';

// GAP-066: colours in the web app come from packages/ui/src/tokens.ts. A raw
// hex value in feature code drifts from the palette the next time it changes.
const webSrc = join(__dirname, '../../apps/web/src');
const HEX = /#[0-9a-fA-F]{3,8}\b/g;

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.(ts|tsx)$/.test(name) ? [path] : [];
  });
}

describe('web source uses colour tokens, not hex literals (GAP-066)', () => {
  it('has no hex colour literal in any .ts or .tsx file', () => {
    const files = sourceFiles(webSrc);
    expect(files.length).toBeGreaterThan(20);
    const found = files.flatMap((file) =>
      readFileSync(file, 'utf8')
        .split('\n')
        .flatMap((line, i) =>
          (line.match(HEX) ?? []).map((hex) => `${relative(webSrc, file)}:${i + 1} ${hex}`)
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
});
