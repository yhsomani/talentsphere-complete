import type { FastifyInstance } from 'fastify';
import { createSessionToken } from '../../packages/domain/src/index.js';

/**
 * Organizations whose websites can attest work emails (Q1-02): a role's email
 * domain is checked against the organization carrying its company name.
 */
export async function addEmployers(app: FastifyInstance, domainsByName: Record<string, string>) {
  const token = createSessionToken(
    '00000000-0000-4000-a000-0000000000e1',
    'employers@staff.invalid',
    ['platform_admin'],
    3600
  );
  let n = 0;
  for (const [name, domain] of Object.entries(domainsByName)) {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/organizations',
      headers: { authorization: `Bearer ${token}` },
      payload: { name, slug: `employer-${++n}`, website: `https://${domain}` },
    });
    if (res.statusCode !== 201) throw new Error(`employer ${name}: ${res.body}`);
  }
}
