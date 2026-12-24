import { useLayoutEffect, useRef } from 'react';

/** How long a page gets to load its content before Back stops waiting for it. */
const PATIENCE_MS = 5000;

/**
 * Back and Forward return to where the person was. The browser tries this at
 * once, when a page here still shows "Loading…" and is too short, so it ends at
 * the top. This waits until the content is tall enough again, or until the
 * person starts to scroll or type. `entry` is the key of the history entry.
 */
export function useScrollMemory(entry: string, returning: boolean): void {
  const positions = useRef(new Map<string, number>());
  // A layout effect: the page before must not record what its removal does.
  useLayoutEffect(() => {
    const known = positions.current;
    let target = returning ? known.get(entry) : undefined;
    const remember = () => {
      if (target === undefined) known.set(entry, window.scrollY);
    };
    const giveUp = () => {
      target = undefined;
      grown.disconnect();
    };
    const grown = new ResizeObserver(() => {
      if (target === undefined) return;
      if (document.documentElement.scrollHeight - window.innerHeight < target) return;
      window.scrollTo(0, target);
      giveUp();
    });
    const patience = window.setTimeout(giveUp, PATIENCE_MS);
    if (target !== undefined) grown.observe(document.body);
    window.addEventListener('scroll', remember, { passive: true });
    // The press that leaves the page can come before the scroll event of the same frame.
    const takeOver = () => {
      giveUp();
      remember();
    };
    const own = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;
    own.forEach((type) => window.addEventListener(type, takeOver, { passive: true }));
    return () => {
      window.clearTimeout(patience);
      grown.disconnect();
      window.removeEventListener('scroll', remember);
      own.forEach((type) => window.removeEventListener(type, takeOver));
    };
  }, [entry, returning]);
}
