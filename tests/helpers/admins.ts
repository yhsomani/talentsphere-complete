import crypto from 'node:crypto';
import { createSessionToken } from '../../packages/domain/src/index.js';

/**
 * Makes somebody a platform admin the way the product does: one admin proposes,
 * another confirms (BR-068, GAP-375). `patchRoles` sends the role change with
 * the given admin's token and answers with the status code. Both admins are
 * operator identities without an account, which only a test server accepts.
 */
export async function grantPlatformAdmin(
  patchRoles: (adminToken: string) => Promise<number>
): Promise<void> {
  const operator = () =>
    createSessionToken(crypto.randomUUID(), 'operator@talentsphere.internal', ['platform_admin']);
  const statuses = [await patchRoles(operator()), await patchRoles(operator())];
  if (statuses.join() !== '202,200') {
    throw new Error(`the platform admin was not proposed and confirmed: ${statuses}`);
  }
}
