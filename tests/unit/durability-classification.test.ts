import { describe, expect, it } from 'vitest';
import {
  DURABLE_ROUTES,
  STATELESS_ROUTES,
  isEphemeralRoute,
  routeKey,
} from '../../apps/api/src/durability.js';
import { PARKED_ROUTES } from '../../apps/api/src/parked.js';
import { PARKED_FEATURES, type ParkedFeatureKey } from '../../packages/domain/src/index.js';

const ROUTE_KEY_PATTERN = /^(GET|POST|PUT|PATCH|DELETE) \/\S+$/;

describe('API route durability and parked classification (GAP-040, T-010)', () => {
  it('keeps DURABLE_ROUTES and STATELESS_ROUTES disjoint with valid METHOD /path entries', () => {
    expect(DURABLE_ROUTES.size).toBeGreaterThan(0);
    expect(STATELESS_ROUTES.size).toBeGreaterThan(0);

    for (const key of DURABLE_ROUTES) {
      expect(key).toMatch(ROUTE_KEY_PATTERN);
      expect(STATELESS_ROUTES.has(key), `overlap on ${key}`).toBe(false);
      if (key.includes(' /api/')) {
        const [method, path] = key.split(' ');
        expect(isEphemeralRoute(method, path), key).toBe(false);
      }
    }

    for (const key of STATELESS_ROUTES) {
      expect(key).toMatch(ROUTE_KEY_PATTERN);
      expect(DURABLE_ROUTES.has(key), `overlap on ${key}`).toBe(false);
      const [method, path] = key.split(' ');
      expect(isEphemeralRoute(method, path), key).toBe(false);
    }
  });

  it('classifies intentionally ephemeral API routes and ignores non-API paths', () => {
    expect(routeKey('post', '/api/v1/settings/export')).toBe('POST /api/v1/settings/export');
    expect(isEphemeralRoute('POST', '/api/v1/settings/export')).toBe(true);
    expect(routeKey('HEAD', '/api/v1/jobs')).toBe('GET /api/v1/jobs');
    expect(isEphemeralRoute('GET', '/api/v1/ai/usage')).toBe(true);
    expect(isEphemeralRoute('GET', '/health')).toBe(false);
    expect(isEphemeralRoute('GET', undefined)).toBe(false);
  });

  it('maps PARKED_ROUTES across every PARKED_FEATURES key without empty lists', () => {
    const counts = new Map<ParkedFeatureKey, number>();
    for (const key of Object.keys(PARKED_FEATURES) as ParkedFeatureKey[]) {
      counts.set(key, 0);
    }

    for (const [route, feature] of PARKED_ROUTES) {
      expect(route).toMatch(ROUTE_KEY_PATTERN);
      expect(counts.has(feature), `unknown feature ${feature} for ${route}`).toBe(true);
      counts.set(feature, (counts.get(feature) ?? 0) + 1);
    }

    for (const [feature, count] of counts) {
      expect(count, `PARKED_ROUTES missing routes for ${feature}`).toBeGreaterThan(0);
    }
  });
});
