import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = join(__dirname, '../..');

function extractAppRoutes(): string[] {
  const source = readFileSync(join(root, 'apps/web/src/App.tsx'), 'utf8');
  const rawPaths = [...source.matchAll(/<Route\s+[^>]*path="([^"]+)"/g)].map((m) => m[1]);
  expect(rawPaths.length).toBeGreaterThan(10);

  return rawPaths
    .filter((route) => route !== '*')
    .map((route) => {
      const normalized = route.startsWith('/') ? route : `/${route}`;
      return normalized.replace(/:[^/]+/g, '*');
    });
}

function parseDirectivePaths(caddyfile: string, matcherName: string): string[] {
  const match = caddyfile.match(new RegExp(`^\\s*@${matcherName}\\s+path\\s+([^\\r\\n]+)`, 'm'));
  expect(match, `missing @${matcherName} path directive`).not.toBeNull();
  return match![1].trim().split(/\s+/);
}

describe('Caddy SPA routing matches App.tsx (T-064 / GAP-240)', () => {
  const oracle = readFileSync(join(root, 'deploy/oracle/Caddyfile'), 'utf8');
  const coolify = readFileSync(join(root, 'deploy/coolify/Caddyfile'), 'utf8');

  it('covers every non-wildcard App.tsx route in @app_route across both Caddyfiles', () => {
    const appRoutes = extractAppRoutes();
    const oracleRoutes = parseDirectivePaths(oracle, 'app_route');
    const coolifyRoutes = parseDirectivePaths(coolify, 'app_route');

    expect(coolifyRoutes).toEqual(oracleRoutes);

    for (const route of appRoutes) {
      expect(oracleRoutes, `missing ${route} in @app_route`).toContain(route);
      expect(coolifyRoutes, `missing ${route} in coolify @app_route`).toContain(route);
    }

    expect(oracleRoutes).toEqual(appRoutes);
  });

  it('shares identical @probe and /api/* proxy rules and a 404 fallback before header', () => {
    const oracleProbes = parseDirectivePaths(oracle, 'probe');
    const coolifyProbes = parseDirectivePaths(coolify, 'probe');
    expect(oracleProbes).toEqual(['/health', '/ready']);
    expect(coolifyProbes).toEqual(oracleProbes);

    for (const [name, content] of [
      ['deploy/oracle/Caddyfile', oracle],
      ['deploy/coolify/Caddyfile', coolify],
    ] as const) {
      expect(content, `${name} must proxy @probe`).toMatch(
        /handle\s+@probe\s*\{\s*reverse_proxy\s+api:4000\s*\}/
      );
      expect(content, `${name} must proxy /api/*`).toMatch(
        /handle\s+\/api\/\*\s*\{\s*reverse_proxy\s+api:4000\s*\}/
      );

      const assetIdx = content.search(/handle\s+@asset\s*\{/);
      const appRouteIdx = content.search(/handle\s+@app_route\s*\{/);
      const fallbackMatch = content.match(
        /handle\s*\{\s*rewrite\s+\*\s+\/index\.html\s+file_server\s*\{\s*status\s+404\s*\}\s*\}/
      );
      const headerIdx = content.search(/^\s*header\s*\{/m);

      expect(assetIdx, `${name} missing handle @asset`).toBeGreaterThan(-1);
      expect(appRouteIdx, `${name} missing handle @app_route`).toBeGreaterThan(assetIdx);
      expect(fallbackMatch, `${name} missing status 404 fallback handle block`).not.toBeNull();
      const fallbackIdx = fallbackMatch!.index!;
      expect(fallbackIdx, `${name} 404 fallback must follow handle @app_route`).toBeGreaterThan(
        appRouteIdx
      );
      expect(headerIdx, `${name} missing header block`).toBeGreaterThan(fallbackIdx);
    }
  });

  it('keeps hashed files for good and checks the page and sw.js for a new version', () => {
    for (const file of [oracle, coolify]) {
      expect(file).toContain('@built path /assets/*');
      expect(file).toContain('header @built Cache-Control "public, max-age=31536000, immutable"');
      // Caddy applies a header rule without a matcher last, so a general
      // "no-cache" here would overwrite the one for built files.
      expect(file).toContain('header @unbuilt Cache-Control "no-cache"');
      expect(file.match(/header Cache-Control "no-cache"/g)).toHaveLength(1);
      expect(file).toContain('precompressed br');
    }
  });
});
