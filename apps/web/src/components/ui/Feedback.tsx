import React, { useEffect, useRef, useState } from 'react';
import { Button } from './Button.js';
import { AlertIcon, CheckIcon, StopIcon } from './Icons.js';

export interface NoticeProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: 'info' | 'success' | 'warning' | 'error';
  /**
   * Moves focus to the message when it appears, for an outcome whose own
   * control has gone or is far away. It also gets the message read out, which
   * a live region inserted already filled often does not.
   */
  takeFocus?: boolean;
}

/** The kind of message has a mark of its own: tint alone does not say it (WCAG 1.4.1). */
const TONE_ICON = { success: CheckIcon, warning: AlertIcon, error: StopIcon };

/** A message in the page. Errors interrupt a screen reader; the rest wait their turn. */
export const Notice: React.FC<NoticeProps> = ({
  tone = 'info',
  takeFocus = false,
  className,
  children,
  ...props
}) => {
  const ToneIcon = tone === 'info' ? null : TONE_ICON[tone];
  const ref = useRef<HTMLDivElement>(null);
  // Keyed on the words, not on `children`: JSX children are a new object on
  // every render and would pull focus back on each keystroke elsewhere.
  const words = typeof children === 'string' ? children : null;
  useEffect(() => {
    if (takeFocus) ref.current?.focus();
  }, [takeFocus, words]);
  return (
    <div
      ref={ref}
      tabIndex={takeFocus ? -1 : undefined}
      role={tone === 'error' ? 'alert' : 'status'}
      {...props}
      className={`notice notice--${tone}${className ? ` ${className}` : ''}`}
    >
      {ToneIcon && <ToneIcon size={18} />}
      {children}
    </div>
  );
};

export interface LoadErrorProps {
  message: React.ReactNode;
  /**
   * Repeat only the load that failed: the default reloads the page and loses
   * anything typed. A returned promise keeps the button busy until it settles.
   */
  onRetry?: () => unknown;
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
}) => {
  const [retrying, setRetrying] = useState(false);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  const retry = async () => {
    setRetrying(true);
    try {
      await onRetry();
    } finally {
      if (mounted.current) setRetrying(false);
    }
  };
  return (
    <Notice tone="error" data-testid={testId}>
      <div>{message}</div>
      {retryable && (
        <Button size="sm" loading={retrying} onClick={retry} data-testid="load-error-retry">
          Try again
        </Button>
      )}
    </Notice>
  );
};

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
