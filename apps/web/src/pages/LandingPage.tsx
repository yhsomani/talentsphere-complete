// Registry: F-02.
import React, { useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { useSession } from '../lib/SessionContext.js';
import { ExampleRecord } from '../components/ExampleRecord.js';
import { ButtonLink } from '../components/ui/index.js';

/**
 * The page explains one idea by letting the reader work it: a role is a claim
 * until someone stands behind it. The points follow the real rules
 * (packages/domain work-history-graph: work email +40, manager reference +30,
 * strong ratings up to +10): each step makes the current role taller. The record is labelled as an example, and the
 * page claims nothing the product does not do.
 */
const STEPS: ReadonlyArray<{
  title: string;
  body: string;
  score: number;
}> = [
  {
    title: 'Add a role',
    body: 'Enter the company, your title and your dates. It starts as a claim, and it is shown that way.',
    score: 0,
  },
  {
    title: 'Confirm your work email',
    body: 'We send a one-time code to an address at the employer’s domain, if the employer is on TalentSphere. Entering it adds 40 points.',
    score: 40,
  },
  {
    title: 'Ask a manager to vouch',
    body: 'The person you name gets a private link, confirms your title and dates, and rates the work. That adds 30 points, and strong ratings up to 10 more.',
    score: 70,
  },
];

export const LandingPage: React.FC = () => {
  usePageMeta(
    'Verified work history and jobs',
    'Add your work history, prove it with your work email and references from people you worked with, and apply to jobs with it.'
  );
  const signedIn = useSession().status !== 'anonymous';
  const [step, setStep] = useState(STEPS.length - 1);
  const shown = STEPS[step]!;

  return (
    <div className="page land">
      <div className="land__intro">
        <h1>Work history that employers can check.</h1>
        <div>
          <p>
            Add the roles you have held. Ask the people you worked with to vouch for you, and
            confirm your work email if the employer is on TalentSphere. A company you apply to sees
            each role and how far it is verified.
          </p>
          <div className="cluster gap-above">
            {signedIn ? (
              <ButtonLink to="/dashboard" variant="primary" data-testid="cta-dashboard">
                Go to your dashboard
              </ButtonLink>
            ) : (
              <ButtonLink to="/signup" variant="primary" data-testid="cta-signup">
                Create a free account
              </ButtonLink>
            )}
            <ButtonLink to="/jobs" data-testid="cta-jobs">
              Browse jobs
            </ButtonLink>
          </div>
        </div>
      </div>

      <section aria-labelledby="how-proven" className="land__proof">
        <div>
          <h2 id="how-proven">How a role gets proven</h2>
          <p className="row__meta">
            This career is made up. Choose a step and watch the current role.
          </p>
          <ol className="land__steps">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <button
                  type="button"
                  aria-pressed={i === step}
                  aria-controls="example-record"
                  onClick={() => setStep(i)}
                  data-testid={`landing-step-${i + 1}`}
                >
                  <strong>{s.title}</strong>
                  <span>{s.body}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div id="example-record">
          <p className="sr-only" role="status">
            The current role scores {shown.score} of 100.
          </p>
          <ExampleRecord score={shown.score} />
        </div>
      </section>

      <div className="land__sides">
        <section aria-labelledby="for-candidates">
          <h2 id="for-candidates">Looking for work</h2>
          <ul className="bullets">
            <li>Keep one record of where you have worked, proven step by step.</li>
            <li>Apply to jobs with a short note. Your profile and work history go with it.</li>
            <li>See where each application stands, and withdraw it while it is open.</li>
          </ul>
          <ButtonLink to="/jobs">See open jobs</ButtonLink>
        </section>
        <section aria-labelledby="for-recruiters">
          <h2 id="for-recruiters">Hiring</h2>
          <ul className="bullets">
            <li>
              Post jobs for your company, free during early access. We set up each company first.
            </li>
            <li>See each role an applicant has held, and how far it is verified.</li>
            <li>Move applicants from review to offer.</li>
          </ul>
          <ButtonLink to="/signup?role=recruiter">Create a hiring account</ButtonLink>
        </section>
      </div>

      <section aria-labelledby="what-we-check" className="land__check">
        <h2 id="what-we-check">What “verified” means here</h2>
        <div>
          <h3>What we check</h3>
          <p>
            That you can receive mail at the employer’s domain, by sending a code you have to enter.
            And that a person you name confirms your title and dates, from a private link only they
            receive. A personal webmail or disposable address does not count as a work email.
          </p>
        </div>
        <div>
          <h3>What we never do</h3>
          <p>
            Show your work email to recruiters, let you see or edit a reference before it is
            submitted, or sell verification. A paid plan will never make a role look more verified
            than it is.
          </p>
        </div>
      </section>
    </div>
  );
};
