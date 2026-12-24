/**
 * How long records are kept (owner decision 2026-12-24, ADR-056, BR-277 to
 * BR-281). The hourly privacy sweep of the API applies these limits.
 */

/** Sign-in history (BR-277). */
export const SIGN_IN_HISTORY_DAYS = 90;
/** Admin, account-security and hiring audit entries (BR-278). */
export const AUDIT_LOG_YEARS = 2;
/** A confirmed or undone import, counted from the confirmation or the undo (BR-279). */
export const FINISHED_IMPORT_DAYS = 30;
/** The words of a reporter and an appellant, counted from the end of the case (BR-280). */
export const CASE_TEXT_YEARS = 1;
/** Events of the payment provider: a yearly plan and a month for disputes (BR-281). */
export const PAYMENT_EVENT_MONTHS = 13;

export function daysBefore(nowIso: string, days: number): string {
  return new Date(Date.parse(nowIso) - days * 24 * 60 * 60 * 1000).toISOString();
}

/** The same day of an earlier month, or that month's last day when it is shorter. */
export function monthsBefore(nowIso: string, months: number): string {
  const date = new Date(nowIso);
  const day = date.getUTCDate();
  date.setUTCMonth(date.getUTCMonth() - months);
  if (date.getUTCDate() !== day) date.setUTCDate(0);
  return date.toISOString();
}

export function yearsBefore(nowIso: string, years: number): string {
  const date = new Date(nowIso);
  date.setUTCFullYear(date.getUTCFullYear() - years);
  return date.toISOString();
}
