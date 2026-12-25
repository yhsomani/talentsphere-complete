// Registry: F-14.
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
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

  // An answer from before a newer check, or before something was marked as read, is old news.
  const newest = useRef(0);
  const load = useCallback(async () => {
    const check = ++newest.current;
    try {
      const res = await apiJson<{ notifications: AppNotification[] }>('/api/v1/notifications');
      if (check !== newest.current) return;
      setItems(res.notifications);
      setError(null);
    } catch (err) {
      if (check === newest.current) setError(errorMessage(err));
    }
  }, []);

  // The bell counts again on focus, so the list has to as well. Pressing the
  // bell on this page changes only the key of the location.
  const { key } = useLocation();
  useEffect(() => {
    void load();
    const onFocus = () => void load();
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, [load, key]);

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
    newest.current += 1;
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
