import { useCallback, useRef, useState } from 'react';

/**
 * Which of a page's actions are running, one key each (for example
 * `accept:<id>`). A second run of a key already in flight is ignored, so a
 * double click sends one request, and the button that was pressed is the one
 * that shows it. Other rows stay usable.
 */
export function useAction() {
  const running = useRef(new Set<string>());
  const [pending, setPending] = useState<ReadonlySet<string>>(() => new Set<string>());

  const run = useCallback(async (key: string, action: () => Promise<void>): Promise<void> => {
    if (running.current.has(key)) return;
    running.current.add(key);
    setPending(new Set(running.current));
    try {
      await action();
    } finally {
      running.current.delete(key);
      setPending(new Set(running.current));
    }
  }, []);

  const isPending = useCallback((key: string) => pending.has(key), [pending]);

  return { run, isPending };
}
