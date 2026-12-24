/**
 * Where sign-in goes: an address of this site from `?return=`, or the dashboard.
 * The browser's own reading decides, because it takes a backslash for a slash and
 * drops tabs, so `/\host` is another site although it starts with one slash.
 */
export function resolveReturnPath(value: string | null, origin: string): string {
  try {
    const url = new URL(value ?? '', origin);
    if (value?.startsWith('/') && url.origin === origin) {
      return `${url.pathname}${url.search}${url.hash}`;
    }
  } catch {
    // Not an address.
  }
  return '/dashboard';
}
