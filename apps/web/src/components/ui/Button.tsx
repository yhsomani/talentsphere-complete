import React from 'react';
import { Link } from 'react-router-dom';

/** `quiet-danger` starts something that takes away: it opens the question, `danger` answers it. */
export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'quiet' | 'quiet-danger';

interface Look {
  /** One primary action per view; everything else is secondary or quiet. */
  variant?: ButtonVariant;
  size?: 'sm' | 'md';
  full?: boolean;
}

const classes = ({ variant = 'secondary', size = 'md', full }: Look, extra?: string) =>
  [
    'btn',
    variant === 'quiet-danger' && 'btn--quiet',
    variant !== 'secondary' && `btn--${variant}`,
    size === 'sm' && 'btn--sm',
    full && 'btn--full',
    extra,
  ]
    .filter(Boolean)
    .join(' ');

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, Look {
  loading?: boolean;
}

/**
 * While its request runs the button is `aria-disabled` and ignores clicks,
 * which also stops a double submit. It is not natively `disabled`: the browser
 * would drop keyboard focus to the page and never give it back.
 */
export const Button: React.FC<ButtonProps> = ({
  variant,
  size,
  full,
  loading = false,
  disabled,
  className,
  onClick,
  type = 'button',
  children,
  ...props
}) => (
  <button
    type={type}
    disabled={disabled}
    aria-disabled={loading && !disabled ? true : undefined}
    aria-busy={loading || undefined}
    {...props}
    className={classes({ variant, size, full }, className)}
    onClick={loading ? (event) => event.preventDefault() : onClick}
  >
    {loading && <span className="btn__busy" aria-hidden="true" />}
    {children}
  </button>
);

export interface ButtonLinkProps extends React.ComponentPropsWithoutRef<typeof Link>, Look {}

/** Navigation that needs a button's weight: a real link, never a button inside one. */
export const ButtonLink: React.FC<ButtonLinkProps> = ({
  variant,
  size,
  full,
  className,
  ...props
}) => <Link {...props} className={classes({ variant, size, full }, className)} />;
