import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { apiJson, errorMessage } from '../lib/api.js';
import { formatDateTime } from '../lib/format.js';
import { otherNames, type ConversationSummary } from '../lib/messages.js';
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
        <ul className="rows" data-testid="messages-list">
          {threads.map((t) => {
            const unread = t.unreadCount > 0;
            return (
              <li key={t.id} className="thread" data-testid={`conversation-${t.id}`}>
                <Link to={`/messages/${t.id}`} data-unread={unread}>
                  <span className="spread">
                    <span className="thread__name">
                      {otherNames(t.participants, me)}
                      {unread && (
                        <span className="sr-only">
                          , {t.unreadCount} unread {t.unreadCount === 1 ? 'message' : 'messages'}
                        </span>
                      )}
                    </span>
                    <span className="row__meta">{formatDateTime(t.lastMessageAt)}</span>
                  </span>
                  {t.subject && <span className="thread__subject">{t.subject}</span>}
                  {(t.lastMessage || unread) && (
                    <span className="thread__last">
                      <span className="thread__text">
                        {t.lastMessage &&
                          `${t.lastMessage.senderId === me ? 'You: ' : ''}${t.lastMessage.content}`}
                      </span>
                      {unread && (
                        <span
                          className="unread"
                          aria-hidden="true"
                          data-testid={`conversation-unread-${t.id}`}
                        >
                          {t.unreadCount} new
                        </span>
                      )}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </Page>
  );
};
