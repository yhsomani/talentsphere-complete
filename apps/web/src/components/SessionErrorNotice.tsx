import React, { useState } from 'react';
import { useSession } from '../lib/SessionContext.js';
import { Button, Notice } from './ui/index.js';

/**
 * The API could not confirm who is signed in (offline, throttled, server
 * fault). Says why and checks again in place: a reload would repeat every
 * request and, when throttled, make it worse.
 */
export const SessionErrorNotice: React.FC = () => {
  const session = useSession();
  const [retrying, setRetrying] = useState(false);
  const retry = async () => {
    setRetrying(true);
    try {
      await session.refresh();
    } finally {
      setRetrying(false);
    }
  };
  return (
    <Notice tone="error" className="notice--row" data-testid="session-error">
      <span>We could not confirm your session.{session.error ? ` ${session.error}` : ''}</span>
      <Button
        size="sm"
        loading={retrying}
        onClick={() => void retry()}
        data-testid="session-retry"
      >
        Try again
      </Button>
    </Notice>
  );
};
