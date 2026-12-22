import React from 'react';
import { Button, Notice, Page } from './ui/index.js';

interface Props {
  /** A new key (the path) clears a caught error on navigation. */
  resetKey: string;
  children: React.ReactNode;
}

/** A render error replaces only the page body; navigation keeps working. */
export class RouteErrorBoundary extends React.Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidUpdate(prev: Props) {
    if (prev.resetKey !== this.props.resetKey && this.state.failed) {
      this.setState({ failed: false });
    }
  }

  render() {
    if (!this.state.failed) return this.props.children;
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
