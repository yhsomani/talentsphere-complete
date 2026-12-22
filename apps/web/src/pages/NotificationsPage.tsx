import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { apiJson, errorMessage } from '../lib/api.js';
import { formatDate } from '../lib/format.js';
import {
  NOTIFICATIONS_EVENT,
  notificationTarget,
  type AppNotification,
} from '../lib/notifications.js';
import { Button, Empty, LoadError, Loading, Page } from '../components/ui/index.js';

/**
 * What happened to you, newest first: application moves, new applicants for
 * your jobs, referee responses. Each item links to the thing it is about.
 */
export const NotificationsPage: React.FC = () => {
  usePageMeta('Notifications', 'Updates about your applications, hiring and work history.');
  const [items, setItems] = useState<AppNotification[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await apiJson<{ notifications: AppNotification[] }>('/api/v1/notifications');
      setItems(res.notifications);
      setError(null);
    } catch (err) {
      setError(errorMessage(err));
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const markRead = async (body: { all: true } | { notificationIds: string[] }) => {
    await apiJson('/api/v1/notifications/mark-read', {
      method: 'POST',
      body: JSON.stringify(body),
    });
    window.dispatchEvent(new Event(NOTIFICATIONS_EVENT));
  };

  const markAll = async () => {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      await markRead({ all: true });
      await load();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  // Opening a notification reads it; navigation does not wait for the server.
  const open = (n: AppNotification) => {
    if (n.isRead) return;
    setItems((current) =>
      current ? current.map((x) => (x.id === n.id ? { ...x, isRead: true } : x)) : current
    );
    markRead({ notificationIds: [n.id] }).catch(() => undefined);
  };

  const unread = (items ?? []).filter((n) => !n.isRead).length;

  return (
    <Page
      title="Notifications"
      lead={
        items === null
          ? 'Updates about your applications, hiring and work history.'
          : unread > 0
            ? `${unread} unread.`
            : 'You are all caught up.'
      }
      actions={
        unread > 0 ? (
          <Button
            onClick={() => void markAll()}
            loading={busy}
            data-testid="notifications-mark-all"
          >
            {busy ? 'Marking…' : 'Mark all as read'}
          </Button>
        ) : undefined
      }
    >
      {error && <LoadError message={error} onRetry={() => void load()} />}
      {!error && items === null && (
        <Loading label="Loading notifications…" data-testid="notifications-loading" />
      )}
      {items?.length === 0 && (
        <Empty title="Nothing yet">
          You will hear here when a hiring team moves your application, when someone applies to your
          jobs, and when a referee responds.
        </Empty>
      )}

      {items !== null && items.length > 0 && (
        <ul className="rows" data-testid="notifications-list">
          {items.map((n) => {
            const target = notificationTarget(n);
            return (
              <li
                key={n.id}
                className="news"
                data-testid={`notification-${n.id}`}
                data-read={n.isRead}
              >
                <div>
                  <p className="news__title">
                    {!n.isRead && <span className="sr-only">Unread: </span>}
                    {target ? (
                      <Link to={target} onClick={() => open(n)}>
                        {n.title}
                      </Link>
                    ) : (
                      n.title
                    )}
                  </p>
                  <p className="prose">{n.body}</p>
                </div>
                <p className="row__meta">{formatDate(n.createdAt)}</p>
              </li>
            );
          })}
        </ul>
      )}
    </Page>
  );
};
