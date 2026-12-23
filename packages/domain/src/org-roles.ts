import { DomainError } from './core.js';

/**
 * Organization roles (plan TS-04, ADR-032; conflicts CF-14, CF-45). A member's
 * role in an organization decides what they may do there. Before this, any
 * membership allowed every organization action, so a plain member could post
 * jobs, move applicants and read candidate data.
 *
 * Platform admins are handled by the caller: this is the rule for members.
 */

export const ORG_ROLES = ['owner', 'admin', 'recruiter', 'hiring_manager', 'member'] as const;
export type OrgRole = (typeof ORG_ROLES)[number];

/**
 * What a member may do:
 * - `view_jobs`: see the organization's jobs in any status, and its job templates.
 * - `manage_jobs`: create, edit, publish and close jobs; manage job and feedback templates.
 * - `review_candidates`: see applicants and their data, move them through the
 *   pipeline, give feedback, run interviews, and use talent pools and referrals.
 * - `manage_organization`: add and remove members, change roles, and report the employer's own metrics.
 */
export const ORG_ACTIONS = [
  'view_jobs',
  'manage_jobs',
  'review_candidates',
  'manage_organization',
] as const;
export type OrgAction = (typeof ORG_ACTIONS)[number];

export const ORG_ROLE_POLICY: Record<OrgAction, readonly OrgRole[]> = {
  view_jobs: ['owner', 'admin', 'recruiter', 'hiring_manager', 'member'],
  manage_jobs: ['owner', 'admin', 'recruiter'],
  review_candidates: ['owner', 'admin', 'recruiter', 'hiring_manager'],
  manage_organization: ['owner', 'admin'],
};

/** May a member with this role take this action? An unknown or missing role may not. */
export function orgRoleAllows(role: string | undefined, action: OrgAction): boolean {
  return role !== undefined && (ORG_ROLE_POLICY[action] as readonly string[]).includes(role);
}

/**
 * Who may create an organization (GAP-221, ADR-041). `admins_only` is the
 * closed-beta rule: organizations are not verified, so letting any account
 * create one under any company name would let it post jobs as that company.
 * A platform admin sets the organization up and adds the employer's people.
 */
export type OrganizationCreationPolicy = 'admins_only' | 'self_serve';

export function canCreateOrganization(
  roles: readonly string[],
  policy: OrganizationCreationPolicy
): boolean {
  return policy === 'self_serve' || roles.includes('platform_admin');
}

/**
 * Who may end or change a membership (GAP-303). Those who manage the
 * organization may, and any member may leave. The owner's membership stays:
 * ownership cannot be passed on, so removing it would leave a company that
 * nobody runs.
 */
export function assertMembershipChangeAllowed(change: {
  kind: 'remove' | 'change_role';
  /** Manages this organization (`manage_organization`), or is a platform admin. */
  actorManages: boolean;
  isSelf: boolean;
  /** Undefined when the person is not a member. */
  targetRole: string | undefined;
}): void {
  const leaving = change.kind === 'remove' && change.isSelf;
  if (!change.actorManages && !leaving) {
    throw new DomainError(
      'FORBIDDEN',
      'Only the owner or an admin of this company can change its members.'
    );
  }
  if (change.targetRole === undefined) {
    throw new DomainError('NOT_FOUND', 'That person is not a member of this company.');
  }
  if (change.targetRole === 'owner') {
    throw new DomainError(
      'FORBIDDEN',
      'The owner of a company cannot be removed or given another role.'
    );
  }
}
