import React, { useCallback, useEffect, useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { apiJson, errorMessage } from '../lib/api.js';
import { useSession } from '../lib/SessionContext.js';
import {
  Button,
  Input,
  LoadError,
  Loading,
  Notice,
  Page,
  Section,
  TextArea,
} from '../components/ui/index.js';

interface Connection {
  id: string;
  senderId: string;
  recipientId: string;
  status: 'pending' | 'accepted' | 'rejected' | 'withdrawn';
  note?: string;
  createdAt: string;
  /** The other person in the connection, named by the API. */
  counterpart?: { userId: string; fullName: string; headline?: string };
}

interface SearchHit {
  id: string;
  type: string;
  title: string;
  subtitle: string;
}

type Group = 'pending_received' | 'pending_sent' | 'accepted';

const GROUPS: ReadonlyArray<{ key: Group; title: string; empty: string }> = [
  {
    key: 'pending_received',
    title: 'Requests for you',
    empty: 'No one is waiting for your answer.',
  },
  {
    key: 'pending_sent',
    title: 'Requests you sent',
    empty: 'You have no pending requests.',
  },
  {
    key: 'accepted',
    title: 'Your connections',
    empty: 'You have no connections yet.',
  },
];

export const NetworkPage: React.FC = () => {
  usePageMeta('Network', 'Answer connection requests and see who you are connected with.');
  const [lists, setLists] = useState<Record<Group, Connection[] | null>>({
    pending_received: null,
    pending_sent: null,
    accepted: null,
  });
  const [loadError, setLoadError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [recipientId, setRecipientId] = useState('');
  const [note, setNote] = useState('');
  const [sending, setSending] = useState(false);
  const session = useSession();
  const me = session.profile?.id;
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchHit[] | null>(null);
  const [searching, setSearching] = useState(false);

  const load = useCallback(async () => {
    try {
      const results = await Promise.all(
        GROUPS.map(({ key }) =>
          apiJson<{ connections: Connection[] }>(`/api/v1/connections?status=${key}`)
        )
      );
      setLists({
        pending_received: results[0].connections,
        pending_sent: results[1].connections,
        accepted: results[2].connections,
      });
      setLoadError(null);
    } catch (err) {
      setLoadError(errorMessage(err));
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const act = async (id: string, path: 'respond' | 'withdraw', body?: object, done?: string) => {
    if (busyId) return;
    setActionError(null);
    setNotice(null);
    setBusyId(id);
    try {
      await apiJson(`/api/v1/connections/${id}/${path}`, {
        method: 'POST',
        body: JSON.stringify(body ?? {}),
      });
      setNotice(done ?? 'Saved.');
      await load();
    } catch (err) {
      setActionError(errorMessage(err));
    } finally {
      setBusyId(null);
    }
  };

  const requestConnection = async (id: string) => {
    if (sending) return;
    setActionError(null);
    setNotice(null);
    setSending(true);
    const body: Record<string, string> = { recipientId: id };
    if (note.trim()) body.note = note.trim();
    try {
      await apiJson('/api/v1/connections/request', {
        method: 'POST',
        body: JSON.stringify(body),
      });
      setRecipientId('');
      setNote('');
      setResults(null);
      setQuery('');
      setNotice('Request sent.');
      await load();
    } catch (err) {
      setActionError(errorMessage(err));
    } finally {
      setSending(false);
    }
  };

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    void requestConnection(recipientId.trim());
  };

  const search = async (e: React.FormEvent) => {
    e.preventDefault();
    const term = query.trim();
    if (!term) return;
    setSearching(true);
    setActionError(null);
    try {
      // Only profiles the server lets this viewer see come back (privacy is enforced there).
      const { results: found } = await apiJson<{ results: SearchHit[] }>(
        `/api/v1/search?query=${encodeURIComponent(term)}&type=profiles&limit=8`
      );
      setResults(found.filter((hit) => hit.type === 'profile' && hit.id !== me));
    } catch (err) {
      setActionError(errorMessage(err));
    } finally {
      setSearching(false);
    }
  };

  const person = (c: Connection) => (
    <>
      <p>
        <strong>{c.counterpart?.fullName ?? 'TalentSphere member'}</strong>
      </p>
      {c.counterpart?.headline && <p className="row__meta">{c.counterpart.headline}</p>}
      {c.note && <p className="prose prewrap">{c.note}</p>}
    </>
  );

  const actions = (group: Group, c: Connection) => {
    if (group === 'pending_received') {
      return (
        <div className="cluster">
          <Button
            size="sm"
            variant="primary"
            loading={busyId === c.id}
            onClick={() => void act(c.id, 'respond', { action: 'accept' }, 'Connection accepted.')}
            data-testid="network-accept"
          >
            Accept
          </Button>
          <Button
            size="sm"
            disabled={busyId === c.id}
            onClick={() => void act(c.id, 'respond', { action: 'reject' }, 'Request declined.')}
            data-testid="network-decline"
          >
            Decline
          </Button>
        </div>
      );
    }
    if (group === 'pending_sent') {
      return (
        <Button
          size="sm"
          loading={busyId === c.id}
          onClick={() => void act(c.id, 'withdraw', undefined, 'Request withdrawn.')}
          data-testid="network-withdraw"
        >
          Withdraw
        </Button>
      );
    }
    return null;
  };

  return (
    <Page
      title="Network"
      lead="Answer requests, follow up on the ones you sent, and see your connections."
    >
      <div className="stack gap-below">
        {loadError && <LoadError message={loadError} onRetry={() => void load()} />}
        {actionError && (
          <Notice tone="error" data-testid="network-error">
            {actionError}
          </Notice>
        )}
        {notice && (
          <Notice tone="success" data-testid="network-notice">
            {notice}
          </Notice>
        )}
      </div>

      <div className="beside">
        <div>
          {GROUPS.map(({ key, title, empty }, i) => {
            const items = lists[key];
            return (
              <Section key={key} title={title} headingId={`network-${key}`} first={i === 0}>
                {items === null && !loadError && <Loading label="Loading…" rows={1} />}
                {items?.length === 0 && <p>{empty}</p>}
                <ul className="rows rows--bare" data-testid={`network-${key}-list`}>
                  {items?.map((c) => (
                    <li key={c.id} className="row spread">
                      <div>{person(c)}</div>
                      {actions(key, c)}
                    </li>
                  ))}
                </ul>
              </Section>
            );
          })}
        </div>

        <div className="inset beside__aside">
          <h2 className="gap-below">Find a member</h2>
          <form onSubmit={search} noValidate role="search">
            <Input
              id="network-search"
              label="Name"
              hint="Someone you have worked with or met."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              data-testid="network-search"
            />
            <Button type="submit" loading={searching} data-testid="network-search-btn">
              Search
            </Button>
          </form>
          {results && (
            <ul className="rows rows--bare gap-above" data-testid="network-results">
              {results.length === 0 && (
                <li>
                  No members match that name. Check the spelling, or ask them for their member ID.
                </li>
              )}
              {results.map((hit) => (
                <li key={hit.id} className="row spread">
                  <div>
                    <p>
                      <strong>{hit.title}</strong>
                    </p>
                    <p className="row__meta">{hit.subtitle}</p>
                  </div>
                  <Button
                    size="sm"
                    loading={sending}
                    onClick={() => void requestConnection(hit.id)}
                    data-testid="network-connect"
                  >
                    Connect
                  </Button>
                </li>
              ))}
            </ul>
          )}

          <h3 className="gap-section gap-below">Send to a member ID</h3>
          <form onSubmit={send} noValidate>
            <Input
              id="network-recipient"
              label="Member ID"
              hint="The person you want to connect with can give you theirs."
              value={recipientId}
              onChange={(e) => setRecipientId(e.target.value)}
              data-testid="network-recipient"
            />
            <TextArea
              id="network-note"
              label="Note"
              optional
              value={note}
              maxLength={500}
              rows={3}
              onChange={(e) => setNote(e.target.value)}
              data-testid="network-note"
            />
            <Button type="submit" loading={sending} data-testid="network-send">
              Send request
            </Button>
          </form>
        </div>
      </div>
    </Page>
  );
};
