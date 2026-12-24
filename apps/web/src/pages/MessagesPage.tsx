// Registry: F-10.
import React, { useCallback, useEffect, useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { apiJson, errorMessage } from '../lib/api.js';
import type { ConversationSummary } from '../lib/messages.js';
import { ConversationList } from '../components/ConversationList.js';
import { useSession } from '../lib/SessionContext.js';
import { Empty, LoadError, Loading, Page } from '../components/ui/index.js';
import { SessionErrorNotice } from '../components/SessionErrorNotice.js';

/**
 * Your conversations, most recent first. A hiring team starts one from an
 * applicant's card; the candidate replies here.
 */
export const MessagesPage: React.FC = () => {
  usePageMeta('Messages', 'Your conversations with hiring teams and candidates.');
  const session = useSession();
  const me = session.profile?.id;
  const [threads, setThreads] = useState<ConversationSummary[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await apiJson<{ threads: ConversationSummary[] }>('/api/v1/threads');
      setThreads(res.threads);
      setError(null);
    } catch (err) {
      setError(errorMessage(err));
    }
  }, []);

  useEffect(() => {
    void load();
    const onFocus = () => void load();
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, [load]);

  return (
    <Page
      title="Messages"
      lead={
        session.isRecruiter
          ? 'Message an applicant from their card on a job’s applicant list.'
          : 'A hiring team can message you once you have applied to one of its jobs.'
      }
    >
      {session.status === 'error' && <SessionErrorNotice />}
      {error && <LoadError message={error} data-testid="messages-error" onRetry={load} />}
      {!error && (threads === null || session.status === 'loading') && (
        <Loading label="Loading conversations…" data-testid="messages-loading" />
      )}
      {threads?.length === 0 && (
        <Empty title="No conversations yet">
          {session.isRecruiter && 'Open a job, find an applicant and choose Message.'}
        </Empty>
      )}

      {threads !== null && threads.length > 0 && session.status !== 'loading' && (
        <div className="inbox">
          <ConversationList threads={threads} me={me} />
          <p className="inbox__none">Choose a conversation to read it here.</p>
        </div>
      )}
    </Page>
  );
};
