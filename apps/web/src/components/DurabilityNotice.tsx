import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { EPHEMERAL_RESPONSE_EVENT, type EphemeralResponseDetail } from '../lib/durability.js';
import { Notice } from './ui/index.js';

/**
 * Shown when a response on this page says its data lives only in server
 * memory (GAP-060). It sits after the content: it arrives with a response,
 * and above the page it would push everything down.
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
      tone="warning"
      role="note"
      className="gap-section preview-note"
      data-testid="durability-notice"
    >
      Part of this page is a preview: some of what you enter here is not saved yet.
    </Notice>
  );
};
