// Registry: F-21.
import React from 'react';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { ButtonLink, Page } from '../components/ui/index.js';

/** Any unknown address (the catch-all in App.tsx). */
export const NotFoundPage: React.FC = () => {
  usePageMeta('Page not found', 'This TalentSphere address does not lead to a page.');
  // The static host answers unknown URLs with index.html and HTTP 200, so tell
  // crawlers this is not a page.
  React.useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  return (
    <Page
      title="Page not found"
      lead="Error 404. This address does not lead to a page. It may have moved, or the link may be incomplete."
      width="narrow"
    >
      <div className="cluster">
        <ButtonLink to="/dashboard" variant="primary" data-testid="not-found-dashboard">
          Go to dashboard
        </ButtonLink>
        <ButtonLink to="/jobs" data-testid="not-found-jobs">
          Browse jobs
        </ButtonLink>
        <ButtonLink to="/" variant="quiet" data-testid="not-found-home">
          Home page
        </ButtonLink>
      </div>
    </Page>
  );
};
