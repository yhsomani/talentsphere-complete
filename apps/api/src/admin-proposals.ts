import { isPlatformAdmin, type AuthPayload } from '@talentsphere/domain';
import type { StoredUser } from './storage/index.js';

interface Proposal {
  userId: string;
  roles: string[];
  proposedAt: number;
}

const PROPOSAL_TTL_MS = 24 * 60 * 60 * 1000;

/**
 * Decisions that take two platform admins, each with their own session
 * (BR-068): a permanent ban and lifting one. The first call proposes, a
 * different admin's call confirms. A proposal is held in memory only, so after
 * a restart the first admin proposes again.
 */
export function createAdminProposals(deps: {
  usersById: ReadonlyMap<string, StoredUser>;
  accountAccess(account: StoredUser): 'full' | 'restricted' | 'none';
}) {
  const proposals = new Map<string, Proposal>();

  /**
   * The proposal that still counts. It lapses after a day, or when its proposer
   * is no longer an active platform admin; otherwise it would block every later
   * decision on this subject (review R2-7).
   */
  const standing = (key: string): Proposal | undefined => {
    const proposal = proposals.get(key);
    if (!proposal) return undefined;
    const proposer = deps.usersById.get(proposal.userId);
    // Every real session has an account; test-mode tokens may not, and then the
    // roles recorded with the proposal stand.
    const stillAdmin = proposer
      ? deps.accountAccess(proposer) === 'full' && isPlatformAdmin(proposer.roles)
      : isPlatformAdmin(proposal.roles);
    if (stillAdmin && Date.now() - proposal.proposedAt <= PROPOSAL_TTL_MS) return proposal;
    proposals.delete(key);
    return undefined;
  };

  return {
    /** The first admin, when somebody else now confirms. Undefined: this call only proposes. */
    confirmedBy(key: string, session: AuthPayload): Pick<Proposal, 'userId' | 'roles'> | undefined {
      const proposal = standing(key);
      if (!proposal || proposal.userId === session.userId) return undefined;
      return {
        userId: proposal.userId,
        roles: deps.usersById.get(proposal.userId)?.roles ?? proposal.roles,
      };
    },
    propose(key: string, session: AuthPayload): void {
      proposals.set(key, {
        userId: session.userId,
        roles: session.roles,
        proposedAt: Date.now(),
      });
    },
    clear(key: string): void {
      proposals.delete(key);
    },
  };
}
