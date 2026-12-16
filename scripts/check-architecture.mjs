/**
 * Fail if source imports cross a boundary documented in docs/ARCHITECTURE.md
 * §7 and INVARIANT-003/005. Read-only: it scans apps/*\/src and packages/*\/src
 * and prints each violation with a fix hint. Rules live in
 * scripts/lib/architecture-rules.mjs.
 */
import fs from 'node:fs';
import path from 'node:path';
import { checkSource, formatViolation } from './lib/architecture-rules.mjs';

const root = process.cwd();
const SOURCE = /\.(?:[cm]?[jt]s|tsx)$/;
const SKIP_DIRS = new Set(['node_modules', 'dist', 'build', 'coverage']);

function* walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) yield* walk(full);
    } else if (SOURCE.test(entry.name) && !entry.name.endsWith('.d.ts')) {
      yield full;
    }
  }
}

const violations = [];
let scanned = 0;
for (const group of ['apps', 'packages']) {
  const groupDir = path.join(root, group);
  if (!fs.existsSync(groupDir)) continue;
  for (const pkg of fs.readdirSync(groupDir, { withFileTypes: true })) {
    const srcDir = path.join(groupDir, pkg.name, 'src');
    if (!pkg.isDirectory() || !fs.existsSync(srcDir)) continue;
    for (const file of walk(srcDir)) {
      const rel = path.relative(root, file).split(path.sep).join('/');
      scanned += 1;
      violations.push(...checkSource(rel, fs.readFileSync(file, 'utf8')));
    }
  }
}

if (scanned === 0) {
  console.error('Architecture check scanned no files; run it from the repository root.');
  process.exit(1);
}
if (violations.length > 0) {
  console.error(violations.map(formatViolation).join('\n\n'));
  console.error(`\n${violations.length} architecture boundary violation(s) in ${scanned} files.`);
  process.exit(1);
}
console.log(`Architecture boundaries OK (${scanned} source files checked).`);
