/**
 * Every route a Fastify app registered, for route-wide sweeps
 * (malformed-input-sweep.test.ts, csrf-route-sweep.test.ts).
 *
 * Fastify has no route list API, so the routes are rebuilt from
 * `printRoutes({ commonPrefix: false })`, where a child line holds only its
 * own segment and its depth is the width of its tree prefix.
 */
import type { FastifyInstance } from 'fastify';

/**
 * A path parameter. Fastify prints a segment shared by routes that name it
 * differently as ":id|:jobId", which is one segment, not two.
 */
export const PATH_PARAM = /:[A-Za-z]+(?:\|:[A-Za-z]+)*/g;

/** Every route as "METHOD /full/path", without HEAD and OPTIONS. */
export function registeredRoutes(app: FastifyInstance): string[] {
  const routes: string[] = [];
  const stack: string[] = [];
  for (const line of app.printRoutes({ commonPrefix: false }).split('\n')) {
    const m = line.match(/^([│ ]*)(?:├── |└── )(\S+)(?:\s+\(([A-Z, ]+)\))?/);
    if (!m) continue;
    const depth = m[1].length / 4;
    stack.length = depth;
    const full = (depth > 0 ? stack[depth - 1] : '') + m[2];
    stack[depth] = full;
    for (const method of (m[3] ?? '').split(',').map((x) => x.trim())) {
      if (method && method !== 'HEAD' && method !== 'OPTIONS') routes.push(`${method} ${full}`);
    }
  }
  return routes;
}
