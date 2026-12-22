// Decides the outcome of a Claude fallback review (GAP-299). A clean outcome
// counts only when the review lists every changed file as read. The list is the
// reviewer's own statement: it catches a review that skipped files, not a false one.
import { readFileSync } from 'node:fs';

const paths = (file) => readFileSync(file, 'utf8').split('\n').filter(Boolean);
const lines = readFileSync(process.env.REVIEW_FILE, 'utf8').split(/\r?\n/);
const changed = paths(process.env.CHANGED_FILES);
const reviewable = new Set(paths(process.env.REVIEWABLE_FILES));

const OUTCOME = /^Outcome: (NO ISSUES FOUND|CHANGES REQUESTED|INCOMPLETE REVIEW)$/;
const stated = lines.findLast((line) => OUTCOME.test(line))?.match(OUTCOME)[1];
if (!stated) throw new Error('The review has no exact machine-readable outcome line.');
if (changed.length === 0) throw new Error('The list of changed files is empty.');

const read = new Set();
const start = lines.findLastIndex((line) => line === 'Files read:');
if (start >= 0) {
  for (const line of lines.slice(start + 1)) {
    if (line.trim() === '') continue;
    const item = line.match(/^[-*] (`?)(.+)\1$/);
    if (!item) break;
    read.add(item[2]);
  }
}

// A changed file outside the reviewable list was withheld, so nobody read it.
const unread = changed.filter((path) => !reviewable.has(path) || !read.has(path));
const outcome = stated === 'NO ISSUES FOUND' && unread.length > 0 ? 'INCOMPLETE REVIEW' : stated;
console.log(JSON.stringify({ outcome, unread }));
