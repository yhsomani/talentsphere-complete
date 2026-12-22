import React from 'react';
import { ButtonLink, CheckIcon } from './ui/index.js';

export interface Step {
  done: boolean;
  title: string;
  detail: string;
  to: string;
  action: string;
}

/**
 * The one thing to do next, from the account's real data. The first open step
 * is open and carries the button; the others stay in view as a short list.
 * When every step is done, `after` says what is waiting instead.
 */
export const NextMove: React.FC<{
  steps: Step[];
  after: { title: string; detail: string; to: string; action: string };
}> = ({ steps, after }) => {
  const done = steps.filter((s) => s.done).length;
  const next = steps.findIndex((s) => !s.done);
  return (
    <section className="sec move" aria-labelledby="next-move">
      <div className="spread">
        <h2 id="next-move">{next < 0 ? 'You’re all set' : 'Next step'}</h2>
        <p className="row__meta">
          {done} of {steps.length} done
        </p>
      </div>
      <div className="move__bar" aria-hidden="true">
        {steps.map((s, i) => (
          <span key={s.title} data-done={i < done} />
        ))}
      </div>
      {next < 0 && (
        <div className="move__now">
          <h3>{after.title}</h3>
          <p>{after.detail}</p>
          <ButtonLink to={after.to} variant="primary" size="sm">
            {after.action}
          </ButtonLink>
        </div>
      )}
      <ol className="steps" data-testid="next-steps">
        {steps.map((step, i) => (
          <li
            key={step.title}
            data-testid={`step-${i + 1}`}
            data-done={step.done}
            className={i === next ? 'move__now' : undefined}
          >
            {i !== next && (
              <span className="steps__mark" aria-hidden="true">
                {step.done && <CheckIcon size={12} />}
              </span>
            )}
            <h3>
              {step.title}
              {step.done && <span className="sr-only"> (done)</span>}
            </h3>
            {i === next && <p>{step.detail}</p>}
            {!step.done && (
              <ButtonLink to={step.to} variant={i === next ? 'primary' : 'quiet'} size="sm">
                {step.action}
              </ButtonLink>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
};
