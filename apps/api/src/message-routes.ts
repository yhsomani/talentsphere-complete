/**
 * Direct messaging (F-10, WF-10). Moved out of server.ts with no behaviour
 * change (ADR-022, plan TS-12). The conversation Maps stay owned by server.ts
 * because boot hydration, data export and account erasure read them; writes
 * still go through persist(). Who may start a conversation is decided by
 * server.ts (`mayStartConversation`), which shares that rule with work history.
 */
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import {
  assertThreadParticipant,
  calculateUnreadCount,
  createMessageEntity,
  createThreadEntities,
  DomainError,
  type AuthPayload,
  type Message,
  type MessageThread,
  type Notification,
  type NotificationType,
  type Profile,
  type ThreadParticipant,
} from '@talentsphere/domain';
import { CreateThreadInputSchema, SendMessageInputSchema } from '@talentsphere/contracts';
import type { CoreOp } from './storage/index.js';

export interface MessageRouteDeps {
  extractUser(req: FastifyRequest): AuthPayload;
  persist(...ops: CoreOp[]): Promise<void>;
  dispatchJob(event: {
    type: string;
    payload: Record<string, unknown>;
    enqueuedAt?: string;
  }): Promise<void>;
  /** The notification to store, or null when the recipient does not want it. */
  notificationFor(params: {
    recipientId: string;
    type: NotificationType;
    title: string;
    body: string;
    referenceType?: string;
    referenceId?: string;
  }): Notification | null;
  /** Whether the person deleted this account; its anonymous profile stays. */
  isErased: (userId: string) => boolean;
  mayStartConversation(a: Profile, b: Profile): boolean;
  /** Throws when the recipient's message preference refuses this sender. */
  assertAcceptsMessagesFrom(sender: Profile, recipient: Profile): Promise<void>;
  profilesById: ReadonlyMap<string, Profile>;
  profilesByUserId: ReadonlyMap<string, Profile>;
  notificationsByRecipientId: ReadonlyMap<string, Notification[]>;
  threadsById: ReadonlyMap<string, MessageThread>;
  threadParticipantsByThreadId: ReadonlyMap<string, ThreadParticipant[]>;
  messagesByThreadId: ReadonlyMap<string, Message[]>;
  /** Key: `${threadId}:${clientMessageId}`. */
  messagesByClientMessageId: ReadonlyMap<string, Message>;
}

/**
 * The time of the newest message that is stored. A conversation is read up to
 * here, not up to the present: a message still being stored carries an earlier
 * time than now and must stay unread.
 */
const newestMessageAt = (messages: readonly Message[]): string | undefined =>
  messages.reduce<string | undefined>(
    (newest, m) => (newest === undefined || m.createdAt > newest ? m.createdAt : newest),
    undefined
  );

export function registerMessageRoutes(app: FastifyInstance, deps: MessageRouteDeps): void {
  const {
    extractUser,
    persist,
    dispatchJob,
    notificationFor,
    mayStartConversation,
    assertAcceptsMessagesFrom,
    profilesById,
    profilesByUserId,
    notificationsByRecipientId,
    threadsById,
    threadParticipantsByThreadId,
    messagesByThreadId,
    messagesByClientMessageId,
    isErased,
  } = deps;

  const directThreadBetween = (a: string, b: string): MessageThread | undefined => {
    for (const [threadId, participants] of threadParticipantsByThreadId) {
      if (
        participants.length === 2 &&
        participants.some((p) => p.userId === a) &&
        participants.some((p) => p.userId === b)
      ) {
        return threadsById.get(threadId);
      }
    }
    return undefined;
  };

  // Participants as the client shows them: with a name (a closed account has
  // none to show).
  const participantView = (p: ThreadParticipant) => ({
    ...p,
    fullName: profilesById.get(p.userId)?.fullName ?? 'Deleted account',
  });

  // The ops that record a new message: the message, the conversation's
  // last-activity time, the sender's read position, and a notification for
  // each other participant (their preferences permitting).
  const messageOps = (
    thread: MessageThread,
    sender: Profile,
    message: Message,
    recipientIds: string[]
  ): CoreOp[] => {
    const ops: CoreOp[] = [
      { kind: 'message', value: message },
      {
        kind: 'threadRead',
        value: {
          id: '',
          threadId: thread.id,
          userId: sender.id,
          lastReadAt: message.createdAt,
          createdAt: message.createdAt,
        },
      },
    ];
    for (const recipientId of recipientIds) {
      // Neither the sender's name nor their words: a notification belongs to
      // the recipient and outlives the sender's erasure, which removes what
      // they wrote (gap G-26). The conversation it links to shows who wrote
      // what for as long as that account exists.
      const notice = notificationFor({
        recipientId,
        type: 'message',
        title: 'New message',
        body: 'You have a new message in a conversation.',
        referenceType: 'thread',
        referenceId: thread.id,
      });
      if (notice) ops.push({ kind: 'notification', value: notice });
    }
    return ops;
  };

  // Messaging Endpoints (F-10)
  app.get('/api/v1/threads', async (req: FastifyRequest) => {
    const session = extractUser(req);
    const profile = profilesByUserId.get(session.userId);
    if (!profile) {
      throw new DomainError('NOT_FOUND', 'Profile not found.');
    }

    const userThreads: any[] = [];
    for (const [threadId, participants] of threadParticipantsByThreadId.entries()) {
      const currentParticipant = participants.find((p) => p.userId === profile.id);
      if (currentParticipant) {
        const thread = threadsById.get(threadId);
        if (thread) {
          const msgs = messagesByThreadId.get(threadId) || [];
          const lastMessage = msgs.length > 0 ? msgs[msgs.length - 1] : null;
          const unreadCount = calculateUnreadCount(msgs, currentParticipant);
          userThreads.push({
            ...thread,
            participants: participants.map(participantView),
            lastMessage,
            unreadCount,
          });
        }
      }
    }

    userThreads.sort(
      (a, b) => new Date(b.lastMessageAt).getTime() - new Date(a.lastMessageAt).getTime()
    );
    return { threads: userThreads };
  });

  const nobodyLeft = () =>
    new DomainError(
      'POLICY_VIOLATION',
      'The other person deleted their account, so this message cannot be sent.'
    );

  app.post('/api/v1/threads', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const profile = profilesByUserId.get(session.userId);
    if (!profile) {
      throw new DomainError('NOT_FOUND', 'Profile not found. Please create a profile first.');
    }

    const input = CreateThreadInputSchema.parse(req.body);
    const recipientProfile = profilesById.get(input.recipientId);
    if (!recipientProfile) {
      throw new DomainError('NOT_FOUND', 'Recipient profile not found.');
    }
    if (recipientProfile.id === profile.id) {
      throw new DomainError(
        'VALIDATION_FAILED',
        'Cannot start a direct message thread solely with yourself.'
      );
    }
    if (!mayStartConversation(profile, recipientProfile)) {
      throw new DomainError(
        'FORBIDDEN',
        'You can message people you are connected with. A hiring team and a candidate who applied to one of its jobs can message each other.'
      );
    }

    // A retry of a message already stored is answered below, whatever the
    // recipient has chosen since.
    const replayed = () => {
      const found = directThreadBetween(profile.id, recipientProfile.id);
      return (
        !!found &&
        !!input.initialMessage &&
        !!input.clientMessageId &&
        messagesByClientMessageId.has(`${found.id}:${input.clientMessageId}`)
      );
    };
    // Opening an existing conversation without writing sends nothing.
    const sends = !!input.initialMessage || !directThreadBetween(profile.id, recipientProfile.id);
    if (sends && !replayed()) {
      await assertAcceptsMessagesFrom(profile, recipientProfile);
      // Read after the await: the account can be erased meanwhile.
      if (isErased(recipientProfile.userId)) throw nobodyLeft();
    }

    // Looked up after the await, so two concurrent starts share one thread.
    const existing = directThreadBetween(profile.id, recipientProfile.id);
    let thread: MessageThread;
    let newParticipants: ThreadParticipant[] | undefined;
    if (existing) {
      thread = existing;
    } else {
      const created = createThreadEntities(profile.id, [recipientProfile.id], input.subject);
      thread = created.thread;
      newParticipants = created.participants;
    }

    if (input.initialMessage && input.clientMessageId) {
      const replay = messagesByClientMessageId.get(`${thread.id}:${input.clientMessageId}`);
      if (replay) {
        return reply.status(200).send({
          thread,
          participants: (threadParticipantsByThreadId.get(thread.id) || []).map(participantView),
          message: replay,
          existing: true,
          deduplicated: true,
        });
      }
    }

    const ops: CoreOp[] = [];
    let initialMessage: Message | undefined;
    if (input.initialMessage) {
      initialMessage = createMessageEntity(
        thread.id,
        profile.id,
        input.initialMessage,
        input.clientMessageId
      );
      thread = {
        ...thread,
        lastMessageAt: initialMessage.createdAt,
        updatedAt: initialMessage.createdAt,
      };
      ops.push({ kind: 'messageThread', value: thread, participants: newParticipants });
      ops.push(...messageOps(thread, profile, initialMessage, [recipientProfile.id]));
    } else if (newParticipants) {
      ops.push({ kind: 'messageThread', value: thread, participants: newParticipants });
    }
    if (ops.length > 0) await persist(...ops);

    if (initialMessage) {
      await dispatchJob({
        type: 'messaging.message.sent',
        payload: {
          threadId: thread.id,
          messageId: initialMessage.id,
          senderId: profile.id,
          recipientIds: [recipientProfile.id],
        },
        enqueuedAt: initialMessage.createdAt,
      });
    }

    return reply.status(existing ? 200 : 201).send({
      thread: threadsById.get(thread.id) ?? thread,
      participants: (threadParticipantsByThreadId.get(thread.id) || []).map(participantView),
      message: initialMessage,
      existing: Boolean(existing),
    });
  });

  app.get(
    '/api/v1/threads/:id',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const profile = profilesByUserId.get(session.userId);
      if (!profile) {
        throw new DomainError('NOT_FOUND', 'Profile not found.');
      }

      const { id } = req.params;
      const thread = threadsById.get(id);
      if (!thread) {
        throw new DomainError('NOT_FOUND', `Thread with ID "${id}" not found.`);
      }

      const participants = threadParticipantsByThreadId.get(id) || [];
      const currentParticipant = assertThreadParticipant(participants, profile.id);
      const messages = messagesByThreadId.get(id) || [];

      // Opening a conversation reads it, and the notifications about it —
      // recorded only when there is something new, so reading does not write
      // on every view.
      const now = new Date().toISOString();
      const ops: CoreOp[] = (notificationsByRecipientId.get(profile.id) || [])
        .filter((n) => !n.isRead && n.type === 'message' && n.referenceId === id)
        .map((n) => ({
          kind: 'notification' as const,
          value: { ...n, isRead: true, readAt: now },
          base: n,
        }));
      if (calculateUnreadCount(messages, currentParticipant) > 0) {
        const lastReadAt = newestMessageAt(messages) ?? now;
        ops.push({ kind: 'threadRead', value: { ...currentParticipant, lastReadAt } });
      }
      if (ops.length > 0) await persist(...ops);

      return reply.status(200).send({
        thread,
        participants: (threadParticipantsByThreadId.get(id) || []).map(participantView),
        messages,
      });
    }
  );

  app.post(
    '/api/v1/threads/:id/messages',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const profile = profilesByUserId.get(session.userId);
      if (!profile) {
        throw new DomainError('NOT_FOUND', 'Profile not found.');
      }

      const { id } = req.params;
      const thread = threadsById.get(id);
      if (!thread) {
        throw new DomainError('NOT_FOUND', `Thread with ID "${id}" not found.`);
      }

      const participants = threadParticipantsByThreadId.get(id) || [];
      assertThreadParticipant(participants, profile.id);

      const input = SendMessageInputSchema.parse(req.body);

      const recipientIds = participants.filter((p) => p.userId !== profile.id).map((p) => p.userId);
      const replayKey = input.clientMessageId && `${thread.id}:${input.clientMessageId}`;
      if (!replayKey || !messagesByClientMessageId.has(replayKey)) {
        for (const recipientId of recipientIds) {
          const recipient = profilesById.get(recipientId);
          if (recipient) await assertAcceptsMessagesFrom(profile, recipient);
        }
      }

      // ClientMessageId Deduplication (WF-10, WIT-010). Read after the await.
      if (input.clientMessageId) {
        const existing = messagesByClientMessageId.get(`${thread.id}:${input.clientMessageId}`);
        if (existing) {
          return reply.status(200).send({
            message: existing,
            deduplicated: true,
          });
        }
      }
      // Erasure takes a person out of the conversation; nobody would read this (GAP-382).
      if (!(threadParticipantsByThreadId.get(id) || []).some((p) => p.userId !== profile.id)) {
        throw nobodyLeft();
      }

      const message = createMessageEntity(
        thread.id,
        profile.id,
        input.content,
        input.clientMessageId
      );
      await persist(
        {
          kind: 'messageThread',
          value: { ...thread, lastMessageAt: message.createdAt, updatedAt: message.createdAt },
        },
        ...messageOps(thread, profile, message, recipientIds)
      );

      await dispatchJob({
        type: 'messaging.message.sent',
        payload: {
          threadId: thread.id,
          messageId: message.id,
          senderId: profile.id,
          recipientIds,
        },
        enqueuedAt: message.createdAt,
      });

      return reply.status(201).send({ message });
    }
  );

  app.post(
    '/api/v1/threads/:id/read',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const profile = profilesByUserId.get(session.userId);
      if (!profile) {
        throw new DomainError('NOT_FOUND', 'Profile not found.');
      }

      const { id } = req.params;
      const thread = threadsById.get(id);
      if (!thread) {
        throw new DomainError('NOT_FOUND', `Thread with ID "${id}" not found.`);
      }

      const participants = threadParticipantsByThreadId.get(id) || [];
      const currentParticipant = assertThreadParticipant(participants, profile.id);
      const lastReadAt =
        newestMessageAt(messagesByThreadId.get(id) || []) ?? new Date().toISOString();
      await persist({ kind: 'threadRead', value: { ...currentParticipant, lastReadAt } });

      return reply.status(200).send({
        message: 'Thread marked as read',
        lastReadAt,
      });
    }
  );
}
