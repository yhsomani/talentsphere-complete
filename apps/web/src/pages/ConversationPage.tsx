// Registry: F-10.
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { useUnsavedChanges } from '../hooks/useUnsavedChanges.js';
import { ApiError, apiJson, errorMessage } from '../lib/api.js';
import { formatDateTime } from '../lib/format.js';
import { createStableKeyer } from '../lib/idempotency.js';
import {
  otherNames,
  type ConversationMessage,
  type ConversationParticipant,
  type ConversationSummary,
} from '../lib/messages.js';
import { NOTIFICATIONS_EVENT } from '../lib/notifications.js';
import { useSession } from '../lib/SessionContext.js';
import { useAction } from '../hooks/useAction.js';
import { useMediaQuery } from '../hooks/useMediaQuery.js';
import { ConversationList } from '../components/ConversationList.js';
import { ReportButton } from '../components/ReportButton.js';
import { Button, LoadError, Loading, Notice, Page, TextArea } from '../components/ui/index.js';
import { ROWS_AT_A_TIME } from '../hooks/useShownRows.js';
import { SessionErrorNotice } from '../components/SessionErrorNotice.js';

interface Conversation {
  thread: { id: string; subject?: string | null };
  participants: ConversationParticipant[];
  messages: ConversationMessage[];
}

/** The other conversations, beside the open one where there is room. */
const Inbox: React.FC<{
  current: string;
  me?: string;
  messageCount: number;
  threads: ConversationSummary[];
  setThreads: (threads: ConversationSummary[]) => void;
}> = ({ current, me, messageCount, threads, setThreads }) => {
  useEffect(() => {
    // Without this list the page still works, and "All messages" leads to it.
    const load = () =>
      apiJson<{ threads: ConversationSummary[] }>('/api/v1/threads').then(
        (res) => setThreads(res.threads),
        () => undefined
      );
    void load();
    window.addEventListener('focus', load);
    return () => window.removeEventListener('focus', load);
  }, [current, messageCount, setThreads]);
  return (
    <nav aria-label="Conversations">
      <ConversationList threads={threads} me={me} current={current} />
    </nav>
  );
};

const REFRESH_MS = 15_000;
const MAX_LENGTH = 5000;

/**
 * One conversation. Opening it marks it read (server side). New messages
 * from the other side arrive on focus and every 15 seconds while the tab is
 * visible — there is no push channel.
 */
const OpenConversation: React.FC<{
  id: string;
  threads: ConversationSummary[];
  setThreads: (threads: ConversationSummary[]) => void;
}> = ({ id, threads, setThreads }) => {
  const session = useSession();
  const me = session.profile?.id;
  const wide = useMediaQuery('(min-width: 1024px)');
  // Until the session answers, "me" is unknown: every message would look like
  // someone else's, including the viewer's own. Wait instead of guessing.
  const sessionPending = session.status === 'loading';
  // A failed session check leaves "me" unknown too: then no message is claimed
  // as either side's.
  const meRef = useRef(me);
  meRef.current = me;
  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  // A missing or foreign conversation will not appear on a second try.
  const [loadErrorFinal, setLoadErrorFinal] = useState(false);
  // Messages before this one stay folded; new ones arrive at the end, so it holds.
  const [folded, setFolded] = useState<number | null>(null);
  const unfolded = useRef<string | null>(null);
  const [draft, setDraft] = useState('');
  const { run, isPending } = useAction();
  const sending = isPending('send');
  const [sendError, setSendError] = useState<string | null>(null);
  // Messages that arrived since the last check, for the screen-reader announcement.
  const [arrived, setArrived] = useState<ConversationMessage[]>([]);
  const knownIds = useRef<Set<string> | null>(null);
  // A retried send (timeout after the server stored it) reuses its key and is
  // stored once; a new message — even with the same words — gets a new one.
  const keyer = useRef(createStableKeyer());
  const sentCount = useRef(0);
  const lastMessageRef = useRef<HTMLLIElement>(null);
  const scrolledOnce = useRef(false);
  // Checks overlap (timer, focus, after a send) and their replies can arrive out
  // of order: one older than what is shown must not take a message away again.
  const checksStarted = useRef(0);
  const checkShown = useRef(0);

  const title =
    conversation && !sessionPending ? otherNames(conversation.participants, me) : 'Conversation';
  usePageMeta(title, 'A conversation on TalentSphere.');

  const load = useCallback(async () => {
    const check = ++checksStarted.current;
    try {
      const res = await apiJson<Conversation>(`/api/v1/threads/${encodeURIComponent(id)}`);
      if (check < checkShown.current) return;
      checkShown.current = check;
      const known = knownIds.current;
      const fresh = known
        ? res.messages.filter((m) => !known.has(m.id) && m.senderId !== meRef.current)
        : [];
      knownIds.current = new Set(res.messages.map((m) => m.id));
      if (fresh.length > 0) setArrived(fresh);
      setConversation(res);
      setFolded((now) => now ?? Math.max(0, res.messages.length - ROWS_AT_A_TIME));
      setLoadError(null);
      setLoadErrorFinal(false);
      // Opening it read it: let the header's notification count catch up.
      window.dispatchEvent(new Event(NOTIFICATIONS_EVENT));
    } catch (err) {
      if (check < checkShown.current) return;
      const final = err instanceof ApiError && (err.status === 403 || err.status === 404);
      setLoadErrorFinal(final);
      setLoadError(
        final ? 'This conversation does not exist, or you are not part of it.' : errorMessage(err)
      );
    }
  }, [id]);

  useEffect(() => {
    scrolledOnce.current = false;
    knownIds.current = null;
    setArrived([]);
    void load();
    const onFocus = () => void load();
    window.addEventListener('focus', onFocus);
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') void load();
    }, REFRESH_MS);
    return () => {
      window.removeEventListener('focus', onFocus);
      window.clearInterval(timer);
    };
  }, [load]);

  // Land on the latest message the first time the conversation renders.
  useEffect(() => {
    // The messages wait for the session too: only a row that is drawn counts.
    if (!scrolledOnce.current && lastMessageRef.current) {
      scrolledOnce.current = true;
      lastMessageRef.current.scrollIntoView({ block: 'nearest' });
    }
  }, [conversation, sessionPending]);

  const earlier = folded ?? 0;
  const showEarlier = () => {
    unfolded.current = conversation?.messages[earlier - 1]?.id ?? null;
    setFolded(Math.max(0, earlier - ROWS_AT_A_TIME));
  };
  // The next message up takes the focus, so reading back goes on from there.
  useEffect(() => {
    if (unfolded.current) document.getElementById(`message-${unfolded.current}`)?.focus();
    unfolded.current = null;
  }, [folded]);

  const [missing, setMissing] = useState(false);
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const sent = draft;
    const content = sent.trim();
    if (!content) {
      setMissing(true);
      document.getElementById('message-input')?.focus();
      return;
    }
    void run('send', async () => {
      setSendError(null);
      try {
        await apiJson(`/api/v1/threads/${encodeURIComponent(id)}/messages`, {
          method: 'POST',
          body: JSON.stringify({
            content,
            clientMessageId: keyer.current({ content, n: sentCount.current }),
          }),
        });
        sentCount.current += 1;
        // Keep whatever was typed while this message was on its way.
        setDraft((current) =>
          current.startsWith(sent) ? current.slice(sent.length).trimStart() : current
        );
        await load();
        lastMessageRef.current?.scrollIntoView({ block: 'nearest' });
      } catch (err) {
        setSendError(errorMessage(err));
      }
    });
  };

  useUnsavedChanges(draft.trim().length > 0);

  // A failed check over a conversation already on screen is not an alarm: the
  // next one runs in a few seconds.
  const stale = conversation !== null && loadError !== null && !loadErrorFinal;
  const lastArrived = arrived.at(-1);
  // Nobody is left to read a message once the other person deleted their account.
  const nobodyElse =
    conversation?.participants.length === 1 && conversation.participants[0]?.userId === me;

  const nameOf = (profileId: string) =>
    profileId === me
      ? 'You'
      : (conversation?.participants.find((p) => p.userId === profileId)?.fullName ??
        'Deleted account');

  return (
    <Page
      title={title}
      lead={conversation?.thread.subject ?? undefined}
      back={{ to: '/messages', label: 'All messages' }}
    >
      {session.status === 'error' && <SessionErrorNotice />}
      <div className="inbox inbox--open">
        {wide && !sessionPending && (
          <Inbox
            current={id}
            me={me}
            messageCount={conversation?.messages.length ?? 0}
            threads={threads}
            setThreads={setThreads}
          />
        )}
        <div className="inbox__talk">
          {loadError && !stale && (
            <LoadError
              message={loadError}
              data-testid="conversation-error"
              retryable={!loadErrorFinal}
              onRetry={load}
            />
          )}
          {!loadError && (conversation === null || sessionPending) && (
            <Loading label="Loading conversation…" data-testid="conversation-loading" />
          )}
          {conversation && !sessionPending && (
            <>
              {conversation.messages.length === 0 ? (
                <p>No messages yet.</p>
              ) : (
                <>
                  {earlier > 0 && (
                    <div className="more">
                      <Button onClick={showEarlier} data-testid="conversation-earlier">
                        Show {Math.min(earlier, ROWS_AT_A_TIME)} earlier messages
                      </Button>
                    </div>
                  )}
                  <ol className="talk" data-testid="conversation-messages" aria-label="Messages">
                    {conversation.messages.slice(earlier).map((m, index, open) => (
                      <li
                        key={m.id}
                        id={`message-${m.id}`}
                        tabIndex={-1}
                        ref={index === open.length - 1 ? lastMessageRef : undefined}
                        data-testid={`message-${m.id}`}
                        data-mine={me !== undefined && m.senderId === me}
                      >
                        <div className="talk__who">
                          <strong>{nameOf(m.senderId)}</strong>
                          <span className="row__meta">{formatDateTime(m.createdAt)}</span>
                          {m.senderId !== me && (
                            <div className="cluster">
                              <ReportButton
                                targetType="message"
                                targetId={m.id}
                                what="this message"
                                note="A moderator sees this message and who sent it, not the rest of the conversation. The sender is not told who reported it."
                                aria-label={`Report message from ${nameOf(m.senderId)}, ${formatDateTime(m.createdAt)}`}
                                data-testid={`report-message-${m.id}`}
                              >
                                Report
                              </ReportButton>
                            </div>
                          )}
                        </div>
                        <p className="prose prewrap">{m.content}</p>
                      </li>
                    ))}
                  </ol>
                </>
              )}

              <p role="status" className="sr-only" data-testid="conversation-announce">
                {lastArrived && (
                  <span key={lastArrived.id}>
                    {arrived.length > 1
                      ? `${arrived.length} new messages.`
                      : `New message from ${nameOf(lastArrived.senderId)}: ${lastArrived.content}`}
                  </span>
                )}
              </p>
              <div role="status">
                {stale && (
                  <p className="small muted" data-testid="conversation-stale">
                    Could not check for new messages. Trying again shortly.
                  </p>
                )}
              </div>

              {nobodyElse && (
                <p className="talk__form" data-testid="conversation-ended">
                  The other person deleted their account, so nobody can read or answer a new message
                  here.
                </p>
              )}
              {/* A message that was being written stays, to be copied. */}
              {(!nobodyElse || draft.trim() !== '') && (
                <form onSubmit={send} data-testid="message-form" className="talk__form" noValidate>
                  {sendError && (
                    <Notice tone="error" className="gap-below" data-testid="message-send-error">
                      {sendError} Your message is still here. Try again.
                    </Notice>
                  )}
                  <TextArea
                    id="message-input"
                    label={nobodyElse ? 'Your message, not sent' : 'Your message'}
                    readOnly={nobodyElse}
                    value={draft}
                    onChange={(e) => {
                      setDraft(e.target.value);
                      setMissing(false);
                    }}
                    error={missing ? 'Write a message first.' : undefined}
                    maxLength={MAX_LENGTH}
                    rows={2}
                    data-testid="message-input"
                    hint={
                      draft.length > MAX_LENGTH - 500
                        ? `${MAX_LENGTH - draft.length} characters left.`
                        : undefined
                    }
                  />
                  {!nobodyElse && (
                    <Button
                      type="submit"
                      variant="primary"
                      loading={sending}
                      data-testid="message-send"
                    >
                      {sending ? 'Sending…' : 'Send'}
                    </Button>
                  )}
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </Page>
  );
};

/**
 * Each conversation is a page of its own, though the list beside it stays: the
 * key throws away the name, the messages and the draft of the last one, so that
 * nothing written to one person can be shown or sent to another.
 */
export const ConversationPage: React.FC = () => {
  const { id = '' } = useParams();
  const [threads, setThreads] = useState<ConversationSummary[]>([]);
  return <OpenConversation key={id} id={id} threads={threads} setThreads={setThreads} />;
};
