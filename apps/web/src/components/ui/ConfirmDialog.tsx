import React from 'react';
import { Button } from './Button.js';
import { Notice } from './Feedback.js';
import { Modal } from './Modal.js';

export interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  /** Names the action, never just "OK". */
  confirmLabel: string;
  cancelLabel?: string;
  /** For actions that delete, block or end something. */
  danger?: boolean;
  busy?: boolean;
  /** A failed attempt is reported here, where the person can try again. */
  error?: string | null;
  onConfirm: () => void;
  onClose: () => void;
  /** What will happen, and whether it can be taken back. */
  children: React.ReactNode;
}

/** Asked before anything that cannot be undone (M-17, UI_UX_DESIGN_SYSTEM.md). */
export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  title,
  confirmLabel,
  cancelLabel = 'Cancel',
  danger = false,
  busy = false,
  error,
  onConfirm,
  onClose,
  children,
}) => (
  <Modal
    isOpen={isOpen}
    onClose={onClose}
    title={title}
    busy={busy}
    footer={
      <>
        <Button onClick={onClose} disabled={busy} data-testid="confirm-cancel">
          {cancelLabel}
        </Button>
        <Button
          variant={danger ? 'danger' : 'primary'}
          loading={busy}
          onClick={onConfirm}
          data-testid="confirm-accept"
        >
          {confirmLabel}
        </Button>
      </>
    }
  >
    {error && (
      <Notice tone="error" className="gap-below" data-testid="confirm-error">
        {error}
      </Notice>
    )}
    {children}
  </Modal>
);
