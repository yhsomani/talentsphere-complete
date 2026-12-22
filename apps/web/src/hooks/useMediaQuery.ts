import { useSyncExternalStore } from 'react';

/** Whether a media query matches now. For content that is loaded only where it is shown. */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (changed) => {
      const list = window.matchMedia(query);
      list.addEventListener('change', changed);
      return () => list.removeEventListener('change', changed);
    },
    () => window.matchMedia(query).matches,
    () => false
  );
}
