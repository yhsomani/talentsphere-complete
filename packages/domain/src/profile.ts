import crypto from 'node:crypto';
import { Profile, Role } from './core.js';

export function createProfileEntity(userId: string, fullName: string): Profile {
  return {
    id: crypto.randomUUID(),
    userId,
    fullName,
    privacy: 'public',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export function updateProfileEntity(
  current: Profile,
  updates: Partial<
    Pick<Profile, 'fullName' | 'headline' | 'bio' | 'location' | 'avatarUrl' | 'privacy'>
  >
): Profile {
  return {
    ...current,
    fullName: updates.fullName?.trim() || current.fullName,
    headline: updates.headline !== undefined ? updates.headline.trim() : current.headline,
    bio: updates.bio !== undefined ? updates.bio.trim() : current.bio,
    location: updates.location !== undefined ? updates.location.trim() : current.location,
    avatarUrl: updates.avatarUrl !== undefined ? updates.avatarUrl : current.avatarUrl,
    privacy: updates.privacy || current.privacy,
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Purpose-based privacy check in accordance with Section 34 of Master Execution Prompt
 */
export function canViewProfile(
  targetProfile: Profile,
  viewerUserId?: string,
  viewerRoles: Role[] = [],
  opts: {
    isConnected?: boolean;
    /**
     * The viewer belongs to an organization with a role that may review
     * candidates (ADR-032 `review_candidates`). A self-chosen `recruiter`
     * role alone does not open `recruiters_only` profiles (GAP-217, ADR-041).
     */
    hasHiringMembership?: boolean;
  } = {}
): boolean {
  // 1. Owner can always view own profile
  if (viewerUserId && viewerUserId === targetProfile.userId) {
    return true;
  }

  // 2. Platform Admin or Moderator can view for safety/compliance
  if (viewerRoles.includes('platform_admin') || viewerRoles.includes('moderator')) {
    return true;
  }

  // 3. Privacy policies
  switch (targetProfile.privacy) {
    case 'public':
      return true;
    case 'recruiters_only':
      return isVerifiedHiringViewer(viewerRoles, opts.hasHiringMembership);
    case 'connections_only':
      // An accepted connection, as for connections-only portfolio projects (C-29).
      return Boolean(opts.isConnected);
    case 'private':
      return false;
    default:
      return false;
  }
}

/**
 * A hiring account that may see recruiter-only data: the account has a hiring
 * role AND a membership with `review_candidates` in some organization
 * (GAP-217, ADR-041). Used by every recruiter-only privacy check.
 */
export function isVerifiedHiringViewer(
  viewerRoles: readonly string[],
  hasHiringMembership: boolean | undefined
): boolean {
  return (
    hasHiringMembership === true &&
    (viewerRoles.includes('recruiter') || viewerRoles.includes('hiring_manager'))
  );
}

export type ActivityVisibility = 'allowed' | 'profile_restricted' | 'activity_hidden';

/**
 * May the viewer read another person's activity score (C-26, CF-34)? The
 * profile's privacy applies first, as for the profile itself; then the
 * person's own "show activity" setting, which only the owner and
 * admins/moderators may override. Missing settings mean the default (shown).
 */
export function canViewActivity(params: {
  profile: Profile;
  settings?: { showActivity?: boolean };
  viewerUserId?: string;
  viewerRoles?: Role[];
  /** The viewer has an accepted connection with the profile owner (K-07). */
  isConnected?: boolean;
  /** See canViewProfile (GAP-217). */
  hasHiringMembership?: boolean;
}): ActivityVisibility {
  const { profile, settings, viewerUserId, viewerRoles = [] } = params;
  if (
    !canViewProfile(profile, viewerUserId, viewerRoles, {
      isConnected: params.isConnected,
      hasHiringMembership: params.hasHiringMembership,
    })
  )
    return 'profile_restricted';
  const privileged =
    viewerUserId === profile.userId ||
    viewerRoles.includes('platform_admin') ||
    viewerRoles.includes('moderator');
  if (!privileged && settings?.showActivity === false) return 'activity_hidden';
  return 'allowed';
}

/** The youngest a person may be to have an account (BR-272, SSOT §9.1). */
export const MINIMUM_AGE = 16;

/** Has somebody born on this YYYY-MM-DD date had their sixteenth birthday? Dates are UTC. */
export function isOldEnough(dateOfBirth: string, nowIso: string): boolean {
  const birthday = `${Number(dateOfBirth.slice(0, 4)) + MINIMUM_AGE}${dateOfBirth.slice(4)}`;
  return birthday <= nowIso.slice(0, 10);
}
