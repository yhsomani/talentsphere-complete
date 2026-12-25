import { useCallback, useEffect, useRef, useState } from 'react';
import { apiJson, errorMessage } from '../lib/api.js';
import { ROWS_AT_A_TIME, useShownRows } from './useShownRows.js';

interface Paged<Item, Answer> {
  items: Item[];
  /** What the server said about the list, such as how many match. */
  answer: Answer;
}

/**
 * A long list that the server sends 50 rows at a time. `address` holds the
 * route with its search and filters, or null while it may not be asked yet;
 * when it changes, the rows on screen stay until the new ones arrive.
 */
export function usePagedList<Item extends { id: string }, Answer extends { total: number }>(
  name: string,
  address: string | null,
  itemsOf: (answer: Answer) => Item[]
) {
  const { rows, show } = useShownRows(name);
  const [list, setList] = useState<Paged<Item, Answer> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [moreBusy, setMoreBusy] = useState(false);
  const [moreError, setMoreError] = useState<string | null>(null);
  // Only the latest request may answer: a slow older one must not overwrite it.
  const latest = useRef(0);
  const loadedRows = useRef(0);
  const now = useRef({ rows, itemsOf });
  now.current = { rows, itemsOf };

  const page = useCallback(
    (number: number) => {
      const url = new URL(address ?? '', window.location.origin);
      url.searchParams.set('page', String(number));
      url.searchParams.set('limit', String(ROWS_AT_A_TIME));
      return apiJson<Answer>(url.pathname + url.search);
    },
    [address]
  );

  const load = useCallback(async () => {
    if (address === null) return;
    const request = ++latest.current;
    setBusy(true);
    setMoreBusy(false);
    setMoreError(null);
    try {
      // After Back, or a change to a row, every page the person had open.
      const pages = Math.ceil(now.current.rows / ROWS_AT_A_TIME);
      const answers = await Promise.all(Array.from({ length: pages }, (_, n) => page(n + 1)));
      if (request !== latest.current) return;
      loadedRows.current = pages * ROWS_AT_A_TIME;
      setList({ items: once(answers.flatMap(now.current.itemsOf)), answer: answers[0] });
      setError(null);
    } catch (err) {
      if (request === latest.current) setError(errorMessage(err));
    } finally {
      if (request === latest.current) setBusy(false);
    }
  }, [address, page]);

  useEffect(() => {
    void load();
  }, [load]);

  // Back to a visit of this same list that had more rows open.
  useEffect(() => {
    if (loadedRows.current > 0 && rows > loadedRows.current) void load();
  }, [rows, load]);

  const showMore = async () => {
    const request = ++latest.current;
    setMoreBusy(true);
    setMoreError(null);
    try {
      const answer = await page(rows / ROWS_AT_A_TIME + 1);
      if (request !== latest.current) return;
      setList((current) => ({
        items: once([...(current?.items ?? []), ...now.current.itemsOf(answer)]),
        answer,
      }));
      loadedRows.current = rows + ROWS_AT_A_TIME;
      show(rows + ROWS_AT_A_TIME);
    } catch (err) {
      if (request === latest.current) setMoreError(errorMessage(err));
    } finally {
      if (request === latest.current) setMoreBusy(false);
    }
  };

  return {
    items: list?.items ?? null,
    answer: list?.answer ?? null,
    error,
    busy,
    load,
    more: {
      rows,
      total: list?.answer.total ?? 0,
      // Not while another search loads: its rows would join those of this one.
      busy: busy || moreBusy,
      error: moreError,
      showMore,
    },
  };
}

/** A record that moved to the next page between two requests comes twice: keep one. */
function once<Item extends { id: string }>(items: Item[]): Item[] {
  return [...new Map(items.map((item) => [item.id, item])).values()];
}
