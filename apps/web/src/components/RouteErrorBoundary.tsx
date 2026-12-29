import React from 'react';
import { PageLoadError } from '../lib/page.js';
import { Button, Notice, Page } from './ui/index.js';

interface Props {
  /** A new key (the path) clears a caught error on navigation. */
  resetKey: string;
  children: React.ReactNode;
}

interface State {
  failed: boolean;
  /** The page's code did not arrive, rather than failing while it ran. */
  notLoaded: boolean;
}

/** A render error replaces only the page body; navigation keeps working. */
export class RouteErrorBoundary extends React.Component<Props, State> {
  state: State = { failed: false, notLoaded: false };

  static getDerivedStateFromError(error: unknown): State {
    return { failed: true, notLoaded: error instanceof PageLoadError };
  }

  componentDidUpdate(prev: Props) {
    if (prev.resetKey !== this.props.resetKey && this.state.failed) {
      this.setState({ failed: false });
    }
  }

  render() {
    if (!this.state.failed) return this.props.children;
    if (this.state.notLoaded) {
      // The failed download is remembered, so only a reload asks for it again.
      // It also picks up a newer version of the app, the other likely cause.
      return (
        <div data-testid="route-not-loaded">
          <Page title="This page did not load" width="narrow">
            <Notice tone="error">
              <div>Check your connection and try again. Your saved data is not affected.</div>
              <Button size="sm" onClick={() => window.location.reload()}>
                Try again
              </Button>
            </Notice>
          </Page>
        </div>
      );
    }
    return (
      <div data-testid="route-error">
        <Page title="This page could not be shown" width="narrow">
          <Notice tone="error">
            <div>
              Something went wrong while drawing this page. Your saved data is not affected.
            </div>
            <Button size="sm" onClick={() => this.setState({ failed: false })}>
              Try again
            </Button>
          </Notice>
        </Page>
      </div>
    );
  }
}
