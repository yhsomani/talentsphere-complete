import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';

// GAP-288: phrases removed from the UI copy on 2026-12-14. Each was either a
// claim the product cannot back (a time it takes, "your data is safe") or a
// "not X" contrast that restated what the sentence already said. They are listed
// here so they do not return one string at a time.
const REMOVED = [
  'in a few minutes',
  'takes a few minutes',
  'Your data is safe',
  'not just claimed',
  'not credibility',
  'not a promise',
  'Page Not Found',
  'Browse Opportunities',
];

const webSrc = join(__dirname, '../../apps/web/src');

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.(ts|tsx)$/.test(name) ? [path] : [];
  });
}

describe('UI copy keeps clear of removed phrases (GAP-288)', () => {
  it('finds none of them in the web source', () => {
    const found = sourceFiles(webSrc).flatMap((file) =>
      readFileSync(file, 'utf8')
        .split('\n')
        .flatMap((line, i) =>
          REMOVED.filter((phrase) => line.includes(phrase)).map(
            (phrase) => `${relative(webSrc, file)}:${i + 1} "${phrase}"`
          )
        )
    );
    expect(found).toEqual([]);
  });
});
