import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkSource, extractImports, stripComments } from '../lib/architecture-rules.mjs';

const rulesFor = (file, source) => checkSource(file, source).map((v) => v.rule);

test('browser code importing server code or a database client is rejected', () => {
  assert.deepEqual(rulesFor('apps/web/src/a.ts', "import { Pool } from 'pg';"), [
    'web-no-server-code',
    'database-client-location',
  ]);
  assert.deepEqual(rulesFor('apps/web/src/a.ts', "import x from '../../api/src/app';"), [
    'web-no-server-code',
  ]);
  assert.deepEqual(rulesFor('apps/web/src/pages/a.ts', "import x from '../../../api/src/app';"), [
    'web-no-server-code',
  ]);
  assert.deepEqual(rulesFor('apps/web/src/pages/a.ts', "import x from '../lib/session';"), []);
  assert.deepEqual(
    rulesFor('apps/web/src/a.tsx', "import { Button } from '@talentsphere/ui';"),
    []
  );
});

test('domain must stay pure and never import its own barrel', () => {
  assert.deepEqual(rulesFor('packages/domain/src/jobs.ts', "import { z } from 'zod';"), [
    'domain-purity',
  ]);
  assert.deepEqual(
    rulesFor('packages/domain/src/jobs.ts', "import { randomUUID } from 'node:crypto';"),
    []
  );
  assert.deepEqual(rulesFor('packages/domain/src/jobs.ts', "import { x } from './index';"), [
    'domain-no-own-barrel',
  ]);
  assert.deepEqual(rulesFor('packages/domain/src/jobs.ts', "import { x } from '.';"), [
    'domain-no-own-barrel',
  ]);
  assert.deepEqual(rulesFor('packages/domain/src/jobs.ts', "import { x } from './core';"), []);
});

test('core.ts imports nothing', () => {
  assert.deepEqual(rulesFor('packages/domain/src/core.ts', "import { x } from './other';"), [
    'domain-core-imports-nothing',
  ]);
  assert.deepEqual(
    rulesFor('packages/domain/src/core.ts', '/** core has no imports */\nexport const a = 1;'),
    []
  );
});

test('contracts stay independent of domain and apps', () => {
  assert.deepEqual(
    rulesFor('packages/contracts/src/a.ts', "import { x } from '@talentsphere/domain';"),
    ['contracts-independent']
  );
  assert.deepEqual(rulesFor('packages/contracts/src/a.ts', "import { z } from 'zod';"), []);
});

test('packages never depend on apps', () => {
  assert.deepEqual(rulesFor('packages/ui/src/a.ts', "import x from '../../../apps/web/src/a';"), [
    'packages-never-import-apps',
  ]);
});

test('only storage and worker may hold a pg client; only the gateway imports stripe', () => {
  assert.deepEqual(rulesFor('apps/api/src/storage/x-store.ts', "import { Pool } from 'pg';"), []);
  assert.deepEqual(rulesFor('apps/worker/src/index.ts', "import { Pool } from 'pg';"), []);
  assert.deepEqual(rulesFor('apps/api/src/routes/x.ts', "import { Pool } from 'pg';"), [
    'database-client-location',
  ]);
  assert.deepEqual(rulesFor('apps/api/src/stripe-gateway.ts', "import Stripe from 'stripe';"), []);
  assert.deepEqual(rulesFor('apps/api/src/billing.ts', "import Stripe from 'stripe';"), [
    'stripe-sdk-boundary',
  ]);
});

test('comments and strings that merely mention imports are ignored; dynamic and require forms count', () => {
  const src =
    "// import pg from 'pg'\n/* import x from 'fastify' */\nconst s = 'https://example.com';\n";
  assert.deepEqual(rulesFor('apps/web/src/a.ts', src), []);
  assert.deepEqual(rulesFor('apps/web/src/a.ts', "const p = await import('pg');"), [
    'web-no-server-code',
    'database-client-location',
  ]);
  assert.deepEqual(rulesFor('apps/web/src/a.ts', "const f = require('fastify');"), [
    'web-no-server-code',
  ]);
});

test('comment markers inside strings do not hide a later import', () => {
  // A glob in a string must not open a "block comment" that swallows the import.
  const glob = "const g = 'src/*';\nconst p = await import('pg');\n/* done */\n";
  assert.deepEqual(rulesFor('apps/web/src/a.ts', glob), [
    'web-no-server-code',
    'database-client-location',
  ]);
  // A URL or " //" inside a string must not blank the rest of its line.
  const url = "const u = 'a //b'; const p = await import('pg');\n";
  assert.deepEqual(rulesFor('apps/web/src/a.ts', url), [
    'web-no-server-code',
    'database-client-location',
  ]);
  // An apostrophe inside a real comment must not open a string.
  const apostrophe = "// don't do this\nconst p = await import('pg');\n";
  assert.deepEqual(rulesFor('apps/web/src/a.ts', apostrophe), [
    'web-no-server-code',
    'database-client-location',
  ]);
  // A stray quote (e.g. in a regex literal) only affects its own line.
  const stray = "const r = /'/;\nconst p = await import('pg');\n";
  assert.deepEqual(rulesFor('apps/web/src/a.ts', stray), [
    'web-no-server-code',
    'database-client-location',
  ]);
  // Mentions inside real comments and inside strings are still not imports.
  assert.deepEqual(
    rulesFor('apps/web/src/a.ts', "const s = \"import('pg')\"; // import 'pg'\n"),
    []
  );
});

test('stripComments keeps every character position', () => {
  const src = "a /* x\ny */ b // c\n'it''s' \"q\" `t\nu`";
  assert.equal(stripComments(src).length, src.length);
  assert.equal(stripComments(src).split('\n').length, src.split('\n').length);
});

test('violations report the correct line number', () => {
  const [v] = checkSource('apps/web/src/a.ts', "import a from 'react';\n\n\nimport pg from 'pg';");
  assert.equal(v.line, 4);
  assert.equal(extractImports("import 'side-effect';")[0].specifier, 'side-effect');
});

test('files outside source roots are not checked', () => {
  assert.deepEqual(rulesFor('tests/unit/a.test.ts', "import { Pool } from 'pg';"), []);
});
