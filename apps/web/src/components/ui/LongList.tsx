import React, { useEffect, useRef } from 'react';
import { ROWS_AT_A_TIME, useShownRows } from '../../hooks/useShownRows.js';
import { Button } from './Button.js';
import { Notice } from './Feedback.js';

interface LongListProps<T> extends Omit<React.ComponentPropsWithoutRef<'ul'>, 'children'> {
  /** Names this list among the lists of its page. */
  name: string;
  items: readonly T[];
  /** A row that must be drawn wherever it stands, such as the one just changed. */
  keep?: (item: T) => boolean;
  /** When the server holds the rest of the list (`usePagedList`). */
  more?: {
    rows: number;
    total: number;
    busy: boolean;
    error: string | null;
    showMore: () => Promise<void>;
  };
  children: (item: T) => React.ReactElement;
}

/**
 * A list of records that has no upper limit. It draws the first rows and adds
 * more on request: thousands at once freeze a phone. How far the person went is
 * kept with the page in the browser's history, so Back returns to the same row.
 */
export function LongList<T>({ name, items, keep, more, children, ...props }: LongListProps<T>) {
  const own = useShownRows(name);
  const rows = more ? more.rows : Math.max(own.rows, keep ? items.findIndex(keep) + 1 : 0);
  const total = more ? more.total : items.length;
  const left = total - rows;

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
    if (more) void more.showMore();
    else own.show(rows + ROWS_AT_A_TIME);
  };

  return (
    <>
      <ul {...props} ref={list}>
        {items.slice(0, rows).map(children)}
      </ul>
      {left > 0 && (
        <div className="more">
          <p className="row__meta">
            Showing {rows.toLocaleString()} of {total.toLocaleString()}
          </p>
          {more?.error && <Notice tone="error">Could not load more: {more.error}</Notice>}
          <Button onClick={showMore} loading={more?.busy} data-testid={`${name}-more`}>
            Show {Math.min(left, ROWS_AT_A_TIME)} more
          </Button>
        </div>
      )}
    </>
  );
}
