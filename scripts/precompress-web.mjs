/**
 * Writes a Brotli copy (`name.br`) beside each text file of the built web app,
 * which Caddy serves to browsers that accept it (`precompressed br`). Caddy's
 * own `encode` cannot make Brotli, and doing it once at build time allows the
 * strongest setting at no cost per request. Run after `pnpm build`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { brotliCompressSync, constants } from 'node:zlib';

const dist = path.resolve('apps/web/dist');
let before = 0;
let after = 0;
for (const name of fs.readdirSync(dist, { recursive: true })) {
  if (!/\.(js|css|html|svg|webmanifest)$/.test(name)) continue;
  const file = path.join(dist, name);
  const content = fs.readFileSync(file);
  const small = brotliCompressSync(content, {
    params: { [constants.BROTLI_PARAM_QUALITY]: constants.BROTLI_MAX_QUALITY },
  });
  if (small.length >= content.length) continue;
  fs.writeFileSync(`${file}.br`, small);
  before += content.length;
  after += small.length;
}
if (before === 0) {
  console.error(`Nothing to compress in ${dist}; build the web app first.`);
  process.exit(1);
}
console.log(`Brotli copies written: ${before} bytes became ${after}.`);
