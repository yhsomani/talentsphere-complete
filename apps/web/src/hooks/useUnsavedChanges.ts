import { useEffect } from 'react';

const QUESTION = 'Leave this page? What you typed has not been saved.';

/**
 * While `dirty`, asks before a reload, a closed tab or a followed link throws
 * typed input away (M-56, UI_UX_DESIGN_SYSTEM.md). The browser's Back button is not covered:
 * the app's router cannot block it.
 */
export function useUnsavedChanges(dirty: boolean) {
  useEffect(() => {
    if (!dirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const link = (e.target as Element | null)?.closest?.('a[href]');
      const href = link?.getAttribute('href');
      if (!href?.startsWith('/') || link?.getAttribute('target') === '_blank') return;
      if (window.confirm(QUESTION)) return;
      e.preventDefault();
      e.stopPropagation();
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    // Capture on the document, so it runs before the router's own handler.
    document.addEventListener('click', onClick, true);
    return () => {
      window.removeEventListener('beforeunload', onBeforeUnload);
      document.removeEventListener('click', onClick, true);
    };
  }, [dirty]);
}
