import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../claude-fallback-outcome.mjs', import.meta.url));

function decide(review, { changed = ['a.ts', 'docs/b.md'], reviewable = changed } = {}) {
  const root = mkdtempSync(join(tmpdir(), 'claude-outcome-test-'));
  try {
    const write = (name, text) => {
      writeFileSync(join(root, name), text);
      return join(root, name);
    };
    const run = spawnSync('node', [script], {
      encoding: 'utf8',
      env: {
        ...process.env,
        REVIEW_FILE: write('review.md', review),
        CHANGED_FILES: write('changed.txt', changed.map((path) => `${path}\n`).join('')),
        REVIEWABLE_FILES: write('reviewable.txt', reviewable.map((path) => `${path}\n`).join('')),
      },
    });
    return { status: run.status, ...(run.status === 0 ? JSON.parse(run.stdout) : {}) };
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

const review = (files, outcome = 'NO ISSUES FOUND') =>
  `## Review\n\nNo findings.\n\nFiles read:\n${files.map((file) => `- ${file}`).join('\n')}\n\nOutcome: ${outcome}\n`;

test('keeps a clean outcome when every changed file is listed as read', () => {
  assert.deepEqual(decide(review(['a.ts', '`docs/b.md`'])), {
    status: 0,
    outcome: 'NO ISSUES FOUND',
    unread: [],
  });
});

test('records a clean review that leaves out a changed file as incomplete', () => {
  assert.deepEqual(decide(review(['a.ts'])), {
    status: 0,
    outcome: 'INCOMPLETE REVIEW',
    unread: ['docs/b.md'],
  });
});

test('records a clean review without a list of files as incomplete', () => {
  const result = decide('I did not read the full diff.\n\nOutcome: NO ISSUES FOUND\n');
  assert.equal(result.outcome, 'INCOMPLETE REVIEW');
  assert.deepEqual(result.unread, ['a.ts', 'docs/b.md']);
});

test('does not count a file named outside the list, or by part of its path', () => {
  const text = `I skipped docs/b.md.\n- docs/b.md\n\n${review(['a.ts', 'b.md', 'docs/b.md (skimmed)'])}`;
  assert.deepEqual(decide(text).unread, ['docs/b.md']);
});

test('records a review as incomplete when a changed file was withheld from the reviewer', () => {
  const result = decide(review(['a.ts', '.env.example']), {
    changed: ['a.ts', '.env.example'],
    reviewable: ['a.ts'],
  });
  assert.equal(result.outcome, 'INCOMPLETE REVIEW');
  assert.deepEqual(result.unread, ['.env.example']);
});

test('keeps requested changes and an admitted incomplete review as they are', () => {
  assert.equal(decide(review([], 'CHANGES REQUESTED')).outcome, 'CHANGES REQUESTED');
  assert.equal(
    decide(review(['a.ts', 'docs/b.md'], 'INCOMPLETE REVIEW')).outcome,
    'INCOMPLETE REVIEW',
  );
});

test('rejects a review without an exact outcome line', () => {
  for (const ending of ['', 'Outcome: LOOKS GOOD', 'Outcome: NO ISSUES FOUND, mostly']) {
    assert.notEqual(decide(`Files read:\n- a.ts\n- docs/b.md\n\n${ending}\n`).status, 0);
  }
});

test('rejects an empty list of changed files', () => {
  assert.notEqual(decide(review([]), { changed: [] }).status, 0);
});
