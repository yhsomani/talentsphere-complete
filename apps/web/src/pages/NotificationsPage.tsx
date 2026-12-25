// Registry: F-14.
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
import {
  Button,
  Empty,
  LoadError,
  Loading,
  LongList,
  Notice,
  Page,
} from '../components/ui/index.js';

/**
 * What happened to you, newest first: application moves, new applicants for
 * your jobs, referee responses. Each item links to the thing it is about.
 */
export const NotificationsPage: React.FC = () => {
  usePageMeta('Notifications', 'Updates about your applications, hiring and work history.');
  const [items, setItems] = useState<AppNotification[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [markError, setMarkError] = useState<{ what: string; why: string } | null>(null);
  const [allMarked, setAllMarked] = useState(false);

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
    setMarkError(null);
    setAllMarked(false);
    try {
      await markRead({ all: true });
      setItems((current) => current?.map((x) => ({ ...x, isRead: true })) ?? null);
      setAllMarked(true);
      await load();
    } catch (err) {
      setMarkError({ what: 'them', why: errorMessage(err) });
    } finally {
      setBusy(false);
    }
  };

  // Opening a notification reads it; navigation does not wait for the server.
  const open = (n: AppNotification) => {
    if (n.isRead) return;
    const show = (isRead: boolean) =>
      setItems((current) => current?.map((x) => (x.id === n.id ? { ...x, isRead } : x)) ?? null);
    show(true);
    setMarkError(null);
    markRead({ notificationIds: [n.id] }).catch((err) => {
      show(false);
      setMarkError({ what: `“${n.title}”`, why: errorMessage(err) });
    });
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
      <p className="row__meta gap-below">Notices appear here only. We do not send them by email.</p>
      {error && <LoadError message={error} onRetry={load} />}
      {markError && (
        <Notice tone="error" data-testid="notifications-mark-error">
          Could not mark {markError.what} as read. {markError.why}
        </Notice>
      )}
      {allMarked && unread === 0 && (
        // The button that was pressed is gone, so the message takes focus.
        <Notice tone="success" takeFocus data-testid="notifications-marked">
          All notifications are marked as read.
        </Notice>
      )}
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
        <LongList
          name="notifications"
          items={items}
          className="rows"
          data-testid="notifications-list"
        >
          {(n) => {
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
          }}
        </LongList>
      )}
    </Page>
  );
};
