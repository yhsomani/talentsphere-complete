import React from 'react';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { ButtonLink, Notice, Page } from './ui/index.js';

/** What a suspended or banned person can still do (K-14). */
export const RestrictedNotice: React.FC = () => (
  <Notice tone="warning" data-testid="restricted-notice">
    <p>
      Your account is restricted. You can read the reason and appeal the decision. You can still
      download or delete your data and change your password from your profile.
    </p>
    <div className="cluster">
      <ButtonLink to="/reports" data-testid="restricted-reports-link">
        Reports and decisions
      </ButtonLink>
      <ButtonLink to="/profile" data-testid="restricted-profile-link">
        Go to your profile
      </ButtonLink>
    </div>
  </Notice>
);

/** Instead of a page whose every request the API would refuse. */
export const RestrictedPage: React.FC = () => {
  usePageMeta('Account restricted', 'What you can still do while your account is restricted.');
  return (
    <Page title="Account restricted" width="narrow">
      <RestrictedNotice />
    </Page>
  );
};
