// Registry: F-16.
import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { useSession } from '../lib/SessionContext.js';
import { PaidPlans, usePaidPlans } from '../components/PaidPlans.js';
import { ButtonLink, Notice, Page } from '../components/ui/index.js';

/**
 * The free-only early-access policy is approved in ADR-027. Stripe support
 * is wired but remains disabled by default. The page speaks of paid plans only
 * when the API reports checkoutEnabled (GAP-062), so it does not imply a
 * payment launch or collect card details during the pilot.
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
      'See each role an applicant has held, and how far it is verified',
      'Move applicants through review, shortlist, interviews and offer',
      'Draft, publish, pause and close postings',
    ],
    cta: { to: '/signup?role=recruiter', label: 'Create a hiring account' },
  },
];

export const CheckoutPage: React.FC = () => {
  const offer = usePaidPlans();
  const paid = offer.plans.length > 0;
  usePageMeta(
    'Pricing',
    paid
      ? 'TalentSphere is free to use. Paid plans are optional.'
      : 'TalentSphere is free during the early-access pilot. Paid plans are not part of this launch.'
  );
  const session = useSession();
  const signedIn = session.status !== 'anonymous';
  // Where Stripe sends the person back to. Anyone can type this address, so it
  // never says that a payment went through: only the server knows that.
  const returned = useSearchParams()[0].get('checkout');

  return (
    <Page
      title="Pricing"
      lead={
        paid
          ? 'TalentSphere is free to use. The paid plans below are optional, and you enter card details with Stripe, not here.'
          : 'TalentSphere is free during the early-access pilot. Paid plans are not part of this launch, and nothing here asks for a card.'
      }
    >
      {paid && returned === 'success' && (
        <Notice takeFocus data-testid="checkout-returned">
          You are back from checkout. Your plan changes here once the payment is confirmed, which
          can take a minute. Reload the page to see it.
        </Notice>
      )}
      {paid && returned === 'cancelled' && (
        <Notice takeFocus data-testid="checkout-returned">
          You left checkout before paying. Your plan has not changed.
        </Notice>
      )}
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
      <PaidPlans signedIn={signedIn} roles={session.user?.roles ?? null} offer={offer} />
      <p className="prose gap-above">
        {paid
          ? 'A paid plan never buys credibility.'
          : 'Paid plans may be considered after the pilot, but they will never buy credibility.'}{' '}
        A role is verified by its work email and the people who vouch for it.
      </p>
    </Page>
  );
};
