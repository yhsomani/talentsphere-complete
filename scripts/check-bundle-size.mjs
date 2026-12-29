/**
 * Performance budget for downloads: fails when the first page view, or any one
 * page's own script, grows past its limit. The limits are regression guards set
 * a little above the size measured when they were added, not ratified targets
 * (docs/01-product/NFR.md owns those). Raise one only with a reason in the PR.
 * Run after `pnpm build`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { gzipSync } from 'node:zlib';

const FIRST_VIEW_LIMIT = 120_000;
const PAGE_LIMIT = 10_000;

const dist = path.resolve('apps/web/dist');
const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const first = new Set(
  [...html.matchAll(/\/(assets\/[^"'\s)]+\.(?:js|css))/g)].map((match) => match[1])
);
const size = (name) => gzipSync(fs.readFileSync(path.join(dist, name))).length;

if (first.size === 0) {
  console.error('index.html names no built script; build the web app first.');
  process.exit(1);
}
const firstView = [...first].reduce((sum, name) => sum + size(name), 0);
const pages = fs
  .readdirSync(path.join(dist, 'assets'))
  .map((name) => `assets/${name}`)
  .filter((name) => name.endsWith('.js') && !first.has(name))
  .map((name) => ({ name, bytes: size(name) }))
  .sort((a, b) => b.bytes - a.bytes);

console.log(`First page view: ${firstView} of ${FIRST_VIEW_LIMIT} bytes (gzip)`);
console.log(`Largest page: ${pages[0]?.name} ${pages[0]?.bytes} of ${PAGE_LIMIT} bytes (gzip)`);
const problems = [
  ...(firstView > FIRST_VIEW_LIMIT ? ['the first page view is over its limit'] : []),
  ...pages.filter((p) => p.bytes > PAGE_LIMIT).map((p) => `${p.name} is over the page limit`),
];
if (problems.length > 0) {
  console.error(`Download budget exceeded: ${problems.join('; ')}.`);
  process.exit(1);
}
