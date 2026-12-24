import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mayLeavePage } from '../hooks/useUnsavedChanges.js';

export interface CommandItem {
  label: string;
  path: string;
}

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: ReadonlyArray<CommandItem>;
}

/**
 * Go to a page by name (F-20): the search button in the bar, Ctrl+K or Cmd+K opens it,
 * typing filters, arrows move, Enter opens, Escape closes and gives focus back.
 * Over another dialog the keys do nothing: that dialog is answered first.
 */
export const CommandPalette: React.FC<CommandPaletteProps> = ({ open, onOpenChange, items }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);

  const matches = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return needle ? items.filter((i) => i.label.toLowerCase().includes(needle)) : items;
  }, [items, query]);

  const close = useCallback(() => {
    onOpenChange(false);
    returnTo.current?.focus();
  }, [onOpenChange]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'k') return;
      e.preventDefault();
      if (open) close();
      else if (!document.querySelector('[role="dialog"][aria-modal="true"]')) onOpenChange(true);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, close, onOpenChange]);

  // Before the palette is shown: later, it would wipe what a fast typist has entered.
  useLayoutEffect(() => {
    if (!open) return;
    returnTo.current = document.activeElement as HTMLElement | null;
    setQuery('');
    setActive(0);
    input.current?.focus();
  }, [open]);

  // Arrowing past the visible part of the list brings the option into view.
  useEffect(() => {
    if (open)
      document.getElementById(`command-option-${active}`)?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  if (!open) return null;

  const choose = (item: CommandItem | undefined) => {
    if (!item) return;
    if (!mayLeavePage()) return close();
    onOpenChange(false);
    navigate(item.path);
  };
  const move = (step: number) =>
    setActive((i) => (matches.length ? (i + step + matches.length) % matches.length : 0));

  return (
    <div
      role="presentation"
      className="palette"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Go to page"
        className="palette__box"
        data-testid="command-palette"
        data-closes-on-navigate
      >
        <input
          ref={input}
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls="command-palette-list"
          aria-activedescendant={matches[active] ? `command-option-${active}` : undefined}
          aria-label="Page name"
          placeholder="Page name"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            // Tab would leave the dialog; the list is reached with the arrows.
            const keys: Record<string, () => void> = {
              Escape: close,
              ArrowDown: () => move(1),
              ArrowUp: () => move(-1),
              Enter: () => choose(matches[active]),
              Tab: () => undefined,
            };
            const run = keys[e.key];
            if (!run) return;
            e.preventDefault();
            run();
          }}
          data-testid="command-palette-input"
        />
        <ul id="command-palette-list" role="listbox" aria-label="Pages" className="palette__list">
          {matches.length === 0 && (
            <li role="option" aria-selected="false">
              No pages match &quot;{query.trim()}&quot;.
            </li>
          )}
          {matches.map((item, i) => (
            <li
              key={item.path}
              id={`command-option-${i}`}
              role="option"
              aria-selected={i === active}
              data-testid="command-palette-option"
              onMouseEnter={() => setActive(i)}
              onClick={() => choose(item)}
            >
              {item.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
