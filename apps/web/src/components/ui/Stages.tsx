import React from 'react';
import { ACTIVE_APPLICATION_STATUSES } from '../../lib/types.js';

/** Short names for the stages a company moves an application through, in order. */
export const STAGE_NAMES: Record<string, string> = {
  submitted: 'Sent',
  in_review: 'In review',
  shortlisted: 'Shortlist',
  interviewing: 'Interview',
  offered: 'Offer',
};

/** One application's journey. The status beside it says the same in words. */
export const StageTrack: React.FC<{ status: string; compact?: boolean }> = ({
  status,
  compact,
}) => {
  const reached = ACTIVE_APPLICATION_STATUSES.indexOf(status);
  return (
    <div className={`track${compact ? ' track--compact' : ''}`} aria-hidden="true">
      {ACTIVE_APPLICATION_STATUSES.map((stage, i) => (
        <div key={stage} data-reached={i <= reached} data-current={i === reached}>
          {!compact && <span>{STAGE_NAMES[stage]}</span>}
        </div>
      ))}
    </div>
  );
};

/** At most this many lines stand for one stage; beyond it they are in proportion. */
const MOST_LINES = 30;

/** How many applicants stand at each stage: the count, and a line for each of them. */
export const StageCounts: React.FC<{
  count: (status: string) => number;
  label: string;
  toReviewTestId?: string;
}> = ({ count, label, toReviewTestId }) => {
  const counts = ACTIVE_APPLICATION_STATUSES.map(count);
  const perLine = Math.max(1, Math.max(...counts) / MOST_LINES);
  return (
    <ul className="stages" aria-label={label}>
      {ACTIVE_APPLICATION_STATUSES.map((stage, i) => (
        <li key={stage}>
          <span className="stages__name">
            {stage === 'submitted' ? 'To review' : STAGE_NAMES[stage]}
          </span>
          <strong data-testid={i === 0 ? toReviewTestId : undefined}>{counts[i]}</strong>
          <span className="stages__lines" aria-hidden="true">
            {Array.from({ length: Math.ceil(counts[i]! / perLine) }, (_, n) => (
              <span key={n} />
            ))}
          </span>
        </li>
      ))}
    </ul>
  );
};
