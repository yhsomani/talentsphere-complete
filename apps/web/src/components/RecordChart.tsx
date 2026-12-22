import React, { useState } from 'react';
import { Avatar } from './ui/index.js';

export interface ChartRole {
  id: string;
  title: string;
  companyName: string;
  startDate: string;
  endDate?: string | null;
  isCurrent?: boolean;
  verificationScore: number;
}

/** Fine enough to read as a skyline, coarse enough to stay sharp at 320px. */
const SLICES = 96;

const time = (date: string) => new Date(date).getTime();
const year = (at: number) => new Date(at).getUTCFullYear();

/** The picture covers at least this long, so that a role begun last week is a sliver, not a wall. */
const SHORTEST = 3 * 365 * 24 * 60 * 60 * 1000;
/** Two lines, because a phone draws every other one. */
const FEWEST_LINES = 2;

/**
 * A career as one picture: a line for each slice of time, as tall as the role
 * held then is proven (the server's score, out of 100). Time without a role
 * stays empty. Where roles overlap, the chosen one stands in front.
 * The two rules are the real thresholds: a confirmed work email gives 40, a
 * manager's reference takes it to 70. While nothing is proven the picture is
 * lower. The buttons below say the same in words, so the drawing itself is
 * hidden from screen readers.
 */
export const RecordChart: React.FC<{
  roles: ReadonlyArray<ChartRole>;
  /** Names the group of roles for screen readers. */
  label: string;
  /** Today; the landing page's example fixes it so that the picture never changes. */
  now?: number;
}> = ({ roles, label, now = Date.now() }) => {
  const [chosen, setChosen] = useState<string | null>(null);
  const ordered = [...roles].sort((a, b) => time(b.startDate) - time(a.startDate));
  const selected = ordered.find((r) => r.id === chosen) ?? ordered[0];
  if (!selected) return null;

  const to = Math.max(now, ...ordered.map((r) => (r.endDate ? time(r.endDate) : now)));
  const from = Math.min(to - SHORTEST, ...ordered.map((r) => time(r.startDate)));
  const span = to - from;
  const lineAt = (at: number) => Math.round(((at - from) / span) * SLICES);
  /** The first line of a role and the one after its last; however short, it has some. */
  const linesOf = (r: ChartRole): [number, number] => {
    const first = Math.min(lineAt(time(r.startDate)), SLICES - FEWEST_LINES);
    return [first, Math.max(first + FEWEST_LINES, lineAt(r.endDate ? time(r.endDate) : now))];
  };
  // Roles can overlap: the chosen one stands in front, then the best proven.
  const front = [...ordered].sort(
    (a, b) =>
      Number(b.id === selected.id) - Number(a.id === selected.id) ||
      b.verificationScore - a.verificationScore
  );
  const slices = Array.from({ length: SLICES }, (_, i) =>
    front.find((r) => {
      const [first, end] = linesOf(r);
      return first <= i && i < end;
    })
  );
  const [first, end] = linesOf(selected);
  const place = ((first + end) / 2 / SLICES) * 100;
  const years = [from, from + span / 3, from + (span * 2) / 3, to].map(year);

  return (
    <div className="record">
      <div
        className="record__plot"
        data-low={roles.every((r) => r.verificationScore === 0) || undefined}
        aria-hidden="true"
      >
        <span className="record__rule" style={{ bottom: '70%' }}>
          Manager 70
        </span>
        <span className="record__rule" style={{ bottom: '40%' }}>
          Work email 40
        </span>
        <div className="record__lines">
          {slices.map((role, i) => (
            <span
              key={i}
              data-kind={!role ? 'gap' : role.verificationScore > 0 ? 'proven' : 'said'}
              data-on={role?.id === selected.id}
              style={{ height: role ? `${Math.max(9, role.verificationScore)}%` : undefined }}
              onClick={role ? () => setChosen(role.id) : undefined}
            />
          ))}
        </div>
        <span
          className="record__tip"
          style={{ left: `${place}%`, bottom: `${Math.max(9, selected.verificationScore)}%` }}
        >
          {selected.verificationScore}
        </span>
      </div>
      <div className="record__years" aria-hidden="true">
        {years.map((y, i) => (
          <span key={i}>{y === years[i - 1] ? '' : y}</span>
        ))}
      </div>
      <div className="record__roles" role="group" aria-label={label} data-testid="record-roles">
        {ordered.map((role) => (
          <button
            key={role.id}
            type="button"
            aria-pressed={role.id === selected.id}
            onClick={() => setChosen(role.id)}
          >
            <Avatar name={role.companyName} square />
            <span className="record__name">
              <strong>{role.title}</strong>
              <span>{role.companyName}</span>
            </span>
            <span className="record__score">
              {role.verificationScore}
              <small>/100</small>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
