import React from 'react';
import { Button } from './Button.js';

export interface NoticeProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: 'info' | 'success' | 'warning' | 'error';
}

/** A message in the page. Errors interrupt a screen reader; the rest wait their turn. */
export const Notice: React.FC<NoticeProps> = ({ tone = 'info', className, ...props }) => (
  <div
    role={tone === 'error' ? 'alert' : 'status'}
    {...props}
    className={`notice notice--${tone}${className ? ` ${className}` : ''}`}
  />
);

export interface LoadErrorProps {
  message: React.ReactNode;
  /** Defaults to reloading the page, which repeats every load on it. */
  onRetry?: () => void;
  /** False when a second try cannot help, for example a record that does not exist. */
  retryable?: boolean;
  'data-testid'?: string;
}

/** A failed load says what happened and offers one way forward. */
export const LoadError: React.FC<LoadErrorProps> = ({
  message,
  onRetry = () => window.location.reload(),
  retryable = true,
  'data-testid': testId = 'load-error',
}) => (
  <Notice tone="error" data-testid={testId}>
    <div>{message}</div>
    {retryable && (
      <Button size="sm" onClick={onRetry} data-testid="load-error-retry">
        Try again
      </Button>
    )}
  </Notice>
);

export interface EmptyProps {
  title: string;
  /** Heading level, so the page outline never skips one. */
  as?: 'h2' | 'h3';
  children?: React.ReactNode;
  action?: React.ReactNode;
  'data-testid'?: string;
}

/** Nothing here yet: what would be here, and how to put it there. */
export const Empty: React.FC<EmptyProps> = ({
  title,
  as: Heading = 'h2',
  children,
  action,
  'data-testid': testId = 'empty-state',
}) => (
  <div className="empty" data-testid={testId}>
    <Heading>{title}</Heading>
    {children && <p>{children}</p>}
    {action && <div className="empty__action cluster">{action}</div>}
  </div>
);

/**
 * Holds the space of what is loading, so the page does not jump: one line for
 * `rows={1}`, three lines for each row otherwise.
 */
export const Loading: React.FC<{ label: string; rows?: number; 'data-testid'?: string }> = ({
  label,
  rows = 3,
  ...rest
}) => (
  <div role="status" aria-busy="true" {...rest}>
    <span className="sr-only">{label}</span>
    <div className="skeleton" aria-hidden="true">
      {Array.from({ length: rows === 1 ? 1 : rows * 3 }, (_, i) => (
        <span key={i} />
      ))}
    </div>
  </div>
);
