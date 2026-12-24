export type ProfileVisibility = 'public' | 'connections_only' | 'recruiters_only' | 'private';

const OPTIONS: ReadonlyArray<{ value: ProfileVisibility; label: string }> = [
  { value: 'public', label: 'Anyone' },
  { value: 'connections_only', label: 'Only my connections' },
  { value: 'recruiters_only', label: 'Only people hiring on TalentSphere' },
  { value: 'private', label: 'Only me' },
];

/**
 * Who a person may choose to show their profile to. Connections are not in the
 * first release (ADR-051), so that choice appears only for someone who already
 * made it: hiding it from them would show a wrong value and change it on save.
 */
export const visibilityOptions = (saved: ProfileVisibility | undefined) =>
  OPTIONS.filter((o) => o.value !== 'connections_only' || saved === 'connections_only');

export type DirectMessages = 'everyone' | 'connections_only' | 'none';

// Nobody outside a job application can start a conversation while connections
// are not in the release, so "everyone" is described as what it allows. An open
// application overrides the choice (assertRecipientAcceptsMessages, packages/domain).
const MESSAGE_OPTIONS: ReadonlyArray<{ value: DirectMessages; label: string }> = [
  { value: 'everyone', label: 'Hiring contacts' },
  { value: 'connections_only', label: 'Only people I am connected with' },
  { value: 'none', label: 'Nobody' },
];

/** Who may send messages; the connections choice follows the rule above (GAP-353). */
export const messageOptions = (saved: DirectMessages | undefined) =>
  MESSAGE_OPTIONS.filter((o) => o.value !== 'connections_only' || saved === 'connections_only');
