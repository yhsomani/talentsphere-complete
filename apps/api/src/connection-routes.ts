/**
 * Professional networking: connection requests and responses (F-09). Moved
 * out of server.ts with no behaviour change (ADR-022, plan TS-12). The
 * connection Maps stay owned by server.ts because messaging, profile
 * visibility, warm introductions, search and account erasure read them;
 * these routes update them in place, as before.
 */
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import {
  acceptConnection,
  DomainError,
  getConnectionBetween,
  rejectConnection,
  requestConnection,
  withdrawConnection,
  type AuthPayload,
  type Connection,
  type NotificationType,
  type UserSettings,
} from '@talentsphere/domain';
import {
  RequestConnectionInputSchema,
  RespondConnectionInputSchema,
} from '@talentsphere/contracts';
import type { Storage, StoredUser } from './storage/index.js';

type NetworkProfile = { id: string; userId: string; fullName?: string; headline?: string };

export interface ConnectionRouteDeps {
  extractUser(req: FastifyRequest): AuthPayload;
  dispatchJob(event: {
    type: string;
    payload: Record<string, unknown>;
    enqueuedAt?: string;
  }): Promise<void>;
  sendNotification(params: {
    recipientId: string;
    type: NotificationType;
    title: string;
    body: string;
    referenceType?: string;
    referenceId?: string;
  }): Promise<unknown>;
  readSettings(userId: string): Promise<UserSettings | undefined>;
  /** True when `recipientId` has blocked `senderId` (CF-39); answered like a closed inbox. */
  isBlockedBy(recipientId: string, senderId: string): boolean;
  storage: Pick<Storage, 'connections'>;
  usersById: ReadonlyMap<string, StoredUser>;
  profilesById: ReadonlyMap<string, NetworkProfile>;
  profilesByUserId: ReadonlyMap<string, NetworkProfile>;
  connectionsById: Map<string, Connection>;
  connectionsByUserId: Map<string, Connection[]>;
  /** Both parties, after an acceptance is stored (the connection badge counts it). */
  onConnectionAccepted(userIds: string[]): Promise<void>;
}

export function registerConnectionRoutes(app: FastifyInstance, deps: ConnectionRouteDeps): void {
  const {
    extractUser,
    dispatchJob,
    sendNotification,
    readSettings,
    isBlockedBy,
    storage,
    usersById,
    profilesById,
    profilesByUserId,
    connectionsById,
    connectionsByUserId,
  } = deps;

  app.post('/api/v1/connections/request', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const input = RequestConnectionInputSchema.parse(req.body || {});

    let targetUserId = input.recipientId;
    const targetProfile = profilesById.get(input.recipientId);
    if (targetProfile) {
      targetUserId = targetProfile.userId;
    }

    if (!usersById.has(targetUserId) && !profilesByUserId.has(targetUserId)) {
      throw new DomainError('NOT_FOUND', 'Recipient user not found.');
    }

    const userConnections = connectionsByUserId.get(session.userId) || [];
    // Read through the durable settings so the choice survives a restart (C-29),
    // without writing a default settings row in the recipient's name (K-11).
    const recipientSettings =
      targetUserId === session.userId ? undefined : await readSettings(targetUserId);
    const connection = requestConnection(
      {
        senderId: session.userId,
        recipientId: targetUserId,
        note: input.note,
      },
      userConnections,
      (recipientSettings?.allowConnectionRequests ?? true) &&
        !isBlockedBy(targetUserId, session.userId)
    );

    await storage.connections.insert(connection);
    connectionsById.set(connection.id, connection);

    // Save for sender
    userConnections.unshift(connection);
    connectionsByUserId.set(session.userId, userConnections);

    // Save for recipient
    const recipientConnections = connectionsByUserId.get(targetUserId) || [];
    recipientConnections.unshift(connection);
    connectionsByUserId.set(targetUserId, recipientConnections);

    // Trigger notification to recipient
    const senderProfile = profilesByUserId.get(session.userId);
    const senderName = senderProfile?.fullName || 'A professional';
    const notifRecipientProfile = profilesByUserId.get(targetUserId);
    const notifRecipientId = notifRecipientProfile?.id || targetUserId;

    await sendNotification({
      recipientId: notifRecipientId,
      type: 'connection_request',
      title: 'New Connection Request',
      body: `${senderName} wants to connect with you.`,
      referenceType: 'connection',
      referenceId: connection.id,
    });

    // Enqueue async worker job
    await dispatchJob({
      type: 'connection.requested',
      payload: {
        connectionId: connection.id,
        senderId: session.userId,
        recipientId: targetUserId,
      },
      enqueuedAt: connection.createdAt,
    });

    return reply.status(201).send({ connection });
  });

  app.get(
    '/api/v1/connections',
    async (req: FastifyRequest<{ Querystring: { status?: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const userConnections = connectionsByUserId.get(session.userId) || [];
      const filter = req.query.status || 'accepted';

      let filtered = userConnections;
      if (filter === 'accepted') {
        filtered = userConnections.filter((c) => c.status === 'accepted');
      } else if (filter === 'pending') {
        filtered = userConnections.filter((c) => c.status === 'pending');
      } else if (filter === 'pending_sent') {
        filtered = userConnections.filter(
          (c) => c.status === 'pending' && c.senderId === session.userId
        );
      } else if (filter === 'pending_received') {
        filtered = userConnections.filter(
          (c) => c.status === 'pending' && c.recipientId === session.userId
        );
      } else if (filter === 'rejected') {
        filtered = userConnections.filter((c) => c.status === 'rejected');
      } else if (filter === 'withdrawn') {
        filtered = userConnections.filter((c) => c.status === 'withdrawn');
      } else if (filter === 'all') {
        filtered = userConnections;
      }

      // Name the other person: the page used to print raw ids, and for the accepting
      // side it printed their own.
      const connections = filtered.map((c) => {
        const otherId = c.senderId === session.userId ? c.recipientId : c.senderId;
        const other = profilesByUserId.get(otherId);
        return {
          ...c,
          counterpart: {
            userId: otherId,
            fullName: other?.fullName ?? 'TalentSphere member',
            headline: other?.headline,
          },
        };
      });

      return reply.status(200).send({ connections });
    }
  );

  app.get(
    '/api/v1/connections/status/:targetUserId',
    async (req: FastifyRequest<{ Params: { targetUserId: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      let { targetUserId } = req.params;

      const targetProfile = profilesById.get(targetUserId);
      if (targetProfile) {
        targetUserId = targetProfile.userId;
      }

      const userConnections = connectionsByUserId.get(session.userId) || [];
      const conn = getConnectionBetween(userConnections, session.userId, targetUserId);

      return reply.status(200).send({
        status: conn ? conn.status : 'none',
        connection: conn || null,
        isConnected: conn?.status === 'accepted',
      });
    }
  );

  app.post(
    '/api/v1/connections/:id/respond',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;

      const conn = connectionsById.get(id);
      if (!conn) {
        throw new DomainError('NOT_FOUND', `Connection request with ID "${id}" not found.`);
      }

      const input = RespondConnectionInputSchema.parse(req.body || {});
      let updated: Connection;

      if (input.action === 'accept') {
        updated = acceptConnection(conn, session.userId);
        await storage.connections.update(updated, conn.updatedAt);

        const recipientProfile = profilesByUserId.get(session.userId);
        const recipientName = recipientProfile?.fullName || 'A professional';
        const senderProfile = profilesByUserId.get(conn.senderId);
        const notifRecipientId = senderProfile?.id || conn.senderId;

        await sendNotification({
          recipientId: notifRecipientId,
          type: 'connection_accepted',
          title: 'Connection Request Accepted',
          body: `${recipientName} accepted your connection request.`,
          referenceType: 'connection',
          referenceId: conn.id,
        });

        await dispatchJob({
          type: 'connection.accepted',
          payload: {
            connectionId: conn.id,
            senderId: conn.senderId,
            recipientId: conn.recipientId,
          },
          enqueuedAt: updated.acceptedAt,
        });
      } else {
        updated = rejectConnection(conn, session.userId);
        await storage.connections.update(updated, conn.updatedAt);

        await dispatchJob({
          type: 'connection.rejected',
          payload: {
            connectionId: conn.id,
            senderId: conn.senderId,
            recipientId: conn.recipientId,
          },
          enqueuedAt: updated.updatedAt,
        });
      }

      connectionsById.set(updated.id, updated);

      const senderList = connectionsByUserId.get(updated.senderId) || [];
      const sIdx = senderList.findIndex((c) => c.id === updated.id);
      if (sIdx !== -1) senderList[sIdx] = updated;

      const recipientList = connectionsByUserId.get(updated.recipientId) || [];
      const rIdx = recipientList.findIndex((c) => c.id === updated.id);
      if (rIdx !== -1) recipientList[rIdx] = updated;

      if (updated.status === 'accepted') {
        await deps.onConnectionAccepted([updated.senderId, updated.recipientId]);
      }

      return reply.status(200).send({ connection: updated });
    }
  );

  app.post(
    '/api/v1/connections/:id/withdraw',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;

      const conn = connectionsById.get(id);
      if (!conn) {
        throw new DomainError('NOT_FOUND', `Connection request with ID "${id}" not found.`);
      }

      const updated = withdrawConnection(conn, session.userId);
      await storage.connections.update(updated, conn.updatedAt);
      connectionsById.set(updated.id, updated);

      const senderList = connectionsByUserId.get(updated.senderId) || [];
      const sIdx = senderList.findIndex((c) => c.id === updated.id);
      if (sIdx !== -1) senderList[sIdx] = updated;

      const recipientList = connectionsByUserId.get(updated.recipientId) || [];
      const rIdx = recipientList.findIndex((c) => c.id === updated.id);
      if (rIdx !== -1) recipientList[rIdx] = updated;

      await dispatchJob({
        type: 'connection.withdrawn',
        payload: {
          connectionId: conn.id,
          senderId: conn.senderId,
          recipientId: conn.recipientId,
        },
        enqueuedAt: updated.updatedAt,
      });

      return reply.status(200).send({ connection: updated });
    }
  );

  app.delete(
    '/api/v1/connections/:id',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;

      const conn = connectionsById.get(id);
      if (!conn) {
        throw new DomainError('NOT_FOUND', `Connection with ID "${id}" not found.`);
      }

      if (conn.senderId !== session.userId && conn.recipientId !== session.userId) {
        throw new DomainError('FORBIDDEN', 'Access denied to connection.');
      }

      await storage.connections.remove(id);
      connectionsById.delete(id);

      const senderList = connectionsByUserId.get(conn.senderId) || [];
      connectionsByUserId.set(
        conn.senderId,
        senderList.filter((c) => c.id !== id)
      );

      const recipientList = connectionsByUserId.get(conn.recipientId) || [];
      connectionsByUserId.set(
        conn.recipientId,
        recipientList.filter((c) => c.id !== id)
      );

      await dispatchJob({
        type: 'connection.removed',
        payload: {
          connectionId: conn.id,
          removedBy: session.userId,
        },
        enqueuedAt: new Date().toISOString(),
      });

      return reply.status(200).send({
        message: 'Connection removed successfully',
        deletedId: id,
      });
    }
  );
}
