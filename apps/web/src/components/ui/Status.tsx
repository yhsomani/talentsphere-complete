import React from 'react';
import { applicationStatusLabel, jobStatusLabel } from '../../lib/format.js';

type Kind = 'open' | 'active' | 'done' | 'stopped' | 'flag';

const APPLICATION: Record<string, Kind> = {
  submitted: 'open',
  in_review: 'active',
  shortlisted: 'active',
  interviewing: 'active',
  offered: 'flag',
  hired: 'done',
  rejected: 'stopped',
  withdrawn: 'stopped',
  expired: 'stopped',
};
const JOB: Record<string, Kind> = {
  draft: 'open',
  published: 'done',
  paused: 'active',
  closed: 'stopped',
  archived: 'stopped',
};

export const Status: React.FC<
  React.HTMLAttributes<HTMLSpanElement> & { tone?: Kind; children: React.ReactNode }
> = ({ tone = 'open', className, ...props }) => (
  <span {...props} className={`status status--${tone}${className ? ` ${className}` : ''}`} />
);

/** The same word for a status on the candidate's side and the employer's. */
export const RecordStatus: React.FC<{
  kind: 'application' | 'job';
  status: string;
  'data-testid'?: string;
}> = ({ kind, status, ...rest }) => (
  <Status tone={(kind === 'application' ? APPLICATION : JOB)[status] ?? 'open'} {...rest}>
    {kind === 'application' ? applicationStatusLabel(status) : jobStatusLabel(status)}
  </Status>
);
