import React from 'react';
import { Link } from 'react-router-dom';
import { formatDateTime } from '../lib/format.js';
import { otherNames, type ConversationSummary } from '../lib/messages.js';
import { Avatar } from './ui/index.js';

/** The inbox: who, about what, and the last words. `current` marks the open one. */
export const ConversationList: React.FC<{
  threads: ConversationSummary[];
  me?: string;
  current?: string;
}> = ({ threads, me, current }) => (
  <ul className="rows" data-testid="messages-list">
    {threads.map((t) => {
      // The open conversation is read by being open.
      const unread = t.unreadCount > 0 && t.id !== current;
      const name = otherNames(t.participants, me);
      return (
        <li key={t.id} className="thread" data-testid={`conversation-${t.id}`}>
          <Link
            to={`/messages/${t.id}`}
            data-unread={unread}
            aria-current={t.id === current ? 'page' : undefined}
          >
            <Avatar name={name} />
            <span className="thread__body">
              <span className="spread">
                <span className="thread__name">
                  {name}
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
            </span>
          </Link>
        </li>
      );
    })}
  </ul>
);
