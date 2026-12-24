import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Button } from './Button.js';

/** Rows drawn at first, and added by each "Show more". */
export const ROWS_AT_A_TIME = 50;

type ShownRows = Record<string, number>;
const savedRows = (): ShownRows => window.history.state?.shownRows ?? {};

interface LongListProps<T> extends Omit<React.ComponentPropsWithoutRef<'ul'>, 'children'> {
  /** Names this list among the lists of its page. */
  name: string;
  items: readonly T[];
  /** A row that must be drawn wherever it stands, such as the one just changed. */
  keep?: (item: T) => boolean;
  children: (item: T) => React.ReactElement;
}

/**
 * A list of records that has no upper limit. It draws the first rows and adds
 * more on request: thousands at once freeze a phone. How far the person went is
 * kept with the page in the browser's history, so Back returns to the same row.
 */
export function LongList<T>({ name, items, keep, children, ...props }: LongListProps<T>) {
  const { key } = useLocation();
  const [asked, setAsked] = useState({ key, rows: 0 });
  // Another address, such as a changed filter, starts at the top again.
  const rows = Math.max(
    ROWS_AT_A_TIME,
    (asked.key === key && asked.rows) || (savedRows()[name] ?? 0),
    keep ? items.findIndex(keep) + 1 : 0
  );
  const left = items.length - rows;

  const list = useRef<HTMLUListElement>(null);
  const firstNew = useRef<number | null>(null);
  useEffect(() => {
    if (firstNew.current === null) return;
    // The button moved down past the new rows: continue at the first of them.
    const row = list.current?.children[firstNew.current] as HTMLElement | undefined;
    firstNew.current = null;
    row?.setAttribute('tabindex', '-1');
    row?.focus({ preventScroll: true });
  }, [rows]);

  const showMore = () => {
    firstNew.current = rows;
    const next = rows + ROWS_AT_A_TIME;
    window.history.replaceState(
      { ...window.history.state, shownRows: { ...savedRows(), [name]: next } },
      ''
    );
    setAsked({ key, rows: next });
  };

  return (
    <>
      <ul {...props} ref={list}>
        {items.slice(0, rows).map(children)}
      </ul>
      {left > 0 && (
        <div className="more">
          <p className="row__meta">
            Showing {rows.toLocaleString()} of {items.length.toLocaleString()}
          </p>
          <Button onClick={showMore} data-testid={`${name}-more`}>
            Show {Math.min(left, ROWS_AT_A_TIME)} more
          </Button>
        </div>
      )}
    </>
  );
}
