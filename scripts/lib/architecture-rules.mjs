/**
 * Deterministic import-boundary rules for docs/ARCHITECTURE.md §7 and
 * INVARIANT-003/005. Pure functions: callers pass a repo-relative POSIX path
 * and the file text, so the rules are unit-testable without touching disk.
 *
 * Scope: static `import`/`export ... from`, dynamic `import('x')` and
 * `require('x')` with string-literal specifiers. It does not follow template
 * literals or computed specifiers, and it is not a substitute for review of
 * runtime behaviour. It only enforces boundaries the architecture already
 * documents; it does not define new policy.
 */
import path from 'node:path';

const SPECIFIER =
  /(?:\bfrom\s*|\bimport\s*\(\s*|\brequire\s*\(\s*|^\s*import\s+)(['"])([^'"\n]+)\1/gm;

/**
 * Scan source text once. Returns `text`, the source with comments replaced by
 * spaces (every other character and every newline kept, so positions and line
 * numbers do not move; strings stay intact because import specifiers live in
 * them), and `inString`, a flag per character that is inside a string.
 *
 * A small scanner, not a regex, so a comment marker inside a string (a glob, a
 * URL) is not read as a comment and a quote inside a comment is not read as a
 * string. A quote left open (for example inside a regular-expression literal)
 * ends at the end of its line, so it cannot hide the rest of the file; only an
 * unclosed backtick can.
 */
export function scanSource(source) {
  const inString = new Uint8Array(source.length);
  let text = '';
  let i = 0;
  while (i < source.length) {
    const ch = source[i];
    const next = source[i + 1];
    if (ch === '/' && next === '/') {
      while (i < source.length && source[i] !== '\n') {
        text += ' ';
        i += 1;
      }
    } else if (ch === '/' && next === '*') {
      text += '  ';
      i += 2;
      while (i < source.length && !(source[i] === '*' && source[i + 1] === '/')) {
        text += source[i] === '\n' ? '\n' : ' ';
        i += 1;
      }
      if (i < source.length) {
        text += '  ';
        i += 2;
      }
    } else if (ch === "'" || ch === '"' || ch === '`') {
      text += ch;
      i += 1;
      while (i < source.length) {
        const c = source[i];
        if (c === '\\') {
          text += source.slice(i, i + 2);
          inString[i] = 1;
          inString[i + 1] = 1;
          i += 2;
        } else if (c === ch) {
          text += c;
          i += 1;
          break;
        } else if (c === '\n' && ch !== '`') {
          break;
        } else {
          text += c;
          inString[i] = 1;
          i += 1;
        }
      }
    } else {
      text += ch;
      i += 1;
    }
  }
  return { text, inString };
}

/** The source with comments blanked; see scanSource. */
export function stripComments(source) {
  return scanSource(source).text;
}

export function extractImports(source) {
  const { text, inString } = scanSource(source);
  const found = [];
  for (const match of text.matchAll(SPECIFIER)) {
    // The keyword (`from`, `import`, `require`) must be code, not text inside a string.
    const keywordAt = match.index + match[0].search(/\S/);
    if (inString[keywordAt]) continue;
    const line = text.slice(0, match.index).split('\n').length;
    found.push({ specifier: match[2], line });
  }
  return found;
}

/** Repo-relative target of a relative specifier, or null for packages. */
function resolveRelative(fromFile, specifier) {
  if (!specifier.startsWith('.')) return null;
  return path.posix.normalize(path.posix.join(path.posix.dirname(fromFile), specifier));
}

const startsWithAny = (value, prefixes) => prefixes.some((p) => value.startsWith(p));
const pkgName = (specifier) =>
  specifier.startsWith('@') ? specifier.split('/').slice(0, 2).join('/') : specifier.split('/')[0];

const SERVER_FRAMEWORKS = ['fastify', 'pg', 'stripe'];
const APP_PACKAGES = ['@talentsphere/api', '@talentsphere/web', '@talentsphere/worker'];

/**
 * Each rule: where it applies, what a specifier must not be, and an
 * actionable message. `forbid(imp)` receives { name, target } where `name` is
 * the package name (or null for relative) and `target` the resolved
 * repo-relative path (or null for packages).
 */
export const RULES = [
  {
    id: 'web-no-server-code',
    ref: 'INVARIANT-005, ARCHITECTURE §7',
    applies: (f) => f.startsWith('apps/web/src/'),
    forbid: ({ name, target }) =>
      SERVER_FRAMEWORKS.includes(name) ||
      APP_PACKAGES.includes(name) ||
      (target !== null && startsWithAny(target, ['apps/api/', 'apps/worker/'])),
    message:
      'Browser code must not import server frameworks, database or provider SDKs, or server apps.',
    fix: 'Call the API through a shared contract in packages/contracts; keep privileged logic server-side.',
  },
  {
    id: 'domain-purity',
    ref: 'INVARIANT-003, ARCHITECTURE §7',
    applies: (f) => f.startsWith('packages/domain/src/'),
    forbid: ({ name, target }) =>
      [...SERVER_FRAMEWORKS, 'zod'].includes(name) ||
      name?.startsWith('@aws-sdk/') ||
      APP_PACKAGES.includes(name) ||
      (target !== null && target.startsWith('apps/')),
    message:
      'Domain business functions must not import frameworks, validators, provider SDKs or apps.',
    fix: 'Keep rules pure in packages/domain; inject I/O (e.g. the job store query function) from the caller.',
  },
  {
    id: 'domain-core-imports-nothing',
    ref: 'INVARIANT-003',
    applies: (f) => f === 'packages/domain/src/core.ts',
    forbid: () => true,
    message: 'core.ts must have no imports; sibling modules import from it, never the reverse.',
    fix: 'Move the shared primitive into core.ts or have the dependent module import core.ts instead.',
  },
  {
    id: 'domain-no-own-barrel',
    ref: 'INVARIANT-003, ARCHITECTURE §7',
    applies: (f) =>
      f.startsWith('packages/domain/src/') &&
      !f.slice('packages/domain/src/'.length).includes('/') &&
      path.posix.basename(f) !== 'index.ts',
    forbid: ({ target }) =>
      target === 'packages/domain/src' ||
      /^packages\/domain\/src\/index(\.[cm]?[jt]s)?$/.test(target ?? ''),
    message: 'Domain modules must import the sibling that declares a symbol, not their own barrel.',
    fix: "Import from the declaring module (e.g. './core') instead of '.' or './index'.",
  },
  {
    id: 'contracts-independent',
    ref: 'ARCHITECTURE §7, INVARIANT-005',
    applies: (f) => f.startsWith('packages/contracts/src/'),
    forbid: ({ name, target }) =>
      name === '@talentsphere/domain' ||
      ['fastify', 'pg', 'stripe'].includes(name) ||
      APP_PACKAGES.includes(name) ||
      (target !== null && startsWithAny(target, ['apps/', 'packages/domain/'])),
    message: 'Contracts must stay independent of domain, servers, databases and apps.',
    fix: 'Express the shape with Zod in contracts only; let domain and apps depend on contracts, not the reverse.',
  },
  {
    id: 'packages-never-import-apps',
    ref: 'ARCHITECTURE §7 (packages before apps, ADR-010)',
    applies: (f) => /^packages\/[^/]+\/src\//.test(f),
    forbid: ({ name, target }) =>
      APP_PACKAGES.includes(name) || (target !== null && target.startsWith('apps/')),
    message: 'Shared packages must not depend on applications.',
    fix: 'Move the shared code into a package, or pass it in as a parameter from the app.',
  },
  {
    id: 'database-client-location',
    ref: 'INVARIANT-005',
    applies: (f) =>
      /^(apps|packages)\/[^/]+\/src\//.test(f) &&
      !f.startsWith('apps/api/src/storage/') &&
      !f.startsWith('apps/worker/src/'),
    forbid: ({ name }) => name === 'pg',
    message: 'Only apps/api/src/storage/ and apps/worker/src/ may hold a PostgreSQL client.',
    fix: 'Put the query behind a store in apps/api/src/storage/ or inject a query function.',
  },
  {
    id: 'stripe-sdk-boundary',
    ref: 'ARCHITECTURE file map (stripe-gateway.ts is the only Stripe SDK boundary)',
    applies: (f) =>
      /^(apps|packages)\/[^/]+\/src\//.test(f) && f !== 'apps/api/src/stripe-gateway.ts',
    forbid: ({ name }) => name === 'stripe',
    message: 'The Stripe SDK may only be imported by apps/api/src/stripe-gateway.ts.',
    fix: 'Call the gateway from billing orchestration instead of importing the SDK directly.',
  },
];

/** @returns {{file:string,line:number,rule:string,specifier:string,message:string,fix:string,ref:string}[]} */
export function checkSource(file, source) {
  const applicable = RULES.filter((rule) => rule.applies(file));
  if (applicable.length === 0) return [];
  const violations = [];
  for (const { specifier, line } of extractImports(source)) {
    const target = resolveRelative(file, specifier);
    const name = target === null ? pkgName(specifier) : null;
    for (const rule of applicable) {
      if (rule.forbid({ name, target })) {
        violations.push({
          file,
          line,
          rule: rule.id,
          specifier,
          message: rule.message,
          fix: rule.fix,
          ref: rule.ref,
        });
      }
    }
  }
  return violations;
}

export function formatViolation(v) {
  return `${v.file}:${v.line}  [${v.rule}] imports '${v.specifier}'\n    ${v.message}\n    Fix: ${v.fix}\n    Ref: ${v.ref}`;
}
