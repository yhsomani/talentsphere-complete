// Registry: F-09.
import React, { useCallback, useEffect, useState } from 'react';
import { useAction } from '../hooks/useAction.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { ApiError, apiJson, errorMessage } from '../lib/api.js';
import { useSession } from '../lib/SessionContext.js';
import {
  Avatar,
  Button,
  ConfirmDialog,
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
  // Connections are parked where the product is deployed (GAP-326): the API answers 404.
  const [unavailable, setUnavailable] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const { run, isPending } = useAction();
  const sending = isPending('send');
  const searching = isPending('search');
  // Declining and withdrawing cannot be taken back, so they are asked first.
  const [asking, setAsking] = useState<{ kind: 'decline' | 'withdraw'; c: Connection } | null>(
    null
  );
  const [askError, setAskError] = useState<string | null>(null);
  const [queryError, setQueryError] = useState<string | undefined>(undefined);
  const [recipientError, setRecipientError] = useState<string | undefined>(undefined);
  const [recipientId, setRecipientId] = useState('');
  const [note, setNote] = useState('');
  const session = useSession();
  const me = session.profile?.id;
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchHit[] | null>(null);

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
      if (err instanceof ApiError && err.status === 404) setUnavailable(true);
      else setLoadError(errorMessage(err));
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const act = async (id: string, path: 'respond' | 'withdraw', body?: object) => {
    await apiJson(`/api/v1/connections/${id}/${path}`, {
      method: 'POST',
      body: JSON.stringify(body ?? {}),
    });
    await load();
  };

  const accept = (id: string) =>
    run(`accept:${id}`, async () => {
      setActionError(null);
      setNotice(null);
      try {
        await act(id, 'respond', { action: 'accept' });
        setNotice('Connection accepted.');
      } catch (err) {
        setActionError(errorMessage(err));
      }
    });

  const confirmAsked = () => {
    if (!asking) return;
    const { kind, c } = asking;
    void run(`${kind}:${c.id}`, async () => {
      setAskError(null);
      setActionError(null);
      setNotice(null);
      try {
        if (kind === 'decline') await act(c.id, 'respond', { action: 'reject' });
        else await act(c.id, 'withdraw');
        setAsking(null);
        setNotice(kind === 'decline' ? 'Request declined.' : 'Request withdrawn.');
      } catch (err) {
        setAskError(errorMessage(err));
      }
    });
  };

  const ask = (kind: 'decline' | 'withdraw', c: Connection) => {
    setAskError(null);
    setAsking({ kind, c });
  };

  const requestConnection = (id: string, key: string) =>
    run(key, async () => {
      setActionError(null);
      setNotice(null);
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
      }
    });

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipientId.trim()) {
      setRecipientError('Enter the member ID to send a request to.');
      document.getElementById('network-recipient')?.focus();
      return;
    }
    void requestConnection(recipientId.trim(), 'send');
  };

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    const term = query.trim();
    if (!term) {
      setQueryError('Type a name to search for.');
      document.getElementById('network-search')?.focus();
      return;
    }
    void run('search', async () => {
      setActionError(null);
      try {
        // Only profiles the server lets this viewer see come back (privacy is enforced there).
        const { results: found } = await apiJson<{ results: SearchHit[] }>(
          `/api/v1/search?query=${encodeURIComponent(term)}&type=profiles&limit=8`
        );
        setResults(found.filter((hit) => hit.type === 'profile' && hit.id !== me));
      } catch (err) {
        setActionError(errorMessage(err));
      }
    });
  };

  const person = (c: Connection) => (
    <div className="person">
      <Avatar name={c.counterpart?.fullName} />
      <div>
        <p>
          <strong>{c.counterpart?.fullName ?? 'TalentSphere member'}</strong>
        </p>
        {c.counterpart?.headline && <p className="row__meta">{c.counterpart.headline}</p>}
        {c.note && <p className="prose prewrap">{c.note}</p>}
      </div>
    </div>
  );

  const actions = (group: Group, c: Connection) => {
    if (group === 'pending_received') {
      const accepting = isPending(`accept:${c.id}`);
      const declining = isPending(`decline:${c.id}`);
      return (
        <div className="cluster">
          <Button
            size="sm"
            variant="primary"
            loading={accepting}
            {...(declining ? { 'aria-disabled': true } : {})}
            onClick={() => {
              if (!declining) void accept(c.id);
            }}
            data-testid="network-accept"
          >
            Accept
          </Button>
          <Button
            size="sm"
            loading={declining}
            {...(accepting ? { 'aria-disabled': true } : {})}
            onClick={() => {
              if (!accepting) ask('decline', c);
            }}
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
          loading={isPending(`withdraw:${c.id}`)}
          onClick={() => ask('withdraw', c)}
          data-testid="network-withdraw"
        >
          Withdraw
        </Button>
      );
    }
    return null;
  };

  if (unavailable) {
    return (
      <Page title="Network" width="narrow">
        <Notice data-testid="network-unavailable">Connections are not available.</Notice>
      </Page>
    );
  }

  return (
    <Page title="Network">
      <div className="stack gap-below">
        {loadError && <LoadError message={loadError} onRetry={load} />}
        {actionError && (
          <Notice tone="error" data-testid="network-error">
            {actionError}
          </Notice>
        )}
        {notice && (
          <Notice tone="success" takeFocus data-testid="network-notice">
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
              error={queryError}
              onChange={(e) => {
                setQuery(e.target.value);
                setQueryError(undefined);
              }}
              data-testid="network-search"
            />
            <Button type="submit" loading={searching} data-testid="network-search-btn">
              Search
            </Button>
          </form>
          <p className="sr-only" role="status">
            {results
              ? `${results.length} ${results.length === 1 ? 'member' : 'members'} found.`
              : ''}
          </p>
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
                    loading={isPending(`connect:${hit.id}`)}
                    onClick={() => void requestConnection(hit.id, `connect:${hit.id}`)}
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
              error={recipientError}
              onChange={(e) => {
                setRecipientId(e.target.value);
                setRecipientError(undefined);
              }}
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

      <ConfirmDialog
        isOpen={asking !== null}
        title={asking?.kind === 'withdraw' ? 'Withdraw this request?' : 'Decline this request?'}
        confirmLabel={asking?.kind === 'withdraw' ? 'Withdraw request' : 'Decline request'}
        cancelLabel="Keep it"
        danger
        busy={asking !== null && isPending(`${asking.kind}:${asking.c.id}`)}
        error={askError}
        onConfirm={confirmAsked}
        onClose={() => setAsking(null)}
      >
        <p>
          {`${asking?.c.counterpart?.fullName ?? 'This member'}: ${
            asking?.kind === 'withdraw'
              ? 'your request is taken back.'
              : 'their request is declined.'
          } This cannot be undone, though a new request can be sent later.`}
        </p>
      </ConfirmDialog>
    </Page>
  );
};
