import React from 'react';
import { spacing } from '@talentsphere/ui';
import { Button } from './Button.js';
import { Notice } from './Notice.js';

export interface LoadErrorProps {
  message: React.ReactNode;
  /** Defaults to reloading the page, which re-runs every load on it. */
  onRetry?: () => void;
  /**
   * False for a failure a second try cannot fix (a record that does not exist,
   * or that belongs to someone else): the message stands alone and the page
   * offers its own way back. Defaults to true.
   */
  retryable?: boolean;
  'data-testid'?: string;
  style?: React.CSSProperties;
}

/** A failed load says what happened and, unless a retry cannot help, offers one action: try again. */
export const LoadError: React.FC<LoadErrorProps> = ({
  message,
  onRetry = () => window.location.reload(),
  retryable = true,
  style,
  'data-testid': testId = 'load-error',
}) => (
  <Notice tone="error" data-testid={testId} style={{ ...style }}>
    <span style={{ display: 'block', marginBottom: spacing.sm }}>{message}</span>
    {retryable && (
      <Button variant="outline" onClick={onRetry} data-testid="load-error-retry">
        Try again
      </Button>
    )}
  </Notice>
);
