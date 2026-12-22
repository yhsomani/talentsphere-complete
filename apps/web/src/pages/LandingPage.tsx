import React, { useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { useSession } from '../lib/SessionContext.js';
import { ButtonLink, Claim, type ProofLevel } from '../components/ui/index.js';

/**
 * The page explains one idea by letting the reader work it: a role is a claim
 * until someone stands behind it. The points follow the real rules
 * (packages/domain work-history-graph: work email +40, manager reference +30,
 * strong ratings up to +10). The record is labelled as an example, and the
 * page claims nothing the product does not do.
 */
const STEPS: ReadonlyArray<{
  title: string;
  body: string;
  level: ProofLevel;
  proofTitle: string;
  proof: string;
}> = [
  {
    title: 'Add a role',
    body: 'Enter the company, your title and your dates. It starts as a claim, and it is shown that way.',
    level: 'none',
    proofTitle: 'Not confirmed yet',
    proof: 'Nobody stands behind this role yet. It scores 0 of 100.',
  },
  {
    title: 'Confirm it with your work email',
    body: 'We send a one-time code to an address at the employer’s domain. Entering it adds 40 points.',
    level: 'email',
    proofTitle: 'Confirmed by work email',
    proof: 'A code sent to a mailbox at the employer was entered. It scores 40 of 100.',
  },
  {
    title: 'Ask a manager to vouch',
    body: 'The person you name gets a private link, confirms your title and dates, and rates the work. That adds 30 points, and strong ratings up to 10 more.',
    level: 'reference',
    proofTitle: 'Backed by a manager',
    proof: 'A manager confirmed the title and the dates. It scores 70 of 100 or more.',
  },
];

export const LandingPage: React.FC = () => {
  usePageMeta(
    'Verified work history and jobs',
    'Add your work history, prove it with your work email and references from people you worked with, and apply to jobs with it.'
  );
  const signedIn = useSession().status !== 'anonymous';
  const [step, setStep] = useState(0);
  const shown = STEPS[step]!;

  return (
    <div className="page land">
      <div className="land__intro">
        <h1>Work history that employers can check.</h1>
        <div>
          <p>
            Add the roles you have held. Confirm each one with a code sent to your work email, and
            ask the people you worked with to vouch for you. Companies hiring here see how every
            role was verified.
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
        <h2 id="how-proven">How a role gets proven</h2>
        <p className="prose">
          Choose a step to see what a recruiter sees. This is an example record, not a real person.
        </p>
        <div className="land__demo">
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
                  <span className="land__step-title">{s.title}</span>
                  <span className="land__step-body">{s.body}</span>
                </button>
              </li>
            ))}
          </ol>
          <div id="example-record" aria-live="polite">
            <Claim
              level={shown.level}
              proofTitle={shown.proofTitle}
              proof={<p className="gap-above">{shown.proof}</p>}
              className="land__record"
            >
              <p className="small muted">Example record</p>
              <h3>Operations manager</h3>
              <p>Example Logistics</p>
              <p className="muted">March 2021 to August 2024</p>
              <p className="gap-above">
                Ran the night shift of a regional warehouse and planned its staffing.
              </p>
            </Claim>
          </div>
        </div>
      </section>

      <div className="land__sides">
        <section aria-labelledby="for-candidates">
          <h2 id="for-candidates">Looking for work</h2>
          <ul>
            <li>Keep one record of where you have worked, proven step by step.</li>
            <li>Apply to jobs with a short note and the evidence that fits.</li>
            <li>See where each application stands, and withdraw at any time.</li>
          </ul>
          <ButtonLink to="/jobs">See open jobs</ButtonLink>
        </section>
        <section aria-labelledby="for-recruiters">
          <h2 id="for-recruiters">Hiring</h2>
          <ul>
            <li>Post jobs for your company, free during early access.</li>
            <li>See which of an applicant’s roles are confirmed, and by what.</li>
            <li>Move applicants from review to offer.</li>
          </ul>
          <ButtonLink to="/signup?role=recruiter">Post a job</ButtonLink>
        </section>
      </div>

      <section aria-labelledby="what-we-check" className="land__check">
        <h2 id="what-we-check">What “verified” means here</h2>
        <div>
          <h3>What we check</h3>
          <p>
            That you can receive mail at the employer’s domain, by sending a code you have to enter.
            And that a person you name confirms your title and dates, from a private link only they
            receive. Personal webmail and disposable addresses do not count.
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
