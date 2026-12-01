/**
 * The API labels every response whose data does not survive a server restart
 * with `x-talentsphere-durability: ephemeral` (ADR-015, durability.ts). The
 * web app reads that label on every API call and tells the person once per
 * page (GAP-060, DurabilityNotice), so no screen can quietly lose what they
 * entered.
 */
export const DURABILITY_HEADER = 'x-talentsphere-durability';
export const EPHEMERAL_RESPONSE_EVENT = 'talentsphere:ephemeral-response';

export interface EphemeralResponseDetail {
  /** The page the request was made from; a late answer must not mark the next page. */
  pathname: string;
}

/** Announces an ephemeral response made from `pathname`. */
export function reportDurability(res: Response, pathname: string): void {
  if (typeof window === 'undefined') return;
  if (!res.ok || res.headers.get(DURABILITY_HEADER) !== 'ephemeral') return;
  window.dispatchEvent(
    new CustomEvent<EphemeralResponseDetail>(EPHEMERAL_RESPONSE_EVENT, { detail: { pathname } })
  );
}
