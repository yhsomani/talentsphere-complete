import React from 'react';
import { Link } from 'react-router-dom';

export interface PageProps {
  title: React.ReactNode;
  lead?: React.ReactNode;
  /** A short quiet line above the title, instead of a lead below it. */
  eyebrow?: React.ReactNode;
  actions?: React.ReactNode;
  back?: { to: string; label: string };
  /** `narrow` for one column of reading, `form` for a single short form. */
  width?: 'full' | 'narrow' | 'form';
  children: React.ReactNode;
}

/** Every page: its name, what it is for, its main action, then the work. */
export const Page: React.FC<PageProps> = ({
  title,
  lead,
  eyebrow,
  actions,
  back,
  width = 'full',
  children,
}) => (
  <div className={`page${width === 'full' ? '' : ` page--${width}`}`}>
    {back && (
      <Link to={back.to} className="back">
        {back.label}
      </Link>
    )}
    <div className="page-head">
      <div className="page-head__text">
        {eyebrow && <div className="page-head__eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        {lead && <div className="page-head__lead">{lead}</div>}
      </div>
      {actions && <div className="page-head__actions">{actions}</div>}
    </div>
    {children}
  </div>
);

export interface SectionProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  title: React.ReactNode;
  lead?: React.ReactNode;
  actions?: React.ReactNode;
  /** Heading beside the content on wide screens. For forms and settings, not long lists. */
  split?: boolean;
  first?: boolean;
  headingId?: string;
}

export const Section: React.FC<SectionProps> = ({
  title,
  lead,
  actions,
  split,
  first,
  headingId,
  className,
  children,
  ...props
}) => (
  <section
    {...props}
    className={['sec', split && 'sec--split', first && 'sec--first', className]
      .filter(Boolean)
      .join(' ')}
  >
    <div className={`sec__head${actions && !split ? ' spread' : ''}`}>
      <div>
        <h2 id={headingId} tabIndex={headingId ? -1 : undefined}>
          {title}
        </h2>
        {lead && <p>{lead}</p>}
      </div>
      {actions && <div className={split ? 'gap-above' : undefined}>{actions}</div>}
    </div>
    <div className="sec__body">{children}</div>
  </section>
);

export interface RowProps extends React.LiHTMLAttributes<HTMLLIElement> {
  /** Status, figures or actions, on the right when there is room. */
  side?: React.ReactNode;
}

/** One record in a list. */
export const Row: React.FC<RowProps> = ({ side, children, className, ...props }) => (
  <li {...props} className={`row${side ? ' row--side' : ''}${className ? ` ${className}` : ''}`}>
    <div className="row__main">{children}</div>
    {side && <div className="row__side">{side}</div>}
  </li>
);

/** Label and value pairs. Empty values are left out, never shown as a dash. */
export const Facts: React.FC<{
  items: ReadonlyArray<{ label: string; value: React.ReactNode; testId?: string }>;
  figures?: boolean;
}> = ({ items, figures }) => (
  <dl className={`facts${figures ? ' facts--figures' : ''}`}>
    {items
      .filter((i) => i.value !== null && i.value !== undefined && i.value !== '')
      .map((i) => (
        <div key={i.label}>
          <dt>{i.label}</dt>
          <dd data-testid={i.testId}>{i.value}</dd>
        </div>
      ))}
  </dl>
);
