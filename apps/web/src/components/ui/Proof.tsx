import React from 'react';

/** Server badge tier (packages/domain work-history-graph). */
export type BadgeTier = 'none' | 'bronze' | 'silver' | 'gold';

/** How far a claim is confirmed: not made yet, only said, confirmed in part, vouched for. */
export type ProofLevel = 'none' | 'said' | 'part' | 'full';

export const proofLevelFor = (tier: BadgeTier): ProofLevel =>
  tier === 'none' ? 'said' : tier === 'bronze' ? 'part' : 'full';

/** The mark for a skill, from the strongest record behind it. */
export const skillProof = (shown: boolean, strongestRung: string | null): ProofLevel =>
  !shown ? 'none' : strongestRung && strongestRung !== 'unverified' ? 'part' : 'said';

export const TIER_LABEL: Record<BadgeTier, string> = {
  none: 'Unverified',
  bronze: 'Bronze tier',
  silver: 'Silver tier',
  gold: 'Gold tier',
};

/**
 * What a tier means to someone deciding on a person. A bronze role may rest on a
 * work email or on one reference, so it does not say which; silver and gold always
 * include a reference.
 */
export const TIER_MEANING: Record<BadgeTier, string> = {
  none: 'Nothing confirmed yet',
  bronze: 'Partly confirmed',
  silver: 'Vouched for by someone they worked with',
  gold: 'Vouched for by someone they worked with',
};

/**
 * An open dashed box, an empty box, a ticked box, a box ticked twice. The
 * drawing differs, not only the colour, and words always stand beside it.
 */
export const ProofMark: React.FC<{ level: ProofLevel; size?: number }> = ({ level, size = 20 }) => (
  <svg
    className="proof__mark"
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M2 2h16v16H2z" strokeDasharray={level === 'none' ? '3 2.6' : undefined} />
    {level === 'part' && <path d="m5.5 10.5 3 3 6-7" />}
    {level === 'full' && <path d="m4.5 8 2.5 2.5 5-5.5M8 13.5l2 2L15.5 9" />}
  </svg>
);

export interface ClaimProps extends React.HTMLAttributes<HTMLElement> {
  level: ProofLevel;
  /** What stands on the proof side of the perforation. */
  proof: React.ReactNode;
  proofTitle: React.ReactNode;
  as?: 'li' | 'div' | 'article';
}

/** A record with its proof beside it: the product's one signature element. */
export const Claim: React.FC<ClaimProps> = ({
  level,
  proof,
  proofTitle,
  as: Tag = 'div',
  className,
  children,
  ...props
}) => (
  <Tag {...props} className={`claim${className ? ` ${className}` : ''}`}>
    <div className="claim__said">{children}</div>
    <div className="claim__proof" data-level={level}>
      <div className="proof__title">
        <ProofMark level={level} />
        <span>{proofTitle}</span>
      </div>
      <div className="proof__body">{proof}</div>
    </div>
  </Tag>
);
