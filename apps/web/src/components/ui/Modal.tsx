import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Button } from './Button.js';
import { CloseIcon } from './Icons.js';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: React.ReactNode;
  footer?: React.ReactNode;
  wide?: boolean;
  /** While true the dialog cannot be dismissed: a request must not outlive the form that reports it. */
  busy?: boolean;
  /** Typed input that closing would lose: Escape, the backdrop and the X ask first. */
  dirty?: boolean;
  children: React.ReactNode;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Focus moves in on open, cycles inside with Tab, and goes back to the control
 * that opened it on close.
 */
export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  description,
  footer,
  wide,
  busy = false,
  dirty = false,
  children,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const keepRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const [asking, setAsking] = useState(false);

  const requestClose = useCallback(() => {
    if (busy) return;
    if (dirty) setAsking(true);
    else onClose();
  }, [busy, dirty, onClose]);

  useEffect(() => {
    if (!isOpen || !dirty) setAsking(false);
  }, [isOpen, dirty]);

  useEffect(() => {
    if (asking) keepRef.current?.querySelector('button')?.focus();
  }, [asking]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        requestClose();
        return;
      }
      const panel = panelRef.current;
      if (e.key !== 'Tab' || !panel) return;
      const stops = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      const first = stops[0];
      const last = stops[stops.length - 1];
      const active = document.activeElement;
      const outside = active === panel || !panel.contains(active);
      if (!first || !last) {
        e.preventDefault();
        panel.focus();
      } else if (outside || active === (e.shiftKey ? first : last)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, requestClose]);

  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();
    return () => {
      // The control that opened the dialog may be gone (the row it sat in was
      // removed): the main region is a better place to land than the page top.
      if (opener?.isConnected) opener.focus?.();
      else document.getElementById('main-content')?.focus();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${id}-title`}
      aria-describedby={description ? `${id}-description` : undefined}
      onClick={(e) => {
        if (e.target === e.currentTarget) requestClose();
      }}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        className={`modal-panel${wide ? ' modal-panel--wide' : ''}`}
      >
        <div className="modal-head">
          <div>
            <h2 id={`${id}-title`}>{title}</h2>
            {description && <p id={`${id}-description`}>{description}</p>}
          </div>
          <button
            type="button"
            className="icon-btn modal-close"
            aria-label="Close dialog"
            aria-disabled={busy || undefined}
            onClick={requestClose}
          >
            <CloseIcon />
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {asking && (
          <div ref={keepRef} className="modal-discard" role="alert" data-testid="modal-discard">
            <p>Close without saving what you typed?</p>
            <div className="cluster">
              <Button
                size="sm"
                onClick={() => {
                  setAsking(false);
                  // This button goes away: stay in the dialog.
                  panelRef.current?.focus();
                }}
              >
                Keep editing
              </Button>
              <Button size="sm" variant="danger" onClick={onClose}>
                Discard
              </Button>
            </div>
          </div>
        )}
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>
  );
};
