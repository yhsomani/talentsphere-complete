import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

/**
 * GAP-083: feature (F-) and business-rule (BR-) IDs cited in code and tests
 * must exist in the registries, written the registries' way (BR-01 to BR-35
 * with two digits, three after that). A wrong tag makes the generated
 * traceability report coverage that does not exist.
 */
const registryFiles = [
  'docs/registries/FEATURE_REGISTRY.md',
  'docs/registries/BUSINESS_RULE_REGISTRY.md',
];
const scannedRoots = ['apps', 'packages', 'tests'];
const idPattern = /\b(?:BR|F)-\d+\b/g;

function sourceFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...sourceFiles(full));
    else if (/\.tsx?$/.test(entry.name)) out.push(full);
  }
  return out;
}

describe('Registry ID tags in code and tests (GAP-083)', () => {
  it('cites only F- and BR- IDs that the registries define', () => {
    const known = new Set<string>();
    for (const file of registryFiles) {
      for (const match of fs
        .readFileSync(path.resolve(file), 'utf8')
        .matchAll(/^\| ((?:BR|F)-\d+) /gm)) {
        known.add(match[1]);
      }
    }
    expect(known.size).toBeGreaterThan(400);

    const unknown: string[] = [];
    for (const root of scannedRoots) {
      for (const file of sourceFiles(path.resolve(root))) {
        const ids = new Set(fs.readFileSync(file, 'utf8').match(idPattern) ?? []);
        for (const id of ids) {
          if (!known.has(id)) unknown.push(`${path.relative(process.cwd(), file)}: ${id}`);
        }
      }
    }
    expect(unknown).toEqual([]);
  });

  it('names the feature in every route module and every screen (GAP-113)', () => {
    const files = [
      ...sourceFiles(path.resolve('apps/api/src')).filter((file) => file.endsWith('-routes.ts')),
      ...sourceFiles(path.resolve('apps/web/src/pages')).filter((file) =>
        file.endsWith('Page.tsx')
      ),
    ];
    expect(files.length).toBeGreaterThan(70);
    const untagged = files
      .filter((file) => !/\bF-\d+\b/.test(fs.readFileSync(file, 'utf8')))
      .map((file) => path.relative(process.cwd(), file));
    expect(untagged).toEqual([]);
  });
});
