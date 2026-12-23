import React from 'react';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { useSession } from '../lib/SessionContext.js';
import { PaidPlans } from '../components/PaidPlans.js';
import { ButtonLink, Page } from '../components/ui/index.js';

/**
 * The free-only early-access policy is approved in ADR-027. Stripe support
 * is wired but remains disabled by default. PaidPlans renders only when the
 * API reports checkoutEnabled, so this page does not imply a payment launch
 * or collect card details during the pilot.
 */
const PLANS: ReadonlyArray<{
  id: string;
  audience: string;
  price: string;
  features: string[];
  cta: { to: string; label: string };
}> = [
  {
    id: 'candidates',
    audience: 'For people looking for work',
    price: 'Free',
    features: [
      'Add your work history and keep it current',
      'Ask managers and colleagues for structured references',
      'Confirm a work email, if the employer is on TalentSphere',
      'Apply to jobs with a note and your work history',
      'Track every application, and withdraw it while it is open',
    ],
    cta: { to: '/signup', label: 'Create a free account' },
  },
  {
    id: 'employers',
    audience: 'For companies hiring',
    price: 'Free during early access',
    features: [
      'Post jobs once we have set up your company',
      'See how many of an applicant’s roles are verified, and how strongly',
      'Move applicants through review, shortlist, interviews and offer',
      'Draft, publish, pause and close postings',
    ],
    cta: { to: '/signup?role=recruiter', label: 'Create a hiring account' },
  },
];

export const CheckoutPage: React.FC = () => {
  usePageMeta(
    'Pricing',
    'TalentSphere is free during the early-access pilot. Paid plans are not part of this launch.'
  );
  const session = useSession();
  const signedIn = session.status !== 'anonymous';

  return (
    <Page
      title="Pricing"
      lead="TalentSphere is free during the early-access pilot. Paid plans are not part of this launch, and nothing here asks for a card."
    >
      <div className="plans">
        {PLANS.map((plan) => (
          <section
            key={plan.id}
            data-testid={`plan-${plan.id}`}
            aria-labelledby={`plan-${plan.id}-title`}
          >
            <h2 id={`plan-${plan.id}-title`}>{plan.audience}</h2>
            <p className="plans__price" data-testid={`plan-${plan.id}-price`}>
              {plan.price}
            </p>
            <ul className="plans__list">
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            {!signedIn && (
              <ButtonLink to={plan.cta.to} data-testid={`plan-${plan.id}-cta`}>
                {plan.cta.label}
              </ButtonLink>
            )}
          </section>
        ))}
      </div>
      <PaidPlans signedIn={signedIn} />
      <p className="prose gap-above">
        Paid plans may be considered after the pilot, but they will never buy credibility. A role is
        verified by its work email and the people who vouch for it.
      </p>
    </Page>
  );
};
