import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { spacing } from '@talentsphere/ui';
import { Notice } from './ui/index.js';
import { EPHEMERAL_RESPONSE_EVENT, type EphemeralResponseDetail } from '../lib/durability.js';

/**
 * One shared notice for every page that used a part of the API whose data
 * is kept in server memory (GAP-060). It appears when a response on the
 * current page carries the ephemeral label, and clears on navigation.
 * It is placed after the page content: it appears once a response arrives,
 * and above the page it would push everything down (layout shift).
 */
export const DurabilityNotice: React.FC = () => {
  const { pathname } = useLocation();
  const [shownFor, setShownFor] = useState<string | null>(null);

  useEffect(() => {
    const onEphemeral = (event: Event) => {
      const detail = (event as CustomEvent<EphemeralResponseDetail>).detail;
      if (detail?.pathname === window.location.pathname) setShownFor(detail.pathname);
    };
    window.addEventListener(EPHEMERAL_RESPONSE_EVENT, onEphemeral);
    return () => window.removeEventListener(EPHEMERAL_RESPONSE_EVENT, onEphemeral);
  }, []);

  if (shownFor !== pathname) return null;
  return (
    <Notice
      tone="info"
      role="note"
      style={{ marginTop: spacing.lg }}
      data-testid="durability-notice"
    >
      Part of this page is a preview: some of what you enter here is not saved yet.
    </Notice>
  );
};
