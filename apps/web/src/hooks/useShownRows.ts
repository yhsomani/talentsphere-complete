import { useCallback, useState } from 'react';
import { useLocation } from 'react-router-dom';

/** Rows shown at first, and added by each "Show more". */
export const ROWS_AT_A_TIME = 50;

type ShownRows = Record<string, number>;
const savedRows = (): ShownRows => window.history.state?.shownRows ?? {};

/**
 * How many rows of a long list the person has asked for. It is kept with the
 * page in the browser's history, so Back returns to the same row.
 */
export function useShownRows(name: string) {
  const { key } = useLocation();
  const [asked, setAsked] = useState({ key, rows: 0 });
  // Another address, such as a changed filter, starts at the top again.
  const rows = Math.max(
    ROWS_AT_A_TIME,
    (asked.key === key && asked.rows) || (savedRows()[name] ?? 0)
  );
  const show = useCallback(
    (next: number) => {
      window.history.replaceState(
        { ...window.history.state, shownRows: { ...savedRows(), [name]: next } },
        ''
      );
      setAsked({ key, rows: next });
    },
    [key, name]
  );
  return { rows, show };
}
